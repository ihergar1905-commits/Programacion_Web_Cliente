"use client"; // CLIENTE: guarda qué casillas has marcado (useState) y reacciona a los clics

// ══════════════════════════════════════════════
// 9 · MODO DESPENSA (de la M3)
// Dónde se ejecuta: CLIENTE ('use client'): useState + onChange
// Quién lo usa: recetas/[id]/page.tsx, que le pasa los ingredientes por props
// Qué hace: Casillas para marcar lo que tienes; calcula cuántos te faltan.
// ══════════════════════════════════════════════

import { useState } from "react";
import type { Ingrediente } from "@/lib/tipos";

// "Modo despensa" (de la M3): los ingredientes llegan YA del servidor por props;
// aquí solo se añade la interactividad de marcarlos.
export default function PantryChecklist({ ingredientes }: { ingredientes: Ingrediente[] }) {
  const [tengo, setTengo] = useState<number[]>([]); // ids de los ingredientes marcados
  const faltan = ingredientes.length - tengo.length; // valor derivado: se calcula, no se guarda

  function alternar(id: number) {
    // Inmutable: lista nueva en vez de push/splice
    setTengo((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <section className="rounded-tarjeta bg-crema-100 p-5 dark:bg-carbon-800">
      <h2 className="font-display text-xl font-bold">🧺 Modo despensa</h2>
      <p className={`mt-1 mb-4 text-sm font-semibold ${faltan === 0 ? "text-oliva-500 dark:text-oliva-300" : "text-tomate-600 dark:text-tomate-300"}`} role="status">
        {faltan === 0 ? "¡Lo tienes todo, a cocinar!" : `Marca lo que tienes en casa · te faltan ${faltan} de ${ingredientes.length}`}
      </p>
      <ul className="grid gap-2 md:grid-cols-2">
        {ingredientes.map((ing) => (
          <li key={ing.id}>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-crema-200 has-checked:line-through has-checked:opacity-60 dark:hover:bg-carbon-700">
              <input type="checkbox" checked={tengo.includes(ing.id)} onChange={() => alternar(ing.id)} className="size-5 accent-oliva-500" />
              <span>
                <strong>{ing.name}</strong>
                {ing.measure && ` · ${ing.measure}`}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
