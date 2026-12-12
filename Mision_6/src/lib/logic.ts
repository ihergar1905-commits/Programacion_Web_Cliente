// ══════════════════════════════════════════════
// 2 · LÓGICA PURA (de la M2-M5)
// Dónde se ejecuta: Servidor (la llaman mealdb.ts y [id]/page.tsx)
// Quién lo usa: mealdb.ts y recetas/[id]/page.tsx
// Qué hace: Limpia los datos crudos de TheMealDB. Sin React ni fetch: recibe datos y devuelve datos nuevos.
// ══════════════════════════════════════════════

// Lógica pura (de la M2-M5): recibe datos y devuelve datos nuevos. Ni React, ni fetch.
// Por eso es lo más fácil de testear con Vitest.
import type { Ingrediente, Receta, RecetaCruda } from "./tipos";

// Convierte una receta cruda de TheMealDB en una receta limpia (o null si no llega nada)
export function formatRecipeData(raw: RecetaCruda | null | undefined): Receta | null {
  if (!raw) return null;

  // La API trae strIngredient1..20 y strMeasure1..20: creamos 20 huecos y quitamos los vacíos
  const ingredientes: Ingrediente[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: (raw[`strIngredient${i + 1}`] ?? "").trim(),
    measure: (raw[`strMeasure${i + 1}`] ?? "").trim(),
  })).filter((ing) => ing.name !== "");

  return {
    id: raw.idMeal ?? "",
    title: raw.strMeal || "Receta sin nombre",
    category: raw.strCategory || "Sin categoría",
    area: raw.strArea || "Internacional",
    instructions: raw.strInstructions || "No hay instrucciones disponibles.",
    image: raw.strMealThumb || "",
    youtube: raw.strYoutube || null,
    ingredientes,
  };
}

// Lista cruda → lista limpia (si no es una lista, devuelve [])
export function processRecipesList(raw: unknown): Receta[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(formatRecipeData).filter((r): r is Receta => r !== null);
}

// Recorta un texto y añade "..." solo si de verdad era más largo
export function shortenText(text: string, max = 100): string {
  return text.length > max ? `${text.slice(0, max).trimEnd()}...` : text;
}

// Enlace de YouTube (watch?v=ID) → enlace para incrustar. null si no vale
export function getYoutubeEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  try {
    const videoId = new URL(url).searchParams.get("v");
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
}
