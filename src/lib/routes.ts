/** Fichas de un viaje en grupo o por libre: /viajes-de-autor/bali, /viajes-por-libre/azores… */
export function isDetailPage(pathname: string): boolean {
  return /^\/viajes-(de-autor|por-libre)\/[^/]+$/.test(pathname);
}

/** Páginas que empiezan con una foto a pantalla completa (la cabecera va encima, en blanco). */
export function hasPhotoHero(pathname: string): boolean {
  return pathname === "/" || pathname === "/viajes-a-medida" || isDetailPage(pathname);
}
