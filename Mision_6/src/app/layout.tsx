// ══════════════════════════════════════════════
// 11 · LAYOUT RAÍZ: el marco de TODA la web
// Dónde se ejecuta: SERVIDOR
// Quién lo usa: Next lo usa SOLO, en todas las páginas (por llamarse layout.tsx en app/)
// Qué hace: html + body + Navbar + {children} (la página que toque) + Footer. También carga fuentes, metadatos y el script del tema.
// ══════════════════════════════════════════════

import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// next/font descarga las fuentes en el build y las sirve desde nuestra web (sin pedir nada a Google en cada visita)
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Metadatos (SEO): título de la pestaña. %s lo rellena cada página con su propio título
export const metadata: Metadata = {
  title: { default: "Culinary Odyssey", template: "%s · Culinary Odyssey" },
  description: "Recetas del mundo y tus propias recetas, con Next.js.",
};

// Se ejecuta ANTES de pintar: pone la clase dark si el usuario la eligió (o si su sistema es oscuro).
// Así no hay "parpadeo" de claro a oscuro al cargar.
const SCRIPT_TEMA = `
  const guardado = localStorage.getItem("culinary:theme");
  const sistemaOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (guardado === "dark" || (!guardado && sistemaOscuro)) document.documentElement.classList.add("dark");
`;

// LAYOUT RAÍZ (servidor): el marco común de TODAS las páginas. children = la página que toque
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: el script de arriba cambia la clase de <html> antes que React, y es a propósito
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
