# 🍛 Shahi Dera Restaurant

> _Taste of Pakistan_ — the official website for **Shahi Dera Restaurant** in Lakemba, Sydney. A warm, fast, mobile-first showcase for a family kitchen serving biryani that's worth the drive.

A statically-exported **Next.js 15** site with a hand-tuned **Tailwind CSS v4** + **shadcn/ui** front end. No database, no server, no fuss — just a crisp, deployable-anywhere restaurant site that loads in a blink and looks delicious on every screen.

<p align="center">
  <img src="docs/media/home-desktop.png" alt="Shahi Dera home page" width="800" />
</p>

---

## ✨ What's on the menu (features)

- 🏠 **Four hand-crafted pages** — Home, About, Menu, and Contact, each with its own SEO metadata and Open Graph tags.
- 📱 **Genuinely mobile-first** — a slide-in navigation drawer with quick-call and directions built right in.
- ☎️ **Every button actually does something** — phone numbers dial (`tel:`), "Get Directions" opens Google Maps, and "Order Now" rings the kitchen. No dead ends.
- 🖼️ **Full-bleed food photography** with a fixed, blurred backdrop for that fine-dining feel.
- 🌿 **A single green accent** (`#00A63E`) carried consistently across the whole site.
- ⚡ **Static export** (`output: 'export'`) — ships as plain HTML/CSS/JS to any static host. Zero runtime cost.
- ♿ **Smooth-scroll anchors** with header-offset padding so nothing hides behind the sticky nav.
- 🗂️ **One source of truth** — all contact details live in [`lib/restaurant.ts`](lib/restaurant.ts). Change the phone number once, it updates everywhere.

<p align="center">
  <img src="docs/media/menu-desktop.png" alt="Menu page" width="800" />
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

---

## 📱 Looks great on the little screen

The whole site is built mobile-first — here's the home page and the slide-in nav drawer on a phone:

<p align="center">
  <img src="docs/media/home-mobile.png" alt="Mobile home" width="260" />
  &nbsp;&nbsp;
  <img src="docs/media/mobile-nav.png" alt="Mobile navigation drawer" width="260" />
</p>

---

## 🗺️ Project structure

```
websiteofclient/
├─ app/
│  ├─ layout.tsx        # Root layout, fonts, SEO + Open Graph metadata
│  ├─ globals.css       # Tailwind v4 theme + smooth-scroll base styles
│  ├─ page.tsx          # Home
│  ├─ about/page.tsx    # Our story
│  ├─ menu/page.tsx     # Full menu + "Ready to Order?" section
│  └─ contact/page.tsx  # Contact cards, form, and map link
├─ components/
│  ├─ mobile-nav.tsx    # Slide-in mobile drawer (Sheet)
│  └─ ui/               # shadcn/ui primitives
├─ lib/
│  └─ restaurant.ts     # Single source of truth for contact details
├─ public/              # Logo + food photography
└─ next.config.mjs      # Static export config (output: 'export' → dist/)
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

---

## 🌐 Live demo

**Deploying soon** — the static build in `dist/` is ready to drop onto any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages, or a humble `python3 -m http.server`).

---

## 🍽️ Visit the real thing

- 📍 **969-971 Canterbury Road, Lakemba 2195, Sydney**
- ☎️ **+61 412 655 561**
- 🕗 Mon–Fri 8:00 AM – 11:00 PM · Sat–Sun 8:00 AM – 12:00 AM

---

## 📄 License

This site was built for Shahi Dera Restaurant. The restaurant's name, logo, and photography belong to the restaurant. The code is free for you to learn from — go build something tasty.
