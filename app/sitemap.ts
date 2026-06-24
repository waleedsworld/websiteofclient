import type { MetadataRoute } from "next"
import { RESTAURANT } from "@/lib/restaurant"

// Generated at build time into `dist/sitemap.xml` (static export).
export default function sitemap(): MetadataRoute.Sitemap {
  const base = RESTAURANT.siteUrl
  const lastModified = new Date()

  const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/menu", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  ]

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}

export const dynamic = "force-static"
