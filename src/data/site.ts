const wixPoster = (id: string, w = 600, h = 600, ext = "jpg") =>
  `https://static.wixstatic.com/media/627f6c_${id}~mv2.${ext}/v1/fill/w_${w},h_${h},al_c,q_85/627f6c_${id}~mv2.${ext}`;

const wixReelThumb = (id: string) =>
  `https://static.wixstatic.com/media/627f6c_${id}f002.jpg/v1/fill/w_640,h_360,enc_auto/file.jpeg`;

const wixLogo = (id: string, ext = "jpeg") =>
  `https://static.wixstatic.com/media/627f6c_${id}~mv2.${ext}/v1/fill/w_400,h_400,al_c,q_85,enc_auto/logo.${ext}`;

export const site = {
  name: "Ganesh Nagaraj",
  shortName: "Ganesh",
  role: "Performance Marketing Specialist & MarTech Operator",
  tagline: "Full-Funnel Paid Media, Clean Attribution & Creative That Converts",
  email: "ganz25ganesh@gmail.com",
  linkedin: "https://linkedin.com/in/ganesh-nagaraj",
  location: "Chennai · Bengaluru · Open to On-site, Hybrid & Remote",
  availability: "Open to Full-Time Performance Marketing & Growth Roles",
  summary:
    "Performance Marketing Specialist with 2+ years of paid media leadership managing ₹10L–12L+/month in ad spend across Google Ads and Meta Ads, backed by 4 years of software & API engineering experience at Tech Mahindra. Proven ability to restructure messy ad accounts, lead a 17-member growth team across 10+ brands, and deliver audited outcomes — including 93 verified enquiries in 26 days, Meta CPL down 60% at 9.3× volume, and Google Ads cost-per-call down 73%.",
};

export const stats = [
  { value: "₹10L–12L/mo", label: "Active ad spend owned end-to-end" },
  { value: "▼ 60% CPL", label: "Meta Ads rebuild (92 → 857 leads/mo)" },
  { value: "▼ 73% Cost/Call", label: "Google Ads multi-account turnaround" },
  { value: "93 in 26d", label: "Verified, junk-free patient enquiries" },
];

export const brands = [
  "Healthcare & Fertility IVF",
  "Multi-Specialty Hospitals",
  "Jewellery & Finance",
  "F&B & Quick-Service Restaurants",
  "Clothing & Fashion",
  "Travel & Tourism",
  "Manufacturing B2B",
  "Beverage Distribution B2B",
  "Home & Lifestyle",
  "Food Delivery Apps",
  "Events & Photography",
];

export const recruiterSnapshot = {
  roleFit: [
    "Target roles: Performance Marketing Specialist, Paid Media Lead, or Growth Marketing Manager",
    "6+ years total experience: 2+ years in Paid Media & Growth + 4 years in API/Software Engineering at Tech Mahindra",
    "Player-coach ready: solo owner of ₹10–12L/mo hospital growth & former manager of a 17-person agency team",
    "Based in Chennai, India · Open to full-time on-site, hybrid, or remote opportunities",
  ],
  verifiedOutcomes: [
    "Meta Ads full-funnel rebuild: CPL cut 60% (₹321 → ₹127) while monthly leads scaled 9.3× (peak 1,132 @ ₹112)",
    "Google Ads 2-account rebuild: Cost per call cut 73% (~₹1,099 → ~₹298) while call volume rose 104%",
    "High-intent milestone: 93 verified, junk-free patient enquiries in 26 days on ₹5L spend (200–250 appts/mo sustained)",
    "Agency leadership (Weboin): Up to 28% CPA reduction & +35% qualified leads across 10+ multi-industry accounts",
  ],
};

