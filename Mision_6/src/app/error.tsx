"use client"; // Next OBLIGA a que error.tsx sea de cliente: tiene un botón (onClick) para reintentar

// ══════════════════════════════════════════════
// 29 · ESTADO DE ERROR GENERAL (toda la web)
// Dónde se ejecuta: CLIENTE (Next lo obliga)
// Quién lo usa: Next lo enseña si algo falla en una página que no tiene su propio error.tsx (portada, /mis-recetas…)
// Qué hace: mensaje de error + botón Reintentar (retry). El de recetas/ sigue mandando dentro de su carpeta.
// ══════════════════════════════════════════════

import Link from "next/link";

export default function ErrorGeneral({ error, retry }: { error: unknown; retry: () => void }) {
  console.error(error); // para verlo en la consola (F12)

  return (
    <div role="alert" className="mx-auto my-16 flex max-w-xl flex-col items-center gap-4 rounded-tarjeta border-2 border-tomate-600 bg-tomate-300/15 p-8 text-center">
      <p className="text-5xl" aria-hidden="true">🔥</p>
      <h1 className="font-display text-2xl font-bold">Algo se ha quemado en la cocina</h1>
      <p className="text-carbon-600 dark:text-crema-200/80">Ha fallado algo al preparar esta página.</p>
      <div className="flex gap-3">
        <button type="button" onClick={() => retry()} className="rounded-boton border-2 border-carbon-900 bg-crema-50 px-5 py-2 font-semibold text-carbon-900 hover:bg-azafran-300">🔄 Reintentar</button>
        <Link href="/" className="rounded-boton border-2 border-carbon-900 px-5 py-2 font-semibold dark:border-crema-100">Ir a la portada</Link>
      </div>
    </div>
  );
}
