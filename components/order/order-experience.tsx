"use client"

// The interactive online-ordering UI: browse the menu, build a cart, and send
// the finished order to the restaurant over WhatsApp (or phone). No payment is
// taken online — this replaces the previous "call and read your order out"
// flow with a structured, itemised handoff the kitchen can act on directly.

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Search, Plus, Minus, ShoppingCart, Trash2, X, Leaf, Flame, Fish, Star, Phone, MessageCircle,
} from "lucide-react"
import { MENU, formatPrice, type MenuItem } from "@/lib/menu"
import { RESTAURANT } from "@/lib/restaurant"
import { CartProvider, useCart } from "@/components/order/cart-provider"

type OrderType = "pickup" | "delivery"

const TAG_META: Record<
  NonNullable<MenuItem["tags"]>[number],
  { label: string; Icon: typeof Leaf }
> = {
  vegetarian: { label: "Veg", Icon: Leaf },
  spicy: { label: "Spicy", Icon: Flame },
  seafood: { label: "Seafood", Icon: Fish },
  signature: { label: "Signature", Icon: Star },
}

const FILTERS: Array<{ key: "all" | keyof typeof TAG_META; label: string }> = [
  { key: "all", label: "All dishes" },
  { key: "signature", label: "Signature" },
  { key: "vegetarian", label: "Vegetarian" },
  { key: "spicy", label: "Spicy" },
  { key: "seafood", label: "Seafood" },
]

function QtyStepper({ id }: { id: string }) {
  const { qtyOf, add, setQty } = useCart()
  const qty = qtyOf(id)

  if (qty === 0) {
    return (
      <Button
        onClick={() => add(id)}
        className="bg-[#00A63E] hover:bg-[#008A35] text-white h-9 px-4 rounded-lg"
      >
        <Plus className="w-4 h-4 mr-1" /> Add
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-[#00A63E]/15 border border-[#00A63E]/40 rounded-lg h-9 px-1">
      <button
        aria-label="Decrease quantity"
        onClick={() => setQty(id, qty - 1)}
        className="w-7 h-7 grid place-items-center text-[#00A63E] hover:bg-[#00A63E]/20 rounded-md"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-6 text-center font-semibold text-white tabular-nums">{qty}</span>
      <button
        aria-label="Increase quantity"
        onClick={() => add(id)}
        className="w-7 h-7 grid place-items-center text-[#00A63E] hover:bg-[#00A63E]/20 rounded-md"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  )
}

function DishRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-gray-700/70 pb-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-white font-semibold text-lg">{item.name}</h3>
          {item.tags?.map((t) => {
            const { label, Icon } = TAG_META[t]
            return (
              <span
                key={t}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#00A63E] bg-[#00A63E]/10 border border-[#00A63E]/30 rounded-full px-2 py-0.5"
              >
                <Icon className="w-3 h-3" /> {label}
              </span>
            )
          })}
        </div>
        <p className="text-gray-400 text-sm mt-1">{item.description}</p>
        <span className="text-[#00A63E] font-bold text-lg mt-1 inline-block">{formatPrice(item)}</span>
      </div>
      <div className="pt-1 shrink-0">
        <QtyStepper id={item.id} />
      </div>
    </div>
  )
}

function buildOrderMessage(opts: {
  lines: { name: string; qty: number; price: number }[]
  subtotal: number
  orderType: OrderType
  name: string
  phone: string
  address: string
  notes: string
}): string {
  const { lines, subtotal, orderType, name, phone, address, notes } = opts
  const rows = lines.map((l) => `• ${l.qty} x ${l.name} — $${l.price * l.qty}`)
  const parts = [
    `New order — ${RESTAURANT.name}`,
    "",
    `Type: ${orderType === "pickup" ? "Pickup" : "Delivery"}`,
    name ? `Name: ${name}` : "",
    phone ? `Phone: ${phone}` : "",
    orderType === "delivery" && address ? `Address: ${address}` : "",
    "",
    "Order:",
    ...rows,
    "",
    `Estimated subtotal: $${subtotal}`,
    "(Final total confirmed by the restaurant. Variable-priced dishes estimated at the base price.)",
    notes ? "" : "",
    notes ? `Notes: ${notes}` : "",
  ]
  return parts.filter((p) => p !== "").join("\n")
}

