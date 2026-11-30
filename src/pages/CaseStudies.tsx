import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import { caseStudies } from "@/data/site";

export default function CaseStudies() {
  return (
    <>
      <Seo title="Case Studies — Gani" description="Real numbers from real engagements: D2C, SaaS, and e-commerce growth work." path="/case-studies" />
      <section className="container-wide pt-16 md:pt-24">
        <SectionHeading
          eyebrow="Case Studies"
          title={<>Work that <span className="text-gradient">moved numbers.</span></>}
          subtitle="Full breakdowns of challenge, strategy, tracking, optimization, platforms, and learnings."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <Link key={c.slug} to={`/case-studies/${c.slug}`} className="block group">
              <GlassCard className="h-full flex flex-col">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-secondary px-2 py-1 text-muted-foreground">{c.industry}</span>
                  <span className="font-mono text-primary">{c.metric}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{c.summary}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm text-primary">Read case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
