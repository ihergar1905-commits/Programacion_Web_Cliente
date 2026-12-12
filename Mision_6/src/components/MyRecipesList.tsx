"use client"; // CLIENTE: pide la lista desde el navegador (useQuery) y tiene botones de borrar

// ══════════════════════════════════════════════
// 27 · LISTA «MIS RECETAS»
// Dónde se ejecuta: CLIENTE
// Quién lo usa: app/mis-recetas/page.tsx
// Qué hace: useQuery hace GET a mi API y pinta la lista (cargando / error / vacía / con recetas).
//           Cada receta tiene un botón Borrar que hace DELETE y luego invalida la lista.
// ══════════════════════════════════════════════

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { borrarMiReceta, MIS_RECETAS_KEY, pedirMisRecetas } from "@/lib/misRecetasApi";

export default function MyRecipesList() {
  const { data: recetas, isPending, isError, error, refetch, isFetching } = useQuery({
    queryKey: MIS_RECETAS_KEY, // con qué etiqueta se guarda en la caché
    queryFn: pedirMisRecetas, // el GET
  });

  const queryClient = useQueryClient();
  const borrar = useMutation({
    mutationFn: borrarMiReceta, // el DELETE
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MIS_RECETAS_KEY }),
  });

  // 1) Primera carga
  if (isPending) return <p role="status" className="p-6 text-carbon-500">⏳ Cargando tus recetas…</p>;

  // 2) Falló el GET
  if (isError) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-tarjeta border-2 border-tomate-600 p-6">
        <p>❌ {error.message}</p>
        <button type="button" onClick={() => refetch()} className="rounded-boton border-2 border-carbon-900 px-4 py-1.5 font-semibold dark:border-crema-100">🔄 Reintentar</button>
      </div>
    );
  }

  // 3) Hay datos
  return (
    <section aria-labelledby="mis-title">
      <h2 id="mis-title" className="mb-4 font-display text-2xl font-bold">
        📋 Mis recetas ({recetas.length})
        {isFetching && <small className="ml-2 text-sm font-normal text-carbon-500">· actualizando…</small>}
      </h2>

      {recetas.length === 0 ? (
        <p className="rounded-tarjeta border-2 border-dashed border-carbon-900/20 p-6 text-center dark:border-crema-200/20">Todavía no has guardado ninguna receta.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {recetas.map((r) => (
            <li key={r.id} className="flex items-start justify-between gap-4 rounded-tarjeta border-2 border-carbon-900/20 bg-white p-4 dark:border-crema-200/20 dark:bg-carbon-800">
              <div>
                <h3 className="font-display text-lg font-bold">{r.nombre} {r.vegana && "🌱"}</h3>
                <p className="text-sm text-carbon-500 dark:text-crema-200/70">{r.categoria} · ⏱️ {r.minutos} min · {r.dificultad}</p>
                <p className="mt-1 text-sm">{r.ingredientes}</p>
              </div>
              <button
                type="button"
                onClick={() => borrar.mutate(r.id)}
                disabled={borrar.isPending}
                aria-label={`Borrar ${r.nombre}`}
                className="rounded-boton border-2 border-carbon-900/40 px-3 py-1 text-sm font-semibold hover:border-tomate-600 hover:text-tomate-600 disabled:opacity-50 dark:border-crema-200/40"
              >
                🗑️ Borrar
              </button>
            </li>
          ))}
        </ul>
      )}
      {borrar.isError && <p role="alert" className="mt-3 text-sm text-tomate-600">❌ {borrar.error.message}</p>}
    </section>
  );
}
