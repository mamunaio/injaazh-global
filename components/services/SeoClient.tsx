"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileSearch,
  Gauge,
  Globe,
  Layers,
  MapPin,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import ServiceBackLink from "@/components/services/ServiceBackLink";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceFaq from "@/components/services/ServiceFaq";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { useProjectModal } from "@/components/ProjectModalContext";

// -------------------------------------------------------------
// Hydration-Safe Animated Counter
// -------------------------------------------------------------
function AnimatedSeoCounter({
  from = 0,
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.9,
}: {
  from?: number;
  to: number;
  decimals?: number;
  prefix?: string;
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
    <span
      ref={ref}
      aria-label={`${prefix}${formattedTarget}${suffix}`}
      className="tabular-nums"
    >
      <span aria-hidden="true">
        {prefix}
        {formattedCurrent}
        {suffix}
      </span>
    </span>
  );
}

// -------------------------------------------------------------
// 1. Hero Telemetry Stats
// -------------------------------------------------------------
interface SeoMetric {
  id: string;
  tag: string;
  from: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  desc: string;
  status: string;
  accent: string;
  lightAccent: string;
  icon: typeof TrendingUp;
}

const heroMetrics: SeoMetric[] = [
  {
    id: "01",
    tag: "PIPELINE GROWTH",
    from: 0,
    to: 3.2,
    decimals: 1,
    suffix: "x",
    label: "Qualified Organic Leads",
    desc: "Compounding non-branded traffic focused on buyer-intent pages rather than empty top-of-funnel blog clicks.",
    status: "12-Month Median Lift",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: TrendingUp,
  },
  {
    id: "02",
    tag: "INDEXATION",
    from: 0,
    to: 98,
    suffix: "%+",
    label: "Clean Crawl Coverage",
    desc: "Fix canonical conflicts, orphan URLs, and JS rendering blockers so Google indexes the pages that actually convert.",
    status: "Log-File Verified",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: FileSearch,
  },
  {
    id: "03",
    tag: "CORE WEB VITALS",
    from: 0,
    to: 95,
    suffix: "+",
    label: "Mobile Passing Score",
    desc: "Fast LCP, zero layout shift, and clean SSR markup aligned directly with Google's page-experience thresholds.",
    status: "CrUX Field Tested",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Gauge,
  },
  {
    id: "04",
    tag: "LOCAL & GLOBAL",
    from: 0,
    to: 4,
    suffix: " Markets",
    label: "US, UK, CA & AU Reach",
    desc: "Regional search intent, hreflang architecture, and local Map Pack setups tailored to English-speaking buyer markets.",
    status: "Multi-Region Ready",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Globe,
  },
];

// -------------------------------------------------------------
// 2. Unified Split Console — 3 Core SEO Tracks
// -------------------------------------------------------------
interface SeoTrack {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  href: string;
  accent: string;
  lightAccent: string;
  icon: typeof FileSearch;
  kpis: { value: string; label: string }[];
  deliverables: string[];
  stack: string[];
}

const seoTracks: SeoTrack[] = [
  {
    id: "technical-audits",
    num: "01",
    tag: "CRAWL, SPEED & SCHEMA",
    title: "Technical SEO Audits",
    tagline: "Crawl budget, JavaScript rendering, Core Web Vitals, and structured data cleanup.",
    summary:
      "Great content cannot rank on a broken foundation. We inspect server logs, SSR/hydration output, internal link equity, and JSON-LD schema to hand your developers a prioritized ticket backlog they can actually ship.",
    href: "/services/seo/technical-audits",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: FileSearch,
    kpis: [
      { value: "140+", label: "Technical Checks" },
      { value: "95+", label: "CWV Target" },
      { value: "2 Wks", label: "Audit Turnaround" },
    ],
    deliverables: [
      "Full Screaming Frog crawl & server log-file review",
      "JavaScript rendering & Next.js / React SSR diagnostics",
      "Canonical, redirect-chain, and index-bloat cleanup",
      "Validated JSON-LD schema graph (Service, Product, FAQ)",
    ],
    stack: ["Search Console", "Screaming Frog", "CrUX", "JSON-LD", "Next.js SSR"],
  },
  {
    id: "keyword-strategy",
    num: "02",
    tag: "INTENT & CONTENT ARCHITECTURE",
    title: "Keyword & Content Strategy",
    tagline: "Commercial-intent topic maps, competitor gap analysis, and conversion page briefs.",
    summary:
      "Chasing high-volume vanity keywords brings readers who never buy. We map every search query to a real buying stage, build clean topic clusters, and write clear page briefs that win both traditional SERPs and AI summaries.",
    href: "/services/seo/keyword-strategy",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Target,
    kpis: [
      { value: "Bottom", label: "Funnel First" },
      { value: "100%", label: "Intent Mapped" },
      { value: "0", label: "Cannibalization" },
    ],
    deliverables: [
      "Commercial vs. informational search intent matrix",
      "Competitor ranking & content-gap breakdown",
      "Hub-and-spoke internal linking architecture",
      "Writer-ready briefs with entities, headings & FAQs",
    ],
    stack: ["Ahrefs", "Semrush", "GSC Query Data", "Entity Mapping", "Editorial Briefs"],
  },
  {
    id: "local-rankings",
    num: "03",
    tag: "MAP PACK & GEO VISIBILITY",
    title: "Local SEO & Map Rankings",
    tagline: "Google Business Profile optimization, local landing pages, and clean citation parity.",
    summary:
      "When local buyers search on Google Maps, the top three results take the vast majority of calls. We tune your Google Business Profile, fix NAP inconsistencies, and build city-level pages that convert local searchers into booked jobs.",
    href: "/services/seo/local-rankings",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: MapPin,
    kpis: [
      { value: "Top 3", label: "Map Pack Focus" },
      { value: "100%", label: "NAP Consistency" },
      { value: "Multi", label: "City & Branch Ready" },
    ],
    deliverables: [
      "Google Business Profile category, service & media tuning",
      "Local citation audit & duplicate listing suppression",
      "Geo-targeted service pages without thin doorway copy",
      "Review velocity workflow & LocalBusiness JSON-LD",
    ],
    stack: ["Google Business Profile", "LocalBusiness Schema", "Geo-Grid Tracking", "Call Tracking"],
  },
];