function CartSheet() {
  const { lines, count, subtotal, setQty, remove, clear } = useCart()
  const [open, setOpen] = useState(false)
  const [orderType, setOrderType] = useState<OrderType>("pickup")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")

  const message = useMemo(
    () =>
      buildOrderMessage({
        lines: lines.map((l) => ({ name: l.item.name, qty: l.qty, price: l.item.price })),
        subtotal,
        orderType,
        name,
        phone,
        address,
        notes,
      }),
    [lines, subtotal, orderType, name, phone, address, notes],
  )

  const whatsappUrl = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`
  const deliveryMissingAddress = orderType === "delivery" && address.trim() === ""
  const canCheckout = count > 0 && !deliveryMissingAddress

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Floating cart launcher, fixed bottom-right on every viewport. */}
      <SheetTrigger asChild>
        <button
          aria-label="Open your order"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#00A63E] hover:bg-[#008A35] text-white pl-4 pr-5 py-3 rounded-full shadow-2xl shadow-black/50 transition-all duration-200 hover:scale-105"
        >
          <span className="relative">
            <ShoppingCart className="w-6 h-6" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-[#00A63E] text-xs font-bold rounded-full min-w-5 h-5 px-1 grid place-items-center">
                {count}
              </span>
            )}
          </span>
          <span className="font-semibold hidden sm:inline">
            {count > 0 ? `$${subtotal}` : "Your order"}
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full sm:w-[440px] bg-gradient-to-b from-black/98 to-black/95 backdrop-blur-xl border-l border-[#00A63E]/20 p-0 flex flex-col"
      >
        <SheetTitle className="sr-only">Your order</SheetTitle>
        <div className="flex items-center justify-between p-5 border-b border-[#00A63E]/20">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#00A63E]" />
            <h2 className="text-lg font-bold text-white">Your Order</h2>
            {count > 0 && <span className="text-sm text-gray-400">({count})</span>}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            className="text-white hover:text-[#00A63E] hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {count === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-40" />
              <p className="font-medium text-white">Your order is empty</p>
              <p className="text-sm mt-1">Add dishes from the menu to get started.</p>
            </div>
          ) : (
            <>
              {/* Line items */}
              <div className="space-y-3">
                {lines.map((l) => (
                  <div key={l.id} className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-medium truncate">{l.item.name}</p>
                      <p className="text-xs text-gray-400">{formatPrice(l.item)} each</p>
                    </div>
                    <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-lg px-1">
                      <button
                        aria-label={`Decrease ${l.item.name}`}
                        onClick={() => setQty(l.id, l.qty - 1)}
                        className="w-7 h-7 grid place-items-center text-[#00A63E] hover:bg-white/10 rounded-md"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-5 text-center text-white tabular-nums">{l.qty}</span>
                      <button
                        aria-label={`Increase ${l.item.name}`}
                        onClick={() => setQty(l.id, l.qty + 1)}
                        className="w-7 h-7 grid place-items-center text-[#00A63E] hover:bg-white/10 rounded-md"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="w-14 text-right text-white font-semibold tabular-nums">
                      ${l.lineTotal}
                    </span>
                    <button
                      aria-label={`Remove ${l.item.name}`}
                      onClick={() => remove(l.id)}
                      className="text-gray-500 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={clear}
                className="text-sm text-gray-500 hover:text-red-400 transition-colors"
              >
                Clear order
              </button>

              {/* Order details */}
              <div className="pt-2 space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {(["pickup", "delivery"] as OrderType[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setOrderType(t)}
                      className={`py-2 rounded-lg text-sm font-medium border transition-colors ${
                        orderType === t
                          ? "bg-[#00A63E] text-white border-[#00A63E]"
                          : "bg-transparent text-gray-300 border-white/15 hover:border-[#00A63E]/50"
                      }`}
                    >
                      {t === "pickup" ? "Pickup" : "Delivery"}
                    </button>
                  ))}
                </div>

                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="bg-black/50 border-white/15 text-white placeholder:text-gray-500 focus-visible:border-[#00A63E]"
                />
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Contact number"
                  inputMode="tel"
                  className="bg-black/50 border-white/15 text-white placeholder:text-gray-500 focus-visible:border-[#00A63E]"
                />
                {orderType === "delivery" && (
                  <Input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Delivery address"
                    className="bg-black/50 border-white/15 text-white placeholder:text-gray-500 focus-visible:border-[#00A63E]"
                  />
                )}
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes for the kitchen (spice level, allergies…)"
                  rows={2}
                  className="bg-black/50 border-white/15 text-white placeholder:text-gray-500 focus-visible:border-[#00A63E] resize-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer / checkout */}
        {count > 0 && (
          <div className="border-t border-[#00A63E]/20 p-5 space-y-3 bg-black/40">
            <div className="flex items-center justify-between text-white">
              <span className="text-gray-300">Estimated subtotal</span>
              <span className="text-xl font-bold text-[#00A63E]">${subtotal}</span>
            </div>
            <p className="text-[11px] text-gray-500 leading-snug">
              Final total is confirmed by the restaurant when you send your order. Variable-priced
              dishes are estimated at their base price.
            </p>
            {deliveryMissingAddress && (
              <p className="text-xs text-amber-400">Add a delivery address to continue.</p>
            )}
            <Button
              asChild
              disabled={!canCheckout}
              className="w-full bg-[#00A63E] hover:bg-[#008A35] text-white py-6 text-base font-semibold rounded-lg disabled:opacity-50"
            >
              <a
                href={canCheckout ? whatsappUrl : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!canCheckout}
                onClick={(e) => {
                  if (!canCheckout) e.preventDefault()
                }}
              >
                <MessageCircle className="w-5 h-5 mr-2" /> Send order on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full border-[#00A63E]/50 text-[#00A63E] hover:bg-[#00A63E] hover:text-white bg-transparent py-6 text-base rounded-lg"
            >
              <a href={RESTAURANT.phoneHref}>
                <Phone className="w-5 h-5 mr-2" /> Call to order instead
              </a>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

function Browser() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all")

  const categories = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU.map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => {
        const matchesFilter = filter === "all" || item.tags?.includes(filter as never)
        const matchesQuery =
          q === "" ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        return matchesFilter && matchesQuery
      }),
    })).filter((cat) => cat.items.length > 0)
  }, [query, filter])

  const totalResults = categories.reduce((n, c) => n + c.items.length, 0)

  return (
    <>
      {/* Controls */}
      <div className="sticky top-16 z-30 -mx-4 px-4 py-4 bg-black/70 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes…"
              className="pl-11 bg-black/60 border-white/15 text-white placeholder:text-gray-500 focus-visible:border-[#00A63E] h-11"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 -mb-1">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  filter === f.key
                    ? "bg-[#00A63E] text-white border-[#00A63E]"
                    : "bg-transparent text-gray-300 border-white/15 hover:border-[#00A63E]/50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-4xl mx-auto mt-8">
        {totalResults === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Search className="w-10 h-10 mx-auto mb-4 opacity-40" />
            <p className="text-white font-medium">No dishes match your search</p>
            <button
              onClick={() => {
                setQuery("")
                setFilter("all")
              }}
              className="text-[#00A63E] hover:underline mt-2 text-sm"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-10 pb-28">
            {categories.map((cat) => (
              <section key={cat.id}>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-[#00A63E]">{cat.name}</h2>
                  <p className="text-gray-400 text-sm">{cat.blurb}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
                  {cat.items.map((item) => (
                    <DishRow key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export function OrderExperience() {
  return (
    <CartProvider>
      <Browser />
      <CartSheet />
    </CartProvider>
  )
}
