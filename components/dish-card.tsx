"use client";

import { Flame, Sparkles } from "lucide-react";

import type { MenuItem } from "@/data/menu";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { useAppState } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/currency";

type DishCardProps = {
  item: MenuItem;
  onQuickView?: (item: MenuItem) => void;
};

export function DishCard({ item, onQuickView }: DishCardProps) {
  const { addToCart } = useAppState();

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-border bg-white/80 shadow-panel transition duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImageWithFallback alt={item.name} className="object-cover transition duration-500 group-hover:scale-105" fill sizes="(max-width: 1024px) 100vw, 33vw" src={item.image} />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {item.tags.slice(0, 2).map((tag) => (
            <Badge className="bg-white/90" key={tag} variant="soft">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold">{item.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
          </div>
          <p className="shrink-0 font-semibold text-primary">{formatCurrency(item.price)}</p>
        </div>

        <div className="mt-4 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Flame className="h-3.5 w-3.5 text-primary" />
            Spicy {item.spicyLevel}/3
          </span>
        </div>

        <div className="mt-6 flex gap-3">
          <Button className="flex-1" onClick={() => addToCart(item)}>
            Add to Cart
          </Button>
          <Button className="flex-1" onClick={() => onQuickView?.(item)} variant="outline">
            Quick View
          </Button>
        </div>
      </div>
    </article>
  );
}
