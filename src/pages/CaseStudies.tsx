import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import { Button } from "@/components/ui/button";
import { caseStudies, site } from "@/data/site";

export default function CaseStudies() {
  return (
    <>
      <Seo
        title={`Case Studies — ${site.name}`}
        description="Audited Meta Ads, Google Ads, and multi-account growth case studies with before/after ledgers, monthly charts, and tracking architecture."
        path="/case-studies"
      />
      <section className="container-wide pt-16 md:pt-24 pb-8">
        <SectionHeading
          align="left"
          eyebrow="Audited Case Studies"
          title={
            <>
              Work that <span className="editorial-accent">actually</span> moved numbers.
            </>
          }
          subtitle="Full breakdowns of account architecture, conversion tracking fixes, monthly performance charts, and execution."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {caseStudies.map((c) => {
            const isDeepDive = Boolean(
              (c as { extended?: unknown; extendedGoogle?: unknown }).extended ||
                (c as { extendedGoogle?: unknown }).extendedGoogle,
            );
            return (
              <Link key={c.slug} to={`/case-studies/${c.slug}`} className="block group">
                <GlassCard className="h-full flex flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-secondary px-3 py-1 text-muted-foreground font-medium">
                        {c.industry}
                      </span>
                      <span className="font-mono text-sm font-semibold text-accent">{c.metric}</span>
                    </div>

                    {isDeepDive && (
                      <div className="mt-3">
                        <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                          Interactive Charts + Ledger
                        </span>
                      </div>
                    )}

                    <h2 className="mt-4 text-xl font-display font-semibold leading-snug group-hover:text-primary transition-colors">
                      {c.title}
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.summary}</p>
                  </div>

                  <div>
                    <div className="mt-6 pt-5 border-t border-border/60 grid grid-cols-2 gap-3">
                      {c.kpis.slice(0, 2).map((k) => (
                        <div key={k.label}>
                          <div className="font-mono text-sm font-semibold text-foreground">{k.value}</div>
                          <div className="text-[11px] text-muted-foreground">{k.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                      Read full breakdown{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>

        <div className="mt-14 glass rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Visual Proof</p>
            <h2 className="mt-1.5 text-2xl font-display font-semibold">
              Want to inspect the ad posters, reels &amp; brand creatives?
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Browse 24 static creatives, 8 motion reels, and 12+ healthcare &amp; agency brand engagements.
            </p>
          </div>
          <Button asChild variant="outline-glow" size="lg">
            <Link to="/portfolio">
              Open Creative Portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
