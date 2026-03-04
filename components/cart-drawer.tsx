"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";

import { useAppState } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/currency";

export function CartDrawer() {
  const { cart, cartCount, cartOpen, cartTotal, removeFromCart, setCartOpen, updateNotes, updateQuantity } = useAppState();

  return (
    <Sheet onOpenChange={setCartOpen} open={cartOpen}>
      <SheetContent className="overflow-hidden">
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
          <SheetDescription>{cartCount} items ready for checkout.</SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
            {cart.length === 0 ? (
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-sm text-white/70">
                Your cart is empty. Add a few signature dishes from the menu to start your order.
              </div>
            ) : null}

            {cart.map(({ item, quantity, notes }) => (
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4" key={item.id}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="mt-1 text-sm text-white/60">{formatCurrency(item.price)}</p>
                  </div>
                  <button className="rounded-full border border-white/10 p-2 text-white/60 transition hover:text-white" onClick={() => removeFromCart(item.id)} type="button">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-full border border-white/10">
                    <button className="px-3 py-2 text-white/70" onClick={() => updateQuantity(item.id, quantity - 1)} type="button">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2.5rem] text-center text-sm">{quantity}</span>
                    <button className="px-3 py-2 text-white/70" onClick={() => updateQuantity(item.id, quantity + 1)} type="button">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="font-semibold text-primary">{formatCurrency(item.price * quantity)}</p>
                </div>

                <Textarea
                  className="mt-4 min-h-[84px] border-white/10 bg-white/5 text-white placeholder:text-white/35"
                  onChange={(event) => updateNotes(item.id, event.target.value)}
                  placeholder="Special notes for this item"
                  value={notes}
                />
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 px-6 py-5">
            <div className="mb-4 flex items-center justify-between text-sm text-white/70">
              <span>Total</span>
              <span className="text-lg font-semibold text-white">{formatCurrency(cartTotal)}</span>
            </div>
            <Button asChild className="w-full" disabled={cart.length === 0}>
              <Link href="/order" onClick={() => setCartOpen(false)}>
                Proceed to Checkout
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
