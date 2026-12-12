// ══════════════════════════════════════════════
// 28 · PÁGINA «MIS RECETAS»  →  /mis-recetas
// Dónde se ejecuta: SERVIDOR (la página en sí); dentro lleva tres piezas de CLIENTE
// Quién lo usa: Next la usa sola (enlace «Mis recetas» de la barra y botón «Mi recetario» de la portada)
// Qué hace: pinta el título y monta Proveedores con el formulario y la lista, que hablan con MI API.
// ══════════════════════════════════════════════

import type { Metadata } from "next";
import MyRecipesList from "@/components/MyRecipesList";
import Proveedores from "@/components/Proveedores";
import RecipeForm from "@/components/RecipeForm";

export const metadata: Metadata = { title: "Mis recetas" };

export default function MisRecetasPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <h1 className="font-display text-4xl font-black">Mi recetario</h1>
      <p className="mt-2 mb-8 max-w-2xl text-carbon-600 dark:text-crema-200/80">
        Tus recetas se guardan en la API de esta web (<code>/api/mis-recetas</code>). Se guardan en la memoria del servidor: al apagarlo, se borran.
      </p>

      {/* Proveedores es de cliente, pero puede envolver a otros componentes pasándolos como children */}
      <Proveedores>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <RecipeForm />
          <MyRecipesList />
        </div>
      </Proveedores>
    </div>
  );
}
