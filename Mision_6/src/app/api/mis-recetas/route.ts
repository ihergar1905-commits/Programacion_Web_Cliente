// ══════════════════════════════════════════════
// 22 · MI API: LISTA DE RECETAS  →  /api/mis-recetas
// Dónde se ejecuta: SERVIDOR (es un Route Handler: no pinta nada, responde JSON)
// Quién lo usa: la página /mis-recetas (lista y formulario) con fetch
// Qué hace: GET = dame todas (200) · POST = guarda una nueva (201, o 400 si los datos están mal)
// ══════════════════════════════════════════════

import { guardarReceta, listarRecetas } from "@/lib/almacen";
import { recetaSchema } from "@/lib/recetaSchema";

// GET /api/mis-recetas → 200 con la lista
export function GET() {
  return Response.json(listarRecetas());
}

// POST /api/mis-recetas → crea una receta
export async function POST(request: Request) {
  const cuerpo = await request.json().catch(() => null); // si no es JSON válido, null

  // Volvemos a validar con Zod: nunca nos fiamos de lo que llega del navegador
  const resultado = recetaSchema.safeParse(cuerpo);
  if (!resultado.success) {
    const errores = resultado.error.issues.map((i) => i.message);
    return Response.json({ error: "Datos no válidos", errores }, { status: 400 });
  }

  const nueva = guardarReceta(resultado.data);
  return Response.json(nueva, { status: 201 }); // 201 = creada
}
