import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

/*
  Каждый алиас — это один слой FSD. Они нужны, чтобы работали импорты вида
  `import ... from "app/App"` без относительных путей `../../`.

  `fileURLToPath(new URL(...))` — способ получить абсолютный путь от папки,
  в которой лежит этот файл, не привязываясь к `process.cwd()`.
*/
const toAlias = (layer) => fileURLToPath(new URL(`./src/${layer}`, import.meta.url));

export default defineConfig({
  plugins: [react()],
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
