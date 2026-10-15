import Link from "next/link";

export function Brand({ footer = false }: { footer?: boolean }) {
  return <Link href="/#inicio" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="Cines Fénix, inicio">
    <span className="brand-small">CINES</span>
    <span className="brand-name">FÉNIX<span className="brand-star" aria-hidden="true">✦</span></span>
  </Link>;
}
