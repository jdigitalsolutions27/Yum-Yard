import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Order Confirmed | Yum Yard Restaurant",
  description: "Your Yum Yard order has been received.",
  path: "/order/success"
});

export default function OrderSuccessPage({
  searchParams
}: {
  searchParams: { ref?: string; type?: string };
}) {
  const ref = searchParams.ref ?? "YY-2026-0001";
  const type = searchParams.type ?? "delivery";
  const whatsappLink = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    `Hello Yum Yard! I just placed an order. My reference is ${ref}.`
  )}`;

  return (
    <Section>
      <div className="mx-auto max-w-2xl rounded-[2.5rem] border border-[#1b1612]/10 bg-[#1b1612] p-8 text-white shadow-glow">
        <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">Order Confirmed</p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Your order is in.</h1>
        <p className="mt-5 text-base leading-8 text-white/72">
          Thank you for ordering from Yum Yard. Your {type} request is now queued for kitchen confirmation.
        </p>
        <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-white/55">Order Reference</p>
          <p className="mt-2 text-3xl font-semibold text-primary">{ref}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild>
            <a href={whatsappLink} rel="noreferrer" target="_blank">
              Send Order to WhatsApp
            </a>
          </Button>
          <Button asChild className="border-white/20 bg-transparent text-white hover:bg-white/10" variant="outline">
            <Link href="/menu">Back to Menu</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
