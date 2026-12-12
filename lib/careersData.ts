export type CareerDepartment =
  | "All"
  | "Engineering"
  | "SEO & Search"
  | "Performance Marketing";

export interface CareerJob {
  id: string;
  number: string;
  title: string;
  department: Exclude<CareerDepartment, "All">;
  type: string;
  location: string;
  timezone: string;
  experience: string;
  accentColor: string;
  lightAccentColor: string;
  summary: string;
  desc: string;
  stack: string[];
  responsibilities: string[];
  requirements: string[];
  employmentTypeSchema: "FULL_TIME" | "CONTRACTOR";
}

export interface CulturePillar {
  id: string;
  tag: string;
  title: string;
  desc: string;
  status: string;
  accentColor: string;
  lightAccentColor: string;
  iconName: "globe" | "zap" | "heart" | "shield";
}

export interface HiringStage {
  phase: string;
  duration: string;
  title: string;
  desc: string;
  highlights: string[];
  accentColor: string;
  lightAccentColor: string;
}

export const careerDepartments: readonly CareerDepartment[] = [
  "All",
  "Engineering",
  "SEO & Search",
  "Performance Marketing",
];

export interface SquadMetric {
  id: string;
  tag: string;
  value: string;
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  status: string;
  accent: string;
  lightAccent: string;
  iconName: "globe" | "layers" | "clock" | "award";
}

export const squadMetrics: readonly SquadMetric[] = [
  {
    id: "01",
    tag: "REMOTE",
    value: "100%",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Remote & Async",
    detail: "Work from anywhere with focused overlap",
    status: "EST · GMT · BST",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    iconName: "globe",
  },
  {
    id: "02",
    tag: "DELIVERY",
    value: "500+",
    from: 0,
    to: 500,
    suffix: "+",
    label: "Flagship Builds",
    detail: "Shipped for global clients across 25+ countries",
    status: "99.4% On-Time SLA",
    accent: "#00E5FF",
    lightAccent: "#087889",
    iconName: "layers",
  },
  {
    id: "03",
    tag: "VELOCITY",
    value: "< 72h",
    from: 0,
    to: 72,
    prefix: "< ",
    suffix: "h",
    label: "Hiring Feedback",
    detail: "Direct portfolio review by our principals",
    status: "Zero Ghosting Policy",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    iconName: "clock",
  },
  {
    id: "04",
    tag: "STANDARD",
    value: "Top 1%",
    from: 50,
    to: 1,
    prefix: "Top ",
    suffix: "%",
    label: "Engineering Bar",
    detail: "Senior-first squads with zero agency bloat",
    status: "Principal-Led Craft",
    accent: "#F59E0B",
    lightAccent: "#985600",
    iconName: "award",
  },
];

export const culturePillars: readonly CulturePillar[] = [
  {
    id: "01",
    tag: "REMOTE-FIRST",
    title: "100% Remote, Zero Borders",
    desc: "Work from anywhere on Earth. We optimize for deep focus, crisp async documentation, and measurable output — never performative desk hours.",
    status: "ASYNC OVERLAP · EST / GMT / BST",
    accentColor: "#6324FC",
    lightAccentColor: "#5220C6",
    iconName: "globe",
  },
  {
    id: "02",
    tag: "HIGH VELOCITY",
    title: "Elite Engineering Velocity",
    desc: "We keep teams lean, senior, and autonomous. Ship production Next.js architectures, forensic SEO systems, and campaigns without bureaucratic drag.",
    status: "SHIP DAILY · ZERO BLOAT",
    accentColor: "#00E5FF",
    lightAccentColor: "#087889",
    iconName: "zap",
  },
  {
    id: "03",
    tag: "CRAFT & GROWTH",
    title: "Dedicated Growth Budget",
    desc: "Sponsored books, technical courses, modern AI workflows, and industry conferences so every builder continuously sharpens their craft.",
    status: "CONTINUOUS MASTERY",
    accentColor: "#00FFA3",
    lightAccentColor: "#087C59",
    iconName: "heart",
  },
  {
    id: "04",
    tag: "OWNERSHIP",
    title: "Direct Principal Access",
    desc: "Collaborate directly with our founders and technical leads on high-impact client engagements — your architectural decisions ship straight to production.",
    status: "FLAT HIERARCHY · HIGH TRUST",
    accentColor: "#F59E0B",
    lightAccentColor: "#985600",
    iconName: "shield",
  },
];

