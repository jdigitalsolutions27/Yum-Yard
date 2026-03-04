"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction
} from "react";

import { branches } from "@/data/branches";
import type { MenuItem } from "@/data/menu";

export type CartItem = {
  item: MenuItem;
  quantity: number;
  notes: string;
};

type Language = "EN" | "PH";

type AppState = {
  cart: CartItem[];
  cartOpen: boolean;
  language: Language;
  selectedBranchId: string;
  setCartOpen: Dispatch<SetStateAction<boolean>>;
  setLanguage: Dispatch<SetStateAction<Language>>;
  setSelectedBranchId: Dispatch<SetStateAction<string>>;
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateNotes: (id: string, notes: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
};

const AppStateContext = createContext<AppState | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("EN");
  const [selectedBranchId, setSelectedBranchId] = useState(branches[0]?.id ?? "");

  const addToCart = (item: MenuItem, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((entry) => entry.item.id === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + quantity } : entry
        );
      }

      return [...current, { item, quantity, notes: "" }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((current) => current.filter((entry) => entry.item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart((current) =>
      current
        .map((entry) => (entry.item.id === id ? { ...entry, quantity } : entry))
        .filter((entry) => entry.quantity > 0)
    );
  };

  const updateNotes = (id: string, notes: string) => {
    setCart((current) => current.map((entry) => (entry.item.id === id ? { ...entry, notes } : entry)));
  };

  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((total, entry) => total + entry.quantity, 0);
  const cartTotal = cart.reduce((total, entry) => total + entry.quantity * entry.item.price, 0);

  const value: AppState = {
    cart,
    cartOpen,
    language,
    selectedBranchId,
    setCartOpen,
    setLanguage,
    setSelectedBranchId,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateNotes,
    clearCart,
    cartCount,
    cartTotal
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within Providers.");
  }

  return context;
}

export function useT() {
  const { language } = useAppState();

  return (en: string, ph: string) => (language === "PH" ? ph : en);
}
