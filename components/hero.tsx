"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star, Flame, Utensils } from "lucide-react"
import { RESTAURANT } from "@/lib/restaurant"

/**
 * A/B hero.
 *
 * Variant A (default) — the original left-aligned "Taste of Pakistan" hero.
 * Variant B — a centered, higher-energy alternate with a distinct headline,
 *   layout and CTA. Opt in with the `?variant=b` query string, e.g.
 *   https://site/?variant=b  (append `#home` etc. as usual).
 *
 * The site is a static export, so the variant is resolved on the client from
 * `window.location.search`. We render variant A on the server / first paint to
 * avoid a hydration mismatch, then swap to B once mounted if requested.
 */
export function Hero() {
  const [variant, setVariant] = useState<"a" | "b">("a")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setVariant(params.get("variant") === "b" ? "b" : "a")
  }, [])

  if (variant === "b") return <HeroVariantB />
  return <HeroVariantA />
}

function HeroVariantA() {
  return (
    <section className="min-h-[70vh] relative flex items-center pt-32">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-fade-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Taste of</span>
            <br />
            <span className="text-[#00A63E]">Pakistan</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Experience authentic Pakistani flavors crafted with traditional recipes and premium ingredients
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-8">
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#00A63E] text-[#00A63E]" />
                ))}
              </div>
              <span className="text-white font-medium">4.8/5 Rating</span>
            </div>
            <div className="text-white font-medium">10K+ Happy Customers</div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/menu">
              <Button className="btn-shine bg-[#00A63E] hover:bg-[#008A35] px-8 py-3 text-lg">View Menu</Button>
            </Link>
            <Button
              asChild
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg bg-transparent"
            >
              <Link href="/contact">Book Table</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroVariantB() {
  return (
    <section className="min-h-[80vh] relative flex items-center justify-center pt-32 pb-12">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-[#00A63E]/20 border border-[#00A63E]/40 text-[#00A63E] font-medium">
            <Flame className="w-4 h-4" />
            Freshly cooked, order in minutes
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            <span className="text-white">Real Pakistani Food,</span>
            <br />
            <span className="text-[#00A63E]">Delivered Hot to Lakemba</span>
          </h1>

          <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl mx-auto">
            Sizzling karahi, slow-cooked nihari and biryani made the traditional way. Call now and taste why
            10,000+ locals keep coming back.
          </p>

          <div className="flex items-center justify-center gap-6 mb-10 flex-wrap">
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#00A63E] text-[#00A63E]" />
                ))}
              </div>
              <span className="text-white font-medium">4.8/5 · 10K+ customers</span>
            </div>
            <div className="flex items-center space-x-2 text-white font-medium">
              <Utensils className="w-5 h-5 text-[#00A63E]" />
              Dine in · Takeaway · Delivery
            </div>
          </div>

          <div className="flex justify-center gap-4 flex-wrap">
            <Button
              asChild
              className="bg-[#00A63E] hover:bg-[#008A35] px-10 py-3 text-lg font-semibold shadow-lg shadow-[#00A63E]/30"
            >
              <a href={RESTAURANT.phoneHref}>Order by Phone Now</a>
            </Button>
            <Link href="/menu">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black px-10 py-3 text-lg bg-transparent"
              >
                Browse the Menu
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
