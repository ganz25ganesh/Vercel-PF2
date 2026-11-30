import { brands } from "@/data/site";

export default function Marquee() {
  const row = [...brands, ...brands];
  return (
    <div className="relative overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      <div className="marquee flex gap-12 whitespace-nowrap w-max">
        {row.map((b, i) => (
          <div key={`${b}-${i}`} className="text-xl md:text-2xl font-display font-medium text-muted-foreground/70 hover:text-foreground transition-colors">
            {b}
          </div>
        ))}
      </div>
    </div>
  );
}
