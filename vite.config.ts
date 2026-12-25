import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/Portfolio/",
  plugins: [react(), tailwindcss()],
  build: {
    // three.js rides in the lazily loaded DeskScene chunk (~280 kB gzip), not the first load
    chunkSizeWarningLimit: 1100,
  },
});
