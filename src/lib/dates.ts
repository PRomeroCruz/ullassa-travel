/** Fecha de hoy en España, en formato AAAA-MM-DD (se compara como texto con las fechas de los datos). */
export function todayInSpain(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
}
