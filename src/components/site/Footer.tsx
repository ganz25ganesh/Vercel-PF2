import { Link } from "react-router-dom";
import { Linkedin, Mail, MessageCircle, Calendar, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";
import { ModeToggle } from "./ModeToggle";
import { usePortfolioMode } from "./ModeProvider";

export default function Footer() {
  const { isRecruiter } = usePortfolioMode();

  return (
    <footer className="border-t border-border/50 mt-24 print:hidden">
      <div className="container-wide py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" aria-hidden />
            </span>
            <span>{site.name}<span className="text-primary">.</span></span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-sm">
            {isRecruiter
              ? "Performance marketing & MarTech operator turning complex ad accounts and tracking into measurable, compounding growth."
              : "Performance marketing & MarTech for founders who care about profitable growth — not vanity metrics."}
          </p>
          <div className="flex items-center gap-2">
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 hover:bg-secondary transition-colors">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 hover:bg-secondary transition-colors">
              <Mail className="h-4 w-4" />
            </a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 hover:bg-secondary transition-colors">
              <MessageCircle className="h-4 w-4" />
            </a>
            <a href={site.calendly} target="_blank" rel="noreferrer" aria-label="Book a call on Calendly" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 hover:bg-secondary transition-colors">
              <Calendar className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/experience" className="hover:text-foreground">Experience</Link></li>
            <li><Link to="/case-studies" className="hover:text-foreground">Case Studies</Link></li>
            {!isRecruiter && <li><Link to="/services" className="hover:text-foreground">Services</Link></li>}
            <li><Link to="/blog" className="hover:text-foreground">{isRecruiter ? "Writing" : "Blog"}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4">{isRecruiter ? "For Recruiters" : "Work with me"}</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/resume" className="hover:text-foreground">Resume &amp; PDF</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">{isRecruiter ? "Schedule Interview" : "Contact"}</Link></li>
            <li><a href={site.calendly} target="_blank" rel="noreferrer" className="hover:text-foreground">Book a 20-min call</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-foreground">{site.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/50">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <ModeToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
