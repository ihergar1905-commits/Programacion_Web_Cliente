// ══════════════════════════════════════════════
// 32 · TESTS DE MI API
// Llaman directamente a las funciones GET y POST del route.ts, sin arrancar el servidor
// ══════════════════════════════════════════════

import { describe, expect, it } from "vitest";
import { GET, POST } from "./route";

// Crea una petición POST de mentira con estos datos
function peticionPost(datos: unknown) {
  return new Request("http://localhost/api/mis-recetas", { method: "POST", body: JSON.stringify(datos) });
}

describe("/api/mis-recetas", () => {
  it("GET responde 200 con una lista", async () => {
    const respuesta = GET();
    expect(respuesta.status).toBe(200);
    expect(Array.isArray(await respuesta.json())).toBe(true);
  });

  it("POST con datos buenos responde 201 y la receta con id", async () => {
    const respuesta = await POST(peticionPost({ nombre: "Gazpacho", categoria: "Entrante", minutos: 15, dificultad: "fácil", vegana: true, ingredientes: "tomate, pepino, pimiento" }));
    expect(respuesta.status).toBe(201);
    const creada = await respuesta.json();
    expect(creada.id).toBeDefined();
    expect(creada.nombre).toBe("Gazpacho");
  });

  it("POST con datos malos responde 400 y no guarda nada", async () => {
    const antes = (await GET().json()).length;
    const respuesta = await POST(peticionPost({ nombre: "x" }));
    expect(respuesta.status).toBe(400);
    expect((await GET().json()).length).toBe(antes);
  });
});
