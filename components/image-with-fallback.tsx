"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type ImageWithFallbackProps = {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ImageWithFallback({
  src,
  alt,
  fill,
  width,
  height,
  className,
  sizes,
  priority
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const fallbackClassName = cn(
    "flex h-full min-h-[220px] w-full items-center justify-center rounded-[inherit] bg-[radial-gradient(circle_at_top,_rgba(197,148,52,0.35),_transparent_35%),linear-gradient(135deg,_#201814,_#59442d)] text-sm font-medium uppercase tracking-[0.32em] text-white/80",
    fill && "absolute inset-0 min-h-0",
    className
  );

  const shimmerClassName = cn(
    "rounded-[inherit] bg-[linear-gradient(110deg,_rgba(255,255,255,0.08)_8%,_rgba(255,255,255,0.28)_18%,_rgba(255,255,255,0.08)_33%)] bg-[length:200%_100%] animate-[shimmer_2.2s_linear_infinite]",
    fill ? "absolute inset-0" : "h-full w-full"
  );

  if (failed) {
    return <div className={fallbackClassName}>Yum Yard</div>;
  }

  return (
    fill ? (
      <>
        {!loaded ? <div className={shimmerClassName} /> : null}
        <Image
          alt={alt}
          className={cn("transition-opacity duration-700", loaded ? "opacity-100" : "opacity-0", className)}
          fill
          onError={() => setFailed(true)}
          onLoad={() => setLoaded(true)}
          priority={priority}
          sizes={sizes}
          src={src}
        />
      </>
    ) : (
      <div className="relative overflow-hidden rounded-[inherit]">
        {!loaded ? <div className={shimmerClassName} /> : null}
        <Image
          alt={alt}
          className={cn("transition-opacity duration-700", loaded ? "opacity-100" : "opacity-0", className)}
          height={height ?? 800}
          onError={() => setFailed(true)}
          onLoad={() => setLoaded(true)}
          priority={priority}
          sizes={sizes}
          src={src}
          width={width ?? 1200}
        />
      </div>
    )
  );
}
