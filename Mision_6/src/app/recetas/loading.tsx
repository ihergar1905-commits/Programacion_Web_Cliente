// ══════════════════════════════════════════════
// 16 · ESTADO DE CARGA de /recetas
// Dónde se ejecuta: SERVIDOR
// Quién lo usa: Next lo enseña solo mientras la página de /recetas (o /recetas/[id]) espera los datos
// Qué hace: Tarjetas grises que parpadean (animate-pulse).
// ══════════════════════════════════════════════

// Mientras el servidor prepara /recetas o /recetas/[id], Next enseña esto al instante
// (por dentro es un <Suspense> automático). El layout de /recetas sigue visible.
export default function Loading() {
  return (
    <div role="status" aria-label="Cargando recetas" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="aspect-4/3 animate-pulse rounded-tarjeta bg-crema-200 dark:bg-carbon-800" />
      ))}
    </div>
  );
}