export const caseStudies = [
  {
    slug: "meta-ads-fertility-full-funnel",
    title: "Rebuilt a flat Meta Ads account into a full-funnel system — CPL down 60%, lead volume up 9×",
    industry: "Healthcare · Fertility & IVF",
    metric: "CPL ▼ 60%",
    summary:
      "A fertility & IVF hospital in Chennai was running disconnected, always-on lead campaigns with rising costs. I restructured the account into a TOFU → MOFU → BOFU architecture across 3 ad accounts — and scaled spend while cost per lead fell.",
    challenge:
      "Legacy sprawl: 100+ overlapping ad-hoc campaigns across 3 ad accounts, no funnel logic, and rising CPL despite always-on spend. Optimization was firing on proxy clicks instead of real lead events.",
    strategy:
      "Archived the sprawl and rebuilt around a three-stage funnel. TOFU for authority + education, MOFU for warm retargeting, BOFU for instant-form and WhatsApp capture. Reweighted budget to the 25–44 core age band that drove 80% of leads.",
    tracking:
      "Rebuilt conversion tracking (Meta Pixel + GTM) so campaigns optimized on real lead events — form submits and WhatsApp conversation-started — not landing-page clicks.",
    optimization:
      "Weekly creative cadence anchored on patient-testimonial angles, which outperformed offer-led creative on both CTR and CPL. Scaled winning testimonial sets to 2,045 leads at ₹116 CPL.",
    platforms: ["Meta Ads", "WhatsApp Business", "Meta Pixel", "Google Tag Manager", "Ads Manager"],
    kpis: [
      { label: "CPL", value: "₹127" },
      { label: "CPL change", value: "▼ 60%" },
      { label: "Leads / mo", value: "857" },
      { label: "Peak month", value: "1,132 @ ₹112" },
    ],
    learnings:
      "Efficiency was structural, not spend-dependent. When budget was cut 60% in June, CPL held at ₹118 instead of reverting — proof the architecture, not the ad spend, was doing the work.",
    extended: {
      caseNumber: "Case Study 01",
      tagline: "Meta Ads · Healthcare Lead Gen",
      eyebrow: "Full-Funnel Restructure · Meta Ads",
      role: "Performance Marketing Specialist (In-House)",
      platform: "Meta Ads (FB + IG + WhatsApp)",
      budget: "₹14.5L+ · 3 ad accounts",
      period: "Aug 2025 – Jun 2026",
      ledger: [
        { metric: "Cost per lead", sub: "Instant-form leads, primary account", before: "₹321", after: "₹127", delta: "▼ 60%" },
        { metric: "Leads per month", sub: "Average monthly volume", before: "92", after: "857", delta: "▲ 9.3×" },
        { metric: "Link CTR", sub: "Click-through on lead campaigns", before: "0.34%", after: "0.64%", delta: "▲ 1.9×" },
        { metric: "Peak month", sub: "Best single-month performance", before: "—", after: "1,132 leads @ ₹112", delta: "Apr 2026" },
      ],
      ledgerNote:
        "Before = final 2 months of legacy structure · After = 5 months post-restructure. Same account, same offer, same market.",
      statBand: [
        { n: "7,800+", l: "Patient inquiries (form leads + WhatsApp)" },
        { n: "₹27", l: "Cost per WhatsApp conversation started" },
        { n: "84M+", l: "Impressions across 3 accounts" },
        { n: "₹116", l: "CPL on testimonial creative (2,045 leads)" },
      ],
      chart: {
        months: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        leads: [29, 154, 976, 1052, 1132, 766, 359],
        cpl: [235, 337, 116, 145, 112, 141, 118],
        restructureAfter: 1,
        note: "Primary account, instant-form lead campaigns. June reflects a planned budget reduction (−60% spend), yet CPL held at ₹118 — the efficiency gains were structural, not spend-dependent.",
      },
      funnel: [
        {
          tag: "TOFU",
          title: "Awareness & education",
          desc: "Fertility myths, symptoms, doctor authority and patient-story reels — building qualified reach at ₹6–15 CPM.",
        },
        {
          tag: "MOFU",
          title: "Warm retargeting",
          desc: "Video viewers and engagers pushed toward consultation content and website lead forms.",
        },
        {
          tag: "BOFU",
          title: "Capture",
          desc: "Instant forms, WhatsApp click-to-message and testimonial-led conversion campaigns for high-intent audiences.",
        },
      ],
      execution: [
        "Consolidated 100+ legacy campaigns across 3 ad accounts into an 8-campaign full-funnel structure with clear naming and budget roles.",
        "Shifted creative strategy to **patient testimonials** after testing — they became the top lead driver (2,045 leads at ₹116 CPL).",
        "Added a **WhatsApp click-to-message layer** for lower-friction inquiries — 2,250+ conversations started at ~₹27 each.",
        "Rebuilt conversion tracking (Pixel + GTM) so optimization ran on real lead events, not proxy clicks.",
      ],
      insights: [
        "**Testimonials beat offers.** Real patient stories outperformed discount-led creative on both CTR and CPL in a trust-sensitive category.",
        "**25–44 drove 80% of leads.** Budget was reweighted to the core age band, cutting waste on low-intent segments.",
        "**Warm audiences convert cheaper.** Funnel sequencing meant BOFU campaigns hit pre-educated users — CPL held even as spend scaled 2.5×.",
        "**Efficiency was structural.** When budget was cut 60% in June, CPL stayed at ₹118 instead of reverting.",
      ],
      pullQuote: {
        text: "Most accounts see CPL rise when spend scales. This one scaled monthly lead volume 9× while CPL fell 60% — because the fix was architecture, not budget.",
        emphasis: "rise",
        label: "Key takeaway",
      },
      dataFootnote: "Data: Meta Ads Manager exports, 3 ad accounts, Aug 2025 – Jun 2026.",
      clientFootnote: "Healthcare (Fertility & IVF), Chennai",
    },
  },
  {
    slug: "google-ads-healthcare-restructure",
    title: "Rebuilt two fragmented Google Ads accounts into one measurable system",
    industry: "Healthcare · Fertility & IVF",
    metric: "Cost/call ▼ 73%",
    summary:
      "A fertility & IVF hospital chain in Chennai was running two Google Ads accounts with overlapping, inconsistently-named campaigns — a long tail of them disapproved or policy-limited and quietly burning budget, with no consistent negative-keyword discipline and unreliable call tracking. I rebuilt the architecture, cleaned the keyword layer, fixed measurement, and scaled it back up deliberately.",
    challenge:
      "Two accounts with overlapping campaigns, disapproved/policy-limited ads burning spend, no negative-keyword discipline, and unreliable call tracking obscuring true performance.",
    strategy:
      "Consolidated and rebuilt account architecture, clustered keywords by intent, rebuilt negatives from scratch, then scaled deliberately once measurement was trustworthy.",
    tracking:
      "Repaired call tracking so lead volume was actually measurable, not just clicks and impressions. Cross-validated GMB call attribution against GA4.",
    optimization:
      "Reallocated spend to under-scaled channels (GMB, Performance Max) that were converting 7–10× more efficiently than Search.",
    platforms: ["Google Ads", "Performance Max", "Google Business Profile", "GA4", "Call Tracking"],
    kpis: [
      { label: "Avg. CPC (Acc 1)", value: "▼ 92%" },
      { label: "Cost/call (Acc 2)", value: "▼ 73%" },
      { label: "Monthly calls", value: "▲ 104%" },
      { label: "GMB efficiency", value: "10× cheaper" },
    ],
    learnings:
      "It wasn't Search underperforming — budget was concentrated in the wrong channel. Fixing visibility (tracking) came before claiming credit.",
    extendedGoogle: {
      caseNumber: "Case Study 02",
      tagline: "Google Ads · Healthcare Account Restructure",
      eyebrow: "Multi-Account Rebuild · Google Ads",
      role: "Performance Marketing Specialist (In-House)",
      scope: "2 accounts, full architecture rebuild",
      period: "11 months, Aug 2025 – Jun 2026",
      ledger: [
        { metric: "Avg. CPC", sub: "Account 1", before: "₹67.51", after: "~₹5.21", delta: "▼ 92%" },
        { metric: "CTR", sub: "Account 1", before: "4.65%", after: "~5.62%", delta: "▲ 21%" },
        { metric: "Cost per call", sub: "Account 2", before: "~₹1,099", after: "~₹298", delta: "▼ 73%" },
        { metric: "Monthly call volume", sub: "Account 2", before: "~854", after: "~1,741", delta: "▲ 104%" },
        { metric: "Active campaigns", sub: "Both accounts, combined", before: "20", after: "34", delta: "Rebuilt" },
      ],
      ledgerNote:
        "BEFORE = first month · AFTER = latest quarter avg (CPC/CTR) or latest 2-month avg (cost/call, volume)",
      statBand: [
        { n: "↓92%", l: "Avg. CPC — Account 1" },
        { n: "↓73%", l: "Cost per call — Account 2" },
        { n: "10×", l: "Cheaper per call via GMB" },
        { n: "7.2×", l: "Cheaper via Performance Max vs. Search" },
      ],
      cplChart: {
        months: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        cpl: [656, 877, 1314, 922, 1123, 1700, 458, 1923, 708, 247, 349],
        note: "Account 2, whole account. Held in a ₹650–1,900 band for nine months, then broke down sharply once tracking and structure were both fixed.",
      },
      dualChart: {
        months: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        cpl: [656, 877, 1314, 922, 1123, 1700, 458, 1923, 708, 247, 349],
        calls: [598, 1237, 609, 1296, 912, 474, 471, 312, 926, 1717, 1765],
        note: "May–Jun: cost per call fell to its lowest point in the same two months call volume hit its highest — the shift wasn't a trade-off.",
      },
      table: [
        { month: "Aug 2025", cost: "₹3.9L", calls: "598", cpc: "₹656" },
        { month: "Sep 2025", cost: "₹10.8L", calls: "1,237", cpc: "₹877" },
        { month: "Oct 2025", cost: "₹8.0L", calls: "609", cpc: "₹1,314" },
        { month: "Nov 2025", cost: "₹11.9L", calls: "1,296", cpc: "₹922" },
        { month: "Dec 2025", cost: "₹10.2L", calls: "912", cpc: "₹1,123" },
        { month: "Jan 2026", cost: "₹8.1L", calls: "474", cpc: "₹1,700" },
        { month: "Feb 2026", cost: "₹2.2L", calls: "471", cpc: "₹458" },
        { month: "Mar 2026", cost: "₹6.0L", calls: "312", cpc: "₹1,923" },
        { month: "Apr 2026", cost: "₹6.6L", calls: "926", cpc: "₹708" },
        { month: "May 2026", cost: "₹4.2L", calls: "1,717", cpc: "₹247" },
        { month: "Jun 2026 ★", cost: "₹6.2L", calls: "1,765", cpc: "₹349", peak: true },
      ],
      callouts: [
        {
          n: "10×",
          title: "GMB — the standout channel",
          desc: "Calls come straight from the Business Profile/Maps listing, no click cost involved. Cost per call: ₹157 vs. ₹1,601 for the rest of the account.",
        },
        {
          n: "4.9% → 19.9%",
          title: "Performance Max, compounding",
          desc: "Launched Feb 2026. CTR quadrupled by April, CPC fell from ₹3.26 to ₹1.24 over the same stretch.",
        },
        {
          n: "20 → 34",
          title: "Structure rebuilt, not just tuned",
          desc: "Combined active campaigns across both accounts — grown back only once negatives and measurement could support it.",
        },
      ],
      execution: [
        "**Audit & consolidate.** Mapped every campaign across both accounts, cut the ones quietly burning budget with no ads serving.",
        "**Cluster & build negatives.** Rebuilt the keyword layer into intent-based clusters and rebuilt negative lists from scratch.",
        "**Fix measurement.** Repaired call tracking so lead volume was actually measurable, not just clicks and impressions.",
        "**Scale deliberately.** Grew campaigns back up only once structure and negatives could support it without repeating the sprawl.",
      ],
      insights: [
        "**It wasn't Search underperforming.** Budget was concentrated in the wrong channel — GMB and Performance Max were converting at 7–10× the efficiency and hadn't been scaled.",
        "**Wins were only claimed once measurable.** Account 1's largest lead source was untracked through January — fixing visibility came before claiming credit.",
        "**GMB was cross-validated, not just asserted.** GA4 showed almost no GMB sessions — because those calls happen off-site, from the listing directly. Two sources agreeing once you know why they'd seem to disagree.",
      ],
      pullQuote: {
        text: "Cost per call didn't fall because spend dropped — call volume more than doubled in the same window. Cost and volume moved in the right direction together, which is the harder result to get.",
        emphasis: "more than doubled",
        label: "Key takeaway",
      },
      dataFootnote: "Google Ads & GA4 data, Aug 2025 – Jun 2026",
      clientFootnote: "Healthcare hospital chain, Chennai",
    },
  },
  {
    slug: "multi-brand-agency-growth-leadership",
    title: "Led a 17-member agency pod across 10+ multi-vertical brands — CPA down 28%, qualified leads up 35%",
    industry: "Agency Leadership · Multi-Vertical",
    metric: "CPA ▼ 28%",
    summary:
      "As Digital Marketing Manager at Weboin Technologies, I oversaw a 17-member team (4 full-time specialists + 13 interns) executing paid + organic growth across 10+ client brands in jewellery/finance, F&B, manufacturing B2B, fashion, and travel.",
    challenge:
      "Managing 10+ simultaneous accounts across vastly different verticals (B2B manufacturing, jewellery/finance, restaurants, fashion, travel) meant creative fatigue, inconsistent pixel setups, and uneven lead quality when campaigns lacked standardized QA.",
    strategy:
      "Standardized campaign naming, audience testing matrices, and weekly creative brief workflows across the 17-person pod. Paired paid acquisition (Meta + Google) with on-page/off-page SEO and short-form reel direction tailored to each vertical.",
    tracking:
      "Implemented custom conversion events in GTM, GA4, and Meta Pixel plus marketing automation workflows — improving cross-account tracking accuracy by 15% and unlocking clean retargeting pools.",
    optimization:
      "Ran structured A/B tests across ad posters, short-form reels, audience segments, and landing pages every week — reducing CPA by up to 28% and lifting qualified lead volume by 35% on flagship accounts.",
    platforms: [
      "Meta Ads Manager",
      "Google Ads",
      "GA4",
      "Google Tag Manager",
      "Looker Studio",
      "Semrush",
      "Adalysis",
    ],
    kpis: [
      { label: "CPA reduction", value: "▼ 28%" },
      { label: "Qualified leads", value: "▲ 35%" },
      { label: "Tracking accuracy", value: "+15%" },
      { label: "Team led", value: "17 members" },
    ],
    learnings:
      "Scaling a multi-account team comes down to repeatable systems: crisp creative briefs, verified conversion events before scaling spend, and tight weekly feedback loops between media buyers, designers, and client sales teams.",
  },
];

