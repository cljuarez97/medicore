import { describe, expect, it, vi } from 'vitest';
import {
  bookingBackend,
  confirmCode,
  fetchAvailability,
  fetchServices,
  formatDate,
  formatMonth,
  formatTime,
  monthCells,
  monthsWithSlots,
  padCells,
  requestAppointment,
  requestCode,
  serviceIdFor,
  slotStart,
} from './appointments';

const json = (body: unknown, ok = true) => ({ ok, json: async () => body }) as Response;
const payload = {
  serviceId: 7,
  name: 'Ana',
  phone: '55551234',
  email: '',
  treatment: '',
  message: '',
  followup: false,
  slotStart: '2026-11-09T09:00:00-06:00',
  origin: 'http://localhost:4322',
};

const bichitech = { api: 'https://app.test/api/public/dr-roger-cahuec' };

describe('bookingBackend', () => {
  it('usa la API del build, sin barra final; sin ella no hay reservas en línea', () => {
    expect(bookingBackend({ api: 'https://app.test/api/public/dr-roger-cahuec/' })).toEqual(bichitech);
    expect(bookingBackend({})).toBeNull();
  });
});

describe('servicios', () => {
  it('lee los servicios reservables y encuentra el id por nombre, sin importar acentos ni mayúsculas', async () => {
    const fetchImpl = vi.fn(async () =>
      json({ ok: true, services: [{ id: 18, name: 'Consulta de medicina general', duration_minutes: 30 }, { id: 20, name: 'Control prenatal', duration_minutes: 20 }] }),
    );
    const services = await fetchServices(bichitech, fetchImpl as unknown as typeof fetch);
    expect(services).toEqual([{ id: 18, name: 'Consulta de medicina general' }, { id: 20, name: 'Control prenatal' }]);
    expect((fetchImpl.mock.calls[0] as unknown as [string])[0]).toBe('https://app.test/api/public/dr-roger-cahuec/services');
    expect(serviceIdFor(services, 'consulta de medicina general ')).toBe(18);
    expect(serviceIdFor(services, 'Control de niño sano')).toBeNull();
  });

  it('lanza un error si la API falla', async () => {
    await expect(fetchServices(bichitech, (async () => json({ ok: false }, false)) as unknown as typeof fetch)).rejects.toThrow();
  });
});

describe('fetchAvailability', () => {
  it('pide las horas del servicio y usa el instante exacto que da el servidor', async () => {
    const fetchImpl = vi.fn(async () =>
      json({ ok: true, days: [{ date: '2026-11-09', slots: [{ time: '09:00', start: '2026-11-09T09:00:00-06:00' }] }] }),
    );
    const result = await fetchAvailability(bichitech, 7, fetchImpl as unknown as typeof fetch);
    expect(result.days).toEqual([{ date: '2026-11-09', slots: ['09:00'] }]);
    expect(slotStart(result, '2026-11-09', '09:00')).toBe('2026-11-09T09:00:00-06:00');
    expect((fetchImpl.mock.calls[0] as unknown as [string])[0]).toBe('https://app.test/api/public/dr-roger-cahuec/availability?service=7');
  });

  it('lanza un error si el servicio falla', async () => {
    const fetchImpl = (async () => json({ ok: false, error: 'server' })) as unknown as typeof fetch;
    await expect(fetchAvailability(bichitech, 7, fetchImpl)).rejects.toThrow();
  });
});

describe('requestAppointment', () => {
  it('envía JSON con el servicio y el instante, y traduce sus errores', async () => {
    const fetchImpl = vi.fn(async () => json({ ok: true }));
    expect(await requestAppointment(bichitech, { ...payload, treatment: 'Control prenatal' }, fetchImpl as unknown as typeof fetch)).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://app.test/api/public/dr-roger-cahuec/appointments');
    expect(JSON.parse(String(init.body))).toEqual({
      service_id: 7,
      start: '2026-11-09T09:00:00-06:00',
      name: 'Ana',
      phone: '55551234',
      email: null,
      treatment: 'Control prenatal',
      message: null,
      followup: false,
      verification: null,
    });

    const rejected = (async () => json({ ok: false, error: 'rate_limited' }, false)) as unknown as typeof fetch;
    expect(await requestAppointment(bichitech, payload, rejected)).toEqual({ ok: false, error: 'rate_limited' });
    const taken = (async () => json({ ok: false, error: 'slot_taken' }, false)) as unknown as typeof fetch;
    expect(await requestAppointment(bichitech, payload, taken)).toEqual({ ok: false, error: 'slot_taken' });
    const unknown = (async () => json({ message: 'Server Error' }, false)) as unknown as typeof fetch;
    expect(await requestAppointment(bichitech, payload, unknown)).toEqual({ ok: false, error: 'server' });
  });

  it('trata los fallos de red como sin conexión', async () => {
    const fetchImpl = (async () => {
      throw new Error('red');
    }) as unknown as typeof fetch;
    expect(await requestAppointment(bichitech, payload, fetchImpl)).toEqual({ ok: false, error: 'offline' });
  });
});

