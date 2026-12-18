import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import { fileURLToPath, URL } from "node:url";

// `npm run build`          → build estándar (Vercel / Netlify), assets con hash en /dist/assets
// `npm run build:preview`  → un único index.html autocontenido (vista previa portable)
export default defineConfig(({ mode }) => {
  const single = mode === "singlefile";
  return {
    plugins: [react(), ...(single ? [viteSingleFile()] : [])],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    build: {
      outDir: single ? "dist-preview" : "dist",
      assetsInlineLimit: single ? 100_000_000 : 4096,
    },
  };
});
