import type { MetadataRoute } from "next"
import { RESTAURANT } from "@/lib/restaurant"

// Generated at build time into `dist/robots.txt` (static export).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${RESTAURANT.siteUrl}/sitemap.xml`,
    host: RESTAURANT.siteUrl,
  }
}

export const dynamic = "force-static"
