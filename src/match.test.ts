import match from "@/match.js"
import { describe, expect, it } from "vitest"

describe("match function", () => {
  it("false when no include", () => {
    expect(match("test.txt")).toBe(false)
  })

  it("true when single include", () => {
    expect(match("test.txt", "*.txt")).toBe(true)
    expect(match("test.js", "*.txt")).toBe(false)
  })

  it("multiple include", () => {
    expect(match("test.txt", ["*.txt", "*.md"])).toBe(true)
    expect(match("test.md", ["*.txt", "*.md"])).toBe(true)
    expect(match("test.js", ["*.txt", "*.md"])).toBe(false)
  })

  it("single exclude", () => {
    expect(match("test.txt", "*.txt", "test.txt")).toBe(false)
    expect(match("other.txt", "*.txt", "test.txt")).toBe(true)
  })

  it("multiple exclude", () => {
    expect(match("test.txt", "*.txt", ["test.txt", "*.md"])).toBe(false)
    expect(match("test.md", "*.txt", ["test.txt", "*.md"])).toBe(false)
    expect(match("other.txt", "*.txt", ["test.txt", "*.md"])).toBe(true)
  })

  it("complex glob", () => {
    expect(match("src/components/Button.tsx", "src/**/*.tsx")).toBe(true)
    expect(match("src/utils/helpers.ts", "src/**/*.tsx")).toBe(false)
    expect(match("dist/index.js", "dist/**/*.js")).toBe(true)
  })

  it("nested", () => {
    const a = match("src/xxx/Button.tsx", "src/**/*", "src/**/*.test.*")
    const b = match("src/xxx/Button.test.tsx", "src/**/*", "src/**/*.test.*")
    expect(a).toBe(true)
    expect(b).toBe(false)
  })
})
