import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach, vi } from "vitest"

// Ensure the DOM is reset between tests so component trees don't leak.
afterEach(() => {
  cleanup()
})

// next/image renders a plain <img> in tests so we don't pull the full Next
// image-optimization pipeline into jsdom.
vi.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt, width, height, className }: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img src={typeof src === "string" ? src : ""} alt={alt} width={width} height={height} className={className} />
  },
}))

// next/link renders a plain <a> so href assertions work without the router.
vi.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, onClick, ...rest }: any) => (
    <a
      href={typeof href === "string" ? href : "#"}
      onClick={(e: any) => {
        // jsdom cannot perform real navigation; prevent it so tests don't emit
        // "Not implemented: navigation" noise, while still running the app's
        // own onClick handlers (e.g. closing the mobile sheet).
        e.preventDefault()
        onClick?.(e)
      }}
      {...rest}
    >
      {children}
    </a>
  ),
}))

// jsdom lacks these APIs that Radix UI relies on. Provide safe stubs.
if (typeof window !== "undefined") {
  window.HTMLElement.prototype.scrollIntoView = vi.fn()
  window.HTMLElement.prototype.hasPointerCapture = vi.fn()
  window.HTMLElement.prototype.releasePointerCapture = vi.fn()
  window.HTMLElement.prototype.setPointerCapture = vi.fn()

  if (!window.matchMedia) {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))
  }

  if (!window.ResizeObserver) {
    window.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as any
  }
}
