// ══════════════════════════════════════════════
// 19 · 404 DE RECETA
// Dónde se ejecuta: SERVIDOR
// Quién lo usa: Lo activa notFound() en recetas/[id]/page.tsx
// Qué hace: Mensaje «Esa receta no existe» + enlace para volver.
// ══════════════════════════════════════════════

import Link from "next/link";

// 404 DE RECETA: lo enseña notFound() en /recetas/[id] cuando el id no existe (ej: /recetas/999999)
export default function RecetaNoEncontrada() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-tarjeta border-2 border-dashed border-carbon-900/30 p-10 text-center dark:border-crema-200/30">
      <p className="text-5xl" aria-hidden="true">🥄</p>
      <h1 className="font-display text-3xl font-black">Esa receta no existe</h1>
      <p className="text-carbon-600 dark:text-crema-200/80">Puede que el enlace esté mal o que la receta se haya borrado.</p>
      <Link href="/recetas" className="font-semibold text-tomate-600 underline underline-offset-4 dark:text-tomate-300">
        ← Volver a las recetas
      </Link>
    </div>
  );
}
