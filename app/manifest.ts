import type { MetadataRoute } from "next"
import { RESTAURANT } from "@/lib/restaurant"

// Generated at build time into `dist/manifest.webmanifest` (static export).
// Makes the site installable as a PWA and gives Android/Chrome a proper
// name, theme colour and icon when added to the home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${RESTAURANT.name} — ${RESTAURANT.tagline}`,
    short_name: "Shahi Dera",
    description:
      "Authentic Pakistani cuisine in Lakemba, Sydney. Traditional recipes, premium ingredients and warm hospitality.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#00A63E",
    lang: "en-AU",
    categories: ["food", "restaurant", "lifestyle"],
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
    ],
  }
}

export const dynamic = "force-static"
