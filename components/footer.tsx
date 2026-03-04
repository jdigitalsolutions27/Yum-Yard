"use client";

import Link from "next/link";

import { useAppState, useT } from "@/components/providers";
import { SiteLogo } from "@/components/site-logo";
import { branches } from "@/data/branches";
import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  const { selectedBranchId } = useAppState();
  const branch = branches.find((entry) => entry.id === selectedBranchId) ?? branches[0];
  const t = useT();

  return (
    <footer className="border-t border-black/5 bg-[#171310] text-white">
      <div className="container grid gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <SiteLogo inverted />
          <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
            {t(
              "Premium comfort food, polished service, and a warm city dining experience built for dine-in, takeout, and delivery.",
              "Premium comfort food, maayos na service, at warm dining experience para sa dine-in, takeout, at delivery."
            )}
          </p>
          <div className="mt-6 flex gap-3 text-sm text-white/70">
            <a href={SOCIAL_LINKS.instagram} rel="noreferrer" target="_blank">Instagram</a>
            <a href={SOCIAL_LINKS.facebook} rel="noreferrer" target="_blank">Facebook</a>
            <a href={SOCIAL_LINKS.whatsapp} rel="noreferrer" target="_blank">WhatsApp</a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white/50">Explore</p>
          <div className="mt-5 grid gap-3">
            {NAV_LINKS.map((link) => (
              <Link className="text-sm text-white/80 transition hover:text-white" href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white/50">Visit {branch.name}</p>
          <div className="mt-5 space-y-3 text-sm text-white/70">
            <p>{branch.address}</p>
            <p>{branch.phone}</p>
            <p>{SITE.email}</p>
            <p>{branch.hours}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
