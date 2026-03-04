"use client";

import { Search, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type MenuFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  filters: readonly string[];
  activeFilter: string;
  onFilterChange: (value: string) => void;
};

export function MenuFilters({ query, onQueryChange, filters, activeFilter, onFilterChange }: MenuFiltersProps) {
  return (
    <div className="space-y-5 rounded-[2rem] border border-border bg-white/80 p-5 shadow-panel">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-11" onChange={(event) => onQueryChange(event.target.value)} placeholder="Search dishes, flavors, or ingredients" value={query} />
      </div>
      <div>
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filter chips
        </p>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                activeFilter === filter
                  ? "border-[#1b1612] bg-[#1b1612] text-white"
                  : "border-border bg-secondary/70 text-muted-foreground hover:bg-white"
              )}
              key={filter}
              onClick={() => onFilterChange(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
