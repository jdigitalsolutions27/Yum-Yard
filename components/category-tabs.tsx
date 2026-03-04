"use client";

import { cn } from "@/lib/utils";

type CategoryTabsProps = {
  categories: readonly string[];
  activeCategory: string;
  onChange: (category: string) => void;
};

export function CategoryTabs({ categories, activeCategory, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-semibold transition",
            activeCategory === category
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-white/75 text-muted-foreground hover:bg-white"
          )}
          key={category}
          onClick={() => onChange(category)}
          type="button"
        >
          {category}
        </button>
      ))}
    </div>
  );
}
