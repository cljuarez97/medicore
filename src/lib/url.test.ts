import { describe, expect, it } from 'vitest';
import { currentFor, isActive, routeOf, whatsappUrl, mapsUrl } from './url';

describe('routeOf', () => {
  it('quita la base y normaliza la barra final', () => {
    expect(routeOf('/medicore-landing/servicios/x', '/medicore-landing')).toBe('/servicios/x/');
    expect(routeOf('/medicore-landing/', '/medicore-landing')).toBe('/');
    expect(routeOf('/medicore-landing', '/medicore-landing')).toBe('/');
  });
});

describe('currentFor', () => {
  it('marca «page» solo en la propia página y «true» en sus subpáginas', () => {
    expect(currentFor('/servicios/', '/servicios/')).toBe('page');
    expect(currentFor('/servicios/', '/servicios/menopausia/')).toBe('true');
    expect(currentFor('/', '/servicios/')).toBeUndefined();
    expect(currentFor('/agendar/', '/privacidad/')).toBeUndefined();
  });
});

describe('isActive', () => {
  it('inicio solo coincide exacto', () => {
    expect(isActive('/', '/')).toBe(true);
    expect(isActive('/', '/servicios/')).toBe(false);
  });
  it('las secciones coinciden con sus subrutas', () => {
    expect(isActive('/servicios/', '/servicios/menopausia/')).toBe(true);
    expect(isActive('/agendar/', '/privacidad/')).toBe(false);
  });
});

describe('whatsappUrl', () => {
  it('codifica el mensaje', () => {
    expect(whatsappUrl('50236038581', 'Hola, ¿qué tal?')).toBe(
      'https://wa.me/50236038581?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F',
    );
  });
});

describe('mapsUrl', () => {
  it('codifica la dirección', () => {
    expect(mapsUrl('2a Calle 6-24, Zona 10')).toBe('https://www.google.com/maps/search/?api=1&query=2a%20Calle%206-24%2C%20Zona%2010');
  });
});
