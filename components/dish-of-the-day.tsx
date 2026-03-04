"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { ImageWithFallback } from "@/components/image-with-fallback";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/currency";
import { IMAGES } from "@/lib/constants";

const spotlightDish = {
  name: "Charred Honey Chicken Supreme",
  description:
    "Fire-charred chicken glazed in smoked honey, set over fragrant garlic rice with pickled mango slaw and roasted sesame jus.",
  price: 395
};

export function DishOfTheDay() {
  return (
    <Section>
      <motion.div
        className="grid gap-8 overflow-hidden rounded-[2.5rem] border border-black/5 bg-[#1b1612] p-4 text-white shadow-glow lg:grid-cols-[1.08fr_0.92fr] lg:p-5"
        initial={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="relative min-h-[340px] overflow-hidden rounded-[2rem]">
          <ImageWithFallback
            alt={spotlightDish.name}
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            src={IMAGES.dishSpotlight}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-black/10" />
        </div>
        <div className="flex flex-col justify-center px-2 py-4 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Dish of the Day</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">{spotlightDish.name}</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/72">{spotlightDish.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="text-2xl font-semibold text-primary">{formatCurrency(spotlightDish.price)}</p>
            <Button asChild>
              <Link href="/order">Order Now</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
