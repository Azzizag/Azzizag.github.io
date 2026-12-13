// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://azzizag.github.io",
  vite: {
    build: {
      // The CSS minifier folds animation-timeline into the animation shorthand,
      // which browsers reject, and every scroll-driven animation stops working.
      cssMinify: false,
    },
  },
});
