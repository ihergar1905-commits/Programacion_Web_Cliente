// Configuración de Vitest (los tests). Solo se usa con "npm test", no afecta a la web.
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()], // para entender JSX en los tests de componentes
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) }, // que "@/" siga siendo "src/"
  },
  test: {
    environment: "jsdom", // un navegador de mentira para poder pintar componentes
    setupFiles: ["./vitest.setup.ts"],
  },
});
