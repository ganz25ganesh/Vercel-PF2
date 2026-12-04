import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({ eyebrow, title, subtitle, align = "center", className }: Props) {
  return (
    <div
      className={cn(
        "space-y-3 mb-12 md:mb-14",
        align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl",
        className,
      )}
    >
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary font-medium">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight text-balance">{title}</h2>
      {subtitle && <p className="text-base md:text-lg text-muted-foreground text-balance leading-relaxed">{subtitle}</p>}
    </div>
  );
}
