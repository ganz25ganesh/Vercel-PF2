import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Users,
  Target,
  LineChart,
  MousePointerClick,
  Workflow,
  Sparkles,
  Quote,
  Star,
  FileText,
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
import { usePortfolioMode } from "@/components/site/ModeProvider";
import {
  caseStudies,
  faqs,
  recruiterFaqs,
  recruiterSnapshot,
  posts,
  services,
  skills,
  testimonials,
  certifications,
  site,
} from "@/data/site";

const iconMap = { Target, LineChart, MousePointerClick, Workflow } as const;

export default function Index() {
  const { isRecruiter, setMode } = usePortfolioMode();
  const activeFaqs = isRecruiter ? recruiterFaqs : faqs;

  return (
    <>
      <Seo
        title={`${site.name} — ${site.role}`}
        description="Scaling businesses through data-driven performance marketing. ₹10Cr+ managed, 20+ brands, 100+ campaigns."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.role,
          url: "/",
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" aria-hidden />
        <div className="container-wide relative pt-16 pb-24 md:pt-28 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 backdrop-blur px-4 py-1.5 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-success animate-glow-pulse" />
                <span className="relative rounded-full h-2 w-2 bg-success" />
              </span>
              <span className="text-muted-foreground">
                {isRecruiter ? site.recruiterAvailability : site.availability}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-semibold tracking-tight text-balance">
              <span className="text-gradient">Scaling Businesses</span>
              <br />
              Through Data-Driven
              <br />
              Performance Marketing
            </h1>
            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted-foreground text-balance">
              {isRecruiter
                ? site.recruiterSummary
                : `I'm ${site.name} — a performance marketer & MarTech operator who's managed ₹10Cr+ in ad spend across 20+ brands. I turn ambiguous funnels into predictable pipelines.`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              {isRecruiter ? (
                <>
                  <Button asChild variant="hero" size="xl">
                    <Link to="/resume">
                      <FileText className="h-4 w-4" /> View Resume &amp; CV
                    </Link>
                  </Button>
                  <Button asChild variant="outline-glow" size="xl">
                    <Link to="/case-studies">
                      <TrendingUp className="h-4 w-4" /> Explore Case Studies
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="hero" size="xl">
                    <Link to="/resume">
                      <Briefcase className="h-4 w-4" /> Hire Me — Full-time
                    </Link>
                  </Button>
                  <Button asChild variant="outline-glow" size="xl">
                    <Link to="/services">
                      <Users className="h-4 w-4" /> Work With Me — Freelance
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </motion.div>

          {/* Floating gradient orbs */}
          <div className="absolute -z-10 top-20 -left-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-float" aria-hidden />
          <div className="absolute -z-10 bottom-10 -right-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} aria-hidden />
        </div>
      </section>

      {/* STATS */}
      <StatCounter />

      {/* AUDIENCE / RECRUITER SNAPSHOT */}
      {isRecruiter ? (
        <section className="container-wide mt-24 md:mt-32">
          <SectionHeading
            eyebrow="Recruiter Quick-Scan"
            title={
              <>
                Role fit &amp; <span className="text-gradient">verified impact.</span>
              </>
            }
            subtitle="Everything a hiring manager or recruiter needs in 60 seconds — backed by audited account restructures and full-stack tracking."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard className="p-8 md:p-10">
              <Briefcase className="h-7 w-7 text-primary mb-4" />
              <h3 className="text-2xl font-semibold">Role Fit &amp; Ownership</h3>
              <p className="mt-2 text-muted-foreground">
                Hands-on media buyer + MarTech builder ready for senior IC or player-coach leadership.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                {recruiterSnapshot.roleFit.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-primary">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero">
                  <Link to="/resume">
                    Full Resume <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="ghost">
                  <Link to="/experience">Experience</Link>
                </Button>
                <Button asChild variant="ghost">
                  <Link to="/about">About</Link>
                </Button>
              </div>
            </GlassCard>

            <GlassCard className="p-8 md:p-10">
              <TrendingUp className="h-7 w-7 text-accent mb-4" />
              <h3 className="text-2xl font-semibold">Audited Campaign Outcomes</h3>
              <p className="mt-2 text-muted-foreground">
                Real multi-account turnarounds where efficiency improved while volume scaled.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                {recruiterSnapshot.verifiedOutcomes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-accent">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero">
                  <Link to="/case-studies/meta-ads-fertility-full-funnel">
                    Meta Ads Case Study <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline-glow">
                  <Link to="/case-studies/google-ads-healthcare-restructure">Google Ads Case Study</Link>
                </Button>
              </div>
            </GlassCard>
          </div>
        </section>
      ) : (
        <section className="container-wide mt-24 md:mt-32">
          <SectionHeading
            eyebrow="Pick your path"
            title={
              <>
                Two audiences. <span className="text-gradient">One operator.</span>
              </>
            }
            subtitle="Whether you're hiring for a senior role or looking for a fractional partner — here's the shortest path to what you need."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard className="p-8 md:p-10 group">
              <Briefcase className="h-7 w-7 text-primary mb-4" />
              <h3 className="text-2xl font-semibold">I'm a Recruiter</h3>
              <p className="mt-2 text-muted-foreground">Looking for a senior performance marketing hire? Start here.</p>
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2"><span className="text-primary">▸</span> 6+ years, ₹10Cr+ ad spend managed</li>
                <li className="flex gap-2"><span className="text-primary">▸</span> Team lead + IC experience</li>
                <li className="flex gap-2"><span className="text-primary">▸</span> Server-side tracking, GA4, HubSpot, Klaviyo</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero"><Link to="/resume">View Resume <ArrowRight className="h-4 w-4" /></Link></Button>
                <Button variant="outline-glow" onClick={() => setMode("recruiter")}>Switch to Recruiter View</Button>
                <Button asChild variant="ghost"><Link to="/experience">Timeline</Link></Button>
              </div>
            </GlassCard>

            <GlassCard className="p-8 md:p-10 group">
              <Users className="h-7 w-7 text-accent mb-4" />
              <h3 className="text-2xl font-semibold">I'm a Business</h3>
              <p className="mt-2 text-muted-foreground">Need a fractional or freelance operator to scale profitably? Start here.</p>
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2"><span className="text-accent">▸</span> Audit → 30/60/90 day plan → weekly ops</li>
                <li className="flex gap-2"><span className="text-accent">▸</span> Retainer or project-based</li>
                <li className="flex gap-2"><span className="text-accent">▸</span> Transparent reporting, no fluff</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero"><Link to="/services">See Services <ArrowRight className="h-4 w-4" /></Link></Button>
                <Button asChild variant="ghost"><Link to="/case-studies">Case Studies</Link></Button>
                <Button asChild variant="ghost"><Link to="/contact">Book a call</Link></Button>
              </div>
            </GlassCard>
          </div>
        </section>
      )}

      {/* BRANDS */}
      <section className="container-wide mt-24 md:mt-32">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8">
          Experience across brands scaling from ₹1L to ₹1Cr / month in ad spend
        </p>
        <Marquee />
      </section>

      {/* CASE STUDIES */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Case studies"
          title={
            <>
              Numbers that <span className="text-gradient">actually moved.</span>
            </>
          }
          subtitle="Full breakdowns of account architecture, tracking fixes, monthly performance charts, and execution."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((c) => {
            const isDeepDive = Boolean((c as { extended?: unknown; extendedGoogle?: unknown }).extended || (c as { extendedGoogle?: unknown }).extendedGoogle);
            return (
              <Link key={c.slug} to={`/case-studies/${c.slug}`} className="block group">
                <GlassCard className="h-full flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">{c.industry}</span>
                    <span className="font-mono text-primary font-medium">{c.metric}</span>
                  </div>
                  {isDeepDive && (
                    <div className="mt-3">
                      <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                        Deep-Dive + Charts
                      </span>
                    </div>
                  )}
                  <h3 className="mt-3 text-lg font-semibold group-hover:text-gradient transition-all">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground flex-1">{c.summary}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm text-primary">
                    Read case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE (in Recruiter mode) OR SERVICES (in Full mode) */}
      {isRecruiter ? (
        <section className="container-narrow mt-24 md:mt-32">
          <SectionHeading
            eyebrow="Career Progression"
            title={
              <>
                6+ years of <span className="text-gradient">compounding ownership.</span>
              </>
            }
            subtitle="From hands-on analyst to owning multi-crore budgets, MarTech infrastructure, and growth teams."
          />
          <Timeline />
          <div className="mt-10 text-center">
            <Button asChild variant="outline-glow">
              <Link to="/resume">
                Open printable resume <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      ) : (
        <section className="container-wide mt-24 md:mt-32">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                The full <span className="text-gradient">growth stack.</span>
              </>
            }
            subtitle="From first pixel to attribution model — one operator, no handoffs."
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
          <div className="mt-10 text-center">
            <Button asChild variant="outline-glow">
              <Link to="/services">
                Explore packages &amp; pricing <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading eyebrow="Recommendations" title="What leaders &amp; founders say." />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <GlassCard key={t.name}>
              <Quote className="h-6 w-6 text-primary/60" />
              <p className="mt-4 text-base leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-primary" aria-hidden />
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.title}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              The <span className="text-gradient">toolkit.</span>
            </>
          }
        />
        <Tabs defaultValue="Ads" className="w-full">
          <TabsList className="mx-auto flex flex-wrap justify-center gap-2 bg-transparent h-auto">
            {Object.keys(skills).map((k) => (
              <TabsTrigger
                key={k}
                value={k}
                className="rounded-full border border-border/60 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground px-4 py-2"
              >
                {k}
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(skills).map(([k, arr]) => (
            <TabsContent key={k} value={k} className="mt-8">
              <div className="flex flex-wrap justify-center gap-2">
                {arr.map((s) => (
                  <span key={s} className="rounded-full glass px-4 py-2 text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* CERTIFICATIONS */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading eyebrow="Certifications" title="Continuously certified." />
        <div className="flex flex-wrap justify-center gap-3">
          {certifications.map((c) => (
            <span key={c} className="rounded-full border border-border/60 bg-secondary/40 backdrop-blur px-4 py-2 text-sm">
              ✓ {c}
            </span>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section className="container-wide mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Writing"
          title={
            <>
              Notes from <span className="text-gradient">the trenches.</span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`}>
              <GlassCard className="h-full flex flex-col">
                <div className="text-xs text-muted-foreground flex gap-3">
                  <span>{p.date}</span>
                  <span>·</span>
                  <span>{p.read}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{p.excerpt}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary">
                  Read <ArrowRight className="h-4 w-4" />
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-narrow mt-24 md:mt-32">
        <SectionHeading
          eyebrow={isRecruiter ? "Recruiter FAQ" : "FAQ"}
          title={isRecruiter ? "Hiring &amp; role fit questions." : "Common questions."}
        />
        <Accordion type="single" collapsible className="w-full">
          {activeFaqs.map((f, i) => (
            <AccordionItem key={f.q} value={`i-${i}`} className="glass rounded-2xl mb-3 border-0 px-6">
              <AccordionTrigger className="text-left hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="container-wide mt-24 md:mt-32">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-hero opacity-60 pointer-events-none" aria-hidden />
          <div className="relative">
            <Sparkles className="h-8 w-8 mx-auto text-primary" />
            <h2 className="mt-4 text-3xl md:text-5xl font-display font-semibold tracking-tight text-balance">
              {isRecruiter ? (
                <>
                  Hiring for your <span className="text-gradient">growth team?</span>
                </>
              ) : (
                <>
                  Let's build your <span className="text-gradient">next growth chapter.</span>
                </>
              )}
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              {isRecruiter
                ? "Explore my full resume, review audited account turnarounds, or reach out directly to schedule an interview."
                : "Whether it's a full-time seat or a fractional engagement — the fastest way to start is a 20-minute call."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {isRecruiter ? (
                <>
                  <Button asChild variant="hero" size="xl">
                    <Link to="/resume">
                      View Resume <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline-glow" size="xl">
                    <Link to="/contact">Schedule Interview</Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="hero" size="xl">
                    <Link to="/contact">
                      Get in touch <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline-glow" size="xl">
                    <a href={site.calendly} target="_blank" rel="noreferrer">
                      Book a call
                    </a>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
