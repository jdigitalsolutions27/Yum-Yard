import { reviews } from "@/data/reviews";
import { ReviewStars } from "@/components/review-stars";
import { Section } from "@/components/section";

export function Testimonials() {
  return (
    <Section className="pt-8">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">Guest Reviews</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">4.8 ★ average from happy customers</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">
          Refined comfort food only works when the experience feels complete. Guests return for the plating, the pace, and the consistency.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <article className="rounded-[2rem] border border-border bg-white/75 p-6 shadow-panel" key={review.id}>
            <ReviewStars rating={review.rating} />
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{review.text}</p>
            <div className="mt-6">
              <p className="font-semibold">{review.name}</p>
              <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{review.role}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
