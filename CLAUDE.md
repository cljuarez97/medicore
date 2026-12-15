# medicore

Sitio de MEDICORE · Dr. Roger Cahuec (nombre corto «MEDICORE»): medicina general en San Cristóbal Verapaz, Alta Verapaz, Guatemala. Astro estático multipágina con experiencia tipo app (ClientRouter + barra inferior en móvil) y PWA. Las citas las recibe Bichitech, el sistema de gestión del consultorio (clínica `dr-roger-cahuec`).

## Stack

- Astro 7 (`output` estático), `base: '/medicore'`, `trailingSlash: 'always'`, `@astrojs/sitemap` (excluye `offline` y `404`).
- Tailwind CSS 4 vía `@tailwindcss/vite`. Tokens en `src/styles/global.css` (`@theme`); los colores por defecto de Tailwind están desactivados: usa solo tokens. Los contrastes calculados de cada pareja están en la cabecera del CSS.
  - Marca (clínica, sobria, azul): `navy` #173C52 (titulares, sección oscura, botón claro), `navy-deep` (pie de página), `blue` #287A9B (botón principal, iconos, acentos; como texto solo ≥24px o en blanco/gris claro), `blue-ink` (enlaces, versalitas, foco sobre claro), `sky` (acento y foco sobre oscuro; nunca texto sobre claro).
  - Neutros: `white`, `fog` #F3F6F8 (fondo), `tint` (banda azul muy claro), `ink` (texto), `muted`, `field` (bordes de campos, ≥3:1), `mist` (secundario sobre oscuro), `line`.
  - Estados: `success` / `success-soft` (positivo) y `danger` / `danger-soft` (alertas y errores).
  - Superficies: `.surface-white`, `.surface-tint` (+ `.on-tint`), `.surface-dark` y `.surface-deep` (+ `.on-dark`, que cambia foco y versalitas a `sky`).
