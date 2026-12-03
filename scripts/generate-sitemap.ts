// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const staticRoutes: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/case-studies", changefreq: "monthly", priority: "0.95" },
  { path: "/portfolio", changefreq: "monthly", priority: "0.9" },
  { path: "/experience", changefreq: "monthly", priority: "0.85" },
  { path: "/resume", changefreq: "monthly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.75" },
  { path: "/contact", changefreq: "yearly", priority: "0.7" },
];

const caseStudySlugs = [
  "meta-ads-fertility-full-funnel",
  "google-ads-healthcare-restructure",
  "multi-brand-agency-growth-leadership",
];

const entries: SitemapEntry[] = [
  ...staticRoutes,
  ...caseStudySlugs.map((s) => ({
    path: `/case-studies/${s}`,
    changefreq: "monthly" as const,
    priority: "0.85",
  })),
];

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);
