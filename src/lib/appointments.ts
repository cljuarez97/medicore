// Cliente de la API pública de reservas de Bichitech (la plataforma de gestión de la clínica). Todas
// las fechas y horas son las de la clínica: se muestran tal cual llegan, sin convertirlas a la zona del
// navegador.

export type Backend = { api: string };
export type BookableService = { id: number; name: string };

export type AvailableDay = { date: string; slots: string[] };
/** `starts`: instante exacto de cada hora, con clave `fecha hora` (`2026-11-09 09:00`). */
export type Availability = { days: AvailableDay[]; starts: Record<string, string> };
export type RequestError =
  | 'invalid'
  | 'slot_taken'
  | 'rate_limited'
  | 'busy'
  | 'server'
  | 'offline'
  | 'verification_required'
  | 'invalid_code'
  | 'send_failed'
  | 'captcha';
export type RequestResult = { ok: true } | { ok: false; error: RequestError };

export type AppointmentRequest = {
  serviceId: number;
  name: string;
  phone: string;
  email: string;
  treatment: string;
  message: string;
  followup: boolean;
  slotStart: string;
  origin: string;
  /** Comprobante del teléfono, si la clínica pide código por WhatsApp. */
  verification?: string;
};

const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const KNOWN_ERRORS: RequestError[] = ['invalid', 'slot_taken', 'rate_limited', 'busy', 'verification_required', 'invalid_code', 'send_failed', 'captcha'];

/** La API sale de `PUBLIC_BOOKING_API` en el build (`…/api/public/<clínica>`). Sin ella no hay reservas en línea. */
export function bookingBackend(env: { api?: string }): Backend | null {
  return env.api ? { api: env.api.replace(/\/+$/, '') } : null;
}

/** Servicios que la clínica deja reservar en línea. Lanza un error si la API no responde. */
export async function fetchServices(backend: Backend, fetchImpl: typeof fetch = fetch): Promise<BookableService[]> {
  const res = await fetchImpl(`${backend.api}/services`, { headers: { Accept: 'application/json' } });
  const data = (await res.json()) as { ok?: boolean; services?: { id: number; name: string }[] };
  if (!res.ok || !data.ok || !Array.isArray(data.services)) throw new Error('services');
  return data.services.map(({ id, name }) => ({ id, name }));
}

/** El id de cada servicio del sitio, por su nombre en Bichitech (sin distinguir mayúsculas ni acentos). */
export function serviceIdFor(services: BookableService[], name: string): number | null {
  const key = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
  return services.find((service) => key(service.name) === key(name))?.id ?? null;
}

/** Horas libres de un servicio. Lanza un error si la API no responde, para que la página ofrezca reintentar. */
export async function fetchAvailability(backend: Backend, serviceId: number, fetchImpl: typeof fetch = fetch): Promise<Availability> {
  const res = await fetchImpl(`${backend.api}/availability?service=${serviceId}`, { headers: { Accept: 'application/json' } });
  const data = (await res.json()) as { ok?: boolean; days?: { date: string; slots: { time: string; start: string }[] }[] };
  if (!res.ok || !data.ok || !Array.isArray(data.days)) throw new Error('availability');
  const starts: Record<string, string> = {};
  const days = data.days.map((day) => ({
    date: day.date,
    slots: day.slots.map((slot) => {
      starts[`${day.date} ${slot.time}`] = slot.start;
      return slot.time;
    }),
  }));
  return { days, starts };
}

/** Envía la solicitud y traduce la respuesta a un resultado. */
export async function requestAppointment(backend: Backend, payload: AppointmentRequest, fetchImpl: typeof fetch = fetch): Promise<RequestResult> {
  const result = await postJson(
    `${backend.api}/appointments`,
    {
      service_id: payload.serviceId,
      start: payload.slotStart,
      name: payload.name,
      phone: payload.phone,
      email: payload.email || null,
      treatment: payload.treatment || null,
      message: payload.message || null,
      followup: payload.followup,
      verification: payload.verification ?? null,
    },
    fetchImpl,
  );
  return result.ok ? { ok: true } : result;
}

/** POST a la API con la traducción de sus errores. */
async function postJson(url: string, body: unknown, fetchImpl: typeof fetch): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; error: RequestError }> {
  // Siempre se intenta: `navigator.onLine` da falsos «sin conexión» en algunos navegadores. Un fallo de red es «sin conexión».
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string } & Record<string, unknown>;
    if (res.ok && data.ok) return { ok: true, data };
    return { ok: false, error: KNOWN_ERRORS.find((code) => code === data.error) ?? 'server' };
  } catch {
    return { ok: false, error: 'offline' };
  }
}

/**
 * Pide a Bichitech que envíe un código por WhatsApp al teléfono. `captcha`: token de Turnstile, si la web
 * lo tiene activado (Bichitech lo exige cuando el servidor tiene su clave).
 */
export async function requestCode(
  backend: Backend,
  phone: string,
  captcha: string | null = null,
  fetchImpl: typeof fetch = fetch,
): Promise<RequestResult> {
  const result = await postJson(`${backend.api}/verifications`, captcha ? { phone, captcha } : { phone }, fetchImpl);
  return result.ok ? { ok: true } : result;
}

/** Cambia el código por el comprobante que acompaña a la solicitud. */
export async function confirmCode(
  backend: Backend,
  phone: string,
  code: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: true; token: string } | { ok: false; error: RequestError }> {
  const result = await postJson(`${backend.api}/verifications/confirm`, { phone, code: code.trim() }, fetchImpl);
  if (!result.ok) return result;
  return typeof result.data.token === 'string' ? { ok: true, token: result.data.token } : { ok: false, error: 'server' };
}

/** Instante exacto de la hora elegida, tal como lo dio el backend. */
export function slotStart(availability: Availability, date: string, time: string): string {
  return availability.starts[`${date} ${time}`] ?? '';
}

/** Celdas de un mes con la semana empezando en domingo. `null` = hueco antes del día 1. */
export function monthCells(year: number, month: number): (string | null)[] {
  const pad = (n: number) => String(n).padStart(2, '0');
  const lead = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const total = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: (string | null)[] = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= total; day++) cells.push(`${year}-${pad(month + 1)}-${pad(day)}`);
  return cells;
}

/** Rellena hasta `min` celdas (42 = 6 semanas): todos los meses miden lo mismo que el calendario de carga y la página no salta. */
export function padCells(cells: (string | null)[], min = 35): (string | null)[] {
  return cells.length >= min ? cells : [...cells, ...Array.from({ length: min - cells.length }, () => null)];
}

/** Meses con horas libres, en orden: `[{ year, month }]` (mes desde 0). */
export function monthsWithSlots(days: AvailableDay[]): { year: number; month: number }[] {
  const keys = [...new Set(days.map((d) => d.date.slice(0, 7)))].sort();
  return keys.map((key) => ({ year: Number(key.slice(0, 4)), month: Number(key.slice(5, 7)) - 1 }));
}

export function formatMonth(year: number, month: number): string {
  return `${MONTHS[month]} de ${year}`;
}

/** `2026-11-09` → `lunes 9 de noviembre`. */
export function formatDate(date: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} de ${MONTHS[d.getUTCMonth()]}`;
}

/** `13:30` → `1:30 p. m.` */
export function formatTime(time: string): string {
  const [hour = 0, minutes = 0] = time.split(':').map(Number);
  // Espacios duros: "a. m." nunca queda partido en dos líneas.
  return `${hour % 12 || 12}:${String(minutes).padStart(2, '0')}\u00a0${hour < 12 ? 'a.\u00a0m.' : 'p.\u00a0m.'}`;
}
