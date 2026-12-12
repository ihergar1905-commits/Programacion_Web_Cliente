"use client"; // CLIENTE: escribir en campos, validar mientras escribes y enviar con un clic

// ══════════════════════════════════════════════
// 26 · FORMULARIO «NUEVA RECETA»
// Dónde se ejecuta: CLIENTE
// Quién lo usa: app/mis-recetas/page.tsx
// Qué hace: React Hook Form controla los campos, Zod los valida y useMutation manda el POST a mi API.
//           Si sale bien, invalida la lista para que se vuelva a pedir. Es el RecipeForm de la M4.
// ══════════════════════════════════════════════

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { crearMiReceta, MIS_RECETAS_KEY } from "@/lib/misRecetasApi";
import { CATEGORIAS, DIFICULTADES, recetaSchema, type RecetaNueva } from "@/lib/recetaSchema";

const CAMPO = "w-full rounded-xl border-2 border-carbon-900/60 bg-white px-3 py-2 focus:border-tomate-500 focus:outline-none dark:border-crema-200/30 dark:bg-carbon-800";
const ERROR = "mt-1 text-sm font-medium text-tomate-600 dark:text-tomate-300";

export default function RecipeForm() {
  const {
    register, // conecta cada campo con RHF
    handleSubmit, // al enviar: primero Zod; si todo va bien, llama a enviar
    reset, // vacía el formulario
    formState: { errors }, // errores de cada campo
  } = useForm({
    resolver: zodResolver(recetaSchema),
    defaultValues: { nombre: "", ingredientes: "", vegana: false },
  });

  const queryClient = useQueryClient();
  const crear = useMutation({
    mutationFn: crearMiReceta, // el POST
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MIS_RECETAS_KEY }); // la lista está vieja: pídela otra vez
      reset();
    },
  });

  function enviar(receta: RecetaNueva) {
    crear.mutate(receta);
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="flex flex-col gap-4 rounded-tarjeta border-2 border-carbon-900 bg-crema-50 p-6 shadow-sello dark:border-crema-200/30 dark:bg-carbon-900 dark:shadow-none">
      <h2 className="font-display text-2xl font-bold">📝 Nueva receta</h2>

      <div>
        <label htmlFor="nombre" className="mb-1 block font-semibold">Nombre</label>
        <input id="nombre" type="text" {...register("nombre")} aria-invalid={!!errors.nombre} className={CAMPO} />
        {errors.nombre && <p role="alert" className={ERROR}>{errors.nombre.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="categoria" className="mb-1 block font-semibold">Categoría</label>
          <select id="categoria" {...register("categoria")} aria-invalid={!!errors.categoria} className={CAMPO}>
            <option value="">— Elige —</option>
            {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.categoria && <p role="alert" className={ERROR}>{errors.categoria.message}</p>}
        </div>
        <div>
          <label htmlFor="dificultad" className="mb-1 block font-semibold">Dificultad</label>
          <select id="dificultad" {...register("dificultad")} aria-invalid={!!errors.dificultad} className={CAMPO}>
            <option value="">— Elige —</option>
            {DIFICULTADES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          {errors.dificultad && <p role="alert" className={ERROR}>{errors.dificultad.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="minutos" className="mb-1 block font-semibold">Minutos</label>
        {/* valueAsNumber: RHF lo pasa como número (vacío = NaN, y Zod dice "Escribe un número") */}
        <input id="minutos" type="number" {...register("minutos", { valueAsNumber: true })} aria-invalid={!!errors.minutos} className={CAMPO} />
        {errors.minutos && <p role="alert" className={ERROR}>{errors.minutos.message}</p>}
      </div>

      <div>
        <label htmlFor="ingredientes" className="mb-1 block font-semibold">Ingredientes (separados por comas)</label>
        <textarea id="ingredientes" rows={3} {...register("ingredientes")} aria-invalid={!!errors.ingredientes} className={CAMPO} />
        {errors.ingredientes && <p role="alert" className={ERROR}>{errors.ingredientes.message}</p>}
      </div>

      <label className="flex items-center gap-2 font-medium">
        <input type="checkbox" {...register("vegana")} className="size-5 accent-oliva-500" /> 🌱 Receta vegana
      </label>

      {/* Desactivado mientras se guarda: así no se guarda dos veces */}
      <button type="submit" disabled={crear.isPending} className="rounded-boton border-2 border-carbon-900 bg-tomate-600 px-5 py-2.5 font-semibold text-white hover:bg-tomate-700 disabled:opacity-60 dark:border-crema-100">
        {crear.isPending ? "Guardando…" : "Guardar receta"}
      </button>

      {crear.isSuccess && <p role="status" className="font-semibold text-oliva-700 dark:text-oliva-300">✅ «{crear.data.nombre}» guardada</p>}
      {crear.isError && <p role="alert" className={ERROR}>❌ {crear.error.message}</p>}
    </form>
  );
}