export type PosterSpan = "square" | "tall" | "wide";

export interface AdPoster {
  src: string;
  span: PosterSpan;
}

export const adPosters: AdPoster[] = [
  { src: wixPoster("8dc303ffbaa14762b0bc7369a9aada1d"), span: "square" },
  { src: wixPoster("46952c6667c84c30aa93d54042aeda96"), span: "square" },
  { src: wixPoster("cdcc490bf7364cad9a6e490494b78874", 500, 800), span: "tall" },
  { src: wixPoster("0d172458dfd8479192e295dd923ccdee", 600, 750), span: "tall" },
  { src: wixPoster("bac5d7c91d9a489789d4b3a0fc5eea8e", 600, 750), span: "tall" },
  { src: wixPoster("9b2511ebdf8c47969a74f4d60957715f", 600, 750), span: "tall" },
  { src: wixPoster("e54808572c8b4e76a504c9385853589b", 600, 750), span: "tall" },
  { src: wixPoster("ae5e73e3dc64423b84b6b63e20a4ace8", 900, 500), span: "wide" },
  { src: wixPoster("64224559b0bc446e88d7a646a81e0244", 600, 750), span: "tall" },
  { src: wixPoster("55fe83118da449a5ab99498a2853e927"), span: "square" },
  { src: wixPoster("9acf3273d9a84d5e9de4108dd16724b3", 600, 750), span: "tall" },
  { src: wixPoster("de7d6bdf18c84daeaf497531ef481a6e", 600, 750), span: "tall" },
  { src: wixPoster("4e1df8774cc14452b5ee0424fc2f2305", 600, 750), span: "tall" },
  { src: wixPoster("1390c267528a45cdbd0594f36be7319a", 600, 750), span: "tall" },
  { src: wixPoster("1a78ab5e85a84c2d9b1f93e4638f56ac", 600, 750), span: "tall" },
  { src: wixPoster("e8ce64d0663549768a8c041a5332ca0e"), span: "square" },
  { src: wixPoster("c07261926909486b86e406512982c55b", 600, 750), span: "tall" },
  { src: wixPoster("2a9441e0205f41b489e48b788b9f14b6", 600, 750), span: "tall" },
  { src: wixPoster("4b3edb5551c1465da5e81632d33000c4", 600, 750, "jpeg"), span: "tall" },
  { src: wixPoster("ee9d980563004ba484782b4e1d59177a", 600, 750), span: "tall" },
  { src: wixPoster("ba74e4aea2c74e898a80230b6bf9cbb1", 600, 750), span: "tall" },
  { src: wixPoster("4191be60ed9f44439fd5e7f95246302b"), span: "square" },
  { src: wixPoster("6e427f9560b5435899e6119de83301b7"), span: "square" },
  { src: wixPoster("b771928151534b1487d2aa534e063f00", 900, 500), span: "wide" },
];

