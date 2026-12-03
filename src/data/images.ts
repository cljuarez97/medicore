// Fotos de ambiente (Unsplash, de demostración: créditos en docs/creditos-fotos.md). Para reemplazar una,
// sobrescribe el archivo en `src/assets/ambient/` con el mismo nombre (o cambia aquí el import si cambia
// la extensión). Ninguna foto representa al Dr. Roger Cahuec, a su equipo ni a su consultorio.
import type { ImageMetadata } from 'astro';
import hero from '../assets/ambient/hero.jpg';
import consultaGeneral from '../assets/ambient/consulta-general.jpg';
import seguimiento from '../assets/ambient/seguimiento.jpg';
import controlPrenatal from '../assets/ambient/control-prenatal.jpg';
import ninoSano from '../assets/ambient/nino-sano.jpg';
import vacunas from '../assets/ambient/vacunas.jpg';
import curaciones from '../assets/ambient/curaciones-y-suturas.jpg';
import certificados from '../assets/ambient/certificados.jpg';
import atencion from '../assets/ambient/atencion.jpg';
import consultorio from '../assets/ambient/consultorio.jpg';

export const images = {
  hero,
  // Una por servicio: la clave es el `slug` del servicio en content.ts.
  'consulta-general': consultaGeneral,
  seguimiento,
  'control-prenatal': controlPrenatal,
  'nino-sano': ninoSano,
  vacunas,
  'curaciones-y-suturas': curaciones,
  certificados,
  // Ambiente para "Cómo es tu atención" (decorativa: una médica conversa con una paciente).
  atencion,
  // PROVISIONAL: sala de espera de stock, no es el consultorio real. Reemplazar por una foto propia.
  consultorio,
} satisfies Record<string, ImageMetadata>;

export type ImageSlug = keyof typeof images;

/** Imagen de un servicio por su `slug`. */
export function treatmentImage(slug: string): ImageMetadata {
  const img = (images as Record<string, ImageMetadata>)[slug];
  if (!img) throw new Error(`Falta la imagen del servicio "${slug}" en src/data/images.ts`);
  return img;
}
