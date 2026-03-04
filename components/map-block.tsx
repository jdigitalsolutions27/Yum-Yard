import { MapPinned } from "lucide-react";

import type { Branch } from "@/data/branches";
import { Button } from "@/components/ui/button";

export function MapBlock({ branch }: { branch: Branch }) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-panel">
      <div className="flex min-h-[320px] flex-col justify-between bg-[radial-gradient(circle_at_top_right,_rgba(194,149,59,0.22),_transparent_30%),linear-gradient(135deg,_#16120f,_#4a3926)] p-8 text-white">
        <div>
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <MapPinned className="h-6 w-6" />
          </div>
          <h3 className="text-3xl font-semibold">Yum Yard Restaurant in Tacloban City</h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/70">
            Prime downtown location for dine-in, takeout, and fast pickup. Parking and ride-hailing access available nearby.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={branch.mapUrl} rel="noreferrer" target="_blank">
              Get Directions
            </a>
          </Button>
          <Button asChild className="border-white/20 bg-transparent text-white hover:bg-white/10" variant="outline">
            <a href={`tel:${branch.phone}`}>Call Now</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
