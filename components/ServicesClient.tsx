"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { animate, motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowDown,
  Code2,
  Layout,
  Search,
  TrendingUp,
  PenTool,
  Compass,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Zap,
  Cpu,
  Gauge,
  Layers,
  Globe,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CardSpotlight } from "./ui/CardSpotlight";
import { useProjectModal } from "@/components/ProjectModalContext";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceFaq from "@/components/services/ServiceFaq";

interface SubServiceLink {
  label: string;
  href: string;
}

interface ServicePillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  filterCategory: "engineering" | "design" | "search" | "growth" | "strategy";
  desc: string;
  capabilities: string[];
  subServices: SubServiceLink[];
  metricValue: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  lightAccentColor: string;
  icon: typeof Code2;
}

const servicesData: readonly ServicePillar[] = [
  {
    id: "web-dev",
    number: "01",
    title: "Web Engineering & Headless Commerce",
    subtitle: "Next.js builds, Shopify storefronts & custom web apps",
    slug: "web-dev",
    category: "WEB ENGINEERING",
    filterCategory: "engineering",
    desc: "Slow themes cost you customers before they finish scrolling the first screen. Our engineers build custom Next.js sites, decoupled Shopify storefronts, and production web apps with clean TypeScript codebases your team can ship on for years.",
    capabilities: [
      "Next.js App Router & React",
      "Shopify Plus & Hydrogen",
      "Custom REST & GraphQL APIs",
      "Edge Caching & CDN Setup",
      "Headless CMS Migrations",
      "Core Web Vitals Tuning",
    ],
    subServices: [
      { label: "Next.js Architectures", href: "/services/web-dev/nextjs-architectures" },
      { label: "Headless Commerce", href: "/services/web-dev/headless-commerce" },
      { label: "Custom Web Apps", href: "/services/web-dev/custom-web-apps" },
    ],
    metricValue: "99 / 100",
    metricLabel: "Lighthouse score target on new builds",
    image: "/assets/services/web-dev.jpg",
    imageAlt: "Layered smoked glass and anodized black aluminum hardware representing high-speed web engineering",
    accentColor: "#6324FC",
    lightAccentColor: "#5220C6",
    icon: Code2,
  },
  {
    id: "ui-ux-design",
    number: "02",
    title: "Product Design & Design Systems",
    subtitle: "Interface design, Figma libraries & conversion UX",
    slug: "ui-ux-design",
    category: "PRODUCT & UI/UX",
    filterCategory: "design",
    desc: "Strong interfaces stay out of the user's way because every screen, state, and interaction has already been worked through. We design shared Figma component kits, clickable prototypes, and cleaner checkout or onboarding flows backed by real usability checks.",
    capabilities: [
      "Figma Token & Component Kits",
      "Interactive Prototypes",
      "Checkout & Funnel UX Fixes",
      "Motion & Micro-Interactions",
      "WCAG 2.1 AA Accessibility",
      "Responsive Web & Mobile UI",
    ],
    subServices: [
      { label: "Brand Identity", href: "/services/ui-ux-design/brand-identity" },
      { label: "Design Systems", href: "/services/ui-ux-design/design-systems" },
      { label: "Motion Graphics", href: "/services/ui-ux-design/motion-graphics" },
    ],
    metricValue: "60+",
    metricLabel: "Reusable components in a typical system",
    image: "/assets/services/ui-ux-design.jpg",
    imageAlt: "Modular frosted glass blocks and machined metal grid tiles representing structured UI design systems",
    accentColor: "#00E5FF",
    lightAccentColor: "#087889",
    icon: Layout,
  },
  {
    id: "seo",
    number: "03",
    title: "Technical SEO & AI Search Visibility",
    subtitle: "Site health audits, structured data & organic growth",
    slug: "seo",
    category: "SEARCH & GEO",
    filterCategory: "search",
    desc: "Most websites lose organic traffic to crawl traps, messy redirect chains, and weak page templates long before content becomes the issue. We fix the technical foundation, structure clean JSON-LD schema, and organize pages so both Google and AI search engines surface your brand.",
    capabilities: [
      "Crawl & Indexation Audits",
      "Structured Data (JSON-LD)",
      "AI Search & GEO Readiness",
      "Keyword & Topic Architecture",
      "Multi-Region Hreflang Setup",
      "Migration Traffic Protection",
    ],
    subServices: [
      { label: "Technical Audits", href: "/services/seo/technical-audits" },
      { label: "Keyword Strategy", href: "/services/seo/keyword-strategy" },
      { label: "Local Rankings", href: "/services/seo/local-rankings" },
    ],
    metricValue: "+240%",
    metricLabel: "Median organic growth across 12-month retainers",
    image: "/assets/services/seo.jpg",
    imageAlt: "Optical prism focusing emerald light across ascending basalt steps representing technical SEO clarity",
    accentColor: "#00FFA3",
    lightAccentColor: "#087C59",
    icon: Search,
  },
  {
    id: "marketing",
    number: "04",
    title: "Performance Marketing & Conversion CRO",
    subtitle: "Search ads, landing pages & structured A/B testing",
    slug: "marketing",
    category: "PAID ACQUISITION",
    filterCategory: "growth",
    desc: "Buying clicks is simple; turning ad budget into profitable customers takes tight targeting, accurate tracking, and sharper landing pages. We run disciplined Google and Meta campaigns alongside ongoing A/B tests so acquisition costs come down as volume grows.",
    capabilities: [
      "Google Search & Shopping Ads",
      "Paid Social & Retargeting",
      "Landing Page A/B Testing",
      "Server-Side Conversion Tracking",
      "B2B Lead Funnel Setup",
      "CRM & Lifecycle Automation",
    ],
    subServices: [
      { label: "PPC Campaigns", href: "/services/marketing/ppc-campaigns" },
      { label: "Growth Automation", href: "/services/marketing/growth-automation" },
      { label: "Conversion Optimization", href: "/services/marketing/conversion-optimization" },
    ],
    metricValue: "3.8x",
    metricLabel: "Average return on ad spend on active accounts",
    image: "/assets/services/marketing.jpg",
    imageAlt: "Ascending obsidian and brushed brass pillars representing measurable paid acquisition growth",
    accentColor: "#F59E0B",
    lightAccentColor: "#985600",
    icon: TrendingUp,
  },
  {
    id: "content",
    number: "05",
    title: "Editorial Content & Conversion Copy",
    subtitle: "Product messaging, research guides & SEO writing",
    slug: "content",
    category: "EDITORIAL & COPY",
    filterCategory: "growth",
    desc: "Buyers spot generic filler in seconds and close the tab. Our writers talk directly with your internal experts to craft clear product pages, practical buyer guides, and real customer case studies that answer hard questions and earn organic links.",
    capabilities: [
      "Website & Landing Page Copy",
      "In-Depth Buyer Guides",
      "Product Positioning & Voice",
      "Customer Case Studies",
      "Topic Cluster Editorial Plans",
      "Executive Articles & Briefs",
    ],
    subServices: [
      { label: "Editorial Writing", href: "/services/content/editorial-writing" },
      { label: "Brand Narrative", href: "/services/content/brand-narrative" },
      { label: "Copywriting", href: "/services/content/copywriting" },
    ],
    metricValue: "100%",
    metricLabel: "Human-researched and subject-expert reviewed",
    image: "/assets/services/content.jpg",
    imageAlt: "Matte black hardcover volumes with a machined fountain pen and crystal prism representing editorial craft",
    accentColor: "#EC4899",
    lightAccentColor: "#BE185D",
    icon: PenTool,
  },
  {
    id: "strategy",
    number: "06",
    title: "Technical Audits & Digital Strategy",
    subtitle: "Stack reviews, replatform plans & analytics roadmaps",
    slug: "strategy",
    category: "ADVISORY & AUDITS",
    filterCategory: "strategy",
    desc: "Before putting real budget into a rebuild or replatform, your leadership team needs straight numbers and a realistic sequence of work. We review your codebase, tracking setup, and UX drop-offs, then deliver a prioritized roadmap your engineers can act on immediately.",
    capabilities: [
      "Codebase & Stack Reviews",
      "Replatform & Migration Plans",
      "Analytics & BI Instrumentation",
      "UX & Funnel Diagnostics",
      "Security & Performance Checks",
      "Vendor & Tool Selection",
    ],
    subServices: [
      { label: "Digital Transformation", href: "/services/strategy/digital-transformation" },
      { label: "Business Intelligence", href: "/services/strategy/business-intelligence" },
      { label: "UX Audits", href: "/services/strategy/ux-audits" },
    ],
    metricValue: "5 Days",
    metricLabel: "Typical turnaround for a full written audit",
    image: "/assets/services/strategy.jpg",
    imageAlt: "Precision steel and frosted glass structural wireframe representing technical audits and strategy",
    accentColor: "#8B5CF6",
    lightAccentColor: "#6D28D9",
    icon: Compass,
  },
];

