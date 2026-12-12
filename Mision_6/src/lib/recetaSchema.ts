// ══════════════════════════════════════════════
// 20 · REGLAS DE UNA RECETA MÍA (Zod)
// Dónde se ejecuta: en LOS DOS sitios (el formulario en el navegador y la API en el servidor)
// Quién lo usa: RecipeForm.tsx (antes de enviar) y app/api/mis-recetas/route.ts (al recibir)
// Qué hace: dice qué campos tiene una receta mía y qué valores son válidos. Es el recipeSchema de la M4.
// ══════════════════════════════════════════════

import { z } from "zod";

// Opciones permitidas (también se usan para pintar los <select> del formulario)
export const CATEGORIAS = ["Entrante", "Principal", "Postre"] as const;
export const DIFICULTADES = ["fácil", "media", "difícil"] as const;

// Palabras que delatan un ingrediente de origen animal (para la regla de "vegana")
const NO_VEGANOS = ["huevo", "leche", "queso", "mantequilla", "nata", "miel", "carne", "pollo", "jamón", "pescado", "atún"];

export const recetaSchema = z
  .object({
    nombre: z.string().trim().min(3, "El nombre debe tener al menos 3 letras"),
    categoria: z.enum(CATEGORIAS, { error: "Elige una categoría" }),
    // El input de minutos se registra con valueAsNumber: llega como número (o NaN si está vacío)
    minutos: z.number({ error: "Escribe un número" }).int("Sin decimales, por favor").min(1, "Mínimo 1 minuto").max(600, "Máximo 600 minutos"),
    dificultad: z.enum(DIFICULTADES, { error: "Elige una dificultad" }),
    vegana: z.boolean(),
    ingredientes: z.string().trim().min(3, "Escribe al menos un ingrediente"),
  })
  // Regla que mira dos campos a la vez: si es vegana, ningún ingrediente animal
  .refine((r) => !r.vegana || !NO_VEGANOS.some((p) => r.ingredientes.toLowerCase().includes(p)), {
    message: "Una receta vegana no puede llevar ingredientes de origen animal",
    path: ["ingredientes"],
  });

// Tipos que salen solos del esquema (no hay que escribirlos dos veces)
export type RecetaNueva = z.infer<typeof recetaSchema>; // lo que manda el formulario (sin id)
export type MiReceta = RecetaNueva & { id: string }; // lo que guarda la API (con id)
