import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MoveDown } from "lucide-react";
import { movies } from "@/data/movies";

export function Hero() {
  const movie = movies[0];
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <Image src={movie.backdrop} alt="Un gusano de arena emerge sobre los Fremen en el desierto de Arrakis" fill preload sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="container hero-content">
        <div className="eyebrow hero-eyebrow"><span className="gold-rule" /> LA HISTORIA SE VIVE ACÁ</div>
        <p className="hero-intro">Hay historias que merecen<br />una pantalla más grande.</p>
        <h1 id="hero-title">Duna<span>Parte dos</span></h1>
        <div className="hero-meta"><span>CIENCIA FICCIÓN</span><span className="meta-dot">·</span><span>166 MIN</span><span className="outline-tag">2D</span></div>
        <p className="hero-description">Volvé a Arrakis. Dejá que todo lo demás espere.</p>
        <div className="hero-buttons">
          <Link href={`/peliculas/${movie.id}#funciones`} className="button button-gold">Ver funciones <ArrowRight size={17} /></Link>
          <Link href={`/peliculas/${movie.id}`} className="button button-outline">Más información</Link>
        </div>
      </div>
      <div className="container hero-bottom"><span>SELECCIÓN DE DEMOSTRACIÓN</span><a href="#cartelera">DESCUBRÍ LA CARTELERA <MoveDown size={15} /></a><span className="hero-credit">UNA PELÍCULA DE DENIS VILLENEUVE</span></div>
    </section>
    <div className="location-strip"><div className="container location-strip-inner"><span><MapPin size={15} /> Complejo Molino Fénix <span className="location-divider">/</span> <span className="location-city">Villa Mercedes, San Luis</span></span><span className="location-motto">Tu lugar. Tu película. Tu momento.</span></div></div>
  </>;
}
