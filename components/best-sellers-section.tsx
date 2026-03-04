"use client";

import { useState } from "react";

import { bestSellers } from "@/data/bestSellers";
import type { MenuItem } from "@/data/menu";
import { DishCard } from "@/components/dish-card";
import { DishQuickViewModal } from "@/components/dish-quickview-modal";
import { Section } from "@/components/section";

export function BestSellersSection() {
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  return (
    <Section>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">Best Sellers</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Signature comfort food that drives repeat orders.</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">
          These dishes consistently perform because they travel well, plate beautifully, and deliver broad crowd appeal.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {bestSellers.map((item) => (
          <DishCard item={item} key={item.id} onQuickView={setSelectedDish} />
        ))}
      </div>
      <DishQuickViewModal item={selectedDish} onOpenChange={(open) => !open && setSelectedDish(null)} open={Boolean(selectedDish)} />
    </Section>
  );
}
