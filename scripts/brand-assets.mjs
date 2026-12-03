// Genera favicons, iconos PWA y la imagen para compartir (OG) a partir del símbolo de MEDICORE
// (src/assets/brand/mark.svg). Uso: `node scripts/brand-assets.mjs`.
//
// No añade dependencias: usa `sharp` (lo trae Astro) para rasterizar y `fontkitten` (lo trae Astro vía
// @capsizecss/unpack) para convertir el texto de la imagen OG en trazos con las fuentes del sitio, así el
// resultado no depende de las fuentes instaladas en la máquina.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const root = new URL('../', import.meta.url);
const fromRoot = (p) => new URL(p, root);
const astroRequire = createRequire(createRequire(fromRoot('package.json')).resolve('astro/package.json'));
const sharp = astroRequire('sharp');
const unpackRequire = createRequire(astroRequire.resolve('@capsizecss/unpack'));
const { create } = await import(unpackRequire.resolve('fontkitten'));

// Mismos valores que los tokens de src/styles/global.css.
const C = {
  navy: '#173c52',
  navyDeep: '#0e2738',
  blue: '#287a9b',
  blueInk: '#1c6380',
  sky: '#9fd3e6',
  white: '#ffffff',
  fog: '#f3f6f8',
  tint: '#e4eef3',
  muted: '#4a5f6c',
};

// Trazos del símbolo (mismos que mark.svg), en una rejilla de 48: una «M» cuyo vértice central sostiene
// un punto (el núcleo).
const M = 'M14 35V16.5l10 11 10-11V35';
const CORE = { cx: 24, cy: 14.5, r: 3.4 };

/** «M» + núcleo en `size` px con origen (x, y). `weight` = grosor del trazo en unidades de la rejilla. */
function glyph({ x, y, size, m, core, weight = 4.25, coreScale = 1 }) {
  const s = size / 48;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${M}" stroke="${m}" stroke-width="${weight}"/>
    <circle cx="${CORE.cx}" cy="${CORE.cy}" r="${CORE.r * coreScale}" fill="${core}"/>
  </g>`;
}

/** Símbolo completo (cuadrado de esquinas suaves + «M» + núcleo), como mark.svg. */
function badge({ x, y, size, bg, m, core }) {
  const s = size / 48;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="1" y="1" width="46" height="46" rx="13" fill="${bg}"/>
  </g>${glyph({ x, y, size, m, core })}`;
}

/** Icono cuadrado: «M» blanca y núcleo celeste sobre azul oscuro. `radius` 0 = a sangre (iOS y maskable lo recortan). */
function iconSvg(px, { radius = 0.27, scale = 1, weight = 4.25, coreScale = 1 } = {}) {
  const size = px * scale;
  const offset = (px - size) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${px} ${px}">
    <rect width="${px}" height="${px}" rx="${px * radius}" fill="${C.navy}"/>
    ${glyph({ x: offset, y: offset, size, m: C.white, core: C.sky, weight, coreScale })}
  </svg>`;
}

const png = (svg) => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

/** ICO con imágenes PNG embebidas (válido desde Windows Vista y en todos los navegadores). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); // planos
    e.writeUInt16LE(32, 6); // bits por píxel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

// ---------- Texto en trazos (imagen OG) ----------
const display = create(readFileSync(fromRoot('node_modules/@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-600-normal.woff2')));
const figtree = create(readFileSync(fromRoot('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2')));

/** Texto → trazos SVG con la línea base en `y`. `tracking` en em. Sin kerning (suficiente a este tamaño). */
function text(font, str, { x, y, size, fill, tracking = 0 }) {
  const s = size / font.unitsPerEm;
  let pen = 0;
  const paths = [];
  for (const g of font.glyphsForString(str)) {
    const d = g.path.toSVG();
    if (d) paths.push(`<path transform="translate(${(x + pen).toFixed(2)} ${y}) scale(${s} ${-s})" d="${d}"/>`);
    pen += g.advanceWidth * s + tracking * size;
  }
  return `<g fill="${fill}">${paths.join('')}</g>`;
}

function ogSvg() {
  const W = 1200;
  const H = 630;
  // Panel azul oscuro a la derecha con el núcleo (anillos concéntricos) y el símbolo en blanco, como la
  // banda final del sitio; a la izquierda la marca y la ubicación sobre gris claro.
  const panelX = 780;
  const cx = panelX + (W - panelX) / 2;
  const cy = H / 2;
  const rings = Array.from({ length: 6 }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${110 + i * 56}" fill="none" stroke="${C.sky}" stroke-opacity="${(0.28 - i * 0.04).toFixed(2)}" stroke-width="1.5"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${C.fog}"/>
    <rect x="${panelX}" width="${W - panelX}" height="${H}" fill="${C.navy}"/>
    <g clip-path="url(#panel)">${rings}</g>
    <clipPath id="panel"><rect x="${panelX}" width="${W - panelX}" height="${H}"/></clipPath>
    ${badge({ x: cx - 92, y: cy - 92, size: 184, bg: C.white, m: C.navy, core: C.blue })}
    ${badge({ x: 80, y: 128, size: 72, bg: C.navy, m: C.white, core: C.sky })}
    ${text(display, 'MEDICORE', { x: 78, y: 318, size: 104, fill: C.navy, tracking: 0.04 })}
    <rect x="80" y="356" width="40" height="3" rx="1.5" fill="${C.blue}"/>
    <circle cx="126" cy="357.5" r="6" fill="${C.blue}"/>
    ${text(display, 'Dr. Roger Cahuec · Medicina general', { x: 80, y: 430, size: 38, fill: C.blueInk, tracking: -0.01 })}
    ${text(figtree, 'San Cristóbal Verapaz, Alta Verapaz', { x: 80, y: 500, size: 26, fill: C.muted })}
    ${text(figtree, 'Atención con cita previa', { x: 80, y: 540, size: 26, fill: C.muted })}
  </svg>`;
}

const out = (p, data) => {
  writeFileSync(fromRoot(p), data);
  console.log(`✓ ${p}`);
};

// A 16-48 px el símbolo ocupa todo el icono y el trazo engorda para seguir legible.
const small = { scale: 1.12, weight: 5.4, coreScale: 1.15, radius: 0.22 };
out('public/favicon.ico', ico([
  { size: 16, data: await png(iconSvg(16, small)) },
  { size: 32, data: await png(iconSvg(32, small)) },
  { size: 48, data: await png(iconSvg(48, small)) },
]));
out('public/favicon-32.png', await png(iconSvg(32, small)));
out('public/apple-touch-icon.png', await png(iconSvg(180, { radius: 0, scale: 0.9 })));
out('public/icon-192.png', await png(iconSvg(192)));
out('public/icon-512.png', await png(iconSvg(512)));
// Maskable: el contenido dentro del círculo seguro del 80 %; fondo a sangre.
out('public/icon-maskable-512.png', await png(iconSvg(512, { radius: 0, scale: 0.78 })));
out('src/assets/brand/og.jpg', await sharp(Buffer.from(ogSvg())).jpeg({ quality: 88, mozjpeg: true }).toBuffer());
