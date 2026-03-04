import { InquiryForm } from "@/components/inquiry-form";
import { LocationSection } from "@/components/location-section";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { IMAGES, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact | Yum Yard Restaurant",
  description: "Contact Yum Yard for inquiries, reservations support, and restaurant details in Tacloban City.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <Section>
        <PageHeader
          description="Reach out for private dining questions, group reservations, catering requests, or delivery concerns."
          eyebrow="Contact"
          previewImages={[
            { src: IMAGES.ambience3, alt: "Service counter preview" },
            { src: IMAGES.gallery5, alt: "Snack platter preview" },
            { src: IMAGES.ambience1, alt: "Guest seating preview" }
          ]}
          title="Talk to the Yum Yard team."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-panel">
            <h2 className="text-3xl font-semibold">Direct Details</h2>
            <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground">
              <p>Address: {SITE.address}</p>
              <p>Phone: {SITE.phone}</p>
              <p>Email: {SITE.email}</p>
              <p>Opening Hours: {SITE.hours}</p>
            </div>
            <div className="mt-8 rounded-[1.5rem] bg-secondary/70 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Reply Window</p>
              <p className="mt-2 text-lg font-semibold">Usually within the day</p>
            </div>
          </div>
          <InquiryForm />
        </div>
      </Section>
      <LocationSection />
    </>
  );
}
