// ══════════════════════════════════════════════
// 13 · 404 GENERAL  →  cualquier URL que no existe
// Dónde se ejecuta: SERVIDOR
// Quién lo usa: Next lo usa solo
// Qué hace: Página «Plato vacío» con botón para volver.
// ══════════════════════════════════════════════

import BotonEnlace from "@/components/BotonEnlace";

// 404 GENERAL: se ve en cualquier dirección que no exista (ej: /pizzeria)
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-6xl" aria-hidden="true">🍽️</p>
      <h1 className="font-display text-4xl font-black">Plato vacío (404)</h1>
      <p className="text-carbon-600 dark:text-crema-200/80">Esta página no está en la carta.</p>
      <BotonEnlace href="/">Volver a la portada</BotonEnlace>
    </section>
  );
}
