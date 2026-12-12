"use client";

import { useState, useEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  XCircle,
  BarChart3,
  Database,
  Target,
  TrendingUp,
  ShieldAlert,
  Clock,
  Layers,
  Activity,
  GitMerge,
  Sparkles,
  LineChart,
} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceBackLink from "@/components/services/ServiceBackLink";
import ServiceFaq from "@/components/services/ServiceFaq";

// -------------------------------------------------------------
// Animated Hero Telemetry Counter
// -------------------------------------------------------------
function AnimatedBiMetric({
  prefix = "",
  target,
  suffix = "",
  decimals = 0,
}: {
  prefix?: string;
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setVal(target));
      return () => cancelAnimationFrame(id);
    }
    const start = performance.now();
    const duration = 1150;
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

// -------------------------------------------------------------
// 1. Hero Telemetry Metrics (4 Colored Animated Cards)
// -------------------------------------------------------------
const heroMetrics = [
  {
    id: "01",
    tag: "METRIC PARITY",
    prefix: "",
    target: 1,
    suffix: " Truth",
    decimals: 0,
    label: "Shared KPI Dictionary",
    detail:
      "Sales, marketing, and finance read the exact same revenue, CAC, and conversion definitions — ending conflicting slide decks.",
    status: "ZERO DISCREPANCIES",
    icon: GitMerge,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    lightBorderHover: "hover:border-[#6324FC]/45",
  },
  {
    id: "02",
    tag: "REPORTING PREP",
    prefix: "-",
    target: 90,
    suffix: "%",
    decimals: 0,
    label: "Manual CSV Hours Cut",
    detail:
      "Automated pipelines replace Monday-morning copy-pasting from ad platforms, Stripe, and CRM exports.",
    status: "LIVE AUTO-SYNC",
    icon: Clock,
    accent: "#00E5FF",
    lightAccent: "#087889",
    lightBorderHover: "hover:border-[#00E5FF]/50",
  },
  {
    id: "03",
    tag: "FIRST LIVE VIEW",
    prefix: "",
    target: 14,
    suffix: " Days",
    decimals: 0,
    label: "Pipeline to Dashboard",
    detail:
      "Go from fragmented analytics to a clean, role-specific executive dashboard inside a two-week foundation sprint.",
    status: "RAPID ROLLOUT",
    icon: BarChart3,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    lightBorderHover: "hover:border-[#00FFA3]/50",
  },
  {
    id: "04",
    tag: "REVENUE LINKED",
    prefix: "",
    target: 100,
    suffix: "%",
    decimals: 0,
    label: "CRM & Billing Verified",
    detail:
      "Every marketing channel and funnel step reconciles directly against closed-won CRM deals and real Stripe billing.",
    status: "ATTRIBUTION READY",
    icon: Target,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    lightBorderHover: "hover:border-[#F59E0B]/50",
  },
];

// -------------------------------------------------------------
// 2. Unified Split Console — 4 Intelligence Layers
// -------------------------------------------------------------
const biModules = [
  {
    id: "01",
    tag: "EVENT COLLECTION",
    title: "Server-Side Tracking & GA4",
    subtitle: "Capture clean first-party events across your site and app without ad-blocker gaps.",
    icon: Activity,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    summary:
      "Garbage tracking produces garbage dashboards. We design a strict event schema, configure server-side GTM and GA4, enforce UTM hygiene, and validate every signup, lead, and purchase event before modeling begins.",
    kpis: [
      { value: "First-Party", label: "SERVER-SIDE GTM" },
      { value: "Typed", label: "EVENT SCHEMA" },
      { value: "QA Verified", label: "ZERO DUPLICATES" },
    ],
    deliverables: [
      "Full GA4 & server-side Google Tag Manager setup",
      "Standardized event taxonomy & UTM naming governance",
      "Form, checkout & product-activation conversion tracking",
      "Consent-safe, privacy-compliant data collection audit",
    ],
    stack: ["GA4", "Server-Side GTM", "PostHog", "Event Taxonomy"],
  },
  {
    id: "02",
    tag: "DATA WAREHOUSING",
    title: "BigQuery, Postgres & SQL Modeling",
    subtitle: "Join ad spend, web sessions, CRM pipeline, and Stripe billing inside one clean warehouse.",
    icon: Database,
    accent: "#00E5FF",
    lightAccent: "#087889",
    summary:
      "We eliminate brittle VLOOKUP spreadsheets by syncing your operational tools into BigQuery or PostgreSQL, then writing documented SQL / dbt models that compute revenue, margin, and cohorts reliably every hour.",
    kpis: [
      { value: "BigQuery", label: "OR POSTGRESQL" },
      { value: "SQL / dbt", label: "VERSIONED LOGIC" },
      { value: "Hourly", label: "AUTOMATED SYNC" },
    ],
    deliverables: [
      "Automated ETL connectors for Ads, CRM, GA4 & Stripe",
      "Clean, version-controlled SQL / dbt transformation models",
      "Shared KPI dictionary signed off by leadership",
      "Automated data-freshness & schema-break alerts",
    ],
    stack: ["BigQuery", "PostgreSQL", "dbt / SQL", "Airbyte / ETL"],
  },
  {
    id: "03",
    tag: "EXECUTIVE DASHBOARDS",
    title: "Role-Specific Live BI Views",
    subtitle: "Give founders, marketing leads, and ops teams crisp views built for weekly decisions.",
    icon: BarChart3,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    summary:
      "Nobody reads a 40-chart dashboard. We design scannable Looker Studio, Metabase, or custom Next.js dashboards tailored to each role — surfacing the 6 to 8 numbers that actually trigger action.",
    kpis: [
      { value: "Role Views", label: "CEO / MKT / OPS" },
      { value: "Real-Time", label: "LIVE REFRESH" },
      { value: "Drill-Down", label: "CAMPAIGN TO DEAL" },
    ],
    deliverables: [
      "Executive P&L, pipeline & growth overview dashboard",
      "Marketing channel spend, ROAS & funnel conversion view",
      "Product retention, cohort & feature-usage scorecard",
      "Automated weekly Slack / email KPI digest summaries",
    ],
    stack: ["Looker Studio", "Metabase", "Custom Next.js BI", "Slack Digests"],
  },
  {
    id: "04",
    tag: "REVENUE ATTRIBUTION",
    title: "CAC, Payback & Churn Signals",
    subtitle: "Know which channels create profitable long-term customers — and spot churn early.",
    icon: TrendingUp,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    summary:
      "Platform-reported ROAS always over-claims credit. By tying touchpoints to closed-won CRM deals and recurring billing, we show real blended CAC, payback months, cohort LTV, and early account-health drops.",
    kpis: [
      { value: "True CAC", label: "& PAYBACK PERIOD" },
      { value: "Cohort LTV", label: "BY CHANNEL" },
      { value: "Early Alert", label: "CHURN SIGNALS" },
    ],
    deliverables: [
      "Multi-touch channel attribution tied to CRM revenue",
      "Cohort retention & LTV payback curves by acquisition source",
      "Account-usage drop & churn-risk alert triggers",
      "90-day budget reallocation & optimization brief",
    ],
    stack: ["HubSpot / Salesforce", "Stripe API", "Cohort SQL", "Anomaly Alerts"],
  },
];

