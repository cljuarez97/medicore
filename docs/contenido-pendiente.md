# Contenido que debe entregar el consultorio

El sitio no muestra estos datos mientras falten. Al completarlos en `src/data/content.ts` (quitando los
`[pendiente…]`) aparecen solos. En desarrollo (`pnpm dev`) se ven marcados.

## Antes de publicar

- [ ] **El Dr. Roger Cahuec debe revisar y aprobar** la sección "Qué es" de cada servicio y sus fuentes (`about` en `content.ts`).
- [ ] Número de colegiado, título de médico y cirujano con su universidad, y años de experiencia (`site.doctor`, aviso de privacidad)
- [ ] Trayectoria, áreas de interés y formación de posgrado o cursos (con institución y año)
- [ ] Licencia sanitaria MSPAS (pie de página)
- [ ] Código postal (`visit.postalCode`) y confirmar que `visit.geo` son las coordenadas del consultorio
- [ ] Teléfono fijo, correo y cuenta de Instagram (`visit.phone`, `visit.email`, `site.instagram`/`instagramHandle`)
- [ ] Confirmar el horario (hoy: lunes a viernes 9:00–17:00 y sábado 9:00–13:00, sin publicar)
- [ ] Precio de la consulta y de los demás servicios
- [ ] Tiempo de respuesta que el consultorio puede prometer
- [ ] Revisión del aviso de privacidad por un abogado y plazo de conservación de datos
- [ ] En Bichitech (clínica `dr-roger-cahuec`): servicios reservables con los mismos nombres que `bookableServices`, horario y web autorizada

## Fotos

Las fotos actuales son de demostración (Unsplash, `docs/creditos-fotos.md`) y ninguna es del consultorio.

- [ ] Fotos del consultorio y de la sala de espera (reemplazan `consultorio.jpg`)
- [ ] Foto del médico para "Quién te atiende", con su autorización
- [ ] Fotos propias para cada servicio, si el consultorio las tiene

## Datos médicos de cada servicio

Duración, precio, estudios, tiempos de entrega, manejo de molestias, cuidados posteriores y fechas de
control. Los debe escribir o aprobar el médico.

- [ ] Consulta de medicina general (duración, entrega de resultados de laboratorio)
- [ ] Consulta de seguimiento (intervalo de control por condición)
- [ ] Control prenatal (estudios por trimestre; si ofrece control posparto y su plazo)
- [ ] Control de niño sano (calendario de controles por edad)
- [ ] Aplicación de vacuna (vacunas disponibles)
- [ ] Curación, sutura y retiro de puntos (anestesia local, manejo de molestias, retiro de puntos)
- [ ] Certificado médico (costo y plazo de entrega)

## Cuentas

- [ ] Umami: crear la cuenta y pegar `src` y `websiteId` en `site.analytics`
- [ ] Dominio propio (quita `/medicore-landing` de la dirección; cambia `site` y `base`)
- [ ] Search Console y Perfil de Empresa de Google del consultorio (ver `docs/seo-geo.md`)
