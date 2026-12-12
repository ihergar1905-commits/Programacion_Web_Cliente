// ══════════════════════════════════════════════
// 12 · PORTADA  →  URL: /
// Dónde se ejecuta: SERVIDOR (async: pide datos antes de mandar la página)
// Quién lo usa: Next la usa sola (page.tsx en app/)
// Qué hace: Hero de la M5 + 6 recetas destacadas pedidas a TheMealDB en el servidor.
// ══════════════════════════════════════════════

import BotonEnlace from "@/components/BotonEnlace";
import RecipeCard from "@/components/RecipeCard";
import { buscarRecetas } from "@/lib/mealdb";

const MOSAICO = [
  { emoji: "🍅", nombre: "Tomate", fondo: "bg-tomate-400" },
  { emoji: "🧄", nombre: "Ajo", fondo: "bg-crema-200 dark:bg-crema-300" },
  { emoji: "🌶️", nombre: "Guindilla", fondo: "bg-tomate-600" },
  { emoji: "🫒", nombre: "Aceituna", fondo: "bg-oliva-300" },
  { emoji: "🍋", nombre: "Limón", fondo: "bg-azafran-300" },
  { emoji: "🧅", nombre: "Cebolla", fondo: "bg-tomate-300" },
];

// PORTADA (servidor). Es "async": puede esperar a los datos ANTES de mandar el HTML.
// Nada de useEffect ni "Cargando...": la página llega ya con las recetas dentro.
export default async function Home() {
  const destacadas = (await buscarRecetas("")).slice(0, 6); // 6 recetas de TheMealDB

  return (
    <>
      <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-4 pt-10 pb-16 md:px-8 md:pt-16">
        <div className="grid items-center gap-12 md:grid-cols-2 xl:gap-20">
          <div className="motion-safe:animate-entrada">
            <p className="mb-5 inline-flex items-center gap-2 rounded-boton border-2 border-carbon-900 bg-azafran-300 px-4 py-1 text-sm font-semibold text-carbon-900 dark:border-azafran-300">
              <span aria-hidden="true">✨</span> Ahora con Next.js: servidor + cliente
            </p>
            <h1 id="hero-title" className="font-display text-4xl leading-none font-black text-balance md:text-5xl xl:text-7xl">
              Cocina lo que <span className="rounded-lg bg-azafran-300 px-2 text-carbon-900">ya tienes</span> en la nevera.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-carbon-600 md:text-xl dark:text-crema-200/80">
              Explora recetas de todo el mundo por categorías, ábrelas en su propia página y apunta tus recetas en tu recetario personal.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <BotonEnlace href="/recetas">Explorar recetas →</BotonEnlace>
              <BotonEnlace href="/mis-recetas" variante="borde">Mi recetario</BotonEnlace>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 motion-safe:animate-entrada md:gap-4">
            {MOSAICO.map((ficha) => (
              <figure key={ficha.nombre} className={`${ficha.fondo} grid aspect-square place-items-center rounded-tarjeta border-2 border-carbon-900 shadow-sello transition hover:-rotate-3 dark:shadow-none`}>
                <span className="text-4xl md:text-5xl" aria-hidden="true">{ficha.emoji}</span>
                <figcaption className="sr-only">{ficha.nombre}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="destacadas-title" className="mx-auto max-w-6xl px-4 pb-20 md:px-8">
        <h2 id="destacadas-title" className="mb-8 font-display text-3xl font-bold md:text-4xl">🔥 Recetas destacadas</h2>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {destacadas.map((receta) => (
            <RecipeCard key={receta.id} receta={receta} />
          ))}
        </div>
      </section>
    </>
  );
}
