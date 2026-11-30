const rangeFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Madrid",
});

/** Convierte "AAAA-MM-DD" en Date a mediodía para evitar saltos de día por zona horaria. */
function parseDate(iso: string): Date {
  return new Date(`${iso}T12:00:00+01:00`);
}

/**
 * Formatea un rango de fechas al estilo español:
 * "15–27 may 2027" o "24 jun – 6 jul 2027".
 */
export function formatDateRange(start: string, end: string): string {
  return rangeFormatter.formatRange(parseDate(start), parseDate(end));
}

/** Días totales del viaje, contando el día de salida y el de vuelta. */
export function tripLength(start: string, end: string): number {
  const ms = parseDate(end).getTime() - parseDate(start).getTime();
  return Math.round(ms / 86_400_000) + 1;
}
