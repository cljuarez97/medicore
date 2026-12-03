import { describe, expect, it } from 'vitest';
import { treatments, visit } from '../data/content';
import { breadcrumbNode, clinicNode, faqNode, procedureNode, treatmentListNode, webPageNode, websiteNode } from './schema';

const root = 'https://x.test/medicore-landing/';
const image = `${root}og.jpg`;

describe('clinicNode', () => {
  const clinic = clinicNode(root, image) as Record<string, any>;

  it('incluye lo que Google exige y recomienda para un negocio local', () => {
    expect(clinic['@type']).toBe('MedicalClinic');
    expect(clinic.name).toBeTruthy();
    expect(clinic.address.addressLocality).toBe('San Cristóbal Verapaz');
    expect(clinic.address.addressRegion).toBe('Alta Verapaz');
    expect(clinic.address.addressCountry).toBe('GT');
    // El horario solo se publica cuando el médico lo confirma (sin marcador pendiente).
    expect(clinic.openingHoursSpecification).toHaveLength(visit.hours.filter((h) => !/pendiente/i.test(h.time)).length);
    expect(typeof clinic.geo.latitude).toBe('number');
    expect(typeof clinic.geo.longitude).toBe('number');
  });

  it('no marca reseñas propias', () => {
    expect(clinic.aggregateRating).toBeUndefined();
    expect(clinic.review).toBeUndefined();
  });

  it('nunca publica datos pendientes ni enlaces de relleno', () => {
    expect(JSON.stringify(clinic)).not.toMatch(/pendiente/i);
    // La dirección es real; teléfono, correo, código postal e Instagram son marcadores: se omiten.
    expect(clinic.address.streetAddress).toBe('2.ª Avenida 3-42, zona 1, Barrio Santa Ana');
    expect(clinic.telephone).toBeUndefined();
    expect(clinic.email).toBeUndefined();
    expect(clinic.address.postalCode).toBeUndefined();
    expect(clinic.sameAs).toBeUndefined();
  });

  it('enlaza cada servicio con su página', () => {
    expect(clinic.availableService).toHaveLength(treatments.length);
    expect(clinic.availableService[0].url).toBe(`${root}servicios/${treatments[0]!.slug}/`);
  });
});

describe('páginas', () => {
  const url = `${root}servicios/control-prenatal/`;

  it('relaciona página, sitio y clínica por @id', () => {
    const page = webPageNode(root, url, 'Título', 'Descripción') as Record<string, any>;
    expect(page.isPartOf['@id']).toBe((websiteNode(root) as Record<string, any>)['@id']);
    expect(page.about['@id']).toBe((clinicNode(root, image) as Record<string, any>)['@id']);
    expect(page.inLanguage).toBe('es-GT');
  });

  it('numera las migas con direcciones completas', () => {
    const node = breadcrumbNode(root, url, [
      { name: 'Inicio', path: '/' },
      { name: 'Servicios', path: '/servicios/' },
    ]) as Record<string, any>;
    expect(node.itemListElement[1].position).toBe(2);
    expect(node.itemListElement[1].item).toBe(`${root}servicios/`);
  });

  it('nunca publica datos pendientes en las preguntas', () => {
    const node = faqNode(url, [{ q: '¿Duele?', a: 'Varía. [dato médico pendiente: molestias]' }]) as Record<string, any>;
    expect(node.mainEntity[0].acceptedAnswer.text).toBe('Varía.');
  });

  it('describe el servicio y la lista', () => {
    const t = treatments[1]!;
    const node = procedureNode(url, t, image) as Record<string, any>;
    expect(node.name).toBe(t.name);
    expect(node.description).not.toContain('[');
    const list = treatmentListNode(root, `${root}servicios/`) as Record<string, any>;
    expect(list.itemListElement[0].url).toBe(`${root}servicios/${treatments[0]!.slug}/`);
    expect(list.itemListElement).toHaveLength(treatments.length);
  });
});
