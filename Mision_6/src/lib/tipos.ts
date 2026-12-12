// ══════════════════════════════════════════════
// 1 · TIPOS DE DATOS (TypeScript)
// Dónde se ejecuta: Ninguno: no se ejecuta, solo ayuda al editor
// Quién lo usa: logic.ts, mealdb.ts, RecipeCard y PantryChecklist
// Qué hace: Describe la FORMA de una receta para que el editor avise si uso un campo que no existe.
// ══════════════════════════════════════════════

// Las "formas" de los datos de la app (solo TypeScript: no generan código)

export type Ingrediente = { id: number; name: string; measure: string };

// Receta completa (la que se ve en /recetas/[id])
export type Receta = {
  id: string;
  title: string;
  category: string;
  area: string;
  instructions: string;
  image: string;
  youtube: string | null;
  ingredientes: Ingrediente[];
};

// Lo mínimo para pintar una tarjeta (el filtro por categoría de TheMealDB solo trae esto)
export type RecetaResumen = { id: string; title: string; image: string; category?: string };

// Receta tal cual llega de TheMealDB: un objeto con muchos campos de texto (strMeal, strIngredient1...)
export type RecetaCruda = Record<string, string | null>;
