// ══════════════════════════════════════════════
// 21 · ALMACÉN DE MIS RECETAS (en memoria)
// Dónde se ejecuta: SERVIDOR
// Quién lo usa: solo los route.ts de app/api/mis-recetas
// Qué hace: guarda mis recetas en una lista en la memoria del servidor. Hace el papel del db.json de la M4.
//           OJO: al apagar "npm run dev" se pierde lo guardado (no hay base de datos).
// ══════════════════════════════════════════════

import type { MiReceta, RecetaNueva } from "./recetaSchema";

// Guardamos la lista en globalThis para que no se vacíe cada vez que Next recarga el código al guardar un archivo
const memoria = globalThis as unknown as { misRecetas?: MiReceta[]; ultimoId?: number };
memoria.misRecetas ??= [
  { id: "1", nombre: "Tortilla de patatas", categoria: "Principal", minutos: 40, dificultad: "media", vegana: false, ingredientes: "patatas, huevos, cebolla, aceite, sal" },
];
memoria.ultimoId ??= 1;

export function listarRecetas(): MiReceta[] {
  return memoria.misRecetas ?? [];
}

export function buscarReceta(id: string): MiReceta | undefined {
  return listarRecetas().find((r) => r.id === id);
}

export function guardarReceta(datos: RecetaNueva): MiReceta {
  memoria.ultimoId = (memoria.ultimoId ?? 0) + 1;
  const nueva: MiReceta = { id: String(memoria.ultimoId), ...datos }; // le ponemos un id nuevo
  memoria.misRecetas = [...listarRecetas(), nueva]; // lista nueva (inmutable), como en React
  return nueva;
}

// Devuelve true si la ha borrado y false si no existía
export function borrarReceta(id: string): boolean {
  const antes = listarRecetas();
  memoria.misRecetas = antes.filter((r) => r.id !== id);
  return memoria.misRecetas.length < antes.length;
}
