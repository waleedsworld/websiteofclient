import { describe, it, expect } from "vitest"
import { cn } from "@/lib/utils"

// cn() merges Tailwind class strings and is used by virtually every UI
// component (button, card, sheet, ...). Its two jobs are: join conditional
// class values (clsx) and resolve conflicting Tailwind utilities so the last
// one wins (tailwind-merge). Both behaviours are covered below.
describe("cn()", () => {
  it("joins multiple class strings", () => {
    expect(cn("a", "b", "c")).toBe("a b c")
  })

  it("drops falsy / conditional values", () => {
    expect(cn("base", false && "hidden", undefined, null, "extra")).toBe("base extra")
  })

  it("supports object and array syntax from clsx", () => {
    expect(cn(["px-2", "py-1"], { "text-white": true, "text-black": false })).toBe(
      "px-2 py-1 text-white",
    )
  })

  it("resolves conflicting Tailwind utilities keeping the last one", () => {
    // tailwind-merge should collapse px-2 + px-4 into just px-4.
    expect(cn("px-2", "px-4")).toBe("px-4")
    expect(cn("text-sm text-lg")).toBe("text-lg")
  })

  it("returns an empty string when given nothing", () => {
    expect(cn()).toBe("")
  })
})
