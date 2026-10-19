"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/components/proposals/variant-link";
import { CalendarDays, ChevronDown, ArrowUpRight, Info } from "lucide-react";
import { movies, showingMovies } from "@/data/movies";
import { getDemoScreenings } from "@/data/screenings";
import { getCinemaDates, localDateKey } from "@/lib/dates";
import type { Movie, Screening } from "@/lib/types";
import { BookingDialog } from "./booking-dialog";

export function Schedule({ startDate, movieId, id = "horarios" }: { startDate: string; movieId?: string; id?: string }) {
  const [currentStartDate, setCurrentStartDate] = useState(startDate);
  useEffect(() => {
    // La publicación estática también debe mostrar el día argentino actual.
    const refreshDate = () => setCurrentStartDate(localDateKey());
    refreshDate();
    document.addEventListener("visibilitychange", refreshDate);
    return () => document.removeEventListener("visibilitychange", refreshDate);
  }, []);
  return <ScheduleContent key={`${movieId ?? "all"}-${currentStartDate}`} startDate={currentStartDate} movieId={movieId} id={id} />;
}

function ScheduleContent({ startDate, movieId, id }: { startDate: string; movieId?: string; id: string }) {
  const dates = useMemo(() => getCinemaDates(startDate), [startDate]);
  const screenings = useMemo(() => getDemoScreenings(startDate), [startDate]);
  const [date, setDate] = useState(startDate);
  const [filter, setFilter] = useState(movieId ?? "all");
  const [selection, setSelection] = useState<{ movie: Movie; screening: Screening } | null>(null);
  const visibleMovies = movies.filter((movie) => (filter === "all" ? movie.status === "showing" : movie.id === filter) && screenings.some((screening) => screening.movieId === movie.id && screening.date === date));

  return <section className={`schedule-section ${movieId ? "detail-schedule" : ""}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="container">
      <div className="section-heading"><div><p className="eyebrow">HACÉ LUGAR PARA EL CINE</p><h2 id={`${id}-title`}>Elegí tu momento<span className="heading-dot">.</span></h2></div><span className="schedule-timezone"><CalendarDays size={16} /> Horarios de Argentina</span></div>
      <div className="schedule-controls"><div className="date-picker" role="group" aria-label="Elegir fecha de función">{dates.map((item, index) => <button key={item.value} className={`date-button ${date === item.value ? "selected" : ""}`} aria-pressed={date === item.value} aria-label={item.full} onClick={() => setDate(item.value)}><span>{index === 0 ? "HOY" : item.weekday.toUpperCase()}</span><strong>{item.day}</strong><span>{item.month.toUpperCase()}</span></button>)}</div>
      {!movieId && <label className="movie-select"><span>PELÍCULA</span><div><select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filtrar funciones por película"><option value="all">Todas las películas</option>{showingMovies.map((movie) => <option key={movie.id} value={movie.id}>{movie.title}</option>)}</select><ChevronDown size={16} /></div></label>}</div>
      <div className="schedule-notice"><Info size={15} /><p>Funciones de ejemplo. Confirmá horarios y disponibilidad en el sitio oficial.</p></div>
      <div className="screening-list" aria-live="polite" aria-atomic="true">
        {visibleMovies.length ? visibleMovies.map((movie) => <article className="screening-row" key={movie.id}>
          <Link href={`/peliculas/${movie.id}`} className="screening-movie"><Image src={movie.poster} alt="" width={54} height={80} /><div><h3>{movie.title}</h3><p>{movie.duration} min <span>·</span> {movie.genres[0]}</p></div></Link>
          <div className="screening-format"><span className="outline-tag">{screenings.find((item) => item.movieId === movie.id && item.date === date)?.format}</span><span>{movie.languages.includes("Subtitulada") ? "Subtitulada" : movie.languages[0]}</span></div>
          <div className="screening-times">{screenings.filter((item) => item.movieId === movie.id && item.date === date).map((item) => <button className="time-button" key={item.id} aria-label={`${movie.title}, ${item.time}, ${item.format}, ${item.language}. Ver función de demostración`} onClick={() => setSelection({ movie, screening: item })}>{item.time}<ArrowUpRight size={14} /></button>)}</div>
        </article>) : <div className="empty-state"><CalendarDays size={30} /><h3>Una pausa entre historias</h3><p>No hay funciones de demostración para esta selección.</p>{(!movieId || date !== startDate) && <button className="button button-outline" onClick={() => { setDate(startDate); if (!movieId) setFilter("all"); }}>{movieId ? "Volver al primer día" : "Ver todas las funciones"}</button>}{movieId && <Link href="/#horarios" className="text-link">Explorar otras películas <ArrowUpRight size={15} /></Link>}</div>}
      </div>
      <BookingDialog selection={selection} onClose={() => setSelection(null)} />
    </div>
  </section>;
}
