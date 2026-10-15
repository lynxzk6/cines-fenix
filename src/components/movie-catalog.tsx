"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { showingMovies } from "@/data/movies";
import { MovieCard } from "./movie-card";

const genres = ["Todas", "Ciencia ficción", "Animación"];
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function MovieCatalog() {
  const [genre, setGenre] = useState("Todas");
  const [query, setQuery] = useState("");
  const filtered = showingMovies.filter((movie) => (genre === "Todas" || movie.genres.includes(genre)) && normalize(movie.title).includes(normalize(query.trim())));
  return <section className="section container" id="cartelera" aria-labelledby="cartelera-title">
    <div className="section-heading"><div><p className="eyebrow">EL MEJOR PLAN EMPIEZA ACÁ</p><h2 id="cartelera-title">En cartelera<span className="heading-dot">.</span></h2></div><p className="section-side-note">Encontrá tu próxima gran historia.<br /><span>Selección ilustrativa, no oficial.</span></p></div>
    <div className="catalog-toolbar">
      <div className="genre-filters" role="group" aria-label="Filtrar películas por género">{genres.map((item) => <button className={genre === item ? "genre-filter selected" : "genre-filter"} key={item} onClick={() => setGenre(item)} aria-pressed={genre === item}>{item}{item === "Todas" && <span>{showingMovies.length.toString().padStart(2, "0")}</span>}</button>)}</div>
      <label className="search-field"><Search size={16} /><span className="sr-only">Buscar película</span><input type="search" placeholder="Buscá una película" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button onClick={() => setQuery("")} aria-label="Limpiar búsqueda"><X size={16} /></button>}</label>
    </div>
    <p className="sr-only" role="status">{filtered.length} películas encontradas</p>
    {filtered.length ? <div className="movie-grid">{filtered.map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index} />)}</div> : <div className="empty-state"><SlidersHorizontal size={28} /><h3>No encontramos esa película</h3><p>Probá con otro título o explorá toda la selección.</p><button className="button button-outline" onClick={() => { setQuery(""); setGenre("Todas"); }}>Ver todas las películas</button></div>}
  </section>;
}
