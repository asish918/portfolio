// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://asish918.github.io",
  base: "/portfolio",
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
