export const categories = [
  "Best Sellers",
  "Rice Meals",
  "Burgers",
  "Pasta",
  "Snacks",
  "Drinks",
  "Desserts"
] as const;

export type MenuCategory = (typeof categories)[number];