type FilterTabId = "all" | ServicePillar["filterCategory"];

const filterTabs: readonly { id: FilterTabId; label: string }[] = [
  { id: "all", label: "All Practices" },
  { id: "engineering", label: "Web Engineering" },
  { id: "design", label: "Product & UI/UX" },
  { id: "search", label: "Technical SEO" },
  { id: "growth", label: "Growth & Content" },
  { id: "strategy", label: "Strategy & Audits" },
];

interface ServiceMetric {
  id: string;
  tag: string;
  from: number;
  to: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail: string;
  status: string;
  accent: string;
  lightAccent: string;
  icon: typeof Layers;
}

const serviceMetrics: readonly ServiceMetric[] = [
  {
    id: "01",
    tag: "PRACTICES",
    from: 0,
    to: 6,
    label: "Core Practices",
    detail: "Engineering, product design, search, content, paid media, and audits under one roof",
    status: "In-House Senior Teams",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Layers,
  },
  {
    id: "02",
    tag: "TRACKS",
    from: 0,
    to: 18,
    suffix: "+",
    label: "Focused Specialties",
    detail: "Clear scopes for migrations, rebuilds, technical audits, and growth sprints",
    status: "Milestone & Retainer",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Code2,
  },
  {
    id: "03",
    tag: "SPEED",
    from: 0,
    to: 99,
    suffix: "+",
    label: "PageSpeed Target",
    detail: "Clean bundles, edge caching, and strict Core Web Vitals checks before go-live",
    status: "Measured Pre-Launch",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Gauge,
  },
  {
    id: "04",
    tag: "RETURNS",
    from: 0,
    to: 3.8,
    decimals: 1,
    suffix: "x",
    label: "Avg. Paid ROAS",
    detail: "Tracked directly against qualified leads, pipeline value, and repeat orders",
    status: "Revenue Accountable",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: TrendingUp,
  },
];