export const adReels = [
  {
    thumb: wixReelThumb("3b477c44a82c4612ba9a44e2a522bd8a"),
    title: "Eat at Home — brand launch",
    duration: "0:14",
    brand: "Eat at Home",
  },
  {
    thumb: wixReelThumb("e029eb6ee9784d469464ee25182e2c91"),
    title: "Aarzoo milkshakes range",
    duration: "0:32",
    brand: "Aarzoo",
  },
  {
    thumb: wixReelThumb("c418b6a28f52446b95e6dbbda1866e9d"),
    title: "Sweet Sips juice varieties",
    duration: "0:30",
    brand: "Aarzoo",
  },
  {
    thumb: wixReelThumb("0a3104b6682340c5b5a0aa6c2cbe5346"),
    title: "F&B promo reel",
    duration: "0:26",
    brand: "Aarzoo",
  },
  {
    thumb: wixReelThumb("a07bbbb158db4c68814fa5bb5579c8e8"),
    title: "Menu highlights",
    duration: "0:26",
    brand: "Aarzoo",
  },
  {
    thumb: wixReelThumb("e1ba33fd2e23409ea374394daa9cfe37"),
    title: "Signature dishes",
    duration: "0:25",
    brand: "Aarzoo",
  },
  {
    thumb: wixReelThumb("3e725995f10d41608ff07e19f63ec5ee"),
    title: "Creamy Bliss dessert",
    duration: "0:22",
    brand: "Aarzoo",
  },
  {
    thumb: wixReelThumb("dfd113ae86424b649bb9785991a7a1d1"),
    title: "Sandwiches & rolls reinvented",
    duration: "0:16",
    brand: "Aarzoo",
  },
];

