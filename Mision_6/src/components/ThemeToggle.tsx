"use client"; // CLIENTE: necesita onClick y tocar <html> y localStorage (solo existen en el navegador)

// ══════════════════════════════════════════════
// 4 · BOTÓN DE MODO OSCURO
// Dónde se ejecuta: CLIENTE ('use client'): onClick + localStorage + document
// Quién lo usa: Navbar.tsx
// Qué hace: Pone/quita la clase dark en <html> y lo recuerda en localStorage.
// ══════════════════════════════════════════════

// Botón sol/luna. No guarda estado de React: el tema "vive" en la clase dark de <html>.
// El icono lo decide Tailwind: 🌙 se ve en claro (dark:hidden) y ☀️ en oscuro (hidden dark:inline).
export default function ThemeToggle() {
  function cambiarTema() {
    const oscuro = document.documentElement.classList.toggle("dark"); // pone/quita la clase y dice si quedó puesta
    localStorage.setItem("culinary:theme", oscuro ? "dark" : "light"); // lo recordamos para la próxima visita
  }

  return (
    <button
      type="button"
      onClick={cambiarTema}
      aria-label="Cambiar entre modo claro y oscuro"
      className="grid size-10 place-items-center rounded-boton border-2 border-carbon-900 bg-crema-50 text-lg transition hover:-translate-y-0.5 hover:bg-azafran-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tomate-500 dark:border-crema-200 dark:bg-carbon-800 dark:hover:bg-carbon-700"
    >
      <span aria-hidden="true" className="dark:hidden">🌙</span>
      <span aria-hidden="true" className="hidden dark:inline">☀️</span>
    </button>
  );
}
