import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import path from "path";

export default defineConfig(({ mode }) => ({
  plugins: [preact()],
  define: {
    "process.env.NODE_ENV": JSON.stringify(
      mode === "production" ? "production" : "development"
    ),
    __ENABLE_DEBUG_DRAWER__: JSON.stringify(
      process.env.VITE_ENABLE_DEBUG_DRAWER !== "false"
    ),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "OpenHVACFrontend",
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
    sourcemap: false,
    minify: "esbuild",
    target: "es2022",
  },
  server: {
    port: 5173,
    cors: true,
    hmr: {
      host: "localhost",
    },
  },
}));
