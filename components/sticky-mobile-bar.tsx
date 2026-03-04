"use client";

import Link from "next/link";
import { MapPin, Phone, ShoppingBag } from "lucide-react";

import { useAppState } from "@/components/providers";
import { SITE, SOCIAL_LINKS } from "@/lib/constants";

export function StickyMobileBar() {
  const { cartCount, setCartOpen } = useAppState();

  return (
    <div className="fixed inset-x-3 bottom-3 z-30 rounded-[1.75rem] border border-white/70 bg-white/90 p-2 shadow-panel backdrop-blur md:hidden">
      <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em]">
        <a className="rounded-2xl bg-secondary px-2 py-3" href={`tel:${SITE.phone}`}>
          <Phone className="mx-auto mb-1 h-4 w-4" />
          Call
        </a>
        <Link className="rounded-2xl bg-secondary px-2 py-3" href="/order">
          <ShoppingBag className="mx-auto mb-1 h-4 w-4" />
          Order
        </Link>
        <a className="rounded-2xl bg-secondary px-2 py-3" href={SOCIAL_LINKS.directions} rel="noreferrer" target="_blank">
          <MapPin className="mx-auto mb-1 h-4 w-4" />
          Go
        </a>
        <button className="rounded-2xl bg-primary px-2 py-3 text-primary-foreground" onClick={() => setCartOpen(true)} type="button">
          <span className="mx-auto mb-1 flex h-4 items-center justify-center text-[13px]">{cartCount}</span>
          Cart
        </button>
      </div>
    </div>
  );
}
