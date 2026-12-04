import { Link } from "react-router-dom";
import { ArrowRight, Download, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import Timeline from "@/components/site/Timeline";
import { caseStudies, certifications, education, site, skills, stats } from "@/data/site";

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Seo
        title={`Resume — ${site.name}`}
        description="Printable CV & resume of Ganesh Nagaraj — Performance Marketing Specialist & MarTech Operator."
        path="/resume"
      />

      <section className="container-narrow pt-16 md:pt-24 print:pt-4">
        <div className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden print:border print:border-border print:shadow-none print:p-6">
          <div className="absolute inset-0 bg-gradient-hero opacity-60 pointer-events-none print:hidden" aria-hidden />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Curriculum Vitae · Full-Time Candidate</p>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden /> {site.location}
              </p>
            </div>

            <h1 className="mt-3 text-3xl md:text-5xl font-display font-semibold tracking-tight text-balance">
              {site.name} — <span className="editorial-accent">{site.role}</span>
            </h1>

            <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-3xl leading-relaxed">{site.summary}</p>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-display font-semibold text-primary print:text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 print:hidden">
              <Button id="download-resume-pdf" variant="hero" size="lg" type="button" onClick={handlePrint}>
                <Download className="h-4 w-4" /> Save / Print PDF
              </Button>
              <Button variant="outline-glow" size="lg" asChild>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <a href={`mailto:${site.email}`}>
                  <Mail className="h-4 w-4" /> {site.email}
                </a>
              </Button>
            </div>

            <div className="hidden print:flex flex-wrap gap-6 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
              <span>Email: {site.email}</span>
              <span>LinkedIn: {site.linkedin}</span>
              <span>Location: {site.location}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-narrow mt-16 print:mt-8">
        <SectionHeading align="left" eyebrow="Selected Impact" title="Audited case study highlights." />
        <div className="grid gap-4 md:grid-cols-3">
          {caseStudies.map((c) => (
            <Link key={c.slug} to={`/case-studies/${c.slug}`} className="block group">
              <GlassCard className="h-full p-6 print:border print:border-border print:shadow-none">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="text-muted-foreground">{c.industry}</span>
                  <span className="font-mono text-accent font-semibold">{c.metric}</span>
                </div>
                <h3 className="mt-2 font-display font-semibold text-base group-hover:text-primary transition-colors">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{c.summary}</p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-16 print:mt-8">
        <SectionHeading align="left" eyebrow="Work History" title="Experience." />
        <Timeline />
      </section>

      <section className="container-narrow mt-16 print:mt-8">
        <SectionHeading align="left" eyebrow="Education" title="Academic credentials." />
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((edu) => (
            <GlassCard key={edu.degree} hover={false} className="p-5 print:border print:border-border print:shadow-none">
              <div className="flex items-start gap-3">
                <GraduationCap className="h-5 w-5 text-primary mt-0.5 shrink-0 print:hidden" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">{edu.period}</p>
                  <h3 className="mt-1 font-display font-semibold">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.school}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-16 print:mt-8">
        <SectionHeading align="left" eyebrow="Technical & Growth Stack" title="Skills &amp; platforms." />
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <GlassCard key={category} hover={false} className="p-5 print:border print:border-border print:shadow-none">
              <h3 className="font-mono text-xs uppercase tracking-wider text-primary">{category}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{items.join(" · ")}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-16 print:mt-8">
        <SectionHeading align="left" eyebrow="Certifications" title="Credentials." />
        <div className="flex flex-wrap gap-2">
          {certifications.map((c) => (
            <span key={c} className="rounded-full glass px-4 py-2 text-sm print:border print:border-border">
              ✓ {c}
            </span>
          ))}
        </div>
      </section>

      <section className="container-narrow mt-16 mb-12 print:hidden">
        <GlassCard hover={false} className="p-8 text-center">
          <h2 className="text-2xl font-display font-semibold">Hiring for a full-time role?</h2>
          <p className="mt-2 text-muted-foreground">
            I&apos;d love to walk through my ad account restructures and discuss how I can contribute to your team.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">
                Schedule an Interview <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline-glow" size="lg">
              <Link to="/portfolio">View Creative Portfolio</Link>
            </Button>
          </div>
        </GlassCard>
      </section>
    </>
  );
}