// -------------------------------------------------------------
// 3. Homepage-Style Interactive Benchmark Studio
// -------------------------------------------------------------
type SearchTrackKey = "technical" | "content" | "local" | "legacy";

interface SearchPlaybook {
  id: SearchTrackKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof FileSearch;
  flow: { step: string; label: string; value: string }[];
  baseVisibility: string;
  baseVisibilityLabel: string;
  baseCrawlHealth: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const MARKET_SCALES = [
  { id: "local", label: "Local / Niche", caption: "< 500 URLs", mult: 0.92 },
  { id: "growth", label: "Growth B2B", caption: "500–10K URLs", mult: 1.0 },
  { id: "enterprise", label: "Multi-Market", caption: "10K+ URLs", mult: 1.05 },
] as const;

const SEARCH_PLAYBOOKS: Record<SearchTrackKey, SearchPlaybook> = {
  technical: {
    id: "technical",
    shortLabel: "Technical SEO",
    eyebrow: "POSTURE 01 // ENGINEERING-LED",
    title: "Clean Crawl & SSR Architecture",
    summary:
      "Every key commercial page renders cleanly on the server, loads within Google's green Core Web Vitals band, and passes authority through a deliberate internal link graph.",
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: Code2,
    flow: [
      { step: "01", label: "CRAWL", value: "Log & Index Audit" },
      { step: "02", label: "RENDER", value: "SSR & CWV Fix" },
      { step: "03", label: "SCHEMA", value: "Entity JSON-LD" },
      { step: "04", label: "MONITOR", value: "GSC Alerts" },
    ],
    baseVisibility: "98%",
    baseVisibilityLabel: "INDEX EFFICIENCY",
    baseCrawlHealth: 96,
    bars: [
      { label: "VALID INDEX COVERAGE", value: "98.4%", percent: 98 },
      { label: "CORE WEB VITALS PASS", value: "96 / 100", percent: 96 },
      { label: "SCHEMA VALIDATION", value: "100% Clean", percent: 100 },
      { label: "INTERNAL LINK EQUITY", value: "Max 3 Clicks", percent: 94 },
    ],
    footerNote: "Zero index bloat & clean server-side HTML",
  },
  content: {
    id: "content",
    shortLabel: "Intent & Content",
    eyebrow: "POSTURE 02 // COMMERCIAL DEMAND",
    title: "Buyer-Intent Topic Clusters",
    summary:
      "Instead of publishing generic AI articles, we target comparison, solution, and problem-aware queries that directly bring qualified demos, sign-ups, and inbound inquiries.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Target,
    flow: [
      { step: "01", label: "RESEARCH", value: "Intent Mapping" },
      { step: "02", label: "CLUSTER", value: "Hub & Spokes" },
      { step: "03", label: "PUBLISH", value: "Expert Copy" },
      { step: "04", label: "REFRESH", value: "CTR & Decay Ops" },
    ],
    baseVisibility: "3.2x",
    baseVisibilityLabel: "NON-BRAND LEADS",
    baseCrawlHealth: 94,
    bars: [
      { label: "COMMERCIAL KEYWORD SHARE", value: "Top-3 Focus", percent: 92 },
      { label: "AI OVERVIEW CITATION FIT", value: "Structured Answers", percent: 95 },
      { label: "CONTENT CANNIBALIZATION", value: "0 Conflicts", percent: 98 },
      { label: "ORGANIC CONVERSION RATE", value: "+42% Lift", percent: 90 },
    ],
    footerNote: "Mapped to revenue & pipeline — not vanity clicks",
  },
  local: {
    id: "local",
    shortLabel: "Local Map Pack",
    eyebrow: "POSTURE 03 // GEO-TARGETED CALLS",
    title: "Google Maps & City Page Authority",
    summary:
      "Complete Google Business Profile management paired with authentic city landing pages, clean local citations, and structured review workflows that win high-intent phone calls.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: MapPin,
    flow: [
      { step: "01", label: "GBP", value: "Profile Tuning" },
      { step: "02", label: "CITATIONS", value: "NAP Cleanup" },
      { step: "03", label: "GEO PAGES", value: "City Hubs" },
      { step: "04", label: "REVIEWS", value: "Trust Signals" },
    ],
    baseVisibility: "Top 3",
    baseVisibilityLabel: "LOCAL MAP PACK",
    baseCrawlHealth: 95,
    bars: [
      { label: "GOOGLE BUSINESS SIGNALS", value: "100% Tuned", percent: 97 },
      { label: "NAP CITATION ACCURACY", value: "99% Match", percent: 99 },
      { label: "LOCAL SCHEMA COVERAGE", value: "Verified", percent: 96 },
      { label: "DIRECTION & CALL CLICKS", value: "+68% Lift", percent: 93 },
    ],
    footerNote: "Built for multi-city & service-area businesses",
  },
  legacy: {
    id: "legacy",
    shortLabel: "Legacy SEO",
    eyebrow: "BASELINE // WHAT WE REPLACE",
    title: "Outdated Checklist & Spam SEO",
    summary:
      "Automated PDF audits, thin AI blog spam, and low-quality directory backlinks that burn budget and leave your domain exposed whenever Google ships a core update.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "PDF DUMP", value: "No Dev Fixes" },
      { step: "02", label: "AI SPAM", value: "Thin Blogs" },
      { step: "03", label: "LINKS", value: "PBN / Spam" },
      { step: "04", label: "DECAY", value: "Update Hit" },
    ],
    baseVisibility: "38%",
    baseVisibilityLabel: "WASTED CRAWL",
    baseCrawlHealth: 41,
    bars: [
      { label: "VALID INDEX COVERAGE", value: "44% Bloated", percent: 44 },
      { label: "CORE WEB VITALS PASS", value: "48 / 100", percent: 48 },
      { label: "COMMERCIAL INTENT MATCH", value: "29% Weak", percent: 29 },
      { label: "CORE UPDATE RESILIENCE", value: "High Risk", percent: 25 },
    ],
    footerNote: "Why generic monthly retainers stall after month 3",
  },
};

