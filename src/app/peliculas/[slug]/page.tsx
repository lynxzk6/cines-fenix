import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/proposals/variant-link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Play, Ticket } from "lucide-react";
import { getMovie, movies } from "@/data/movies";
import { cinema } from "@/data/cinema";
import { localDateKey } from "@/lib/dates";
import { Schedule } from "@/components/schedule";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return movies.map((movie) => ({ slug: movie.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const movie = getMovie((await params).slug);
  return { title: movie?.title ?? "Película no encontrada", description: movie ? `${movie.title}. ${movie.synopsis} Selección de demostración.` : undefined };
}

export default async function MoviePage({ params }: Props) {
  const movie = getMovie((await params).slug);
  if (!movie) notFound();
  return <>
    <section className={`detail-hero detail-${movie.id}`}>
      <Image src={movie.backdrop} alt={`Escena de ${movie.title}`} fill preload sizes="100vw" className="detail-backdrop" /><div className="detail-shade" />
      <div className="container detail-hero-content"><Link href="/#cartelera" className="back-link"><ArrowLeft size={16} /> Volver a cartelera</Link><div><p className="eyebrow">{movie.status === "showing" ? "SELECCIÓN EN CARTELERA" : "PRÓXIMAMENTE"} · DEMOSTRACIÓN</p><h1>{movie.title}</h1><p className="detail-tagline">{movie.tagline}</p></div></div>
    </section>
    <section className="container film-information" aria-label={`Información de ${movie.title}`}>
      <div className="detail-poster"><Image src={movie.poster} alt={`Afiche de ${movie.title}`} width={360} height={540} sizes="(max-width: 650px) 130px, 260px" /></div>
      <div className="film-description"><div className="film-meta"><span>{movie.year}</span><span>{movie.duration} min</span><span>{movie.genres.join(" / ")}</span></div><h2>La historia</h2><p>{movie.synopsis}</p><dl className="film-facts"><div><dt>Dirección</dt><dd>{movie.director}</dd></div><div><dt>Clasificación por edades</dt><dd>{movie.classification} por el cine</dd></div><div><dt>Formatos de ejemplo</dt><dd>{movie.formats.join(" / ")}</dd></div><div><dt>Idioma de ejemplo</dt><dd>{movie.languages.join(" / ")}</dd></div></dl><div className="film-actions"><a href={cinema.officialUrl} className="button button-gold" target="_blank" rel="noopener noreferrer"><Ticket size={17} /> Ir a la compra oficial <ArrowUpRight size={16} /><span className="sr-only">, abre otra pestaña</span></a>{movie.trailerUrl && <a className="button button-outline" href={movie.trailerUrl} target="_blank" rel="noopener noreferrer"><Play size={16} /> Ver tráiler <span className="sr-only">en YouTube, abre otra pestaña</span></a>}</div><p className="film-disclaimer">Película incluida como ejemplo visual. Consultá su exhibición y clasificación oficial antes de comprar.</p></div>
    </section>
    <Schedule key={movie.id} startDate={localDateKey()} movieId={movie.id} id="funciones" />
  </>;
}
