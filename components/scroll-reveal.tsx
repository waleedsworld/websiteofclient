"use client"

import { useEffect, useRef, type ElementType, type ReactNode } from "react"

type ScrollRevealProps = {
  children: ReactNode
  /** Render as a different element (default: div). */
  as?: ElementType
  /** Stagger the reveal by N milliseconds. */
  delay?: number
  className?: string
}

/**
 * Fades + lifts its children into view the first time they enter the
 * viewport. Falls back to fully-visible content when IntersectionObserver
 * is unavailable or the user prefers reduced motion, so nothing is ever
 * hidden without JS.
 */
export function ScrollReveal({
  children,
  as,
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const Tag = (as ?? "div") as ElementType
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    if (reduce || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible")
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement
            target.style.transitionDelay = `${delay}ms`
            target.classList.add("is-visible")
            observer.unobserve(target)
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </Tag>
  )
}
