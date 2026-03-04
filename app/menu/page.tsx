import { MenuBrowser } from "@/components/menu-browser";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Menu | Yum Yard Restaurant",
  description: "Explore Yum Yard's full menu of best sellers, rice meals, burgers, pasta, snacks, drinks, and desserts.",
  path: "/menu"
});

export default function MenuPage() {
  return (
    <Section>
      <PageHeader
        description="Browse the full Yum Yard menu with smart category tabs, fast search, and filter chips for best sellers, new dishes, spicy plates, budget picks, and vegetarian options."
        eyebrow="Smart Menu"
        previewImages={[
          { src: IMAGES.dish1, alt: "Smoked beef bowl preview" },
          { src: IMAGES.dish3, alt: "Signature burger preview" },
          { src: IMAGES.dish5, alt: "Creamy pasta preview" }
        ]}
        title="Designed to look premium and order fast."
      />
      <div className="mt-10">
        <MenuBrowser />
      </div>
    </Section>
  );
}
