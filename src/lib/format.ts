/** Formats an ISO date (YYYY-MM-DD) as a Turkish long date, e.g. "9 Kasım 2026". Pure: no clock access. */
export function formatDateTr(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
