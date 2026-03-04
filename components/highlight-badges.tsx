import { FlameKindling, Leaf, Rocket, UtensilsCrossed } from "lucide-react";

const items = [
  { icon: Leaf, title: "Fresh Ingredients", text: "Prepared daily with quality produce and premium proteins." },
  { icon: Rocket, title: "Fast Service", text: "Built for smooth dine-in flow, pickup, and delivery speed." },
  { icon: FlameKindling, title: "Best Sellers", text: "Signature comfort plates guests reorder constantly." },
  { icon: UtensilsCrossed, title: "Dine-in & Takeout", text: "Refined plating on-site and secure packaging to go." }
];

export function HighlightBadges() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div className="glass-panel rounded-[1.75rem] border border-white/70 p-5 shadow-panel" key={item.title}>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/12 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <p className="font-semibold">{item.title}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}
