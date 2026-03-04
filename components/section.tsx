import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
};

export function Section({ id, className, innerClassName, children }: SectionProps) {
  return (
    <section className={cn("section-padding", className)} id={id}>
      <div className={cn("container", innerClassName)}>{children}</div>
    </section>
  );
}