// -------------------------------------------------------------
// 3. Data Clarity Benchmark Studio (Homepage-Style Interactive)
// -------------------------------------------------------------
type BiModeKey = "executive" | "attribution" | "cohorts" | "silos";

interface BiPlaybook {
  id: BiModeKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof BarChart3;
  flow: { step: string; label: string; value: string }[];
  baseTimeline: string;
  baseTimelineLabel: string;
  baseScore: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const DATA_VOLUMES = [
  { id: "starter", label: "< 100k Events", sub: "Growth Stack", mult: 0.98 },
  { id: "scale", label: "1M+ Events", sub: "BigQuery Scale", mult: 1.0 },
  { id: "ent", label: "Multi-Region", sub: "Enterprise BI", mult: 1.02 },
] as const;

const BI_PLAYBOOKS: Record<BiModeKey, BiPlaybook> = {
  executive: {
    id: "executive",
    shortLabel: "Executive KPI Hub",
    eyebrow: "VIEW 01 // LEADERSHIP CLARITY",
    title: "One Live Board-Ready Scorecard",
    summary:
      "Pull revenue, net retention, pipeline velocity, and blended CAC into a single real-time executive dashboard that updates automatically before every weekly standup.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: BarChart3,
    flow: [
      { step: "01", label: "SYNC", value: "CRM + Stripe" },
      { step: "02", label: "MODEL", value: "Clean SQL" },
      { step: "03", label: "VIEW", value: "Live KPIs" },
      { step: "04", label: "DIGEST", value: "Monday Slack" },
    ],
    baseTimeline: "14 Days",
    baseTimelineLabel: "FIRST LIVE HUB",
    baseScore: 97,
    bars: [
      { label: "CROSS-TEAM NUMBER PARITY", value: "100% Unified", percent: 99 },
      { label: "REPORTING PREP SAVED", value: "-90% Manual Work", percent: 96 },
      { label: "DATA FRESHNESS", value: "Hourly Refresh", percent: 97 },
      { label: "EXECUTIVE SCANNABILITY", value: "Zero Clutter", percent: 96 },
    ],
    footerNote: "Ends the 'whose spreadsheet is right?' debate in leadership meetings",
  },
  attribution: {
    id: "attribution",
    shortLabel: "Channel Attribution",
    eyebrow: "VIEW 02 // REVENUE-TIED MARKETING",
    title: "Real CAC & ROAS Beyond Ad Platforms",
    summary:
      "Reconcile Google Ads, Meta, LinkedIn, and organic SEO directly against closed-won CRM revenue so budget moves toward channels that actually pay back.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Target,
    flow: [
      { step: "01", label: "CAPTURE", value: "Server UTMs" },
      { step: "02", label: "MATCH", value: "CRM Deals" },
      { step: "03", label: "VERIFY", value: "Stripe Cash" },
      { step: "04", label: "SHIFT", value: "Winning Spend" },
    ],
    baseTimeline: "Real CAC",
    baseTimelineLabel: "PER CHANNEL",
    baseScore: 96,
    bars: [
      { label: "TRACKING COVERAGE", value: "Server-Side GA4", percent: 97 },
      { label: "CLOSED-REVENUE MATCHING", value: "CRM + Billing", percent: 96 },
      { label: "WASTED SPEND VISIBILITY", value: "Campaign Level", percent: 95 },
      { label: "BUDGET CONFIDENCE", value: "Payback Verified", percent: 97 },
    ],
    footerNote: "Stops ad platforms from double-counting the same conversion",
  },
  cohorts: {
    id: "cohorts",
    shortLabel: "Cohort & Churn",
    eyebrow: "VIEW 03 // RETENTION INTELLIGENCE",
    title: "LTV Curves & Early Churn Signals",
    summary:
      "Track how each signup cohort retains over 30, 60, and 180 days, and trigger automated outreach when high-value accounts show sudden usage drops.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: LineChart,
    flow: [
      { step: "01", label: "GROUP", value: "Signup Cohorts" },
      { step: "02", label: "SCORE", value: "Usage Health" },
      { step: "03", label: "DETECT", value: "Drop-Off Risk" },
      { step: "04", label: "RETAIN", value: "CS Alert" },
    ],
    baseTimeline: "Weekly",
    baseTimelineLabel: "CHURN RADAR",
    baseScore: 95,
    bars: [
      { label: "COHORT GRANULARITY", value: "Plan & Channel", percent: 96 },
      { label: "EARLY WARNING LEAD TIME", value: "Weeks Ahead", percent: 94 },
      { label: "EXPANSION SIGNALS", value: "Seat / Usage Cap", percent: 95 },
      { label: "NET RETENTION CLARITY", value: "NRR / GRR Live", percent: 97 },
    ],
    footerNote: "Gives customer success weeks of lead time before renewals lapse",
  },
  silos: {
    id: "silos",
    shortLabel: "Spreadsheet Silos",
    eyebrow: "BASELINE // WHY TEAMS FLY BLIND",
    title: "Manual CSV Exports & Conflicting Tabs",
    summary:
      "Marketing reports one ROAS in Google Ads, sales tracks another number in HubSpot, and finance reconciles Stripe three weeks late — leaving leadership guessing.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "EXPORT", value: "6 Manual CSVs" },
      { step: "02", label: "PASTE", value: "Broken Formulas" },
      { step: "03", label: "DEBATE", value: "3 Revenue Totals" },
      { step: "04", label: "GUESS", value: "Late Decisions" },
    ],
    baseTimeline: "30 Days",
    baseTimelineLabel: "REPORTING LAG",
    baseScore: 29,
    bars: [
      { label: "NUMBER TRUSTWORTHINESS", value: "Conflicting Tabs", percent: 26 },
      { label: "TIME WASTED ON PREP", value: "10+ Hrs / Week", percent: 30 },
      { label: "ATTRIBUTION ACCURACY", value: "Platform Inflated", percent: 28 },
      { label: "DECISION SPEED", value: "Always Lagging", percent: 32 },
    ],
    footerNote: "Two weeks of BI modeling permanently eliminates manual CSV chaos",
  },
};

