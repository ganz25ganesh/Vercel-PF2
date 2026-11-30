import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";
import GlassCard from "@/components/site/GlassCard";
import { usePortfolioMode } from "@/components/site/ModeProvider";
import { caseStudies, site } from "@/data/site";

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const { isRecruiter } = usePortfolioMode();
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) {
    return (
      <div className="container-narrow py-24 text-center">
        <h1 className="text-3xl font-semibold">Case study not found</h1>
        <Button asChild variant="hero" className="mt-6"><Link to="/case-studies">Back to case studies</Link></Button>
      </div>
    );
  }

  const ext = (c as any).extended as ExtendedCase | undefined;
  const extG = (c as any).extendedGoogle as ExtendedGoogleCase | undefined;

  return (
    <>
      <Seo title={`${c.title} — ${site.name}`} description={c.summary} path={`/case-studies/${c.slug}`} />
      <article className="container-narrow pt-12 md:pt-20 pb-16">
        <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All case studies
        </Link>

        {extG ? <ExtendedGoogle c={c} ext={extG} /> : ext ? <Extended c={c} ext={ext} /> : <Standard c={c} />}

        <div className="mt-16 rounded-3xl glass-strong p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">
            {isRecruiter ? "Evaluating my work for a role?" : "Want results like this?"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {isRecruiter ? "View my full resume or reach out directly to schedule an interview." : "Let's talk about your funnel."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {isRecruiter ? (
              <>
                <Button asChild variant="hero" size="lg"><Link to="/resume">View Resume <ArrowRight className="h-4 w-4" /></Link></Button>
                <Button asChild variant="outline-glow" size="lg"><Link to="/contact">Schedule Interview</Link></Button>
              </>
            ) : (
              <Button asChild variant="hero" size="lg"><Link to="/contact">Book a discovery call <ArrowRight className="h-4 w-4" /></Link></Button>
            )}
          </div>
        </div>
      </article>
    </>
  );
}

/* ---------------- Standard layout (unchanged) ---------------- */
function Standard({ c }: { c: any }) {
  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-secondary px-3 py-1 text-muted-foreground">{c.industry}</span>
        <span className="rounded-full bg-gradient-primary px-3 py-1 text-primary-foreground font-medium">{c.metric}</span>
      </div>
      <h1 className="mt-4 text-4xl md:text-5xl font-display font-semibold tracking-tight text-balance">{c.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{c.summary}</p>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {c.kpis.map((k: any) => (
          <GlassCard key={k.label} hover={false} className="text-center py-6">
            <div className="text-2xl font-display font-semibold text-gradient">{k.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{k.label}</div>
          </GlassCard>
        ))}
      </div>

      <Section title="The challenge">{c.challenge}</Section>
      <Section title="Strategy">{c.strategy}</Section>
      <Section title="Tracking">{c.tracking}</Section>
      <Section title="Optimization">{c.optimization}</Section>

      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-3">Platforms</h2>
        <div className="flex flex-wrap gap-2">
          {c.platforms.map((p: string) => (<span key={p} className="rounded-full glass px-3 py-1.5 text-sm">{p}</span>))}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-3">Screenshots</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="aspect-video rounded-2xl glass flex items-center justify-center text-muted-foreground">
              <ImageIcon className="h-8 w-8 opacity-40" aria-hidden />
              <span className="sr-only">Screenshot placeholder {i}</span>
            </div>
          ))}
        </div>
      </div>

      <Section title="Learnings">{c.learnings}</Section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-muted-foreground leading-relaxed">{children}</p>
    </section>
  );
}

/* ---------------- Extended (rich) layout ---------------- */
type ExtendedCase = {
  caseNumber: string;
  tagline: string;
  eyebrow: string;
  role: string;
  platform: string;
  budget: string;
  period: string;
  ledger: { metric: string; sub: string; before: string; after: string; delta: string }[];
  ledgerNote: string;
  statBand: { n: string; l: string }[];
  chart: { months: string[]; leads: number[]; cpl: number[]; restructureAfter: number; note: string };
  funnel: { tag: string; title: string; desc: string }[];
  execution: string[];
  insights: string[];
  pullQuote: { text: string; emphasis: string; label: string };
  dataFootnote: string;
  clientFootnote: string;
};

