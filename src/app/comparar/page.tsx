"use client";

import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

const versions = [{ id: "original", label: "Original", color: "#BEA780" }, { id: "premium", label: "A · Premium", color: "#C79A52" }, { id: "inmersiva", label: "B · Inmersiva", color: "#B50926" }, { id: "minimalista", label: "C · Minimalista", color: "#fff9ef" }];
export default function Compare() {
  const [version, setVersion] = useState("original");
  const [source, setSource] = useState("/");
  const frame = useRef<HTMLIFrameElement>(null);
  function switchVersion(id: string) {
    const location = frame.current?.contentWindow?.location;
    const current = location ? location.pathname.replace(/^\/propuestas\/(premium|inmersiva|minimalista)/, "") + location.search + location.hash : "/";
    const next = (id === "original" ? "" : `/propuestas/${id}`) + (current.startsWith("/") ? current : `/${current}`);
    setVersion(id); setSource(next);
  }
  return <main className="comparison"><div className="comparison-bar"><div className="comparison-label">FÉNIX <span>ESTUDIO DE DISEÑO</span></div><div className="comparison-options" role="group" aria-label="Elegir propuesta visual">{versions.map(item => <button key={item.id} aria-pressed={item.id === version} onClick={() => switchVersion(item.id)}><i style={{ background: item.color }} />{item.label}</button>)}</div><a href={source} onClick={event => { const url = frame.current?.contentWindow?.location; if (url) event.currentTarget.href = url.href; }} target="_blank" rel="noopener noreferrer" aria-label="Abrir versión en otra pestaña"><ExternalLink size={18} /></a></div><iframe ref={frame} src={source} title={`Propuesta ${version} de Cines Fénix`} onLoad={() => { const url = frame.current?.contentWindow?.location; if (url && url.pathname.startsWith("/comparar")) { setSource("/"); setVersion("original"); } }} /></main>;
}
