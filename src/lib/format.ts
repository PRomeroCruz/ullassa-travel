const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];

type DateParts = { day: number; month: number; year: number };

/**
 * Lee "AAAA-MM-DD" sin usar Date, para que el resultado sea idéntico
 * en el servidor y en el navegador (evita errores de hidratación).
 */
function parseDate(iso: string): DateParts {
  const [year, month, day] = iso.split("-").map(Number);
  return { day, month: month - 1, year };
}

/**
 * Formatea un rango de fechas al estilo español:
 * "15–27 may 2027", "24 jun – 6 jul 2027" o "28 dic 2026 – 3 ene 2027".
 */
export function formatDateRange(start: string, end: string): string {
  const a = parseDate(start);
  const b = parseDate(end);

  if (a.year !== b.year) {
    return `${a.day} ${MONTHS[a.month]} ${a.year} – ${b.day} ${MONTHS[b.month]} ${b.year}`;
  }
  if (a.month !== b.month) {
    return `${a.day} ${MONTHS[a.month]} – ${b.day} ${MONTHS[b.month]} ${b.year}`;
  }
  return `${a.day}–${b.day} ${MONTHS[b.month]} ${b.year}`;
}

/** Días totales del viaje, contando el día de salida y el de vuelta. */
export function tripLength(start: string, end: string): number {
  const toUTC = (iso: string) => {
    const { day, month, year } = parseDate(iso);
    return Date.UTC(year, month, day);
  };
  return Math.round((toUTC(end) - toUTC(start)) / 86_400_000) + 1;
}

/** "4695" → "4.695 €". Sin Intl, para que servidor y navegador coincidan. */
export function formatPrice(euros: number): string {
  return `${String(euros).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
}
