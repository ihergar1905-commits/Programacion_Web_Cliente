// ══════════════════════════════════════════════
// 5 · BARRA DE NAVEGACIÓN
// Dónde se ejecuta: SERVIDOR (dentro lleva ThemeToggle, que es cliente)
// Quién lo usa: app/layout.tsx
// Qué hace: Logo + enlaces (Link) a /recetas y /mis-recetas + botón de tema.
// ══════════════════════════════════════════════

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

// SERVIDOR: solo pinta enlaces. Dentro lleva una "isla" de cliente (ThemeToggle)
const ENLACES = [
  { href: "/recetas", texto: "Recetas" },
  { href: "/mis-recetas", texto: "Mis recetas" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-carbon-900 bg-crema-50/90 backdrop-blur dark:border-crema-200/20 dark:bg-carbon-950/85">
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-black md:text-2xl">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-tomate-600 text-lg">🍳</span>
          <span className="hidden sm:inline">
            Culinary<span className="text-tomate-600 dark:text-tomate-400">Odyssey</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-8">
          <ul className="flex items-center gap-4 font-medium md:gap-8">
            {ENLACES.map((enlace) => (
              <li key={enlace.href}>
                <Link href={enlace.href} className="underline-offset-8 transition hover:text-tomate-600 hover:underline dark:hover:text-tomate-300">
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
