import { GalleryGrid } from "@/components/gallery-grid";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery | Yum Yard Restaurant",
  description: "Explore Yum Yard's gallery of plated dishes, restaurant interiors, and premium dining moments.",
  path: "/gallery"
});

export default function GalleryPage() {
  const images = [
    { src: IMAGES.gallery1, alt: "Signature burger station" },
    { src: IMAGES.gallery2, alt: "Dining room glow" },
    { src: IMAGES.gallery3, alt: "Chef plated pasta" },
    { src: IMAGES.gallery4, alt: "Dessert finish" },
    { src: IMAGES.gallery5, alt: "Snack platter detail" },
    { src: IMAGES.gallery6, alt: "Warm evening service" }
  ];

  return (
    <Section>
      <PageHeader
        description="A closer look at the food, atmosphere, and premium details that define the Yum Yard experience."
        eyebrow="Gallery"
        previewImages={[
          { src: IMAGES.gallery1, alt: "Kitchen and burger scene" },
          { src: IMAGES.gallery2, alt: "Interior ambience" },
          { src: IMAGES.gallery3, alt: "Plated comfort dish" }
        ]}
        title="Visual proof of a restaurant brand built with intent."
      />
      <div className="mt-10">
        <GalleryGrid images={images} />
      </div>
    </Section>
  );
}
