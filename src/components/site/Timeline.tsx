import { motion } from "framer-motion";
import { timeline } from "@/data/site";

export default function Timeline() {
  return (
    <div className="relative pl-6 md:pl-8">
      <div className="absolute left-2 md:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent" aria-hidden />
      <ol className="space-y-10">
        {timeline.map((item, i) => (
          <motion.li
            key={item.period}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative"
          >
            <span className="absolute -left-6 md:-left-8 top-2 flex h-4 w-4 items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary/40 animate-glow-pulse" aria-hidden />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-xs uppercase tracking-wider text-primary">{item.period}</p>
                <p className="text-sm text-muted-foreground">{item.org}</p>
              </div>
              <h3 className="mt-1 text-xl font-semibold">{item.role}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-primary mt-1">▸</span><span>{p}</span></li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
