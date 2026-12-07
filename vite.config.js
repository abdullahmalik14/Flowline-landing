import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site from /Flowline-landing/, local dev stays on /
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/Flowline-landing/" : "/",
  plugins: [react()],
  server: { host: "0.0.0.0", port: 5173 },
  build: { chunkSizeWarningLimit: 1200 },
}));
