import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Stops Vite trying to load the Tailwind PostCSS config during tests
  css: { postcss: { plugins: [] } },
  test: {
    environment: "jsdom",
    setupFiles: "./vitest.setup.ts",
        coverage: {
      provider: "v8",
      include: ["{src/,}{app,components,lib}/**/*.{ts,tsx}"],
      exclude: ["**/layout.tsx"],
      thresholds: { lines: 75, functions: 75, branches: 75, statements: 75 },
    },
  },
});