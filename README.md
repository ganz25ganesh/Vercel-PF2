# Gani — Performance Marketing & MarTech Portfolio (`Vercel-PF2`)

Dark & light mode portfolio built with **React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion**, featuring dual audience modes (**Recruiter View** & **Full Site View**).

## Highlights

- **Dual View Modes (`Recruiter` | `Full Site`)**:
  - **Recruiter Mode** *(default, or `?mode=recruiter`)*: Tailored for hiring managers and talent teams — highlights Role Fit, Audited Campaign Outcomes, Career Timeline, Printable/PDF Resume (`/resume`), and Recruiter FAQs while hiding freelance service packages.
  - **Full Site Mode** *(switchable in header/footer, or `?mode=full`)*: Preserves all sections including Freelance Services, Process, and Pricing tiers (`/services`).
- **Dark & Light Theme Toggle**: Persistent `dark` / `light` HSL theme system (`gani-theme`).
- **Deep-Dive Case Studies**: Interactive SVG charts, before/after ledgers, and monthly performance tables (`/case-studies/meta-ads-fertility-full-funnel`, `/case-studies/google-ads-healthcare-restructure`).
- **Centralized Content**: All profile details, stats, experience, case studies, skills, certifications, and FAQs live in `src/data/site.ts`.
- **Vercel-Ready SPA Routing**: Includes `vercel.json` rewrite rules and `npx tsx` sitemap generation.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
