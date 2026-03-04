import { OrderCheckout } from "@/components/order-checkout";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Order Online | Yum Yard Restaurant",
  description: "Place a Yum Yard order for delivery or pickup with a live cart, special notes, and fast checkout.",
  path: "/order"
});

export default function OrderPage() {
  return (
    <Section>
      <PageHeader
        description="Checkout is optimized for delivery and pickup with special notes, live totals, and a direct order reference once submitted."
        eyebrow="Online Ordering"
        previewImages={[
          { src: IMAGES.dishSpotlight, alt: "Fresh order preview" },
          { src: IMAGES.instagram2, alt: "Cold drinks preview" },
          { src: IMAGES.gallery6, alt: "Packed meal preview" }
        ]}
        title="Finish your order in a few clean steps."
      />
      <div className="mt-10">
        <OrderCheckout />
      </div>
    </Section>
  );
}