- Formas: esquinas suaves (`--radius-lg` fluido en fotos y paneles, `--radius-md` en miniaturas y tarjetas, `--radius-sm` en campos). Motivo «núcleo»: `.rings` (anillos concéntricos con máscara; hero, página de servicios, banda final) y `Marker` (filete con un punto, el mismo del logotipo). Numerales en `.step-badge` cuadrados.
- Tipografía self-hosted (fontsource, subset latin, `@font-face` generado en `BaseLayout` con respaldos de métricas ajustadas): Schibsted Grotesk estática 600 (titulares y numerales, precargada; `@fontsource/schibsted-grotesk`) + Figtree variable (texto e interfaz). Clases: `.t-display`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-body`, `.t-eyebrow` (máx. 1 por sección), `.numeral`.
- Logotipo: símbolo en `src/assets/brand/mark.svg` (cuadrado azul marino con una «M» blanca cuyo vértice central sostiene un punto celeste, el núcleo; sin cruz ni serpiente). `Wordmark.astro` lo combina con «MEDICORE» y «Dr. Roger Cahuec · Medicina general» en texto real (`.is-light` sobre oscuro). Favicons, iconos PWA y `src/assets/brand/og.jpg` se generan con `node scripts/brand-assets.mjs` (usa `sharp` y `fontkitten`, que ya trae Astro); a 16–48 px el trazo engorda.
- Iconos: `lucide-static` (y los propios de `src/components/icons/`) importados con `?raw` en `src/components/icons/icons.ts` y pintados por `Icon.astro` (trazo 1.5, 20px). Para añadir uno, impórtalo en ese mapa. Sin JS de iconos.
- Imágenes: `<Picture>` de `astro:assets` (AVIF/WebP). Todas salen de `src/data/images.ts`; puntos focales en `src/data/focus.ts` (probados en `src/lib/crop.test.ts`). Originales optimizados (lado largo ~1600 px, o 2200 px de alto en verticales).
- Tests: Vitest (`src/**/*.test.ts`). Type-check: `@astrojs/check` + TypeScript 6 (astro check no soporta TS 7).

## Estructura

- `src/data/content.ts`: TODO el texto del sitio. Los `[pendiente…]` se ven como `<mark class="pending">` vía `Rich.astro` solo en desarrollo; en producción no se publican (`isPublishable`), tampoco en el JSON-LD ni en `llms.txt`.
- `src/data/ui.ts`: microcopy de interfaz (aria-labels, 404, offline, textos de Bichitech).
- `src/data/images.ts`: fotos de demostración de Unsplash (créditos en `docs/creditos-fotos.md`). Ninguna representa al Dr. Roger Cahuec, a su equipo ni a su consultorio. `consultorio` es una sala de espera de stock, provisional.
- `src/layouts/BaseLayout.astro`: head (SEO, canonical, OG, PWA, fuentes), skip link, `ClientRouter`, header, footer, barra inferior, botón de WhatsApp, foco al h1 tras navegar.
- `src/components/`: `SiteHeader` (nav ≥1024px), `BottomNav` (<1024px, `transition:persist`), `WhatsAppFab` (solo ≥1024px), `SiteFooter` (con «Sitio desarrollado por Bichitech» y su logo), `ServiceShowcase` (destacado + lista numerada con `transition:name`), `FramedPicture` (foto con esquinas suaves), `FaqList` (`<details>` animado), `Marker` (filete con punto), `Wordmark`, `CtaBand`, `Rich`, `Icon`, `PwaHead`.
- `src/pages/`: `/`, `/servicios/`, `/servicios/[slug]/`, `/visitanos/`, `/agendar/` (calendario de horas libres + solicitud: `src/scripts/booking-page.ts`, `src/scripts/booking.ts`, `src/lib/appointments.ts`; junto al formulario, «Reservas gestionadas con Bichitech»), `/privacidad/` (borrador pendiente de revisión legal), `/offline/` (lo precachea `public/sw.js`), `404`, `llms.txt`.
- `src/lib/`: `url.ts` (`href()` respeta `BASE_URL`; úsalo en todo enlace interno), `pending.ts`, `schema.ts` (JSON-LD), `transitions.ts` (animación de página), `csp.mjs`.
- Reservas: con `PUBLIC_BOOKING_API` (p. ej. `https://app…/api/public/dr-roger-cahuec`) en el entorno del build, `src/lib/appointments.ts` usa la API pública de Bichitech y `astro.config.mjs` añade su origen a `connect-src`; sin ella, el calendario muestra el error y ofrece WhatsApp. La web debe estar autorizada en Bichitech (panel de plataforma, «Webs autorizadas»). Paso 1 del formulario: los servicios de `bookableServices` (`content.ts`), con su nombre exacto en Bichitech; el id se pide a `/services` y las horas libres dependen del servicio elegido. `?tratamiento=<slug>` lo deja elegido. En local: config `medicore` de `.claude/launch.json` de Bichitech (puerto 4324, API de la clínica `dr-roger-cahuec` en `localhost:8010`).
- Turnstile (`src/lib/turnstile.ts`): con `PUBLIC_TURNSTILE_SITE_KEY` en el build (variable del repositorio en `deploy.yml`), antes de pedir el código por WhatsApp se resuelve el desafío de Cloudflare (solo se ve si pide un clic) y el token va en `captcha`; la CSP admite `challenges.cloudflare.com` en `script-src` y `frame-src`. Bichitech lo exige cuando el servidor tiene `TURNSTILE_SECRET_KEY`. El dominio de la web debe estar en el widget de Cloudflare. Claves de prueba: `1x00000000000000000000AA` pasa, `2x00000000000000000000AB` falla, `3x00000000000000000000FF` pide un clic.
- `public/`: favicons, manifest (`theme_color` #173C52, `background_color` #F3F6F8), `sw.js` (sube `VERSION` si cambias el precache), `bichitech-logo.webp` (logo blanco: ponlo sobre fondo oscuro).

## Reglas

- Enlaces internos siempre con `href('/ruta/')`.
- Scripts de cliente se inicializan en `astro:page-load` (el ClientRouter no recarga la página) y deben ser idempotentes (`dataset.ready`).
- Animaciones solo con transform/opacity. Todo queda sin animación con `prefers-reduced-motion: reduce`.
- CSP: `src/lib/csp.mjs` la inyecta por `<meta>` al terminar el build, con los hashes de los scripts inline de todo el sitio (no usar `security.csp`: no soporta ClientRouter). Sin `onclick` ni otros manejadores inline. Un origen externo nuevo hay que añadirlo en `buildPolicy`.
- Sin doble borde, sin glassmorphism, sin franjas laterales `border-l`, sin texto con degradado, sin emojis. Sin cruz roja ni símbolos médicos de clip art.
- Rojo (`danger`) solo para errores y campos obligatorios; verde (`success`) solo para estados positivos.
- Ninguna foto de stock se presenta como el médico, su equipo o el consultorio real.
- La marca Bichitech queda visible: pie de página y `/agendar/`.

## Comandos

- `pnpm dev` — servidor de desarrollo (http://localhost:4321/medicore/; con la API local, config `medicore` en el puerto 4324).
- `pnpm build` — build a `dist/`.
- `pnpm preview` — sirve `dist/` (Astro 7 lo deja en segundo plano; detenlo con `pnpm astro preview stop`).
- `pnpm test` — Vitest.
- `pnpm check` — `astro check` (debe quedar en 0 errores/warnings).
- `node scripts/brand-assets.mjs` — regenera favicons, iconos PWA y la imagen OG.

## Despliegue

GitHub Actions (`.github/workflows/deploy.yml`, `withastro/action`) publica en GitHub Pages en cada push a `main`. Revisa `pnpm build`, `pnpm check` y `pnpm test` antes de hacer push.

## Pendientes conocidos

- Fotos reales: consultorio, médico y equipo. Las actuales son de demostración.
- Datos `[pendiente…]` en `content.ts` (colegiado, universidad y años de experiencia del médico; código postal, teléfono fijo, correo, Instagram; horario; precios). Ver `docs/contenido-pendiente.md`.
- Licencia sanitaria MSPAS (pie de página) y revisión legal del aviso de privacidad.
