import Link from "next/link";

import { ImageWithFallback } from "@/components/image-with-fallback";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { offers } from "@/data/offers";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Offers | Yum Yard Restaurant",
  description: "Discover Yum Yard promos including family combos, lunch specials, and weekend deals.",
  path: "/offers"
});

export default function OffersPage() {
  return (
    <Section>
      <PageHeader
        description="Offers are structured to increase ticket size while keeping the menu attractive for families, office lunch groups, and weekend barkadas."
        eyebrow="Offers"
        previewImages={[
          { src: IMAGES.gallery2, alt: "Family combo dining preview" },
          { src: IMAGES.gallery3, alt: "Lunch special preview" },
          { src: IMAGES.ambience2, alt: "Weekend barkada setup" }
        ]}
        title="Promotions that feel premium, not discounted."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {offers.map((offer) => (
          <article className="overflow-hidden rounded-[2rem] border border-border bg-white/80 shadow-panel" key={offer.id}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <ImageWithFallback alt={offer.title} className="object-cover" fill sizes="33vw" src={offer.image} />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">{offer.badge}</p>
              <h2 className="mt-3 text-3xl font-semibold">{offer.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{offer.description}</p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="font-semibold text-foreground">{offer.priceLabel}</p>
                <Button asChild variant="outline">
                  <Link href="/order">Order Offer</Link>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
