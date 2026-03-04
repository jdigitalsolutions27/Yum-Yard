"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Minus, Plus } from "lucide-react";

import type { MenuItem } from "@/data/menu";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { useAppState } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatCurrency } from "@/lib/currency";

type DishQuickViewModalProps = {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DishQuickViewModal({ item, open, onOpenChange }: DishQuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useAppState();

  if (!item) {
    return null;
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <AnimatePresence>
        {open ? (
          <DialogContent className="overflow-hidden p-0">
            <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 16 }} transition={{ duration: 0.25 }}>
              <div className="grid gap-0 lg:grid-cols-[1fr_0.95fr]">
                <div className="relative min-h-[320px] overflow-hidden">
                  <ImageWithFallback alt={item.name} className="object-cover" fill sizes="50vw" src={item.image} />
                </div>
                <div className="p-6 lg:p-8">
                  <DialogHeader>
                    <DialogTitle>{item.name}</DialogTitle>
                    <DialogDescription>{item.description}</DialogDescription>
                  </DialogHeader>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-sm text-white/75">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2">
                        <Flame className="h-4 w-4 text-primary" />
                        Spicy level
                      </span>
                      <span>{item.spicyLevel}/3</span>
                    </div>
                    <p className="mt-3 leading-7">
                      Made fresh to order with premium ingredients and balanced seasoning for dine-in quality even during delivery.
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-2xl font-semibold text-primary">{formatCurrency(item.price)}</p>
                    <div className="inline-flex items-center rounded-full border border-white/10">
                      <button className="px-4 py-3 text-white/80" onClick={() => setQuantity((value) => Math.max(1, value - 1))} type="button">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-[2.5rem] text-center text-sm">{quantity}</span>
                      <button className="px-4 py-3 text-white/80" onClick={() => setQuantity((value) => value + 1)} type="button">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <Button
                    className="mt-6 w-full"
                    onClick={() => {
                      addToCart(item, quantity);
                      setQuantity(1);
                      onOpenChange(false);
                    }}
                  >
                    Add {quantity} to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          </DialogContent>
        ) : null}
      </AnimatePresence>
    </Dialog>
  );
}
