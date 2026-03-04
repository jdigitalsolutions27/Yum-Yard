import { IMAGES } from "@/lib/constants";
import type { MenuCategory } from "@/data/categories";

export type MenuTag = "Best Seller" | "New" | "Spicy" | "Budget" | "Vegetarian";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  spicyLevel: 0 | 1 | 2 | 3;
  tags: MenuTag[];
};

export const menuItems: MenuItem[] = [
  {
    id: "yard-smoked-beef-bowl",
    name: "Yard Smoked Beef Bowl",
    description: "Tender smoked beef, garlic rice, pickled onions, and roast jus.",
    price: 395,
    category: "Best Sellers",
    image: IMAGES.dish1,
    spicyLevel: 1,
    tags: ["Best Seller"]
  },
  {
    id: "crispy-honey-chicken",
    name: "Crispy Honey Chicken",
    description: "Golden chicken thigh glazed in amber honey soy with house slaw.",
    price: 325,
    category: "Best Sellers",
    image: "/food/honey-chicken.svg",
    spicyLevel: 0,
    tags: ["Best Seller", "Budget"]
  },
  {
    id: "truffle-yard-burger",
    name: "Truffle Yard Burger",
    description: "Double smashed beef, truffle aioli, cheddar, and caramelized onions.",
    price: 445,
    category: "Best Sellers",
    image: IMAGES.dish3,
    spicyLevel: 0,
    tags: ["Best Seller", "New"]
  },
  {
    id: "spicy-bbq-ribs",
    name: "Spicy BBQ Ribs Plate",
    description: "Sticky slow-cooked ribs, charred corn, and buttered rice.",
    price: 520,
    category: "Best Sellers",
    image: "/food/bbq-ribs.svg",
    spicyLevel: 2,
    tags: ["Best Seller", "Spicy"]
  },
  {
    id: "creamy-tuscan-pasta",
    name: "Creamy Tuscan Pasta",
    description: "Linguine in roasted garlic cream with spinach, mushrooms, and parmesan.",
    price: 375,
    category: "Best Sellers",
    image: IMAGES.dish5,
    spicyLevel: 0,
    tags: ["Best Seller", "Vegetarian"]
  },
  {
    id: "garden-fresh-bowl",
    name: "Garden Fresh Bowl",
    description: "Quinoa rice, roasted squash, avocado, and citrus herb dressing.",
    price: 310,
    category: "Best Sellers",
    image: IMAGES.dish6,
    spicyLevel: 0,
    tags: ["Best Seller", "Vegetarian"]
  },
  {
    id: "pepper-steak-rice",
    name: "Pepper Steak Rice",
    description: "Black pepper beef strips, sauteed vegetables, and steamed jasmine rice.",
    price: 345,
    category: "Rice Meals",
    image: IMAGES.dish1,
    spicyLevel: 1,
    tags: ["New"]
  },
  {
    id: "crispy-liempo-rice",
    name: "Crispy Liempo Rice",
    description: "Crispy pork belly, achara, sunny-side egg, and garlic rice.",
    price: 335,
    category: "Rice Meals",
    image: "/food/liempo-rice.svg",
    spicyLevel: 0,
    tags: ["Budget"]
  },
  {
    id: "sweet-chili-fish-rice",
    name: "Sweet Chili Fish Rice",
    description: "Crisp white fish, sweet chili glaze, and lime herb rice.",
    price: 355,
    category: "Rice Meals",
    image: IMAGES.gallery4,
    spicyLevel: 1,
    tags: []
  },
  {
    id: "firecracker-chicken-rice",
    name: "Firecracker Chicken Rice",
    description: "Crunchy chicken bites tossed in spicy firecracker sauce.",
    price: 320,
    category: "Rice Meals",
    image: IMAGES.gallery5,
    spicyLevel: 3,
    tags: ["Spicy", "Budget"]
  },
  {
    id: "classic-yard-burger",
    name: "Classic Yard Burger",
    description: "Single patty, aged cheese, lettuce, tomato, and special sauce.",
    price: 280,
    category: "Burgers",
    image: IMAGES.dish3,
    spicyLevel: 0,
    tags: ["Budget"]
  },
  {
    id: "jalapeno-smash-burger",
    name: "Jalapeno Smash Burger",
    description: "Beef smash patty, jalapenos, pepper jack, and chili mayo.",
    price: 360,
    category: "Burgers",
    image: "/food/jalapeno-burger.svg",
    spicyLevel: 2,
    tags: ["Spicy"]
  },
  {
    id: "crispy-chicken-burger",
    name: "Crispy Chicken Burger",
    description: "Buttermilk chicken breast, slaw, and honey mustard brioche.",
    price: 315,
    category: "Burgers",
    image: IMAGES.ambience3,
    spicyLevel: 0,
    tags: ["New"]
  },
  {
    id: "mushroom-melt-burger",
    name: "Mushroom Melt Burger",
    description: "Beef patty layered with creamy mushroom sauce and Swiss cheese.",
    price: 355,
    category: "Burgers",
    image: IMAGES.gallery2,
    spicyLevel: 0,
    tags: []
  },
  {
    id: "charred-prawn-pasta",
    name: "Charred Prawn Pasta",
    description: "Olive oil spaghetti with prawns, lemon zest, and garlic breadcrumbs.",
    price: 425,
    category: "Pasta",
    image: IMAGES.gallery3,
    spicyLevel: 1,
    tags: ["New"]
  },
  {
    id: "baked-mac-truffle",
    name: "Baked Truffle Mac",
    description: "Creamy macaroni baked with cheddar crust and truffle drizzle.",
    price: 365,
    category: "Pasta",
    image: IMAGES.gallery6,
    spicyLevel: 0,
    tags: ["Vegetarian"]
  },
  {
    id: "spicy-chorizo-penne",
    name: "Spicy Chorizo Penne",
    description: "Roasted tomato sauce, smoky chorizo, and basil oil.",
    price: 350,
    category: "Pasta",
    image: IMAGES.dish5,
    spicyLevel: 2,
    tags: ["Spicy"]
  },
  {
    id: "pesto-garden-linguine",
    name: "Pesto Garden Linguine",
    description: "Basil pesto, cherry tomatoes, roasted zucchini, and parmesan dust.",
    price: 330,
    category: "Pasta",
    image: IMAGES.dish6,
    spicyLevel: 0,
    tags: ["Vegetarian", "Budget"]
  },
  {
    id: "loaded-yard-fries",
    name: "Loaded Yard Fries",
    description: "Crisp fries, beef bits, cheese sauce, pickled chilies, and spring onions.",
    price: 250,
    category: "Snacks",
    image: IMAGES.gallery1,
    spicyLevel: 1,
    tags: ["Budget"]
  },
  {
    id: "mozzarella-sticks",
    name: "Mozzarella Sticks",
    description: "Five golden sticks served with roasted tomato dip.",
    price: 240,
    category: "Snacks",
    image: IMAGES.gallery2,
    spicyLevel: 0,
    tags: ["Vegetarian", "Budget"]
  },
  {
    id: "buffalo-bites",
    name: "Buffalo Chicken Bites",
    description: "Crunchy chicken bites with ranch dip and celery salad.",
    price: 265,
    category: "Snacks",
    image: IMAGES.gallery5,
    spicyLevel: 2,
    tags: ["Spicy"]
  },
  {
    id: "yard-house-iced-tea",
    name: "Yard House Iced Tea",
    description: "Black tea, citrus peel, and burnt sugar syrup over ice.",
    price: 95,
    category: "Drinks",
    image: IMAGES.instagram1,
    spicyLevel: 0,
    tags: ["Budget"]
  },
  {
    id: "mango-calamansi-soda",
    name: "Mango Calamansi Soda",
    description: "Sparkling tropical refresher with fresh calamansi squeeze.",
    price: 120,
    category: "Drinks",
    image: IMAGES.instagram2,
    spicyLevel: 0,
    tags: ["New", "Budget"]
  },
  {
    id: "salted-caramel-latte",
    name: "Salted Caramel Latte",
    description: "Velvety espresso with caramel cream and sea salt finish.",
    price: 165,
    category: "Drinks",
    image: IMAGES.instagram4,
    spicyLevel: 0,
    tags: []
  },
  {
    id: "burnt-cheesecake",
    name: "Burnt Vanilla Cheesecake",
    description: "Creamy Basque-style cheesecake with warm vanilla bean cream.",
    price: 210,
    category: "Desserts",
    image: IMAGES.gallery4,
    spicyLevel: 0,
    tags: ["Best Seller"]
  },
  {
    id: "dark-choco-torte",
    name: "Dark Chocolate Torte",
    description: "Rich dark chocolate slice finished with espresso cocoa dust.",
    price: 220,
    category: "Desserts",
    image: IMAGES.gallery6,
    spicyLevel: 0,
    tags: []
  },
  {
    id: "mango-graham-jar",
    name: "Mango Graham Jar",
    description: "Fresh mango cream layered with graham crumble and milk glaze.",
    price: 185,
    category: "Desserts",
    image: IMAGES.instagram3,
    spicyLevel: 0,
    tags: ["Budget"]
  }
];
