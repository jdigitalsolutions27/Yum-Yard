import { IMAGES } from "@/lib/constants";

export const offers = [
  {
    id: "family-combo",
    title: "Family Combo Feast",
    description: "Choose 2 rice meals, 1 pasta, 1 snack platter, and a pitcher of iced tea.",
    priceLabel: "Starts at PHP 1,499",
    badge: "Most Popular",
    image: IMAGES.gallery2
  },
  {
    id: "lunch-special",
    title: "Weekday Lunch Specials",
    description: "Fast lunch sets with a main dish, soup, and iced tea from 11 AM to 2 PM.",
    priceLabel: "From PHP 299",
    badge: "Monday-Friday",
    image: IMAGES.gallery3
  },
  {
    id: "weekend-deal",
    title: "Weekend Barkada Deal",
    description: "Shareable platters and dessert add-ons designed for weekend catch-ups.",
    priceLabel: "Save up to 18%",
    badge: "Fri-Sun",
    image: IMAGES.ambience2
  }
];
