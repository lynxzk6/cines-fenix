import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { cinema } from "@/data/cinema";

export function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-main"><div><Brand footer /><p>Las buenas historias nos encuentran.</p></div><nav aria-label="Enlaces del pie de página"><Link href="/#cartelera">Cartelera</Link><Link href="/#horarios">Horarios</Link><Link href="/#proximamente">Próximamente</Link><Link href="/#contacto">Contacto</Link><a href={cinema.officialUrl} target="_blank" rel="noopener noreferrer">Sitio oficial <ArrowUpRight size={14} /></a></nav><div className="footer-location">VILLA MERCEDES<br /><span>SAN LUIS, ARGENTINA</span></div></div>
    <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} · Propuesta de rediseño para Cines Fénix.</span><span>Prototipo independiente · Programación de demostración</span><Link href="/acerca-del-prototipo">Acerca del prototipo</Link></div>
  </div></footer>;
}
