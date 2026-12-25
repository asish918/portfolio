import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative URLs, so the build works at a domain root or under /portfolio/.
  base: "./",
  plugins: [react()],
});
