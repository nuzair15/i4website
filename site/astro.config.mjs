import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://i4techno.com",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "always" },
});
