import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";
import { posts } from "@/data/site";

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <div className="container-narrow py-24 text-center">
        <h1 className="text-3xl font-semibold">Post not found</h1>
        <Button asChild variant="hero" className="mt-6"><Link to="/blog">Back to blog</Link></Button>
      </div>
    );
  }
  return (
    <>
      <Seo
        title={`${post.title} — Gani`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        jsonLd={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, datePublished: post.date, author: { "@type": "Person", name: "Gani" } }}
      />
      <article className="container-narrow pt-12 md:pt-20 pb-16">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All posts
        </Link>
        <div className="mt-6 text-xs text-muted-foreground flex gap-3"><span>{post.date}</span><span>·</span><span>{post.read}</span></div>
        <h1 className="mt-3 text-4xl md:text-5xl font-display font-semibold tracking-tight text-balance">{post.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>

        <div className="mt-10 prose prose-invert max-w-none space-y-5 text-muted-foreground leading-relaxed">
          <p>This is a placeholder article body. Replace with the real content when you're ready — the layout, typography, and reading rhythm are already tuned for long-form.</p>
          <p>The philosophy of the blog is simple: publish what I'd share with a founder over a 20-minute call, and nothing else. No listicles. No SEO padding. Just the reasoning behind decisions that moved numbers.</p>
          <h2 className="text-2xl font-semibold text-foreground pt-4">A subheading</h2>
          <p>Body copy continues here. Feel free to swap in your real thoughts. Every post inherits the site's SEO baseline: canonical URL, OG tags, and JSON-LD Article schema, so search and social previews stay clean.</p>
        </div>
      </article>
    </>
  );
}
