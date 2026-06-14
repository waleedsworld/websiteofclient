# Hero A/B Variant

The home page hero supports two variants, selectable at runtime with a query
string. This lets you A/B test headline, layout and call-to-action without a
separate build or deploy.

## How to use

| Variant | URL | What it looks like |
| --- | --- | --- |
| **A** (default) | `/` | Original left-aligned hero — headline "Taste of Pakistan", CTAs **View Menu** + **Book Table**. |
| **B** | `/?variant=b` | Centered, higher-energy hero — a "Freshly cooked" pill badge, headline "Real Pakistani Food, Delivered Hot to Lakemba", CTAs **Order by Phone Now** + **Browse the Menu**. |

Any value other than `b` (or no query string) falls back to variant A.

## How it works

- `components/hero.tsx` is a client component (`"use client"`) that reads
  `?variant=` from `window.location.search`.
- Because the site is a **static export**, the variant is resolved on the
  client. Variant **A** is rendered on the server / first paint to keep the
  static HTML stable and avoid a hydration mismatch; if `?variant=b` is present
  the component swaps to variant B once mounted.
- `app/page.tsx` renders a single `<Hero />` in place of the old inline hero
  markup. Everything else on the page (header, signature dishes, footer) is
  unchanged and shared by both variants.

## Extending

To add a variant C, add a `HeroVariantC` component in `components/hero.tsx` and
branch on the parsed `variant` value in `Hero()`. No changes to `page.tsx` are
needed.
