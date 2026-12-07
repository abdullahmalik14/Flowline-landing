import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site from /Flowline-landing/; Vercel and local dev serve from /
export default defineConfig(({ command }) => ({
  base: command === "build" && !process.env.VERCEL ? "/Flowline-landing/" : "/",
  plugins: [react()],
  server: { host: "0.0.0.0", port: 5173 },
  build: { chunkSizeWarningLimit: 1200 },
}));
