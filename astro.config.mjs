// @ts-check
import { defineConfig } from "astro/config";
import { missingImages } from "./missing-images.mjs";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://adam-hodges.vercel.app",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "sv"],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [missingImages(), tailwindcss()],
  },
});
