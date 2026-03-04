import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  compact?: boolean;
  inverted?: boolean;
};

export function SiteLogo({ className, compact = false, inverted = false }: SiteLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        aria-hidden="true"
        className="h-11 w-11 shrink-0"
        viewBox="0 0 64 64"
      >
        <defs>
          <linearGradient id="logo-gradient" x1="7" y1="5" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#231A15" />
            <stop offset="0.5" stopColor="#6B441F" />
            <stop offset="1" stopColor="#1A1411" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#logo-gradient)" />
        <circle cx="32" cy="32" r="19" fill="rgba(247,241,232,0.08)" />
        <circle cx="32" cy="32" r="16.5" stroke="#D39A33" strokeWidth="2.3" />
        <path
          d="M20.8 22.5C20.8 19.5 23.2 17 26.3 17H34.1C37.1 17 39.6 19.5 39.6 22.5V23.6C39.6 25.3 38.7 26.9 37.4 27.8L33.6 30.5V38.7C33.6 40.5 32.1 42 30.3 42C28.5 42 27 40.5 27 38.7V30.5L23.1 27.8C21.8 26.9 20.9 25.3 20.9 23.6L20.8 22.5Z"
          fill="#F8F4EC"
        />
        <path d="M26.4 17V27.5" stroke="#171310" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M30.3 17V28.1" stroke="#171310" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M34.2 17V27.5" stroke="#171310" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M39.7 19.8V38.7C39.7 40.5 41.2 42 43 42C44.8 42 46.3 40.5 46.3 38.7V30.8C46.3 27.5 44.3 24.5 41.3 23.3L39.7 22.6V19.8Z"
          fill="#D39A33"
        />
        <path d="M17.8 46.6H45.3" stroke="#D39A33" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
      </svg>

      {!compact ? (
        <div>
          <p className={cn("font-display text-2xl font-semibold leading-none", inverted ? "text-white" : "text-foreground")}>
            Yum Yard
          </p>
          <p
            className={cn(
              "mt-1 text-[11px] uppercase tracking-[0.28em]",
              inverted ? "text-white/55" : "text-muted-foreground"
            )}
          >
            Modern Comfort Food
          </p>
        </div>
      ) : null}
    </div>
  );
}