const deliveryPhases = [
  {
    phase: "PHASE 01",
    title: "Discovery & Technical Audit",
    duration: "Week 1 – 2",
    desc: "We inspect your current codebase, search health, analytics setup, and user drop-offs so everyone agrees on what needs fixing first before build work begins.",
    deliverables: [
      "Technical & UX Findings Report",
      "Search & Competitor Baseline",
      "Prioritized Sprint Plan & Scope",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    phase: "PHASE 02",
    title: "Design Systems & Prototyping",
    duration: "Week 3 – 4",
    desc: "We turn the plan into clickable prototypes, reusable Figma components, and clear page architecture so your team can review real screens early.",
    deliverables: [
      "Figma Component & Token Kit",
      "Clickable Page Prototypes",
      "URL, Schema & Content Map",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    phase: "PHASE 03",
    title: "Engineering & QA Sprints",
    duration: "Week 5 – 8",
    desc: "Weekly builds pushed to live staging links with clean Next.js code, CMS and API integrations, automated speed checks, and cross-device QA.",
    deliverables: [
      "Production Next.js Build",
      "CMS, Payments & API Hooks",
      "Core Web Vitals & QA Sign-Off",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    phase: "PHASE 04",
    title: "Launch, Search & Iteration",
    duration: "Week 9+",
    desc: "Shipping is just the starting line. We monitor live vitals, publish planned search and editorial pages, and run steady conversion tests based on real traffic.",
    deliverables: [
      "Post-Launch Vitals Monitoring",
      "Editorial & Search Rollout",
      "Monthly CRO & Growth Reporting",
    ],
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
] as const;

const techStack = [
  { name: "Next.js 16", category: "Core Framework", accent: "#6324FC", lightAccent: "#5220C6" },
  { name: "React 19", category: "Frontend Engine", accent: "#00E5FF", lightAccent: "#087889" },
  { name: "TypeScript", category: "Type Safety", accent: "#3B82F6", lightAccent: "#1D4ED8" },
  { name: "Tailwind CSS", category: "Styling System", accent: "#00FFA3", lightAccent: "#087C59" },
  { name: "Framer Motion", category: "Micro-Interactions", accent: "#FF2D55", lightAccent: "#BE123C" },
  { name: "Three.js / WebGL", category: "3D & Canvas", accent: "#F59E0B", lightAccent: "#985600" },
  { name: "Shopify Plus", category: "Headless Commerce", accent: "#96BF48", lightAccent: "#4D7C0F" },
  { name: "Vercel Edge", category: "Edge Cloud Runtime", accent: "#E2E8F0", lightAccent: "#0F172A" },
  { name: "PostgreSQL", category: "Database Pipeline", accent: "#60A5FA", lightAccent: "#1E40AF" },
  { name: "Sanity & Headless", category: "Content Platform", accent: "#F03E2F", lightAccent: "#B91C1C" },
  { name: "Google Cloud", category: "Infrastructure", accent: "#4285F4", lightAccent: "#1D4ED8" },
  { name: "Ahrefs & Semrush", category: "Search Intelligence", accent: "#FF5C35", lightAccent: "#C2410C" },
] as const;

const serviceFaqs = [
  {
    q: "How do engagements work — fixed milestone or monthly retainer?",
    a: "We work both ways depending on the job. Website rebuilds, web apps, and platform migrations run on fixed-scope milestones with clear deliverables, while ongoing SEO, content, paid media, and CRO run on flexible monthly retainers.",
  },
  {
    q: "Can we hire Injaazh for a single practice like Technical SEO or UI/UX?",
    a: "Yes. Many clients bring us in for one specific need — like fixing technical SEO before a migration or building a Figma design system — and our team plugs directly into your Slack, Linear, or Jira workflow.",
  },
  {
    q: "Who owns the source code, design files, and written content?",
    a: "You own 100% of everything we produce. Every Git repository, Figma library, ad account, and published article stays under your organization's accounts from day one.",
  },
  {
    q: "How soon can we get started after sending a brief?",
    a: "A senior lead reviews every inquiry within 24 hours, signs a mutual NDA if required, and can usually kick off discovery and sprint planning within 3 to 5 business days.",
  },
] as const;

function AnimatedServiceCounter({
  from,
  to,
  decimals = 0,
  suffix = "",
  duration = 2,
}: {
  from: number;
  to: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  useEffect(() => {
    if (!isInView) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(from, to, {
      duration: reduceMotion ? 0 : duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        if (decimals > 0) {
          const factor = Math.pow(10, decimals);
          setValue(Math.round(latest * factor) / factor);
        } else {
          setValue(Math.round(latest));
        }
      },
    });

    return () => controls.stop();
  }, [from, to, decimals, duration, isInView]);

  const formattedTarget = decimals > 0 ? to.toFixed(decimals) : to.toLocaleString();
  const formattedCurrent = decimals > 0 ? value.toFixed(decimals) : value.toLocaleString();

  return (
    <span ref={ref} aria-label={`${formattedTarget}${suffix}`} className="tabular-nums">
      <span aria-hidden="true">
        {formattedCurrent}
        {suffix}
      </span>
    </span>
  );
}

function ServiceMetricCard({ metric, idx }: { metric: ServiceMetric; idx: number }) {
  const Icon = metric.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <CardSpotlight
        color={metric.accent}
        elevation="lift"
        className="h-full rounded-3xl bg-white dark:bg-[#0A0A0E] dark:bg-gradient-to-b dark:from-white/[0.04] dark:to-white/[0.01] border border-black/10 dark:border-white/[0.08] p-6 shadow-sm dark:shadow-2xl flex flex-col justify-between"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 motion-safe:group-hover:scale-110 shadow-xs"
              style={{
                backgroundColor: `${metric.accent}15`,
                border: `1px solid ${metric.accent}35`,
              }}
            >
              <Icon
                aria-hidden="true"
                className="w-5 h-5 text-[color:var(--sm-icon-light)] dark:text-[color:var(--sm-icon-dark)]"
                style={
                  {
                    "--sm-icon-light": metric.lightAccent,
                    "--sm-icon-dark": metric.accent,
                  } as CSSProperties
                }
              />
            </div>

            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55 group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors">
              {metric.id} {"//"} {metric.tag}
            </span>
          </div>

          <div
            className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--sm-val-light)] dark:text-[color:var(--sm-val-dark)] mb-2 leading-none"
            style={
              {
                "--sm-val-light": metric.lightAccent,
                "--sm-val-dark": metric.accent,
              } as CSSProperties
            }
          >
            <AnimatedServiceCounter
              from={metric.from}
              to={metric.to}
              decimals={metric.decimals}
              suffix={metric.suffix}
            />
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 dark:text-white mb-1.5">
            {metric.label}
          </div>
          <p className="font-sans text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 leading-relaxed">
            {metric.detail}
          </p>
        </div>

        <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--sm-st-light)] dark:text-[color:var(--sm-st-dark)]"
            style={
              {
                "--sm-st-light": metric.lightAccent,
                "--sm-st-dark": metric.accent,
              } as CSSProperties
            }
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0"
              style={{ backgroundColor: metric.accent }}
            />
            {metric.status}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="w-4 h-4 text-neutral-400 dark:text-white/25 group-hover:text-neutral-900 dark:group-hover:text-white motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 shrink-0"
          />
        </div>
      </CardSpotlight>
    </motion.div>
  );
}

