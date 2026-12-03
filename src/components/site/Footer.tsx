import { Link } from "react-router-dom";
import { Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 mt-24 print:hidden">
      <div className="container-wide py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-2.5 font-display font-semibold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary font-mono text-xs font-bold text-primary-foreground shadow-glow">
              GN
            </span>
            <span>
              {site.name}
              <span className="text-primary">.</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
            Performance Marketing Specialist &amp; MarTech operator turning fragmented ad accounts and tracking into measurable, compounding growth. Open to full-time roles.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <a
              id="footer-linkedin-link"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 hover:bg-secondary transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              id="footer-email-link"
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 hover:bg-secondary transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4">Work &amp; Proof</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/case-studies" className="hover:text-foreground transition-colors">
                Case Studies
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className="hover:text-foreground transition-colors">
                Creative Portfolio
              </Link>
            </li>
            <li>
              <Link to="/experience" className="hover:text-foreground transition-colors">
                Experience &amp; Education
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-foreground transition-colors">
                About &amp; Philosophy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4">For Hiring Teams</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/resume" className="hover:text-foreground transition-colors">
                Printable Resume / PDF
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground transition-colors">
                Schedule Interview
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-foreground transition-colors">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {site.name}. Built for hiring managers &amp; talent teams.
          </p>
          <div className="flex items-center gap-4">
            <span>{site.location}</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
