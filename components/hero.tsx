"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { ImageWithFallback } from "@/components/image-with-fallback";
import { useT } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/constants";

export function Hero() {
  const t = useT();

  return (
    <section className="relative overflow-hidden">
      <div className="container grid min-h-[calc(100vh-88px)] items-center gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:py-16">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Yum Yard Restaurant in Tacloban City</p>
          <h1 className="mt-5 text-balance text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl">
            {t("Big Flavor. Pure Comfort.", "Malaking Lasa. Purong Comfort.")}
          </h1>
          <p className="mt-6 max-w-xl text-balance text-base leading-8 text-muted-foreground sm:text-lg">
            {t(
              "Yum Yard serves delicious comfort meals made fresh with quality ingredients.",
              "Naghahain ang Yum Yard ng masasarap na comfort meals na bagong luto gamit ang de-kalidad na sangkap."
            )}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/order">
                Order Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/menu">View Menu</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-[#1b1612] p-3 shadow-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(197,148,52,0.22),_transparent_30%)]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <ImageWithFallback
                alt="Premium comfort food at Yum Yard"
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                src={IMAGES.hero}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.75rem] border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.24em] text-primary">Chef's Note</p>
                <p className="mt-2 max-w-sm text-lg font-semibold text-white">
                  Elevated comfort plates, premium presentation, and a menu built to convert first-time guests into regulars.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
