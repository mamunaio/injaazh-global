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
  Binary,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileSearch,
  Gauge,
  Globe,
  Layers,
  MapPin,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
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
function AnimatedAuditCounter({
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
interface AuditMetric {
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
  icon: typeof FileSearch;
}

const heroMetrics: AuditMetric[] = [
  {
    id: "01",
    tag: "AUDIT DEPTH",
    from: 0,
    to: 140,
    suffix: "+",
    label: "Manual & Crawl Checks",
    desc: "Crawl directives, canonicals, JS rendering, status codes, schema, and log patterns verified by engineers.",
    status: "Zero Auto-PDF Fluff",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: FileSearch,
  },
  {
    id: "02",
    tag: "PAGE EXPERIENCE",
    from: 0,
    to: 95,
    suffix: "+",
    label: "Mobile CWV Target",
    desc: "Pinpoint exact render-blocking assets, oversized scripts, and layout shifts hurting LCP, INP, and CLS.",
    status: "CrUX + Lab Verified",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Gauge,
  },
  {
    id: "03",
    tag: "ARCHITECTURE",
    from: 0,
    to: 3,
    prefix: "< ",
    suffix: " Clicks",
    label: "Priority Page Depth",
    desc: "Flatten buried site trees and eliminate orphan URLs so Googlebot and users reach commercial pages fast.",
    status: "Clean Link Graph",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Layers,
  },
  {
    id: "04",
    tag: "HANDOFF",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Dev-Ready Ticket Specs",
    desc: "Every finding includes affected URLs, reproduction steps, code-level guidance, and impact-vs-effort priority.",
    status: "Jira / Linear / PR Ready",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Wrench,
  },
];

// -------------------------------------------------------------
// 2. Interactive Diagnostics Playbook (Homepage Style)
// -------------------------------------------------------------
type AuditLayerKey = "crawl" | "cwv" | "rendering" | "schema";

interface AuditPlaybook {
  id: AuditLayerKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  bestFor: string[];
  accent: string;
  lightAccent: string;
  icon: typeof FileSearch;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bars: { label: string; value: string; percent: number }[];
  flow: { step: string; label: string; value: string }[];
  footerNote: string;
}

const AUDIT_PLAYBOOKS: Record<AuditLayerKey, AuditPlaybook> = {
  crawl: {
    id: "crawl",
    shortLabel: "Crawl & Indexation",
    eyebrow: "LAYER 01 // DISCOVERY & BUDGET",
    title: "Crawl Budget & Index Hygiene",
    summary:
      "Faceted filters, broken redirect chains, conflicting canonicals, and stale sitemaps quietly waste Googlebot's attention. We map what Googlebot actually crawls versus what should rank.",
    bestFor: ["Large Catalogs", "Post-Migration Sites", "Index Bloat", "Faceted URLs"],
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: FileSearch,
    heroStatA: { value: "98%+", label: "VALID INDEX RATIO" },
    heroStatB: { value: "0", label: "REDIRECT LOOPS" },
    bars: [
      { label: "SITEMAP & ROBOTS PARITY", value: "100% Aligned", percent: 100 },
      { label: "CANONICAL ACCURACY", value: "Zero Conflicts", percent: 98 },
      { label: "ORPHAN URL RECOVERY", value: "Linked In-Graph", percent: 95 },
      { label: "SOFT-404 & 5XX CLEANUP", value: "Eliminated", percent: 97 },
    ],
    flow: [
      { step: "01", label: "CRAWL", value: "Full URL Map" },
      { step: "02", label: "LOGS", value: "Bot Hit Review" },
      { step: "03", label: "PRUNE", value: "Index Cleanup" },
      { step: "04", label: "VERIFY", value: "GSC Re-Crawl" },
    ],
    footerNote: "Cross-checked with Google Search Console & server logs",
  },
  cwv: {
    id: "cwv",
    shortLabel: "Core Web Vitals",
    eyebrow: "LAYER 02 // REAL-USER SPEED",
    title: "LCP, INP & CLS Engineering",
    summary:
      "We diagnose why mobile templates stall in real Chrome field data (CrUX) — from unoptimized hero preloads and web-font flashes to main-thread hydration bottlenecks.",
    bestFor: ["Slow Mobile LCP", "High INP Lag", "Layout Shifts", "E-Commerce Templates"],
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Gauge,
    heroStatA: { value: "< 1.8s", label: "TARGET LCP" },
    heroStatB: { value: "0.00", label: "TARGET CLS" },
    bars: [
      { label: "LARGEST CONTENTFUL PAINT", value: "Green Threshold", percent: 96 },
      { label: "INTERACTION TO NEXT PAINT", value: "< 150ms INP", percent: 95 },
      { label: "CUMULATIVE LAYOUT SHIFT", value: "0.00 Stability", percent: 100 },
      { label: "TIME TO FIRST BYTE", value: "Edge / Cache Tuned", percent: 94 },
    ],
    flow: [
      { step: "01", label: "FIELD", value: "CrUX Telemetry" },
      { step: "02", label: "TRACE", value: "Waterfall Audit" },
      { step: "03", label: "FIX", value: "Bundle & Media" },
      { step: "04", label: "GUARD", value: "CI Perf Budgets" },
    ],
    footerNote: "Tested on throttled 4G mobile profiles, not just desktop",
  },
  rendering: {
    id: "rendering",
    shortLabel: "JS & SSR Rendering",
    eyebrow: "LAYER 03 // MODERN FRAMEWORKS",
    title: "Next.js, React & SPA Render Audits",
    summary:
      "Client-side apps often serve empty HTML shells, strip metadata on hydration, or hide links behind click handlers. We compare raw server HTML against rendered DOM snapshots.",
    bestFor: ["Next.js / React Apps", "Headless Storefronts", "Vue / Nuxt Sites", "SPAs"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Code2,
    heroStatA: { value: "100%", label: "SSR HTML CONTENT" },
    heroStatB: { value: "0", label: "HYDRATION DIFFS" },
    bars: [
      { label: "RAW HTML VS RENDERED DOM", value: "Full Parity", percent: 99 },
      { label: "CRAWLABLE ANCHOR LINKS", value: "Native <a href>", percent: 100 },
      { label: "DYNAMIC METADATA & CANONICAL", value: "Server Emitted", percent: 98 },
      { label: "CLIENT JS PAYLOAD", value: "Trimmed Bundles", percent: 93 },
    ],
    flow: [
      { step: "01", label: "FETCH", value: "Raw HTML Diff" },
      { step: "02", label: "RENDER", value: "Googlebot DOM" },
      { step: "03", label: "ROUTE", value: "SSR / ISR Fixes" },
      { step: "04", label: "TEST", value: "URL Inspection" },
    ],
    footerNote: "Built by engineers who ship Next.js & React daily",
  },
  schema: {
    id: "schema",
    shortLabel: "Schema & Hreflang",
    eyebrow: "LAYER 04 // SEMANTIC & GLOBAL",
    title: "Structured Data & Multi-Region Signals",
    summary:
      "Clean JSON-LD entity graphs help Google and AI search engines understand your services, products, reviews, and regional variants without ambiguity or markup errors.",
    bestFor: ["Multi-Country Sites", "B2B SaaS", "E-Commerce Catalogs", "AI Search Citations"],
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Globe,
    heroStatA: { value: "100%", label: "VALID JSON-LD" },
    heroStatB: { value: "0", label: "HREFLANG ERRORS" },
    bars: [
      { label: "ENTITY GRAPH CONNECTION", value: "@id Linked", percent: 98 },
      { label: "RICH RESULT ELIGIBILITY", value: "Zero Warnings", percent: 97 },
      { label: "HREFLANG RECIPROCITY", value: "US/UK/CA/AU Safe", percent: 96 },
      { label: "AI PARSER CLARITY", value: "Clean Semantics", percent: 95 },
    ],
    flow: [
      { step: "01", label: "MAP", value: "Entity Schema" },
      { step: "02", label: "AUDIT", value: "Hreflang Matrix" },
      { step: "03", label: "CODE", value: "JSON-LD Output" },
      { step: "04", label: "CHECK", value: "Rich Results Test" },
    ],
    footerNote: "Validated against Schema.org & Google Rich Results",
  },
};

// -------------------------------------------------------------
// 3. Unified Split Console — Audit Deliverables
// -------------------------------------------------------------
interface AuditModule {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Server;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  formats: string[];
}

const auditModules: AuditModule[] = [
  {
    id: "crawl-logs",
    num: "01",
    tag: "CRAWL & LOG DIAGNOSTICS",
    title: "Indexation & URL Architecture Audit",
    tagline: "Every broken chain, canonical conflict, duplicate parameter, and orphan page mapped.",
    summary:
      "We crawl your entire domain and compare it against Search Console indexing reports and server logs. You see exactly which URLs waste crawl budget and which commercial pages are hidden from Google.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: FileSearch,
    metrics: [
      { label: "STATUS CODES", value: "Full Map" },
      { label: "CANONICALS", value: "100% Audited" },
      { label: "CLICK DEPTH", value: "Visual Tree" },
    ],
    deliverables: [
      "robots.txt, XML sitemap & meta-robots conflict review",
      "Redirect chain, 4xx/5xx & soft-404 remediation sheet",
      "Canonicalization & duplicate parameter cleanup rules",
      "Internal link equity & orphaned page recovery map",
    ],
    formats: ["Screaming Frog Export", "GSC Coverage Matrix", "Redirect Rules CSV", "Log Summary"],
  },
  {
    id: "cwv-blueprint",
    num: "02",
    tag: "SPEED & CWV BLUEPRINT",
    title: "Core Web Vitals & Rendering Fix Plan",
    tagline: "Exact template-level fixes for LCP, INP, CLS, and server response time.",
    summary:
      "Instead of repeating generic Lighthouse advice like 'reduce unused JavaScript', we inspect the exact scripts, images, fonts, and hydration blocks slowing down your key templates.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Gauge,
    metrics: [
      { label: "FIELD DATA", value: "CrUX 28-Day" },
      { label: "MOBILE LAB", value: "4G Throttled" },
      { label: "TARGETS", value: "LCP / INP / CLS" },
    ],
    deliverables: [
      "Template-by-template LCP element & preload diagnosis",
      "Main-thread JS & third-party tag blocking breakdown",
      "Layout-shift (CLS) root causes with CSS fixes",
      "TTFB, edge caching & image format optimization spec",
    ],
    formats: ["DevTools Flamegraph", "CrUX Report", "Template Fix Spec", "CI Budget Config"],
  },
  {
    id: "schema-html",
    num: "03",
    tag: "SCHEMA & HTML ARCHITECTURE",
    title: "Semantic Markup & Structured Data Spec",
    tagline: "Clean heading hierarchy, SSR metadata, hreflang rules, and linked JSON-LD.",
    summary:
      "Search engines and AI crawlers rely on clean HTML semantics and structured entity graphs. We audit your headings, titles, canonicals, and schema, then deliver copy-paste JSON-LD templates.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Binary,
    metrics: [
      { label: "SCHEMA", value: "Linked @id" },
      { label: "HREFLANG", value: "Multi-Region" },
      { label: "SSR HTML", value: "Diff Verified" },
    ],
    deliverables: [
      "Raw server HTML vs. rendered DOM parity verification",
      "Copy-paste JSON-LD templates (Org, Service, Product, FAQ)",
      "H1–H3 semantic outline & metadata template rules",
      "International hreflang & regional canonical matrix",
    ],
    formats: ["JSON-LD Snippets", "DOM Parity Report", "Hreflang Matrix", "Meta Template Rules"],
  },
  {
    id: "dev-backlog",
    num: "04",
    tag: "PRIORITIZED DEV BACKLOG",
    title: "Engineering Tickets & Post-Fix QA",
    tagline: "Impact-ranked tickets your engineers can pick up immediately — plus QA sign-off.",
    summary:
      "An audit sitting in a slide deck changes zero rankings. We break every finding into clear engineering tickets ordered by ranking impact and dev effort, then verify the fixes on staging and production.",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Wrench,
    metrics: [
      { label: "PRIORITY", value: "P0 / P1 / P2" },
      { label: "WALKTHROUGH", value: "Live Dev Call" },
      { label: "RE-CRAWL QA", value: "Included" },
    ],
    deliverables: [
      "Impact-vs-effort prioritized roadmap (P0 critical first)",
      "Exact URLs, screenshots & code snippets per ticket",
      "Live walkthrough session with your engineering team",
      "Staging & post-deploy re-crawl to confirm fixes stuck",
    ],
    formats: ["Linear / Jira Export", "Executive Summary", "Recorded Walkthrough", "Post-Fix QA"],
  },
];

// -------------------------------------------------------------
// 4. Comparison Battlecards: PDF Dump vs. Engineering Audit
// -------------------------------------------------------------
const auditComparison = {
  pdfDump: [
    "Exports 2,000 automated warnings from an SEO tool without checking which ones actually matter",
    "Misses Next.js/React hydration bugs, client-side routing traps, and server log bottlenecks",
    "Hands vague advice like 'improve page speed' with zero code-level context for developers",
    "Disappears after sending the PDF — never checks whether fixes were deployed cleanly",
  ],
  engineeringAudit: [
    "Filters out tool noise and isolates the 15–25 high-impact blockers actually suppressing rankings",
    "Inspects raw server HTML, rendered DOM, CrUX field data, and Googlebot crawl logs directly",
    "Delivers Jira/Linear-ready engineering specs with exact templates, routes, and code snippets",
    "Includes a live developer walkthrough and post-deployment re-crawl QA to verify every fix",
  ],
};

// -------------------------------------------------------------
// 5. 3-Step Audit Sprint
// -------------------------------------------------------------
const auditSteps = [
  {
    step: "01",
    duration: "DAYS 1–4",
    title: "Full Crawl & Telemetry Pull",
    summary:
      "We crawl every indexable and non-indexable URL, pull Search Console and CrUX field data, and inspect raw server HTML across your core page templates.",
    outputs: [
      "Complete Screaming Frog crawl archive",
      "GSC indexation & CWV baseline snapshot",
      "Raw HTML vs. rendered DOM diff check",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    duration: "DAYS 5–9",
    title: "Root-Cause & Impact Triage",
    summary:
      "Senior technical SEOs and engineers trace each symptom back to its template or server root cause, scoring every fix by ranking upside and engineering effort.",
    outputs: [
      "P0 / P1 / P2 prioritized fix roadmap",
      "JSON-LD schema & redirect rule specs",
      "CWV waterfall & script-blocking breakdown",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    duration: "DAYS 10–14",
    title: "Dev Handoff & Post-Fix QA",
    summary:
      "We walk your developers through every priority ticket (or implement the fixes directly in your repo), then re-crawl staging and production to confirm clean indexation.",
    outputs: [
      "Live engineering walkthrough & Q&A",
      "Optional direct PR implementation",
      "Post-release re-crawl verification report",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
];

// -------------------------------------------------------------
// 6. Candid FAQs
// -------------------------------------------------------------
const AUDIT_FAQS = [
  {
    q: "How is this different from running Semrush, Ahrefs, or Screaming Frog ourselves?",
    a: "Automated crawlers flag hundreds of low-value warnings (like slightly long meta descriptions) while completely missing real architectural issues like Next.js hydration mismatches, faceted crawl traps, or misconfigured edge caches. We use those crawlers for raw data, then manually verify root causes in your HTML, Search Console, and CrUX field metrics.",
  },
  {
    q: "What access do you need to run a technical SEO audit?",
    a: "We can start with your public URL alone, but for the deepest findings we recommend read-only access to Google Search Console and GA4 (plus Cloudflare or server access logs if available). No write access is required unless you also want us to implement fixes directly.",
  },
  {
    q: "Can your team implement the technical fixes after the audit?",
    a: "Yes. Because Injaazh builds production Next.js, React, Shopify, and WordPress sites, we can either hand clean tickets to your internal developers or ship the fixes directly via pull requests — including Core Web Vitals, redirects, metadata, and JSON-LD schema.",
  },
  {
    q: "Should we run a technical audit before a website redesign or domain migration?",
    a: "Absolutely — that is the highest-leverage time to do it. Auditing before launch lets us map 1-to-1 redirects, preserve high-authority URLs, verify SSR output on staging, and avoid the 40–60% organic traffic drops that happen during rushed redesigns.",
  },
  {
    q: "How long does a complete technical SEO audit take?",
    a: "Most sites under 25,000 URLs are audited, documented, and walked through with your team within 10 to 14 days. Larger enterprise catalogs or multi-region international sites typically take 2 to 3 weeks.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function TechnicalAuditsClient() {
  const { openModal } = useProjectModal();

  const [activePlaybook, setActivePlaybook] = useState<AuditLayerKey>("crawl");
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [mobileOpenModule, setMobileOpenModule] = useState<number | null>(0);

  function handleModuleSelect(idx: number) {
    setActiveModuleIndex(idx);
    setMobileOpenModule((prev) => (prev === idx ? null : idx));
  }

  const selectedPlaybook = AUDIT_PLAYBOOKS[activePlaybook];
  const selectedModule = auditModules[activeModuleIndex];
  const SelectedModuleIcon = selectedModule.icon;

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

  function handleModuleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const count = auditModules.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveModuleIndex((prev) => (prev + 1) % count);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveModuleIndex((prev) => (prev - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveModuleIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveModuleIndex(count - 1);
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

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="ta-hero-title"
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
              <ServiceBackLink href="/services/seo" label="Back to SEO" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                  <FileSearch aria-hidden="true" className="w-3.5 h-3.5" />
                  SEO ENGINEERING // TRACK 01
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  CRAWL, CWV &amp; SCHEMA
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="ta-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  FIX WHAT <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    BLOCKS
                  </span>
                  <span className="stroke-text opacity-95">GOOGLE.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Great content stalls when search engines hit crawl traps,
                  hydration bugs, or sluggish mobile templates. We audit your
                  entire stack and hand your developers a clear, prioritized fix
                  backlog — or ship the PRs ourselves.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <FileSearch
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Crawl &amp; Log Audit
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Gauge
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Core Web Vitals
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Code2
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Next.js &amp; SSR Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Crawl Budget & Log Review",
                "LCP, INP & CLS Diagnostics",
                "JS / SSR Render Parity",
                "Canonical & Redirect Maps",
                "Validated JSON-LD Schema",
                "Dev-Ready Priority Tickets",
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
              <ServiceAuditCta onClick={() => openModal("Technical SEO Audit")}>
                Request Technical Audit
              </ServiceAuditCta>

              <a
                href="#audit-playbook"
                onClick={(e) => scrollToSection(e, "audit-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Inspect Audit Layers</span>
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
                              className="w-5 h-5 text-[color:var(--ta-ic-light)] dark:text-[color:var(--ta-ic-dark)]"
                              style={
                                {
                                  "--ta-ic-light": metric.lightAccent,
                                  "--ta-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--ta-val-light)] dark:text-[color:var(--ta-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--ta-val-light": metric.lightAccent,
                              "--ta-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedAuditCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--ta-st-light)] dark:text-[color:var(--ta-st-dark)]"
                          style={
                            {
                              "--ta-st-light": metric.lightAccent,
                              "--ta-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--ta-dot-light)] dark:bg-[var(--ta-dot-dark)]"
                            style={
                              {
                                "--ta-dot-light": metric.lightAccent,
                                "--ta-dot-dark": metric.accent,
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
            2. INTERACTIVE DIAGNOSTICS PLAYBOOK (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="audit-playbook"
          aria-labelledby="ta-playbook-heading"
          className="relative w-full py-20 md:py-28 scroll-mt-24 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-[#087889] dark:text-[#00E5FF] text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                <span>TECHNICAL INSPECTION // 04 CORE LAYERS</span>
              </div>
              <h2
                id="ta-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                DIAGNOSTICS{" "}
                <span className="italic text-[#6324FC]">BY</span>{" "}
                <span className="stroke-text opacity-95">LAYER.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or select a technical layer below to inspect the exact
                benchmarks, failure points, and verification steps we run.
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
                  aria-label="Inspect technical SEO layers"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(AUDIT_PLAYBOOKS) as AuditLayerKey[]).map((key) => {
                    const pb = AUDIT_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`ta-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="ta-pb-panel"
                        onClick={() => setActivePlaybook(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePlaybook(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-3 sm:px-6 rounded-xl sm:rounded-full font-heading text-xs sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? "bg-[#6324FC] text-white shadow-md shadow-[#6324FC]/30"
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
              id="ta-pb-panel"
              role="tabpanel"
              aria-labelledby={`ta-pb-tab-${activePlaybook}`}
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
                        className="w-8 h-[1.5px] bg-[var(--ap-bar-light)] dark:bg-[var(--ap-bar-dark)]"
                        style={
                          {
                            "--ap-bar-light": selectedPlaybook.lightAccent,
                            "--ap-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--ap-light)] dark:text-[color:var(--ap-dark)]"
                        style={
                          {
                            "--ap-light": selectedPlaybook.lightAccent,
                            "--ap-dark": selectedPlaybook.accent,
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

                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedPlaybook.bestFor.map((item) => (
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

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    DIAGNOSTIC FLOW
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--af-light)] dark:bg-[var(--af-dark)]"
                            style={
                              {
                                "--af-light": selectedPlaybook.lightAccent,
                                "--af-dark": selectedPlaybook.accent,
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
                      {/* Mobile Compact Active Layer Header */}
                      <div className="lg:hidden pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                        <div className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold text-[#5220C6] dark:text-[#A78BFA] truncate">
                          {selectedPlaybook.eyebrow}
                        </div>
                        <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
                          {selectedPlaybook.title}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPlaybook.heroStatA.value}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPlaybook.heroStatA.label}
                          </div>
                        </div>
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPlaybook.heroStatB.value}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPlaybook.heroStatB.label}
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

                      <div className="mt-4 lg:mt-7 pt-4 lg:pt-5 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs text-neutral-600 dark:text-white/60">
                          {selectedPlaybook.footerNote}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            openModal(`Technical Audit — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Check My Site</span>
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
            3. UNIFIED SPLIT CONSOLE — AUDIT DELIVERABLES
            ========================================================= */}
        <section
          aria-labelledby="ta-modules-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    DELIVERABLES // 04 AUDIT MODULES
                  </span>
                </div>
                <h2
                  id="ta-modules-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  AUDIT{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    OUTPUTS
                  </span>{" "}
                  <span className="stroke-text opacity-95">YOU SHIP.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Every audit deliverable is formatted for engineers and product
                owners — clear priority, exact URLs, and code-level fix specs.
              </p>
            </div>

            <div className="relative rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] shadow-xl dark:shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-30 transition-all duration-500"
                style={{
                  background: `linear-gradient(90deg, ${selectedModule.accent}, #6324FC 55%, transparent)`,
                }}
              />

              {/* Left 5 Columns: Recessed Selector Rail */}
              <div className="lg:col-span-5 bg-[#FAF9F6] dark:bg-[#08080D] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/[0.08] p-3.5 sm:p-5 flex flex-col">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-black/[0.07] dark:border-white/[0.07] font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                  <span>01–04 // AUDIT MODULES</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    HOVER TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Technical audit modules"
                  onKeyDown={handleModuleKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {auditModules.map((mod, idx) => {
                    const ModIcon = mod.icon;
                    const isSelected = idx === activeModuleIndex;
                    const isMobileOpen = mobileOpenModule === idx;

                    return (
                      <div key={mod.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`ta-mod-tab-${mod.id}`}
                          aria-selected={isSelected}
                          aria-controls="ta-mod-panel"
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActiveModuleIndex(idx);
                          }}
                          onClick={() => handleModuleSelect(idx)}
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
                              style={{ backgroundColor: mod.accent }}
                            />
                          )}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3.5 min-w-0">
                              <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/tab:scale-105"
                                style={{
                                  backgroundColor: isSelected
                                    ? `${mod.accent}18`
                                    : "rgba(128,128,140,0.08)",
                                  border: isSelected
                                    ? `1px solid ${mod.accent}40`
                                    : "1px solid transparent",
                                }}
                              >
                                <ModIcon
                                  aria-hidden="true"
                                  className="w-4 h-4 text-[color:var(--md-light)] dark:text-[color:var(--md-dark)]"
                                  style={
                                    {
                                      "--md-light": isSelected ? mod.lightAccent : "#52525b",
                                      "--md-dark": isSelected ? mod.accent : "#a1a1aa",
                                    } as CSSProperties
                                  }
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 dark:text-white/45 mb-0.5">
                                  {mod.num} {"//"} {mod.tag}
                                </div>
                                <div className="font-heading normal-case text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                                  {mod.title}
                                </div>
                                <p className="font-sans text-xs text-neutral-600 dark:text-white/55 leading-relaxed mt-1 line-clamp-2">
                                  {mod.tagline}
                                </p>
                              </div>
                            </div>
                            <ArrowRight
                              aria-hidden="true"
                              className={`hidden lg:block w-4 h-4 shrink-0 mt-1 transition-all duration-300 ${
                                isSelected
                                  ? "text-[#6324FC] dark:text-[#00E5FF] translate-x-0.5"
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

                        {/* Mobile & Tablet (< lg): Inline Expanded Module Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-ta-mod-${mod.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-3 pt-3 bg-white dark:bg-[#11111A] border-x border-b border-black/10 dark:border-white/10 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-3 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {mod.metrics.map((m) => (
                                    <div
                                      key={m.label}
                                      className="px-2.5 py-2.5 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07]"
                                    >
                                      <div
                                        className="font-heading normal-case text-sm sm:text-base font-bold leading-none text-[color:var(--m-kpi-light)] dark:text-[color:var(--m-kpi-dark)]"
                                        style={
                                          {
                                            "--m-kpi-light": mod.lightAccent,
                                            "--m-kpi-dark": mod.accent,
                                          } as CSSProperties
                                        }
                                      >
                                        {m.value}
                                      </div>
                                      <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-600 dark:text-white/50 mt-1 truncate">
                                        {m.label}
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <p className="font-sans text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                                  {mod.summary}
                                </p>

                                <div className="space-y-2">
                                  {mod.deliverables.map((item) => (
                                    <div
                                      key={item}
                                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-xs text-neutral-800 dark:text-white/85"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-ck-light)] dark:text-[color:var(--m-ck-dark)]"
                                        style={
                                          {
                                            "--m-ck-light": mod.lightAccent,
                                            "--m-ck-dark": mod.accent,
                                          } as CSSProperties
                                        }
                                      />
                                      <span className="leading-snug">{item}</span>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {mod.formats.map((fmt) => (
                                    <span
                                      key={fmt}
                                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07] normal-case"
                                    >
                                      {fmt}
                                    </span>
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => openModal(`Technical Audit — ${mod.title}`)}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-heading text-xs font-semibold uppercase tracking-[0.14em] shadow-md shadow-[#6324FC]/20 transition-all cursor-pointer touch-manipulation"
                                >
                                  <span>Request Technical Audit</span>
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

              {/* Right 7 Columns (Desktop Only): Integrated Spec Panel */}
              <div
                id="ta-mod-panel"
                role="tabpanel"
                aria-labelledby={`ta-mod-tab-${selectedModule.id}`}
                className="hidden lg:flex lg:col-span-7"
              >
                <CardSpotlight
                  color={selectedModule.accent}
                  elevation="none"
                  showBrackets={false}
                  className="w-full p-6 sm:p-8 lg:p-10 bg-white dark:bg-[#0B0B11] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedModule.id}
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
                              backgroundColor: `${selectedModule.accent}18`,
                              border: `1px solid ${selectedModule.accent}40`,
                            }}
                          >
                            <SelectedModuleIcon
                              aria-hidden="true"
                              className="w-6 h-6 text-[color:var(--sm-light)] dark:text-[color:var(--sm-dark)]"
                              style={
                                {
                                  "--sm-light": selectedModule.lightAccent,
                                  "--sm-dark": selectedModule.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div>
                            <div
                              className="font-mono text-[11px] uppercase tracking-[0.22em] font-bold text-[color:var(--sm-light)] dark:text-[color:var(--sm-dark)]"
                              style={
                                {
                                  "--sm-light": selectedModule.lightAccent,
                                  "--sm-dark": selectedModule.accent,
                                } as CSSProperties
                              }
                            >
                              MODULE {selectedModule.num} {"//"} {selectedModule.tag}
                            </div>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight mt-0.5">
                              {selectedModule.title}
                            </h3>
                          </div>
                        </div>

                        {/* 3-Metric Benchmark Strip */}
                        <div className="grid grid-cols-3 gap-3">
                          {selectedModule.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-2xl bg-[#F5F5F0]/80 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.08] p-3.5 sm:p-4"
                            >
                              <div
                                className="font-heading normal-case text-lg sm:text-2xl font-bold text-[color:var(--sm-light)] dark:text-[color:var(--sm-dark)] leading-none"
                                style={
                                  {
                                    "--sm-light": selectedModule.lightAccent,
                                    "--sm-dark": selectedModule.accent,
                                  } as CSSProperties
                                }
                              >
                                {m.value}
                              </div>
                              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/50 mt-1.5">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/75 leading-relaxed">
                          {selectedModule.summary}
                        </p>

                        {/* 2x2 Deliverables Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedModule.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F5F5F0]/70 dark:bg-white/[0.025] border border-black/[0.07] dark:border-white/[0.07]"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--sm-light)] dark:text-[color:var(--sm-dark)]"
                                style={
                                  {
                                    "--sm-light": selectedModule.lightAccent,
                                    "--sm-dark": selectedModule.accent,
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

                      {/* Format Chips + CTA */}
                      <div className="pt-6 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {selectedModule.formats.map((fmt) => (
                            <span
                              key={fmt}
                              className="px-3 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-white/75 normal-case"
                            >
                              {fmt}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            openModal(`Technical Audit — ${selectedModule.title}`)
                          }
                          className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-md shadow-[#6324FC]/25"
                        >
                          <span>Request Technical Audit</span>
                          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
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
            4. COMPARISON BATTLECARDS: PDF DUMP VS. ENGINEERING AUDIT
            ========================================================= */}
        <section
          aria-labelledby="ta-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>WHY MOST AUDITS COLLECT DUST</span>
              </div>
              <h2
                id="ta-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                PDF DUMP{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">CODE AUDIT.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Automated SEO tool exports overwhelm developers with false
                positives while missing the rendering and indexation bugs that
                actually hold rankings back.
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
                        Automated Tool PDF Export
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      NOISY REPORT
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {auditComparison.pdfDump.map((point) => (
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
                  Developers ignore generic PDF checklists and the real ranking
                  blockers stay live for months.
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
                        Injaazh Engineering Audit
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      SHIPPABLE SPECS
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {auditComparison.engineeringAudit.map((point) => (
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
                    Clear engineering tickets, faster sprint execution, and
                    verified post-release crawl health.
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
            5. 3-STEP AUDIT SPRINT + SIBLING SEO TRACKS
            ========================================================= */}
        <section
          aria-labelledby="ta-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>AUDIT SPRINT // 14-DAY TURNAROUND</span>
              </div>
              <h2
                id="ta-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM CRAWL{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">CLEAN CODE.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {auditSteps.map((s, idx) => (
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
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] font-bold text-[color:var(--st-light)] dark:text-[color:var(--st-dark)] mb-4"
                        style={
                          {
                            "--st-light": s.lightAccent,
                            "--st-dark": s.accent,
                          } as CSSProperties
                        }
                      >
                        PHASE {s.step} {"//"} {s.duration}
                      </span>

                      <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-3">
                        {s.title}
                      </h3>

                      <p className="font-sans font-normal dark:font-light text-sm sm:text-[15px] text-neutral-600 dark:text-white/70 leading-relaxed mb-6">
                        {s.summary}
                      </p>
                    </div>

                    <div className="relative z-10 pt-5 border-t border-black/[0.08] dark:border-white/[0.08] space-y-2.5">
                      {s.outputs.map((out) => (
                        <div
                          key={out}
                          className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-neutral-800 dark:text-white/85"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-4 h-4 shrink-0 text-[color:var(--st-light)] dark:text-[color:var(--st-dark)]"
                            style={
                              {
                                "--st-light": s.lightAccent,
                                "--st-dark": s.accent,
                              } as CSSProperties
                            }
                          />
                          <span>{out}</span>
                        </div>
                      ))}
                    </div>
                  </CardSpotlight>
                </motion.div>
              ))}
            </div>

            {/* Sibling SEO Tracks Bar */}
            <div className="rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm dark:shadow-xl">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] font-bold text-[#5220C6] dark:text-[#A78BFA] mb-1.5">
                  RELATED SEO TRACKS
                </div>
                <h3 className="font-heading normal-case text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Pair Technical Health With Content &amp; Local Authority
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services/seo/keyword-strategy"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <Target aria-hidden="true" className="w-4 h-4" />
                  <span>Keyword Strategy</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services/seo/local-rankings"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <MapPin aria-hidden="true" className="w-4 h-4" />
                  <span>Local Rankings</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. CANDID FAQ
            ========================================================= */}
        <section
          aria-labelledby="ta-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="technical-audit-faq"
              eyebrow="DIRECT ANSWERS"
              title="TECHNICAL AUDIT"
              accent="QUESTIONS."
              items={AUDIT_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="ta-cta-heading"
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
              <span>TECHNICAL SEO DIAGNOSTIC</span>
            </div>

            <h2
              id="ta-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              CLEAR THE{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                TECHNICAL
              </span>
              <br />
              <span className="stroke-text opacity-95">BOTTLENECKS.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Send us your domain. Within 24 hours, a senior technical SEO
              engineer will flag your highest-leverage crawl, speed, or schema
              issues and outline the full audit scope.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Technical SEO Audit — Closing CTA")}
              >
                Request Technical Audit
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
                <FileSearch
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                140+ Engineering Checks
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087C59] dark:text-[#00FFA3]"
                />
                Post-Deploy QA Included
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                14-Day Turnaround
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
