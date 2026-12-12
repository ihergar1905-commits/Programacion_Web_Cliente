// ══════════════════════════════════════════════
// 31 · TESTS DEL ESQUEMA DE ZOD
// Comprueban las reglas de una receta mía: la buena pasa y las malas no
// ══════════════════════════════════════════════

import { describe, expect, it } from "vitest";
import { recetaSchema } from "./recetaSchema";

const buena = { nombre: "Tortilla de mi abuela", categoria: "Principal", minutos: 30, dificultad: "media", vegana: false, ingredientes: "patatas, huevos" };

describe("recetaSchema", () => {
  it("acepta una receta correcta", () => {
    expect(recetaSchema.safeParse(buena).success).toBe(true);
  });

  it("rechaza un nombre de menos de 3 letras", () => {
    const resultado = recetaSchema.safeParse({ ...buena, nombre: "Yo" });
    expect(resultado.success).toBe(false);
  });

  it("rechaza minutos vacíos (NaN)", () => {
    expect(recetaSchema.safeParse({ ...buena, minutos: NaN }).success).toBe(false);
  });

  it("no deja marcar como vegana una receta con huevos", () => {
    const resultado = recetaSchema.safeParse({ ...buena, vegana: true });
    expect(resultado.success).toBe(false);
    expect(resultado.error?.issues[0].message).toBe("Una receta vegana no puede llevar ingredientes de origen animal");
  });
});
