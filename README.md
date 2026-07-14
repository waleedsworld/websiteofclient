# 🍛 Shahi Dera Restaurant

> _Taste of Pakistan_ — the official website for **Shahi Dera Restaurant** in Lakemba, Sydney. A warm, fast, mobile-first showcase for a family kitchen serving biryani that's worth the drive. Now with **online ordering**, a **live "Open Now" pill**, and a whole lot more sizzle.

A statically-exported **Next.js 15** site with a hand-tuned **Tailwind CSS v4** + **shadcn/ui** front end. No database, no server, no fuss — just a crisp, deployable-anywhere restaurant site that loads in a blink and looks delicious on every screen.

<p align="center">
  <a href="https://shahidera.com"><b>🌐 Live at shahidera.com</b></a>
</p>

<p align="center">
  <img src="docs/media/demo.gif" alt="Shahi Dera — a tour of the home page, menu, and the new online ordering flow" width="860" />
</p>

---

## 🔥 Fresh out of the kitchen (what's new)

We didn't just reheat leftovers — this release adds real, working features:

- 🛒 **Online ordering, no account required.** A brand-new [`/order`](app/order/page.tsx) page with a **searchable, filterable menu**, tap-to-add cart, quantity steppers, and a running total. Your basket is saved to the device (`localStorage`) so a refresh never loses your nihari. Checkout builds a tidy, pre-filled **WhatsApp** message for pickup or delivery — one tap and it's in the kitchen's inbox.
- 🟢 **Live "Open Now" status pill.** A floating badge reads the restaurant's real trading hours and tells visitors _"Open now · closes 12 AM"_ or _"Closed · opens 8 AM"_ — computed on the client, updating on the minute, no backend needed.
- ✨ **Premium micro-interactions.** Scroll-reveal animations, dish cards that lift and glow on hover, an animated hero entrance, a branded scrollbar, a shimmer on the primary buttons, plus **floating call & back-to-top FABs**. Movement is tasteful — and fully disabled for anyone who prefers reduced motion.
- 🧪 **A/B hero.** Append [`?variant=b`](docs/hero-ab-variant.md) to the home URL to preview an alternate, higher-energy hero (centered layout, punchier headline, delivery-forward CTAs) — perfect for a conversion test. Variant A stays the default.
- ♿ **Accessibility, for real.** A skip-to-content link, semantic landmarks, visible keyboard focus rings in brand green, and `prefers-reduced-motion` support throughout.
- ⚡ **Leaner & faster.** Hero photography recompressed from multi-megabyte PNGs to optimized JPEGs (the background alone dropped from ~2.7 MB to ~250 KB) — big first-paint win on mobile data.
- 🛡️ **Hardened responsiveness.** No more sideways wiggle on phones, media never overflows its frame, and the janky iOS `background-attachment: fixed` bug gracefully falls back to a scrolling backdrop on touch devices.
- ✅ **A real test suite.** [Vitest](https://vitest.dev/) unit/component tests + [Playwright](https://playwright.dev/) end-to-end smoke tests, wired into GitHub Actions CI.

<p align="center">
  <img src="docs/media/order-desktop.png" alt="The new online-ordering page with search, category filters and add-to-cart" width="860" />
</p>

---

## ✨ Still on the menu (the classics)

- 🏠 **Five hand-crafted pages** — Home, About, Menu, **Order**, and Contact, each with its own SEO metadata and Open Graph tags.
- 🔎 **Search-engine ready out of the box** — per-page canonical URLs, Twitter/X cards, a generated `sitemap.xml`, `robots.txt`, an installable PWA `manifest.webmanifest`, and Schema.org **Restaurant** JSON-LD (address, hours, geo, cuisine) that powers Google's rich map/hours result. Set the live domain **once** via `siteUrl` in [`lib/restaurant.ts`](lib/restaurant.ts) and every tag, the sitemap and the structured data update with it.
- 📱 **Genuinely mobile-first** — a slide-in navigation drawer with quick-call and directions built right in.
- ☎️ **Every button actually does something** — phone numbers dial (`tel:`), "Get Directions" opens Google Maps, and "Order Now" rings (or WhatsApps) the kitchen. No dead ends.
- 🖼️ **Full-bleed food photography** with a fixed, blurred backdrop for that fine-dining feel.
- 🌿 **A single green accent** (`#00A63E`) carried consistently across the whole site.
- ⚡ **Static export** (`output: 'export'`) — ships as plain HTML/CSS/JS to any static host. Zero runtime cost.
- 🗂️ **One source of truth** — all contact details live in [`lib/restaurant.ts`](lib/restaurant.ts). Change the phone number once, it updates everywhere.

---

## 🌗 Looks delicious in the dark, too

<p align="center">
  <img src="docs/media/home-desktop.png" alt="Home page (light)" width="420" />
  &nbsp;
  <img src="docs/media/home-desktop-dark.png" alt="Home page (dark)" width="420" />
</p>

---

## 🧑‍🍳 Get it running (beginner-friendly, nothing assumed)

You'll need **Node.js 18.18+** (Node 20 or 22 is comfiest) and **npm**. Not sure if you have them?

```bash
node -v   # should print v18.18 or higher
npm -v
```

No Node? Grab it from [nodejs.org](https://nodejs.org/) (the LTS build), then:

```bash
# 1. Clone the repo
git clone https://github.com/waleedsworld/websiteofclient.git
cd websiteofclient

# 2. Install the ingredients
npm install

# 3. Fire up the kitchen (dev server with hot reload)
npm run dev
```

Now open **http://localhost:3000** and you're cooking. 🔥
Want to see the alternate hero? Try **http://localhost:3000/?variant=b**.

### Build the production site

```bash
npm run build
```

This runs `next build` with static export and drops a ready-to-deploy site into the **`dist/`** folder. Serve it with any static file server:

```bash
npx serve dist
# or
cd dist && python3 -m http.server 5707
```

### Run the tests

```bash
npm test              # Vitest unit + component tests
npm run test:e2e      # Playwright end-to-end smoke tests
```

> First time running e2e? Do `npm run test:e2e:install` once to fetch the headless Chromium.

---

## 📱 Order from your palm

The whole site is built mobile-first — here's the home page and the new ordering flow on a phone:

<p align="center">
  <img src="docs/media/home-mobile.png" alt="Mobile home" width="240" />
  &nbsp;&nbsp;
  <img src="docs/media/order-mobile.png" alt="Mobile online ordering" width="240" />
</p>

---

## 🅰️🅱️ About that A/B hero

The home page ships two heroes and picks one on the client so the static export stays a static export:

| | Variant A (default) | Variant B (`?variant=b`) |
| --- | --- | --- |
| **Layout** | Left-aligned, classic | Centered, high-energy |
| **Headline** | _Taste of Pakistan_ | _Real Pakistani Food, Delivered Hot to Lakemba_ |
| **CTA focus** | Browse menu / book table | Order by phone / browse menu |

Full write-up in [`docs/hero-ab-variant.md`](docs/hero-ab-variant.md).

---

## 🗺️ Project structure

```
websiteofclient/
├─ app/
│  ├─ layout.tsx         # Root layout, fonts, SEO metadata, JSON-LD, skip link, status pill, FABs
│  ├─ globals.css        # Tailwind v4 theme + motion, focus, reduced-motion & robustness rules
│  ├─ page.tsx           # Home (renders <Hero/> with A/B switch)
│  ├─ about/page.tsx     # Our story
│  ├─ menu/page.tsx      # Full menu + "Ready to Order?" section
│  ├─ order/page.tsx     # 🆕 Online ordering (cart + WhatsApp checkout)
│  ├─ contact/page.tsx   # Contact cards, form, and map link
│  ├─ manifest.ts        # PWA web manifest
│  ├─ robots.ts          # robots.txt
│  └─ sitemap.ts         # sitemap.xml
├─ components/
│  ├─ hero.tsx           # 🆕 A/B hero (variant A + variant B)
│  ├─ open-status.tsx    # 🆕 Live "Open Now" pill
│  ├─ floating-actions.tsx  # 🆕 Call + back-to-top FABs
│  ├─ scroll-reveal.tsx  # 🆕 IntersectionObserver reveal wrapper
│  ├─ skip-link.tsx      # 🆕 Skip-to-content link
│  ├─ restaurant-json-ld.tsx # 🆕 Schema.org structured data
│  ├─ mobile-nav.tsx     # Slide-in mobile drawer (Sheet)
│  ├─ order/             # 🆕 Cart provider + ordering experience
│  └─ ui/                # shadcn/ui primitives
├─ lib/
│  ├─ restaurant.ts      # Single source of truth for contact details
│  └─ menu.ts            # 🆕 Structured menu data for the order page
├─ tests/                # 🆕 Vitest unit + Playwright e2e suites
├─ public/               # Logo + (now optimized) food photography
└─ next.config.mjs       # Static export config (output: 'export' → dist/)
```

---

## 🛠️ Built with

| Tool | Why it's here |
| --- | --- |
| [Next.js 15](https://nextjs.org/) (App Router) | Routing, static export, image handling |
| [React 19](https://react.dev/) | The UI |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling, straight from utility classes |
| [shadcn/ui](https://ui.shadcn.com/) + [Radix](https://www.radix-ui.com/) | Accessible component primitives |
| [lucide-react](https://lucide.dev/) | Crisp icons |
| [Geist](https://vercel.com/font) | Typeface |
| [Vitest](https://vitest.dev/) + [Playwright](https://playwright.dev/) | Unit, component & e2e testing |

---

## 🌐 Live demo

**It's live!** → **[shahidera.com](https://shahidera.com)**

Hosted on Cloudflare Pages straight from the static build in `dist/` — which is equally at home on Netlify, Vercel, GitHub Pages, or a humble `python3 -m http.server`.

---

## 🍽️ Visit the real thing

- 📍 **969-971 Canterbury Road, Lakemba 2195, Sydney**
- ☎️ **+61 412 655 561**
- 🕗 Mon–Fri 8:00 AM – 11:00 PM · Sat–Sun 8:00 AM – 12:00 AM

---

## 📄 License

This site was built for Shahi Dera Restaurant. The restaurant's name, logo, and photography belong to the restaurant. The code is free for you to learn from — go build something tasty.
