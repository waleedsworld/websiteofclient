import { test, expect } from "@playwright/test"

// Smoke / happy-path coverage of the shipped static site. These run against the
// production `dist/` export, so they verify the exact artifact users receive.

const PAGES = [
  { path: "/", heading: /shahi dera|authentic pakistani/i, title: /shahi dera/i },
  { path: "/menu/", heading: /menu/i, title: /menu/i },
  { path: "/about/", heading: /about|story/i, title: /about|shahi dera/i },
  { path: "/contact/", heading: /contact|visit|get in touch/i, title: /contact|shahi dera/i },
]

test.describe("static pages render", () => {
  for (const p of PAGES) {
    test(`${p.path} loads with correct title and visible content`, async ({ page }) => {
      const res = await page.goto(p.path)
      expect(res?.status(), `HTTP status for ${p.path}`).toBeLessThan(400)
      await expect(page).toHaveTitle(p.title)
      // Body has meaningful, visible text (not a blank/error shell).
      await expect(page.locator("body")).toContainText(/shahi dera/i)
    })
  }
})

test.describe("navigation", () => {
  test("desktop header links reach every route", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium", "desktop nav is hidden on mobile viewport")
    await page.goto("/")

    const header = page.locator("header").first()
    await header.getByRole("link", { name: "Menu", exact: true }).click()
    await expect(page).toHaveURL(/\/menu\/?$/)
    await expect(page).toHaveTitle(/menu/i)

    await header.getByRole("link", { name: "About", exact: true }).click()
    await expect(page).toHaveURL(/\/about\/?$/)

    await header.getByRole("link", { name: "Contact", exact: true }).click()
    await expect(page).toHaveURL(/\/contact\/?$/)
  })
})

test.describe("contact / conversion details", () => {
  test("phone number is a working tel: link", async ({ page }) => {
    await page.goto("/contact/")
    const telLink = page.locator('a[href^="tel:"]').first()
    await expect(telLink).toHaveAttribute("href", /^tel:\+?\d+/)
  })

  test("address / directions are present", async ({ page }) => {
    await page.goto("/contact/")
    await expect(page.locator("body")).toContainText(/canterbury road/i)
    await expect(page.locator("body")).toContainText(/lakemba/i)
  })
})

test.describe("mobile navigation", () => {
  test("hamburger opens the mobile menu with all links", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "mobile nav only shows on small viewports")
    await page.goto("/")

    await page.getByRole("button", { name: /toggle menu/i }).click()

    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole("link", { name: "Home" })).toBeVisible()
    await expect(dialog.getByRole("link", { name: "About" })).toBeVisible()
    await expect(dialog.getByRole("link", { name: "Menu" })).toBeVisible()
    await expect(dialog.getByRole("link", { name: "Contact" })).toBeVisible()
  })
})
