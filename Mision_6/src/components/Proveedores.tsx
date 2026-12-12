"use client"; // CLIENTE: TanStack Query guarda su caché en el navegador

// ══════════════════════════════════════════════
// 25 · PROVEEDOR DE TANSTACK QUERY
// Dónde se ejecuta: CLIENTE
// Quién lo usa: app/mis-recetas/page.tsx (envuelve el formulario y la lista)
// Qué hace: "cuelga la pizarra" (QueryClient) para que useQuery y useMutation funcionen. Es el main.jsx de la M4.
// ══════════════════════════════════════════════

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

export default function Proveedores({ children }: { children: ReactNode }) {
  // useState con función: la pizarra se crea UNA vez y no en cada render
  const [queryClient] = useState(() => new QueryClient());
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
