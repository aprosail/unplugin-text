import tsconfigAliases from "tsconfig-aliases"
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: { alias: tsconfigAliases() },
  test: { include: ["src/**/*.test.ts"] },
})
