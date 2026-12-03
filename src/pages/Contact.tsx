import { useState } from "react";
import { z } from "zod";
import { FileText, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import { site } from "@/data/site";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  role: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please share a few details about the role").max(2000),
});

export default function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const subject = encodeURIComponent(
      `Role Opportunity${parsed.data.role ? `: ${parsed.data.role}` : ""}${parsed.data.company ? ` at ${parsed.data.company}` : ""} — from ${parsed.data.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nCompany: ${parsed.data.company ?? ""}\nRole: ${parsed.data.role ?? ""}\n\n${parsed.data.message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email client — thank you for reaching out!");
    setSubmitting(false);
  }

  return (
    <>
      <Seo
        title={`Contact — ${site.name}`}
        description="Reach out regarding full-time Performance Marketing, Paid Media, or Growth Marketing opportunities."
        path="/contact"
      />
      <section className="container-wide pt-16 md:pt-24 pb-12">
        <SectionHeading
          align="left"
          eyebrow="For Recruiters & Hiring Managers"
          title={
            <>
              Let&apos;s <span className="editorial-accent">connect</span> about a role.
            </>
          }
          subtitle="Hiring for a full-time Performance Marketing, Paid Media, or Growth seat? Send a quick note below or email me directly — I respond within 24 hours."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <GlassCard hover={false} className="lg:col-span-3 p-6 md:p-8">
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Your Name" name="name" placeholder="Priya Sharma" error={errors.name} />
                <Field label="Work Email" name="email" type="email" placeholder="priya@company.com" error={errors.email} />
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Company / Organization" name="company" placeholder="Acme Corp" error={errors.company} />
                <Field
                  label="Role Title (optional)"
                  name="role"
                  placeholder="Senior Performance Marketer"
                  error={errors.role}
                />
              </div>
              <div>
                <Label htmlFor="message">Role Details / Interview Times</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="mt-2 bg-background/60"
                  placeholder="Share the role link, team setup, location/hybrid model, or preferred interview slots..."
                />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
              <Button id="contact-submit-button" type="submit" variant="hero" size="lg" disabled={submitting} className="w-full sm:w-auto">
                <Send className="h-4 w-4" /> Send Interview Note
              </Button>
            </form>
          </GlassCard>

          <div className="lg:col-span-2 space-y-4">
            <div className="glass rounded-2xl p-6 space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">Candidate Status</p>
              <p className="font-display font-semibold text-base">{site.availability}</p>
              <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0" /> {site.location}
              </p>
            </div>

            <ContactRow icon={Mail} label="Direct Email" value={site.email} href={`mailto:${site.email}`} />
            <ContactRow icon={Linkedin} label="LinkedIn Profile" value="linkedin.com/in/ganesh-nagaraj" href={site.linkedin} />

            <Link
              to="/resume"
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all group block"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                <FileText className="h-4 w-4" />
              </span>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground">Printable CV</div>
                <div className="text-sm font-medium">View &amp; Save PDF Resume</div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} placeholder={placeholder} className="mt-2 bg-background/60" />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="glass rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all group"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
        <Icon className="h-4 w-4" />
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium truncate">{value}</div>
      </div>
    </a>
  );
}
