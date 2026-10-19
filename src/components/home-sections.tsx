import Image from "next/image";
import Link from "@/components/proposals/variant-link";
import { ArrowRight, ArrowUpRight, MapPin, Ticket } from "lucide-react";
import { upcomingMovies } from "@/data/movies";
import { cinema } from "@/data/cinema";

export function Upcoming() {
  return <section className="section container upcoming-section" id="proximamente" aria-labelledby="upcoming-title">
    <div className="section-heading"><div><p className="eyebrow">LA EXPECTATIVA TAMBIÉN ES PARTE</p><h2 id="upcoming-title">Lo que se viene<span className="heading-dot">.</span></h2></div><p className="section-side-note">Más historias para encontrarnos.<br /><span>Títulos ilustrativos. Estrenos a confirmar.</span></p></div>
    <div className="upcoming-grid">{upcomingMovies.map((movie) => <Link key={movie.id} href={`/peliculas/${movie.id}`} className={`upcoming-card upcoming-${movie.id}`}>
      <Image src={movie.backdrop} alt={`Escena de ${movie.title}`} fill sizes="(max-width: 700px) 90vw, 45vw" />
      <div className="upcoming-overlay" /><span className="upcoming-badge">PRÓXIMAMENTE · DEMO</span>
      <div className="upcoming-content"><div><p>{movie.genres.join(" / ")}</p><h3>{movie.title}</h3></div><span className="round-arrow"><ArrowUpRight size={24} /></span></div>
    </Link>)}</div>
  </section>;
}

export function Promotions() {
  return <section className="container promotions-section" id="promociones" aria-labelledby="promotions-title">
    <div className="promotion-visual" aria-hidden="true"><div className="decorative-ticket"><span>CINES FÉNIX</span><Image src="/brand/identidad-A-v1/svg/fenix-isotipo-blanco.svg" alt="" width={38} height={46} className="ticket-symbol" style={{ margin: "14px auto 10px", display: "block" }} /><strong>El mejor<br />plan.</strong><div className="ticket-perforation" /><small>UNA INVITACIÓN A DESCONECTAR</small></div><span className="ticket-orbit orbit-one" /><span className="ticket-orbit orbit-two" /></div>
    <div className="promotion-content"><p className="eyebrow">MÁS MOTIVOS PARA VENIR</p><h2 id="promotions-title">El cine se disfruta<br />más cuando se comparte.</h2><p>Una salida con amigos, una cita o ese momento para vos. Consultá los beneficios disponibles y encontrá tu próxima excusa para venir.</p><a className="text-link" href={cinema.officialUrl} target="_blank" rel="noopener noreferrer">Consultar promociones oficiales <ArrowUpRight size={18} /><span className="sr-only">, abre otra pestaña</span></a><p className="promotion-note">No hay promociones ni precios confirmados en este prototipo.</p></div>
  </section>;
}

export function CinemaInfo() {
  return <section className="section container cinema-section" id="el-cine" aria-labelledby="cinema-title">
    <div className="cinema-intro"><p className="eyebrow">DE VILLA MERCEDES. PARA VIVIRLO.</p><h2 id="cinema-title">Nos vemos<br />en el cine<span className="heading-dot">.</span></h2><p>Las luces bajan. La pantalla se enciende. Y por un rato, el mundo es otra historia.</p><p>Te esperamos en el Complejo Molino Fénix, en Villa Mercedes, San Luis.</p></div>
    <div className="cinema-details"><div className="address-block"><MapPin size={23} strokeWidth={1.4} /><div><p className="eyebrow">ENCONTRANOS</p><h3>{cinema.location}</h3><address>{cinema.address}<br />{cinema.city}, Argentina</address><a className="text-link" href={cinema.mapsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar <ArrowUpRight size={16} /><span className="sr-only">, abre Google Maps en otra pestaña</span></a></div></div><div className="contact-block" id="contacto"><Ticket size={22} strokeWidth={1.4} /><div><p className="eyebrow">BOLETERÍA Y CONSULTAS</p><p>Encontrá la programación vigente y los canales de atención en el sitio oficial.</p><a className="text-link" href={cinema.officialUrl} target="_blank" rel="noopener noreferrer">Contactar al cine <ArrowRight size={16} /><span className="sr-only"> en el sitio oficial, abre otra pestaña</span></a></div></div></div>
  </section>;
}
