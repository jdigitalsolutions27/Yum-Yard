import { ReservationForm } from "@/components/reservation-form";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Reservations | Yum Yard Restaurant",
  description: "Reserve a table at Yum Yard for casual dinners, celebrations, and group dining in Tacloban City.",
  path: "/reservations"
});

export default function ReservationsPage() {
  return (
    <Section>
      <PageHeader
        description="Book your table for dinner, weekend catch-ups, or small celebrations. Reservations help the team prepare a smoother dining experience."
        eyebrow="Reservations"
        previewImages={[
          { src: IMAGES.ambience1, alt: "Dining room preview" },
          { src: IMAGES.ambience2, alt: "Warm table setup" },
          { src: IMAGES.gallery2, alt: "Evening dining corner" }
        ]}
        title="Secure your table before the rush."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-panel">
          <h2 className="text-3xl font-semibold">Why reserve at Yum Yard</h2>
          <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground">
            <p>Priority table preparation for lunch meetings, date nights, and family dinners.</p>
            <p>Better pacing during peak dinner hours and weekends.</p>
            <p>Optional notes for celebrations, seating preferences, and accessibility requests.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Peak Nights", value: "Fri-Sun" },
              { label: "Group Friendly", value: "Up to 20" },
              { label: "Dining Hours", value: "10 AM-10 PM" }
            ].map((item) => (
              <div className="rounded-[1.5rem] bg-secondary/70 p-4" key={item.label}>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
                <p className="mt-2 text-lg font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        <ReservationForm />
      </div>
    </Section>
  );
}
