// ══════════════════════════════════════════════
// 30 · TESTS DE logic.ts
// Comprueban que la limpieza de los datos de TheMealDB funciona (funciones puras: fáciles de testear)
// ══════════════════════════════════════════════

import { describe, expect, it } from "vitest";
import { formatRecipeData, getYoutubeEmbedUrl, processRecipesList } from "./logic";

describe("formatRecipeData", () => {
  it("junta los ingredientes en una lista y quita los vacíos", () => {
    const cruda = { idMeal: "1", strMeal: "Flan", strIngredient1: "Eggs", strMeasure1: "4", strIngredient2: " ", strIngredient3: "Milk", strMeasure3: "500ml" };
    const receta = formatRecipeData(cruda);
    expect(receta?.ingredientes).toEqual([
      { id: 1, name: "Eggs", measure: "4" },
      { id: 3, name: "Milk", measure: "500ml" },
    ]);
  });

  it("pone valores por defecto si faltan datos", () => {
    const receta = formatRecipeData({ idMeal: "2" });
    expect(receta?.title).toBe("Receta sin nombre");
    expect(receta?.category).toBe("Sin categoría");
  });

  it("devuelve null si no llega nada", () => {
    expect(formatRecipeData(null)).toBeNull();
  });
});

describe("processRecipesList", () => {
  it("devuelve [] si la API manda meals: null", () => {
    expect(processRecipesList(null)).toEqual([]);
  });
});

describe("getYoutubeEmbedUrl", () => {
  it("convierte un enlace de YouTube en uno que se puede incrustar", () => {
    expect(getYoutubeEmbedUrl("https://www.youtube.com/watch?v=abc123")).toBe("https://www.youtube.com/embed/abc123");
  });

  it("devuelve null si no hay enlace", () => {
    expect(getYoutubeEmbedUrl(null)).toBeNull();
  });
});
