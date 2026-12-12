"use client"; // Next OBLIGA a que error.tsx sea de cliente: tiene un botón (onClick) para reintentar

// ══════════════════════════════════════════════
// 17 · ESTADO DE ERROR de /recetas
// Dónde se ejecuta: CLIENTE (Next lo obliga: tiene el botón Reintentar)
// Quién lo usa: Next lo enseña solo si algo lanza un error dentro de /recetas
// Qué hace: Mensaje de error + botón que llama a retry() para volver a intentarlo.
// ══════════════════════════════════════════════

// Si algo lanza un error dentro de /recetas (ej: TheMealDB caída), se ve esto en vez de romper toda la web.
// En Next 16.5 la función para reintentar se llama retry(): vuelve a pedir los datos y a pintar.
export default function ErrorRecetas({ error, retry }: { error: unknown; retry: () => void }) {
  console.error(error); // para verlo en la consola (F12)

  return (
    <div role="alert" className="flex flex-col items-center gap-4 rounded-tarjeta border-2 border-tomate-600 bg-tomate-300/15 p-8 text-center">
      <p className="text-5xl" aria-hidden="true">🔥</p>
      <h2 className="font-display text-2xl font-bold">Se nos ha quemado la cocina</h2>
      <p className="text-carbon-600 dark:text-crema-200/80">No hemos podido traer las recetas. Puede que TheMealDB no responda.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-boton border-2 border-carbon-900 bg-crema-50 px-5 py-2 font-semibold text-carbon-900 transition hover:bg-azafran-300"
      >
        🔄 Reintentar
      </button>
    </div>
  );
}
