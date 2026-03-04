import { menuItems } from "@/data/menu";

export const bestSellers = menuItems.filter((item) => item.tags.includes("Best Seller")).slice(0, 6);
