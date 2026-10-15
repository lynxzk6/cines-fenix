"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Ticket, X, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { cinema } from "@/data/cinema";

const links = [
  ["Cartelera", "/#cartelera"], ["Horarios", "/#horarios"], ["Próximamente", "/#proximamente"],
  ["Promociones", "/#promociones"], ["El cine", "/#el-cine"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) { setOpen(false); toggleRef.current?.focus(); }
    }
    const media = window.matchMedia("(min-width: 1100px)");
    const closeOnDesktop = () => { if (media.matches) setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    media.addEventListener("change", closeOnDesktop);
    return () => { window.removeEventListener("keydown", closeOnEscape); media.removeEventListener("change", closeOnDesktop); };
  }, [open]);

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <div className="demo-banner" id="inicio">PROPUESTA DE REDISEÑO <span aria-hidden="true">·</span> Cartelera y funciones de demostración</div>
    <header className="site-header">
      <div className="header-inner">
        <nav className="desktop-nav nav-left" aria-label="Programación">
          {links.slice(0, 3).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Brand />
        <nav className="desktop-nav nav-right" aria-label="Información y entradas">
          {links.slice(3).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <a className="button button-gold header-buy" href={cinema.officialUrl} target="_blank" rel="noopener noreferrer" aria-label="Comprar entradas en el sitio oficial, abre otra pestaña"><Ticket size={15} />Comprar entradas</a>
        </nav>
        <div className="mobile-header-actions">
          <a href={cinema.officialUrl} target="_blank" rel="noopener noreferrer" className="mobile-ticket" aria-label="Comprar entradas en el sitio oficial, abre otra pestaña"><Ticket size={21} /></a>
          <button ref={toggleRef} className="icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Cerrar menú" : "Abrir menú"}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegación móvil">
        {links.map(([label, href], index) => <Link key={href} href={href} onClick={() => setOpen(false)}><span className="nav-number">0{index + 1}</span>{label}<ArrowUpRight size={18} /></Link>)}
        <p>El cine, más cerca. Villa Mercedes, San Luis.</p>
      </nav>}
    </header>
  </>;
}
