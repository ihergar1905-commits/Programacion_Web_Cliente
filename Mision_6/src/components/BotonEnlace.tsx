// ══════════════════════════════════════════════
// 7 · ENLACE CON FORMA DE BOTÓN (de la M5)
// Dónde se ejecuta: SERVIDOR
// Quién lo usa: app/page.tsx y app/not-found.tsx
// Qué hace: Un Link de Next con las clases de botón, en dos variantes (primario y borde).
// ══════════════════════════════════════════════

import Link from "next/link";

// Enlace con aspecto de botón (de la M5). Usa <Link> de Next: cambia de página sin recargar
const BASE =
  "inline-flex items-center justify-center gap-2 rounded-boton border-2 border-carbon-900 px-5 py-3 font-semibold transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tomate-500 dark:border-crema-100";

const VARIANTES = {
  primario: "bg-tomate-600 text-white shadow-sello hover:bg-tomate-700 dark:shadow-none",
  borde: "bg-transparent text-carbon-900 hover:bg-crema-200 dark:text-crema-100 dark:hover:bg-carbon-800",
};

type Props = { href: string; variante?: keyof typeof VARIANTES; children: React.ReactNode };

export default function BotonEnlace({ href, variante = "primario", children }: Props) {
  return (
    <Link href={href} className={`${BASE} ${VARIANTES[variante]}`}>
      {children}
    </Link>
  );
}
