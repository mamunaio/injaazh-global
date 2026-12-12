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
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileSearch,
  FileText,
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
function AnimatedKeywordCounter({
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
interface KeywordMetric {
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
  icon: typeof Target;
}

const heroMetrics: KeywordMetric[] = [
  {
    id: "01",
    tag: "BUYER INTENT",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Intent-Mapped Queries",
    desc: "Every term is tagged by buying stage and matched to a specific page type before anyone writes a word.",
    status: "Commercial First",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Target,
  },
  {
    id: "02",
    tag: "CLEAN ARCHITECTURE",
    from: 10,
    to: 0,
    label: "URL Cannibalization",
    desc: "One primary topic per URL so your own service pages and blog posts stop competing against each other.",
    status: "1:1 Query-to-URL",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Layers,
  },
  {
    id: "03",
    tag: "FULL FUNNEL",
    from: 0,
    to: 3,
    suffix: " Tiers",
    label: "Pipeline Coverage",
    desc: "Balanced mix of bottom-of-funnel service pages, comparison terms, and problem-aware authority guides.",
    status: "Revenue Prioritized",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: TrendingUp,
  },
  {
    id: "04",
    tag: "DELIVERY SPEED",
    from: 0,
    to: 14,
    suffix: " Days",
    label: "Complete Blueprint",
    desc: "Go from raw search data to an actionable 90-day publishing roadmap and writer-ready page briefs.",
    status: "Ready to Publish",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Compass,
  },
];

// -------------------------------------------------------------
// 2. Interactive Funnel Playbook (Homepage Style)
// -------------------------------------------------------------
type FunnelKey = "commercial" | "comparison" | "guides" | "entities";

interface KeywordPlaybook {
  id: FunnelKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  bestFor: string[];
  accent: string;
  lightAccent: string;
  icon: typeof Target;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bars: { label: string; value: string; percent: number }[];
  flow: { step: string; label: string; value: string }[];
  footerNote: string;
}

const KEYWORD_PLAYBOOKS: Record<FunnelKey, KeywordPlaybook> = {
  commercial: {
    id: "commercial",
    shortLabel: "Commercial & Service",
    eyebrow: "TIER 01 // BOTTOM OF FUNNEL",
    title: "High-Intent Service & Solution Pages",
    summary:
      "Searchers looking for a vendor, agency, or platform right now. We map exact category modifiers, industry verticals, and regional terms directly to high-converting landing pages.",
    bestFor: ["B2B Services", "SaaS Features", "E-Commerce Categories", "Pricing Pages"],
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: Target,
    heroStatA: { value: "Top 3", label: "CONVERSION FOCUS" },
    heroStatB: { value: "1:1", label: "URL MAPPING" },
    bars: [
      { label: "BUYER PURCHASE INTENT", value: "Immediate Need", percent: 98 },
      { label: "DEMO / LEAD CONVERSION", value: "Highest ROI", percent: 96 },
      { label: "EXISTING PAGE UPGRADES", value: "Fastest Wins", percent: 94 },
      { label: "SERP FORMAT MATCH", value: "Landing Pages", percent: 97 },
    ],
    flow: [
      { step: "01", label: "AUDIT", value: "Money Pages" },
      { step: "02", label: "MINE", value: "Buyer Terms" },
      { step: "03", label: "MAP", value: "1:1 URL Plan" },
      { step: "04", label: "SHIP", value: "Page Briefs" },
    ],
    footerNote: "Always prioritized first before top-of-funnel blogging",
  },
  comparison: {
    id: "comparison",
    shortLabel: "Comparison & vs.",
    eyebrow: "TIER 02 // EVALUATION STAGE",
    title: "Alternatives, Pricing & Versus Queries",
    summary:
      "Buyers shortlisting options search '[Competitor] alternative', 'X vs Y', and 'best [category] for [use case]'. Even low search volume here often out-converts 10x larger blog posts.",
    bestFor: ["SaaS Alternatives", "Product Comparisons", "Pricing Breakdowns", "Use-Case Pages"],
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Search,
    heroStatA: { value: "4–6x", label: "CONVERSION RATE" },
    heroStatB: { value: "Low KD", label: "FAST TRACTION" },
    bars: [
      { label: "EVALUATION INTENT", value: "Shortlist Stage", percent: 96 },
      { label: "SALES ENABLEMENT VALUE", value: "Reusable By SDRs", percent: 95 },
      { label: "RANKING VELOCITY", value: "Lower Competition", percent: 92 },
      { label: "HONEST POSITIONING", value: "High Trust", percent: 97 },
    ],
    flow: [
      { step: "01", label: "SPY", value: "Rival Gaps" },
      { step: "02", label: "ANGLE", value: "Honest Matrix" },
      { step: "03", label: "BUILD", value: "VS Pages" },
      { step: "04", label: "LINK", value: "CTA Bridges" },
    ],
    footerNote: "Built from real customer objections and sales call notes",
  },
  guides: {
    id: "guides",
    shortLabel: "Problem-Aware Guides",
    eyebrow: "TIER 03 // TOPICAL AUTHORITY",
    title: "Hub-and-Spoke Authority Clusters",
    summary:
      "Instead of random disconnected articles, every guide supports a core commercial hub with deliberate internal links, real examples, and answers to the questions buyers ask before hiring.",
    bestFor: ["Technical Guides", "Playbooks", "Cost Calculators", "Checklist Hubs"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: BookOpen,
    heroStatA: { value: "3–5", label: "CORE CLUSTERS" },
    heroStatB: { value: "100%", label: "INTERLINKED" },
    bars: [
      { label: "TOPICAL DEPTH", value: "Full Sub-Topics", percent: 96 },
      { label: "INTERNAL LINK EQUITY", value: "Flows To Hubs", percent: 98 },
      { label: "READER RETENTION", value: "Zero Fluff", percent: 94 },
      { label: "LONG-TAIL CAPTURE", value: "Compounding", percent: 95 },
    ],
    flow: [
      { step: "01", label: "SEED", value: "Core Pillars" },
      { step: "02", label: "GROUP", value: "Sub-Topics" },
      { step: "03", label: "BRIEF", value: "H2/H3 Specs" },
      { step: "04", label: "LINK", value: "Hub Mesh" },
    ],
    footerNote: "Every supporting post links back to a commercial page",
  },
  entities: {
    id: "entities",
    shortLabel: "AI Search & Entities",
    eyebrow: "TIER 04 // MODERN SEARCH",
    title: "Entity Mapping & AI Overview Readiness",
    summary:
      "Google AI Overviews, Perplexity, and ChatGPT pull concise, well-structured facts tied to clear entities. We bake question-led headings, entity coverage, and FAQ blocks into every brief.",
    bestFor: ["AI Overviews", "Featured Snippets", "People Also Ask", "Brand Citations"],
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Brain,
    heroStatA: { value: "Direct", label: "ANSWER BLOCKS" },
    heroStatB: { value: "100%", label: "ENTITY SCOPED" },
    bars: [
      { label: "SEMANTIC ENTITY COVERAGE", value: "Complete Context", percent: 97 },
      { label: "PAA & SNIPPET STRUCTURE", value: "Concise Answers", percent: 96 },
      { label: "CITATION READINESS", value: "Original Data", percent: 94 },
      { label: "SCHEMA ALIGNMENT", value: "FAQ + Article", percent: 98 },
    ],
    flow: [
      { step: "01", label: "SERP", value: "PAA & Forums" },
      { step: "02", label: "ENTITY", value: "Concept Graph" },
      { step: "03", label: "FORMAT", value: "Answer Blocks" },
      { step: "04", label: "VERIFY", value: "Citation Check" },
    ],
    footerNote: "Designed for both classic Google SERPs and AI citations",
  },
};

// -------------------------------------------------------------
// 3. Unified Split Console — Strategy Deliverables
// -------------------------------------------------------------
interface StrategyModule {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof FileText;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  formats: string[];
}

const strategyModules: StrategyModule[] = [
  {
    id: "intent-matrix",
    num: "01",
    tag: "MASTER INTENT MATRIX",
    title: "Scored Keyword & Revenue Universe",
    tagline: "Filtered down to real buyer queries — scored by intent, difficulty, and business fit.",
    summary:
      "We do not dump 10,000 unedited rows from Ahrefs into a spreadsheet. Every query is grouped by parent topic, verified against live Google SERPs, and scored for commercial value so you know what to publish first.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Target,
    metrics: [
      { label: "SERP CHECKED", value: "100% Manual" },
      { label: "INTENT TAGS", value: "4 Stages" },
      { label: "CANNIBALIZATION", value: "0 Conflicts" },
    ],
    deliverables: [
      "Master keyword sheet grouped by parent topic & intent",
      "Existing page upgrade list (quick wins on positions 4–20)",
      "New commercial & comparison URL recommendations",
      "Cannibalization cleanup map for overlapping URLs",
    ],
    formats: ["Google Sheets / Notion", "Intent Matrix", "Quick-Win List", "URL Map"],
  },
  {
    id: "competitor-gaps",
    num: "02",
    tag: "COMPETITOR GAP MAP",
    title: "Rival Traffic & Missing Topic Analysis",
    tagline: "See exactly which commercial pages drive your competitors' leads — and what they missed.",
    summary:
      "We dissect 4 to 6 of your closest organic competitors to uncover the exact landing pages, comparison hubs, and topic clusters bringing their best traffic, plus high-value gaps nobody in your market owns yet.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Search,
    metrics: [
      { label: "COMPETITORS", value: "4–6 Deep Dive" },
      { label: "GAP TOPICS", value: "Priority Ranked" },
      { label: "SERP PROOF", value: "Live Snapshots" },
    ],
    deliverables: [
      "Top traffic-driving commercial URLs per competitor",
      "High-intent keywords rivals rank for that you miss",
      "Untapped customer questions from Reddit, forums & PAA",
      "Difficulty vs. authority realistic win timeline",
    ],
    formats: ["Competitor Matrix", "Gap Shortlist", "Forum Mining Log", "Win Forecast"],
  },
  {
    id: "cluster-architecture",
    num: "03",
    tag: "HUB & SPOKE ARCHITECTURE",
    title: "Topic Clusters & Internal Link Blueprint",
    tagline: "A clean visual map connecting every guide, comparison page, and service hub.",
    summary:
      "Publishing isolated blog posts rarely moves competitive service pages. We design 3 to 5 tight topic clusters with explicit anchor-text rules so every new piece strengthens your highest-converting URLs.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Layers,
    metrics: [
      { label: "CLUSTERS", value: "3–5 Core Hubs" },
      { label: "LINK RULES", value: "Anchor Mapped" },
      { label: "ROADMAP", value: "90-Day Sprint" },
    ],
    deliverables: [
      "Visual hub-and-spoke site architecture diagram",
      "Internal linking & anchor-text distribution rules",
      "90-day prioritized publishing & refresh calendar",
      "Seasonal demand windows & refresh intervals",
    ],
    formats: ["Cluster Diagram", "90-Day Calendar", "Link Mesh Rules", "Refresh Plan"],
  },
  {
    id: "page-briefs",
    num: "04",
    tag: "WRITER-READY PAGE BRIEFS",
    title: "Detailed SEO Briefs Writers Actually Like",
    tagline: "Exact search intent, H2/H3 structure, entities, FAQs, and internal links per page.",
    summary:
      "Writers cannot produce ranking content from a single keyword in a spreadsheet. Each brief gives your writer (or our content team) the exact angle, competitor gaps, required headings, and CTA path.",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: FileText,
    metrics: [
      { label: "STRUCTURE", value: "H1–H3 Outline" },
      { label: "ENTITIES", value: "SERP Verified" },
      { label: "AI READY", value: "FAQ + Answers" },
    ],
    deliverables: [
      "Target query, secondary cluster terms & exact search intent",
      "Recommended title tag, meta description & URL slug",
      "H2/H3 outline with key questions, stats & proof points",
      "Internal link targets, schema type & conversion CTA",
    ],
    formats: ["Notion / Docs Briefs", "Heading Outlines", "Entity Checklist", "Meta Specs"],
  },
];

// -------------------------------------------------------------
// 4. Comparison Battlecards
// -------------------------------------------------------------
const strategyComparison = {
  volumeChasing: [
    "Sorts keywords purely by monthly search volume and ignores whether searchers ever buy",
    "Creates 4 overlapping blog posts targeting the same topic, causing internal cannibalization",
    "Hands writers a bare keyword list with zero SERP context, angle, or internal link plan",
    "Never revisits existing pages sitting on Page 2 that could reach Top 3 in weeks",
  ],
  intentStrategy: [
    "Prioritizes bottom-of-funnel service, comparison, and high-intent regional queries first",
    "Maps every parent topic 1-to-1 to a single canonical URL with clean hub-and-spoke links",
    "Equips writers with complete briefs covering entities, buyer objections, and AI-ready answers",
    "Combines fast existing-page upgrades with a structured 90-day new-content roadmap",
  ],
};

// -------------------------------------------------------------
// 5. 3-Step Strategy Sprint
// -------------------------------------------------------------
const strategySteps = [
  {
    step: "01",
    duration: "DAYS 1–4",
    title: "Demand & Competitor Mining",
    summary:
      "We pull your Search Console history, interview your team on highest-margin offers, and mine competitor pages, PAA boxes, and customer forums for real buyer language.",
    outputs: [
      "GSC quick-win & decay analysis",
      "4–6 competitor commercial page audit",
      "Customer question & objection log",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    duration: "DAYS 5–9",
    title: "Intent Clustering & URL Mapping",
    summary:
      "We group queries by real SERP overlap, assign every priority cluster to an existing or new URL, and eliminate cannibalization across your site.",
    outputs: [
      "Master intent-scored keyword universe",
      "1:1 URL-to-topic mapping sheet",
      "Hub-and-spoke internal link blueprint",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    duration: "DAYS 10–14",
    title: "90-Day Roadmap & Page Briefs",
    summary:
      "We sequence the highest-ROI pages into a 90-day publishing sprint, deliver writer-ready briefs for the first batch, and walk your team through execution.",
    outputs: [
      "90-day prioritized publishing calendar",
      "Writer-ready SEO briefs for top pages",
      "Live strategy walkthrough & handoff",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
];

// -------------------------------------------------------------
// 6. Candid FAQs
// -------------------------------------------------------------
const KEYWORD_FAQS = [
  {
    q: "Why not just target the keywords with the highest monthly search volume?",
    a: "High-volume broad keywords are usually informational and ultra-competitive — they bring students and researchers, not customers. A bottom-of-funnel query with 90 monthly searches from buyers ready to hire almost always generates more pipeline than a broad blog term with 9,000 searches.",
  },
  {
    q: "Do we need to delete our existing blog posts or start over?",
    a: "Rarely. We first audit your Google Search Console data to see which existing pages already have impressions or backlinks. Usually we upgrade, consolidate, or redirect overlapping posts while keeping everything that already earns qualified traffic.",
  },
  {
    q: "How do you prevent keyword cannibalization across our website?",
    a: "Before writing anything new, we check live Google SERPs to see whether two keywords belong on the same page or separate pages. Every parent topic is assigned to exactly one target URL in your master map.",
  },
  {
    q: "Can your team also write and publish the pages from these briefs?",
    a: "Yes. You can hand our briefs straight to your in-house writers, or pair this track with our Editorial Writing and Copywriting teams so we handle drafting, on-page SEO, internal linking, and publishing end to end.",
  },
  {
    q: "How often should a keyword strategy be refreshed?",
    a: "We build a 90-day execution roadmap upfront, then recommend a focused quarterly review using fresh Search Console query data, seasonal trends, and new product launches so your content calendar never goes stale.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function KeywordStrategyClient() {
  const { openModal } = useProjectModal();

  const [activePlaybook, setActivePlaybook] = useState<FunnelKey>("commercial");
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [mobileOpenModule, setMobileOpenModule] = useState<number | null>(0);

  function handleModuleSelect(idx: number) {
    setActiveModuleIndex(idx);
    setMobileOpenModule((prev) => (prev === idx ? null : idx));
  }

  const selectedPlaybook = KEYWORD_PLAYBOOKS[activePlaybook];
  const selectedModule = strategyModules[activeModuleIndex];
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
    const count = strategyModules.length;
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
          aria-labelledby="ks-hero-title"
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
                  <Target aria-hidden="true" className="w-3.5 h-3.5" />
                  SEO ENGINEERING // TRACK 02
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  INTENT &amp; TOPIC ARCHITECTURE
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="ks-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  RANK FOR <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    BUYERS,
                  </span>
                  <span className="stroke-text opacity-95">NOT CLICKS.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Publishing articles without a clear search-intent map burns
                  budget fast. We research how your real customers search, map
                  every commercial topic 1-to-1 to a URL, and deliver
                  writer-ready briefs built to convert.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Target
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Commercial Intent
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Layers
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Topic Clusters
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Brain
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    AI Search Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Commercial Keyword Universe",
                "SERP-Verified Intent Tags",
                "Competitor Gap Teardown",
                "Hub & Spoke Link Blueprint",
                "Writer-Ready Page Briefs",
                "90-Day Publishing Roadmap",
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
              <ServiceAuditCta onClick={() => openModal("Keyword & Content Strategy")}>
                Plan My Keyword Strategy
              </ServiceAuditCta>

              <a
                href="#keyword-playbook"
                onClick={(e) => scrollToSection(e, "keyword-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Intent Tiers</span>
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
                              className="w-5 h-5 text-[color:var(--ks-ic-light)] dark:text-[color:var(--ks-ic-dark)]"
                              style={
                                {
                                  "--ks-ic-light": metric.lightAccent,
                                  "--ks-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--ks-val-light)] dark:text-[color:var(--ks-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--ks-val-light": metric.lightAccent,
                              "--ks-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedKeywordCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--ks-st-light)] dark:text-[color:var(--ks-st-dark)]"
                          style={
                            {
                              "--ks-st-light": metric.lightAccent,
                              "--ks-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--ks-dot-light)] dark:bg-[var(--ks-dot-dark)]"
                            style={
                              {
                                "--ks-dot-light": metric.lightAccent,
                                "--ks-dot-dark": metric.accent,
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
            2. INTERACTIVE FUNNEL PLAYBOOK (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="keyword-playbook"
          aria-labelledby="ks-playbook-heading"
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
                <span>SEARCH INTENT ARCHITECTURE // 04 TIERS</span>
              </div>
              <h2
                id="ks-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                INTENT{" "}
                <span className="italic text-[#6324FC]">BY</span>{" "}
                <span className="stroke-text opacity-95">FUNNEL STAGE.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or select a query tier below to see how we structure
                service pages, comparison hubs, authority guides, and AI-ready
                answers.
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
                  aria-label="Explore keyword intent tiers"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(KEYWORD_PLAYBOOKS) as FunnelKey[]).map((key) => {
                    const pb = KEYWORD_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`ks-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="ks-pb-panel"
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
              id="ks-pb-panel"
              role="tabpanel"
              aria-labelledby={`ks-pb-tab-${activePlaybook}`}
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
                        className="w-8 h-[1.5px] bg-[var(--kp-bar-light)] dark:bg-[var(--kp-bar-dark)]"
                        style={
                          {
                            "--kp-bar-light": selectedPlaybook.lightAccent,
                            "--kp-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--kp-light)] dark:text-[color:var(--kp-dark)]"
                        style={
                          {
                            "--kp-light": selectedPlaybook.lightAccent,
                            "--kp-dark": selectedPlaybook.accent,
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
                    RESEARCH &amp; MAPPING FLOW
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--kf-light)] dark:bg-[var(--kf-dark)]"
                            style={
                              {
                                "--kf-light": selectedPlaybook.lightAccent,
                                "--kf-dark": selectedPlaybook.accent,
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
                      {/* Mobile Compact Active Tier Header */}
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
                            openModal(`Keyword Strategy — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Map My Market</span>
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
            3. UNIFIED SPLIT CONSOLE — STRATEGY DELIVERABLES
            ========================================================= */}
        <section
          aria-labelledby="ks-modules-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    DELIVERABLES // 04 STRATEGY MODULES
                  </span>
                </div>
                <h2
                  id="ks-modules-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  STRATEGY{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    OUTPUTS
                  </span>{" "}
                  <span className="stroke-text opacity-95">THAT RANK.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Clear, organized documents your content, SEO, and product teams
                can execute from immediately — no raw spreadsheet dumps.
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
                  <span>01–04 // STRATEGY MODULES</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    HOVER TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Keyword strategy modules"
                  onKeyDown={handleModuleKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {strategyModules.map((mod, idx) => {
                    const ModIcon = mod.icon;
                    const isSelected = idx === activeModuleIndex;
                    const isMobileOpen = mobileOpenModule === idx;

                    return (
                      <div key={mod.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`ks-mod-tab-${mod.id}`}
                          aria-selected={isSelected}
                          aria-controls="ks-mod-panel"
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
                              key={`mobile-ks-mod-${mod.id}`}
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
                                  onClick={() => openModal(`Keyword Strategy — ${mod.title}`)}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-heading text-xs font-semibold uppercase tracking-[0.14em] shadow-md shadow-[#6324FC]/20 transition-all cursor-pointer touch-manipulation"
                                >
                                  <span>Plan My Keyword Strategy</span>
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
                id="ks-mod-panel"
                role="tabpanel"
                aria-labelledby={`ks-mod-tab-${selectedModule.id}`}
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
                            openModal(`Keyword Strategy — ${selectedModule.title}`)
                          }
                          className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-md shadow-[#6324FC]/25"
                        >
                          <span>Plan My Keyword Strategy</span>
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
            4. COMPARISON BATTLECARDS: VOLUME CHASING VS. BUYER INTENT
            ========================================================= */}
        <section
          aria-labelledby="ks-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>WHY TRAFFIC DOES NOT ALWAYS CONVERT</span>
              </div>
              <h2
                id="ks-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                VOLUME CHASING{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">BUYER INTENT.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                A spreadsheet sorted by search volume leads teams to write
                glossary posts nobody buys from. Here is what changes when you
                map keywords to revenue.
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
                        Raw Volume Keyword Lists
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      EMPTY CLICKS
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {strategyComparison.volumeChasing.map((point) => (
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
                  Months of content production that brings passive readers
                  instead of qualified leads.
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
                        Injaazh Intent Architecture
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      PIPELINE FIRST
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {strategyComparison.intentStrategy.map((point) => (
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
                    Every page published has a clear search job, internal link
                    path, and conversion goal.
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
            5. 3-STEP STRATEGY SPRINT + SIBLING SEO TRACKS
            ========================================================= */}
        <section
          aria-labelledby="ks-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>STRATEGY SPRINT // 14-DAY BLUEPRINT</span>
              </div>
              <h2
                id="ks-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM DATA{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">ROADMAP.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {strategySteps.map((s, idx) => (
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
                  Back Your Content Map With Technical &amp; Local SEO
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services/seo/technical-audits"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <FileSearch aria-hidden="true" className="w-4 h-4" />
                  <span>Technical Audits</span>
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
          aria-labelledby="ks-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="keyword-strategy-faq"
              eyebrow="DIRECT ANSWERS"
              title="KEYWORD STRATEGY"
              accent="QUESTIONS."
              items={KEYWORD_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="ks-cta-heading"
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
              <span>BUYER-INTENT KEYWORD BLUEPRINT</span>
            </div>

            <h2
              id="ks-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              STOP GUESSING{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                WHAT TO
              </span>
              <br />
              <span className="stroke-text opacity-95">PUBLISH NEXT.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your domain and top two competitors. Within 24 hours, we
              will highlight your biggest commercial keyword gaps and outline
              your 14-day strategy sprint.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Keyword & Content Strategy — Closing CTA")}
              >
                Plan My Keyword Strategy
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
                <Target
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                SERP-Verified Intent
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087C59] dark:text-[#00FFA3]"
                />
                Zero Cannibalization
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Writer-Ready Briefs
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
