import { ImageWithFallback } from "@/components/image-with-fallback";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
  previewImages?: { src: string; alt: string }[];
};

export function PageHeader({ eyebrow, title, description, align = "left", className, previewImages }: PageHeaderProps) {
  if (previewImages?.length) {
    const [primary, secondary, tertiary] = previewImages;

    return (
      <div className={cn("grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]", className)}>
        <div className="max-w-3xl">
          {eyebrow ? <Badge className="mb-4 w-fit">{eyebrow}</Badge> : null}
          <h1 className="text-balance text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-balance text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
          {primary ? (
            <div className="relative min-h-[280px] overflow-hidden rounded-[2rem] border border-border bg-white shadow-panel sm:min-h-[340px]">
              <ImageWithFallback alt={primary.alt} className="object-cover" fill priority sizes="(max-width: 1024px) 100vw, 40vw" src={primary.src} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white">{primary.alt}</p>
              </div>
            </div>
          ) : null}

          <div className="grid gap-4">
            {[secondary, tertiary].filter(Boolean).map((image) => (
              <div className="relative min-h-[160px] overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-panel" key={image!.src}>
                <ImageWithFallback alt={image!.alt} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 24vw" src={image!.src} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">{image!.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" && "text-center", className)}>
      {eyebrow ? <Badge className="mb-4 w-fit">{eyebrow}</Badge> : null}
      <h1 className="text-balance text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
      <p className="mt-5 text-balance text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
    </div>
  );
}
