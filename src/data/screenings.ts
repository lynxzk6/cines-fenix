import type { Screening } from "../lib/types.ts";
import { getCinemaDates } from "../lib/dates.ts";

const schedule = [
  { movieId: "duna-parte-dos", times: ["18:00", "21:30"], language: "Subtitulada", format: "2D" },
  { movieId: "robot-salvaje", times: ["16:30", "18:45"], language: "Español", format: "3D" },
  { movieId: "interestelar", times: ["20:00", "23:15"], language: "Subtitulada", format: "2D" },
  { movieId: "flow", times: ["17:00", "19:00"], language: "Sin diálogos", format: "2D" },
] as const;

/** Calendario relativo de ejemplo, sin stock, precios ni conexión con boletería. */
export function getDemoScreenings(start: string): Screening[] {
  return getCinemaDates(start).flatMap((date, dayIndex) => {
    // El último día demuestra el estado sin funciones cargadas.
    if (dayIndex === 6) return [];
    return schedule.flatMap((film) => {
      if (dayIndex === 4 && film.movieId === "flow") return [];
      return film.times.map((time, index) => ({
        id: `${film.movieId}-${date.value}-${index}`,
        movieId: film.movieId, date: date.value, time,
        format: film.format, language: film.language, isDemo: true as const,
      }));
    });
  });
}
