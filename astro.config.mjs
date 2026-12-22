import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  output: "server",
  // Deliver the site design with the page, independent of asset-cache timing.
  build: { inlineStylesheets: "always" },
  adapter: cloudflare(),
  site: "https://tflm.pages.dev",
  security: {
    checkOrigin: true
  }
});
