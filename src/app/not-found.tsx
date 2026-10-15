import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <section className="container not-found"><p className="eyebrow">ESCENA NO ENCONTRADA · 404</p><h1>Esta historia<br />no está en cartelera.</h1><p>La página que buscás no existe. Todavía hay muchas películas por descubrir.</p><Link className="button button-gold" href="/#cartelera"><ArrowLeft size={17} /> Volver a cartelera</Link></section>;
}
