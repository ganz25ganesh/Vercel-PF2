import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  FileText,
  GraduationCap,
  Layers,
  PlayCircle,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import StatCounter from "@/components/site/StatCounter";
import Marquee from "@/components/site/Marquee";
import Timeline from "@/components/site/Timeline";
import {
  adPosters,
  adReels,
  agencyBrands,
  caseStudies,
  certifications,
  education,
  recruiterFaqs,
  recruiterSnapshot,
  site,
  skills,
} from "@/data/site";

export default function Index() {
  return (
    <>
      <Seo
        title={`${site.name} — ${site.role}`}
        description="Performance Marketing Specialist managing ₹10L–12L+/month across Google Ads & Meta Ads, backed by 4 years of engineering experience at Tech Mahindra."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          alternateName: site.shortName,
          jobTitle: site.role,
          url: "/",
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" aria-hidden />
        <div className="container-wide relative pt-16 pb-20 md:pt-24 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-4xl text-center space-y-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
              {site.name} · {site.availability}
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-semibold tracking-tight text-balance leading-[1.06]">
              Full-funnel paid media &amp; tracking that{" "}
              <span className="editorial-accent">actually</span> scales.
            </h1>

            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed text-balance">
              Performance Marketing Specialist owning ₹10L–12L+/month across Google Ads &amp; Meta Ads — backed by 4 years of software &amp; API engineering at Tech Mahindra and prior leadership of a 17-member agency growth team.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <Button id="hero-case-studies-cta" asChild variant="hero" size="xl">
                <Link to="/case-studies">
                  <TrendingUp className="h-4 w-4" /> Explore Case Studies
                </Link>
              </Button>
              <Button id="hero-portfolio-cta" asChild variant="outline-glow" size="xl">
                <Link to="/portfolio">
                  <Layers className="h-4 w-4" /> Creative Portfolio
                </Link>
              </Button>
              <Button id="hero-resume-cta" asChild variant="ghost" size="xl">
                <Link to="/resume">
                  <FileText className="h-4 w-4" /> Printable Resume
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AUDITED IMPACT STATS */}
      <StatCounter />

      {/* RECRUITER QUICK-SCAN */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Recruiter 60-Second Brief"
          title={
            <>
              Role fit &amp; <span className="editorial-accent">verified</span> outcomes.
            </>
          }
          subtitle="Built specifically for hiring managers and talent teams — real multi-account restructures, verified lead quality, and engineering-grade tracking."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard className="p-8 md:p-10 flex flex-col justify-between">
            <div>
              <Briefcase className="h-6 w-6 text-primary mb-4" />
              <h3 className="text-2xl font-display font-semibold">Role Fit &amp; Engineering Edge</h3>
              <p className="mt-2 text-sm md:text-base text-muted-foreground">
                Hands-on media buyer + technical tracking specialist comfortable owning the full funnel solo or leading a pod.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                {recruiterSnapshot.roleFit.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-primary shrink-0 mt-0.5">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero">
                <Link to="/resume">
                  Open Resume / PDF <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline-glow">
                <Link to="/experience">Full Experience</Link>
              </Button>
            </div>
          </GlassCard>

          <GlassCard className="p-8 md:p-10 flex flex-col justify-between">
            <div>
              <TrendingUp className="h-6 w-6 text-accent mb-4" />
              <h3 className="text-2xl font-display font-semibold">Audited Campaign Turnarounds</h3>
              <p className="mt-2 text-sm md:text-base text-muted-foreground">
                Multi-account restructures where cost efficiency and lead volume improved in the same window.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                {recruiterSnapshot.verifiedOutcomes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-accent shrink-0 mt-0.5">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero">
                <Link to="/case-studies/meta-ads-fertility-full-funnel">
                  Meta Ads Rebuild <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline-glow">
                <Link to="/case-studies/google-ads-healthcare-restructure">Google Ads Rebuild</Link>
              </Button>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* VERTICALS MARQUEE */}
      <section className="container-wide mt-24 md:mt-28">
        <p className="text-center font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground mb-6">
          Verticals owned across in-house healthcare &amp; 10+ agency client accounts
        </p>
        <Marquee />
      </section>

      {/* FLAGSHIP CASE STUDIES */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Case Studies"
          title={
            <>
              Numbers that <span className="editorial-accent">actually</span> moved.
            </>
          }
          subtitle="Deep-dive breakdowns with before/after ledgers, interactive monthly SVG charts, and tracking architecture."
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
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">{c.industry}</span>
                      <span className="font-mono text-accent font-semibold">{c.metric}</span>
                    </div>
                    {isDeepDive && (
                      <div className="mt-3">
                        <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                          Deep-Dive + Charts
                        </span>
                      </div>
                    )}
                    <h3 className="mt-3 text-lg font-display font-semibold leading-snug group-hover:text-primary transition-colors">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{c.summary}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-sm text-primary font-medium">
                    <span>Read case study</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CREATIVE & BRAND PORTFOLIO SPOTLIGHT (/portfolio) */}
      <section className="container-wide mt-24 md:mt-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            align="left"
            className="mb-0"
            eyebrow="Creative & Brand Portfolio"
            title={
              <>
                Ad posters, reels &amp; <span className="editorial-accent">real</span> campaigns.
              </>
            }
            subtitle="Media buying works best when paired with sharp creative direction. Inspect the static posters, short-form reels, and brand accounts behind the numbers."
          />
          <Button asChild variant="outline-glow" size="lg" className="shrink-0">
            <Link to="/portfolio">
              View All ({adPosters.length} Posters &amp; {adReels.length} Reels) <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {adPosters.slice(0, 4).map((poster, i) => (
            <Link
              key={poster.src}
              to="/portfolio#posters"
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/70 bg-card"
            >
              <img
                src={poster.src}
                alt={`Campaign ad creative preview ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {adReels.slice(0, 2).map((reel) => (
            <Link key={reel.thumb} to="/portfolio#reels" className="group block">
              <GlassCard className="p-0 overflow-hidden h-full flex items-center gap-4 pr-4">
                <div className="relative h-24 w-36 shrink-0 overflow-hidden">
                  <img
                    src={reel.thumb}
                    alt={reel.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-background/25">
                    <PlayCircle className="h-8 w-8 text-white drop-shadow" strokeWidth={1.6} />
                  </div>
                </div>
                <div className="py-3 min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    {reel.brand} · {reel.duration}
                  </p>
                  <p className="mt-0.5 text-sm font-medium truncate group-hover:text-primary transition-colors">
                    {reel.title}
                  </p>
                </div>
              </GlassCard>
            </Link>
          ))}

          <Link to="/portfolio#agency-era" className="group block">
            <GlassCard className="h-full flex items-center justify-between gap-4 p-5">
              <div className="flex -space-x-3 overflow-hidden">
                {agencyBrands.slice(0, 4).map((b) => (
                  <img
                    key={b.industry}
                    src={b.logo}
                    alt={b.industry}
                    loading="lazy"
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-card bg-white"
                  />
                ))}
              </div>
              <div className="text-right">
                <p className="font-display font-semibold text-base group-hover:text-primary transition-colors">
                  12+ Brands Scaled
                </p>
                <p className="text-xs text-muted-foreground">In-house + agency era →</p>
              </div>
            </GlassCard>
          </Link>
        </div>
      </section>

      {/* CAREER PROGRESSION */}
      <section className="container-narrow mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Career Progression"
          title={
            <>
              From software engineering to <span className="editorial-accent">full-funnel</span> growth.
            </>
          }
          subtitle="4 years of API & production engineering at Tech Mahindra followed by agency team leadership and high-ownership in-house performance marketing."
        />
        <Timeline />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {education.map((edu) => (
            <GlassCard key={edu.degree} hover={false} className="flex items-start gap-3.5 p-5">
              <GraduationCap className="h-5 w-5 text-primary mt-1 shrink-0" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-primary">{edu.period}</p>
                <h3 className="mt-1 font-display font-semibold">{edu.degree}</h3>
                <p className="text-sm text-muted-foreground">{edu.school}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* TECHNICAL & GROWTH TOOLKIT */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              The growth &amp; <span className="editorial-accent">MarTech</span> toolkit.
            </>
          }
        />
        <Tabs defaultValue="Paid Media" className="w-full">
          <TabsList className="mx-auto flex flex-wrap justify-center gap-2 bg-transparent h-auto">
            {Object.keys(skills).map((k) => (
              <TabsTrigger
                key={k}
                value={k}
                className="rounded-full border border-border/70 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground data-[state=active]:border-transparent px-4 py-2 text-sm"
              >
                {k}
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(skills).map(([k, arr]) => (
            <TabsContent key={k} value={k} className="mt-8">
              <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
                {arr.map((s) => (
                  <span key={s} className="rounded-full glass px-4 py-2 text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-12 flex flex-wrap justify-center gap-2.5">
          {certifications.map((c) => (
            <span
              key={c}
              className="rounded-full border border-border/70 bg-secondary/50 px-4 py-1.5 text-xs font-mono text-muted-foreground"
            >
              ✓ {c}
            </span>
          ))}
        </div>
      </section>

      {/* RECRUITER FAQ */}
      <section className="container-narrow mt-24 md:mt-32">
        <SectionHeading eyebrow="Recruiter FAQ" title="Role fit &amp; screening questions." />
        <Accordion type="single" collapsible className="w-full">
          {recruiterFaqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="glass rounded-2xl mb-3 border px-6">
              <AccordionTrigger className="text-left hover:no-underline font-medium">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* HIRING CTA */}
      <section className="container-wide mt-24 md:mt-32">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-hero opacity-70 pointer-events-none" aria-hidden />
          <div className="relative max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Hiring for your growth team?</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold tracking-tight text-balance">
              Let&apos;s discuss how I can own <span className="editorial-accent">measurable</span> pipeline for your team.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Save or print my resume as a clean PDF, or reach out directly to schedule an introductory conversation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/resume">
                  View Printable Resume <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline-glow" size="xl">
                <Link to="/contact">Schedule Interview</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
