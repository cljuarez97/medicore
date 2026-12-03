# SEO y GEO

Según Google, para sus funciones de IA no hacen falta archivos ni marcado especial: basta estar indexado y
tener contenido útil. Por eso GEO aquí es SEO sólido más datos claros que se puedan citar.

## Qué está hecho

- Título y descripción únicos en cada página (`seoTitle`, `metaDescription`; límites probados en `src/data/seo.test.ts`).
- Datos estructurados enlazados en todas las páginas indexables (`src/lib/schema.ts`): clínica, sitio, página,
  migas, servicios y preguntas. Coinciden con el texto visible, no incluyen reseñas propias y omiten los
  datos `[pendiente…]` (dirección, teléfono, correo, Instagram) hasta que se confirmen.
- Dirección, horario y teléfono visibles en todas las páginas (mismos datos en todas partes).
- Sección "Qué es" con fuentes en cada servicio y preguntas sobre ubicación y horario.
- `llms.txt` generado desde `content.ts`. Es opcional y no afecta a Google; puede servir a otros asistentes.
- Sitemap: `sitemap-index.xml`. Falta enviarlo cuando la clínica tenga su propiedad en Search Console
  (verificación por etiqueta meta en `BaseLayout.astro` o por DNS con dominio propio).

## Al cambiar contenido

Actualiza `CONTENT_UPDATED` en `src/lib/schema.ts` y `lastmod` en `astro.config.mjs`.

## Limitaciones de la dirección actual

- `robots.txt` solo funciona en la raíz del dominio. En `github.io/medicore-landing/` no se lee; sin él, todo se
  puede rastrear, incluidos ChatGPT y otros rastreadores. `public/robots.txt` queda listo para una dirección propia.
- Una dirección propia da más confianza y conserva el posicionamiento si luego cambias de hosting. Al mudarla:
  cambia `site` y `base`, redirige lo antiguo y crea una propiedad nueva en Search Console.

## Lo que el código no puede resolver

El posicionamiento local depende sobre todo de:

1. **Perfil de Empresa de Google** del consultorio, verificado, con la misma dirección, horario, teléfono y web
   del sitio, los servicios y fotos reales. Al verificarlo, añadir su enlace a `sameAs` en `src/lib/schema.ts`.
2. **Reseñas reales en Google**: pídelas a pacientes, sin pagar ni incentivar.
3. **Enlaces y menciones externas**: redes, directorios médicos locales, colegio profesional.
4. **Autoría médica visible**: nombre completo, colegiado y credenciales. Google exige más confianza en temas de salud.

Revisa cada mes Search Console: páginas indexadas, consultas y errores.
