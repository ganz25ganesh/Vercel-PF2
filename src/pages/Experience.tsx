import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import Timeline from "@/components/site/Timeline";
import GlassCard from "@/components/site/GlassCard";
import { testimonials } from "@/data/site";
import { Quote } from "lucide-react";

export default function Experience() {
  return (
    <>
      <Seo title="Experience — Gani" description="Six years across in-house and agency performance marketing roles." path="/experience" />
      <section className="container-narrow pt-16 md:pt-24">
        <SectionHeading
          align="left"
          eyebrow="Experience"
          title={<>A <span className="text-gradient">timeline</span> of work I'm proud of.</>}
          subtitle="Roles, teams, and outcomes — the honest version."
        />
      </section>

      <section className="container-narrow mt-8">
        <Timeline />
      </section>

      <section className="container-narrow mt-24 mb-12">
        <SectionHeading align="left" eyebrow="Recommendations" title="What people I've worked with say." />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <GlassCard key={t.name}>
              <Quote className="h-6 w-6 text-primary/60" />
              <p className="mt-4">"{t.quote}"</p>
              <div className="mt-4 text-sm">
                <div className="font-semibold">{t.name}</div>
                <div className="text-muted-foreground">{t.title}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </>
  );
}