function bold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} className="text-foreground font-semibold">{p.slice(2, -2)}</strong>
      : <span key={i}>{p}</span>
  );
}

function Extended({ c, ext }: { c: any; ext: ExtendedCase }) {
  return (
    <>
      {/* Header tags */}
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground border-y border-border/60 py-4">
        <div>Performance Marketing · <span className="text-primary font-semibold">{ext.caseNumber}</span></div>
        <div>{ext.tagline}</div>
      </div>

      {/* Hero */}
      <div className="pt-10">
        <div className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">{ext.eyebrow}</div>
        <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-balance max-w-3xl">
          {c.title.includes("—") ? (
            <>{c.title.split("—")[0]}— <span className="text-gradient">{c.title.split("—").slice(1).join("—").trim()}</span></>
          ) : c.title}
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground text-base md:text-lg">{c.summary}</p>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border/60">
          {[
            ["Role", ext.role],
            ["Platform", ext.platform],
            ["Budget managed", ext.budget],
            ["Period", ext.period],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="text-xs text-muted-foreground">{k}</div>
              <div className="mt-1 font-mono text-sm text-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Before/After Ledger */}
      <div className="mt-10 glass rounded-2xl overflow-hidden">
        <div className="hidden md:grid grid-cols-[1.3fr_1fr_1fr_0.9fr] font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground border-b border-border/60">
          <div className="px-5 py-4">Metric</div>
          <div className="px-5 py-4 text-destructive/90">Before · Legacy structure</div>
          <div className="px-5 py-4 text-accent">After · Restructured</div>
          <div className="px-5 py-4">Change</div>
        </div>
        {ext.ledger.map((r, i) => (
          <div key={i} className={`md:grid md:grid-cols-[1.3fr_1fr_1fr_0.9fr] md:items-center ${i < ext.ledger.length - 1 ? "border-b border-border/60" : ""} p-5 md:p-0`}>
            <div className="md:px-5 md:py-5">
              <div className="text-sm font-medium">{r.metric}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{r.sub}</div>
            </div>
            <div className="md:px-5 md:py-5 mt-3 md:mt-0">
              <div className="md:hidden text-[10px] uppercase tracking-wider text-muted-foreground">Before</div>
              <span className="font-mono text-lg text-destructive/90">{r.before}</span>
            </div>
            <div className="md:px-5 md:py-5 mt-2 md:mt-0">
              <div className="md:hidden text-[10px] uppercase tracking-wider text-muted-foreground">After</div>
              <span className="font-mono text-lg text-accent">{r.after}</span>
            </div>
            <div className="md:px-5 md:py-5 mt-3 md:mt-0">
              <span className="inline-block font-mono text-xs font-semibold text-accent bg-accent/10 border border-accent/20 rounded-full px-3 py-1.5">{r.delta}</span>
            </div>
          </div>
        ))}
        <div className="px-5 py-3 border-t border-dashed border-border/60 font-mono text-[11px] text-muted-foreground">{ext.ledgerNote}</div>
      </div>

      {/* Stat band */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-border/60 border border-border/60 rounded-2xl overflow-hidden">
        {ext.statBand.map((s, i) => (
          <div key={i} className="bg-card px-5 py-6">
            <div className="font-mono text-2xl font-semibold text-gradient">{s.n}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <section className="mt-14">
        <h2 className="text-2xl font-display font-semibold">The turnaround, month by month</h2>
        <p className="text-muted-foreground text-sm mt-1 max-w-2xl">
          The restructure went live in February. Lead volume scaled immediately — and unlike most scaling stories, CPL fell as spend grew.
        </p>
        <div className="mt-6 glass rounded-2xl p-6 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="font-display font-semibold">Monthly leads vs. cost per lead</h3>
            <div className="flex gap-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><i className="inline-block h-2.5 w-2.5 rounded-sm bg-accent" />Leads</span>
              <span className="inline-flex items-center gap-2"><i className="inline-block h-2.5 w-2.5 rounded-full bg-primary" />CPL (₹)</span>
            </div>
          </div>
          <Chart data={ext.chart} />
          <p className="text-xs text-muted-foreground mt-3">{ext.chart.note}</p>
        </div>
      </section>

      {/* What changed */}
      <section className="mt-14">
        <h2 className="text-2xl font-display font-semibold">What changed</h2>
        <p className="text-muted-foreground text-sm mt-1 max-w-2xl">
          The account had 100+ overlapping ad-hoc campaigns accumulated over years. I archived the sprawl and rebuilt around a three-stage funnel.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ext.funnel.map((f) => (
            <div key={f.tag} className="glass rounded-xl p-5">
              <div className="font-mono text-[11px] tracking-[0.12em] text-accent uppercase">{f.tag}</div>
              <h4 className="font-display font-semibold mt-1.5">{f.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display font-semibold mb-3">Execution</h3>
            <ul>
              {ext.execution.map((e, i) => (
                <li key={i} className={`flex gap-3 py-2.5 text-sm ${i < ext.execution.length - 1 ? "border-b border-border/60" : ""}`}>
                  <span className="font-mono text-xs font-semibold text-accent shrink-0 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-muted-foreground">{bold(e)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display font-semibold mb-3">Insights that drove results</h3>
            <ul>
              {ext.insights.map((e, i) => (
                <li key={i} className={`flex gap-3 py-2.5 text-sm ${i < ext.insights.length - 1 ? "border-b border-border/60" : ""}`}>
                  <span className="font-mono text-xs font-semibold text-accent shrink-0 pt-0.5">→</span>
                  <span className="text-muted-foreground">{bold(e)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <div className="mt-12 rounded-2xl p-8 md:p-10 bg-gradient-primary/10 border border-border/60 glass-strong">
        <p className="font-display text-lg md:text-2xl font-medium leading-snug max-w-3xl">
          {ext.pullQuote.text.split(ext.pullQuote.emphasis).map((seg, i, arr) => (
            <span key={i}>
              {seg}
              {i < arr.length - 1 && <em className="not-italic text-gradient font-semibold">{ext.pullQuote.emphasis}</em>}
            </span>
          ))}
        </p>
        <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{ext.pullQuote.label}</div>
      </div>

      {/* Footnotes */}
      <div className="mt-8 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground border-t border-border/60 pt-5">
        <div>{ext.dataFootnote}</div>
        <div>{ext.clientFootnote}</div>
      </div>
    </>
  );
}

/* ---------------- Chart (theme-aware SVG) ---------------- */
function Chart({ data }: { data: ExtendedCase["chart"] }) {
  const W = 860, H = 340;
  const padL = 60, padR = 40, padT = 30, padB = 40;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const n = data.months.length;
  const bandW = innerW / n;
  const barW = Math.min(56, bandW * 0.55);
  const leadsMax = 1200;
  const cplMax = 400;

  const yLeads = (v: number) => padT + innerH - (v / leadsMax) * innerH;
  const yCpl = (v: number) => padT + innerH - (v / cplMax) * innerH;
  const xBand = (i: number) => padL + bandW * i + bandW / 2;

  const gridYs = [0, 300, 600, 900, 1200];
  const dividerX = padL + bandW * (data.restructureAfter + 1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Monthly leads with CPL overlay">
      {/* gridlines */}
      <g stroke="hsl(var(--border))" strokeWidth={1}>
        {gridYs.map((v) => (
          <line key={v} x1={padL} y1={yLeads(v)} x2={W - padR} y2={yLeads(v)} />
        ))}
      </g>
      {/* y labels */}
      <g fontFamily="JetBrains Mono, monospace" fontSize={11} fill="hsl(var(--muted-foreground))" textAnchor="end">
        {gridYs.slice().reverse().map((v) => (
          <text key={v} x={padL - 8} y={yLeads(v) + 4}>{v}</text>
        ))}
      </g>
      {/* restructure divider */}
      <line x1={dividerX} y1={padT} x2={dividerX} y2={padT + innerH} stroke="hsl(var(--accent))" strokeWidth={1.5} strokeDasharray="5 5" />
      <text x={dividerX + 7} y={padT} fontFamily="JetBrains Mono, monospace" fontSize={10.5} fill="hsl(var(--accent))" letterSpacing={1}>RESTRUCTURE LIVE</text>

      {/* bars */}
      {data.leads.map((v, i) => {
        const y = yLeads(v);
        const preRestructure = i <= data.restructureAfter;
        return (
          <rect
            key={i}
            x={xBand(i) - barW / 2}
            y={y}
            width={barW}
            height={padT + innerH - y}
            rx={3}
            fill={preRestructure ? "hsl(var(--muted-foreground) / 0.35)" : "hsl(var(--accent))"}
          />
        );
      })}
      {/* bar value labels */}
      <g fontFamily="JetBrains Mono, monospace" fontSize={11.5} fill="hsl(var(--foreground))" textAnchor="middle" fontWeight={500}>
        {data.leads.map((v, i) => (
          <text key={i} x={xBand(i)} y={yLeads(v) - 7}>{v.toLocaleString()}</text>
        ))}
      </g>

      {/* CPL line */}
      <polyline
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        points={data.cpl.map((v, i) => `${xBand(i)},${yCpl(v)}`).join(" ")}
      />
      <g fill="hsl(var(--primary))">
        {data.cpl.map((v, i) => (
          <circle key={i} cx={xBand(i)} cy={yCpl(v)} r={4} />
        ))}
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize={11} fill="hsl(var(--primary))" textAnchor="middle" fontWeight={500}>
        {data.cpl.map((v, i) => (
          <text key={i} x={xBand(i)} y={yCpl(v) - 10}>₹{v}</text>
        ))}
      </g>

      {/* x labels */}
      <g fontFamily="Inter, sans-serif" fontSize={12} fill="hsl(var(--muted-foreground))" textAnchor="middle">
        {data.months.map((m, i) => (
          <text key={m} x={xBand(i)} y={H - 12}>{m}</text>
        ))}
      </g>
    </svg>
  );
}

/* ---------------- ExtendedGoogle (Case Study 02) ---------------- */
type ExtendedGoogleCase = {
  caseNumber: string;
  tagline: string;
  eyebrow: string;
  role: string;
  scope: string;
  period: string;
  ledger: { metric: string; sub: string; before: string; after: string; delta: string }[];
  ledgerNote: string;
  statBand: { n: string; l: string }[];
  cplChart: { months: string[]; cpl: number[]; note: string };
  dualChart: { months: string[]; cpl: number[]; calls: number[]; note: string };
  table: { month: string; cost: string; calls: string; cpc: string; peak?: boolean }[];
  callouts: { n: string; title: string; desc: string }[];
  execution: string[];
  insights: string[];
  pullQuote: { text: string; emphasis: string; label: string };
  dataFootnote: string;
  clientFootnote: string;
};

function ExtendedGoogle({ c, ext }: { c: any; ext: ExtendedGoogleCase }) {
  return (
    <>
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground border-y border-border/60 py-4">
        <div>Performance Marketing · <span className="text-primary font-semibold">{ext.caseNumber}</span></div>
        <div>{ext.tagline}</div>
      </div>

      <div className="pt-10">
        <div className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">{ext.eyebrow}</div>
        <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-balance max-w-3xl">{c.title}</h1>
        <p className="mt-5 max-w-2xl text-muted-foreground text-base md:text-lg">{c.summary}</p>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-border/60">
          {[["Role", ext.role], ["Scope", ext.scope], ["Timeframe", ext.period]].map(([k, v]) => (
            <div key={k}>
              <div className="text-xs text-muted-foreground">{k}</div>
              <div className="mt-1 font-mono text-sm text-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Ledger */}
      <div className="mt-10 glass rounded-2xl overflow-hidden">
        <div className="hidden md:grid grid-cols-[1.3fr_1fr_1fr_0.9fr] font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground border-b border-border/60">
          <div className="px-5 py-4">Metric</div>
          <div className="px-5 py-4 text-destructive/90">Before</div>
          <div className="px-5 py-4 text-accent">After</div>
          <div className="px-5 py-4">Change</div>
        </div>
        {ext.ledger.map((r, i) => (
          <div key={i} className={`md:grid md:grid-cols-[1.3fr_1fr_1fr_0.9fr] md:items-center ${i < ext.ledger.length - 1 ? "border-b border-border/60" : ""} p-5 md:p-0`}>
            <div className="md:px-5 md:py-5">
              <div className="text-sm font-medium">{r.metric}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{r.sub}</div>
            </div>
            <div className="md:px-5 md:py-5 mt-3 md:mt-0">
              <div className="md:hidden text-[10px] uppercase tracking-wider text-muted-foreground">Before</div>
              <span className="font-mono text-lg text-destructive/90">{r.before}</span>
            </div>
            <div className="md:px-5 md:py-5 mt-2 md:mt-0">
              <div className="md:hidden text-[10px] uppercase tracking-wider text-muted-foreground">After</div>
              <span className="font-mono text-lg text-accent">{r.after}</span>
            </div>
            <div className="md:px-5 md:py-5 mt-3 md:mt-0">
              <span className="inline-block font-mono text-xs font-semibold text-accent bg-accent/10 border border-accent/20 rounded-full px-3 py-1.5">{r.delta}</span>
            </div>
          </div>
        ))}
        <div className="px-5 py-3 border-t border-dashed border-border/60 font-mono text-[11px] text-muted-foreground">{ext.ledgerNote}</div>
      </div>

      {/* Stat band */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-border/60 border border-border/60 rounded-2xl overflow-hidden">
        {ext.statBand.map((s, i) => (
          <div key={i} className="bg-card px-5 py-6">
            <div className="font-mono text-2xl font-semibold text-gradient">{s.n}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      {/* CPL Line Chart */}
      <section className="mt-14">
        <h2 className="text-2xl font-display font-semibold">Cost per call, month by month</h2>
        <p className="text-muted-foreground text-sm mt-1 max-w-2xl">Account 2, whole account. Held in a ₹650–1,900 band for nine months, then broke down sharply once tracking and structure were both fixed.</p>
        <div className="mt-6 glass rounded-2xl p-6 md:p-8">
          <h3 className="font-display font-semibold mb-4">Monthly cost per call</h3>
          <LineChart data={ext.cplChart} />
          <p className="text-xs text-muted-foreground mt-3 font-mono">{ext.cplChart.note}</p>
        </div>
      </section>

      {/* Dual chart */}
      <section className="mt-14">
        <h2 className="text-2xl font-display font-semibold">The reallocation effect</h2>
        <p className="text-muted-foreground text-sm mt-1 max-w-2xl">Cost per call (bars) and call volume (line) — the two didn't just both improve, they moved together, which is the harder result to get.</p>
        <div className="mt-6 glass rounded-2xl p-6 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="font-display font-semibold">Cost per call vs. call volume, Account 2</h3>
            <div className="flex gap-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><i className="inline-block h-2.5 w-2.5 rounded-sm bg-primary" />Cost per call (₹)</span>
              <span className="inline-flex items-center gap-2"><i className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />Call volume</span>
            </div>
          </div>
          <DualChart data={ext.dualChart} />
          <p className="text-xs text-muted-foreground mt-3">{ext.dualChart.note}</p>
        </div>
      </section>

      {/* Deep dive table */}
      <section className="mt-14">
        <h2 className="text-2xl font-display font-semibold">Account 2, month-wise deep dive</h2>
        <p className="text-muted-foreground text-sm mt-1 max-w-2xl">June was the peak — highest call volume of the period, at a cost per call 82% below March's high.</p>
        <div className="mt-6 glass rounded-2xl overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="border-b border-border/60">
                {["Month", "Cost", "Calls", "Cost / Call"].map((h) => (
                  <th key={h} className="text-left font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted-foreground px-5 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ext.table.map((r, i) => (
                <tr key={i} className={`border-b border-border/60 last:border-0 ${r.peak ? "bg-accent/10" : ""}`}>
                  <td className={`px-5 py-3.5 font-medium ${r.peak ? "text-accent" : "text-foreground"}`}>{r.month}</td>
                  <td className="px-5 py-3.5 font-mono text-muted-foreground">{r.cost}</td>
                  <td className="px-5 py-3.5 font-mono text-muted-foreground">{r.calls}</td>
                  <td className="px-5 py-3.5 font-mono text-muted-foreground">{r.cpc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Callouts */}
      <section className="mt-14">
        <h2 className="text-2xl font-display font-semibold">Three things worth flagging</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ext.callouts.map((co) => (
            <div key={co.title} className="glass rounded-xl p-5">
              <div className="font-mono text-xl font-semibold text-gradient mb-2">{co.n}</div>
              <h4 className="font-display font-semibold text-sm">{co.title}</h4>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{co.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What changed */}
      <section className="mt-14">
        <h2 className="text-2xl font-display font-semibold">What changed</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display font-semibold mb-3">What I did</h3>
            <ul>
              {ext.execution.map((e, i) => (
                <li key={i} className={`flex gap-3 py-2.5 text-sm ${i < ext.execution.length - 1 ? "border-b border-border/60" : ""}`}>
                  <span className="font-mono text-xs font-semibold text-accent shrink-0 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-muted-foreground">{bold(e)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display font-semibold mb-3">Insights</h3>
            <ul>
              {ext.insights.map((e, i) => (
                <li key={i} className={`flex gap-3 py-2.5 text-sm ${i < ext.insights.length - 1 ? "border-b border-border/60" : ""}`}>
                  <span className="font-mono text-xs font-semibold text-accent shrink-0 pt-0.5">→</span>
                  <span className="text-muted-foreground">{bold(e)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <div className="mt-12 rounded-2xl p-8 md:p-10 bg-gradient-primary/10 border border-border/60 glass-strong">
        <p className="font-display text-lg md:text-2xl font-medium leading-snug max-w-3xl">
          {ext.pullQuote.text.split(ext.pullQuote.emphasis).map((seg, i, arr) => (
            <span key={i}>
              {seg}
              {i < arr.length - 1 && <em className="not-italic text-gradient font-semibold">{ext.pullQuote.emphasis}</em>}
            </span>
          ))}
        </p>
        <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{ext.pullQuote.label}</div>
      </div>

      <div className="mt-8 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground border-t border-border/60 pt-5">
        <div>{ext.dataFootnote}</div>
        <div>{ext.clientFootnote}</div>
      </div>
    </>
  );
}

/* ---------------- Simple line chart (CPL over months) ---------------- */
function LineChart({ data }: { data: { months: string[]; cpl: number[]; note: string } }) {
  const W = 880, H = 300;
  const padL = 60, padR = 30, padT = 30, padB = 40;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const max = Math.max(...data.cpl) * 1.05;
  const min = 0;
  const n = data.months.length;
  const bandW = innerW / (n - 1);
  const x = (i: number) => padL + bandW * i;
  const y = (v: number) => padT + innerH - ((v - min) / (max - min)) * innerH;
  const gridN = 4;
  const gridYs = Array.from({ length: gridN + 1 }, (_, i) => Math.round((max / gridN) * i));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Monthly cost per call">
      <g stroke="hsl(var(--border))" strokeWidth={1}>
        {gridYs.map((v) => <line key={v} x1={padL} y1={y(v)} x2={W - padR} y2={y(v)} />)}
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize={11} fill="hsl(var(--muted-foreground))" textAnchor="end">
        {gridYs.map((v) => <text key={v} x={padL - 8} y={y(v) + 4}>₹{v.toLocaleString()}</text>)}
      </g>
      <polyline
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        points={data.cpl.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
      />
      <g fill="hsl(var(--accent))">
        {data.cpl.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={3.5} />)}
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize={10.5} fill="hsl(var(--foreground))" textAnchor="middle" fontWeight={500}>
        {data.cpl.map((v, i) => <text key={i} x={x(i)} y={y(v) - 10}>₹{v}</text>)}
      </g>
      <g fontFamily="Inter, sans-serif" fontSize={12} fill="hsl(var(--muted-foreground))" textAnchor="middle">
        {data.months.map((m, i) => <text key={m} x={x(i)} y={H - 12}>{m}</text>)}
      </g>
    </svg>
  );
}

/* ---------------- Dual chart: bars (CPL) + line (calls) ---------------- */
function DualChart({ data }: { data: { months: string[]; cpl: number[]; calls: number[]; note: string } }) {
  const W = 880, H = 340;
  const padL = 56, padR = 56, padT = 30, padB = 40;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const n = data.months.length;
  const bandW = innerW / n;
  const barW = Math.min(38, bandW * 0.5);
  const cplMax = Math.max(...data.cpl) * 1.05;
  const callsMax = Math.max(...data.calls) * 1.1;
  const yCpl = (v: number) => padT + innerH - (v / cplMax) * innerH;
  const yCalls = (v: number) => padT + innerH - (v / callsMax) * innerH;
  const xBand = (i: number) => padL + bandW * i + bandW / 2;
  const peakIdx = data.calls.indexOf(Math.max(...data.calls));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Cost per call bars with call volume line">
      <g stroke="hsl(var(--border))" strokeWidth={1}>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <line key={f} x1={padL} y1={padT + innerH * (1 - f)} x2={W - padR} y2={padT + innerH * (1 - f)} />
        ))}
      </g>
      {/* Left axis: CPL */}
      <g fontFamily="JetBrains Mono, monospace" fontSize={10} fill="hsl(var(--muted-foreground))" textAnchor="end">
        {[0, 0.5, 1].map((f) => (
          <text key={f} x={padL - 6} y={padT + innerH * (1 - f) + 3}>₹{Math.round(cplMax * f).toLocaleString()}</text>
        ))}
      </g>
      {/* Right axis: Calls */}
      <g fontFamily="JetBrains Mono, monospace" fontSize={10} fill="hsl(var(--muted-foreground))" textAnchor="start">
        {[0, 0.5, 1].map((f) => (
          <text key={f} x={W - padR + 6} y={padT + innerH * (1 - f) + 3}>{Math.round(callsMax * f).toLocaleString()}</text>
        ))}
      </g>
      {/* Bars */}
      {data.cpl.map((v, i) => {
        const yy = yCpl(v);
        return <rect key={i} x={xBand(i) - barW / 2} y={yy} width={barW} height={padT + innerH - yy} rx={3} fill="hsl(var(--primary))" opacity={0.85} />;
      })}
      {/* Line */}
      <polyline
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth={2.75}
        strokeLinejoin="round"
        strokeLinecap="round"
        points={data.calls.map((v, i) => `${xBand(i)},${yCalls(v)}`).join(" ")}
      />
      <g fill="hsl(var(--accent))">
        {data.calls.map((v, i) => (
          <circle key={i} cx={xBand(i)} cy={yCalls(v)} r={i === peakIdx ? 5 : 4} stroke={i === peakIdx ? "hsl(var(--card))" : undefined} strokeWidth={i === peakIdx ? 1.5 : 0} />
        ))}
      </g>
      <text x={xBand(peakIdx)} y={yCalls(data.calls[peakIdx]) - 12} fontFamily="JetBrains Mono, monospace" fontSize={11} fontWeight={600} textAnchor="middle" fill="hsl(var(--accent))">
        ★{data.calls[peakIdx].toLocaleString()}
      </text>
      {/* X labels */}
      <g fontFamily="Inter, sans-serif" fontSize={12} fill="hsl(var(--muted-foreground))" textAnchor="middle">
        {data.months.map((m, i) => <text key={m} x={xBand(i)} y={H - 12}>{m}</text>)}
      </g>
    </svg>
  );
}
