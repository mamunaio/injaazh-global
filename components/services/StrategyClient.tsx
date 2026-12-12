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
  Compass,
  Cpu,
  Database,
  Eye,
  Gauge,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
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
function AnimatedStrategyCounter({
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
interface StrategyMetric {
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
  icon: typeof Compass;
}

const heroMetrics: StrategyMetric[] = [
  {
    id: "01",
    tag: "FAST CLARITY",
    from: 0,
    to: 14,
    suffix: " Days",
    label: "Diagnostic Turnaround",
    desc: "Go from messy legacy systems, unclear dashboards, or UX debt to a concrete, impact-ranked roadmap in two weeks.",
    status: "No 6-Month Discovery",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Compass,
  },
  {
    id: "02",
    tag: "ADVISORY SCOPE",
    from: 0,
    to: 3,
    suffix: " Tracks",
    label: "Tech, Data & UX",
    desc: "Digital modernization, executive business intelligence, and product UX audits led by engineers who actually ship.",
    status: "Builder-Led",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Layers,
  },
  {
    id: "03",
    tag: "EXECUTION FIT",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Ticket-Ready Specs",
    desc: "Every strategic recommendation translates into phased engineering milestones, data schemas, or Figma action items.",
    status: "Jira / Linear Ready",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Target,
  },
  {
    id: "04",
    tag: "ZERO FLUFF",
    from: 10,
    to: 0,
    label: "Shelf-Ware Decks",
    desc: "No 120-page theoretical consulting PDFs that sit unopened. Clear trade-offs, cost estimates, and sequence order.",
    status: "Decision Focused",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: ShieldCheck,
  },
];

// -------------------------------------------------------------
// 2. Unified Split Console — 3 Core Strategy Tracks
// -------------------------------------------------------------
interface StrategyTrack {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  href: string;
  accent: string;
  lightAccent: string;
  icon: typeof Cpu;
  kpis: { value: string; label: string }[];
  deliverables: string[];
  stack: string[];
}

const strategyTracks: StrategyTrack[] = [
  {
    id: "digital-transformation",
    num: "01",
    tag: "MODERNIZATION & ARCHITECTURE",
    title: "Digital Transformation",
    tagline: "Phased legacy modernization, API integration, and zero-downtime migration roadmaps.",
    summary:
      "Ripping out a legacy system all at once is how enterprise budgets burn. We audit your current stack, isolate the highest-cost bottlenecks, and design a phased modernization plan your team can ship safely.",
    href: "/services/strategy/digital-transformation",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Cpu,
    kpis: [
      { value: "Phased", label: "Zero Big-Bang Risk" },
      { value: "TCO", label: "Cost-Modeled" },
      { value: "Cloud", label: "& API Ready" },
    ],
    deliverables: [
      "Legacy stack, vendor lock-in & technical-debt audit",
      "Target architecture blueprint & API integration map",
      "Phased 90-day / 12-month migration & cutover plan",
      "Build-vs-buy cost comparison & engineering staffing plan",
    ],
    stack: ["Next.js & Edge", "Cloud APIs", "PostgreSQL", "Zero-Downtime Migrations"],
  },
  {
    id: "business-intelligence",
    num: "02",
    tag: "DATA PIPELINES & KPI DASHBOARDS",
    title: "Business Intelligence",
    tagline: "Unified executive dashboards connecting web analytics, CRM pipeline, and real revenue.",
    summary:
      "When finance, marketing, and sales pull conflicting numbers from four spreadsheets every Monday, decisions slow down. We build clean event pipelines and live executive dashboards anchored to one source of truth.",
    href: "/services/strategy/business-intelligence",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: BarChart3,
    kpis: [
      { value: "Live", label: "Real-Time KPIs" },
      { value: "1", label: "Source of Truth" },
      { value: "CAC/LTV", label: "Margin Tracked" },
    ],
    deliverables: [
      "KPI taxonomy & single-definition metric dictionary",
      "Server-side GA4, CRM & Stripe data pipeline unification",
      "Executive Looker Studio / BI dashboards by role",
      "Automated anomaly alerts & weekly leadership summaries",
    ],
    stack: ["BigQuery", "Looker Studio", "GA4 Server-Side", "CRM + Stripe Sync"],
  },
  {
    id: "ux-audits",
    num: "03",
    tag: "HEURISTICS, SPEED & ACCESSIBILITY",
    title: "UX & Accessibility Audits",
    tagline: "Evidence-backed usability teardown, WCAG 2.2 AA compliance, and prioritized fix backlogs.",
    summary:
      "Before funding a costly redesign, find out exactly where users get stuck today. We inspect your live product and funnels across desktop and mobile, flag accessibility risks, and rank every fix by business impact.",
    href: "/services/strategy/ux-audits",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Eye,
    kpis: [
      { value: "WCAG", label: "2.2 AA Checked" },
      { value: "100%", label: "Flow Annotated" },
      { value: "10 Days", label: "Full Teardown" },
    ],
    deliverables: [
      "End-to-end heuristic & user-journey friction teardown",
      "WCAG 2.2 AA contrast, keyboard & screen-reader audit",
      "Heatmap, scroll & mobile usability diagnostics",
      "Prioritized Figma annotations & engineering fix tickets",
    ],
    stack: ["Microsoft Clarity", "WCAG 2.2 AA", "Figma Annotations", "GA4 Funnels"],
  },
];

// -------------------------------------------------------------
// 3. Homepage-Style Strategic Readiness Studio
// -------------------------------------------------------------
type StrategyModeKey = "modernize" | "bi" | "ux" | "adhoc";

interface StrategyPlaybook {
  id: StrategyModeKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Cpu;
  flow: { step: string; label: string; value: string }[];
  baseClarity: string;
  baseClarityLabel: string;
  baseReadiness: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const ORG_SCALES = [
  { id: "growth", label: "Growth Team", caption: "10–50 Staff", mult: 0.96 },
  { id: "mid", label: "Mid-Market", caption: "50–250 Staff", mult: 1.0 },
  { id: "multi", label: "Multi-Brand", caption: "250+ / Portfolio", mult: 1.04 },
] as const;

const STRATEGY_PLAYBOOKS: Record<StrategyModeKey, StrategyPlaybook> = {
  modernize: {
    id: "modernize",
    shortLabel: "Modernization",
    eyebrow: "POSTURE 01 // PHASED ARCHITECTURE",
    title: "De-Risked Stack Modernization",
    summary:
      "Replace brittle monoliths and manual spreadsheet glue step by step — shipping measurable speed and cost wins in quarter one without halting day-to-day operations.",
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: Cpu,
    flow: [
      { step: "01", label: "MAP", value: "Systems & Debt" },
      { step: "02", label: "COST", value: "Build vs. Buy" },
      { step: "03", label: "PHASE", value: "Strangler Plan" },
      { step: "04", label: "SHIP", value: "Zero-Downtime" },
    ],
    baseClarity: "90 Days",
    baseClarityLabel: "FIRST MILESTONE",
    baseReadiness: 95,
    bars: [
      { label: "MIGRATION RISK CONTROL", value: "Phased Cutover", percent: 97 },
      { label: "INFRASTRUCTURE COST CLARITY", value: "Full TCO Model", percent: 95 },
      { label: "ENGINEERING ALIGNMENT", value: "Ticket-Level Spec", percent: 96 },
      { label: "VENDOR LOCK-IN REDUCTION", value: "Open Standards", percent: 94 },
    ],
    footerNote: "Written by principal architects — never non-technical generalists",
  },
  bi: {
    id: "bi",
    shortLabel: "Executive BI",
    eyebrow: "POSTURE 02 // SINGLE SOURCE OF TRUTH",
    title: "Real-Time Revenue & Pipeline Telemetry",
    summary:
      "Unify web analytics, ad spend, CRM deals, and Stripe billing into clean, role-specific dashboards so leadership sees real CAC, payback, and margin in seconds.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: BarChart3,
    flow: [
      { step: "01", label: "DEFINE", value: "Metric Dictionary" },
      { step: "02", label: "PIPE", value: "ETL / Server Sync" },
      { step: "03", label: "MODEL", value: "Clean Warehouse" },
      { step: "04", label: "VIEW", value: "Live Dashboards" },
    ],
    baseClarity: "1",
    baseClarityLabel: "METRIC TRUTH",
    baseReadiness: 96,
    bars: [
      { label: "CROSS-TEAM DATA PARITY", value: "100% Unified", percent: 98 },
      { label: "REPORTING PREP TIME", value: "-90% Manual Work", percent: 96 },
      { label: "ATTRIBUTION PRECISION", value: "CRM + Revenue", percent: 95 },
      { label: "EXECUTIVE SCANNABILITY", value: "Role Views", percent: 97 },
    ],
    footerNote: "Eliminates Monday morning spreadsheet reconciliation",
  },
  ux: {
    id: "ux",
    shortLabel: "UX & A11y Audit",
    eyebrow: "POSTURE 03 // EVIDENCE-LED PRODUCT",
    title: "Usability, Conversion & WCAG Teardown",
    summary:
      "Pinpoint every broken flow, confusing form, mobile layout trap, and accessibility gap across your web app or site — ranked cleanly by revenue and risk impact.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Eye,
    flow: [
      { step: "01", label: "WATCH", value: "Live Flows" },
      { step: "02", label: "SCORE", value: "Severity Matrix" },
      { step: "03", label: "MOCK", value: "Figma Fixes" },
      { step: "04", label: "VERIFY", value: "Post-Fix QA" },
    ],
    baseClarity: "10 Days",
    baseClarityLabel: "FULL TEARDOWN",
    baseReadiness: 97,
    bars: [
      { label: "FRICTION IDENTIFICATION", value: "Annotated Flows", percent: 98 },
      { label: "WCAG 2.2 AA COVERAGE", value: "Contrast + Keyboard", percent: 97 },
      { label: "MOBILE USABILITY DEPTH", value: "Real Devices", percent: 96 },
      { label: "DEV HANDOFF CLARITY", value: "P0 / P1 / P2", percent: 95 },
    ],
    footerNote: "Saves months of blind redesign work by fixing what matters first",
  },
  adhoc: {
    id: "adhoc",
    shortLabel: "Ad-Hoc Guessing",
    eyebrow: "BASELINE // WHY ROADMAPS STALL",
    title: "Unmeasured Projects & Siloed Tools",
    summary:
      "Green-lighting expensive rebuilds based on gut feel, running four conflicting dashboards, and shipping new features while core UX bottlenecks stay broken.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "GUESS", value: "No Baseline" },
      { step: "02", label: "BUILD", value: "Scope Creep" },
      { step: "03", label: "CLASH", value: "Conflicting KPIs" },
      { step: "04", label: "REWORK", value: "Missed ROI" },
    ],
    baseClarity: "40%+",
    baseClarityLabel: "REWORK WASTE",
    baseReadiness: 34,
    bars: [
      { label: "ROADMAP CONFIDENCE", value: "Opinion Driven", percent: 32 },
      { label: "DATA RELIABILITY", value: "Broken Spreadsheets", percent: 36 },
      { label: "DELIVERY PREDICTABILITY", value: "Frequent Delays", percent: 30 },
      { label: "CAPITAL EFFICIENCY", value: "High Sunk Cost", percent: 28 },
    ],
    footerNote: "Two weeks of builder-led clarity prevents six months of rework",
  },
};

// -------------------------------------------------------------
// 4. 4-Stage Advisory Lifecycle
// -------------------------------------------------------------
const lifecycleStages = [
  {
    id: "audit",
    step: "01",
    duration: "DAYS 1–4",
    title: "Systems, Data & UX Audit",
    summary:
      "We inspect your live product, codebase, analytics, and stakeholder goals directly — separating real structural constraints from surface symptoms.",
    outputs: [
      "Technical, data & UX baseline snapshot",
      "Stakeholder interview & bottleneck synthesis",
      "Risk & technical-debt inventory",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "scoring",
    step: "02",
    duration: "DAYS 5–8",
    title: "Bottleneck & ROI Scoring",
    summary:
      "Every finding is scored by business upside, engineering effort, and risk so leadership can see the highest-leverage moves immediately.",
    outputs: [
      "Impact-vs-effort priority matrix (P0 / P1 / P2)",
      "Build-vs-buy & TCO cost comparison",
      "Quick-win list shippable in under 2 weeks",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "blueprint",
    step: "03",
    duration: "DAYS 9–14",
    title: "Phased Execution Blueprint",
    summary:
      "We turn decisions into concrete architecture diagrams, data schemas, annotated Figma fixes, and phased 90-day sprint tickets ready for your team (or ours).",
    outputs: [
      "System architecture & data-flow diagrams",
      "Phased 90-day sprint roadmap & budget",
      "Executive walkthrough & Q&A session",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "delivery",
    step: "04",
    duration: "OPTIONAL",
    title: "Execution Oversight & QA",
    summary:
      "You can execute the blueprint internally, bring us in as fractional technical/data advisors, or have our engineering and design teams build it end to end.",
    outputs: [
      "Optional fractional CTO / Principal oversight",
      "PR, data-pipeline & UX QA checkpoints",
      "Quarterly roadmap recalibration",
    ],
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// 5. Comparison Battlecards
// -------------------------------------------------------------
const strategyComparison = {
  consultingDecks: [
    "Charges 6 figures for 12 weeks of interviews that end in a vague 100-slide PowerPoint",
    "Written by junior analysts who have never deployed a production app or data warehouse",
    "Recommends massive rip-and-replace overhauls that stall operations for a year",
    "Walks away the moment the deck is presented — zero accountability for implementation",
  ],
  builderStrategy: [
    "Delivers a sharp, actionable blueprint in 14 days backed by real code, data, and UX audits",
    "Led directly by principal engineers, data architects, and product designers who ship daily",
    "Sequences phased, zero-downtime milestones that unlock measurable ROI inside quarter one",
    "Hands over ticket-ready specs your team can build — or lets our builders execute cleanly",
  ],
};

// -------------------------------------------------------------
// 6. Strategy & Intelligence Stack
// -------------------------------------------------------------
const strategyTooling = [
  { name: "BigQuery & Postgres", role: "Unified Data Warehousing" },
  { name: "Looker Studio & BI", role: "Executive KPI Telemetry" },
  { name: "Server-Side GA4", role: "First-Party Event Tracking" },
  { name: "Architecture Specs", role: "System & API Diagrams" },
  { name: "Microsoft Clarity", role: "Behavioral UX Evidence" },
  { name: "WCAG 2.2 AA Audits", role: "Accessibility Compliance" },
  { name: "Linear & Jira Specs", role: "Shippable Dev Backlogs" },
  { name: "Next.js & Cloud Ops", role: "Modernization Benchmarks" },
];

// -------------------------------------------------------------
// 7. Candid FAQs
// -------------------------------------------------------------
const STRATEGY_FAQS = [
  {
    q: "Can we hire Injaazh just for a strategy or audit sprint without a build retainer?",
    a: "Yes. Every strategy track (Digital Transformation, Business Intelligence, or UX Audits) is scoped as a standalone, fixed-timeline engagement. You walk away with full ownership of every diagram, spec, and dashboard — with zero obligation to hire us for implementation.",
  },
  {
    q: "How is your strategy work different from traditional management consultancies?",
    a: "Traditional consultancies hand you high-level slides written by people who do not write code or configure data pipelines. Our strategy sprints are led by senior engineers, analysts, and product designers — so every recommendation is technically feasible, costed realistically, and ready for sprint planning.",
  },
  {
    q: "How long does a typical strategy or audit sprint take?",
    a: "Most UX Audits and BI Foundations wrap in 10 to 14 days. Complex multi-system Digital Transformation roadmaps typically take 2 to 4 weeks depending on codebase and stakeholder count.",
  },
  {
    q: "Will you work alongside our internal engineering or product team?",
    a: "Absolutely. We treat your internal leads as partners — pairing with them during discovery, validating trade-offs together, and formatting deliverables directly into your existing Linear, Jira, Notion, or Figma workspace.",
  },
  {
    q: "Should we start with Digital Transformation, Business Intelligence, or a UX Audit?",
    a: "If slow legacy code or manual operations block growth, start with Digital Transformation. If leadership lacks trustworthy revenue and attribution dashboards, start with Business Intelligence. If users drop off inside your live site or app, start with a UX Audit.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function StrategyClient() {
  const { openModal } = useProjectModal();

  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [mobileOpenTrack, setMobileOpenTrack] = useState<number | null>(0);
  const [activePlaybook, setActivePlaybook] = useState<StrategyModeKey>("modernize");
  const [orgScaleIdx, setOrgScaleIdx] = useState(1);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  function handleTrackSelect(idx: number) {
    setActiveTrackIndex(idx);
    setMobileOpenTrack((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setActiveStageIdx(idx);
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  const selectedTrack = strategyTracks[activeTrackIndex];
  const SelectedTrackIcon = selectedTrack.icon;
  const selectedPlaybook = STRATEGY_PLAYBOOKS[activePlaybook];
  const selectedOrgScale = ORG_SCALES[orgScaleIdx];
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
    const count = strategyTracks.length;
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

  const adjustedReadiness = Math.min(
    100,
    Math.round(selectedPlaybook.baseReadiness * selectedOrgScale.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="str-hero-title"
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
                  <Compass aria-hidden="true" className="w-3.5 h-3.5" />
                  SERVICE PILLAR 06 // STRATEGY
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  TRANSFORMATION, BI &amp; UX AUDITS
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="str-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  CLARITY <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    BEFORE
                  </span>
                  <span className="stroke-text opacity-95">CODE.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  The most expensive engineering mistake is building the wrong
                  thing fast. Our principal architects, data analysts, and UX
                  leads untangle legacy stacks, unify KPIs, and deliver clear
                  execution roadmaps in two weeks.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Modernization
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BarChart3
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Executive BI
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    UX &amp; WCAG Audits
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Legacy Modernization Roadmaps",
                "Build-vs-Buy TCO Modeling",
                "Unified Executive BI Dashboards",
                "GA4, CRM & Stripe Pipelines",
                "Heuristic & Funnel UX Audits",
                "WCAG 2.2 AA Accessibility",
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
              <ServiceAuditCta onClick={() => openModal("Digital Strategy & Diagnostic Review")}>
                Book a Strategy Review
              </ServiceAuditCta>

              <a
                href="#strategy-tracks"
                onClick={(e) => scrollToSection(e, "strategy-tracks")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore 3 Strategy Tracks</span>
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
                              className="w-5 h-5 text-[color:var(--st-ic-light)] dark:text-[color:var(--st-ic-dark)]"
                              style={
                                {
                                  "--st-ic-light": metric.lightAccent,
                                  "--st-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--st-val-light)] dark:text-[color:var(--st-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--st-val-light": metric.lightAccent,
                              "--st-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedStrategyCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--st-st-light)] dark:text-[color:var(--st-st-dark)]"
                          style={
                            {
                              "--st-st-light": metric.lightAccent,
                              "--st-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--st-dot-light)] dark:bg-[var(--st-dot-dark)]"
                            style={
                              {
                                "--st-dot-light": metric.lightAccent,
                                "--st-dot-dark": metric.accent,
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
            2. UNIFIED SPLIT CONSOLE — OUR 3 CORE STRATEGY TRACKS
            ========================================================= */}
        <section
          id="strategy-tracks"
          aria-labelledby="str-tracks-heading"
          className="relative w-full py-16 md:py-24 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    SPECIALIZED ADVISORY DIVISIONS
                  </span>
                </div>
                <h2
                  id="str-tracks-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR 3 CORE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    STRATEGY
                  </span>{" "}
                  <span className="stroke-text opacity-95">TRACKS.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Hover or select an advisory track below to inspect its scope,
                deliverables, and tooling — or open its full breakdown.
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
                  <span>01–03 // STRATEGY TRACKS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    HOVER TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Strategy service tracks"
                  onKeyDown={handleTrackKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {strategyTracks.map((track, idx) => {
                    const TrackIcon = track.icon;
                    const isSelected = idx === activeTrackIndex;
                    const isMobileOpen = mobileOpenTrack === idx;

                    return (
                      <div key={track.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`str-track-tab-${track.id}`}
                          aria-selected={isSelected}
                          aria-expanded={isMobileOpen}
                          aria-controls="str-track-panel"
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
                                  className="w-4 h-4 text-[color:var(--tr-ic-light)] dark:text-[color:var(--tr-ic-dark)]"
                                  style={
                                    {
                                      "--tr-ic-light": isSelected ? track.lightAccent : "#52525b",
                                      "--tr-ic-dark": isSelected ? track.accent : "#a1a1aa",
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

                        {/* Mobile & Tablet (< lg): Inline Accordion Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-track-${track.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-1 pt-1 bg-white dark:bg-[#11111A] border-x border-b border-black/10 dark:border-white/10 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-3.5 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {track.kpis.map((kpi) => (
                                    <div
                                      key={kpi.label}
                                      className="px-2.5 py-2.5 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07]"
                                    >
                                      <div
                                        className="font-heading normal-case text-base font-bold leading-none text-[color:var(--m-tr-light)] dark:text-[color:var(--m-tr-dark)]"
                                        style={
                                          {
                                            "--m-tr-light": track.lightAccent,
                                            "--m-tr-dark": track.accent,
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
                                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07]"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>

                                <Link
                                  href={track.href}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs tracking-wider uppercase font-bold shadow-md shadow-[#6324FC]/20 transition-all"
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
                id="str-track-panel"
                role="tabpanel"
                aria-labelledby={`str-track-tab-${selectedTrack.id}`}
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
            3. HOMEPAGE-STYLE STRATEGIC READINESS STUDIO
            ========================================================= */}
        <section
          aria-labelledby="str-studio-heading"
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
                <span>STRATEGIC READINESS BENCHMARK</span>
              </div>
              <h2
                id="str-studio-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                STRATEGY{" "}
                <span className="italic text-[#6324FC]">READINESS</span>{" "}
                <span className="stroke-text opacity-95">STUDIO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover between advisory disciplines and company scales to see how
                builder-led diagnostics eliminate expensive rework.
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
                  aria-label="Compare strategy postures"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(STRATEGY_PLAYBOOKS) as StrategyModeKey[]).map((key) => {
                    const pb = STRATEGY_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;
                    const isNegativeKey = key === "adhoc";

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`str-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="str-pb-panel"
                        onClick={() => setActivePlaybook(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePlaybook(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-3 sm:px-6 rounded-xl sm:rounded-full font-heading text-xs sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? isNegativeKey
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
              id="str-pb-panel"
              role="tabpanel"
              aria-labelledby={`str-pb-tab-${activePlaybook}`}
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
                        className="w-8 h-[1.5px] bg-[var(--sp-bar-light)] dark:bg-[var(--sp-bar-dark)]"
                        style={
                          {
                            "--sp-bar-light": selectedPlaybook.lightAccent,
                            "--sp-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--sp-light)] dark:text-[color:var(--sp-dark)]"
                        style={
                          {
                            "--sp-light": selectedPlaybook.lightAccent,
                            "--sp-dark": selectedPlaybook.accent,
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

                {/* Org Scale Selector (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    <span>ORGANIZATION SCALE</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA]">
                      {selectedOrgScale.caption}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {ORG_SCALES.map((scale, idx) => {
                      const active = idx === orgScaleIdx;
                      return (
                        <button
                          key={scale.id}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setOrgScaleIdx(idx);
                          }}
                          onClick={() => setOrgScaleIdx(idx)}
                          className={`normal-case rounded-2xl p-3.5 text-left border transition-all duration-300 cursor-pointer ${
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

                {/* 4-Node Advisory Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    ADVISORY SEQUENCE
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
                          {selectedOrgScale.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPlaybook.baseClarity}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPlaybook.baseClarityLabel}
                          </div>
                        </div>
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {adjustedReadiness}
                            <span className="text-xl text-neutral-400 dark:text-white/40">
                              /100
                            </span>
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            EXECUTION READINESS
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

                      {/* Mobile Inline Org Scale Toggle */}
                      <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/[0.08]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                            ORGANIZATION SCALE
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA]">
                            {selectedOrgScale.caption}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {ORG_SCALES.map((scale, idx) => {
                            const active = idx === orgScaleIdx;
                            return (
                              <button
                                key={`m-${scale.id}`}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setOrgScaleIdx(idx)}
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
                          onClick={() =>
                            openModal(`Strategy Review — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Scope This Sprint</span>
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
            4. 4-STAGE ADVISORY LIFECYCLE
            ========================================================= */}
        <section
          aria-labelledby="str-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>ADVISORY CADENCE // 04 PHASES</span>
              </div>
              <h2
                id="str-lifecycle-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                HOW WE{" "}
                <span className="italic text-[#6324FC]">MAP</span>{" "}
                <span className="stroke-text opacity-95">EXECUTION.</span>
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
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] font-bold text-[color:var(--m-lc-light)] dark:text-[color:var(--m-lc-dark)] mb-1"
                          style={
                            {
                              "--m-lc-light": stage.lightAccent,
                              "--m-lc-dark": stage.accent,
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
                              <div className="font-mono text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/45">
                                CONCRETE DELIVERABLES
                              </div>
                              {stage.outputs.map((out) => (
                                <div
                                  key={out}
                                  className="p-3 rounded-xl bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-white/85"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-st-light)] dark:text-[color:var(--m-st-dark)]"
                                    style={
                                      {
                                        "--m-st-light": stage.lightAccent,
                                        "--m-st-dark": stage.accent,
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
            5. COMPARISON BATTLECARDS: CONSULTING DECKS VS. BUILDER STRATEGY
            ========================================================= */}
        <section
          aria-labelledby="str-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>WHY STRATEGY DECKS COLLECT DUST</span>
              </div>
              <h2
                id="str-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                SLIDE DECKS{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">BUILDER SPECS.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Strategy is only useful when engineers, analysts, and designers
                can execute it on Monday morning.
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
                        Traditional Advisory Decks
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      SHELF-WARE
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {strategyComparison.consultingDecks.map((point) => (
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
                  Leaves leadership with buzzwords and no clear engineering path
                  forward.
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
                        Injaazh Builder-Led Strategy
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      SHIPPABLE
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {strategyComparison.builderStrategy.map((point) => (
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
                    Clear trade-offs, honest timelines, and ticket-ready
                    execution specs your team can act on immediately.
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
            6. STRATEGY & INTELLIGENCE STACK
            ========================================================= */}
        <section
          aria-labelledby="str-stack-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-3">
                  DIAGNOSTICS &amp; TELEMETRY
                </div>
                <h2
                  id="str-stack-heading"
                  className="font-heading text-3xl sm:text-5xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR STRATEGY{" "}
                  <span className="italic text-[#6324FC]">STACK.</span>
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/65 max-w-md">
                Real data warehouses, server-side event pipelines, and
                production architecture specs — never guesswork.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {strategyTooling.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-2xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 transition-all duration-300 hover:border-[#6324FC]/45 motion-safe:hover:-translate-y-1 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Database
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
            7. CANDID STRATEGY FAQ
            ========================================================= */}
        <section
          aria-labelledby="str-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="strategy-faq"
              eyebrow="DIRECT ANSWERS"
              title="STRATEGY"
              accent="QUESTIONS."
              items={STRATEGY_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            8. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="str-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <Compass
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>EXECUTIVE DIAGNOSTIC &amp; ROADMAP</span>
            </div>

            <h2
              id="str-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              DE-RISK YOUR{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                NEXT
              </span>
              <br />
              <span className="stroke-text opacity-95">BIG BUILD.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Tell us what is slowing your stack, data, or product down today.
              Within 24 hours, a principal architect will outline a fixed-scope
              diagnostic sprint to get you clear answers fast.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Digital Strategy & Diagnostic Review — Closing CTA")}
              >
                Book a Strategy Review
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Client Outcomes</span>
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
                Standalone Fixed Sprints
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Principal-Led Audits
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Ticket-Ready Deliverables
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
