import { defineConfig, devices } from "@playwright/test"

// End-to-end smoke tests run against the real static export the site ships
// (output: 'export' -> dist/). The webServer below builds the site if needed
// and serves dist/ so the tests exercise the exact HTML/JS users receive.
const PORT = Number(process.env.E2E_PORT || 8970)
const BASE_URL = `http://127.0.0.1:${PORT}`

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 5"] },
    },
  ],
  webServer: {
    // Build the static export, then serve it. `serve` ships as a transitive
    // dep of the toolchain; fall back to a plain static server if needed.
    command: `npm run build && npx --yes serve dist -l ${PORT} --no-clipboard`,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
})
