// ══════════════════════════════════════════════
// 14 · LAYOUT ANIDADO de /recetas
// Dónde se ejecuta: SERVIDOR (async: pide las categorías)
// Quién lo usa: Next lo usa solo en /recetas y /recetas/[id], DENTRO del layout raíz
// Qué hace: Buscador (Form GET) + categorías. Se queda fijo; solo cambia {children}.
// ══════════════════════════════════════════════

import Form from "next/form";
import Link from "next/link";
import { obtenerCategorias } from "@/lib/mealdb";

// LAYOUT ANIDADO de /recetas (servidor). Envuelve a /recetas y a /recetas/[id]:
// el buscador y la lista de categorías se quedan fijos y solo cambia {children}.
export default async function RecetasLayout({ children }: LayoutProps<"/recetas">) {
  const categorias = await obtenerCategorias();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      {/* <Form> de Next: un formulario GET normal (funciona SIN JavaScript) que lleva a /recetas?q=lo-escrito */}
      <Form action="/recetas" className="mb-8 flex gap-3">
        <label htmlFor="q" className="sr-only">Buscar receta</label>
        <input
          id="q"
          name="q"
          type="search"
          placeholder="Busca un plato: pasta, curry, tarta…"
          className="w-full rounded-xl border-2 border-carbon-900/80 bg-white px-4 py-2.5 placeholder:text-carbon-400 focus:border-tomate-500 focus:ring-4 focus:ring-tomate-500/20 focus:outline-none dark:border-crema-200/30 dark:bg-carbon-800"
        />
        <button type="submit" className="rounded-boton border-2 border-carbon-900 bg-tomate-600 px-5 font-semibold text-white hover:bg-tomate-700 dark:border-crema-100">
          Buscar
        </button>
      </Form>

      {/* Grid: en móvil, categorías arriba; desde 768px, columna lateral (1/4) + contenido (3/4) */}
      <div className="grid gap-8 md:grid-cols-4">
        <aside aria-label="Categorías">
          <h2 className="mb-3 text-sm font-semibold tracking-widest text-tomate-600 uppercase dark:text-tomate-300">Categorías</h2>
          <ul className="flex flex-wrap gap-2 md:flex-col">
            {categorias.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/recetas?categoria=${encodeURIComponent(cat)}`}
                  className="block rounded-boton border-2 border-carbon-900/20 px-3 py-1 text-sm font-medium transition hover:border-carbon-900 hover:bg-azafran-200 dark:border-crema-200/20 dark:hover:bg-carbon-800"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        <div className="md:col-span-3">{children}</div>
      </div>
    </div>
  );
}
