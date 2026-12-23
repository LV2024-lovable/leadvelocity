import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { prerender } from "./scripts/prerender-plugin";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // Pilotaanbod van de nichepagina's: een vaste waarde bij het bouwen, zodat de pilottekst in productie als dode code wegvalt.
  define: {
    __LV_PILOT_PREVIEW__: JSON.stringify(loadEnv(mode, process.cwd(), "VITE_").VITE_PILOT_PREVIEW === "true"),
  },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
    prerender(),
  ].filter(Boolean),
  // Eén stylesheet in de <head>: anders komt CSS uit de app-chunk (src/boot.tsx, geladen na de eerste weergave) te laat binnen.
  build: { cssCodeSplit: false },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
