import { Instagram } from "lucide-react";

import { ImageWithFallback } from "@/components/image-with-fallback";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { IMAGES, SOCIAL_LINKS } from "@/lib/constants";

const images = [IMAGES.instagram1, IMAGES.instagram2, IMAGES.instagram3, IMAGES.instagram4];

export function InstagramFeed() {
  return (
    <Section>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">Instagram Feed</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Food content that keeps Yum Yard top of mind.</h2>
        </div>
        <Button asChild variant="outline">
          <a href={SOCIAL_LINKS.instagram} rel="noreferrer" target="_blank">
            <Instagram className="h-4 w-4" />
            Follow Yum Yard on Instagram
          </a>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((image, index) => (
          <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-panel" key={image}>
            <ImageWithFallback alt={`Yum Yard Instagram ${index + 1}`} className="object-cover" fill sizes="25vw" src={image} />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-black/40 px-4 py-3 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-md">
              @yumyardph
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
