// ══════════════════════════════════════════════
// 24 · LLAMADAS A MI API (desde el navegador)
// Dónde se ejecuta: CLIENTE (lo usan los componentes de /mis-recetas)
// Quién lo usa: MyRecipesList.tsx (GET y DELETE) y RecipeForm.tsx (POST), a través de TanStack Query
// Qué hace: hace los fetch a /api/mis-recetas. Es el myRecipesApi.js de la M4, pero contra MI API.
// ══════════════════════════════════════════════

import type { MiReceta, RecetaNueva } from "./recetaSchema";

const API = "/api/mis-recetas"; // misma web: no hace falta poner localhost:3000

// La "etiqueta" de la lista en la caché de TanStack Query (la usan la lista y el formulario)
export const MIS_RECETAS_KEY = ["mis-recetas"];

// GET: todas mis recetas
export async function pedirMisRecetas(): Promise<MiReceta[]> {
  const respuesta = await fetch(API);
  if (!respuesta.ok) throw new Error(`La API respondió con error ${respuesta.status}`);
  return respuesta.json();
}

// POST: guarda una nueva y devuelve la receta creada (ya con id)
export async function crearMiReceta(receta: RecetaNueva): Promise<MiReceta> {
  const respuesta = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(receta),
  });
  if (!respuesta.ok) throw new Error(`No se pudo guardar la receta (error ${respuesta.status})`);
  return respuesta.json();
}

// DELETE: borra una por su id
export async function borrarMiReceta(id: string): Promise<void> {
  const respuesta = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (!respuesta.ok) throw new Error(`No se pudo borrar la receta (error ${respuesta.status})`);
}
