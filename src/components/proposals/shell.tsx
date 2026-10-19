"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Link from "./variant-link";
import { cinema } from "@/data/cinema";
import { isDesign, type Design } from "./config";
import { ColorModeSelector, useMinimalistColorMode, type ColorMode } from "./color-mode";

export function ProposalLogo({ design, mode = "light" }: { design: Design; mode?: ColorMode }) {
  return <img className="proposal-logo" src={`/brand/identidad-A-v1/svg/fenix-horizontal-${design === "minimalista" && mode === "light" ? "color" : "oscuro"}.svg`} alt="Cines Fénix" width="240" height="100" />;
}

function ProposalHeader({ design, mode, onModeChange }: { design: Design; mode: ColorMode; onModeChange: (mode: ColorMode) => void }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return <><a className="skip-link" href="#contenido">Saltar al contenido</a><div className="proposal-notice">VILLA MERCEDES, SAN LUIS <span>Propuesta visual · Cartelera de demostración</span>{design === "minimalista" && <ColorModeSelector mode={mode} onChange={onModeChange} />}</div><header className="proposal-header"><Link href="/" className="proposal-brand" aria-label="Cines Fénix, inicio"><ProposalLogo design={design} mode={mode} /></Link><nav className={open ? "proposal-nav is-open" : "proposal-nav"} id="proposal-nav" aria-label="Navegación principal">{[["Cartelera", "cartelera"], ["Horarios", "horarios"], ["Próximamente", "proximamente"], ["Promociones", "promociones"], ["El cine", "el-cine"]].map(([text, id]) => <Link onClick={() => setOpen(false)} key={id} href={`/#${id}`}>{text}</Link>)}<a className="button button-gold" href={cinema.officialUrl} target="_blank" rel="noopener noreferrer">Comprar entradas <ArrowUpRight size={16} /><span className="sr-only">en sitio oficial, abre otra pestaña</span></a></nav><button ref={toggle} className="proposal-menu icon-button" aria-controls="proposal-nav" aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></header></>;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { mode, chooseMode } = useMinimalistColorMode();
  const path = usePathname();
  if (path.startsWith("/comparar")) return <>{children}</>;
  const design = path.split("/")[2];
  if (!path.startsWith("/propuestas/") || !isDesign(design)) return <><Header /><main id="contenido">{children}</main><Footer /></>;
  return <div className={`proposal proposal-${design}`} data-color-mode={design === "minimalista" ? mode : undefined}><ProposalHeader design={design} mode={mode} onModeChange={chooseMode} /><main id="contenido">{children}</main><footer className="proposal-footer"><div><ProposalLogo design={design} mode={mode} /><p>Historias que se quedan con vos.</p></div><nav aria-label="Enlaces útiles"><Link href="/#horarios">Elegí tu próxima función <ArrowRight size={18} /></Link><Link href="/#contacto">Contacto y ubicación</Link><Link href="/acerca-del-prototipo">Acerca de esta demostración</Link><Link href="/comparar" target="_top">Comparar las cuatro versiones</Link></nav><small>Prototipo independiente. Películas y funciones ilustrativas. Sin venta de entradas.<br />Complejo Molino Fénix · Villa Mercedes, San Luis.</small></footer></div>;
}
