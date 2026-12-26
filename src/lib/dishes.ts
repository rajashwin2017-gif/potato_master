// The 14 allergens UK food law requires businesses to declare.
export const ALLERGENS = [
  "Celery", "Crustaceans", "Eggs", "Fish", "Gluten", "Lupin", "Milk",
  "Molluscs", "Mustard", "Nuts", "Peanuts", "Sesame", "Soya", "Sulphites",
] as const
export type Allergen = (typeof ALLERGENS)[number]

export type Dish = {
  name: string
  /** *Asterisks* mark the words that must be emphasised on the label. */
  ingredients: string
  allergens: Allergen[]
  /** Days from prep to use-by. */
  life: number
  prepBy: string
}

export const dishes: Dish[] = [
  {
    name: "Chicken Caesar wrap",
    ingredients: "Tortilla (*wheat* flour, water, rapeseed oil, salt), roast chicken, romaine lettuce, Caesar dressing (rapeseed oil, *egg*, Parmesan (*milk*), anchovy (*fish*), *mustard*).",
    allergens: ["Eggs", "Fish", "Gluten", "Milk", "Mustard"],
    life: 1,
    prepBy: "Priya",
  },
  {
    name: "Satay noodles",
    ingredients: "Noodles (*wheat* flour, *egg*), satay sauce (*peanuts*, coconut milk, soy sauce (water, *soya*, *wheat*, salt)), tofu (*soya*), spring onion, *sesame* oil.",
    allergens: ["Eggs", "Gluten", "Peanuts", "Sesame", "Soya"],
    life: 2,
    prepBy: "Marcus",
  },
  {
    name: "Fish pie",
    ingredients: "Potato, haddock (*fish*), prawns (*crustaceans*), *milk*, butter (*milk*), *celery*, *wheat* flour, parsley, salt.",
    allergens: ["Celery", "Crustaceans", "Fish", "Gluten", "Milk"],
    life: 2,
    prepBy: "Sophie",
  },
  {
    name: "Roast potatoes",
    ingredients: "Potatoes, rapeseed oil, rosemary, sea salt.",
    allergens: [],
    life: 2,
    prepBy: "Ryan",
  },
]
