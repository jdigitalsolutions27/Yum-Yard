"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { ImageWithFallback } from "@/components/image-with-fallback";
import { Dialog, DialogContent } from "@/components/ui/dialog";

type GalleryGridProps = {
  images: { src: string; alt: string }[];
};

export function GalleryGrid({ images }: GalleryGridProps) {
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <motion.button
            className="group relative aspect-[4/4.6] overflow-hidden rounded-[2rem] border border-border bg-white shadow-panel"
            initial={{ opacity: 0, y: 20 }}
            key={image.src}
            onClick={() => setActiveImage(image)}
            type="button"
            transition={{ duration: 0.4, delay: index * 0.06 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <ImageWithFallback alt={image.alt} className="object-cover transition duration-500 group-hover:scale-105" fill sizes="33vw" src={image.src} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="text-left text-sm font-semibold uppercase tracking-[0.24em] text-white">{image.alt}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <Dialog onOpenChange={(open) => !open && setActiveImage(null)} open={Boolean(activeImage)}>
        <AnimatePresence>
          {activeImage ? (
            <DialogContent className="max-w-5xl border-white/10 bg-black/95 p-3">
              <motion.div animate={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.97 }}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]">
                  <ImageWithFallback alt={activeImage.alt} className="object-cover" fill sizes="90vw" src={activeImage.src} />
                </div>
              </motion.div>
            </DialogContent>
          ) : null}
        </AnimatePresence>
      </Dialog>
    </>
  );
}
