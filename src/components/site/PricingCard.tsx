import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
  tier: string; price: string; period: string; tagline: string;
  features: string[]; cta: string; featured?: boolean;
}

export default function PricingCard({ tier, price, period, tagline, features, cta, featured }: Props) {
  return (
    <div className={cn(
      "relative rounded-3xl p-8 flex flex-col",
      featured ? "ring-gradient bg-card/70 shadow-glow" : "glass",
    )}>
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          Most popular
        </span>
      )}
      <h3 className="text-lg font-semibold">{tier}</h3>
      <p className="text-sm text-muted-foreground mt-1">{tagline}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-display font-semibold">{price}</span>
        {period && <span className="text-sm text-muted-foreground">{period}</span>}
      </div>
      <ul className="mt-6 space-y-3 text-sm flex-1">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Button asChild variant={featured ? "hero" : "outline-glow"} className="mt-8 w-full">
        <Link to="/contact">{cta}</Link>
      </Button>
    </div>
  );
}
