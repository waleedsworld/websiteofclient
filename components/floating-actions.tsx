"use client"

import { useEffect, useState } from "react"
import { Phone, ArrowUp } from "lucide-react"
import { RESTAURANT } from "@/lib/restaurant"

/**
 * A pair of floating action buttons, fixed to the bottom-right on every page:
 *   • an always-visible "Call" button (the site's primary conversion), and
 *   • a "back to top" button that fades in once the visitor scrolls down.
 * Both are keyboard-focusable and hidden from print.
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    })

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-center gap-3 print:hidden">
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        className={`fab flex h-11 w-11 items-center justify-center rounded-full border border-[#00A63E]/40 bg-black/70 text-[#00A63E] shadow-lg backdrop-blur-md hover:bg-black/90 ${
          showTop
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      <a
        href={RESTAURANT.phoneHref}
        aria-label={`Call ${RESTAURANT.name}`}
        className="fab group flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#00c74b] to-[#008A35] text-white shadow-[0_10px_30px_-6px_rgba(0,166,62,0.7)] price-badge"
      >
        <Phone className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-black/85 px-3 py-1.5 text-sm font-medium text-white opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
          Call to order
        </span>
      </a>
    </div>
  )
}
