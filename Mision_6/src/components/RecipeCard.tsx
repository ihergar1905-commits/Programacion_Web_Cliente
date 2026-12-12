// ══════════════════════════════════════════════
// 8 · TARJETA DE RECETA
// Dónde se ejecuta: SERVIDOR (es un enlace, no tiene clics propios)
// Quién lo usa: app/page.tsx y recetas/page.tsx
// Qué hace: Foto + nombre + categoría. Toda la tarjeta enlaza a /recetas/[id].
// ══════════════════════════════════════════════

import Image from "next/image";
import Link from "next/link";
import type { RecetaResumen } from "@/lib/tipos";

// SERVIDOR: la tarjeta no tiene clics propios, es un enlace a /recetas/[id]
export default function RecipeCard({ receta }: { receta: RecetaResumen }) {
  return (
    <Link
      href={`/recetas/${receta.id}`}
      className="group flex flex-col overflow-hidden rounded-tarjeta border-2 border-carbon-900 bg-white shadow-tarjeta transition hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tomate-500 motion-safe:animate-entrada dark:border-crema-200/20 dark:bg-carbon-900"
    >
      {receta.image && (
        <Image
          src={receta.image}
          alt={receta.title}
          width={400}
          height={300}
          className="aspect-4/3 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg leading-snug font-bold">{receta.title}</h3>
        {receta.category && (
          <span className="mt-auto w-fit rounded-boton bg-azafran-200 px-3 py-0.5 text-xs font-semibold text-carbon-900">
            {receta.category}
          </span>
        )}
      </div>
    </Link>
  );
}