// -------------------------------------------------------------
// 4. 4-Stage BI Delivery Lifecycle
// -------------------------------------------------------------
const lifecycleStages = [
  {
    id: "dictionary",
    step: "01",
    duration: "DAYS 1–3",
    title: "Metric Dictionary & Source Audit",
    summary:
      "We audit your existing GA4, ad accounts, CRM, and billing exports, then lock in one written KPI dictionary so every department agrees on how metrics are calculated.",
    outputs: [
      "Signed-off KPI dictionary (CAC, LTV, NRR, ROAS)",
      "Tracking gap & broken-event audit report",
      "Source-to-warehouse architecture blueprint",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "modeling",
    step: "02",
    duration: "DAYS 4–7",
    title: "Pipeline & Warehouse Modeling",
    summary:
      "We configure server-side event tracking, connect automated ETL syncs into BigQuery or PostgreSQL, and write clean, documented SQL / dbt models.",
    outputs: [
      "Server-side GA4 / GTM & CRM sync pipelines",
      "Version-controlled BigQuery / Postgres SQL models",
      "Automated data-freshness & anomaly checks",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "dashboards",
    step: "03",
    duration: "DAYS 8–12",
    title: "Executive Dashboards & QA",
    summary:
      "We build crisp, role-specific dashboards in Looker Studio, Metabase, or Next.js and reconcile every chart line-by-line against your source billing and CRM records.",
    outputs: [
      "Executive, Marketing & Retention live dashboards",
      "Line-by-line parity QA against Stripe & CRM",
      "Fast filter controls by date, channel, and segment",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "handover",
    step: "04",
    duration: "DAYS 13–14",
    title: "Alerts, Training & Handover",
    summary:
      "We wire up automated weekly Slack/email digests, walk your leadership team through every view live, and hand over full admin ownership of every pipeline and query.",
    outputs: [
      "Weekly Slack / email executive KPI digests",
      "Recorded team walkthrough & SQL documentation",
      "100% ownership inside your cloud & BI accounts",
    ],
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 5. Comparison Battlecards
// -------------------------------------------------------------
const comparisonData = {
  silos: [
    "Spends hours every Monday exporting CSVs from ad managers, GA4, and CRM into brittle sheets",
    "Produces three different revenue or lead numbers depending on who built the slide deck",
    "Trusts self-reported ad-platform ROAS that double-counts conversions across channels",
    "Delivers static monthly PDFs that are already outdated before leadership reads them",
    "Locks logic inside opaque formulas only one analyst understands",
  ],
  injaazh: [
    "Automates hourly syncs from GA4, ads, CRM, and billing straight into BigQuery or Postgres",
    "Enforces one documented KPI dictionary shared across founders, marketing, sales, and finance",
    "Reconciles every marketing dollar directly against closed-won CRM deals and real cash collected",
    "Delivers live role-specific dashboards plus automated Slack alerts when KPIs shift",
    "Hands over clean, version-controlled SQL models hosted inside your own cloud accounts",
  ],
};

// -------------------------------------------------------------
// 6. BI & Analytics Stack (8 Tools)
// -------------------------------------------------------------
const biTooling = [
  { name: "BigQuery & Postgres", role: "Unified Data Warehouse" },
  { name: "Looker Studio & Metabase", role: "Executive BI Views" },
  { name: "Server-Side GA4", role: "First-Party Event Data" },
  { name: "Google Tag Manager", role: "Governed Tagging Layer" },
  { name: "dbt & SQL Models", role: "Versioned KPI Logic" },
  { name: "HubSpot & Salesforce", role: "CRM Pipeline Sync" },
  { name: "Stripe & Billing APIs", role: "Verified Cash Revenue" },
  { name: "Slack & Email Digests", role: "Proactive KPI Alerts" },
];

// -------------------------------------------------------------
// 7. Candid FAQs (Exact parity with page.tsx FAQPage JSON-LD)
// -------------------------------------------------------------
const BI_FAQS = [
  {
    q: "Do we need a dedicated data engineering team to maintain what you build?",
    a: "No. We design lean, managed pipelines using BigQuery or PostgreSQL, automated connectors, and clean SQL models hosted inside your own accounts. Most clients run the entire stack effortlessly with minimal monthly cloud cost and zero full-time data hires.",
  },
  {
    q: "Which BI dashboard tools do you build on?",
    a: "We match the tool to your team's workflow — typically Looker Studio for fast, free Google-ecosystem sharing, Metabase for self-service SQL exploration, or a custom Next.js internal portal when you want embedded telemetry inside your own product.",
  },
  {
    q: "Can you fix our broken GA4 and ad attribution before building dashboards?",
    a: "Yes — in fact, we insist on it. Dashboards built on broken event tracking only visualize bad numbers faster. Stage one of every BI sprint audits and repairs your GA4, server-side GTM, and UTM capture before modeling starts.",
  },
  {
    q: "How long does it take to launch our first live executive dashboard?",
    a: "Most BI Foundation sprints go from initial source audit to a verified, live executive dashboard in 14 days. Larger multi-entity or enterprise warehouse rollouts typically take 3 to 4 weeks.",
  },
  {
    q: "Who owns the warehouse, SQL models, and dashboards after handover?",
    a: "You own 100% of everything. Every BigQuery project, connector, SQL repository, and dashboard is created directly inside your organization's accounts with full documentation and team training.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function BusinessIntelligenceClient() {
  const { openModal } = useProjectModal();

  const [activeModIdx, setActiveModIdx] = useState(0);
  const [mobileOpenMod, setMobileOpenMod] = useState<number | null>(0);
  const [activePlaybook, setActivePlaybook] = useState<BiModeKey>("executive");
  const [volIdx, setVolIdx] = useState(1);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  function handleModSelect(idx: number) {
    setActiveModIdx(idx);
    setMobileOpenMod((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setActiveStageIdx(idx);
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  const selectedModule = biModules[activeModIdx];
  const SelectedModIcon = selectedModule.icon;
  const selectedPlaybook = BI_PLAYBOOKS[activePlaybook];
  const selectedVol = DATA_VOLUMES[volIdx];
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

  function handleModuleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const count = biModules.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveModIdx((prev) => (prev + 1) % count);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveModIdx((prev) => (prev - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveModIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveModIdx(count - 1);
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

  const adjustedScore = Math.min(
    100,
    Math.round(selectedPlaybook.baseScore * selectedVol.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="bi-hero-title"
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
              <ServiceBackLink href="/services/strategy" label="Back to Strategy" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <BarChart3 aria-hidden="true" className="w-3.5 h-3.5" />
                  STRATEGY {"//"} TRACK 02
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  WAREHOUSE, ATTRIBUTION &amp; LIVE BI
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-8">
                <h1
                  id="bi-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  ONE SOURCE{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">OF</span>{" "}
                  <span className="stroke-text">TRUTH.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-5">
                  Unify web analytics, ad spend, CRM deals, and billing into one clean data model and live executive dashboard — so leadership makes fast decisions on numbers everyone trusts.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/55">
                  <span>BigQuery &amp; SQL</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>Live Looker BI</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>True CAC &amp; LTV</span>
                </div>
              </div>
            </div>

            {/* 6 Capability Pills */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {[
                "Server-Side GA4 & GTM",
                "BigQuery & Postgres Models",
                "Executive Looker Dashboards",
                "CRM & Stripe Revenue Sync",
                "CAC / LTV & Cohort Views",
                "Automated Anomaly Alerts",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-xs font-medium text-neutral-700 dark:text-white/80"
                >
                  <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#A78BFA]" />
                  {pill}
                </span>
              ))}
            </div>

            {/* Hero Actions */}
            <div className="flex flex-wrap items-center gap-4 mb-16">
              <ServiceAuditCta onClick={() => openModal("Business Intelligence")}>
                Request a BI Architecture Study
              </ServiceAuditCta>
              <a
                href="#bi-modules"
                onClick={(e) => scrollToSection(e, "bi-modules")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Inspect 4 BI Layers
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4 Colored Animated Telemetry Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {heroMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.id}
                    style={
                      {
                        "--bi-val-light": metric.lightAccent,
                        "--bi-val-dark": metric.accent,
                      } as React.CSSProperties
                    }
                    className={`group relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#0B0B10]/90 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.16)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-1 ${metric.lightBorderHover}`}
                  >
                    {/* Sweeping top shimmer line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${metric.accent}, transparent)`,
                      }}
                    />

                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `${metric.accent}18`,
                          border: `1px solid ${metric.accent}35`,
                          color: metric.lightAccent,
                        }}
                      >
                        <Icon
                          aria-hidden="true"
                          className="w-5 h-5 text-[color:var(--bi-val-light)] dark:text-[color:var(--bi-val-dark)]"
                        />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                        {metric.id} {"//"} {metric.tag}
                      </span>
                    </div>

                    <div className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-2 text-[color:var(--bi-val-light)] dark:text-[color:var(--bi-val-dark)]">
                      <AnimatedBiMetric
                        prefix={metric.prefix}
                        target={metric.target}
                        suffix={metric.suffix}
                        decimals={metric.decimals}
                      />
                    </div>

                    <h2 className="font-heading normal-case text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                      {metric.label}
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/65 font-light leading-relaxed mb-5">
                      {metric.detail}
                    </p>

                    <div className="pt-3.5 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
                      <span
                        className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse"
                        style={{ backgroundColor: metric.accent }}
                      />
                      <span>{metric.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            2. UNIFIED SPLIT CONSOLE — 4 INTELLIGENCE LAYERS
            ========================================================= */}
        <section
          id="bi-modules"
          aria-labelledby="bi-modules-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    END-TO-END DATA ARCHITECTURE
                  </span>
                </div>
                <h2
                  id="bi-modules-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  4 INTELLIGENCE{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">LAYERS.</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                Hover or select any layer to inspect how we collect clean events, model revenue in SQL, and surface live executive telemetry.
              </p>
            </div>

            {/* Unified Split Console Container */}
            <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="h-[2px] w-full bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#00FFA3]" />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Recessed Rail */}
                <div
                  role="tablist"
                  aria-label="Business intelligence architecture layers"
                  onKeyDown={handleModuleKeyDown}
                  className="lg:col-span-5 bg-[#F4F3EE]/90 dark:bg-[#07070B] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-white/45">
                    <span>01–04 {"//"} BI ARCHITECTURE</span>
                    <span>SELECT TO INSPECT</span>
                  </div>

                  {biModules.map((mod, idx) => {
                    const ModIcon = mod.icon;
                    const isActive = idx === activeModIdx;
                    const isMobileOpen = mobileOpenMod === idx;
                    return (
                      <div key={mod.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-expanded={isMobileOpen}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActiveModIdx(idx);
                          }}
                          onClick={() => handleModSelect(idx)}
                          className={`flex-1 w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 relative overflow-hidden cursor-pointer touch-manipulation ${
                            isActive
                              ? `bg-white dark:bg-[#101018] border-[#6324FC]/45 dark:border-[#6324FC]/60 shadow-[0_12px_28px_-14px_rgba(99,36,252,0.28)] ${
                                  isMobileOpen ? "rounded-b-none lg:rounded-b-2xl" : ""
                                }`
                              : "bg-white/60 dark:bg-white/[0.02] border-black/[0.07] dark:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.04]"
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full"
                              style={{ backgroundColor: mod.accent }}
                            />
                          )}
                          <div className="flex items-start gap-3.5">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                              style={{
                                backgroundColor: `${mod.accent}18`,
                                border: `1px solid ${mod.accent}35`,
                                color: mod.lightAccent,
                              }}
                            >
                              <ModIcon aria-hidden="true" className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                                  {mod.id} {"//"} {mod.tag}
                                </span>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className={`hidden lg:block w-4 h-4 transition-transform duration-300 ${
                                    isActive
                                      ? "text-[#6324FC] dark:text-[#A78BFA] translate-x-0.5 -translate-y-0.5"
                                      : "text-neutral-400 dark:text-white/30"
                                  }`}
                                />
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`lg:hidden w-5 h-5 shrink-0 text-neutral-500 dark:text-white/55 transition-transform duration-300 ${
                                    isMobileOpen ? "rotate-180 text-[#6324FC] dark:text-[#A78BFA]" : ""
                                  }`}
                                />
                              </div>
                              <div className="font-heading normal-case text-lg font-semibold text-neutral-900 dark:text-white leading-snug">
                                {mod.title}
                              </div>
                              <p className="text-xs text-neutral-600 dark:text-white/60 font-light line-clamp-2 mt-1">
                                {mod.subtitle}
                              </p>
                            </div>
                          </div>
                        </button>

                        {/* Mobile & Tablet (< lg): Inline Accordion Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-mod-${mod.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-1 pt-1 bg-white dark:bg-[#101018] border-x border-b border-black/10 dark:border-white/10 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-3.5 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {mod.kpis.map((kpi) => (
                                    <div
                                      key={kpi.label}
                                      className="rounded-xl border border-black/[0.08] dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] px-2.5 py-2.5"
                                    >
                                      <div className="font-heading text-sm sm:text-base font-bold text-neutral-900 dark:text-white leading-none">
                                        {kpi.value}
                                      </div>
                                      <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 dark:text-white/50 mt-1 truncate">
                                        {kpi.label}
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <p className="text-sm text-neutral-600 dark:text-white/75 font-light leading-relaxed">
                                  {mod.summary}
                                </p>

                                <div className="space-y-2">
                                  {mod.deliverables.map((item) => (
                                    <div
                                      key={item}
                                      className="flex items-start gap-2.5 rounded-xl border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.02] p-2.5"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[#6324FC] dark:text-[#A78BFA]"
                                      />
                                      <span className="text-xs text-neutral-700 dark:text-white/80 font-light leading-snug">
                                        {item}
                                      </span>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {mod.stack.map((tech) => (
                                    <span
                                      key={tech}
                                      className="px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-white/75"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => openModal("Business Intelligence")}
                                  className="w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer touch-manipulation"
                                >
                                  Scope This Layer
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

                {/* Right Integrated Inspector (Desktop Only) */}
                <div className="hidden lg:flex lg:col-span-7">
                  <CardSpotlight
                    color={selectedModule.accent}
                    elevation="none"
                    showBrackets={false}
                    className="w-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-transparent"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedModule.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22 }}
                        className="flex flex-col h-full justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                            <div className="flex items-center gap-3.5">
                              <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                                style={{
                                  backgroundColor: `${selectedModule.accent}18`,
                                  border: `1px solid ${selectedModule.accent}35`,
                                  color: selectedModule.lightAccent,
                                }}
                              >
                                <SelectedModIcon aria-hidden="true" className="w-6 h-6" />
                              </div>
                              <div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                                  LAYER {selectedModule.id} {"//"} {selectedModule.tag}
                                </div>
                                <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                                  {selectedModule.title}
                                </h3>
                              </div>
                            </div>
                          </div>

                          {/* 3 KPI Strip */}
                          <div className="grid grid-cols-3 gap-3 mb-6">
                            {selectedModule.kpis.map((kpi) => (
                              <div
                                key={kpi.label}
                                className="rounded-2xl border border-black/[0.08] dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] p-3.5 sm:p-4"
                              >
                                <div className="font-heading text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                                  {kpi.value}
                                </div>
                                <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/50 mt-0.5">
                                  {kpi.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          <p className="text-sm sm:text-base text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-6">
                            {selectedModule.summary}
                          </p>

                          {/* Deliverables */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                            {selectedModule.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-2.5 rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.02] p-3.5"
                              >
                                <CheckCircle2
                                  aria-hidden="true"
                                  className="w-4 h-4 shrink-0 mt-0.5 text-[#6324FC] dark:text-[#A78BFA]"
                                />
                                <span className="text-xs sm:text-sm text-neutral-700 dark:text-white/80 font-light leading-snug">
                                  {item}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {selectedModule.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-white/75"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => openModal("Business Intelligence")}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                          >
                            Scope This Layer
                            <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </CardSpotlight>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. DATA CLARITY BENCHMARK STUDIO (HOMEPAGE-STYLE)
            ========================================================= */}
        <section
          id="bi-studio"
          aria-labelledby="bi-studio-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#EEECEA]/70 dark:bg-[#050507]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-4">
                <Layers aria-hidden="true" className="w-3.5 h-3.5" />
                INTERACTIVE TELEMETRY BENCHMARK
              </div>
              <h2
                id="bi-studio-heading"
                className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white mb-4"
              >
                DATA CLARITY{" "}
                <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">BENCHMARK</span>{" "}
                <span className="stroke-text">STUDIO.</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light">
                Hover or click a reporting posture and data volume to compare live warehouse telemetry against manual spreadsheet silos.
              </p>
            </div>

            {/* Spinning Conic-Gradient Pill Switcher (2x2 Grid on Mobile, Gliding Pill Row on Desktop) */}
            <div className="w-full flex justify-center mb-10 md:mb-12">
              <div className="relative p-[1.5px] rounded-2xl sm:rounded-full overflow-hidden w-full max-w-md sm:max-w-full sm:w-auto inline-flex items-center justify-center isolate shadow-lg shadow-[#6324FC]/10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-2xl sm:rounded-full"
                >
                  <div className="w-[160%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] motion-safe:animate-[spin_6s_linear_infinite] rounded-full" />
                </div>
                <div
                  role="tablist"
                  aria-label="BI reporting views"
                  className="relative w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 bg-white/95 dark:bg-[#0B0B10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full p-1.5 z-10"
                >
                  {(Object.keys(BI_PLAYBOOKS) as BiModeKey[]).map((key) => {
                    const pb = BI_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;
                    const isNegativeKey = key === "silos";
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePlaybook(key);
                        }}
                        onClick={() => setActivePlaybook(key)}
                        style={isSelected ? { color: "#ffffff" } : undefined}
                        className={`normal-case relative z-20 min-h-11 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl sm:rounded-full font-sans text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer touch-manipulation select-none ${
                          isSelected
                            ? isNegativeKey
                              ? "bg-rose-600 sm:bg-transparent shadow-[0_8px_20px_-6px_rgba(225,29,72,0.55)] sm:shadow-none"
                              : "bg-[#6324FC] sm:bg-transparent shadow-[0_8px_20px_-6px_rgba(99,36,252,0.65)] sm:shadow-none"
                            : "bg-black/[0.025] sm:bg-transparent dark:bg-white/[0.03] sm:dark:bg-transparent text-neutral-700 dark:text-white/75 hover:text-neutral-900 dark:hover:text-white"
                        }`}
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="bi-playbook-pill"
                            className={`hidden sm:block absolute inset-0 rounded-full ${
                              isNegativeKey
                                ? "bg-rose-600 shadow-md shadow-rose-600/25"
                                : "bg-[#6324FC] shadow-[0_8px_20px_-6px_rgba(99,36,252,0.55)]"
                            }`}
                            transition={{ type: "spring", stiffness: 340, damping: 30 }}
                          />
                        )}
                        <span
                          className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                          style={isSelected ? { color: "#ffffff" } : undefined}
                        >
                          <PbIcon
                            aria-hidden="true"
                            className="w-3.5 h-3.5 shrink-0"
                            style={
                              isSelected ? { color: "#ffffff", stroke: "#ffffff" } : undefined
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

            {/* Studio Content Grid (Mobile: Telemetry Card FIRST) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Info + Data Volume + 4-Node Flow */}
              <div className="order-2 lg:order-1 lg:col-span-6 space-y-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPlaybook.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="w-6 h-[2px]"
                        style={{ backgroundColor: selectedPlaybook.accent }}
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        {selectedPlaybook.eyebrow}
                      </span>
                    </div>
                    <h3 className="font-heading normal-case text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-3">
                      {selectedPlaybook.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                      {selectedPlaybook.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Data Volume Selector (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
                    <span>MONTHLY EVENT VOLUME</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      {selectedVol.sub}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {DATA_VOLUMES.map((vol, idx) => {
                      const isSel = idx === volIdx;
                      return (
                        <button
                          key={vol.id}
                          type="button"
                          onClick={() => setVolIdx(idx)}
                          className={`rounded-2xl p-3 text-left border transition-all duration-200 cursor-pointer ${
                            isSel
                              ? "bg-[#6324FC] border-[#6324FC] shadow-[0_10px_24px_-10px_rgba(99,36,252,0.65)]"
                              : "bg-white/85 dark:bg-white/[0.03] border-black/10 dark:border-white/10 hover:border-[#6324FC]/40"
                          }`}
                        >
                          <div
                            className={`font-heading text-sm sm:text-base font-bold ${
                              isSel ? "text-white" : "text-neutral-900 dark:text-white"
                            }`}
                            style={isSel ? { color: "#ffffff" } : undefined}
                          >
                            {vol.label}
                          </div>
                          <div
                            className={`font-mono text-[9px] uppercase tracking-[0.14em] mt-0.5 ${
                              isSel ? "text-white/85" : "text-neutral-500 dark:text-white/50"
                            }`}
                            style={isSel ? { color: "rgba(255,255,255,0.85)" } : undefined}
                          >
                            {vol.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4-Node Flow */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mb-2.5">
                    DATA PIPELINE FLOW
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node) => (
                      <div
                        key={node.step}
                        className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-white/[0.03] p-3"
                      >
                        <div className="font-mono text-[10px] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-1">
                          {node.step} {"//"} {node.label}
                        </div>
                        <div className="font-sans text-xs font-semibold text-neutral-900 dark:text-white">
                          {node.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 3D Mouse-Tracking Tilt Telemetry Card (First on Mobile) */}
              <div className="order-1 lg:order-2 lg:col-span-6 [perspective:1200px]">
                <motion.div
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  style={{
                    rotateX: cardRotateX,
                    rotateY: cardRotateY,
                    transformStyle: "preserve-3d",
                  }}
                  className="relative rounded-[1.75rem] lg:rounded-[2rem] border border-black/10 dark:border-white/12 bg-white dark:bg-[#0D0D14] p-5 sm:p-7 lg:p-9 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.2)] dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)] overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20"
                    style={{ backgroundColor: selectedPlaybook.accent }}
                  />

                  <div className="relative z-10">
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
                        {selectedVol.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-black/10 dark:border-white/10">
                      <div>
                        <div className="font-heading text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
                          {adjustedScore}
                          <span className="text-lg text-neutral-400 dark:text-white/40 font-normal">
                            /100
                          </span>
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mt-1">
                          DECISION CLARITY INDEX
                        </div>
                      </div>
                      <div>
                        <div className="font-heading text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
                          {selectedPlaybook.baseTimeline}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mt-1">
                          {selectedPlaybook.baseTimelineLabel}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3.5 lg:space-y-4 mb-4 lg:mb-7">
                      {selectedPlaybook.bars.map((bar, barIdx) => (
                        <div key={barIdx}>
                          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] mb-1.5">
                            <span className="text-neutral-600 dark:text-white/70">{bar.label}</span>
                            <span className="font-semibold text-neutral-900 dark:text-white tabular-nums">
                              {bar.value}
                            </span>
                          </div>
                          <div className="relative h-2 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
                            <motion.div
                              initial={false}
                              animate={{
                                width: `${Math.min(100, Math.round(bar.percent * selectedVol.mult))}%`,
                              }}
                              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full"
                              style={{
                                background:
                                  selectedPlaybook.id === "silos"
                                    ? "linear-gradient(90deg, #F43F5E, #FB7185)"
                                    : "linear-gradient(90deg, #6324FC, #00E5FF)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mobile Inline Data Volume Toggle */}
                    <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                          MONTHLY EVENT VOLUME
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA]">
                          {selectedVol.sub}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {DATA_VOLUMES.map((vol, idx) => {
                          const isSel = idx === volIdx;
                          return (
                            <button
                              key={`m-${vol.id}`}
                              type="button"
                              aria-pressed={isSel}
                              onClick={() => setVolIdx(idx)}
                              className={`py-2 px-2 rounded-xl border text-center transition-all duration-200 cursor-pointer touch-manipulation ${
                                isSel
                                  ? "bg-[#6324FC] border-[#6324FC] shadow-sm"
                                  : "bg-[#F5F5F0]/80 dark:bg-white/[0.04] border-black/10 dark:border-white/10"
                              }`}
                            >
                              <span
                                className={`block font-heading text-xs font-bold leading-tight ${
                                  isSel ? "text-white" : "text-neutral-900 dark:text-white"
                                }`}
                                style={isSel ? { color: "#ffffff" } : undefined}
                              >
                                {vol.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4 lg:mt-0 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                      <span className="inline-flex items-center gap-2 text-neutral-600 dark:text-white/65">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: selectedPlaybook.accent }}
                        />
                        {selectedPlaybook.footerNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => openModal("Business Intelligence")}
                        className="inline-flex items-center gap-1 text-[#5220C6] dark:text-[#00E5FF] font-semibold hover:underline cursor-pointer"
                      >
                        UNIFY MY DATA
                        <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. 4-STAGE BI DELIVERY LIFECYCLE TABS
            ========================================================= */}
        <section
          aria-labelledby="bi-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    14-DAY FOUNDATION SPRINT
                  </span>
                </div>
                <h2
                  id="bi-lifecycle-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  4 STEPS TO{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">LIVE TELEMETRY.</span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                No six-month enterprise data-lake detours — we ship a verified KPI foundation in two weeks and expand it as your questions grow.
              </p>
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
                        : "bg-white/85 dark:bg-white/[0.02] border-black/10 dark:border-white/10"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => handleStageSelect(idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer touch-manipulation"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span
                            className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md"
                            style={{
                              backgroundColor: `${stage.accent}18`,
                              color: stage.lightAccent,
                            }}
                          >
                            STEP {stage.step}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                            {stage.duration}
                          </span>
                        </div>
                        <span className="block font-heading normal-case text-lg font-bold text-neutral-900 dark:text-white leading-snug">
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
                            <p className="text-sm text-neutral-600 dark:text-white/75 font-light leading-relaxed">
                              {stage.summary}
                            </p>
                            <div className="space-y-2">
                              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
                                STAGE DELIVERABLES
                              </div>
                              {stage.outputs.map((out) => (
                                <div
                                  key={out}
                                  className="flex items-start gap-2.5 rounded-xl border border-black/[0.08] dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] p-3"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="w-4 h-4 shrink-0 mt-0.5 text-[#6324FC] dark:text-[#A78BFA]"
                                  />
                                  <span className="text-xs sm:text-sm text-neutral-800 dark:text-white/85 font-medium">
                                    {out}
                                  </span>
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

            {/* Desktop (lg+): 4 Stage Tabs */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-3 mb-8">
              {lifecycleStages.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveStageIdx(idx);
                    }}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-white dark:bg-[#11111A] border-[#6324FC]/50 shadow-[0_14px_32px_-16px_rgba(99,36,252,0.3)]"
                        : "bg-white/60 dark:bg-white/[0.02] border-black/10 dark:border-white/10 hover:bg-white dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg"
                        style={{
                          backgroundColor: `${stage.accent}18`,
                          color: stage.lightAccent,
                        }}
                      >
                        STEP {stage.step}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                        {stage.duration}
                      </span>
                    </div>
                    <div className="font-heading normal-case text-lg font-bold text-neutral-900 dark:text-white">
                      {stage.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desktop (lg+): Active Stage Panel */}
            <div className="hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-7 sm:p-10 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.14)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6">
                    <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-2">
                      STEP {selectedStage.step} {"//"} {selectedStage.duration}
                    </div>
                    <h3 className="font-heading normal-case text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
                      {selectedStage.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-white/75 font-light leading-relaxed">
                      {selectedStage.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mb-2">
                      STAGE DELIVERABLES
                    </div>
                    {selectedStage.outputs.map((out) => (
                      <div
                        key={out}
                        className="flex items-start gap-3 rounded-2xl border border-black/[0.08] dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] p-4"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 shrink-0 mt-0.5 text-[#6324FC] dark:text-[#A78BFA]"
                        />
                        <span className="text-sm text-neutral-800 dark:text-white/85 font-medium">
                          {out}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. COMPARISON BATTLECARDS
            ========================================================= */}
        <section
          aria-labelledby="bi-compare-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-3">
                WHY UNIFIED TELEMETRY WINS
              </div>
              <h2
                id="bi-compare-heading"
                className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
              >
                SPREADSHEET SILOS{" "}
                <span className="stroke-text">VS</span>{" "}
                <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">LIVE BI TELEMETRY.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Rose Card */}
              <div className="group relative overflow-hidden rounded-3xl border border-rose-500/25 bg-white/95 dark:bg-[#0C0A0E] p-7 sm:p-9 shadow-[0_18px_46px_-22px_rgba(244,63,94,0.2)] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-rose-500 to-transparent"
                />
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 font-mono text-[10px] uppercase tracking-[0.2em] text-rose-700 dark:text-rose-400 font-semibold mb-5">
                    <XCircle aria-hidden="true" className="w-3.5 h-3.5" />
                    MANUAL MONTHLY SPREADSHEETS
                  </div>
                  <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                    Lagging, Conflicting Numbers
                  </h3>
                  <ul className="space-y-4 mb-8">
                    {comparisonData.silos.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <XCircle
                          aria-hidden="true"
                          className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1"
                        />
                        <span className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-rose-500/[0.08] border border-rose-500/20 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-rose-800 dark:text-rose-300">
                  RESULT: SLOW DECISIONS, MISALLOCATED AD BUDGET &amp; DATA DEBATES
                </div>
              </div>

              {/* Cyan/Purple Card */}
              <div className="group relative overflow-hidden rounded-3xl border border-[#6324FC]/35 dark:border-[#00E5FF]/30 bg-white dark:bg-[#0A0C12] p-7 sm:p-9 shadow-[0_22px_54px_-22px_rgba(99,36,252,0.28)] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent"
                />
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#00E5FF] font-semibold mb-5">
                    <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
                    INJAAZH UNIFIED BI STACK
                  </div>
                  <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                    Live, Revenue-Reconciled Clarity
                  </h3>
                  <ul className="space-y-4 mb-8">
                    {comparisonData.injaazh.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 text-[#087889] dark:text-[#00E5FF] shrink-0 mt-1"
                        />
                        <span className="text-sm sm:text-base text-neutral-700 dark:text-white/85 font-light leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/25 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#087889] dark:text-[#00E5FF]">
                  RESULT: ONE SHARED TRUTH, FASTER BUDGET MOVES &amp; ZERO CSV CHAOS
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. 8-TOOL BI & ANALYTICS STACK GRID
            ========================================================= */}
        <section
          aria-labelledby="bi-stack-heading"
          className="relative w-full py-20 md:py-24 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-2">
                  MODERN DATA TOOLCHAIN
                </div>
                <h2
                  id="bi-stack-heading"
                  className="font-heading normal-case text-3xl sm:text-4xl md:text-5xl tracking-tighter text-neutral-900 dark:text-white"
                >
                  THE BI <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">STACK.</span>
                </h2>
              </div>
              <p className="text-sm text-neutral-600 dark:text-white/65 font-light max-w-md">
                Managed warehouses, clean SQL models, and accessible dashboards hosted inside your own accounts.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
              {biTooling.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-5 hover:border-[#6324FC]/45 transition-colors"
                >
                  <div className="font-heading normal-case text-base sm:text-lg font-bold text-neutral-900 dark:text-white mb-1">
                    {tool.name}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-white/50">
                    {tool.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            7. CANDID FAQS
            ========================================================= */}
        <section className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#F5F5F0] dark:bg-[#060608]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <ServiceFaq
              idPrefix="bi"
              eyebrow="BUSINESS INTELLIGENCE FAQ"
              title="Straight Answers On"
              accent="Data & BI."
              items={BI_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            8. FULL-BLEED CINEMATIC CLOSING CTA
            ========================================================= */}
        <section
          aria-labelledby="bi-cta-heading"
          className="relative w-full py-24 md:py-32 overflow-hidden bg-white dark:bg-[#07070B]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.14)_0%,transparent_65%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.22)_0%,transparent_65%)]"
          />
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-6">
              NEXT STEP {"//"} 14-DAY BI FOUNDATION
            </div>
            <h2
              id="bi-cta-heading"
              className="font-heading normal-case text-4xl sm:text-6xl md:text-7xl leading-[0.94] tracking-tighter text-neutral-900 dark:text-white mb-6"
            >
              END THE MONDAY{" "}
              <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">SPREADSHEET DEBATE.</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light max-w-2xl mx-auto leading-relaxed mb-10">
              Tell us which data sources you rely on today — GA4, ads, HubSpot, Salesforce, or Stripe. Within 48 hours we will map a lean 14-day plan to unify your reporting.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ServiceAuditCta onClick={() => openModal("Business Intelligence")}>
                Start a BI Study
              </ServiceAuditCta>
              <Link
                href="/services/strategy"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                All Strategy Services
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
