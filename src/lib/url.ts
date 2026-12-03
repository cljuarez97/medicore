// Enlaces internos que respetan `base` (GitHub Pages sirve el sitio en /medicore-landing/).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** `href('/servicios/')` → `/medicore-landing/servicios/`. */
export function href(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Ruta sin `base`, con barra final: `/medicore-landing/servicios/x/` → `/servicios/x/`. */
export function routeOf(pathname: string, base: string = BASE): string {
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  if (!p.startsWith('/')) p = `/${p}`;
  return p.endsWith('/') ? p : `${p}/`;
}

/** ¿El destino de navegación `navHref` corresponde a la ruta actual? Inicio solo coincide exacto. */
export function isActive(navHref: string, route: string): boolean {
  if (navHref === '/') return route === '/';
  return route === navHref || route.startsWith(navHref);
}

/**
 * `aria-current` de un enlace del menú: «page» solo en su propia página; «true» en las páginas que
 * cuelgan de ella (la ficha de un servicio marca «Servicios» sin decir que es esa página).
 */
export function currentFor(navHref: string, route: string): 'page' | 'true' | undefined {
  if (route === navHref) return 'page';
  return isActive(navHref, route) ? 'true' : undefined;
}

export function whatsappUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
