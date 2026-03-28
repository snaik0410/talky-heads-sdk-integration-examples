import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    lib: {
      entry: "src/avatar-widget.js",
      formats: ["es"],
      fileName: "avatar-widget",
    },
  },
  optimizeDeps: {
    exclude: ["@talkyheadsai/talky-heads-sdk"],
  },
});
