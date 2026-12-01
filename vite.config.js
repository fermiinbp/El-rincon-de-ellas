import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { NEGOCIO } from "./src/data/negocio.js";
import { jsonLd } from "./src/lib/negocio-utils.js";

// Inyecta título, metas y JSON-LD en index.html desde src/data/negocio.js
const seoDesdeDatos = () => ({
  name: "seo-desde-datos",
  transformIndexHtml(html) {
    return html
      .replaceAll("%NOMBRE%", NEGOCIO.nombre)
      .replaceAll("%DESCRIPCION%", NEGOCIO.descripcionSEO)
      .replaceAll("%URL%", NEGOCIO.url)
      .replace("%JSONLD%", JSON.stringify(jsonLd(), null, 2));
  },
});

export default defineConfig({
  // Rutas relativas: funciona en GitHub Pages sea cual sea el nombre del repo
  base: "./",
  plugins: [react(), seoDesdeDatos()],
});