describe('confirmación del teléfono por WhatsApp', () => {
  it('pide el código a Bichitech', async () => {
    const fetchImpl = vi.fn(async () => json({ ok: true, expires_in: 600 }));
    expect(await requestCode(bichitech, '55551234', null, fetchImpl)).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://app.test/api/public/dr-roger-cahuec/verifications');
    expect(JSON.parse(String(init.body))).toEqual({ phone: '55551234' });
  });

  it('manda el token de Turnstile con la petición del código', async () => {
    const fetchImpl = vi.fn(async () => json({ ok: true, expires_in: 600 }));
    await requestCode(bichitech, '55551234', 'token-turnstile', fetchImpl);
    const [, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(String(init.body))).toEqual({ phone: '55551234', captcha: 'token-turnstile' });
    expect(await requestCode(bichitech, '55551234', 'malo', async () => json({ ok: false, error: 'captcha' }, false))).toEqual({
      ok: false,
      error: 'captcha',
    });
  });

  it('cambia el código por el comprobante y lo manda con la solicitud', async () => {
    const confirm = vi.fn(async () => json({ ok: true, token: 'comprobante' }));
    const result = await confirmCode(bichitech, '55551234', ' 123456 ', confirm);
    expect(result).toEqual({ ok: true, token: 'comprobante' });
    expect(JSON.parse(String((confirm.mock.calls[0] as unknown as [string, RequestInit])[1].body))).toEqual({ phone: '55551234', code: '123456' });

    const send = vi.fn(async () => json({ ok: true }));
    await requestAppointment(bichitech, { ...payload, verification: 'comprobante' }, send);
    expect(JSON.parse(String((send.mock.calls[0] as unknown as [string, RequestInit])[1].body)).verification).toBe('comprobante');
  });

  it('reconoce cuándo la clínica pide código y cuándo el código está mal', async () => {
    expect(await requestAppointment(bichitech, payload, async () => json({ ok: false, error: 'verification_required' }, false))).toEqual({
      ok: false,
      error: 'verification_required',
    });
    expect(await confirmCode(bichitech, '55551234', '000000', async () => json({ ok: false, error: 'invalid_code' }, false))).toEqual({
      ok: false,
      error: 'invalid_code',
    });
    expect(await requestCode(bichitech, '55551234', null, async () => json({ ok: false, error: 'send_failed' }, false))).toEqual({
      ok: false,
      error: 'send_failed',
    });
  });
});

describe('fechas', () => {
  it('sin dato de la hora elegida, el inicio queda vacío y el servidor lo rechaza', () => {
    expect(slotStart({ days: [], starts: {} }, '2026-11-09', '09:30')).toBe('');
  });

  it('empieza el mes en su día de la semana', () => {
    const cells = monthCells(2026, 10); // noviembre de 2026 empieza en domingo
    expect(cells[0]).toBe('2026-11-01');
    expect(cells).toHaveLength(30);
    const december = monthCells(2026, 11); // diciembre empieza en martes
    expect(december.slice(0, 3)).toEqual([null, null, '2026-12-01']);
  });

  it('rellena los meses cortos sin tocar los largos', () => {
    expect(padCells(monthCells(2026, 10))).toHaveLength(35);
    const long = monthCells(2026, 7); // agosto de 2026 ocupa 6 semanas
    expect(padCells(long)).toEqual(long);
  });

  it('lista los meses con horas sin repetirlos', () => {
    const days = [
      { date: '2026-12-01', slots: ['09:00'] },
      { date: '2026-11-30', slots: ['09:00'] },
      { date: '2026-11-09', slots: ['09:00'] },
    ];
    expect(monthsWithSlots(days)).toEqual([
      { year: 2026, month: 10 },
      { year: 2026, month: 11 },
    ]);
  });

  it('formatea en español', () => {
    expect(formatDate('2026-11-09')).toBe('lunes 9 de noviembre');
    expect(formatMonth(2026, 10)).toBe('noviembre de 2026');
    expect(formatTime('09:00')).toBe('9:00\u00a0a.\u00a0m.');
    expect(formatTime('12:30')).toBe('12:30\u00a0p.\u00a0m.');
    expect(formatTime('13:00')).toBe('1:00\u00a0p.\u00a0m.');
  });
});
