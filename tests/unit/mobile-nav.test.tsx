import { describe, it, expect } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MobileNav } from "@/components/mobile-nav"

// MobileNav is the only stateful/interactive component in the app: a hamburger
// button that opens a Radix Sheet containing the primary navigation and the
// call-to-action. These tests drive the open/close flow and assert the menu
// exposes every route plus the tel: order link.
describe("<MobileNav />", () => {
  it("renders a hamburger toggle that is initially closed", () => {
    render(<MobileNav />)
    expect(screen.getByRole("button", { name: /toggle menu/i })).toBeInTheDocument()
    // Sheet content is not mounted/visible until opened.
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("opens the sheet and shows all navigation links", async () => {
    const user = userEvent.setup()
    render(<MobileNav />)

    await user.click(screen.getByRole("button", { name: /toggle menu/i }))

    const dialog = await screen.findByRole("dialog")
    const nav = within(dialog)

    const home = nav.getByRole("link", { name: /home/i })
    const about = nav.getByRole("link", { name: /about/i })
    const menu = nav.getByRole("link", { name: /^menu$/i })
    const contact = nav.getByRole("link", { name: /contact/i })

    expect(home).toHaveAttribute("href", "/")
    expect(about).toHaveAttribute("href", "/about")
    expect(menu).toHaveAttribute("href", "/menu")
    expect(contact).toHaveAttribute("href", "/contact")
  })

  it("exposes a tel: order/call link inside the open sheet", async () => {
    const user = userEvent.setup()
    render(<MobileNav />)

    await user.click(screen.getByRole("button", { name: /toggle menu/i }))
    const dialog = await screen.findByRole("dialog")

    const telLinks = within(dialog)
      .getAllByRole("link")
      .filter((el) => el.getAttribute("href")?.startsWith("tel:"))

    expect(telLinks.length).toBeGreaterThan(0)
    for (const link of telLinks) {
      expect(link.getAttribute("href")).toMatch(/^tel:\+?\d/)
    }
  })

  it("closes the sheet when a navigation link is clicked", async () => {
    const user = userEvent.setup()
    render(<MobileNav />)

    await user.click(screen.getByRole("button", { name: /toggle menu/i }))
    const dialog = await screen.findByRole("dialog")

    await user.click(within(dialog).getByRole("link", { name: /^menu$/i }))

    // Radix removes the dialog from the tree on close.
    await screen.findByRole("button", { name: /toggle menu/i })
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })
})
