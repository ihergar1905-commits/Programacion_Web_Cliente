// ══════════════════════════════════════════════
// 15 · LISTA DE RECETAS  →  /recetas, /recetas?q=pasta, /recetas?categoria=Beef
// Dónde se ejecuta: SERVIDOR (async)
// Quién lo usa: Next la usa sola
// Qué hace: Lee searchParams de la URL y pide a TheMealDB por texto o por categoría.
// ══════════════════════════════════════════════

import type { Metadata } from "next";
import RecipeCard from "@/components/RecipeCard";
import { buscarRecetas, recetasPorCategoria } from "@/lib/mealdb";

export const metadata: Metadata = { title: "Recetas" };

// /recetas (servidor). Lee la URL: /recetas?q=pasta o /recetas?categoria=Beef
// searchParams llega como Promise en Next 16: hay que esperarla con await
export default async function RecetasPage({ searchParams }: PageProps<"/recetas">) {
  const { q, categoria } = await searchParams;
  const texto = typeof q === "string" ? q : "";
  const cat = typeof categoria === "string" ? categoria : "";

  // Si hay categoría filtramos por ella; si no, buscamos por texto ("" = lista variada)
  const recetas = cat ? await recetasPorCategoria(cat) : await buscarRecetas(texto);
  const titulo = cat ? `Categoría: ${cat}` : texto ? `Resultados para «${texto}»` : "Todas las recetas";

  return (
    <section aria-labelledby="lista-title">
      <h1 id="lista-title" className="mb-6 font-display text-3xl font-bold">
        {titulo} <span className="text-lg font-normal text-carbon-500">({recetas.length})</span>
      </h1>

      {recetas.length === 0 ? (
        <p className="rounded-tarjeta border-2 border-dashed border-carbon-900/20 p-8 text-center text-lg dark:border-crema-200/20">
          🔍 No hay recetas para esa búsqueda. Prueba con otra palabra.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {recetas.map((receta) => (
            <RecipeCard key={receta.id} receta={receta} />
          ))}
        </div>
      )}
    </section>
  );
}
