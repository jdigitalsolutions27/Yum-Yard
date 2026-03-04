"use client";

import { useAppState } from "@/components/providers";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { language, setLanguage } = useAppState();

  return (
    <div className="glass-panel inline-flex rounded-full border border-white/60 p-1 shadow-panel">
      {(["EN", "PH"] as const).map((entry) => (
        <button
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold tracking-[0.22em] transition",
            language === entry ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          )}
          key={entry}
          onClick={() => setLanguage(entry)}
          type="button"
        >
          {entry}
        </button>
      ))}
    </div>
  );
}
