# medicore-landing

Sitio de MEDICORE · Dr. Roger Cahuec: medicina general en San Cristóbal Verapaz, Alta Verapaz, con solicitud de citas en línea a través de Bichitech.

- Astro 7 estático + Tailwind CSS 4, PWA instalable. Base `/medicore-landing`.
- Identidad: azul marino #173C52, azul #287A9B, blanco y gris claro #F3F6F8, con verde y rojo solo para estados; Schibsted Grotesk + Figtree; símbolo «M» con núcleo (`src/assets/brand/mark.svg`).
- Reservas: define `PUBLIC_BOOKING_API` (`https://…/api/public/dr-roger-cahuec`) en el build para conectar con la API pública de Bichitech.

```sh
pnpm install
pnpm dev      # http://localhost:4321/medicore-landing/
pnpm test && pnpm check && pnpm build
```

En local con la API de Bichitech: config `medicore-landing` de `.claude/launch.json` de Bichitech (puerto 4324).

Convenciones, tokens y estructura: `CLAUDE.md`. Contenido que falta: `docs/contenido-pendiente.md`. Créditos de las fotos: `docs/creditos-fotos.md`.
