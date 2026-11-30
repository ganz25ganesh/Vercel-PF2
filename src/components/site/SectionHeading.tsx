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
    <div className={cn(
      "space-y-4 mb-12 md:mb-16",
      align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl",
      className,
    )}>
      {eyebrow && (
        <div className={cn("inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground", align === "center" ? "mx-auto" : "")}>
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-glow-pulse" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base md:text-lg text-muted-foreground text-balance">{subtitle}</p>
      )}
    </div>
  );
}
