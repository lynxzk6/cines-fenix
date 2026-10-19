import Image from "next/image";
import Link from "@/components/proposals/variant-link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Movie } from "@/lib/types";

export function MovieCard({ movie, index }: { movie: Movie; index: number }) {
  return <article className="movie-card">
    <Link className="poster-link" href={`/peliculas/${movie.id}`} aria-label={`Ver detalles de ${movie.title}`}>
      <Image src={movie.poster} alt={`Afiche de ${movie.title}`} fill sizes="(max-width: 600px) 44vw, (max-width: 1000px) 29vw, 22vw" className="poster-image" />
      <div className="poster-topline"><span className="poster-label">{index === 0 ? "DESTACADA" : movie.formats.join(" / ")}</span><span className="poster-arrow"><ArrowUpRight size={19} /></span></div>
      <div className="poster-hover"><span>Descubrí la película</span><ArrowRight size={20} /></div>
    </Link>
    <div className="movie-card-info">
      <p className="movie-genre">{movie.genres[0]} <span>·</span> {movie.duration} min</p>
      <h3><Link href={`/peliculas/${movie.id}`}>{movie.title}</Link></h3>
      <p className="movie-language">{movie.formats.join(" / ")} <span>·</span> {movie.languages.join(" / ")}</p>
      <p className="movie-rating">Clasificación: {movie.classification.toLowerCase()}</p>
      <Link className="card-action" href={`/peliculas/${movie.id}#funciones`}>Ver horarios <ArrowRight size={15} /></Link>
    </div>
  </article>;
}
