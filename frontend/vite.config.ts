import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import path from "path";

export default defineConfig(({ mode }) => ({
  plugins: [preact()],
  define: {
    // Hardware test builds only: `OPENHVAC_TEST_BYPASS=1 npm run build` lifts the panel's own guards on
    // install-from-file and revert (the board still refuses on its own). Off in every normal build.
    __TEST_BYPASS_GUARDS__: JSON.stringify(process.env.OPENHVAC_TEST_BYPASS === "1"),
    "process.env.NODE_ENV": JSON.stringify(
      mode === "production" ? "production" : "development"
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
      fileName: () => "openhvac-panel.js",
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
