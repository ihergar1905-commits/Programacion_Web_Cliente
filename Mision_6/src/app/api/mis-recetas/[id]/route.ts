// ══════════════════════════════════════════════
// 23 · MI API: UNA RECETA  →  /api/mis-recetas/3
// Dónde se ejecuta: SERVIDOR (Route Handler con ruta dinámica [id])
// Quién lo usa: GET se puede probar en el navegador; DELETE lo usa el botón Borrar de /mis-recetas
// Qué hace: GET = dame esa receta (200 o 404) · DELETE = bórrala (204 o 404)
// ══════════════════════════════════════════════

import { borrarReceta, buscarReceta } from "@/lib/almacen";

// Igual que en las páginas, params llega como promesa: hay que esperarla
export async function GET(_request: Request, ctx: RouteContext<"/api/mis-recetas/[id]">) {
  const { id } = await ctx.params;
  const receta = buscarReceta(id);
  if (!receta) {
    return Response.json({ error: "No existe esa receta" }, { status: 404 });
  }
  return Response.json(receta);
}

export async function DELETE(_request: Request, ctx: RouteContext<"/api/mis-recetas/[id]">) {
  const { id } = await ctx.params;
  if (!borrarReceta(id)) {
    return Response.json({ error: "No existe esa receta" }, { status: 404 });
  }
  return new Response(null, { status: 204 }); // 204 = hecho, sin nada que devolver
}
