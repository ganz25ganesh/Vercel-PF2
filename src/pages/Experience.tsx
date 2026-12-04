import { Link } from "react-router-dom";
import { ArrowRight, FileText, GraduationCap } from "lucide-react";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import Timeline from "@/components/site/Timeline";
import GlassCard from "@/components/site/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { education, resumeSkills, site } from "@/data/site";

export default function Experience() {
  return (
    <>
      <Seo
        title={`Experience & Education — ${site.name}`}
        description="Career progression across Aakash Fertility Centre & Hospital, Weboin Technologies, and Tech Mahindra — plus skills, tools, and MCA/BCA education."
        path="/experience"
      />

      <section className="container-narrow pt-16 md:pt-24">
        <SectionHeading
          align="left"
          eyebrow="Profile Summary"
          title={
            <>
              A <span className="editorial-accent">timeline</span> of compounding ownership.
            </>
          }
        />
        <GlassCard hover={false} className="p-7 md:p-8">
          <p className="text-muted-foreground leading-relaxed">{site.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="hero">
              <Link to="/resume">
                <FileText className="h-4 w-4" /> Printable CV / PDF
              </Link>
            </Button>
            <Button asChild variant="outline-glow">
              <Link to="/case-studies">
                Audited Case Studies <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </GlassCard>
      </section>

      <section className="container-narrow mt-20">
        <SectionHeading align="left" eyebrow="Work Experience" title="Roles, teams, and outcomes." />
        <Timeline />
      </section>

      <section className="container-narrow mt-24">
        <SectionHeading align="left" eyebrow="Skills & Tools" title="What I use every day." />
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard hover={false}>
            <h3 className="text-lg font-display font-semibold mb-4">Core Competencies</h3>
            <div className="flex flex-wrap gap-2">
              {resumeSkills.Skills.map((item) => (
                <Badge key={item} variant="secondary" className="rounded-full px-3 py-1 text-xs font-normal">
                  {item}
                </Badge>
              ))}
            </div>
          </GlassCard>
          <GlassCard hover={false}>
            <h3 className="text-lg font-display font-semibold mb-4">Platforms &amp; Tools</h3>
            <div className="flex flex-wrap gap-2">
              {resumeSkills.Tools.map((tool) => (
                <Badge key={tool} variant="secondary" className="rounded-full px-3 py-1 text-xs font-normal">
                  {tool}
                </Badge>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="container-narrow mt-24 mb-12">
        <SectionHeading align="left" eyebrow="Education" title="Academic background." />
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu) => (
            <GlassCard key={edu.degree} hover={false}>
              <div className="flex items-start gap-3.5">
                <GraduationCap className="h-5 w-5 text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">{edu.period}</p>
                  <h3 className="mt-1 text-lg font-display font-semibold">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.school}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </>
  );
}