export const careerJobs: readonly CareerJob[] = [
  {
    id: "senior-nextjs-developer",
    number: "01",
    title: "Senior Next.js Developer",
    department: "Engineering",
    type: "Full-Time · Remote",
    location: "Global (EST / GMT)",
    timezone: "4h overlap with GMT / EST",
    experience: "5+ Years Experience",
    accentColor: "#6324FC",
    lightAccentColor: "#5220C6",
    summary:
      "Architect high-concurrency Next.js App Router platforms, headless commerce builds, and sub-second web applications for global brands.",
    desc: "We are looking for a performance-obsessed Next.js architect to design and ship scalable headless architectures, bespoke design systems, and Core Web Vitals-verified production platforms for international enterprise clients.",
    stack: [
      "Next.js App Router",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Headless CMS",
      "Core Web Vitals",
    ],
    responsibilities: [
      "Architect and ship production Next.js & TypeScript codebases from brief to global edge launch",
      "Enforce 95+ Core Web Vitals, semantic HTML, WCAG accessibility, and zero-CLS layouts",
      "Integrate headless CMS platforms (Sanity, Contentful), Stripe, and enterprise REST/GraphQL APIs",
      "Review pull requests and establish reusable component patterns alongside our technical leads",
    ],
    requirements: [
      "5+ years hands-on React / Next.js production experience",
      "Deep expertise in Core Web Vitals, SSR/SSG caching, and bundle optimization",
      "Proven experience with Headless CMS (Sanity / Contentful) and modern TypeScript",
      "Strong portfolio of live production sites with clean UI craftsmanship",
    ],
    employmentTypeSchema: "FULL_TIME",
  },
  {
    id: "seo-strategist-technical",
    number: "02",
    title: "SEO Strategist (Technical)",
    department: "SEO & Search",
    type: "Full-Time · Remote",
    location: "UK / Europe",
    timezone: "GMT / CET aligned",
    experience: "4+ Years Experience",
    accentColor: "#00E5FF",
    lightAccentColor: "#087889",
    summary:
      "Lead forensic technical SEO audits, semantic entity architectures, and international search growth for B2B and e-commerce clients.",
    desc: "Lead technical SEO audits, indexation engineering, JSON-LD schema architecture, and semantic content roadmaps for high-intent B2B and e-commerce clients across Western and global markets.",
    stack: [
      "Technical SEO",
      "Search Console",
      "Ahrefs & Screaming Frog",
      "JSON-LD Schema",
      "Semantic Search",
      "GEO / AEO",
    ],
    responsibilities: [
      "Execute deep forensic crawl, indexation, log-file, and site-architecture audits",
      "Design semantic topical silos, internal linking graphs, and JSON-LD structured data specs",
      "Partner directly with Next.js engineers to ship SEO improvements directly in code",
      "Own monthly KPI reporting tied to qualified organic pipeline and revenue growth",
    ],
    requirements: [
      "Proven track record scaling organic revenue through Technical SEO",
      "Mastery of Google Search Console, Ahrefs, Screaming Frog, and GA4 / Looker Studio",
      "Strong understanding of Semantic Search, structured data, and AI search (GEO / AEO)",
      "Clear written communication for executive client briefs and developer tickets",
    ],
    employmentTypeSchema: "FULL_TIME",
  },
  {
    id: "performance-marketing-manager",
    number: "03",
    title: "Performance Marketing Manager",
    department: "Performance Marketing",
    type: "Contract · Remote",
    location: "US / Canada",
    timezone: "EST / PST aligned",
    experience: "4+ Years Experience",
    accentColor: "#00FFA3",
    lightAccentColor: "#087C59",
    summary:
      "Architect and optimize high-ROAS Google and Meta acquisition pipelines with server-side attribution and conversion testing.",
    desc: "Architect, launch, and continuously optimize capital-efficient Google Ads and Meta acquisition campaigns for global enterprise and B2B clients, backed by clean conversion tracking and landing-page CRO.",
    stack: [
      "Google Ads",
      "Meta Ads",
      "GA4 & GTM",
      "Conversion Tracking",
      "CRO Testing",
      "Attribution",
    ],
    responsibilities: [
      "Structure and scale high-intent search, shopping, and paid social acquisition funnels",
      "Audit and maintain accurate server-side conversion tracking, UTM hygiene, and attribution",
      "Run structured creative, audience, and landing-page split tests to lower CAC and lift ROAS",
      "Deliver clear weekly performance insights and capital allocation recommendations",
    ],
    requirements: [
      "Direct experience managing $50k+ monthly ad spend across Google & Meta",
      "Rigorous data-driven mindset focused on net ROAS, pipeline velocity, and CAC",
      "Hands-on expertise in conversion tracking (GTM, GA4, Enhanced Conversions, Meta CAPI)",
      "Track record collaborating with designers and copywriters on high-converting landing pages",
    ],
    employmentTypeSchema: "CONTRACTOR",
  },
];

