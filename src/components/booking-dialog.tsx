"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Ticket, X } from "lucide-react";
import type { Movie, Screening } from "@/lib/types";
import { cinema } from "@/data/cinema";
import { getCinemaDates } from "@/lib/dates";

export function BookingDialog({ selection, onClose }: { selection: { movie: Movie; screening: Screening } | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (selection && !dialog?.open) dialog?.showModal();
    if (!selection && dialog?.open) dialog.close();
  }, [selection]);
  useEffect(() => {
    if (!selection) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [selection]);

  return <dialog ref={ref} className="booking-dialog" onCancel={onClose} onClose={onClose} onKeyDown={(event) => {
    if (event.key !== "Tab") return;
    const items = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]');
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="booking-title" aria-describedby="booking-description">
    {selection && <div className="dialog-content">
      <button className="icon-button dialog-close" autoFocus onClick={onClose} aria-label="Cerrar detalle de función"><X size={20} /></button>
      <Ticket className="dialog-ticket" size={30} /><p className="eyebrow">TU PRÓXIMA SALIDA</p>
      <h2 id="booking-title">{selection.movie.title}</h2>
      <div className="booking-summary"><p>{getCinemaDates(selection.screening.date, 1)[0].full}</p><strong>{selection.screening.time} <span>h</span></strong><p>{selection.screening.format} · {selection.screening.language}</p></div>
      <p id="booking-description" className="booking-notice"><strong>Esta función es de demostración.</strong> No representa disponibilidad real y no se realizó ninguna reserva. Consultá la programación y comprá en el sitio oficial.</p>
      <a className="button button-gold" href={cinema.officialUrl} target="_blank" rel="noopener noreferrer">Ir a la compra oficial <ArrowUpRight size={17} /><span className="sr-only">, abre otra pestaña</span></a>
      <button className="dialog-back" onClick={onClose}>Seguir explorando</button>
    </div>}
  </dialog>;
}
