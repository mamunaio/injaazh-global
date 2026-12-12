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
  Eye,
  Filter,
  FlaskConical,
  Gauge,
  Layers,
  Megaphone,
  MousePointerClick,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  TrendingUp,
  Workflow,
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
function AnimatedCroCounter({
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
interface CroMetric {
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

const heroMetrics: CroMetric[] = [
  {
    id: "01",
    tag: "CONVERSION LIFT",
    from: 0,
    to: 41,
    prefix: "+",
    suffix: "%",
    label: "Landing Page Gain",
    desc: "Sharper value positioning, cleaner proof placement, and lower form friction lift conversions from existing traffic.",
    status: "Experiment Verified",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: TrendingUp,
  },
  {
    id: "02",
    tag: "EXPERIMENT RIGOR",
    from: 0,
    to: 95,
    suffix: "%",
    label: "Statistical Confidence",
    desc: "Pre-calculated sample sizes and stopping rules mean we never call a noisy 3-day fluctuation a 'winner'.",
    status: "Zero Peeking Bias",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: FlaskConical,
  },
  {
    id: "03",
    tag: "MOBILE SPEED",
    from: 3.0,
    to: 1.1,
    decimals: 1,
    prefix: "< ",
    suffix: "s",
    label: "Landing Page LCP",
    desc: "Slow mobile pages lose paid clicks before the headline even renders. We engineer fast, zero-flicker variants.",
    status: "Zero Flicker Tests",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Gauge,
  },
  {
    id: "04",
    tag: "EVIDENCE FIRST",
    from: 10,
    to: 0,
    label: "Opinion Redesigns",
    desc: "Every change is backed by GA4 funnel drop-offs, session recordings, heatmaps, and real customer objections.",
    status: "Clarity + GA4 Backed",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Eye,
  },
];

// -------------------------------------------------------------
// 2. Interactive Funnel Surface Playbook (Homepage Style)
// -------------------------------------------------------------
type SurfaceKey = "landing" | "pricing" | "checkout" | "mobile";

interface CroPlaybook {
  id: SurfaceKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  bestFor: string[];
  accent: string;
  lightAccent: string;
  icon: typeof MousePointerClick;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bars: { label: string; value: string; percent: number }[];
  flow: { step: string; label: string; value: string }[];
  footerNote: string;
}

const CRO_PLAYBOOKS: Record<SurfaceKey, CroPlaybook> = {
  landing: {
    id: "landing",
    shortLabel: "Landing Pages",
    eyebrow: "SURFACE 01 // FIRST IMPRESSION",
    title: "Above-the-Fold Clarity & Message Match",
    summary:
      "Visitors decide in five seconds whether your page answers what they clicked for. We align ad copy with hero headlines, put concrete proof above the fold, and remove distracting exit links.",
    bestFor: ["Paid Search LPs", "SaaS Homepages", "Lead-Gen Funnels", "Product Launches"],
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: MousePointerClick,
    heroStatA: { value: "5 Sec", label: "CLARITY TEST" },
    heroStatB: { value: "+41%", label: "AVG. LP LIFT" },
    bars: [
      { label: "AD-TO-HEADLINE MATCH", value: "1:1 Alignment", percent: 98 },
      { label: "ABOVE-THE-FOLD PROOF", value: "Visible Immediately", percent: 96 },
      { label: "CTA SPECIFICITY", value: "Value-Driven Copy", percent: 95 },
      { label: "SCROLL-TO-ACTION FLOW", value: "Heatmap Verified", percent: 94 },
    ],
    flow: [
      { step: "01", label: "WATCH", value: "Session Clips" },
      { step: "02", label: "REWRITE", value: "Hero & Proof" },
      { step: "03", label: "TEST", value: "Clean A/B Split" },
      { step: "04", label: "SHIP", value: "Winning Control" },
    ],
    footerNote: "Lifts paid ROAS and organic conversion rates simultaneously",
  },
  pricing: {
    id: "pricing",
    shortLabel: "Pricing & Offers",
    eyebrow: "SURFACE 02 // DECISION MOMENT",
    title: "Plan Framing & Objection Handling",
    summary:
      "Your pricing page is where high-intent visitors either commit or open a competitor's tab. We simplify tier comparisons, anchor value cleanly, and answer billing or risk objections right beside the CTA.",
    bestFor: ["SaaS Pricing", "Retainer Offers", "Bundle Tiers", "Annual Plan Lift"],
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Tag,
    heroStatA: { value: "3 Tiers", label: "CLEAR ANCHORING" },
    heroStatB: { value: "0", label: "HIDDEN FRICTION" },
    bars: [
      { label: "PLAN DIFFERENTIATION", value: "Instant Scan", percent: 97 },
      { label: "RISK REVERSAL & TRUST", value: "Near Primary CTA", percent: 96 },
      { label: "COMPARISON MATRIX UX", value: "Mobile Readable", percent: 94 },
      { label: "FAQ OBJECTION COVERAGE", value: "Sales-Call Sourced", percent: 95 },
    ],
    flow: [
      { step: "01", label: "LISTEN", value: "Sales Objections" },
      { step: "02", label: "FRAME", value: "Tier Hierarchy" },
      { step: "03", label: "PROVE", value: "Social Evidence" },
      { step: "04", label: "SPLIT", value: "Revenue-Per-Visit" },
    ],
    footerNote: "Measured on revenue per visitor — not just button clicks",
  },
  checkout: {
    id: "checkout",
    shortLabel: "Forms & Checkout",
    eyebrow: "SURFACE 03 // FINAL STEP LEAKS",
    title: "Checkout & Lead-Form Friction Removal",
    summary:
      "Every unnecessary form field, surprise shipping fee, or confusing validation error kills completed orders. We instrument field-level drop-offs and streamline multi-step flows so buyers finish cleanly.",
    bestFor: ["E-Commerce Checkout", "Demo Request Forms", "Free Trial Signups", "Quote Tools"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Filter,
    heroStatA: { value: "-35%", label: "FORM DROP-OFF" },
    heroStatB: { value: "Field", label: "LEVEL TRACKING" },
    bars: [
      { label: "FIELD COUNT DISCIPLINE", value: "Essentials Only", percent: 98 },
      { label: "INLINE VALIDATION UX", value: "Zero Form Resets", percent: 99 },
      { label: "EXPRESS PAY & AUTOFILL", value: "Apple / Google Pay", percent: 96 },
      { label: "PROGRESS CLARITY", value: "Step Indicators", percent: 95 },
    ],
    flow: [
      { step: "01", label: "TRACK", value: "Field Drop-Offs" },
      { step: "02", label: "TRIM", value: "Remove Friction" },
      { step: "03", label: "GUIDE", value: "Micro-Copy" },
      { step: "04", label: "VERIFY", value: "Completion Rate" },
    ],
    footerNote: "Field-level analytics pinpoint the exact input causing exits",
  },
  mobile: {
    id: "mobile",
    shortLabel: "Mobile UX & Speed",
    eyebrow: "SURFACE 04 // 70%+ OF TRAFFIC",
    title: "Thumb-Zone UX & Sub-Second Mobile Flows",
    summary:
      "Most teams review designs on a 27-inch desktop monitor while 70% of their paid clicks arrive on phones. We audit tap targets, sticky CTAs, keyboard types, and mobile load speed end to end.",
    bestFor: ["Paid Social Traffic", "Local Service Sites", "DTC Mobile Stores", "Booking Flows"],
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Smartphone,
    heroStatA: { value: "< 1.1s", label: "MOBILE LCP" },
    heroStatB: { value: "44px+", label: "TAP TARGETS" },
    bars: [
      { label: "THUMB-ZONE CTA REACH", value: "Sticky Bottom Bar", percent: 96 },
      { label: "MOBILE INPUT KEYBOARDS", value: "Tel / Email Types", percent: 99 },
      { label: "ZERO LAYOUT SHIFT", value: "0.00 CLS Lock", percent: 100 },
      { label: "4G LOAD PERFORMANCE", value: "Sub-Second Paint", percent: 95 },
    ],
    flow: [
      { step: "01", label: "REPLAY", value: "Mobile Sessions" },
      { step: "02", label: "FIX", value: "Tap & Scroll UX" },
      { step: "03", label: "SPEED", value: "LCP & Bundle Cut" },
      { step: "04", label: "TEST", value: "Real Devices" },
    ],
    footerNote: "Tested on real iOS and mid-range Android devices on 4G",
  },
};

// -------------------------------------------------------------
// 3. Unified Split Console — CRO Deliverables
// -------------------------------------------------------------
interface CroModule {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Eye;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  formats: string[];
}

const croModules: CroModule[] = [
  {
    id: "behavior-audit",
    num: "01",
    tag: "BEHAVIOR & HEATMAP AUDIT",
    title: "Quantitative Funnel & Session Diagnostics",
    tagline: "GA4 drop-off funnels paired with heatmaps, rage-click logs, and session replays.",
    summary:
      "We combine hard analytics (where people leave) with qualitative session recordings (why they leave). You see the exact dead clicks, ignored sections, and broken mobile moments costing you conversions.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Eye,
    metrics: [
      { label: "FUNNEL DATA", value: "GA4 Step Map" },
      { label: "REPLAYS", value: "100+ Sessions" },
      { label: "TURNAROUND", value: "7 Days" },
    ],
    deliverables: [
      "Step-by-step GA4 funnel drop-off breakdown by device & source",
      "Heatmap, scroll-depth & rage-click friction report",
      "Field-level form & checkout abandonment diagnostics",
      "Annotated Loom walkthrough of top conversion blockers",
    ],
    formats: ["Clarity / Hotjar", "GA4 Funnel Spec", "Friction Deck", "Loom Review"],
  },
  {
    id: "hypothesis-backlog",
    num: "02",
    tag: "HYPOTHESIS & TEST BACKLOG",
    title: "Impact-Scored Experiment Roadmap",
    tagline: "Structured test hypotheses ranked by traffic volume, effort, and revenue upside.",
    summary:
      "Randomly testing button colors wastes months. We rank every opportunity using a clear impact-confidence-effort score and define primary metrics, guardrails, and sample sizes before writing a line of code.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: FlaskConical,
    metrics: [
      { label: "SCORING", value: "ICE / PXL" },
      { label: "GUARDRAILS", value: "Revenue + AOV" },
      { label: "CLARITY", value: "Stopping Rules" },
    ],
    deliverables: [
      "Prioritized 90-day experiment backlog (quick fixes vs. A/B tests)",
      "Written hypothesis & behavioral rationale per experiment",
      "Pre-test sample size & minimum detectable effect math",
      "Immediate 'just-fix-it' UX bug list shipped without waiting",
    ],
    formats: ["Notion Test Log", "Sample Size Calc", "UX Quick-Fix List", "KPI Matrix"],
  },
  {
    id: "variant-builds",
    num: "03",
    tag: "HIGH-SPEED VARIANT BUILDS",
    title: "Copy, Design & Zero-Flicker Implementation",
    tagline: "Production-grade landing page and UI variants engineered cleanly in React or Next.js.",
    summary:
      "Client-side visual editors often cause ugly page flicker and tank Core Web Vitals. Because our designers, copywriters, and Next.js developers work together, we build crisp, fast variants that pass QA on every screen.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Layers,
    metrics: [
      { label: "FLICKER", value: "Zero Flash" },
      { label: "COPY + UI", value: "In-House" },
      { label: "QA CHECK", value: "iOS + Android" },
    ],
    deliverables: [
      "Conversion-focused copy rewrites & Figma variant designs",
      "Clean edge/SSR or lightweight script test implementation",
      "Cross-browser & real-device QA before traffic splits",
      "Clean event tracking verified in GA4 & CRM pipelines",
    ],
    formats: ["Figma Variants", "React / Next.js", "Edge Split Config", "QA Checklist"],
  },
  {
    id: "readout-rollout",
    num: "04",
    tag: "STATISTICAL READOUT & ROLLOUT",
    title: "Honest Test Analysis & Permanent Shipping",
    tagline: "Clear win, loss, or inconclusive calls — plus permanent production rollout of winners.",
    summary:
      "Even an inconclusive test teaches you something valuable about your buyers. We report honest statistical results (including revenue per visitor and lead quality), ship winners permanently, and feed learnings into the next sprint.",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: BarChart3,
    metrics: [
      { label: "CONFIDENCE", value: "95% Target" },
      { label: "REPORTING", value: "Win / Loss Log" },
      { label: "ROLLOUT", value: "Clean Code" },
    ],
    deliverables: [
      "Post-test statistical readout (desktop vs. mobile segments)",
      "Lead quality & revenue-per-visitor guardrail check",
      "Permanent production merge of winning variants",
      "Compounding knowledge base of what persuades your buyers",
    ],
    formats: ["Test Readout PDF", "Segment Breakdown", "Production PR", "Learning Archive"],
  },
];

// -------------------------------------------------------------
// 4. Comparison Battlecards
// -------------------------------------------------------------
const croComparison = {
  guesswork: [
    "Redesigns an entire site every 2 years based on internal opinions with zero baseline data",
    "Tests trivial tweaks like button colors on low-traffic pages that never reach significance",
    "Uses heavy client-side A/B scripts that cause visible flicker and slow down mobile LCP",
    "Stops tests early after 4 days of lucky variance and ships changes that actually hurt revenue",
  ],
  evidenceLed: [
    "Targets high-traffic money pages, pricing tables, and checkout drop-offs proven in GA4 & Clarity",
    "Tests meaningful offer, messaging, proof, and UX changes that move real buyer behavior",
    "Ships fast, zero-flicker variants engineered cleanly by in-house Next.js & UI specialists",
    "Enforces pre-set sample sizes, revenue guardrails, and honest reporting on every experiment",
  ],
};

// -------------------------------------------------------------
// 5. 3-Step Experiment Cycle
// -------------------------------------------------------------
const croSteps = [
  {
    step: "01",
    duration: "DAYS 1–7",
    title: "Research & Friction Audit",
    summary:
      "We instrument clean funnel tracking, watch real session replays, analyze form drop-offs, and separate obvious UX bugs (ship immediately) from high-upside A/B tests.",
    outputs: [
      "GA4 funnel & heatmap friction report",
      "Immediate UX & speed quick-fix list",
      "Prioritized 90-day experiment backlog",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    duration: "DAYS 8–21",
    title: "Variant Design & Clean Launch",
    summary:
      "We rewrite copy, design focused variants in Figma, engineer zero-flicker splits, and verify tracking across desktop and mobile before sending live traffic.",
    outputs: [
      "Copy + Figma variant specifications",
      "Zero-flicker split implementation",
      "Cross-device & analytics QA sign-off",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    duration: "DAY 22+",
    title: "Statistical Call & Compounding Loop",
    summary:
      "Once the pre-calculated sample size is reached, we publish an honest readout, merge winning variants permanently into your codebase, and launch the next high-leverage test.",
    outputs: [
      "95% confidence statistical readout",
      "Permanent production code rollout",
      "Next-sprint hypothesis refinement",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
];

// -------------------------------------------------------------
// 6. Candid FAQs
// -------------------------------------------------------------
const CRO_FAQS = [
  {
    q: "How much traffic do we need to run statistically valid A/B tests?",
    a: "For clean A/B split tests, we generally look for at least 300–500+ monthly conversions on the target funnel. If your site has lower traffic, we do not fake A/B math — instead we run high-impact conversion research (session replays, user testing, speed & copy upgrades) and measure before-and-after lift honestly.",
  },
  {
    q: "Will running A/B tests slow down our website or hurt SEO?",
    a: "Not the way we build them. We avoid bloated client-side DOM injectors that cause flicker, use lightweight server/edge splits where supported, preserve canonical URLs cleanly, and follow Google's official experiment guidelines.",
  },
  {
    q: "What if an experiment loses or comes back inconclusive?",
    a: "We report it honestly — never cherry-picking segments to invent a win. Inconclusive and losing tests protect you from shipping changes that would have quietly reduced revenue, and they sharpen the next hypothesis.",
  },
  {
    q: "Do we need our own developers to implement CRO variants?",
    a: "No. Our in-house Next.js, React, Shopify, and WordPress engineers can build and ship the variants and winning controls directly via pull requests, or hand clean Figma + spec files to your internal team.",
  },
  {
    q: "How quickly can we see conversion improvements?",
    a: "Obvious UX bugs, broken mobile forms, and slow above-the-fold loads are fixed in the first 10 to 14 days for immediate lift. Formal A/B experiments typically run 2 to 4 weeks per cycle depending on your traffic volume.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function ConversionOptimizationClient() {
  const { openModal } = useProjectModal();

  const [activePlaybook, setActivePlaybook] = useState<SurfaceKey>("landing");
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [mobileOpenModule, setMobileOpenModule] = useState<number | null>(0);

  function handleModuleSelect(idx: number) {
    setActiveModuleIndex(idx);
    setMobileOpenModule((prev) => (prev === idx ? null : idx));
  }

  const selectedPlaybook = CRO_PLAYBOOKS[activePlaybook];
  const selectedModule = croModules[activeModuleIndex];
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
    const count = croModules.length;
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
          aria-labelledby="cro-hero-title"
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
              <ServiceBackLink href="/services/marketing" label="Back to Marketing" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                  <MousePointerClick aria-hidden="true" className="w-3.5 h-3.5" />
                  PERFORMANCE MEDIA // TRACK 02
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  RESEARCH, UX &amp; A/B TESTING
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="cro-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  TURN CLICKS <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    INTO
                  </span>
                  <span className="stroke-text opacity-95">BUYERS.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  More traffic cannot fix a leaky funnel. We combine GA4 funnel
                  data, session replays, sharper copy, and clean A/B experiments
                  to convert more of the visitors you already earn.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Eye
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Heatmaps &amp; Replays
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FlaskConical
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Clean A/B Splits
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Gauge
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Zero-Flicker Code
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "GA4 Funnel Drop-Off Audits",
                "Heatmap & Session Replays",
                "Landing Page Copy & UX",
                "Pricing & Checkout Optimization",
                "Zero-Flicker A/B Experiments",
                "Revenue-Per-Visitor Readouts",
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
              <ServiceAuditCta onClick={() => openModal("Conversion Rate Optimization Audit")}>
                Audit My Conversion Funnel
              </ServiceAuditCta>

              <a
                href="#cro-playbook"
                onClick={(e) => scrollToSection(e, "cro-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Inspect Funnel Surfaces</span>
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
                              className="w-5 h-5 text-[color:var(--cr-ic-light)] dark:text-[color:var(--cr-ic-dark)]"
                              style={
                                {
                                  "--cr-ic-light": metric.lightAccent,
                                  "--cr-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--cr-val-light)] dark:text-[color:var(--cr-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--cr-val-light": metric.lightAccent,
                              "--cr-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedCroCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--cr-st-light)] dark:text-[color:var(--cr-st-dark)]"
                          style={
                            {
                              "--cr-st-light": metric.lightAccent,
                              "--cr-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--cr-dot-light)] dark:bg-[var(--cr-dot-dark)]"
                            style={
                              {
                                "--cr-dot-light": metric.lightAccent,
                                "--cr-dot-dark": metric.accent,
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
            2. INTERACTIVE FUNNEL SURFACE PLAYBOOK (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="cro-playbook"
          aria-labelledby="cro-playbook-heading"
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
                <span>CONVERSION DIAGNOSTICS // 04 SURFACES</span>
              </div>
              <h2
                id="cro-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                CONVERSION{" "}
                <span className="italic text-[#6324FC]">BY</span>{" "}
                <span className="stroke-text opacity-95">SURFACE.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or select a funnel surface below to see the exact drop-off
                diagnostics, UX fixes, and test metrics we focus on.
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
                  aria-label="Explore CRO funnel surfaces"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(CRO_PLAYBOOKS) as SurfaceKey[]).map((key) => {
                    const pb = CRO_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`cro-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="cro-pb-panel"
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
              id="cro-pb-panel"
              role="tabpanel"
              aria-labelledby={`cro-pb-tab-${activePlaybook}`}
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
                        className="w-8 h-[1.5px] bg-[var(--cp-bar-light)] dark:bg-[var(--cp-bar-dark)]"
                        style={
                          {
                            "--cp-bar-light": selectedPlaybook.lightAccent,
                            "--cp-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--cp-light)] dark:text-[color:var(--cp-dark)]"
                        style={
                          {
                            "--cp-light": selectedPlaybook.lightAccent,
                            "--cp-dark": selectedPlaybook.accent,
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
                    OPTIMIZATION FLOW
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--cf-light)] dark:bg-[var(--cf-dark)]"
                            style={
                              {
                                "--cf-light": selectedPlaybook.lightAccent,
                                "--cf-dark": selectedPlaybook.accent,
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
                      {/* Mobile Compact Active Surface Header */}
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
                            openModal(`CRO Audit — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Inspect My Funnel</span>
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
            3. UNIFIED SPLIT CONSOLE — CRO DELIVERABLES
            ========================================================= */}
        <section
          aria-labelledby="cro-modules-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    DELIVERABLES // 04 CRO MODULES
                  </span>
                </div>
                <h2
                  id="cro-modules-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  EXPERIMENT{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    SYSTEM
                  </span>{" "}
                  <span className="stroke-text opacity-95">OUTPUTS.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Every CRO engagement pairs real behavioral evidence with fast,
                zero-flicker variant engineering and honest statistical readouts.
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
                  <span>01–04 // CRO MODULES</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    HOVER TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="CRO deliverables"
                  onKeyDown={handleModuleKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {croModules.map((mod, idx) => {
                    const ModIcon = mod.icon;
                    const isSelected = idx === activeModuleIndex;
                    const isMobileOpen = mobileOpenModule === idx;

                    return (
                      <div key={mod.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`cro-mod-tab-${mod.id}`}
                          aria-selected={isSelected}
                          aria-controls="cro-mod-panel"
                          aria-expanded={isMobileOpen}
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
                              key={`mobile-mod-${mod.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-px bg-white dark:bg-[#11111A] border-x border-b border-black/15 dark:border-white/15 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-4 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {mod.metrics.map((m) => (
                                    <div
                                      key={m.label}
                                      className="rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.08] px-2.5 py-2.5"
                                    >
                                      <div
                                        className="font-heading normal-case text-base font-bold text-[color:var(--m-sm-light)] dark:text-[color:var(--m-sm-dark)] leading-none"
                                        style={
                                          {
                                            "--m-sm-light": mod.lightAccent,
                                            "--m-sm-dark": mod.accent,
                                          } as CSSProperties
                                        }
                                      >
                                        {m.value}
                                      </div>
                                      <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 dark:text-white/50 mt-1 truncate">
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
                                      className="px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-white/75 normal-case"
                                    >
                                      {fmt}
                                    </span>
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => openModal(`CRO — ${mod.title}`)}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation shadow-md shadow-[#6324FC]/25"
                                >
                                  <span>Audit My Conversion Funnel</span>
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
                id="cro-mod-panel"
                role="tabpanel"
                aria-labelledby={`cro-mod-tab-${selectedModule.id}`}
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
                            openModal(`CRO — ${selectedModule.title}`)
                          }
                          className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-md shadow-[#6324FC]/25"
                        >
                          <span>Audit My Conversion Funnel</span>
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
            4. COMPARISON BATTLECARDS: GUESSWORK VS. EVIDENCE-LED CRO
            ========================================================= */}
        <section
          aria-labelledby="cro-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>WHY OPINIONS LOSE TO DATA</span>
              </div>
              <h2
                id="cro-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                GUESSWORK{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">EVIDENCE CRO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                A pretty redesign without funnel research often drops conversion
                rates overnight. Here is how disciplined experimentation
                compounds gains safely.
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
                        Opinion-Led Tweaks &amp; Redesigns
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      BLIND RISK
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {croComparison.guesswork.map((point) => (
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
                  Months spent debating layouts while real friction in forms and
                  pricing goes untouched.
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
                        Injaazh Evidence-Led CRO
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      VERIFIED LIFT
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {croComparison.evidenceLed.map((point) => (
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
                    Every winning test permanently increases the return on every
                    paid and organic visit.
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
            5. 3-STEP EXPERIMENT CYCLE + SIBLING MARKETING TRACKS
            ========================================================= */}
        <section
          aria-labelledby="cro-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>EXPERIMENT LOOP // CONTINUOUS LIFT</span>
              </div>
              <h2
                id="cro-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM REPLAY{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">REVENUE.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {croSteps.map((s, idx) => (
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

            {/* Sibling Marketing Tracks Bar */}
            <div className="rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm dark:shadow-xl">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] font-bold text-[#5220C6] dark:text-[#A78BFA] mb-1.5">
                  RELATED GROWTH TRACKS
                </div>
                <h3 className="font-heading normal-case text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Pair High-Converting Pages With Paid Media &amp; Automation
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services/marketing/ppc-campaigns"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <Megaphone aria-hidden="true" className="w-4 h-4" />
                  <span>PPC Campaigns</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services/marketing/growth-automation"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <Workflow aria-hidden="true" className="w-4 h-4" />
                  <span>Growth Automation</span>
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
          aria-labelledby="cro-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="cro-faq"
              eyebrow="DIRECT ANSWERS"
              title="CONVERSION"
              accent="QUESTIONS."
              items={CRO_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="cro-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <FlaskConical
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>FUNNEL FRICTION &amp; CRO DIAGNOSTIC</span>
            </div>

            <h2
              id="cro-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              FIX THE LEAKS{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                BEFORE
              </span>
              <br />
              <span className="stroke-text opacity-95">SCALING SPEND.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your top landing page or checkout URL. Within 24 hours, a
              senior CRO lead will send you a short video highlighting your
              three highest-impact conversion blockers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Conversion Rate Optimization Audit — Closing CTA")}
              >
                Audit My Conversion Funnel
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
                95% Statistical Rigor
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Zero-Flicker Variants
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                In-House Copy &amp; Dev
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
