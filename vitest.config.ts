import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./test/setup.ts"],
    include: ["__tests__/**/*.test.{ts,tsx}"],
    exclude: ["node_modules", "clients", ".next", "sanity"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["lib/**", "components/**", "app/**"],
      exclude: [
        "node_modules/**",
        "clients/**",
        ".next/**",
        "sanity/**",
        "test/**",
        "__tests__/**",
        "**/*.test.{ts,tsx}",
        "**/*.spec.{ts,tsx}",
        "**/*.config.{ts,js,mjs}",
        "**/*.d.ts",
        "**/types/**",
        "**/types.ts",
      ],
      thresholds: {
        statements: 30,
        branches: 60,
        functions: 70,
        lines: 30,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
});
