// Structured source of truth for the full menu.
//
// The /menu page renders a static, read-only version of these dishes. The
// interactive online-ordering experience (/order) reads this same data so the
// two never drift apart. Each item carries a stable `id` so a saved cart in a
// visitor's browser keeps working even if descriptions or prices are edited.
//
// Prices are stored in whole dollars. Dishes whose price depends on size or
// cut (e.g. "$24-26") set `priceMax`; the cart always estimates using the base
// `price` and the checkout message makes clear the final total is confirmed by
// the restaurant.

export type MenuItem = {
  id: string
  name: string
  description: string
  /** Base price in AUD dollars, used for cart estimates. */
  price: number
  /** Upper bound for variable-priced dishes (size/cut dependent). */
  priceMax?: number
  /** Loose dietary / heat tags used for filtering. */
  tags?: Array<"vegetarian" | "spicy" | "seafood" | "signature">
}

export type MenuCategory = {
  id: string
  name: string
  blurb: string
  items: MenuItem[]
}

/** Human-friendly price string, e.g. "$18" or "$24 - $26". */
export function formatPrice(item: Pick<MenuItem, "price" | "priceMax">): string {
  if (item.priceMax && item.priceMax !== item.price) {
    return `$${item.price} - $${item.priceMax}`
  }
  return `$${item.price}`
}

export const MENU: MenuCategory[] = [
  {
    id: "breakfast",
    name: "Breakfast",
    blurb: "Saturday – Sunday, 10 AM – 4 PM",
    items: [
      { id: "halwa-puri", name: "Halwa Puri", description: "Chickpea curry with puris and halwa", price: 18, tags: ["vegetarian"] },
      { id: "mutton-paya", name: "Mutton Paya", description: "Slow-cooked goat trotters", price: 22 },
      { id: "lamb-shank-nihari", name: "Lamb Shank Nihari", description: "With or without brain", price: 24, priceMax: 26, tags: ["signature"] },
      { id: "beef-nihari", name: "Beef Nihari", description: "With or without brain", price: 22, priceMax: 24, tags: ["signature"] },
      { id: "lahori-saag", name: "Lahori Saag", description: "Mustard-spinach dish", price: 22, tags: ["vegetarian"] },
      { id: "lahori-cholay", name: "Lahori Cholay", description: "Chickpeas street-style", price: 17, tags: ["vegetarian"] },
      { id: "murgh-cholay", name: "Murgh Cholay", description: "Chicken with chickpeas", price: 24 },
      { id: "kuzi-haleem", name: "Kuzi Haleem", description: "Beef and lentils stew", price: 24 },
    ],
  },
  {
    id: "main-curries",
    name: "Main Curries",
    blurb: "Traditional Pakistani & Indian Curries",
    items: [
      { id: "butter-chicken", name: "Butter Chicken", description: "Creamy tomato-based chicken curry", price: 22, tags: ["signature"] },
      { id: "chicken-tikka-masala", name: "Chicken Tikka Masala", description: "Marinated chicken in spiced curry", price: 22 },
      { id: "chicken-vindaloo", name: "Chicken Vindaloo", description: "Spicy Goan-style curry", price: 22, tags: ["spicy"] },
      { id: "palak-paneer", name: "Palak Paneer", description: "Cottage cheese in spinach gravy", price: 22, tags: ["vegetarian"] },
      { id: "daal-makhni", name: "Daal Makhni", description: "Creamy black lentils", price: 22, tags: ["vegetarian"] },
      { id: "chicken-korma", name: "Chicken Korma", description: "Mild yogurt-based curry", price: 22 },
      { id: "chicken-jalfrezi", name: "Chicken Jalfrezi", description: "Stir-fried with vegetables", price: 22 },
      { id: "mango-chicken", name: "Mango Chicken", description: "Sweet and tangy curry", price: 22 },
    ],
  },
  {
    id: "traditional-classics",
    name: "Traditional Classics",
    blurb: "Authentic Pakistani Dishes",
    items: [
      { id: "lamb-karahi", name: "Lamb Karahi", description: "Traditional wok-cooked lamb", price: 24, priceMax: 26, tags: ["signature"] },
      { id: "chicken-karahi", name: "Chicken Karahi", description: "Traditional wok-cooked chicken", price: 24, priceMax: 26, tags: ["signature"] },
      { id: "fish-karahi", name: "Fish Karahi", description: "Traditional wok-cooked fish", price: 24, priceMax: 26, tags: ["seafood"] },
      { id: "goat-karahi", name: "Goat Karahi", description: "Traditional wok-cooked goat", price: 26, priceMax: 28 },
      { id: "chicken-handi", name: "Chicken Handi", description: "Clay pot chicken curry", price: 24 },
      { id: "lamb-handi", name: "Lamb Handi", description: "Clay pot lamb curry", price: 26 },
    ],
  },
  {
    id: "rice-biryani",
    name: "Rice & Biryani",
    blurb: "Aromatic Rice Dishes",
    items: [
      { id: "chicken-biryani", name: "Chicken Biryani", description: "Aromatic basmati rice with tender chicken", price: 18, tags: ["signature"] },
      { id: "lamb-biryani", name: "Lamb Biryani", description: "Aromatic basmati rice with tender lamb", price: 22 },
      { id: "goat-biryani", name: "Goat Biryani", description: "Aromatic basmati rice with tender goat", price: 24 },
      { id: "vegetable-biryani", name: "Vegetable Biryani", description: "Aromatic basmati rice with mixed vegetables", price: 16, tags: ["vegetarian"] },
      { id: "plain-rice", name: "Plain Rice", description: "Steamed basmati rice", price: 6, tags: ["vegetarian"] },
      { id: "pilau-rice", name: "Pilau Rice", description: "Spiced basmati rice", price: 8, tags: ["vegetarian"] },
    ],
  },
  {
    id: "seafood",
    name: "Seafood",
    blurb: "Fresh Ocean Delights",
    items: [
      { id: "fish-curry", name: "Fish Curry", description: "Traditional spiced fish curry", price: 24, tags: ["seafood"] },
      { id: "prawn-masala", name: "Prawn Masala", description: "Spiced prawns in rich gravy", price: 26, tags: ["seafood"] },
      { id: "fish-tikka", name: "Fish Tikka", description: "Grilled marinated fish", price: 22, tags: ["seafood"] },
      { id: "prawn-biryani", name: "Prawn Biryani", description: "Aromatic rice with spiced prawns", price: 24, tags: ["seafood"] },
    ],
  },
  {
    id: "pakistani-chinese",
    name: "Pakistani-Chinese",
    blurb: "Fusion Street Food",
    items: [
      { id: "chicken-manchurian", name: "Chicken Manchurian", description: "Sweet and sour chicken balls", price: 22 },
      { id: "chicken-chow-mein", name: "Chicken Chow Mein", description: "Stir-fried noodles with chicken", price: 20 },
      { id: "chicken-fried-rice", name: "Chicken Fried Rice", description: "Wok-fried rice with chicken and vegetables", price: 18 },
      { id: "sweet-sour-chicken", name: "Sweet & Sour Chicken", description: "Crispy chicken in tangy sauce", price: 22 },
    ],
  },
]

/** Flat lookup of every item by id, for cart rehydration. */
export const MENU_ITEMS_BY_ID: Record<string, MenuItem> = Object.fromEntries(
  MENU.flatMap((c) => c.items).map((i) => [i.id, i]),
)
