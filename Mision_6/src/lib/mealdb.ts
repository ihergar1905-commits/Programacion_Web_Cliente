// ══════════════════════════════════════════════
// 3 · CAPA DE DATOS: TheMealDB
// Dónde se ejecuta: SERVIDOR (solo lo usan Server Components)
// Quién lo usa: app/page.tsx, recetas/layout.tsx, recetas/page.tsx y recetas/[id]/page.tsx
// Qué hace: Todas las peticiones a TheMealDB. Si la API falla lanza un error (lo recoge error.tsx).
// ══════════════════════════════════════════════

// Capa de datos de TheMealDB. SOLO se usa desde Server Components:
// el fetch ocurre en el servidor, el navegador recibe la página ya hecha.
import { formatRecipeData, processRecipesList } from "./logic";
import type { Receta, RecetaResumen } from "./tipos";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Función común: pide una ruta a la API y lanza un error si responde mal.
// next.revalidate = 3600 → Next guarda la respuesta 1 hora (no pregunta a la API en cada visita).
async function pedir(ruta: string) {
  const respuesta = await fetch(`${BASE_URL}${ruta}`, { next: { revalidate: 3600 } });
  if (!respuesta.ok) {
    // Este error lo recoge error.tsx (la pantalla de "algo ha fallado")
    throw new Error(`TheMealDB respondió con error ${respuesta.status}`);
  }
  return respuesta.json();
}

// Busca por nombre ("" = una lista variada)
export async function buscarRecetas(texto: string): Promise<Receta[]> {
  const datos = await pedir(`/search.php?s=${encodeURIComponent(texto.trim())}`);
  return processRecipesList(datos.meals); // la API devuelve meals: null si no hay nada → []
}

// Recetas de una categoría (la API solo da id, nombre y foto)
export async function recetasPorCategoria(categoria: string): Promise<RecetaResumen[]> {
  const datos = await pedir(`/filter.php?c=${encodeURIComponent(categoria)}`);
  if (!Array.isArray(datos.meals)) return [];
  return datos.meals.map((m: Record<string, string>) => ({
    id: m.idMeal,
    title: m.strMeal,
    image: m.strMealThumb,
    category: categoria,
  }));
}

// Una receta por su id. Devuelve null si no existe (la página llamará a notFound())
export async function obtenerReceta(id: string): Promise<Receta | null> {
  const datos = await pedir(`/lookup.php?i=${encodeURIComponent(id)}`);
  return Array.isArray(datos.meals) ? formatRecipeData(datos.meals[0]) : null;
}

// Nombres de todas las categorías (Beef, Chicken, Dessert...)
export async function obtenerCategorias(): Promise<string[]> {
  const datos = await pedir("/list.php?c=list");
  if (!Array.isArray(datos.meals)) return [];
  return datos.meals.map((c: { strCategory: string }) => c.strCategory);
}
