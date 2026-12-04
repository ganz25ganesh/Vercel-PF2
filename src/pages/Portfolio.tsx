import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, PlayCircle, X } from "lucide-react";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import { Button } from "@/components/ui/button";
import { adPosters, adReels, agencyBrands, inHouseOps, site, type PosterSpan } from "@/data/site";
import { cn } from "@/lib/utils";

const spanClass: Record<PosterSpan, string> = {
  square: "row-span-1 col-span-1",
  tall: "row-span-2 col-span-1",
  wide: "row-span-1 col-span-2",
};

export default function Portfolio() {
  const [activePosterIdx, setActivePosterIdx] = useState<number | null>(null);
  const [activeReelIdx, setActiveReelIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activePosterIdx === null && activeReelIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePosterIdx(null);
        setActiveReelIdx(null);
      } else if (activePosterIdx !== null && e.key === "ArrowRight") {
        setActivePosterIdx((i) => (i === null ? 0 : (i + 1) % adPosters.length));
      } else if (activePosterIdx !== null && e.key === "ArrowLeft") {
        setActivePosterIdx((i) => (i === null ? 0 : (i - 1 + adPosters.length) % adPosters.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePosterIdx, activeReelIdx]);

  return (
    <>
      <Seo
        title={`Portfolio — Ad Creatives, Reels & Brand Work | ${site.name}`}
        description="Visual portfolio of paid-ad creatives, short-form reels, in-house healthcare operations, and 10+ multi-vertical brands scaled by Ganesh Nagaraj."
        path="/portfolio"
      />

      {/* HERO */}
      <section className="container-wide pt-16 md:pt-24 pb-10">
        <p className="font-mono text-xs tracking-[0.16em] uppercase text-primary mb-4">Portfolio · 2024 — 2026</p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight max-w-4xl">
          Creative work that <span className="editorial-accent">actually</span> converted.
        </h1>
        <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          A living gallery of ad posters, short-form reels, and brand engagements — pulled from real paid + organic campaigns across healthcare, F&amp;B, fashion, travel, and B2B.
        </p>

        <div className="mt-8 flex flex-wrap gap-2 text-xs font-mono">
          <a
            href="#posters"
            className="rounded-full border border-border/70 bg-card/70 px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Ad Posters ({adPosters.length})
          </a>
          <a
            href="#reels"
            className="rounded-full border border-border/70 bg-card/70 px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Ad Reels ({adReels.length})
          </a>
          <a
            href="#in-house"
            className="rounded-full border border-border/70 bg-card/70 px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            In-House Growth Ops ({inHouseOps.length})
          </a>
          <a
            href="#agency-era"
            className="rounded-full border border-border/70 bg-card/70 px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Agency Brand Work ({agencyBrands.length})
          </a>
        </div>
      </section>

      {/* STATIC CREATIVES — AD POSTERS */}
      <section id="posters" className="container-wide py-16 scroll-mt-20">
        <SectionHeading
          align="left"
          eyebrow="Static Creatives"
          title="Ad Posters"
          subtitle="Concept, audience angle, and data-backed copy briefs — produced in collaboration with design teams across paid social and display."
        />
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4 grid-flow-dense">
          {adPosters.map((poster, idx) => (
            <button
              key={poster.src}
              id={`poster-item-${idx + 1}`}
              type="button"
              onClick={() => setActivePosterIdx(idx)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-border/70 bg-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                spanClass[poster.span],
              )}
              aria-label={`Inspect ad creative ${idx + 1} of ${adPosters.length}`}
            >
              <img
                src={poster.src}
                alt={`Ad creative ${idx + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3.5">
                <span className="font-mono text-[11px] text-foreground bg-background/85 backdrop-blur px-2.5 py-1 rounded-full border border-border/60">
                  Creative #{String(idx + 1).padStart(2, "0")} · Expand
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* MOTION — AD REELS */}
      <section id="reels" className="container-wide py-16 scroll-mt-20">
        <SectionHeading
          align="left"
          eyebrow="Motion"
          title="Ad Reels"
          subtitle="Short-form video for paid & organic social — hook scripting, storyboards, and creative direction."
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {adReels.map((reel, idx) => (
            <button
              key={reel.thumb}
              id={`reel-item-${idx + 1}`}
              type="button"
              onClick={() => setActiveReelIdx(idx)}
              className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
            >
              <GlassCard className="p-0 overflow-hidden h-full flex flex-col">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={reel.thumb}
                    alt={reel.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-background/25 backdrop-blur-[1px] group-hover:bg-background/15 transition-colors">
                    <PlayCircle className="h-12 w-12 text-white drop-shadow-lg transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 text-xs font-mono px-2 py-0.5 rounded-md bg-background/85 text-foreground backdrop-blur border border-border/50">
                    {reel.duration}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary font-mono">{reel.brand}</p>
                    <p className="mt-1 font-medium leading-snug group-hover:text-primary transition-colors">{reel.title}</p>
                  </div>
                </div>
              </GlassCard>
            </button>
          ))}
        </div>
      </section>

      {/* CURRENTLY — IN-HOUSE GROWTH OPERATIONS */}
      <section id="in-house" className="container-wide py-16 scroll-mt-20">
        <SectionHeading
          align="left"
          eyebrow="Currently"
          title="In-House Growth Operations"
          subtitle="Sole performance marketer driving full-funnel organic + paid acquisition for a leading fertility hospital in Chennai."
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl">
          {inHouseOps.map((item) => (
            <Link key={item.tag} to={`/case-studies/${item.caseSlug}`} className="block group">
              <GlassCard className="flex items-center gap-5 h-full">
                <img
                  src={item.logo}
                  alt={item.industry}
                  loading="lazy"
                  className="h-20 w-20 rounded-2xl object-cover border border-border/70 shrink-0 bg-white"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                    {item.industry}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.tag}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-primary">
                    Read audited case study <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* AGENCY ERA — GROWTH STORIES */}
      <section id="agency-era" className="container-wide py-16 scroll-mt-20">
        <SectionHeading
          align="left"
          eyebrow="Agency Era"
          title="Growth Stories from Agency Work"
          subtitle="A selection of 10+ client brands managed end-to-end across paid + organic while leading a 17-member team at Weboin Technologies."
        />
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {agencyBrands.map((brand) => (
            <GlassCard key={`${brand.industry}-${brand.period}`} className="text-center p-5 flex flex-col items-center">
              <img
                src={brand.logo}
                alt={brand.industry}
                loading="lazy"
                className="mx-auto h-24 w-24 rounded-full object-cover border border-border/70 bg-white"
              />
              <p className="mt-4 font-display text-base font-medium leading-tight">{brand.industry}</p>
              <p className="mt-1.5 text-xs text-muted-foreground font-mono">{brand.period}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* RECRUITER CTA */}
      <section className="container-wide pt-6 pb-8">
        <div className="rounded-3xl glass-strong p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Want the numbers behind the creative?</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-display font-semibold">
              Explore the full Meta Ads &amp; Google Ads turnarounds.
            </h2>
            <p className="mt-2 text-sm md:text-base text-muted-foreground">
              Dive into before/after ledgers, monthly CPL &amp; call-volume charts, and tracking architecture.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/case-studies">
                Read Case Studies <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline-glow" size="lg">
              <Link to="/resume">Printable Resume</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* POSTER LIGHTBOX MODAL */}
      {activePosterIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Ad creative ${activePosterIdx + 1} preview`}
          onClick={() => setActivePosterIdx(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-lg p-4 animate-fade-in"
        >
          <div className="absolute top-5 left-6 font-mono text-xs text-muted-foreground bg-card/85 px-3 py-1.5 rounded-full border border-border/70">
            Creative {activePosterIdx + 1} / {adPosters.length}
          </div>
          <button
            id="lightbox-close-button"
            type="button"
            aria-label="Close preview"
            onClick={() => setActivePosterIdx(null)}
            className="absolute top-5 right-6 h-11 w-11 inline-flex items-center justify-center rounded-full glass-strong hover:bg-secondary transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            id="lightbox-prev-button"
            type="button"
            aria-label="Previous creative"
            onClick={(e) => {
              e.stopPropagation();
              setActivePosterIdx((activePosterIdx - 1 + adPosters.length) % adPosters.length);
            }}
            className="absolute left-4 md:left-8 h-11 w-11 inline-flex items-center justify-center rounded-full glass-strong hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <img
            src={adPosters[activePosterIdx].src}
            alt={`Ad creative ${activePosterIdx + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[85vw] object-contain rounded-xl shadow-2xl border border-border/50"
          />
          <button
            id="lightbox-next-button"
            type="button"
            aria-label="Next creative"
            onClick={(e) => {
              e.stopPropagation();
              setActivePosterIdx((activePosterIdx + 1) % adPosters.length);
            }}
            className="absolute right-4 md:right-8 h-11 w-11 inline-flex items-center justify-center rounded-full glass-strong hover:bg-secondary transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* REEL STORYBOARD MODAL */}
      {activeReelIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={adReels[activeReelIdx].title}
          onClick={() => setActiveReelIdx(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-lg p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-strong rounded-3xl max-w-2xl w-full overflow-hidden border border-border/80"
          >
            <div className="relative aspect-video">
              <img
                src={adReels[activeReelIdx].thumb}
                alt={adReels[activeReelIdx].title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label="Close reel details"
                onClick={() => setActiveReelIdx(null)}
                className="absolute top-4 right-4 h-10 w-10 inline-flex items-center justify-center rounded-full bg-background/85 backdrop-blur border border-border/70"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="absolute bottom-3 right-3 font-mono text-xs px-2.5 py-1 rounded-md bg-background/85 backdrop-blur border border-border/60">
                Duration · {adReels[activeReelIdx].duration}
              </span>
            </div>
            <div className="p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                {adReels[activeReelIdx].brand} · Short-Form Ad Reel
              </p>
              <h3 className="mt-1 text-xl font-display font-semibold">{adReels[activeReelIdx].title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Owned creative hook scripting, storyboard sequencing, and performance brief direction for paid &amp; organic social distribution.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
