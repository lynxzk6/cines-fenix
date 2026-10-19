import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "./variant-link";
import type { Design } from "./config";
import { movies } from "@/data/movies";

export function ProposalHero({ design }: { design: Design }) {
  const film = movies[0];
  return <section className="art-hero" aria-labelledby="art-title"><div className="art-image"><Image src={film.backdrop} alt="Los Fremen frente a un gusano de arena en Arrakis" fill preload sizes="(max-width: 800px) 100vw, 75vw" /><span className="art-image-caption">DUNA: PARTE DOS / DENIS VILLENEUVE</span></div><div className="art-copy"><p className="eyebrow">{design === "premium" ? "EL ARTE DE VIVIR EL CINE" : design === "inmersiva" ? "TU PRÓXIMA GRAN HISTORIA" : "UN LUGAR PARA OTRAS HISTORIAS"}</p><h1 id="art-title">{design === "premium" ? <>La vida,<br />en pantalla<br /><em>grande.</em></> : design === "inmersiva" ? <>SENTÍ.<br />MIRÁ.<br /><span>VIVÍ CINE.</span></> : <>Una pausa.<br />Una película.<br /><em>Todo un mundo.</em></>}</h1><p className="art-description">{design === "premium" ? "Hay historias que merecen toda tu atención. Dejá el mundo afuera. El cine empieza acá." : design === "inmersiva" ? "Bajá las luces. Subí la emoción. Tu próxima salida empieza en Fénix." : "Las mejores historias se disfrutan sin apuro. Encontrá la tuya en Cines Fénix."}</p><div className="art-actions"><Link className="button button-gold" href={`/peliculas/${film.id}#funciones`}>Ver funciones <ArrowRight size={18} /></Link><Link className="art-detail" href={`/peliculas/${film.id}`}>Más información <ArrowUpRight size={17} /></Link></div></div><div className="art-feature"><span>01 / SELECCIÓN DESTACADA</span><Link href={`/peliculas/${film.id}`}><strong>Duna: Parte dos</strong><ArrowUpRight size={22} /></Link><p>Ciencia ficción <span>·</span> 166 min <span>·</span> 2D / Subtitulada</p></div></section>;
}