export const inHouseOps = [
  {
    industry: "Hospital / Healthcare",
    tag: "Organic — SEO, YouTube & Social",
    logo: wixLogo("0b9de299af14417ba1d644f0f561c1d1"),
    caseSlug: "meta-ads-fertility-full-funnel",
  },
  {
    industry: "Hospital / Healthcare",
    tag: "Inorganic — ₹10L–12L/mo Google + Meta Ads",
    logo: wixLogo("0b9de299af14417ba1d644f0f561c1d1"),
    caseSlug: "google-ads-healthcare-restructure",
  },
];

export const agencyBrands = [
  {
    industry: "Jewellery / Finance",
    period: "Jun 2024 — Jun 2025",
    logo: wixLogo("09c8352a7eee4f3797ec59b39a1cabbf", "jpg"),
  },
  {
    industry: "Photography / Event",
    period: "Jan 2025 — Jul 2025",
    logo: wixLogo("13dc49c6a15f49e3a421d1d66c8f54ce", "jpg"),
  },
  {
    industry: "Manufacturing — B2B",
    period: "May 2025 — Jul 2025",
    logo: wixLogo("8d3880f78d3e4528afce5a257dfc0084", "jpg"),
  },
  {
    industry: "Food / Festival",
    period: "March 2024",
    logo: wixLogo("1b3efabb9b1048b9aed8a061e2a7110b", "jpg"),
  },
  {
    industry: "Home / Accessories",
    period: "Sep 2024 — Oct 2024",
    logo: wixLogo("4150e32a691743efb83d8fda078ca796", "png"),
  },
  {
    industry: "Sweetshop / Restaurant",
    period: "Sep 2024 — Feb 2025",
    logo: wixLogo("5b7cd9db81004d19bc6793481b70cdfc", "jpg"),
  },
  {
    industry: "Food / App",
    period: "Jul 2024 — Sep 2024",
    logo: wixLogo("0fd1392d54674eba9df29f9a6904107d", "jpg"),
  },
  {
    industry: "Food / Desserts",
    period: "May 2024 — Dec 2024",
    logo: wixLogo("69f71c2cc0524c43974864135119c83a", "jpg"),
  },
  {
    industry: "Clothing / Fashion",
    period: "Jun 2025 — Present",
    logo: wixLogo("277a0ef4a2804711878b96e67085171f", "jpg"),
  },
  {
    industry: "Beverage / B2B",
    period: "Apr 2025 — Jun 2025",
    logo: wixLogo("566d157bfc934e34ac42d0ffff09ed57", "jpg"),
  },
  {
    industry: "Travel / Tourism",
    period: "Jan 2025 — Jul 2025",
    logo: wixLogo("6ea0e7748991461d96ebfdf55fe6f8b1"),
  },
];

