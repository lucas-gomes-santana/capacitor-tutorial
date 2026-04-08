import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";
import { defineConfig } from "vite";

/* Conjunto de configurações do Vite necessários para rodar um projeto Capacitor no Android Studio
usando emuladores com APIs e versões mais antigas do Android para rodar melhor as aplicações
*/
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    legacy({
      targets: ["android >= 5"],
      additionalLegacyPolyfills: ["regenerator-runtime/runtime"],
    }),
  ],
  build: {
    target: "es2015",
  },
});
