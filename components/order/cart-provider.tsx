"use client"

// Client-side shopping cart for the online-ordering experience.
//
// The site is a static export with no backend, so the cart lives entirely in
// the browser: React state for the live UI, mirrored to localStorage so a
// half-built order survives a refresh or an accidental navigation. Checkout
// hands the order off to the restaurant over WhatsApp / phone rather than a
// payment gateway.

import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react"
import { MENU_ITEMS_BY_ID, type MenuItem } from "@/lib/menu"

export type CartLine = {
  id: string
  qty: number
}

type CartState = {
  lines: CartLine[]
  hydrated: boolean
}

type CartAction =
  | { type: "hydrate"; lines: CartLine[] }
  | { type: "add"; id: string }
  | { type: "remove"; id: string }
  | { type: "setQty"; id: string; qty: number }
  | { type: "clear" }

const STORAGE_KEY = "shahi-dera-cart-v1"
const MAX_QTY = 30

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "hydrate":
      return { lines: sanitize(action.lines), hydrated: true }
    case "add": {
      if (!MENU_ITEMS_BY_ID[action.id]) return state
      const existing = state.lines.find((l) => l.id === action.id)
      if (existing) {
        return {
          ...state,
          lines: state.lines.map((l) =>
            l.id === action.id ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l,
          ),
        }
      }
      return { ...state, lines: [...state.lines, { id: action.id, qty: 1 }] }
    }
    case "setQty": {
      const qty = Math.max(0, Math.min(MAX_QTY, Math.floor(action.qty) || 0))
      if (qty === 0) {
        return { ...state, lines: state.lines.filter((l) => l.id !== action.id) }
      }
      const has = state.lines.some((l) => l.id === action.id)
      return {
        ...state,
        lines: has
          ? state.lines.map((l) => (l.id === action.id ? { ...l, qty } : l))
          : [...state.lines, { id: action.id, qty }],
      }
    }
    case "remove":
      return { ...state, lines: state.lines.filter((l) => l.id !== action.id) }
    case "clear":
      return { ...state, lines: [] }
    default:
      return state
  }
}

// Drop anything that no longer maps to a real menu item (e.g. a dish that was
// renamed since the cart was saved) and clamp quantities to sane bounds.
function sanitize(lines: CartLine[]): CartLine[] {
  const merged = new Map<string, number>()
  for (const line of lines) {
    if (!line || typeof line.id !== "string" || !MENU_ITEMS_BY_ID[line.id]) continue
    const qty = Math.max(1, Math.min(MAX_QTY, Math.floor(Number(line.qty)) || 0))
    merged.set(line.id, Math.min(MAX_QTY, (merged.get(line.id) ?? 0) + qty))
  }
  return Array.from(merged, ([id, qty]) => ({ id, qty }))
}

export type CartLineDetail = CartLine & {
  item: MenuItem
  lineTotal: number
}

type CartContextValue = {
  hydrated: boolean
  lines: CartLineDetail[]
  count: number
  subtotal: number
  qtyOf: (id: string) => number
  add: (id: string) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [], hydrated: false })

  // Load any saved cart once, on mount.
  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null
      const parsed = raw ? JSON.parse(raw) : []
      dispatch({ type: "hydrate", lines: Array.isArray(parsed) ? parsed : [] })
    } catch {
      dispatch({ type: "hydrate", lines: [] })
    }
  }, [])

  // Persist after every change, but only once hydrated so we never overwrite a
  // saved cart with the empty initial state during the first render.
  useEffect(() => {
    if (!state.hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines))
    } catch {
      /* storage full or unavailable — cart still works for this session */
    }
  }, [state.lines, state.hydrated])

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLineDetail[] = state.lines
      .map((l) => {
        const item = MENU_ITEMS_BY_ID[l.id]
        return item ? { ...l, item, lineTotal: item.price * l.qty } : null
      })
      .filter((l): l is CartLineDetail => l !== null)

    const qtyMap = new Map(state.lines.map((l) => [l.id, l.qty]))

    return {
      hydrated: state.hydrated,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      qtyOf: (id: string) => qtyMap.get(id) ?? 0,
      add: (id: string) => dispatch({ type: "add", id }),
      remove: (id: string) => dispatch({ type: "remove", id }),
      setQty: (id: string, qty: number) => dispatch({ type: "setQty", id, qty }),
      clear: () => dispatch({ type: "clear" }),
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}