export const timeline = [
  {
    period: "Aug 2025 — Present",
    role: "Performance Marketer",
    org: "Aakash Fertility Centre & Hospital (Dr. Kamaraj Hospitals Pvt Ltd)",
    points: [
      "Sole performance marketer managing ₹10L–12L/month in total ad spend (₹8–10L Google, ₹2L Meta) for a women-centric fertility hospital, driving new patient appointments through full-funnel lead generation.",
      "93 verified, junk-free enquiries in 26 days on a ₹5L budget — highest lead-quality milestone achieved to date.",
      "Consistently delivering 200–250 qualified appointments/month across Google, Meta, and aggregator campaigns.",
      "Managed the YouTube channel, achieving organic view growth without paid amplification.",
      "Directly liaised with Google and Meta SPOCs to resolve policy violations and account-level issues — ensuring zero campaign downtime.",
      "Collaborated with graphic designers using data-driven creative briefs based on audience insights and A/B test results.",
      "Own end-to-end campaign operations — budget allocation, bid strategy, audience segmentation, creative testing, and performance reporting to leadership.",
    ],
  },
  {
    period: "May 2024 — Jul 2025",
    role: "Digital Marketing Manager",
    org: "Weboin Technologies Pvt Ltd",
    points: [
      "Grew into a managerial role overseeing a team of 17 (4 full-time + 13 interns) while managing paid campaigns across 10+ client accounts spanning multiple industries.",
      "Managed and mentored a 17-member team — assigning campaigns, reviewing performance, and upskilling interns on Meta and Google Ads execution.",
      "Planned, executed, and optimized Meta and Google Ads campaigns; achieved up to 28% improvement in CPA through systematic A/B testing of creatives, audiences, and landing pages.",
      "Delivered 35% increase in qualified leads for key accounts through integrated campaign strategies aligned with sales and creative teams.",
      "Implemented custom conversion events and marketing automation workflows, improving tracking accuracy by 15% and enabling precise audience retargeting.",
      "Contributed to SEO (on-page and off-page), influencer outreach, and cross-functional collaboration with developers and designers.",
      "Reported weekly KPIs, ROI, and campaign insights to stakeholders across healthcare, real estate, F&B, travel, and e-commerce sectors.",
    ],
  },
  {
    period: "Oct 2023 — Apr 2024",
    role: "Skill Analysis & Upskilling",
    org: "Career Transition",
    points: [
      "Deliberate pivot from software engineering to performance marketing — intensive hands-on training across Google Ads, Meta Ads, GA4, Google Tag Manager, and conversion attribution.",
    ],
  },
  {
    period: "Jul 2021 — Oct 2023",
    role: "API Tester",
    org: "Tech Mahindra Pvt Ltd",
    points: [
      "Conducted functional and regression testing using SoapUI and Postman to validate API performance and reliability.",
      "Analyzed requirements and designed detailed test scenarios and test cases.",
      "Executed regression testing cycles to ensure zero regressions on existing production functionalities.",
      "Managed defect lifecycle including bug reporting, tracking, and mapping to respective scenarios.",
      "Delivered timely test reports and defect summaries to stakeholders and enterprise clients.",
      "Performed log validations across QC, UAT, Stage, and Production environments during deployments.",
    ],
  },
  {
    period: "Jul 2019 — Jun 2021",
    role: "API Support Specialist (Junior Software Engineer)",
    org: "Tech Mahindra Pvt Ltd",
    points: [
      "Managed end-to-end production issues, ensuring rapid root-cause resolution and minimal business impact.",
      "Investigated and debugged defects across enterprise workflows and API integrations.",
      "Analyzed XPDL workflows to identify bottlenecks and optimize API flow performance.",
      "Managed user privacy request flows across multiple AT&T products (CCPA, DDET OneTrust, SIDB).",
      "Monitored system health including databases, microservices, pods, and fabric performance.",
      "Coordinated with onshore engineering teams for issue resolution and data validation.",
    ],
  },
];

