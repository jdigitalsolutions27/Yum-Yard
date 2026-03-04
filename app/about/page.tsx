import { ImageWithFallback } from "@/components/image-with-fallback";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About | Yum Yard Restaurant",
  description: "Learn the story behind Yum Yard, a premium modern comfort food restaurant in Tacloban City.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <Section>
      <PageHeader
        description="Yum Yard was designed around one principle: comfort food should still feel elevated, polished, and worth sharing."
        eyebrow="About Yum Yard"
        previewImages={[
          { src: IMAGES.chef, alt: "Chef's table preview" },
          { src: IMAGES.ambience1, alt: "Dining room warmth" },
          { src: IMAGES.ambience2, alt: "Restaurant atmosphere" }
        ]}
        title="Modern comfort food, sharpened by premium presentation."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-8">
          <div className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-panel">
            <h2 className="text-3xl font-semibold">Our Story</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Yum Yard brings together familiar flavors, premium ingredient sourcing, and a more refined restaurant environment than the usual fast-casual comfort food shop. The goal is simple: make every meal feel generous, consistent, and photo-worthy without losing warmth.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              From burgers and rice bowls to pastas and dessert finishes, the menu is intentionally broad enough for groups yet focused enough to keep quality high.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Premium plating and polished interiors",
              "Fast service designed for lunch and dinner rushes",
              "Menu engineering that supports repeat orders"
            ].map((point) => (
              <div className="rounded-[1.75rem] border border-border bg-white/80 p-5 shadow-panel" key={point}>
                <p className="text-lg font-semibold">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="relative aspect-[4/4.8] overflow-hidden rounded-[2rem] border border-border shadow-panel">
            <ImageWithFallback alt="Yum Yard chef and team" className="object-cover" fill sizes="40vw" src={IMAGES.chef} />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-panel">
            <ImageWithFallback alt="Yum Yard ambience" className="object-cover" fill sizes="40vw" src={IMAGES.ambience1} />
          </div>
        </div>
      </div>
    </Section>
  );
}
