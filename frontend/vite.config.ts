import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "OpenHVACCard",
      fileName: () => "openhvac-card.js",
      formats: ["es"],
    },
    outDir: path.resolve(__dirname, "../custom_components/linkerlabs/dist"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
    minify: "esbuild",
    target: "es2022",
  },
});
