import { Sparkles } from "lucide-react";

import { offers } from "@/data/offers";
import { Section } from "@/components/section";

export function PromoBanner() {
  return (
    <Section className="pt-8">
      <div className="overflow-hidden rounded-[2.5rem] border border-black/5 bg-[#171310] px-6 py-8 text-white shadow-glow md:px-10 md:py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              This Week at Yum Yard
            </div>
            <h2 className="text-4xl font-semibold sm:text-5xl">Special offers built for quick lunches and shared tables.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {offers.map((offer) => (
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5" key={offer.id}>
                <p className="text-xs uppercase tracking-[0.26em] text-primary">{offer.badge}</p>
                <p className="mt-3 text-lg font-semibold">{offer.title}</p>
                <p className="mt-2 text-sm text-white/70">{offer.priceLabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
