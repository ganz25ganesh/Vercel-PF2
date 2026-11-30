import { useState } from "react";
import { z } from "zod";
import { Calendar, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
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
  message: z.string().trim().min(10, "Tell me a bit more").max(2000),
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
      parsed.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const subject = encodeURIComponent(`New enquiry from ${parsed.data.name}`);
    const body = encodeURIComponent(`Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nCompany: ${parsed.data.company ?? ""}\n\n${parsed.data.message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your mail client — thanks!");
    setSubmitting(false);
  }

  return (
    <>
      <Seo title="Contact — Gani" description="Get in touch — freelance, full-time, or a quick question." path="/contact" />
      <section className="container-wide pt-16 md:pt-24 pb-12">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's <span className="text-gradient">talk.</span></>}
          subtitle="Typical response time: within 24 hours."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <GlassCard className="lg:col-span-3 p-6 md:p-8">
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Name" name="name" error={errors.name} />
                <Field label="Email" name="email" type="email" error={errors.email} />
              </div>
              <Field label="Company (optional)" name="company" error={errors.company} />
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" rows={6} className="mt-2 bg-background/50" placeholder="What are you working on? Timeline? Budget range?" />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
              <Button type="submit" variant="hero" size="lg" disabled={submitting} className="w-full sm:w-auto">
                <Send className="h-4 w-4" /> Send message
              </Button>
            </form>
          </GlassCard>

          <div className="lg:col-span-2 space-y-4">
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-sm">
                <span className="relative flex h-2 w-2"><span className="absolute inset-0 rounded-full bg-success animate-glow-pulse" /><span className="relative rounded-full h-2 w-2 bg-success" /></span>
                <span className="font-medium">{site.availability}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{site.location}</p>
            </div>

            <ContactRow icon={Mail} label="Email" value={site.email} href={`mailto:${site.email}`} />
            <ContactRow icon={Linkedin} label="LinkedIn" value="/in/gani" href={site.linkedin} />
            <ContactRow icon={MessageCircle} label="WhatsApp" value="Chat now" href={site.whatsapp} />
            <ContactRow icon={Calendar} label="Calendly" value="Book a 20-min call" href={site.calendly} />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} className="mt-2 bg-background/50" />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactRow({ icon: Icon, label, value, href }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all group">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary group-hover:bg-gradient-primary transition-all">
        <Icon className="h-4 w-4" />
      </span>
      <div className="flex-1">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
    </a>
  );
}
