import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "public/assets",
    emptyOutDir: true,
    rollupOptions: {
      input: "resources/js/avatar-widget.js",
      output: {
        entryFileNames: "avatar-widget.js",
      },
    },
  },
});
