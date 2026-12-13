import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 4200,
    open: true,
  },
  preview: {
    port: 4200,
  },
  build: {
    outDir: "dist",
  },
  test: {
    environment: "jsdom",
    globals: true,
  },
});
