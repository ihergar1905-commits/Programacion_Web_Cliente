// ══════════════════════════════════════════════
// 18 · DETALLE DE UNA RECETA  →  RUTA DINÁMICA /recetas/52772
// Dónde se ejecuta: SERVIDOR (async)
// Quién lo usa: Next la usa sola; [id] = lo que venga en la URL
// Qué hace: Pide la receta por su id; si no existe llama a notFound(). Pasa los ingredientes a PantryChecklist.
// ══════════════════════════════════════════════

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PantryChecklist from "@/components/PantryChecklist";
import { getYoutubeEmbedUrl } from "@/lib/logic";
import { obtenerReceta } from "@/lib/mealdb";

// RUTA DINÁMICA /recetas/[id] (servidor). La carpeta [id] captura lo que haya en la URL:
// /recetas/52772 → params = { id: "52772" }. Una sola página sirve para miles de recetas.

// Título de la pestaña con el nombre del plato (Next no repite el fetch: lo recuerda en la misma petición)
export async function generateMetadata({ params }: PageProps<"/recetas/[id]">): Promise<Metadata> {
  const { id } = await params;
  const receta = await obtenerReceta(id);
  return { title: receta ? receta.title : "Receta no encontrada" };
}

export default async function RecetaPage({ params }: PageProps<"/recetas/[id]">) {
  const { id } = await params;
  const receta = await obtenerReceta(id);

  // Si no existe, cortamos aquí y Next enseña not-found.tsx (con código 404)
  if (!receta) notFound();

  const video = getYoutubeEmbedUrl(receta.youtube);

  return (
    <article className="flex flex-col gap-8 motion-safe:animate-entrada">
      <header className="grid items-center gap-6 md:grid-cols-2">
        {receta.image && (
          <Image src={receta.image} alt={receta.title} width={600} height={600} priority className="aspect-square w-full rounded-tarjeta border-2 border-carbon-900 object-cover" />
        )}
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-4xl leading-tight font-black">{receta.title}</h1>
          <p className="w-fit rounded-boton bg-azafran-200 px-3 py-1 text-sm font-semibold text-carbon-900">
            {receta.category} · {receta.area}
          </p>
          <p className="font-medium text-oliva-700 dark:text-oliva-300">🥕 {receta.ingredientes.length} ingredientes</p>
        </div>
      </header>

      {/* Frontera servidor → cliente: los datos ya cargados pasan por props a la "isla" interactiva */}
      <PantryChecklist ingredientes={receta.ingredientes} />

      <section>
        <h2 className="mb-3 font-display text-2xl font-bold">👩‍🍳 Preparación</h2>
        <p className="leading-relaxed whitespace-pre-line text-carbon-700 dark:text-crema-200/85">{receta.instructions}</p>
      </section>

      {video && (
        <section>
          <h2 className="mb-3 font-display text-2xl font-bold">🎬 Vídeo</h2>
          <iframe src={video} title={`Vídeo de ${receta.title}`} allowFullScreen className="aspect-video w-full rounded-tarjeta border-2 border-carbon-900" />
        </section>
      )}
    </article>
  );
}
