import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface Props extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, Props>(({ className, hover = true, glow, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "glass rounded-2xl p-6",
      hover && "transition-all duration-300 hover:-translate-y-1 hover:border-foreground/15 hover:bg-card/90",
      glow && "shadow-glow",
      className,
    )}
    {...props}
  />
));
GlassCard.displayName = "GlassCard";
export default GlassCard;
