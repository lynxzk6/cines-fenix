import type { CinemaDate } from "./types.ts";

export const CINEMA_TIME_ZONE = "America/Argentina/San_Luis";

export function localDateKey(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CINEMA_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function getCinemaDates(start: string, count = 7): CinemaDate[] {
  // Mediodía UTC evita desplazamientos al convertir las fechas a la hora argentina.
  const anchor = new Date(`${start}T12:00:00Z`);
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(anchor);
    date.setUTCDate(date.getUTCDate() + index);
    const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("es-AR", {
      timeZone: CINEMA_TIME_ZONE, ...options,
    }).format(date);
    return {
      value: localDateKey(date), day: format({ day: "2-digit" }),
      weekday: format({ weekday: "short" }).replace(".", ""),
      month: format({ month: "short" }).replace(".", ""),
      full: format({ weekday: "long", day: "numeric", month: "long" }),
    };
  });
}
