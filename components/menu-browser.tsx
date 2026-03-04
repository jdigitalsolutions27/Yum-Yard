"use client";

import { useDeferredValue, useState } from "react";

import { categories } from "@/data/categories";
import { menuItems, type MenuItem } from "@/data/menu";
import { CategoryTabs } from "@/components/category-tabs";
import { DishCard } from "@/components/dish-card";
import { DishQuickViewModal } from "@/components/dish-quickview-modal";
import { MenuFilters } from "@/components/menu-filters";
import { ORDER_TAGS } from "@/lib/constants";

const allCategories = ["All", ...categories] as const;
const allFilters = ["All", ...ORDER_TAGS] as const;

export function MenuBrowser({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<string>(featuredOnly ? "Best Sellers" : "All");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const deferredQuery = useDeferredValue(query);

  const dishes = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "All" ? true : item.category === activeCategory;
    const matchesFilter = activeFilter === "All" ? true : item.tags.includes(activeFilter as MenuItem["tags"][number]);
    const matchesQuery = `${item.name} ${item.description}`.toLowerCase().includes(deferredQuery.toLowerCase());

    return matchesCategory && matchesFilter && matchesQuery;
  });

  return (
    <>
      <div className="grid gap-6">
        <CategoryTabs activeCategory={activeCategory} categories={allCategories} onChange={setActiveCategory} />
        <MenuFilters activeFilter={activeFilter} filters={allFilters} onFilterChange={setActiveFilter} onQueryChange={setQuery} query={query} />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {dishes.map((item) => (
            <DishCard item={item} key={item.id} onQuickView={setSelectedDish} />
          ))}
        </div>
        {dishes.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-border bg-white/60 p-10 text-center text-sm text-muted-foreground">
            No dishes matched your current search and filters.
          </div>
        ) : null}
      </div>
      <DishQuickViewModal item={selectedDish} onOpenChange={(open) => !open && setSelectedDish(null)} open={Boolean(selectedDish)} />
    </>
  );
}
