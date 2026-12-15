// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { cspIntegration } from './src/lib/csp.mjs';

// API de reservas de Bichitech (opcional): su origen debe estar en connect-src de la CSP.
// Se lee del entorno del proceso (CI o la línea de comandos), igual que import.meta.env en la página.
const bookingApiOrigin = process.env.PUBLIC_BOOKING_API ? new URL(process.env.PUBLIC_BOOKING_API).origin : null;
// Turnstile antes de pedir el código por WhatsApp: con clave de sitio, la CSP admite a Cloudflare.
const turnstile = Boolean(process.env.PUBLIC_TURNSTILE_SITE_KEY);

// `lastmod` del sitemap: actualízalo junto con CONTENT_UPDATED (src/lib/schema.ts) al cambiar textos.
export default defineConfig({
  site: 'https://cljuarez97.github.io',
  base: '/medicore',
  trailingSlash: 'always',
  integrations: [sitemap({ lastmod: new Date('2026-11-30'), filter: (page) => !/\/(offline|404)\/?$/.test(page) }), cspIntegration({ connect: bookingApiOrigin ? [bookingApiOrigin] : [], turnstile })],
  vite: {
    plugins: [tailwindcss()],
    // Scripts siempre en archivo: los inline cambiarían de hash en cada despliegue y una pestaña
    // abierta, que conserva la CSP anterior al navegar con el ClientRouter, los bloquearía.
    // Astro usa el mismo límite para decidir si inserta el CSS pequeño en la página: con un valor
    // fijo de 0 cada hoja pequeña sería una petición que bloquea el render. Solo los .js quedan fuera.
    build: { assetsInlineLimit: (file) => (file.endsWith('.js') ? false : undefined) },
  },
});
