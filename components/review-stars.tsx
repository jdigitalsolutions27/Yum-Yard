import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function ReviewStars({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          className={cn("h-4 w-4", index < rating ? "fill-primary text-primary" : "text-primary/25")}
          key={index}
        />
      ))}
    </div>
  );
}
