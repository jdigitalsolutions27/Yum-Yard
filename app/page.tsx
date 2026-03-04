import Link from "next/link";

import { BestSellersSection } from "@/components/best-sellers-section";
import { DishOfTheDay } from "@/components/dish-of-the-day";
import { FAQSection } from "@/components/faq-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { Hero } from "@/components/hero";
import { HighlightBadges } from "@/components/highlight-badges";
import { InstagramFeed } from "@/components/instagram-feed";
import { LocationSection } from "@/components/location-section";
import { PromoBanner } from "@/components/promo-banner";
import { Section } from "@/components/section";
import { Testimonials } from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Yum Yard | Modern Comfort Food Restaurant",
  description:
    "Yum Yard Restaurant in Tacloban City offers premium comfort food, signature best sellers, reservations, and a polished dine-in or takeout experience.",
  path: "/"
});

export default function HomePage() {
  const galleryPreview = [
    { src: IMAGES.gallery1, alt: "Open kitchen detail" },
    { src: IMAGES.gallery2, alt: "Premium dining corner" },
    { src: IMAGES.gallery3, alt: "Plated comfort food" }
  ];

  return (
    <>
      <Hero />
      <Section className="pt-0">
        <HighlightBadges />
      </Section>
      <DishOfTheDay />
      <BestSellersSection />
      <PromoBanner />
      <Section className="pb-4">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">Atmosphere</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">A dining experience that feels warm, modern, and polished.</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/gallery">View Full Gallery</Link>
          </Button>
        </div>
        <GalleryGrid images={galleryPreview} />
      </Section>
      <Testimonials />
      <InstagramFeed />
      <FAQSection />
      <LocationSection />
    </>
  );
}
