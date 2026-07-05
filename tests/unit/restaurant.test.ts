import { describe, it, expect } from "vitest"
import { RESTAURANT } from "@/lib/restaurant"

// The RESTAURANT object is the single source of truth for contact details that
// are rendered across every page (header, footer, mobile nav, contact page).
// These tests lock down the shape and the internal consistency of that data so
// a typo in a phone number or a broken tel:/maps link is caught in CI rather
// than in production.
describe("RESTAURANT contact data", () => {
  it("exposes the expected identity fields", () => {
    expect(RESTAURANT.name).toBe("Shahi Dera Restaurant")
    expect(RESTAURANT.tagline).toBe("Authentic Pakistani Cuisine")
  })

  it("keeps the phone display and tel: href in sync", () => {
    // The visible phone number and the tel: href must reference the same digits,
    // otherwise a user taps "call" and dials the wrong number.
    const displayDigits = RESTAURANT.phone.replace(/[^\d]/g, "")
    const hrefDigits = RESTAURANT.phoneHref.replace(/[^\d]/g, "")
    expect(RESTAURANT.phoneHref.startsWith("tel:")).toBe(true)
    expect(hrefDigits).toBe(displayDigits)
    expect(displayDigits.length).toBeGreaterThanOrEqual(9)
  })

  it("composes the full address from its two lines", () => {
    expect(RESTAURANT.address).toContain(RESTAURANT.addressLine1)
    expect(RESTAURANT.address).toContain(RESTAURANT.addressLine2.split(",")[0])
  })

  it("provides a valid Google Maps directions deep link", () => {
    expect(RESTAURANT.mapsUrl).toMatch(/^https:\/\/www\.google\.com\/maps\/dir\//)
    expect(RESTAURANT.mapsUrl).toContain("destination=")
    // The directions link must point at the same street the address advertises.
    expect(decodeURIComponent(RESTAURANT.mapsUrl)).toContain("969-971")
  })

  it("lists opening hours for weekdays and weekends", () => {
    expect(RESTAURANT.hours.weekdays).toMatch(/Monday - Friday/)
    expect(RESTAURANT.hours.weekends).toMatch(/Saturday - Sunday/)
  })
})
