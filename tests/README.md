# Tests

Automated test suite for the Shahi Dera Restaurant site.

## Layout

- `tests/unit/` — Vitest unit & component tests (jsdom)
  - `restaurant.test.ts` — locks down the `RESTAURANT` contact data (phone/tel sync, address composition, maps deep link, hours).
  - `utils.test.ts` — `cn()` class merging + Tailwind conflict resolution.
  - `mobile-nav.test.tsx` — drives the mobile hamburger sheet open/close flow and asserts every nav route + the `tel:` order link.
- `tests/e2e/` — Playwright smoke/e2e tests run against the real static `dist/` export on desktop (chromium) and mobile (Pixel 5) viewports: page loads/titles, header navigation, contact conversion details, and the mobile menu.
- `tests/setup.tsx` — jsdom test setup (mocks `next/image`, `next/link`, and Radix-required browser APIs).

## Running

```bash
npm test              # unit + component tests (Vitest)
npm run test:watch    # Vitest in watch mode
npm run test:e2e      # Playwright e2e (builds + serves dist/, port 8970)
```

Before the first e2e run, install the browser: `npm run test:e2e:install`.

CI runs all of the above via `.github/workflows/test.yml`.
