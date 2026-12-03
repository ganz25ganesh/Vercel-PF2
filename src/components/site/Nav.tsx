import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, FileText, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { to: "/case-studies", label: "Case Studies" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/experience", label: "Experience" },
  { to: "/about", label: "About" },
  { to: "/resume", label: "Resume" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 print:hidden",
        scrolled ? "backdrop-blur-xl bg-background/80 border-b border-border/60" : "bg-transparent",
      )}
    >
      <nav className="container-wide flex h-16 items-center justify-between gap-3" aria-label="Primary">
        <Link
          id="nav-brand-home"
          to="/"
          className="flex items-center gap-2.5 font-display font-semibold text-lg shrink-0 tracking-tight"
          aria-label={`${site.name} — home`}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary font-mono text-xs font-bold text-primary-foreground shadow-glow">
            GN
          </span>
          <span>
            {site.name}
            <span className="text-primary">.</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "px-3.5 py-2 text-sm rounded-full transition-colors font-medium",
                  isActive
                    ? "text-foreground bg-secondary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          <Button id="nav-resume-cta" asChild variant="outline-glow" size="sm">
            <Link to="/resume">
              <FileText className="h-3.5 w-3.5" /> CV / PDF
            </Link>
          </Button>
          <Button id="nav-contact-cta" asChild variant="hero" size="sm">
            <Link to="/contact">
              <Mail className="h-3.5 w-3.5" /> Hire Me
            </Link>
          </Button>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            id="mobile-menu-button"
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/60"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl animate-fade-in">
          <div className="container-wide py-4 flex flex-col gap-1.5">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-2.5 rounded-xl text-base font-medium",
                    isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/60",
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex gap-2 pt-3">
              <Button asChild variant="outline-glow" className="flex-1">
                <Link to="/resume">View Resume</Link>
              </Button>
              <Button asChild variant="hero" className="flex-1">
                <Link to="/contact">Hire Me</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