// -------------------------------------------------------------
// 4. 4-Stage SEO Execution Lifecycle
// -------------------------------------------------------------
const lifecycleStages = [
  {
    id: "crawl",
    step: "01",
    duration: "WEEKS 1–2",
    title: "Technical Crawl & Baseline",
    summary:
      "We crawl every URL, inspect Google Search Console and server logs, and separate real ranking blockers from noisy automated tool warnings.",
    outputs: [
      "Prioritized engineering ticket list (impact vs. effort)",
      "Indexation, canonical & redirect cleanup plan",
      "Analytics, GSC & conversion tracking verification",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "architecture",
    step: "02",
    duration: "WEEKS 3–4",
    title: "Intent Map & Site Architecture",
    summary:
      "We map your commercial services, comparison terms, and regional markets to dedicated URLs so every important search query has one clear destination page.",
    outputs: [
      "Full keyword-to-URL blueprint (zero cannibalization)",
      "Internal linking & hub-page hierarchy",
      "Validated JSON-LD structured data templates",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "velocity",
    step: "03",
    duration: "MONTHS 2–4",
    title: "Content & Authority Execution",
    summary:
      "We upgrade existing money pages first for faster wins, publish expert-reviewed cluster pages, and earn relevant industry citations — never shady link farms.",
    outputs: [
      "High-intent service & comparison page upgrades",
      "Editorial briefs & on-page optimization",
      "Digital PR & clean industry authority links",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "attribution",
    step: "04",
    duration: "ONGOING",
    title: "Revenue Attribution & Iteration",
    summary:
      "Monthly reporting ties organic landing pages directly to qualified leads, demos, or sales — and we refresh decaying pages before rankings slip.",
    outputs: [
      "Live Looker Studio dashboard (leads, not just clicks)",
      "CTR & SERP title/meta testing on Page 1–2 terms",
      "Quarterly content refresh & AI-search visibility review",
    ],
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// 5. Comparison Battlecards
// -------------------------------------------------------------
const seoComparison = {
  generic: [
    "Hands you a 90-page automated PDF audit that never gets implemented in code",
    "Publishes generic AI-written blog posts chasing vanity traffic with zero buying intent",
    "Reports on raw impressions and random keyword counts instead of qualified leads",
    "Buys cheap directory or guest-post links that risk manual actions and core-update drops",
  ],
  injaazh: [
    "Engineers work directly with your codebase (Next.js, React, Shopify, WordPress) to ship fixes",
    "Targets bottom-of-funnel service, comparison, and local buyer queries first for faster ROI",
    "Tracks real pipeline impact — form submissions, booked calls, and revenue per landing page",
    "Builds durable technical health, clear entity schema, and original content built for Google & AI search",
  ],
};

// -------------------------------------------------------------
// 6. SEO Tooling & Diagnostics Stack
// -------------------------------------------------------------
const seoTooling = [
  { name: "Google Search Console", role: "Indexation & Query Telemetry" },
  { name: "Screaming Frog", role: "Full-Site Crawl & Architecture" },
  { name: "Ahrefs & Semrush", role: "Competitor & Intent Intelligence" },
  { name: "CrUX & Lighthouse", role: "Real-User Core Web Vitals" },
  { name: "Schema.org JSON-LD", role: "Structured Entity Graphs" },
  { name: "Server Log Analysis", role: "Googlebot Crawl Budget" },
  { name: "Looker Studio", role: "Live Pipeline Attribution" },
  { name: "Next.js SSR & Edge", role: "Zero-Lag Technical Delivery" },
];

// -------------------------------------------------------------
// 7. Candid FAQs
// -------------------------------------------------------------
const SEO_FAQS = [
  {
    q: "How long does it realistically take to see measurable SEO results?",
    a: "Technical fixes and existing money-page upgrades often produce visible movement in Google Search Console within 4 to 8 weeks. Building compounding non-branded pipeline from new content clusters and authority typically takes 3 to 6 months, depending on your domain history and market competitiveness.",
  },
  {
    q: "Do you only hand over recommendations, or do you actually implement technical fixes?",
    a: "Because we are also a web engineering team, we do both. If you have an internal dev team, we deliver clean, prioritized pull-request-ready tickets. If you want us to ship the Next.js metadata, JSON-LD schema, redirects, and Core Web Vitals fixes directly in your repo, we handle that end to end.",
  },
  {
    q: "How do you optimize for Google AI Overviews and AI search engines?",
    a: "AI search engines still rely heavily on clean crawlable HTML, authoritative entity schema, clear direct answers, and original first-hand expertise. We structure pages with crisp semantic headings, validated JSON-LD, and verifiable facts so both traditional search and AI summaries cite your brand.",
  },
  {
    q: "Should we start with a Technical Audit, Keyword Strategy, or Local SEO?",
    a: "If your site has indexation drops, slow mobile speeds, or a recent redesign/migration, start with a Technical Audit. If your site is technically healthy but missing buyer-intent pages, start with Keyword Strategy. If you rely on regional phone calls and Google Maps, start with Local Rankings.",
  },
  {
    q: "How do you measure and report ROI each month?",
    a: "We skip vanity metrics. Every client gets a live Looker Studio dashboard tracking non-branded organic traffic, Page 1 commercial rankings, Core Web Vitals health, and actual conversions (form fills, booked calls, or checkout revenue) tied back to specific landing pages.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function SeoClient() {
  const { openModal } = useProjectModal();

  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [activePlaybook, setActivePlaybook] = useState<SearchTrackKey>("technical");
  const [marketScaleIdx, setMarketScaleIdx] = useState(1);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [mobileOpenTrack, setMobileOpenTrack] = useState<number | null>(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  function handleTrackSelect(idx: number) {
    setActiveTrackIndex(idx);
    setMobileOpenTrack((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setActiveStageIdx(idx);
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  const selectedTrack = seoTracks[activeTrackIndex];
  const SelectedTrackIcon = selectedTrack.icon;
  const selectedPlaybook = SEARCH_PLAYBOOKS[activePlaybook];
  const selectedScale = MARKET_SCALES[marketScaleIdx];
  const selectedStage = lifecycleStages[activeStageIdx];

  // 3D Tilt Telemetry Card Motion Values
  const cardMouseX = useMotionValue(0);
  const cardMouseY = useMotionValue(0);
  const cardRotateX = useSpring(useTransform(cardMouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 22,
  });
  const cardRotateY = useSpring(useTransform(cardMouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 150,
    damping: 22,
  });

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    cardMouseX.set(0);
    cardMouseY.set(0);
  };

  function handleTrackKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const count = seoTracks.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTrackIndex((prev) => (prev + 1) % count);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTrackIndex((prev) => (prev - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveTrackIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveTrackIndex(count - 1);
    }
  }

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    const el = document.getElementById(sectionId);
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${sectionId}`);
  }

  const adjustedCrawlScore = Math.min(
    100,
    Math.round(selectedPlaybook.baseCrawlHealth * selectedScale.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="seo-hero-title"
          className="relative w-full pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[720px] h-[720px] bg-[radial-gradient(circle,rgba(0,229,255,0.14)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(0,229,255,0.18)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <ServiceBackLink href="/services" label="All Services" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                  <Search aria-hidden="true" className="w-3.5 h-3.5" />
                  SERVICE PILLAR 03 // SEO
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  TECHNICAL, INTENT &amp; LOCAL
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="seo-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  SEARCH <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    THAT
                  </span>
                  <span className="stroke-text opacity-95">COMPOUNDS.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Rankings only matter when they bring buyers. We pair
                  engineering-level technical SEO with commercial-intent content
                  architecture and local Map Pack execution so organic search
                  becomes your most reliable acquisition channel.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Code2
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Technical &amp; SSR SEO
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Target
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Buyer-Intent Clusters
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Google Map Pack
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Technical Crawl & Log Audits",
                "Core Web Vitals Engineering",
                "Commercial Keyword Architecture",
                "JSON-LD Schema Graphs",
                "Local Map Pack Optimization",
                "AI Search & Citation Readiness",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs text-neutral-700 dark:text-white/80 shadow-xs dark:shadow-none"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                  />
                  {pill}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <ServiceAuditCta onClick={() => openModal("Technical & Growth SEO Audit")}>
                Request Free SEO Audit
              </ServiceAuditCta>

              <a
                href="#seo-tracks"
                onClick={(e) => scrollToSection(e, "seo-tracks")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore 3 SEO Tracks</span>
                <ArrowDown aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card Telemetry Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              {heroMetrics.map((metric, idx) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={metric.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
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
                              className="w-5 h-5 text-[color:var(--s-ic-light)] dark:text-[color:var(--s-ic-dark)]"
                              style={
                                {
                                  "--s-ic-light": metric.lightAccent,
                                  "--s-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--s-val-light)] dark:text-[color:var(--s-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--s-val-light": metric.lightAccent,
                              "--s-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedSeoCounter
                            from={metric.from}
                            to={metric.to}
                            decimals={metric.decimals}
                            prefix={metric.prefix}
                            suffix={metric.suffix}
                          />
                        </div>

                        <div className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 dark:text-white mb-1.5">
                          {metric.label}
                        </div>

                        <p className="font-sans text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 leading-relaxed">
                          {metric.desc}
                        </p>
                      </div>

                      <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--s-st-light)] dark:text-[color:var(--s-st-dark)]"
                          style={
                            {
                              "--s-st-light": metric.lightAccent,
                              "--s-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--s-dot-light)] dark:bg-[var(--s-dot-dark)]"
                            style={
                              {
                                "--s-dot-light": metric.lightAccent,
                                "--s-dot-dark": metric.accent,
                              } as CSSProperties
                            }
                          />
                          {metric.status}
                        </span>
                      </div>
                    </CardSpotlight>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            2. UNIFIED SPLIT CONSOLE — OUR 3 CORE SEO TRACKS
            ========================================================= */}
        <section
          id="seo-tracks"
          aria-labelledby="seo-tracks-heading"
          className="relative w-full py-16 md:py-24 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    SPECIALIZED SEARCH DIVISIONS
                  </span>
                </div>
                <h2
                  id="seo-tracks-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR 3 CORE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    SEO
                  </span>{" "}
                  <span className="stroke-text opacity-95">TRACKS.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Hover or select a track below to inspect its benchmarks,
                deliverables, and tooling — or open its full service breakdown.
              </p>
            </div>

            <div className="relative rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] shadow-xl dark:shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-30 transition-all duration-500"
                style={{
                  background: `linear-gradient(90deg, ${selectedTrack.accent}, #6324FC 55%, transparent)`,
                }}
              />

              {/* Left 5 Columns: Recessed Selector Rail */}
              <div className="lg:col-span-5 bg-[#FAF9F6] dark:bg-[#08080D] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/[0.08] p-3.5 sm:p-5 flex flex-col">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-black/[0.07] dark:border-white/[0.07] font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                  <span>01–03 // SEO TRACKS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    HOVER TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="SEO service tracks"
                  onKeyDown={handleTrackKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {seoTracks.map((track, idx) => {
                    const TrackIcon = track.icon;
                    const isSelected = idx === activeTrackIndex;
                    const isMobileOpen = mobileOpenTrack === idx;

                    return (
                      <div key={track.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`seo-track-tab-${track.id}`}
                          aria-selected={isSelected}
                          aria-controls="seo-track-panel"
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActiveTrackIndex(idx);
                          }}
                          onClick={() => handleTrackSelect(idx)}
                          className={`group/tab relative w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer touch-manipulation flex-1 flex flex-col justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                            isSelected
                              ? `bg-white dark:bg-[#12121A] border-black/15 dark:border-white/15 shadow-md dark:shadow-xl ${
                                  isMobileOpen ? "rounded-b-none lg:rounded-b-2xl" : ""
                                }`
                              : "bg-transparent border-transparent hover:bg-white/75 dark:hover:bg-white/[0.03] hover:border-black/10 dark:hover:border-white/[0.08]"
                          }`}
                        >
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-r-full"
                              style={{ backgroundColor: track.accent }}
                            />
                          )}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3.5 min-w-0">
                              <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/tab:scale-105"
                                style={{
                                  backgroundColor: isSelected
                                    ? `${track.accent}18`
                                    : "rgba(128,128,140,0.08)",
                                  border: isSelected
                                    ? `1px solid ${track.accent}40`
                                    : "1px solid transparent",
                                }}
                              >
                                <TrackIcon
                                  aria-hidden="true"
                                  className="w-4 h-4 text-[color:var(--st-light)] dark:text-[color:var(--st-dark)]"
                                  style={
                                    {
                                      "--st-light": isSelected ? track.lightAccent : "#52525b",
                                      "--st-dark": isSelected ? track.accent : "#a1a1aa",
                                    } as CSSProperties
                                  }
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 dark:text-white/45 mb-0.5">
                                  TRACK {track.num} {"//"} {track.tag}
                                </div>
                                <div className="font-heading normal-case text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                                  {track.title}
                                </div>
                                <p className="font-sans text-xs text-neutral-600 dark:text-white/55 leading-relaxed mt-1 line-clamp-2">
                                  {track.tagline}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight
                              aria-hidden="true"
                              className={`hidden lg:block w-4 h-4 shrink-0 mt-1 transition-all duration-300 ${
                                isSelected
                                  ? "text-[#6324FC] dark:text-[#00E5FF] translate-x-0.5 -translate-y-0.5"
                                  : "text-neutral-400 dark:text-white/25 group-hover/tab:translate-x-0.5"
                              }`}
                            />
                            <ChevronDown
                              aria-hidden="true"
                              className={`lg:hidden w-5 h-5 shrink-0 mt-1 text-neutral-500 dark:text-white/55 transition-transform duration-300 ${
                                isMobileOpen ? "rotate-180 text-[#6324FC] dark:text-[#A78BFA]" : ""
                              }`}
                            />
                          </div>
                        </button>

                        {/* Mobile & Tablet (< lg): Inline Expanded Track Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-seo-track-${track.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-3 pt-3 bg-white dark:bg-[#11111A] border-x border-b border-black/10 dark:border-white/10 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-3 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {track.kpis.map((kpi) => (
                                    <div
                                      key={kpi.label}
                                      className="px-2.5 py-2.5 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07]"
                                    >
                                      <div
                                        className="font-heading normal-case text-base font-bold leading-none text-[color:var(--m-kpi-light)] dark:text-[color:var(--m-kpi-dark)]"
                                        style={
                                          {
                                            "--m-kpi-light": track.lightAccent,
                                            "--m-kpi-dark": track.accent,
                                          } as CSSProperties
                                        }
                                      >
                                        {kpi.value}
                                      </div>
                                      <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-600 dark:text-white/50 mt-1 truncate">
                                        {kpi.label}
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <p className="font-sans text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                                  {track.summary}
                                </p>

                                <div className="space-y-2">
                                  {track.deliverables.map((item) => (
                                    <div
                                      key={item}
                                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-xs text-neutral-800 dark:text-white/85"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-ck-light)] dark:text-[color:var(--m-ck-dark)]"
                                        style={
                                          {
                                            "--m-ck-light": track.lightAccent,
                                            "--m-ck-dark": track.accent,
                                          } as CSSProperties
                                        }
                                      />
                                      <span className="leading-snug">{item}</span>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {track.stack.map((tool) => (
                                    <span
                                      key={tool}
                                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07] normal-case"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>

                                <Link
                                  href={track.href}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-heading text-xs font-semibold uppercase tracking-[0.14em] shadow-md shadow-[#6324FC]/20 transition-all"
                                >
                                  <span>Explore Track Details</span>
                                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right 7 Columns (Desktop Only): Integrated Spec Panel */}
              <div
                id="seo-track-panel"
                role="tabpanel"
                aria-labelledby={`seo-track-tab-${selectedTrack.id}`}
                className="hidden lg:flex lg:col-span-7"
              >
                <CardSpotlight
                  color={selectedTrack.accent}
                  elevation="none"
                  showBrackets={false}
                  className="w-full p-6 sm:p-8 lg:p-10 bg-white dark:bg-[#0B0B11] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedTrack.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col h-full justify-between space-y-7"
                    >
                      <div className="space-y-6">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: `${selectedTrack.accent}18`,
                              border: `1px solid ${selectedTrack.accent}40`,
                            }}
                          >
                            <SelectedTrackIcon
                              aria-hidden="true"
                              className="w-6 h-6 text-[color:var(--tr-light)] dark:text-[color:var(--tr-dark)]"
                              style={
                                {
                                  "--tr-light": selectedTrack.lightAccent,
                                  "--tr-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div>
                            <div
                              className="font-mono text-[11px] uppercase tracking-[0.22em] font-bold text-[color:var(--tr-light)] dark:text-[color:var(--tr-dark)]"
                              style={
                                {
                                  "--tr-light": selectedTrack.lightAccent,
                                  "--tr-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            >
                              TRACK {selectedTrack.num} {"//"} {selectedTrack.tag}
                            </div>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight mt-0.5">
                              {selectedTrack.title}
                            </h3>
                          </div>
                        </div>

                        {/* 3-KPI Strip */}
                        <div className="grid grid-cols-3 gap-3">
                          {selectedTrack.kpis.map((kpi) => (
                            <div
                              key={kpi.label}
                              className="rounded-2xl bg-[#F5F5F0]/80 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.08] p-3.5 sm:p-4"
                            >
                              <div
                                className="font-heading normal-case text-lg sm:text-2xl font-bold text-[color:var(--tr-light)] dark:text-[color:var(--tr-dark)] leading-none"
                                style={
                                  {
                                    "--tr-light": selectedTrack.lightAccent,
                                    "--tr-dark": selectedTrack.accent,
                                  } as CSSProperties
                                }
                              >
                                {kpi.value}
                              </div>
                              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/50 mt-1.5">
                                {kpi.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/75 leading-relaxed">
                          {selectedTrack.summary}
                        </p>

                        {/* 2x2 Deliverables Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedTrack.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F5F5F0]/70 dark:bg-white/[0.025] border border-black/[0.07] dark:border-white/[0.07]"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--tr-light)] dark:text-[color:var(--tr-dark)]"
                                style={
                                  {
                                    "--tr-light": selectedTrack.lightAccent,
                                    "--tr-dark": selectedTrack.accent,
                                  } as CSSProperties
                                }
                              />
                              <span className="font-sans text-xs sm:text-[13px] text-neutral-800 dark:text-white/85 leading-snug">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tool Chips + Deep Spec Link */}
                      <div className="pt-6 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {selectedTrack.stack.map((tool) => (
                            <span
                              key={tool}
                              className="px-3 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-white/75 normal-case"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={selectedTrack.href}
                          className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors shadow-md shadow-[#6324FC]/25"
                        >
                          <span>Explore Track Details</span>
                          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </CardSpotlight>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. HOMEPAGE-STYLE SEARCH BENCHMARK STUDIO
            ========================================================= */}
        <section
          aria-labelledby="seo-studio-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-[#087889] dark:text-[#00E5FF] text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                <span>SEARCH PERFORMANCE BENCHMARK</span>
              </div>
              <h2
                id="seo-studio-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                ORGANIC{" "}
                <span className="italic text-[#6324FC]">GROWTH</span>{" "}
                <span className="stroke-text opacity-95">STUDIO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover between search disciplines and site scales to compare how
                engineering-led SEO performs against outdated monthly retainers.
              </p>
            </div>

            {/* Spinning Conic-Gradient Pill Switcher (2x2 Grid on Mobile, Pill Row on Desktop) */}
            <div className="w-full flex justify-center mb-10 md:mb-16">
              <div className="relative p-[1.5px] rounded-2xl sm:rounded-full overflow-hidden w-full max-w-md sm:max-w-full sm:w-auto inline-flex items-center justify-center isolate shadow-lg shadow-[#6324FC]/10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-2xl sm:rounded-full"
                >
                  <div className="w-[160%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] motion-safe:animate-[spin_7s_linear_infinite] rounded-full" />
                </div>

                <div
                  role="tablist"
                  aria-label="Compare SEO postures"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(SEARCH_PLAYBOOKS) as SearchTrackKey[]).map((key) => {
                    const pb = SEARCH_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;
                    const isLegacyKey = key === "legacy";

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`seo-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="seo-pb-panel"
                        onClick={() => setActivePlaybook(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePlaybook(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-3 sm:px-6 rounded-xl sm:rounded-full font-heading text-xs sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? isLegacyKey
                              ? "bg-rose-600 text-white shadow-md shadow-rose-600/25"
                              : "bg-[#6324FC] text-white shadow-md shadow-[#6324FC]/30"
                            : "bg-black/[0.025] sm:bg-transparent dark:bg-white/[0.03] sm:dark:bg-transparent text-neutral-700 dark:text-white/65 hover:text-neutral-900 dark:hover:text-white"
                        }`}
                      >
                        <span
                          className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                          style={isSelected ? { color: "#ffffff" } : undefined}
                        >
                          <PbIcon
                            aria-hidden="true"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                            style={
                              isSelected
                                ? { color: "#ffffff", stroke: "#ffffff" }
                                : undefined
                            }
                          />
                          <span>{pb.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2-Column Cinematic Split (Mobile: Telemetry Card FIRST) */}
            <div
              id="seo-pb-panel"
              role="tabpanel"
              aria-labelledby={`seo-pb-tab-${activePlaybook}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              <div className="order-2 lg:order-1 lg:col-span-6 space-y-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedPlaybook.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-[1.5px] bg-[var(--sb-bar-light)] dark:bg-[var(--sb-bar-dark)]"
                        style={
                          {
                            "--sb-bar-light": selectedPlaybook.lightAccent,
                            "--sb-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--sb-light)] dark:text-[color:var(--sb-dark)]"
                        style={
                          {
                            "--sb-light": selectedPlaybook.lightAccent,
                            "--sb-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      >
                        {selectedPlaybook.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-heading normal-case text-3xl sm:text-5xl leading-[0.96] tracking-tight text-neutral-900 dark:text-white">
                      {selectedPlaybook.title}
                    </h3>

                    <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/45 pl-5">
                      {selectedPlaybook.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Market Scale Selector (Desktop — embedded inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    <span>SITE FOOTPRINT</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA]">
                      {selectedScale.caption}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {MARKET_SCALES.map((scale, idx) => {
                      const active = idx === marketScaleIdx;
                      return (
                        <button
                          key={scale.id}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setMarketScaleIdx(idx);
                          }}
                          onClick={() => setMarketScaleIdx(idx)}
                          className={`normal-case rounded-2xl p-3.5 text-left border transition-all duration-300 cursor-pointer touch-manipulation ${
                            active
                              ? "bg-[#6324FC] border-[#6324FC] text-white shadow-md shadow-[#6324FC]/25"
                              : "bg-white dark:bg-white/[0.03] border-black/10 dark:border-white/[0.08] text-neutral-800 dark:text-white/80 hover:border-[#6324FC]/45"
                          }`}
                        >
                          <div
                            className="font-heading text-sm font-bold leading-tight"
                            style={active ? { color: "#ffffff" } : undefined}
                          >
                            {scale.label}
                          </div>
                          <div
                            className={`font-mono text-[10px] uppercase tracking-wider mt-1 ${
                              active ? "text-white/85" : "text-neutral-500 dark:text-white/45"
                            }`}
                            style={active ? { color: "rgba(255,255,255,0.85)" } : undefined}
                          >
                            {scale.caption}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4-Node Search Pipeline Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    EXECUTION PIPELINE
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--sf-light)] dark:bg-[var(--sf-dark)]"
                            style={
                              {
                                "--sf-light": selectedPlaybook.lightAccent,
                                "--sf-dark": selectedPlaybook.accent,
                              } as CSSProperties
                            }
                          />
                          <span className="font-mono text-[10px] text-neutral-400 dark:text-white/35">
                            {node.step}
                          </span>
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider font-bold text-neutral-500 dark:text-white/50">
                          {node.label}
                        </div>
                        <div className="font-sans text-xs font-semibold text-neutral-900 dark:text-white leading-snug mt-0.5">
                          {node.value}
                        </div>
                        {nodeIdx < 3 && (
                          <ArrowRight
                            aria-hidden="true"
                            className="hidden sm:block w-3.5 h-3.5 text-neutral-400 dark:text-white/30 absolute -right-3 top-1/2 -translate-y-1/2 z-10"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 6 Columns (Desktop) / First (Mobile): 3D-Tilt Telemetry Card */}
              <div className="order-1 lg:order-2 lg:col-span-6 relative group/card perspective-[1000px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_center,rgba(99,36,252,0.22)_0%,rgba(0,229,255,0.14)_45%,transparent_75%)]"
                />

                <motion.div
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  style={{
                    rotateX: cardRotateX,
                    rotateY: cardRotateY,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <CardSpotlight
                    color={selectedPlaybook.accent}
                    elevation="none"
                    className="rounded-[1.75rem] lg:rounded-[2rem] bg-white dark:bg-[#0D0D14] border border-black/10 dark:border-white/10 p-5 sm:p-7 lg:p-10 shadow-xl dark:shadow-2xl overflow-hidden transition-colors duration-500 group-hover/card:border-[#6324FC]/35 dark:group-hover/card:border-white/20"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#6324FC]/60 dark:via-[#00E5FF]/60 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 ease-out z-20"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(99,36,252,0.18)_0%,transparent_70%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.14)_0%,transparent_70%)]"
                    />

                    <div className="relative z-10" style={{ transform: "translateZ(24px)" }}>
                      {/* Mobile Compact Active Mode Header */}
                      <div className="lg:hidden flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold text-[#5220C6] dark:text-[#A78BFA] truncate">
                            {selectedPlaybook.eyebrow}
                          </div>
                          <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
                            {selectedPlaybook.title}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA] tabular-nums">
                          {selectedScale.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPlaybook.baseVisibility}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPlaybook.baseVisibilityLabel}
                          </div>
                        </div>
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {adjustedCrawlScore}
                            <span className="text-xl text-neutral-400 dark:text-white/40">
                              /100
                            </span>
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            TECHNICAL HEALTH
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3.5 lg:space-y-5">
                        {selectedPlaybook.bars.map((bar) => (
                          <div key={bar.label} className="space-y-2">
                            <div className="flex items-center justify-between font-mono text-xs tracking-[0.15em] uppercase">
                              <span className="text-neutral-600 dark:text-white/65">
                                {bar.label}
                              </span>
                              <span className="font-bold text-neutral-900 dark:text-white tabular-nums normal-case">
                                {bar.value}
                              </span>
                            </div>
                            <div className="relative h-2 bg-neutral-200 dark:bg-white/[0.06] rounded-full overflow-hidden">
                              <motion.div
                                initial={false}
                                animate={{ width: `${bar.percent}%` }}
                                transition={{
                                  duration: 0.75,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#6324FC] to-[#00E5FF] shadow-[0_0_14px_rgba(99,36,252,0.45)]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mobile Inline Site Footprint Toggle */}
                      <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/[0.08]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                            SITE FOOTPRINT
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA] tabular-nums">
                            {selectedScale.caption}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {MARKET_SCALES.map((scale, idx) => {
                            const active = idx === marketScaleIdx;
                            return (
                              <button
                                key={`m-${scale.id}`}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setMarketScaleIdx(idx)}
                                className={`normal-case py-2 px-2 rounded-xl border text-center transition-all duration-200 cursor-pointer touch-manipulation ${
                                  active
                                    ? "bg-[#6324FC] border-[#6324FC] shadow-sm"
                                    : "bg-[#F5F5F0]/80 dark:bg-white/[0.04] border-black/10 dark:border-white/[0.08]"
                                }`}
                              >
                                <span
                                  className={`block font-heading text-xs font-bold leading-tight ${
                                    active ? "text-white" : "text-neutral-900 dark:text-white"
                                  }`}
                                  style={active ? { color: "#ffffff" } : undefined}
                                >
                                  {scale.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-4 lg:mt-7 pt-4 lg:pt-5 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs text-neutral-600 dark:text-white/60">
                          {selectedPlaybook.footerNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal(`SEO Audit — ${selectedPlaybook.shortLabel}`)}
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Audit My Site</span>
                          <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </CardSpotlight>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. 4-STAGE SEO EXECUTION LIFECYCLE
            ========================================================= */}
        <section
          aria-labelledby="seo-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>EXECUTION CADENCE // 04 PHASES</span>
              </div>
              <h2
                id="seo-lifecycle-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                HOW WE{" "}
                <span className="italic text-[#6324FC]">BUILD</span>{" "}
                <span className="stroke-text opacity-95">RANKINGS.</span>
              </h2>
            </div>

            {/* Mobile & Tablet (< lg): Inline Expandable Accordion Lifecycle */}
            <div className="lg:hidden space-y-3">
              {lifecycleStages.map((stage, idx) => {
                const isSelected = mobileOpenStage === idx;
                return (
                  <div
                    key={stage.id}
                    className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                      isSelected
                        ? "bg-white dark:bg-[#0D0D14] border-[#6324FC] shadow-lg"
                        : "bg-white/85 dark:bg-white/[0.02] border-black/10 dark:border-white/[0.08]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => handleStageSelect(idx)}
                      className="normal-case w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer touch-manipulation"
                    >
                      <div className="min-w-0">
                        <span
                          className="block font-mono text-[11px] font-bold mb-1 tracking-[0.2em] uppercase text-[color:var(--m-lc-light)] dark:text-[color:var(--m-lc-dark)]"
                          style={
                            {
                              "--m-lc-light": isSelected ? stage.lightAccent : "#6B7280",
                              "--m-lc-dark": isSelected ? stage.accent : "rgba(255,255,255,0.5)",
                            } as CSSProperties
                          }
                        >
                          {stage.step} {"//"} {stage.duration}
                        </span>
                        <span className="block font-heading text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                          {stage.title}
                        </span>
                      </div>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 shrink-0 text-neutral-500 dark:text-white/55 transition-transform duration-300 ${
                          isSelected ? "rotate-180 text-[#6324FC] dark:text-[#A78BFA]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          key={`mobile-stage-${stage.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-4">
                            <p className="font-sans text-sm text-neutral-600 dark:text-white/75 leading-relaxed">
                              {stage.summary}
                            </p>
                            <div className="space-y-2">
                              {stage.outputs.map((out) => (
                                <div
                                  key={out}
                                  className="p-3 rounded-xl bg-[#F5F5F0]/80 dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-white/85"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-out-light)] dark:text-[color:var(--m-out-dark)]"
                                    style={
                                      {
                                        "--m-out-light": stage.lightAccent,
                                        "--m-out-dark": stage.accent,
                                      } as CSSProperties
                                    }
                                  />
                                  <span>{out}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Desktop (lg+): 4-Column Tab Bar */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-3 mb-8">
              {lifecycleStages.map((stage, idx) => {
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveStageIdx(idx);
                    }}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`normal-case text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-white dark:bg-[#111119] border-[#6324FC]/50 dark:border-[#00E5FF]/50 shadow-lg"
                        : "bg-white/60 dark:bg-white/[0.02] border-black/10 dark:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <div
                      className="font-mono text-[11px] uppercase tracking-[0.2em] font-bold text-[color:var(--lc-light)] dark:text-[color:var(--lc-dark)] mb-1"
                      style={
                        {
                          "--lc-light": stage.lightAccent,
                          "--lc-dark": stage.accent,
                        } as CSSProperties
                      }
                    >
                      {stage.step} {"//"} {stage.duration}
                    </div>
                    <div className="font-heading text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                      {stage.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desktop (lg+): Active Stage Panel */}
            <CardSpotlight
              color={selectedStage.accent}
              elevation="none"
              className="hidden lg:block rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] p-7 sm:p-10 shadow-lg dark:shadow-2xl"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedStage.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div
                      className="font-mono text-xs uppercase tracking-[0.24em] font-bold text-[color:var(--st-light)] dark:text-[color:var(--st-dark)]"
                      style={
                        {
                          "--st-light": selectedStage.lightAccent,
                          "--st-dark": selectedStage.accent,
                        } as CSSProperties
                      }
                    >
                      STAGE {selectedStage.step} {"//"} {selectedStage.duration}
                    </div>
                    <h3 className="font-heading normal-case text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
                      {selectedStage.title}
                    </h3>
                    <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed">
                      {selectedStage.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/45">
                      CONCRETE DELIVERABLES
                    </div>
                    {selectedStage.outputs.map((out) => (
                      <div
                        key={out}
                        className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5F5F0]/80 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.08]"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--st-light)] dark:text-[color:var(--st-dark)]"
                          style={
                            {
                              "--st-light": selectedStage.lightAccent,
                              "--st-dark": selectedStage.accent,
                            } as CSSProperties
                          }
                        />
                        <span className="font-sans text-sm text-neutral-800 dark:text-white/85">
                          {out}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </CardSpotlight>
          </div>
        </section>

        {/* =========================================================
            5. COMPARISON BATTLECARDS: GENERIC SEO VS. TECHNICAL SEO
            ========================================================= */}
        <section
          aria-labelledby="seo-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>THE DIFFERENCE IN EXECUTION</span>
              </div>
              <h2
                id="seo-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                GENERIC SEO{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">ENGINEERING SEO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Most companies burn 6 to 12 months on monthly PDF reports before
                realizing nothing in their codebase or conversion funnel ever
                changed.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <CardSpotlight
                color="#F43F5E"
                elevation="lift"
                className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#120A0D] border border-rose-500/25 flex flex-col justify-between shadow-md dark:shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-rose-500/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-600 dark:text-rose-400">
                        <ShieldAlert aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading normal-case text-2xl font-bold text-neutral-900 dark:text-white">
                        Generic Retainer SEO
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      VANITY TRAFFIC
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {seoComparison.generic.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 dark:text-white/75"
                      >
                        <XCircle
                          aria-hidden="true"
                          className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative z-10 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs sm:text-[13px] text-rose-700 dark:text-rose-300 font-mono font-semibold">
                  Traffic graphs look busy while qualified inbound demos stay
                  flat.
                </div>
              </CardSpotlight>

              <CardSpotlight
                color="#00E5FF"
                elevation="lift"
                className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#091215] border border-cyan-500/30 flex flex-col justify-between shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-[#087889] dark:text-[#00E5FF]">
                        <ShieldCheck aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading normal-case text-2xl font-bold text-neutral-900 dark:text-white">
                        Injaazh Technical &amp; Growth SEO
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      REVENUE-TIED
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {seoComparison.injaazh.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-800 dark:text-white/90 font-medium"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 text-[#087889] dark:text-[#00E5FF] shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative z-10 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-xs sm:text-[13px] text-[#087889] dark:text-cyan-300 font-mono font-semibold flex items-center justify-between gap-3">
                  <span>
                    Durable organic growth backed by clean code, real search
                    intent, and clear attribution.
                  </span>
                  <Sparkles
                    aria-hidden="true"
                    className="w-4 h-4 text-[#087889] dark:text-[#00E5FF] shrink-0"
                  />
                </div>
              </CardSpotlight>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. SEO TOOLING & DIAGNOSTICS STACK
            ========================================================= */}
        <section
          aria-labelledby="seo-stack-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-3">
                  DIAGNOSTICS &amp; TELEMETRY
                </div>
                <h2
                  id="seo-stack-heading"
                  className="font-heading text-3xl sm:text-5xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR SEO{" "}
                  <span className="italic text-[#6324FC]">STACK.</span>
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/65 max-w-md">
                Every decision is backed by first-party Search Console data,
                real-user Core Web Vitals, and direct crawl logs.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {seoTooling.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-2xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 transition-all duration-300 hover:border-[#6324FC]/45 motion-safe:hover:-translate-y-1 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <BarChart3
                      aria-hidden="true"
                      className="w-4 h-4 text-[#6324FC] dark:text-[#00E5FF]"
                    />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className="font-heading normal-case text-base font-bold text-neutral-900 dark:text-white">
                    {tool.name}
                  </div>
                  <div className="font-mono text-[11px] text-neutral-500 dark:text-white/50 mt-1">
                    {tool.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            7. CANDID SEO FAQ
            ========================================================= */}
        <section
          aria-labelledby="seo-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="seo-faq"
              eyebrow="DIRECT ANSWERS"
              title="SEO QUESTIONS,"
              accent="ANSWERED."
              items={SEO_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            8. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="seo-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <Layers
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>TECHNICAL &amp; ORGANIC GROWTH AUDIT</span>
            </div>

            <h2
              id="seo-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              TURN SEARCH INTO{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                COMPOUNDING
              </span>
              <br />
              <span className="stroke-text opacity-95">PIPELINE.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Send us your domain. Within 24 hours, a senior technical SEO lead
              will review your crawl health, Core Web Vitals, and top commercial
              ranking gaps — with zero sales fluff.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Technical & Growth SEO Audit — Closing CTA")}
              >
                Request Free SEO Audit
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Client Results</span>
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
                No Long-Term Lock-In
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Code-Level Implementation
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Live Pipeline Reporting
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
