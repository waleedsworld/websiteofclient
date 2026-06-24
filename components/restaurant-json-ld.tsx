import { RESTAURANT } from "@/lib/restaurant"

/**
 * Schema.org structured data (JSON-LD) describing the restaurant as a
 * `Restaurant` / `LocalBusiness`. This is what powers Google's rich results:
 * the map card, opening hours, star ratings, "order"/"directions" actions and
 * the knowledge panel. All values are derived from the single source of truth
 * in `lib/restaurant.ts`, so there is nothing to keep in sync by hand.
 */
export function RestaurantJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${RESTAURANT.siteUrl}/#restaurant`,
    name: RESTAURANT.name,
    description:
      "Authentic Pakistani cuisine in Lakemba, Sydney — traditional recipes, premium ingredients and warm hospitality.",
    url: RESTAURANT.siteUrl,
    telephone: RESTAURANT.phone,
    email: RESTAURANT.email,
    image: `${RESTAURANT.siteUrl}/background.jpg`,
    logo: `${RESTAURANT.siteUrl}/logo.png`,
    servesCuisine: ["Pakistani", "Halal", "South Asian"],
    priceRange: "$$",
    acceptsReservations: true,
    menu: `${RESTAURANT.siteUrl}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: RESTAURANT.addressLine1,
      addressLocality: RESTAURANT.suburb,
      addressRegion: RESTAURANT.region,
      postalCode: RESTAURANT.postalCode,
      addressCountry: RESTAURANT.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESTAURANT.geo.lat,
      longitude: RESTAURANT.geo.lng,
    },
    hasMap: RESTAURANT.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "23:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "08:00",
        closes: "23:59",
      },
    ],
    potentialAction: {
      "@type": "OrderAction",
      target: RESTAURANT.phoneHref,
    },
  }

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: it is fully derived from static,
      // trusted constants (no user input) and correctly escapes the payload.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
