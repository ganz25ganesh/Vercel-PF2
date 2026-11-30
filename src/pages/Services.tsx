import { Link } from "react-router-dom";
import { ArrowRight, Target, LineChart, MousePointerClick, Workflow, Download, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import PricingCard from "@/components/site/PricingCard";
import { pricing, process, services, faqs, site } from "@/data/site";

const iconMap = { Target, LineChart, MousePointerClick, Workflow } as const;

export default function Services() {
  return (
    <>
      <Seo title="Services & Pricing — Gani" description="Fractional performance marketing. Starter, Growth, Scale, and Enterprise engagements." path="/services" />

      <section className="container-wide pt-16 md:pt-24">
        <SectionHeading
          eyebrow="Services"
          title={<>Fractional growth, <span className="text-gradient">senior seat.</span></>}
          subtitle="Pick a package. Get an operator who's shipped this playbook 20+ times."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <GlassCard key={s.title}>
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* PRICING */}
      <section className="container-wide mt-24">
        <SectionHeading eyebrow="Pricing" title="Simple, transparent engagements." subtitle="Indicative starting prices. Custom scopes available." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricing.map((p) => (<PricingCard key={p.tier} {...p} />))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-wide mt-24">
        <SectionHeading eyebrow="Process" title={<>How <span className="text-gradient">we'll work.</span></>} />
        <div className="grid gap-6 md:grid-cols-5">
          {process.map((p) => (
            <GlassCard key={p.step}>
              <div className="font-mono text-primary text-sm">{p.step}</div>
              <h3 className="mt-2 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* RESOURCES */}
      <section className="container-wide mt-24">
        <SectionHeading eyebrow="Resources" title="Free templates & calculators." />
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard>
            <Download className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-semibold">30-day paid media audit template</h3>
            <p className="mt-2 text-sm text-muted-foreground">The exact framework I use to audit ad accounts before onboarding.</p>
            <Button asChild variant="outline-glow" className="mt-6"><Link to="/contact">Request template</Link></Button>
          </GlassCard>
          <GlassCard>
            <Calculator className="h-6 w-6 text-accent" />
            <h3 className="mt-4 font-semibold">CAC : LTV calculator (Sheets)</h3>
            <p className="mt-2 text-sm text-muted-foreground">Understand your unit economics before scaling spend.</p>
            <Button asChild variant="outline-glow" className="mt-6"><Link to="/contact">Request calculator</Link></Button>
          </GlassCard>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-narrow mt-24">
        <SectionHeading eyebrow="FAQ" title="Common questions." />
        <Accordion type="single" collapsible>
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`i-${i}`} className="glass rounded-2xl mb-3 border-0 px-6">
              <AccordionTrigger className="text-left hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="container-wide mt-24 mb-12">
        <div className="rounded-3xl glass-strong p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-60 pointer-events-none" aria-hidden />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-display font-semibold">Ready to <span className="text-gradient">start?</span></h2>
            <p className="mt-3 text-muted-foreground">20-minute intro call. No pitch — we'll figure out fit together.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild variant="hero" size="lg"><a href={site.calendly} target="_blank" rel="noreferrer">Book intro call <ArrowRight className="h-4 w-4" /></a></Button>
              <Button asChild variant="outline-glow" size="lg"><Link to="/contact">Send a message</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