export const education = [
  {
    period: "Jul 2019 — Jun 2021",
    degree: "Master of Computer Applications (MCA)",
    school: "University of Madras (Distance Education)",
  },
  {
    period: "Jun 2016 — Apr 2019",
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Dhanraj Baid Jain College",
  },
];

export const resumeSkills = {
  Skills: [
    "Full-Funnel Paid Media Strategy",
    "Search Engine Marketing (SEM)",
    "Social Media Marketing & Management",
    "Conversion Tracking & Attribution",
    "A/B Creative & Funnel Testing",
    "Team Leadership & Mentoring",
    "Creative Briefing & Reel Direction",
  ],
  Tools: [
    "Google Ads",
    "Meta Ads Manager",
    "Meta Business Suite",
    "Google Analytics 4 (GA4)",
    "Google Tag Manager (GTM)",
    "Google Search Console",
    "Looker Studio (Data Studio)",
    "Google Business Profile",
    "YouTube Studio",
    "Semrush",
    "Adalysis",
    "Ubersuggest",
    "Askeva",
    "Superfone",
    "Canva",
    "Postman",
    "SoapUI",
    "Trello",
  ],
};

export const skills = {
  "Paid Media": [
    "Google Ads (Search, PMax, Display)",
    "Meta Ads (Facebook & Instagram)",
    "WhatsApp Click-to-Message Funnels",
    "Google Business Profile / Local Ads",
    "YouTube Ads & Organic Growth",
    "Bid & Budget Architecture",
    "Negative Keyword Systems",
  ],
  "Tracking & Analytics": [
    "Google Analytics 4 (GA4)",
    "Google Tag Manager (GTM)",
    "Meta Pixel & Custom Conversions",
    "Call Tracking & Superfone",
    "Looker Studio Dashboards",
    "Google Search Console",
    "Cross-Channel Attribution",
  ],
  "Creative & CRO": [
    "Data-Driven Creative Briefs",
    "Patient Testimonial & UGC Angles",
    "Short-Form Reel Scripting",
    "A/B Testing Matrices",
    "Landing Page Optimization",
    "Adalysis",
    "Canva",
  ],
  "MarTech & Engineering": [
    "Askeva WhatsApp Automation",
    "Semrush & Ubersuggest SEO",
    "API Debugging (Postman / SoapUI)",
    "Webhook & Payload Validation",
    "Production Log Diagnostics",
    "Policy & SPOC Escalation",
    "Trello & Agile Pod Ops",
  ],
};

