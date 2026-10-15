import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  display: "swap", variable: "--font-inter", weight: "100 900",
});
const cormorant = localFont({
  src: [
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
  ], display: "swap", variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: { default: "Cines Fénix · El cine se vive acá", template: "%s | Cines Fénix" },
  description: "Propuesta de rediseño de Cines Fénix, Villa Mercedes. Explorá películas y funciones de demostración en una nueva experiencia de cine.",
  robots: { index: false, follow: false },
  openGraph: { title: "Cines Fénix · El cine se vive acá", description: "Prototipo de una nueva experiencia de cine en Villa Mercedes, San Luis.", locale: "es_AR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR" data-scroll-behavior="smooth" className={`${inter.variable} ${cormorant.variable}`}><body><Header /><main id="contenido">{children}</main><Footer /></body></html>;
}
