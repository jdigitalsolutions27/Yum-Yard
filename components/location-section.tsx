"use client";

import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { useAppState } from "@/components/providers";
import { branches } from "@/data/branches";
import { MapBlock } from "@/components/map-block";
import { Section } from "@/components/section";
import { SITE } from "@/lib/constants";

export function LocationSection() {
  const { selectedBranchId } = useAppState();
  const branch = branches.find((entry) => entry.id === selectedBranchId) ?? branches[0];

  return (
    <Section>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">Location</p>
          <h2 className="mt-3 text-4xl font-semibold">Visit Yum Yard</h2>
          <div className="mt-8 space-y-5 text-sm leading-7 text-muted-foreground">
            <div className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>{branch.address}</span>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>{branch.phone}</span>
            </div>
            <div className="flex gap-3">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>{SITE.email}</span>
            </div>
            <div className="flex gap-3">
              <Clock3 className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>{branch.hours}</span>
            </div>
          </div>
        </div>
        <MapBlock branch={branch} />
      </div>
    </Section>
  );
}
