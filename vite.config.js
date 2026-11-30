import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const toAlias = (layer) => fileURLToPath(new URL(`./src/${layer}`, import.meta.url));

export default defineConfig({
  // base: './',
  plugins: [react(), viteSingleFile()],
  resolve: {
    alias: {
      app: toAlias("app"),
      pages: toAlias("pages"),
      widgets: toAlias("widgets"),
      features: toAlias("features"),
      entities: toAlias("entities"),
      shared: toAlias("shared"),
    },
  },
});
