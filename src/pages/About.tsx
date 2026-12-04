import { Link } from "react-router-dom";
import { ArrowRight, Code2, Compass, Layers, LineChart } from "lucide-react";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import { Button } from "@/components/ui/button";
import { industries, site } from "@/data/site";

const values = [
  {
    icon: LineChart,
    title: "Measurement before credit",
    desc: "Never claim a win until conversion tracking, call attribution, and GA4/GTM events agree on what actually happened.",
  },
  {
    icon: Code2,
    title: "Engineering rigor in ad accounts",
    desc: "Four years at Tech Mahindra taught me root-cause debugging, clean naming conventions, and systematic QA before scaling budget.",
  },
  {
    icon: Layers,
    title: "Architecture + creative velocity",
    desc: "Account structure sets the floor; audience-informed creative briefs, patient stories, and short-form reels raise the ceiling.",
  },
  {
    icon: Compass,
    title: "High-ownership execution",
    desc: "Equally comfortable operating solo in-house (₹10–12L/month) or mentoring a 17-person growth team across 10+ accounts.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title={`About — ${site.name}`}
        description="From 4 years of software & API engineering at Tech Mahindra to leading agency growth teams and owning full-funnel hospital acquisition."
        path="/about"
      />

      <section className="container-narrow pt-16 md:pt-24">
        <SectionHeading
          align="left"
          eyebrow="About"
          title={
            <>
              Hi, I&apos;m {site.name}. An engineer-turned-marketer built for{" "}
              <span className="editorial-accent">measurable</span> growth.
            </>
          }
          subtitle="2+ years owning paid media & MarTech across in-house and agency seats — backed by 4 years of software & API engineering at Tech Mahindra."
        />
      </section>

      <section className="container-narrow mt-6 space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground">
        <p>
          My career started in software engineering and API testing at <strong className="text-foreground font-medium">Tech Mahindra</strong>, where I spent four years debugging production workflows, validating payloads in Postman and SoapUI, and investigating root causes across enterprise systems. That foundation wired me to ask how data actually flows before trusting any dashboard.
        </p>
        <p>
          After making a deliberate transition into performance marketing, I grew into a <strong className="text-foreground font-medium">Digital Marketing Manager</strong> role at <strong className="text-foreground font-medium">Weboin Technologies</strong> — mentoring a 17-member team (4 full-time specialists + 13 interns) and driving paid + organic growth across 10+ client brands spanning healthcare, jewellery/finance, F&amp;B, manufacturing B2B, fashion, and travel.
        </p>
        <p>
          Today, I operate as the sole in-house <strong className="text-foreground font-medium">Performance Marketer at Aakash Fertility Centre &amp; Hospital</strong> in Chennai, owning ₹10L–12L/month across Google Ads and Meta Ads end-to-end — from account restructures and call-tracking repairs to creative direction and leadership reporting.
        </p>
      </section>

      <section className="container-narrow mt-20">
        <SectionHeading align="left" eyebrow="Operating Principles" title="How I work inside a team." />
        <div className="grid gap-6 md:grid-cols-2">
          {values.map((v) => (
            <GlassCard key={v.title} hover={false}>
              <v.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-display font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-20">
        <SectionHeading align="left" eyebrow="Domain Experience" title="Verticals I've scaled." />
        <div className="flex flex-wrap gap-2.5">
          {industries.map((i) => (
            <span key={i} className="rounded-full glass px-4 py-2 text-sm">
              {i}
            </span>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-20 mb-12">
        <GlassCard hover={false} className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-display font-semibold">Looking for a full-time growth operator?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore my audited case studies or download/print my resume.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero">
              <Link to="/case-studies">
                Case Studies <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline-glow">
              <Link to="/resume">Resume</Link>
            </Button>
          </div>
        </GlassCard>
      </section>
    </>
  );
}
