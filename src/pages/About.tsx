import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import { industries } from "@/data/site";
import { Compass, HeartHandshake, LineChart, Sparkles } from "lucide-react";

const values = [
  { icon: LineChart, title: "Data over drama", desc: "Opinions are cheap. Weekly experiment results are the only currency." },
  { icon: HeartHandshake, title: "Founder-first", desc: "I care about your P&L as much as your dashboards." },
  { icon: Compass, title: "Compound, not sprint", desc: "Growth is a long game of stacking small structural wins." },
  { icon: Sparkles, title: "Craft matters", desc: "A crisp ad, a clean landing page, a clear report — details compound." },
];

export default function About() {
  return (
    <>
      <Seo title="About — Gani" description="Performance marketer & MarTech operator with 6+ years scaling D2C, SaaS, and services brands." path="/about" />
      <section className="container-narrow pt-16 md:pt-24">
        <SectionHeading
          align="left"
          eyebrow="About"
          title={<>Hi, I'm Gani. I run <span className="text-gradient">profitable growth</span> for ambitious brands.</>}
          subtitle="Six years, ₹10Cr+ ad spend, 20+ brands. Half media buyer, half MarTech engineer — full-time obsessed with the question 'is this actually working?'"
        />
      </section>

      <section className="container-narrow mt-8 space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
        <p>I started as an analyst — spreadsheets, GA, and a lot of naive reporting. I got obsessed with why numbers moved, not just what they were. That obsession is what pulled me into media buying, then into tracking, then into the full growth stack.</p>
        <p>Today I split my time between senior in-house work and a handful of fractional engagements. My sweet spot is founder-led brands doing ₹5L–₹1Cr/month in ad spend where growth has stalled and the answer isn't "more budget."</p>
        <p>I care about three things: honest measurement, creative velocity, and a funnel that converts. Everything else is a distraction.</p>
      </section>

      <section className="container-narrow mt-20">
        <SectionHeading align="left" eyebrow="Philosophy" title="How I operate." />
        <div className="grid gap-6 md:grid-cols-2">
          {values.map((v) => (
            <GlassCard key={v.title}>
              <v.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-20 mb-12">
        <SectionHeading align="left" eyebrow="Industries" title="Where I've worked." />
        <div className="flex flex-wrap gap-2">
          {industries.map((i) => (
            <span key={i} className="rounded-full glass px-4 py-2 text-sm">{i}</span>
          ))}
        </div>
      </section>
    </>
  );
}
