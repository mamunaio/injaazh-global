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
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  Lock,
  RefreshCw,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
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
function AnimatedNextCounter({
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
// Hero Telemetry Data
// -------------------------------------------------------------
interface HeroMetric {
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
  icon: typeof Gauge;
  accent: string;
  lightAccent: string;
}

const heroMetrics: readonly HeroMetric[] = [
  {
    id: "01",
    tag: "VITALS",
    from: 0,
    to: 99,
    suffix: "/100",
    label: "Lighthouse Target",
    desc: "Checked on throttled mobile profiles across priority landing and product routes.",
    status: "Measured Pre-Launch",
    icon: Gauge,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "02",
    tag: "LATENCY",
    from: 0,
    to: 30,
    prefix: "<",
    suffix: "ms",
    label: "Cached Edge TTFB",
    desc: "Static and tag-revalidated HTML served from the CDN node closest to the visitor.",
    status: "Global Edge CDN",
    icon: Zap,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    tag: "BUNDLES",
    from: 0,
    to: 70,
    prefix: "-",
    suffix: "%",
    label: "Smaller Client JS",
    desc: "Data fetching, markdown parsing, and formatting stay on the server where they belong.",
    status: "Server Components",
    icon: Cpu,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "04",
    tag: "MIGRATION",
    from: 0,
    to: 100,
    suffix: "%",
    label: "URL & Redirect Parity",
    desc: "Every legacy URL mapped, tested, and monitored so organic rankings stay intact.",
    status: "Zero Cutover Drop",
    icon: ShieldCheck,
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// Interactive Pattern Explorer (Homepage DigitalExperience Style)
// -------------------------------------------------------------
type PatternKey = "RSC" | "ISR" | "RUNTIME" | "MIGRATION";

interface PatternSpec {
  id: PatternKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  icon: typeof Cpu;
  accent: string;
  lightAccent: string;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bestFor: readonly string[];
  bars: readonly { label: string; value: string; percent: number }[];
  flow: readonly { step: string; label: string; value: string }[];
  footerNote: string;
}

const ARCHITECTURE_PATTERNS: Record<PatternKey, PatternSpec> = {
  RSC: {
    id: "RSC",
    shortLabel: "App Router & RSC",
    eyebrow: "PATTERN 01 // SERVER-FIRST UI",
    title: "App Router & Server Components",
    summary:
      "Heavy templates, database reads, and third-party SDKs run on the server and stream clean HTML. Only genuinely interactive islands ship JavaScript to the browser, keeping pages snappy on mid-range phones.",
    icon: Cpu,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    heroStatA: { value: "42 KB", label: "TYPICAL ROUTE JS" },
    heroStatB: { value: "0.7s", label: "MOBILE LCP TARGET" },
    bestFor: ["Content-Heavy Marketing Sites", "Multi-Page B2B Portals", "Product Catalogs"],
    bars: [
      { label: "CLIENT BUNDLE REDUCTION", value: "Up to 70%", percent: 94 },
      { label: "FIRST CONTENTFUL PAINT", value: "< 0.6s", percent: 96 },
      { label: "CRAWLER HTML READINESS", value: "100% SSR", percent: 100 },
      { label: "HYDRATION OVERHEAD", value: "Minimal", percent: 92 },
    ],
    flow: [
      { step: "01", label: "Request", value: "App Router Layout" },
      { step: "02", label: "Server", value: "Async RSC Fetch" },
      { step: "03", label: "Stream", value: "Suspense Chunks" },
      { step: "04", label: "Browser", value: "Lean Client Islands" },
    ],
    footerNote: "Zero API keys or heavy formatters leaked into browser bundles",
  },
  ISR: {
    id: "ISR",
    shortLabel: "Caching & ISR",
    eyebrow: "PATTERN 02 // FRESHNESS AT CDN SPEED",
    title: "Tag-Based Caching & On-Demand ISR",
    summary:
      "Rebuilding an entire site every time an editor fixes a typo slows teams down. We pair static CDN caching with scoped cache tags so CMS webhooks refresh only the exact pages that changed in seconds.",
    icon: RefreshCw,
    accent: "#00E5FF",
    lightAccent: "#087889",
    heroStatA: { value: "99.2%", label: "EDGE CACHE HIT RATE" },
    heroStatB: { value: "<2s", label: "PUBLISH REFRESH" },
    bestFor: ["Headless CMS Publishing", "Pricing & Inventory Pages", "Programmatic Landing Pages"],
    bars: [
      { label: "EDGE CACHE HIT RATIO", value: "99.2%", percent: 99 },
      { label: "PUBLISH-TO-LIVE LATENCY", value: "< 2 sec", percent: 95 },
      { label: "ORIGIN DB LOAD SAVED", value: "~92%", percent: 92 },
      { label: "STALE-DATA PROTECTION", value: "Webhook Scoped", percent: 97 },
    ],
    flow: [
      { step: "01", label: "CMS Edit", value: "Editor Publishes" },
      { step: "02", label: "Webhook", value: "Signed Revalidate" },
      { step: "03", label: "Tag Purge", value: "Scoped Cache Clear" },
      { step: "04", label: "CDN Edge", value: "Fresh HTML Served" },
    ],
    footerNote: "No 15-minute full-site rebuilds when editors update live pages",
  },
  RUNTIME: {
    id: "RUNTIME",
    shortLabel: "Edge & Node Placement",
    eyebrow: "PATTERN 03 // SMART WORKLOAD ROUTING",
    title: "Right Runtime for Every Route",
    summary:
      "Putting everything on the edge blindly can actually hurt latency if your database lives in one region. We run geolocation redirects and session gates at the edge, while keeping heavy queries next to your primary database.",
    icon: Globe,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    heroStatA: { value: "24ms", label: "EDGE MIDDLEWARE" },
    heroStatB: { value: "99.99%", label: "TARGET UPTIME" },
    bestFor: ["Multi-Region Storefronts", "Authenticated SaaS Apps", "AWS / Vercel / Docker"],
    bars: [
      { label: "ROUTING & GEO SPEED", value: "24 ms Edge", percent: 98 },
      { label: "DB QUERY PROXIMITY", value: "Co-Located Node", percent: 95 },
      { label: "COLD START CONTROL", value: "Pooled / Warm", percent: 91 },
      { label: "PORTABILITY", value: "Vercel or Docker", percent: 96 },
    ],
    flow: [
      { step: "01", label: "Edge Proxy", value: "Geo / Auth Check" },
      { step: "02", label: "CDN Layer", value: "Static & Media" },
      { step: "03", label: "Node Pool", value: "Co-Located Compute" },
      { step: "04", label: "Database", value: "Pooled Postgres" },
    ],
    footerNote: "Works cleanly on Vercel, Cloudflare, AWS ECS, or self-hosted Docker",
  },
  MIGRATION: {
    id: "MIGRATION",
    shortLabel: "Safe Migrations",
    eyebrow: "PATTERN 04 // ZERO-DOWNTIME CUTOVER",
    title: "Incremental Migrations Without Ranking Drops",
    summary:
      "Ripping out an old WordPress site or Pages Router app overnight is risky. We route new Next.js sections alongside your existing site first, verify every 301 redirect and canonical tag, and cut over traffic in measured steps.",
    icon: GitBranch,
    accent: "#F59E0B",
    lightAccent: "#985600",
    heroStatA: { value: "100%", label: "301 REDIRECT COVERAGE" },
    heroStatB: { value: "0 min", label: "PLANNED DOWNTIME" },
    bestFor: ["WordPress to Next.js", "Pages Router to App Router", "Legacy SPA Rebuilds"],
    bars: [
      { label: "REDIRECT MAP COVERAGE", value: "100% Tested", percent: 100 },
      { label: "CANONICAL & SCHEMA PARITY", value: "Verified", percent: 98 },
      { label: "ROLLBACK READINESS", value: "Instant Revert", percent: 97 },
      { label: "SEO TRAFFIC CONTINUITY", value: "Protected", percent: 96 },
    ],
    flow: [
      { step: "01", label: "Crawl Map", value: "Full URL Inventory" },
      { step: "02", label: "Co-Exist", value: "Route-by-Route Proxy" },
      { step: "03", label: "Verify", value: "301 & Metadata QA" },
      { step: "04", label: "Cutover", value: "Monitored DNS Switch" },
    ],
    footerNote: "Tested against full production URL crawls before DNS ever changes",
  },
};

// -------------------------------------------------------------
// Unified Split Console: 4 Core Architectural Decisions
// -------------------------------------------------------------
const buildDecisions = [
  {
    id: "01",
    badge: "DECISION 01 // STRUCTURE",
    title: "App Router, Layouts & Code Boundaries",
    tagline: "Clear folder conventions and lean client components",
    keyMetric: "Strict TS",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Layers,
    benchmarks: [
      { value: "Nested", label: "Shared Layouts" },
      { value: "Strict", label: "TypeScript Mode" },
      { value: "Clean", label: "Server/Client Split" },
    ],
    description:
      "Long-lived Next.js repositories get messy fast when business logic, data calls, and interactive widgets live in the same files. We set up clear route groups, shared layouts, typed data modules, and strict boundaries so new engineers can find anything in minutes.",
    deliverables: [
      "Route group hierarchy with isolated loading & error boundaries",
      "Strict server-only imports so secrets never leak to browser bundles",
      "Shared UI primitives built with accessible semantic HTML",
      "Automated ESLint & TypeScript checks wired into pull requests",
    ],
    tools: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "ESLint"],
  },
  {
    id: "02",
    badge: "DECISION 02 // DATA LAYER",
    title: "Data Fetching, Caching & Revalidation",
    tagline: "Fast reads without serving stale pricing or broken states",
    keyMetric: "Scoped Tags",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Database,
    benchmarks: [
      { value: "Tagged", label: "Cache Invalidation" },
      { value: "Typed", label: "Zod API Schemas" },
      { value: "Parallel", label: "Zero Waterfalls" },
    ],
    description:
      "Most slow Next.js apps suffer from accidental sequential fetches and misconfigured cache headers. We map which routes stay static, which revalidate by tag on CMS webhooks, and which bypass cache entirely for logged-in account views.",
    deliverables: [
      "Per-route caching spec (Static, ISR by tag, or Dynamic SSR)",
      "Parallel server data loading to eliminate request waterfalls",
      "Webhook handlers with signature verification for instant CMS updates",
      "Runtime payload validation with Zod across external APIs",
    ],
    tools: ["Fetch Cache Tags", "Zod", "PostgreSQL", "Redis", "Sanity / Contentful"],
  },
  {
    id: "03",
    badge: "DECISION 03 // SECURITY",
    title: "Authentication, Headers & Input Hardening",
    tagline: "Server-verified sessions and locked-down API endpoints",
    keyMetric: "Zero Leaks",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Lock,
    benchmarks: [
      { value: "Server", label: "Session Verification" },
      { value: "CSP + HSTS", label: "Security Headers" },
      { value: "Rate-Limited", label: "Public Endpoints" },
    ],
    description:
      "Middleware alone is not a complete security layer. We enforce authentication and role checks inside every Server Action and API route, validate untrusted input on the server, and configure clean CSP, HSTS, and cookie flags.",
    deliverables: [
      "Server-side auth & authorization checks on every mutation",
      "Hardened HTTP security headers (CSP, HSTS, X-Frame-Options)",
      "Rate limiting and bot protection on forms and public APIs",
      "Environment variable validation and secret separation across stages",
    ],
    tools: ["Auth.js / Clerk", "Zod Validation", "Edge Rate Limits", "OWASP Checks"],
  },
  {
    id: "04",
    badge: "DECISION 04 // OPERATIONS",
    title: "CI/CD Pipelines, Monitoring & Handoff",
    tagline: "Preview URLs on every PR and safe production rollouts",
    keyMetric: "1-Click Revert",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Server,
    benchmarks: [
      { value: "Per-PR", label: "Staging Previews" },
      { value: "Sentry", label: "Live Error Alerts" },
      { value: "Documented", label: "Team Runbooks" },
    ],
    description:
      "Launching cleanly only matters if your team can ship updates next month without fear. Every build ships with automated typechecks, Lighthouse budgets, live error tracking, and clear runbooks for deployments and rollbacks.",
    deliverables: [
      "Automated CI checks (lint, typecheck, build, and smoke tests)",
      "Real-user Core Web Vitals tracking and Sentry error alerts",
      "Clear deployment setup for Vercel, AWS, or Docker containers",
      "Practical architecture & ops handoff docs for your internal devs",
    ],
    tools: ["GitHub Actions", "Playwright", "Lighthouse CI", "Sentry", "Docker / Vercel"],
  },
] as const;

// -------------------------------------------------------------
// Pre-Launch Verification Gates
// -------------------------------------------------------------
const verificationGates = [
  {
    id: "01",
    title: "Real-Device Page Experience",
    desc: "We measure LCP, INP, and layout shifts on throttled 4G mobile profiles across your highest-traffic landing and product routes before sign-off.",
    check: "Mobile & Desktop Vitals",
    icon: Gauge,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "02",
    title: "Search & Redirect Parity",
    desc: "We crawl staging to confirm titles, canonicals, sitemaps, structured data, and every 301 redirect rule so organic traffic transfers cleanly.",
    check: "Zero 404 Surprises",
    icon: FileCheck2,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    title: "Client Bundle Audits",
    desc: "We inspect compiled route chunks to catch oversized date libraries, unoptimized media, or server code accidentally pulled into client bundles.",
    check: "Route Chunk Budgets",
    icon: Code2,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "04",
    title: "Production Rollback Drill",
    desc: "Before DNS points to the new build, we confirm health checks, error alerts, environment secrets, and an instant fallback path if anything acts up.",
    check: "Safe Go-Live Plan",
    icon: ShieldCheck,
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
] as const;

// -------------------------------------------------------------
// Delivery Workflow
// -------------------------------------------------------------
const deliverySteps = [
  {
    step: "01",
    timeframe: "Week 1",
    title: "Architecture Spec & URL Audit",
    desc: "We map priority user journeys, data sources, CMS workflows, and authentication rules. If you are migrating from an existing site, we inventory live URLs and write the redirect map up front.",
    deliverables: ["Written Architecture Spec", "Caching & Runtime Plan", "Migration Redirect Map"],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    timeframe: "Weeks 2 – 5",
    title: "Staged Builds & Weekly Reviews",
    desc: "We ship working routes to live preview links each week so your product, marketing, and engineering leads can click through real pages, test CMS publishing, and check mobile speed early.",
    deliverables: ["Weekly Live Preview URLs", "CMS & API Integrations", "Automated QA & Vitals Runs"],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    timeframe: "Week 6",
    title: "Cutover, Monitoring & Handoff",
    desc: "We deploy to your chosen host (Vercel, AWS, or Docker), watch live logs and Core Web Vitals during launch, and walk your developers through the repo structure, CI pipeline, and rollback runbook.",
    deliverables: ["Monitored Production Launch", "Sentry & Analytics Verification", "Repo & Ops Handoff Session"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
] as const;

// -------------------------------------------------------------
// Honest Technical FAQs
// -------------------------------------------------------------
const nextJsFaqs = [
  {
    q: "Do we have to host on Vercel, or can we deploy on AWS or Docker?",
    a: "You are not locked into Vercel. While Vercel is often the fastest setup for teams that want zero DevOps overhead, we regularly configure standalone Next.js builds for Docker, AWS ECS, Cloudflare, and self-managed Linux servers with proper image optimization and shared cache handlers.",
  },
  {
    q: "Will migrating from WordPress or Pages Router hurt our Google rankings?",
    a: "Not when redirects and metadata are handled methodically. Before writing migration code, we crawl your live site, map every indexed URL to its exact destination with 301 rules, verify canonical tags and JSON-LD on staging, and monitor Search Console closely after cutover.",
  },
  {
    q: "Can we migrate gradually instead of rebuilding the entire site at once?",
    a: "Yes — and for larger sites, gradual migration is usually the safer route. We can launch high-value landing pages or a new storefront section on Next.js behind reverse-proxy rewrites while older routes continue running until they are ready to move.",
  },
  {
    q: "Will our internal developers be able to maintain the codebase after handoff?",
    a: "That is one of our main goals. We avoid clever abstractions that only one person understands, stick to standard Next.js App Router conventions and strict TypeScript, document environment and caching decisions, and run a live walkthrough with your team before wrap-up.",
  },
  {
    q: "How long does a typical Next.js architecture build or migration take?",
    a: "Most marketing sites, B2B web platforms, and structured CMS rebuilds take 4 to 6 weeks from approved design to launch. Larger multi-region commerce or authenticated SaaS migrations typically run 6 to 10 weeks in staged milestones.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function NextJsArchitecturesClient() {
  const { openModal } = useProjectModal();
  const [activePattern, setActivePattern] = useState<PatternKey>("RSC");
  const [activeDecision, setActiveDecision] = useState<number>(0);
  const [mobileOpenDecision, setMobileOpenDecision] = useState<number | null>(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  function handleDecisionSelect(idx: number) {
    setActiveDecision(idx);
    setMobileOpenDecision((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  const selectedPattern = ARCHITECTURE_PATTERNS[activePattern];
  const selectedDecision = buildDecisions[activeDecision];
  const SelectedDecisionIcon = selectedDecision.icon;

  // Homepage-style 3D tilt for the Right Telemetry Card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const tiltXSpring = useSpring(tiltX, { stiffness: 260, damping: 26 });
  const tiltYSpring = useSpring(tiltY, { stiffness: 260, damping: 26 });
  const cardRotateX = useTransform(tiltYSpring, [-0.5, 0.5], ["9deg", "-9deg"]);
  const cardRotateY = useTransform(tiltXSpring, [-0.5, 0.5], ["-9deg", "9deg"]);

  function handleCardMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    tiltX.set((event.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleCardMouseLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  function handleDecisionKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % buildDecisions.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + buildDecisions.length) % buildDecisions.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = buildDecisions.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveDecision(nextIdx);
      const nextEl = document.getElementById(`nj-decision-tab-${buildDecisions[nextIdx].id}`);
      nextEl?.focus();
    }
  }

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const el = document.getElementById(sectionId);
    if (!el) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="nextjs-hero-title"
          className="relative w-full pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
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
            {/* Top Navigation Breadcrumb & Track Badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <ServiceBackLink href="/services/web-dev" label="Back to Web Engineering" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Cpu aria-hidden="true" className="w-3.5 h-3.5" />
                  WEB ENGINEERING // TRACK 01
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  APP ROUTER &amp; REACT 19
                </span>
              </div>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="nextjs-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  NEXT.JS <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    SYSTEMS
                  </span>
                  <span className="stroke-text opacity-95">BUILT RIGHT.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  We plan, build, and migrate production Next.js applications
                  for teams that care about speed, clean TypeScript, and
                  long-term maintainability — without locking you into messy
                  workarounds.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Server Components
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Vercel, AWS or Docker
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GitBranch
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Safe Migrations
                  </span>
                </div>
              </div>
            </div>

            {/* Scope Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "App Router Architecture",
                "Tag-Based ISR Caching",
                "Pages Router & WordPress Migrations",
                "Core Web Vitals Audits",
                "Strict TypeScript & CI",
                "Full Repo Handoff",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs text-neutral-700 dark:text-white/80 shadow-xs dark:shadow-none"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#00FFA3]"
                  />
                  {pill}
                </span>
              ))}
            </div>

            {/* Hero Action Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <ServiceAuditCta onClick={() => openModal()}>
                Plan Your Next.js Build
              </ServiceAuditCta>

              <a
                href="#architecture-patterns"
                onClick={(e) => scrollToSection(e, "architecture-patterns")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Inspect Architecture Patterns</span>
                <ArrowDown aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card Telemetry Strip with Animated Counters */}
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
                              className="w-5 h-5 text-[color:var(--nj-ic-light)] dark:text-[color:var(--nj-ic-dark)]"
                              style={
                                {
                                  "--nj-ic-light": metric.lightAccent,
                                  "--nj-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--nj-val-light)] dark:text-[color:var(--nj-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--nj-val-light": metric.lightAccent,
                              "--nj-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedNextCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--nj-st-light)] dark:text-[color:var(--nj-st-dark)]"
                          style={
                            {
                              "--nj-st-light": metric.lightAccent,
                              "--nj-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--nj-dot-light)] dark:bg-[var(--nj-dot-dark)]"
                            style={
                              {
                                "--nj-dot-light": metric.lightAccent,
                                "--nj-dot-dark": metric.accent,
                              } as CSSProperties
                            }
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
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            2. INTERACTIVE RENDERING & CACHING EXPLORER (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="architecture-patterns"
          aria-labelledby="patterns-heading"
          className="relative w-full py-20 md:py-28 scroll-mt-24 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.09)_0%,transparent_70%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-[#00FFA3] text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                <span>NEXT.JS ENGINEERING PATTERNS</span>
              </div>
              <h2
                id="patterns-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                RENDERING{" "}
                <span className="italic text-[#6324FC]">&amp; CACHING</span>{" "}
                <span className="stroke-text opacity-95">PLAYBOOK.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Every route has different freshness and latency needs. Hover or
                select a pattern below to see how we structure real Next.js
                production systems.
              </p>
            </div>

            {/* Spinning Conic-Gradient Switcher (2x2 Grid on Mobile, Pill Row on Desktop) */}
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
                  aria-label="Explore Next.js architecture patterns"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(ARCHITECTURE_PATTERNS) as PatternKey[]).map((key) => {
                    const pat = ARCHITECTURE_PATTERNS[key];
                    const PatIcon = pat.icon;
                    const isSelected = activePattern === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`pattern-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="pattern-panel"
                        onClick={() => setActivePattern(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePattern(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-2.5 sm:px-6 rounded-xl sm:rounded-full font-heading text-[11px] sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? "bg-[#6324FC] text-white shadow-md shadow-[#6324FC]/30"
                            : "bg-black/[0.025] sm:bg-transparent dark:bg-white/[0.03] sm:dark:bg-transparent text-neutral-700 dark:text-white/65 hover:text-neutral-900 dark:hover:text-white"
                        }`}
                      >
                        <span
                          className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 min-w-0"
                          style={isSelected ? { color: "#ffffff" } : undefined}
                        >
                          <PatIcon
                            aria-hidden="true"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                            style={
                              isSelected
                                ? { color: "#ffffff", stroke: "#ffffff" }
                                : undefined
                            }
                          />
                          <span className="truncate">{pat.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2-Column Cinematic Split (Mobile: Telemetry Card FIRST so changes are visible immediately on tap) */}
            <div
              id="pattern-panel"
              role="tabpanel"
              aria-labelledby={`pattern-tab-${activePattern}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Left 6 Columns: Narrative, Best-For Chips & 4-Step Flow */}
              <div className="order-2 lg:order-1 lg:col-span-6 space-y-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedPattern.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-[1.5px] bg-[var(--pt-bar-light)] dark:bg-[var(--pt-bar-dark)]"
                        style={
                          {
                            "--pt-bar-light": selectedPattern.lightAccent,
                            "--pt-bar-dark": selectedPattern.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--pt-light)] dark:text-[color:var(--pt-dark)]"
                        style={
                          {
                            "--pt-light": selectedPattern.lightAccent,
                            "--pt-dark": selectedPattern.accent,
                          } as CSSProperties
                        }
                      >
                        {selectedPattern.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-heading normal-case text-3xl sm:text-5xl leading-[0.96] tracking-tight text-neutral-900 dark:text-white">
                      {selectedPattern.title}
                    </h3>

                    <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/45 pl-5">
                      {selectedPattern.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedPattern.bestFor.map((item) => (
                        <span
                          key={item}
                          className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#6324FC]/10 border border-black/10 dark:border-[#6324FC]/30 font-mono text-xs text-neutral-800 dark:text-white/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* 4-Node Visual Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    HOW TRAFFIC FLOWS
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPattern.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--fl-light)] dark:bg-[var(--fl-dark)]"
                            style={
                              {
                                "--fl-light": selectedPattern.lightAccent,
                                "--fl-dark": selectedPattern.accent,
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

              {/* Right 6 Columns (Desktop) / First (Mobile): 3D-Tilt Telemetry Card (Mirrors Homepage DigitalExperience) */}
              <div className="order-1 lg:order-2 lg:col-span-6 relative group/card perspective-[1000px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_center,rgba(99,36,252,0.22)_0%,rgba(0,229,255,0.12)_45%,transparent_75%)]"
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
                    color={selectedPattern.accent}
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
                      {/* Mobile Compact Active Pattern Header */}
                      <div className="lg:hidden flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                        <div className="min-w-0">
                          <div
                            className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold truncate text-[color:var(--m-pt-light)] dark:text-[color:var(--m-pt-dark)]"
                            style={
                              {
                                "--m-pt-light": selectedPattern.lightAccent,
                                "--m-pt-dark": selectedPattern.accent,
                              } as CSSProperties
                            }
                          >
                            {selectedPattern.eyebrow}
                          </div>
                          <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
                            {selectedPattern.title}
                          </div>
                        </div>
                      </div>

                      {/* Hero 2 KPIs */}
                      <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                        <div>
                          <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPattern.heroStatA.value}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPattern.heroStatA.label}
                          </div>
                        </div>
                        <div>
                          <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPattern.heroStatB.value}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPattern.heroStatB.label}
                          </div>
                        </div>
                      </div>

                      {/* 4 Smooth Animated Progress Bars */}
                      <div className="space-y-3.5 lg:space-y-5">
                        {selectedPattern.bars.map((bar) => (
                          <div key={bar.label} className="space-y-2">
                            <div className="flex items-center justify-between font-mono text-xs tracking-[0.15em] uppercase">
                              <span className="text-neutral-600 dark:text-white/65">
                                {bar.label}
                              </span>
                              <span className="font-bold text-neutral-900 dark:text-white tabular-nums">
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

                      {/* Clean Footer Note */}
                      <div className="mt-4 lg:mt-7 pt-4 lg:pt-5 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs text-neutral-600 dark:text-white/60">
                          {selectedPattern.footerNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal()}
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Review My Stack</span>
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
            3. UNIFIED SPLIT CONSOLE — 4 ARCHITECTURE DECISIONS
            ========================================================= */}
        <section
          aria-labelledby="decisions-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    INSIDE THE CODEBASE // 04 CORE AREAS
                  </span>
                </div>
                <h2
                  id="decisions-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  WHAT WE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    BUILD
                  </span>{" "}
                  <span className="stroke-text opacity-95">IN.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Four engineering decisions determine how fast your pages feel on
                launch day and how cleanly your developers can ship features six
                months later.
              </p>
            </div>

            {/* Unified Architectural Split Console */}
            <div className="relative rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] shadow-xl dark:shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-30 transition-all duration-500"
                style={{
                  background: `linear-gradient(90deg, ${selectedDecision.accent}, #6324FC 55%, transparent)`,
                }}
              />

              {/* Left 5 Columns: Recessed Selector Rail */}
              <div className="lg:col-span-5 bg-[#FAF9F6] dark:bg-[#08080D] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/[0.08] p-3.5 sm:p-5 flex flex-col">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-black/[0.07] dark:border-white/[0.07] font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                  <span>01–04 {"//"} ENGINEERING LAYERS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Next.js architecture layers"
                  aria-orientation="vertical"
                  className="flex-1 flex flex-col gap-2.5"
                >
                  {buildDecisions.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeDecision === idx;
                    const isMobileOpen = mobileOpenDecision === idx;

                    return (
                      <div key={item.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`nj-decision-tab-${item.id}`}
                          aria-selected={isActive}
                          aria-expanded={isMobileOpen}
                          aria-controls={`nj-decision-panel-${item.id}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => handleDecisionSelect(idx)}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActiveDecision(idx);
                          }}
                          onKeyDown={(e) => handleDecisionKeyDown(e, idx)}
                          className={`normal-case group/row relative flex-1 text-left rounded-2xl border px-4 sm:px-5 py-3.5 transition-all duration-300 overflow-hidden flex items-center gap-3.5 cursor-pointer touch-manipulation motion-safe:lg:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                            isActive
                              ? `bg-white dark:bg-[#12121B] shadow-md dark:shadow-xl ${
                                  isMobileOpen ? "rounded-b-none lg:rounded-b-2xl" : ""
                                }`
                              : "bg-white/55 dark:bg-white/[0.02] border-black/[0.07] dark:border-white/[0.06] hover:bg-white dark:hover:bg-white/[0.05] hover:border-black/15 dark:hover:border-white/15 hover:shadow-md"
                          }`}
                          style={
                            isActive
                              ? {
                                  borderColor: `${item.accent}80`,
                                  boxShadow: `0 10px 28px -14px ${item.accent}45`,
                                }
                              : undefined
                          }
                        >
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full transition-all duration-300 bg-[var(--dec-bar-light)] dark:bg-[var(--dec-bar-dark)] ${
                              isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                            }`}
                            style={
                              {
                                "--dec-bar-light": item.lightAccent,
                                "--dec-bar-dark": item.accent,
                              } as CSSProperties
                            }
                          />

                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 motion-safe:group-hover/row:scale-105"
                            style={{
                              backgroundColor: `${item.accent}16`,
                              border: `1px solid ${item.accent}38`,
                            }}
                          >
                            <Icon
                              aria-hidden="true"
                              className="w-5 h-5 text-[color:var(--dec-ic-light)] dark:text-[color:var(--dec-ic-dark)]"
                              style={
                                {
                                  "--dec-ic-light": item.lightAccent,
                                  "--dec-ic-dark": item.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span
                                className="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[color:var(--dec-bg-light)] dark:text-[color:var(--dec-bg-dark)]"
                                style={
                                  {
                                    "--dec-bg-light": item.lightAccent,
                                    "--dec-bg-dark": item.accent,
                                  } as CSSProperties
                                }
                              >
                                {item.badge}
                              </span>
                              <span className="font-mono text-[10px] font-semibold text-neutral-500 dark:text-white/45 shrink-0">
                                {item.keyMetric}
                              </span>
                            </div>
                            <div className="font-heading text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                              {item.title}
                            </div>
                            <div className="font-sans text-xs text-neutral-600 dark:text-white/55 line-clamp-1 mt-0.5">
                              {item.tagline}
                            </div>
                          </div>

                          <ChevronDown
                            aria-hidden="true"
                            className={`lg:hidden w-5 h-5 shrink-0 text-neutral-500 dark:text-white/55 transition-transform duration-300 ${
                              isMobileOpen ? "rotate-180 text-[#6324FC] dark:text-[#A78BFA]" : ""
                            }`}
                          />
                        </button>

                        {/* Mobile & Tablet (< lg): Inline Expanded Decision Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-decision-${item.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-3 pt-3 bg-white dark:bg-[#11111A] border-x border-b border-black/10 dark:border-white/10 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-3 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {item.benchmarks.map((bm, bmIdx) => (
                                    <div
                                      key={bm.label}
                                      className="px-2.5 py-2.5 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07]"
                                    >
                                      <div
                                        className={`font-heading text-base font-bold leading-none ${
                                          bmIdx === 0
                                            ? "text-[color:var(--m-db-light)] dark:text-[color:var(--m-db-dark)]"
                                            : "text-neutral-900 dark:text-white"
                                        }`}
                                        style={
                                          bmIdx === 0
                                            ? ({
                                                "--m-db-light": item.lightAccent,
                                                "--m-db-dark": item.accent,
                                              } as CSSProperties)
                                            : undefined
                                        }
                                      >
                                        {bm.value}
                                      </div>
                                      <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-600 dark:text-white/50 mt-1 truncate">
                                        {bm.label}
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <p className="font-sans text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                                  {item.description}
                                </p>

                                <div className="space-y-2">
                                  {item.deliverables.map((del) => (
                                    <div
                                      key={del}
                                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-xs text-neutral-800 dark:text-white/85"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-dc-light)] dark:text-[color:var(--m-dc-dark)]"
                                        style={
                                          {
                                            "--m-dc-light": item.lightAccent,
                                            "--m-dc-dark": item.accent,
                                          } as CSSProperties
                                        }
                                      />
                                      <span className="leading-snug">{del}</span>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {item.tools.map((tool) => (
                                    <span
                                      key={tool}
                                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07]"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => openModal()}
                                  className="w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs tracking-wider uppercase font-bold shadow-md shadow-[#6324FC]/20 transition-all cursor-pointer"
                                >
                                  <span>Discuss This Scope</span>
                                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right 7 Columns (Desktop Only): Integrated CardSpotlight Detail Panel */}
              <div className="hidden lg:flex lg:col-span-7">
                <CardSpotlight
                  color={selectedDecision.accent}
                  elevation="none"
                  showBrackets={false}
                  id={`nj-decision-panel-${selectedDecision.id}`}
                  role="tabpanel"
                  aria-labelledby={`nj-decision-tab-${selectedDecision.id}`}
                  className="w-full p-6 sm:p-8 bg-white dark:bg-[#0B0B11] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedDecision.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 flex flex-col justify-between h-full gap-5"
                    >
                      <div className="space-y-5">
                        <div className="flex items-start gap-4">
                          <div
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: `${selectedDecision.accent}16`,
                              border: `1px solid ${selectedDecision.accent}38`,
                            }}
                          >
                            <SelectedDecisionIcon
                              aria-hidden="true"
                              className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--dd-ic-light)] dark:text-[color:var(--dd-ic-dark)]"
                              style={
                                {
                                  "--dd-ic-light": selectedDecision.lightAccent,
                                  "--dd-ic-dark": selectedDecision.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-flex items-center font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border uppercase mb-1.5 text-[color:var(--dd-bg-light)] dark:text-[color:var(--dd-bg-dark)]"
                              style={
                                {
                                  borderColor: `${selectedDecision.accent}38`,
                                  backgroundColor: `${selectedDecision.accent}12`,
                                  "--dd-bg-light": selectedDecision.lightAccent,
                                  "--dd-bg-dark": selectedDecision.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedDecision.badge}
                            </span>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                              {selectedDecision.title}
                            </h3>
                          </div>
                        </div>

                        {/* 3-Column Compact Specs */}
                        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                          {selectedDecision.benchmarks.map((bm, bmIdx) => (
                            <div
                              key={bm.label}
                              className="px-3.5 py-3 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <div
                                className={`font-heading text-lg sm:text-2xl font-bold leading-none ${
                                  bmIdx === 0
                                    ? "text-[color:var(--dd-bm-light)] dark:text-[color:var(--dd-bm-dark)]"
                                    : "text-neutral-900 dark:text-white"
                                }`}
                                style={
                                  bmIdx === 0
                                    ? ({
                                        "--dd-bm-light": selectedDecision.lightAccent,
                                        "--dd-bm-dark": selectedDecision.accent,
                                      } as CSSProperties)
                                    : undefined
                                }
                              >
                                {bm.value}
                              </div>
                              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-600 dark:text-white/50 mt-1 truncate">
                                {bm.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <p className="font-sans font-normal dark:font-light text-sm sm:text-[15px] text-neutral-700 dark:text-white/75 leading-relaxed">
                          {selectedDecision.description}
                        </p>

                        {/* 2x2 Deliverables Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedDecision.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-[13px] text-neutral-800 dark:text-white/85 transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--dd-ck-light)] dark:text-[color:var(--dd-ck-dark)]"
                                style={
                                  {
                                    "--dd-ck-light": selectedDecision.lightAccent,
                                    "--dd-ck-dark": selectedDecision.accent,
                                  } as CSSProperties
                                }
                              />
                              <span className="leading-snug">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Footer Tools + Modal CTA */}
                      <div className="pt-4 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {selectedDecision.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => openModal()}
                          className="shrink-0 inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs tracking-wider uppercase font-bold shadow-md shadow-[#6324FC]/20 transition-all duration-300 cursor-pointer"
                        >
                          <span>Discuss This Scope</span>
                          <ArrowRight aria-hidden="true" className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </CardSpotlight>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. PRE-LAUNCH VERIFICATION GATES
            ========================================================= */}
        <section
          aria-labelledby="verification-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-14 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold">
                    QUALITY CHECKLIST // BEFORE GO-LIVE
                  </span>
                </div>
                <h2
                  id="verification-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  WHAT WE{" "}
                  <span className="italic text-[#6324FC]">VERIFY</span>{" "}
                  <span className="stroke-text opacity-95">FIRST.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                We set clear baselines on your key routes at kickoff and run
                through these four gates before switching live production
                traffic.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {verificationGates.map((gate, idx) => {
                const GateIcon = gate.icon;
                return (
                  <motion.div
                    key={gate.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="h-full"
                  >
                    <CardSpotlight
                      color={gate.accent}
                      elevation="lift"
                      className="h-full rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-6 sm:p-7 shadow-md dark:shadow-xl flex flex-col justify-between"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                      />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div
                            className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-500 motion-safe:group-hover:scale-110"
                            style={{
                              backgroundColor: `${gate.accent}15`,
                              border: `1px solid ${gate.accent}35`,
                            }}
                          >
                            <GateIcon
                              aria-hidden="true"
                              className="w-5 h-5 text-[color:var(--vg-ic-light)] dark:text-[color:var(--vg-ic-dark)]"
                              style={
                                {
                                  "--vg-ic-light": gate.lightAccent,
                                  "--vg-ic-dark": gate.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <span className="font-mono text-xs font-bold text-neutral-400 dark:text-white/35">
                            GATE {gate.id}
                          </span>
                        </div>

                        <h3 className="font-heading normal-case text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-2.5 leading-tight">
                          {gate.title}
                        </h3>
                        <p className="font-sans text-sm text-neutral-600 dark:text-white/65 leading-relaxed">
                          {gate.desc}
                        </p>
                      </div>

                      <div className="relative z-10 mt-6 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[color:var(--vg-ch-light)] dark:text-[color:var(--vg-ch-dark)]"
                        style={
                          {
                            "--vg-ch-light": gate.lightAccent,
                            "--vg-ch-dark": gate.accent,
                          } as CSSProperties
                        }
                      >
                        <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                        <span>{gate.check}</span>
                      </div>
                    </CardSpotlight>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            5. 3-STAGE DELIVERY WORKFLOW + RELATED TRACKS
            ========================================================= */}
        <section
          aria-labelledby="workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>HOW A BUILD RUNS // TYPICAL 6-WEEK SPRINT</span>
              </div>
              <h2
                id="workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM SPEC{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">PRODUCTION.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Straightforward weekly milestones with live preview builds, so
                you never wait until the last week to see what is shipping.
              </p>
            </div>

            {/* Mobile & Tablet (< lg): Inline Expandable Accordion Lifecycle */}
            <div className="lg:hidden space-y-3 mb-14">
              {deliverySteps.map((s, idx) => {
                const isSelected = mobileOpenStage === idx;
                return (
                  <div
                    key={`mobile-step-${s.step}`}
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
                          className="block font-mono text-xs font-bold mb-1 tracking-widest uppercase text-[color:var(--m-st-light)] dark:text-[color:var(--m-st-dark)]"
                          style={
                            {
                              "--m-st-light": isSelected ? s.lightAccent : "#6B7280",
                              "--m-st-dark": isSelected ? s.accent : "rgba(255,255,255,0.5)",
                            } as CSSProperties
                          }
                        >
                          STEP {s.step} · {s.timeframe}
                        </span>
                        <span className="block font-heading text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                          {s.title}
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
                          key={`mobile-step-panel-${s.step}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-4">
                            <p className="font-sans text-sm text-neutral-600 dark:text-white/75 leading-relaxed">
                              {s.desc}
                            </p>
                            <div className="space-y-2">
                              {s.deliverables.map((del) => (
                                <div
                                  key={del}
                                  className="p-3 rounded-xl bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-center gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-white/85"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="w-4 h-4 shrink-0 text-[color:var(--m-sd-light)] dark:text-[color:var(--m-sd-dark)]"
                                    style={
                                      {
                                        "--m-sd-light": s.lightAccent,
                                        "--m-sd-dark": s.accent,
                                      } as CSSProperties
                                    }
                                  />
                                  <span>{del}</span>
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

            {/* Desktop (lg+): 3-Column Delivery Workflow */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-14">
              {deliverySteps.map((s, idx) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="h-full"
                >
                  <CardSpotlight
                    color={s.accent}
                    elevation="lift"
                    className="h-full rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-7 sm:p-8 shadow-md dark:shadow-xl flex flex-col justify-between"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-4 font-heading text-7xl font-bold text-black/[0.04] dark:text-white/[0.04]"
                    >
                      {s.step}
                    </div>

                    <div className="relative z-10">
                      <span
                        className="inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border mb-5 text-[color:var(--ws-light)] dark:text-[color:var(--ws-dark)]"
                        style={
                          {
                            borderColor: `${s.accent}38`,
                            backgroundColor: `${s.accent}12`,
                            "--ws-light": s.lightAccent,
                            "--ws-dark": s.accent,
                          } as CSSProperties
                        }
                      >
                        STEP {s.step} · {s.timeframe}
                      </span>

                      <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-3 leading-tight">
                        {s.title}
                      </h3>

                      <p className="font-sans text-sm sm:text-[15px] text-neutral-600 dark:text-white/65 leading-relaxed mb-6">
                        {s.desc}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-black/10 dark:border-white/[0.06] space-y-2">
                      {s.deliverables.map((del) => (
                        <div
                          key={del}
                          className="flex items-center gap-2 text-[13px] text-neutral-800 dark:text-white/85"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-3.5 h-3.5 shrink-0 text-[color:var(--wd-light)] dark:text-[color:var(--wd-dark)]"
                            style={
                              {
                                "--wd-light": s.lightAccent,
                                "--wd-dark": s.accent,
                              } as CSSProperties
                            }
                          />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </CardSpotlight>
                </motion.div>
              ))}
            </div>

            {/* Sibling Web Tracks Quick Links */}
            <div className="rounded-3xl bg-white/90 dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45 mb-1">
                  OTHER WEB ENGINEERING TRACKS
                </div>
                <div className="font-heading text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  Need a decoupled storefront or custom SaaS platform instead?
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/services/web-dev/headless-commerce"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <ShoppingBag aria-hidden="true" className="w-4 h-4" />
                  <span>Headless Commerce</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services/web-dev/custom-web-apps"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <Code2 aria-hidden="true" className="w-4 h-4" />
                  <span>Custom Web Apps &amp; SaaS</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. TECHNICAL FAQ
            ========================================================= */}
        <section
          aria-label="Next.js architecture frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="nextjs-arch-faq"
              eyebrow="COMMON QUESTIONS // BEFORE KICKOFF"
              title="NEXT.JS"
              accent="FAQ."
              description="Practical answers on hosting flexibility, protecting search rankings during migrations, and handing off clean code to your team."
              items={nextJsFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="nextjs-cta-heading"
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
              <span>TALK DIRECTLY WITH A SENIOR ENGINEER</span>
            </div>

            <h2
              id="nextjs-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              PLAN YOUR{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                NEXT.JS
              </span>
              <br />
              <span className="stroke-text opacity-95">BUILD.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your current URL, target launch window, or migration
              headache. Within 24 hours, a lead Next.js engineer will reply with
              practical architecture notes and a clear scope range.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Book a Technical Call
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Shipped Builds</span>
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
                100% Source Ownership
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Weekly Staging Links
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Vercel, AWS or Self-Hosted
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