export default function ServicesClient() {
  const { openModal } = useProjectModal();
  const [activeFilter, setActiveFilter] = useState<FilterTabId>("all");

  const filterCounts = useMemo(() => {
    const counts: Record<FilterTabId, number> = {
      all: servicesData.length,
      engineering: 0,
      design: 0,
      search: 0,
      growth: 0,
      strategy: 0,
    };

    for (const svc of servicesData) {
      counts[svc.filterCategory] += 1;
    }

    return counts;
  }, []);

  const filteredServices = useMemo(
    () =>
      activeFilter === "all"
        ? servicesData
        : servicesData.filter((svc) => svc.filterCategory === activeFilter),
    [activeFilter]
  );

  function scrollToPillars(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const section = document.getElementById("capability-pillars");
    if (!section) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* ========================================================
            1. CINEMATIC HERO & CAPABILITY TELEMETRY
            ======================================================== */}
        <section
          aria-labelledby="services-hero-title"
          className="relative w-full pt-32 sm:pt-36 md:pt-44 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          {/* Architectural Grid + GPU-Accelerated Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[720px] h-[720px] bg-[radial-gradient(circle,rgba(99,36,252,0.16)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.22)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.11)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Eyebrow Kicker */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs sm:text-[14px] tracking-[0.25em] sm:tracking-[0.38em] uppercase text-neutral-600 dark:text-white/55 mb-6">
              <span className="w-2 h-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC] motion-safe:animate-pulse" />
              <span>WHAT WE BUILD AT INJAAZH</span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-neutral-300 dark:text-white/20"
              >
                •
              </span>
              <span className="text-[#5220C6] dark:text-[#00E5FF] font-semibold">
                {servicesData.length} CORE PRACTICES
              </span>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-12 md:mb-16">
              <h1
                id="services-hero-title"
                className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
              >
                CRAFTED TO <br />
                <span className="text-[#6324FC] italic drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                  SHIP.
                </span>
                <span className="stroke-text opacity-95">SCALE.</span>
              </h1>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/75 text-base sm:text-lg leading-relaxed">
                  From Next.js storefronts and Figma design systems to technical
                  SEO and paid acquisition, our senior teams handle the real
                  engineering and growth work behind ambitious brands across the
                  US, UK, Europe, and Australia.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Direct Senior Teams
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Weekly Staging Builds
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Full IP Ownership
                  </span>
                </div>
              </div>
            </div>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <ServiceAuditCta onClick={() => openModal()}>
                Start a Project
              </ServiceAuditCta>

              <a
                href="#capability-pillars"
                onClick={scrollToPillars}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Browse 6 Practices</span>
                <ArrowDown aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card Capability Telemetry Strip with Animated Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              {serviceMetrics.map((metric, idx) => (
                <ServiceMetricCard key={metric.id} metric={metric} idx={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            2. FLAGSHIP ARCHITECTURAL PILLARS (Filterable Bento Showcase)
            ======================================================== */}
        <section
          id="capability-pillars"
          aria-labelledby="capability-pillars-heading"
          className="relative w-full py-20 md:py-28 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    SERVICE DIRECTORY // 18 FOCUSED TRACKS
                  </span>
                </div>

                <h2
                  id="capability-pillars-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  CORE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    PRACTICES.
                  </span>
                </h2>
              </div>

              <div
                role="status"
                className="font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 uppercase tracking-wider"
              >
                Showing {filteredServices.length} of {servicesData.length} practices
              </div>
            </div>

            {/* Interactive Capability Filter Toolbar */}
            <div className="rounded-3xl bg-white/90 dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-4 sm:p-5 mb-10 shadow-sm dark:shadow-none">
              <div
                role="group"
                aria-label="Filter services by discipline"
                className="flex flex-wrap items-center gap-2"
              >
                {filterTabs.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full font-mono text-xs sm:text-[13px] uppercase tracking-wider border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                        isActive
                          ? "bg-[#6324FC] text-white border-[#6324FC] shadow-[0_0_20px_rgba(99,36,252,0.35)]"
                          : "bg-[#F5F5F0] dark:bg-white/[0.03] text-neutral-700 dark:text-white/65 border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-neutral-900 dark:hover:text-white"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-black/5 dark:bg-white/10 text-neutral-600 dark:text-white/55"
                        }`}
                      >
                        {filterCounts[tab.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pillar Showcase Stack */}
            <div className="flex flex-col gap-8 md:gap-10">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((svc, idx) => {
                  const Icon = svc.icon;
                  return (
                    <motion.div
                      key={svc.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.5, delay: idx * 0.04 }}
                    >
                      <CardSpotlight
                        color={svc.accentColor}
                        elevation="lift"
                        className="rounded-3xl border border-black/10 bg-white p-6 sm:p-9 lg:p-12 shadow-lg focus-within:ring-2 focus-within:ring-[#6324FC]/50 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:shadow-2xl"
                      >
                        {/* Top Shimmer Light Sweep */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                        />

                        <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-between gap-10 lg:gap-14">
                          {/* Left Column: Details, Sub-Services & Capabilities */}
                          <div className="w-full lg:w-[58%] flex flex-col justify-between">
                            <div>
                              {/* Top Meta Line */}
                              <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span
                                  className="font-mono text-sm font-bold tracking-widest text-[color:var(--svc-light)] dark:text-[color:var(--svc-dark)]"
                                  style={
                                    {
                                      "--svc-light": svc.lightAccentColor,
                                      "--svc-dark": svc.accentColor,
                                    } as CSSProperties
                                  }
                                >
                                  {"// "}
                                  {svc.number}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="text-neutral-300 dark:text-white/20 text-xs"
                                >
                                  •
                                </span>
                                <span
                                  className="font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border font-semibold text-[color:var(--cat-light)] dark:text-[color:var(--cat-dark)]"
                                  style={
                                    {
                                      backgroundColor: `${svc.accentColor}14`,
                                      borderColor: `${svc.accentColor}38`,
                                      "--cat-light": svc.lightAccentColor,
                                      "--cat-dark": svc.accentColor,
                                    } as CSSProperties
                                  }
                                >
                                  {svc.category}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="hidden sm:inline text-neutral-300 dark:text-white/20 text-xs"
                                >
                                  •
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-600 dark:text-white/55">
                                  <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                                  IN-HOUSE TEAM
                                </span>
                              </div>

                              {/* Service Title */}
                              <h3 className="font-heading normal-case text-3xl sm:text-4xl md:text-5xl text-neutral-900 dark:text-white font-semibold tracking-tight mb-2 leading-[1.02]">
                                <Link
                                  href={`/services/${svc.slug}`}
                                  className="normal-case hover:text-[#6324FC] dark:hover:text-[#C4B5FD] transition-colors"
                                >
                                  {svc.title}
                                </Link>
                              </h3>

                              {/* Subtitle */}
                              <div
                                className="font-mono text-xs sm:text-[13px] uppercase tracking-wider mb-4 font-semibold text-[color:var(--sub-light)] dark:text-[color:var(--sub-dark)]"
                                style={
                                  {
                                    "--sub-light": svc.lightAccentColor,
                                    "--sub-dark": svc.accentColor,
                                  } as CSSProperties
                                }
                              >
                                {svc.subtitle}
                              </div>

                              {/* Editorial Description */}
                              <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-600 dark:text-white/75 leading-relaxed mb-6">
                                {svc.desc}
                              </p>

                              {/* Direct Sub-Services Quick Links */}
                              <div className="mb-6">
                                <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-500 dark:text-white/45 mb-2.5">
                                  SPECIALIZED TRACKS:
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {svc.subServices.map((sub) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className="normal-case inline-flex min-h-9 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-medium text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors group/sub"
                                    >
                                      <span>{sub.label}</span>
                                      <ArrowUpRight
                                        aria-hidden="true"
                                        className="w-3.5 h-3.5 opacity-60 group-hover/sub:opacity-100 motion-safe:transition-transform motion-safe:group-hover/sub:translate-x-0.5 motion-safe:group-hover/sub:-translate-y-0.5"
                                      />
                                    </Link>
                                  ))}
                                </div>
                              </div>

                              {/* Capabilities Chips */}
                              <div className="mb-8">
                                <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-500 dark:text-white/45 mb-2.5">
                                  WHAT&apos;S INCLUDED:
                                </div>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                  {svc.capabilities.map((cap) => (
                                    <span
                                      key={cap}
                                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.07] text-[12px] font-mono text-neutral-700 dark:text-white/75"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="w-1 h-1 rounded-full"
                                        style={{ backgroundColor: svc.accentColor }}
                                      />
                                      {cap}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Bottom Row: Metric + Primary CTA */}
                            <div className="pt-6 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                              <div className="flex items-center gap-3">
                                <div
                                  className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[color:var(--metric-light)] dark:text-[color:var(--metric-dark)]"
                                  style={
                                    {
                                      "--metric-light": svc.lightAccentColor,
                                      "--metric-dark": svc.accentColor,
                                    } as CSSProperties
                                  }
                                >
                                  {svc.metricValue}
                                </div>
                                <div className="text-xs font-mono text-neutral-600 dark:text-white/55 leading-tight max-w-[180px]">
                                  {svc.metricLabel}
                                </div>
                              </div>

                              <Link
                                href={`/services/${svc.slug}`}
                                className="inline-flex min-h-11 items-center gap-2.5 px-6 py-2.5 rounded-full font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider text-white bg-[#6324FC] hover:bg-[#521bd6] shadow-[0_8px_25px_rgba(99,36,252,0.3)] hover:shadow-[0_10px_30px_rgba(99,36,252,0.45)] transition-all duration-300 group/btn"
                              >
                                <span>View Service Details</span>
                                <ArrowRight
                                  aria-hidden="true"
                                  className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/btn:translate-x-1"
                                />
                              </Link>
                            </div>
                          </div>

                          {/* Right Column: Interactive Browser Chrome Preview */}
                          <div className="w-full lg:w-[42%] flex flex-col justify-center">
                            <Link
                              href={`/services/${svc.slug}`}
                              aria-label={`View architecture for ${svc.title}`}
                              className="block relative focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] rounded-2xl bg-neutral-100 dark:bg-[#0A0A0E] border border-black/10 dark:border-white/10 overflow-hidden shadow-md dark:shadow-2xl group/preview"
                            >
                              {/* Browser Chrome Header */}
                              <div className="px-4 py-3 bg-[#F5F5F0] dark:bg-white/[0.03] border-b border-black/10 dark:border-white/[0.08] flex items-center justify-between gap-3">
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80" />
                                </div>
                                <div className="px-3 py-0.5 rounded-full bg-white dark:bg-black/40 border border-black/10 dark:border-white/10 font-mono text-[11px] text-neutral-600 dark:text-white/50 min-w-0 flex items-center gap-1.5 truncate">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                  <span className="truncate">
                                    injaazh.com/services/{svc.slug}
                                  </span>
                                </div>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="w-3.5 h-3.5 text-neutral-500 dark:text-white/40 group-hover/preview:text-[#6324FC] dark:group-hover/preview:text-white transition-colors shrink-0"
                                />
                              </div>

                              {/* Preview Image */}
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0E]">
                                <Image
                                  src={svc.image}
                                  alt={svc.imageAlt}
                                  fill
                                  sizes="(max-width: 1024px) 100vw, 42vw"
                                  className="object-cover object-center motion-safe:group-hover/preview:scale-105 transition-transform duration-700"
                                />
                                <div
                                  className="absolute inset-0 opacity-20 group-hover/preview:opacity-0 transition-opacity duration-500 pointer-events-none"
                                  style={{
                                    background: `linear-gradient(to top, ${svc.accentColor}30, transparent)`,
                                  }}
                                />
                                <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-black/75 backdrop-blur-md border border-black/10 dark:border-white/20 font-mono text-[11px] text-neutral-900 dark:text-neutral-100 font-semibold flex items-center gap-1.5 shadow-sm">
                                  <span>EXPLORE PRACTICE</span>
                                  <ArrowRight
                                    aria-hidden="true"
                                    className="w-3 h-3 text-[#6324FC] dark:text-[#00E5FF]"
                                  />
                                </div>
                              </div>
                            </Link>
                          </div>
                        </div>

                        {/* Subtle Watermark Icon */}
                        <div
                          aria-hidden="true"
                          className="absolute -right-8 -bottom-8 w-44 h-44 text-black/[0.03] dark:text-white/[0.015] group-hover:text-black/[0.05] dark:group-hover:text-white/[0.03] motion-safe:group-hover:scale-110 transition-all duration-700 pointer-events-none"
                        >
                          <Icon className="w-full h-full" />
                        </div>
                      </CardSpotlight>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ========================================================
            3. 4-STAGE ENTERPRISE DELIVERY PROTOCOL
            ======================================================== */}
        <section
          aria-labelledby="delivery-protocol-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
              <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] motion-safe:animate-pulse" />
                HOW WE WORK // 4 CLEAR PHASES
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
              <h2
                id="delivery-protocol-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
              >
                FROM{" "}
                <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                  AUDIT
                </span>
                <br />
                <span className="stroke-text opacity-95">TO LAUNCH.</span>
              </h2>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-base max-w-md leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Every engagement follows a transparent weekly rhythm — clear
                milestones, live staging links, and direct communication with
                the engineers and strategists doing the work.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {deliveryPhases.map((phase, pIdx) => (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: pIdx * 0.08 }}
                  className="h-full"
                >
                  <CardSpotlight
                    color={phase.accent}
                    elevation="lift"
                    className="h-full rounded-3xl bg-white dark:bg-[#09090E] border border-black/10 dark:border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between shadow-md dark:shadow-xl"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span
                          className="font-mono text-xs font-bold tracking-widest text-[color:var(--dp-light)] dark:text-[color:var(--dp-dark)]"
                          style={
                            {
                              "--dp-light": phase.lightAccent,
                              "--dp-dark": phase.accent,
                            } as CSSProperties
                          }
                        >
                          {phase.phase}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.05] border border-black/10 dark:border-white/[0.08] font-mono text-[11px] text-neutral-700 dark:text-white/60">
                          {phase.duration}
                        </span>
                      </div>

                      <h3 className="font-heading normal-case text-xl sm:text-2xl text-neutral-900 dark:text-white font-semibold mb-3 leading-tight">
                        {phase.title}
                      </h3>

                      <p className="font-sans text-sm text-neutral-600 dark:text-white/65 leading-relaxed mb-6">
                        {phase.desc}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-black/10 dark:border-white/[0.06] space-y-2">
                      <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 dark:text-white/45 mb-1.5">
                        KEY MILESTONES
                      </div>
                      {phase.deliverables.map((del) => (
                        <div
                          key={del}
                          className="flex items-start gap-2 text-[13px] font-sans text-neutral-700 dark:text-white/80"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[color:var(--del-light)] dark:text-[color:var(--del-dark)]"
                            style={
                              {
                                "--del-light": phase.lightAccent,
                                "--del-dark": phase.accent,
                              } as CSSProperties
                            }
                          />
                          <span className="leading-snug">{del}</span>
                        </div>
                      ))}
                    </div>
                  </CardSpotlight>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            4. ENTERPRISE TECHNOLOGY MATRIX
            ======================================================== */}
        <section
          aria-labelledby="tech-matrix-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
              <div className="inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] uppercase tracking-[0.3em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-4">
                <Cpu
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                <span>CORE TOOLING // PRODUCTION STACK</span>
              </div>
              <h2
                id="tech-matrix-heading"
                className="font-heading text-3xl sm:text-5xl md:text-6xl leading-[0.92] tracking-tighter uppercase text-neutral-900 dark:text-white"
              >
                TOOLS WE{" "}
                <span className="italic text-[#6324FC]">SHIP WITH.</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {techStack.map((tech, tIdx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: tIdx * 0.03 }}
                >
                  <CardSpotlight
                    color={tech.accent}
                    elevation="subtle"
                    showBrackets={false}
                    className="rounded-2xl bg-white dark:bg-[#09090E] border border-black/10 dark:border-white/[0.08] p-5 flex items-center justify-between gap-3 shadow-xs dark:shadow-none"
                  >
                    <div className="relative z-10 min-w-0">
                      <div className="font-heading normal-case text-base sm:text-lg text-neutral-900 dark:text-white font-semibold truncate">
                        {tech.name}
                      </div>
                      <div className="font-mono text-[11px] text-neutral-500 dark:text-white/45 uppercase tracking-wider mt-0.5 truncate">
                        {tech.category}
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="relative z-10 w-2.5 h-2.5 rounded-full shrink-0 motion-safe:group-hover:scale-125 transition-transform duration-300 bg-[color:var(--dot-light)] dark:bg-[color:var(--dot-dark)]"
                      style={
                        {
                          "--dot-light": tech.lightAccent,
                          "--dot-dark": tech.accent,
                        } as CSSProperties
                      }
                    />
                  </CardSpotlight>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            5. SERVICES & ENGAGEMENT FAQ (Shared Accessible Component)
            ======================================================== */}
        <section
          aria-label="Services frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="services-overview-faq"
              eyebrow="COMMON QUESTIONS // BEFORE WE START"
              title="SERVICES"
              accent="FAQ."
              description="Straight answers on pricing models, standalone sprints, code ownership, and kickoff timelines."
              items={serviceFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* ========================================================
            6. CLOSING EXECUTIVE CONVERSION CTA
            ======================================================== */}
        <section
          aria-labelledby="services-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <Sparkles
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>START A CONVERSATION // DIRECT SENIOR ACCESS</span>
            </div>

            <h2
              id="services-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              HAVE A PROJECT{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                IN
              </span>
              <br />
              <span className="stroke-text opacity-95">MIND?</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Send over your site URL or a short brief on what you want to fix
              or build. Within 24 hours, a senior engineer or strategist will
              reply with practical next steps and an honest scope estimate.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Book a Discovery Call
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Recent Work</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#6324FC] dark:text-[#A78BFA]"
                />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-mono text-neutral-600 dark:text-white/50 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087C59] dark:text-[#00FFA3]"
                />
                Mutual NDA Upfront
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                24-Hour Senior Response
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Clear Scope &amp; Milestones
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