export const hiringStages: readonly HiringStage[] = [
  {
    phase: "STEP 01",
    duration: "24 – 48 Hours",
    title: "Portfolio & Dossier Review",
    desc: "Every application is read directly by our founders and discipline leads — never filtered out by automated keyword bots.",
    highlights: [
      "Direct principal review of live links & case work",
      "Clear status update within 72 hours",
    ],
    accentColor: "#6324FC",
    lightAccentColor: "#5220C6",
  },
  {
    phase: "STEP 02",
    duration: "45 Min Call",
    title: "Craft & Architecture Deep-Dive",
    desc: "A focused technical or strategic conversation walking through real systems, audits, or campaigns you are proud of shipping.",
    highlights: [
      "Zero trivia or trick whiteboard questions",
      "Meet the lead you will actually build with",
    ],
    accentColor: "#00E5FF",
    lightAccentColor: "#087889",
  },
  {
    phase: "STEP 03",
    duration: "Async · Paid",
    title: "Paid Practical Challenge",
    desc: "A scoped, realistic mini-project modeled on real Injaazh work — completed async on your schedule and compensated fairly.",
    highlights: [
      "Compensated real-world benchmark task",
      "Evaluates clarity, speed, and craft quality",
    ],
    accentColor: "#00FFA3",
    lightAccentColor: "#087C59",
  },
  {
    phase: "STEP 04",
    duration: "Final Sign-Off",
    title: "Founder Alignment & Offer",
    desc: "We align on compensation, timezone rhythm, growth goals, and your first 90-day mission before welcoming you to the squad.",
    highlights: [
      "Transparent terms & onboarding roadmap",
      "Immediate integration into live client squads",
    ],
    accentColor: "#F59E0B",
    lightAccentColor: "#985600",
  },
];

export const careerFaqs = [
  {
    q: "What timezones do you hire from?",
    a: "Injaazh operates as a 100% remote, globally distributed collective serving clients across the US, UK, Canada, Australia, and the UAE. Most roles are open worldwide as long as you can maintain a reliable 3–4 hour daily collaboration overlap with the target region noted on the role.",
  },
  {
    q: "Is the practical assessment compensated?",
    a: "Yes. Whenever we ask finalists to complete a practical engineering, SEO, or marketing assessment, it is strictly scoped and fairly paid. We never use hiring assignments as free client work.",
  },
  {
    q: "How fast will I hear back after applying?",
    a: "Our leadership team reviews incoming dossiers continuously. You can expect a direct response within 72 business hours — whether we are moving forward to a deep-dive call or passing for the current cycle.",
  },
  {
    q: "How do squads collaborate day to day?",
    a: "We work async-first using clean specs, structured GitHub pull requests, Figma token libraries, and short focused syncs only when they unblock decisions. That leaves long uninterrupted blocks for deep creative and engineering work.",
  },
  {
    q: "Can I apply if my exact role is not listed right now?",
    a: "Absolutely. Many of our strongest collaborations started from speculative introductions. Use the speculative application button below to send your portfolio, GitHub, or case studies and tell us where you create outsized impact.",
  },
] as const;

export function getCareerJobBySlug(slug: string): CareerJob | undefined {
  const normalized = slug.trim().toLowerCase();
  return careerJobs.find((job) => job.id.toLowerCase() === normalized);
}

export function resolveCareerJob(roleOrSlug: string): CareerJob | undefined {
  const normalized = roleOrSlug.trim().toLowerCase();
  return careerJobs.find(
    (job) =>
      job.id.toLowerCase() === normalized ||
      job.title.toLowerCase() === normalized
  );
}

