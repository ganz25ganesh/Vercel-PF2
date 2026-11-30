import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import SectionHeading from "@/components/site/SectionHeading";
import GlassCard from "@/components/site/GlassCard";
import { posts } from "@/data/site";

export default function Blog() {
  return (
    <>
      <Seo title="Blog — Gani" description="Notes on performance marketing, MarTech, and growth operations." path="/blog" />
      <section className="container-wide pt-16 md:pt-24">
        <SectionHeading
          eyebrow="Blog"
          title={<>Notes from <span className="text-gradient">the trenches.</span></>}
          subtitle="Short, useful essays for founders and operators."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`}>
              <GlassCard className="h-full flex flex-col">
                <div className="text-xs text-muted-foreground flex gap-3"><span>{p.date}</span><span>·</span><span>{p.read}</span></div>
                <h2 className="mt-3 text-xl font-semibold">{p.title}</h2>
                <p className="mt-2 text-muted-foreground flex-1">{p.excerpt}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary">Read <ArrowRight className="h-4 w-4" /></div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
