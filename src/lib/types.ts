export type MovieStatus = "showing" | "coming-soon";
export type FilmFormat = "2D" | "3D";
export type FilmLanguage = "Subtitulada" | "Español" | "Sin diálogos";

export interface Movie {
  id: string;
  title: string;
  originalTitle: string;
  year: number;
  duration: number;
  genres: string[];
  classification: string;
  director: string;
  synopsis: string;
  poster: string;
  backdrop: string;
  status: MovieStatus;
  formats: FilmFormat[];
  languages: FilmLanguage[];
  trailerUrl?: string;
  tagline: string;
}

export interface Screening {
  id: string;
  movieId: string;
  date: string;
  time: string;
  format: FilmFormat;
  language: FilmLanguage;
  isDemo: true;
}

export interface CinemaDate {
  value: string;
  day: string;
  weekday: string;
  month: string;
  full: string;
}
