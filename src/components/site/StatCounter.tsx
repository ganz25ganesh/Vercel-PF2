import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/site";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setSeen(true));
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return { ref, seen };
}

export default function StatCounter() {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-wide">
      <div className="glass rounded-3xl p-6 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`text-center md:text-left ${seen ? "animate-fade-in" : "opacity-0"}`} style={{ animationDelay: `${i * 80}ms` }}>
            <div className="text-3xl md:text-4xl font-display font-semibold text-gradient">{s.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