export const certifications = [
  "Google Ads Search",
  "Google Ads Display",
  "Meta Blueprint Paid Media",
  "Google Analytics 4 (GA4)",
  "Google Tag Manager & Attribution",
];

export const industries = [
  "Healthcare & Fertility (IVF)",
  "Jewellery & Finance",
  "F&B & Quick-Service Restaurants",
  "Clothing & Fashion",
  "Manufacturing & Beverage B2B",
  "Travel & Tourism",
  "Home & Lifestyle",
  "Real Estate & Local Services",
];

export const recruiterFaqs = [
  {
    q: "What full-time roles are you targeting?",
    a: "Performance Marketing Specialist, Senior Paid Media Executive/Manager, or Growth Marketing Manager roles — either high-ownership IC (like my current in-house seat owning ₹10–12L/month end-to-end) or player-coach team lead.",
  },
  {
    q: "How does your 4-year Tech Mahindra engineering background help in marketing?",
    a: "Four years of API testing, production debugging, and log validation mean I never treat tracking as a black box. I configure GTM triggers, Meta Pixel events, WhatsApp/CRM webhooks, and call attribution cleanly — and verify data accuracy before scaling ad spend.",
  },
  {
    q: "Have you operated both in-house and in an agency leadership seat?",
    a: "Yes. At Weboin Technologies, I managed and mentored a 17-person team (4 full-time + 13 interns) across 10+ multi-vertical client accounts. Currently at Aakash Fertility Centre & Hospital, I operate as the sole in-house performance marketer owning ₹10L–12L/month in Google + Meta spend.",
  },
  {
    q: "Do you own creative direction as well as media buying?",
    a: "Yes — media buying and creative strategy work together. I write data-backed creative briefs, script short-form reels, and partner closely with graphic designers and video editors. You can browse 24+ ad posters and 8 reels on the Portfolio page.",
  },
  {
    q: "Where are you based and what work arrangements work for you?",
    a: "Based in Chennai, India — open to on-site, hybrid, or remote full-time roles across Chennai, Bengaluru, and remote-first teams.",
  },
];
