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
  Eye,
  MousePointerClick,
  Accessibility,
  LayoutTemplate,
  ShieldAlert,
  Clock,
  Layers,
  Smartphone,
  Sparkles,
  ShoppingCart,
  UserPlus,
  Activity,
} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceBackLink from "@/components/services/ServiceBackLink";
import ServiceFaq from "@/components/services/ServiceFaq";

// -------------------------------------------------------------
// Animated Hero Telemetry Counter
// -------------------------------------------------------------
function AnimatedUxMetric({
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
    tag: "AUDIT TURNAROUND",
    prefix: "",
    target: 10,
    suffix: " Days",
    decimals: 0,
    label: "Full Product Teardown",
    detail:
      "Every critical flow, form, mobile screen, and accessibility barrier audited and documented inside two weeks.",
    status: "FIXED SPRINT",
    icon: Clock,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    lightBorderHover: "hover:border-[#6324FC]/45",
  },
  {
    id: "02",
    tag: "ACCESSIBILITY BAR",
    prefix: "",
    target: 100,
    suffix: "%",
    decimals: 0,
    label: "WCAG 2.2 AA Checked",
    detail:
      "Manual keyboard-only testing, contrast checks, and screen-reader verification — not just an automated Lighthouse score.",
    status: "PROCUREMENT SAFE",
    icon: Accessibility,
    accent: "#00E5FF",
    lightAccent: "#087889",
    lightBorderHover: "hover:border-[#00E5FF]/50",
  },
  {
    id: "03",
    tag: "PRIORITY RANKING",
    prefix: "",
    target: 3,
    suffix: " Tiers",
    decimals: 0,
    label: "P0 / P1 / P2 Backlog",
    detail:
      "Issues ranked by revenue impact and engineering effort so your team fixes high-leverage leaks first.",
    status: "DEV-READY TICKETS",
    icon: Layers,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    lightBorderHover: "hover:border-[#00FFA3]/50",
  },
  {
    id: "04",
    tag: "EVIDENCE STANDARD",
    prefix: "",
    target: 0,
    suffix: " Opinions",
    decimals: 0,
    label: "Backed By Real Behavior",
    detail:
      "Every finding links directly to session clips, rage-click heatmaps, or concrete usability heuristics.",
    status: "ZERO GUESSWORK",
    icon: Eye,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    lightBorderHover: "hover:border-[#F59E0B]/50",
  },
];

// -------------------------------------------------------------
// 2. Unified Split Console — 4 Diagnostic Lenses
// -------------------------------------------------------------
const auditModules = [
  {
    id: "01",
    tag: "HEURISTIC EVALUATION",
    title: "Screen-by-Screen Usability Teardown",
    subtitle: "Inspect every core journey against proven interaction heuristics to uncover silent drop-offs.",
    icon: Eye,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    summary:
      "Users rarely email you to explain why a form felt confusing — they simply close the tab. We walk every signup, pricing, checkout, and dashboard flow with fresh eyes to expose clarity gaps, hidden states, and unnecessary steps.",
    kpis: [
      { value: "10", label: "NIELSEN HEURISTICS" },
      { value: "Annotated", label: "SCREEN CAPTURE" },
      { value: "Severity", label: "SCORED MATRIX" },
    ],
    deliverables: [
      "Annotated screen-by-screen heuristic audit deck",
      "Information architecture & navigation clarity review",
      "Form friction, validation & microcopy teardown",
      "Empty-state, error-recovery & feedback diagnostics",
    ],
    stack: ["Nielsen Heuristics", "Cognitive Walkthrough", "Microcopy Audit", "Flow Mapping"],
  },
  {
    id: "02",
    tag: "BEHAVIORAL EVIDENCE",
    title: "Heatmaps & Session Replay Analysis",
    subtitle: "Watch where real visitors hesitate, rage-click, backtrack, or abandon high-intent steps.",
    icon: MousePointerClick,
    accent: "#00E5FF",
    lightAccent: "#087889",
    summary:
      "Quantitative funnels tell you where users drop off; session recordings show you why. We analyze live recordings, scroll depth, dead clicks, and funnel step exits to separate real blockers from stakeholder hunches.",
    kpis: [
      { value: "Live", label: "SESSION CLIPS" },
      { value: "Rage-Click", label: "DETECTION" },
      { value: "Funnel", label: "STEP DROP-OFFS" },
    ],
    deliverables: [
      "Microsoft Clarity / PostHog heatmap & scroll synthesis",
      "Timestamped session clips showing exact failure moments",
      "Funnel step-by-step abandonment & form-field drop-off log",
      "Support ticket & chat-transcript friction correlation",
    ],
    stack: ["Microsoft Clarity", "PostHog", "GA4 Funnels", "Scroll Maps"],
  },
  {
    id: "03",
    tag: "ACCESSIBILITY & MOBILE",
    title: "WCAG 2.2 AA & Real-Device QA",
    subtitle: "Catch mobile tap traps, layout shifts, and accessibility barriers automated tools miss.",
    icon: Smartphone,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    summary:
      "Automated scanners catch less than 35% of real accessibility bugs. We test manually across real iOS and Android devices, keyboard-only navigation, and screen readers so every buyer and enterprise auditor can use your product smoothly.",
    kpis: [
      { value: "WCAG 2.2", label: "AA CRITERIA" },
      { value: "Real iOS", label: "& ANDROID QA" },
      { value: "Keyboard", label: "& READER TEST" },
    ],
    deliverables: [
      "Manual WCAG 2.2 AA audit (contrast, focus, ARIA, forms)",
      "Screen-reader & keyboard-only task completion log",
      "Real-device mobile thumb-zone & tap-target inspection",
      "Perceived speed, layout shift & interaction latency review",
    ],
    stack: ["WCAG 2.2 AA", "Axe DevTools", "VoiceOver / NVDA", "Real iOS & Android"],
  },
  {
    id: "04",
    tag: "EXECUTION HANDOFF",
    title: "Figma Fix Prototypes & Dev Backlog",
    subtitle: "Skip vague advice — get redesigned P0 screens and ticket-ready engineering specs.",
    icon: LayoutTemplate,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    summary:
      "Most UX audits die as a 90-page PDF nobody opens twice. We turn the highest-impact fixes into crisp before-and-after Figma screens and prioritized Linear or Jira tickets your developers can ship in their very next sprint.",
    kpis: [
      { value: "Figma", label: "FIX PROTOTYPES" },
      { value: "P0 / P1 / P2", label: "EFFORT MATRIX" },
      { value: "A/B Ready", label: "TEST HYPOTHESES" },
    ],
    deliverables: [
      "High-fidelity Figma before/after prototypes for P0 screens",
      "Impact-vs-effort priority matrix for sprint planning",
      "Copy-pasteable Linear / Jira tickets with acceptance criteria",
      "Post-fix QA pass to verify live implementation",
    ],
    stack: ["Figma", "Linear / Jira", "Acceptance Criteria", "Post-Fix QA"],
  },
];

// -------------------------------------------------------------
// 3. UX Friction Diagnostic Studio (Homepage-Style Interactive)
// -------------------------------------------------------------
type UxModeKey = "onboarding" | "checkout" | "mobile" | "redesign";

interface UxPlaybook {
  id: UxModeKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Eye;
  flow: { step: string; label: string; value: string }[];
  baseTimeline: string;
  baseTimelineLabel: string;
  baseScore: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const PRODUCT_SCALES = [
  { id: "saas", label: "SaaS Web App", sub: "Activation & Retention", mult: 1.0 },
  { id: "ecom", label: "E-Commerce", sub: "Cart & Checkout", mult: 1.02 },
  { id: "b2b", label: "B2B Lead Site", sub: "Demo & Trust Flows", mult: 0.98 },
] as const;

const UX_PLAYBOOKS: Record<UxModeKey, UxPlaybook> = {
  onboarding: {
    id: "onboarding",
    shortLabel: "Onboarding & Signup",
    eyebrow: "FOCUS 01 // FIRST-SESSION ACTIVATION",
    title: "Remove Friction Before First Value",
    summary:
      "Cut unnecessary signup fields, clarify empty states, and guide new users to their first meaningful action in minutes instead of losing them to confusion.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: UserPlus,
    flow: [
      { step: "01", label: "SIGNUP", value: "Trim Fields" },
      { step: "02", label: "GUIDE", value: "Clear Next Step" },
      { step: "03", label: "EMPTY", value: "Starter Templates" },
      { step: "04", label: "ACTIVATE", value: "First Win" },
    ],
    baseTimeline: "10 Days",
    baseTimelineLabel: "AUDIT TO FIGMA",
    baseScore: 96,
    bars: [
      { label: "SIGNUP COMPLETION CLARITY", value: "Friction Mapped", percent: 97 },
      { label: "TIME-TO-FIRST-VALUE", value: "Cut Dead Steps", percent: 95 },
      { label: "SUPPORT TICKET REDUCTION", value: "Self-Evident UI", percent: 94 },
      { label: "DEV IMPLEMENTATION EASE", value: "Sprint-Ready", percent: 96 },
    ],
    footerNote: "Pinpoints exactly why signups stall before becoming active users",
  },
  checkout: {
    id: "checkout",
    shortLabel: "Checkout & Pricing",
    eyebrow: "FOCUS 02 // REVENUE LEAK REPAIR",
    title: "Fix High-Intent Conversion Drops",
    summary:
      "Eliminate surprise fees, confusing tier tables, broken mobile promo codes, and unclear error messages right at the moment buyers are ready to pay.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: ShoppingCart,
    flow: [
      { step: "01", label: "COMPARE", value: "Clear Tiers" },
      { step: "02", label: "CART", value: "Transparent Total" },
      { step: "03", label: "PAY", value: "Fast Validation" },
      { step: "04", label: "CONFIRM", value: "Trust Signals" },
    ],
    baseTimeline: "7–10 Days",
    baseTimelineLabel: "FULL TEARDOWN",
    baseScore: 97,
    bars: [
      { label: "CHECKOUT ERROR RECOVERY", value: "Inline Guidance", percent: 98 },
      { label: "PRICING TABLE SCANNABILITY", value: "Zero Confusion", percent: 96 },
      { label: "TRUST & SECURITY SIGNALS", value: "At Decision Point", percent: 95 },
      { label: "A/B TEST HYPOTHESES", value: "Ranked By Impact", percent: 97 },
    ],
    footerNote: "Recovers revenue already reaching your pricing and checkout pages",
  },
  mobile: {
    id: "mobile",
    shortLabel: "Mobile & WCAG",
    eyebrow: "FOCUS 03 // INCLUSIVE & THUMB-FRIENDLY",
    title: "Real-Device Mobile & WCAG 2.2 AA",
    summary:
      "Fix microscopic tap targets, sticky bars hiding CTAs, contrast failures, and broken keyboard focus states across iOS, Android, and assistive tech.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Accessibility,
    flow: [
      { step: "01", label: "DEVICE", value: "Real iOS/Android" },
      { step: "02", label: "KEYS", value: "Tab & Focus" },
      { step: "03", label: "READER", value: "VoiceOver/NVDA" },
      { step: "04", label: "VERIFY", value: "WCAG 2.2 AA" },
    ],
    baseTimeline: "WCAG 2.2",
    baseTimelineLabel: "AA COMPLIANCE",
    baseScore: 98,
    bars: [
      { label: "CONTRAST & READABILITY", value: "4.5:1+ Verified", percent: 99 },
      { label: "KEYBOARD & ARIA PARITY", value: "100% Reachable", percent: 97 },
      { label: "MOBILE TAP COMFORT", value: "44px+ Targets", percent: 96 },
      { label: "ENTERPRISE PROCUREMENT", value: "Audit Ready", percent: 98 },
    ],
    footerNote: "Protects enterprise deals and improves SEO & mobile conversions",
  },
  redesign: {
    id: "redesign",
    shortLabel: "Opinion Redesign",
    eyebrow: "BASELINE // WHY REDESIGNS MISS",
    title: "Fresh Coat of Paint Over Broken Flows",
    summary:
      "Spending 4 months restyling colors and fonts based on internal preferences while keeping the exact same confusing navigation, slow forms, and broken mobile states.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "GUESS", value: "No User Clips" },
      { step: "02", label: "RESKIN", value: "Cosmetic Only" },
      { step: "03", label: "LAUNCH", value: "Flat Metrics" },
      { step: "04", label: "WONDER", value: "Budget Spent" },
    ],
    baseTimeline: "3–6 Mo",
    baseTimelineLabel: "BLIND REDESIGN",
    baseScore: 32,
    bars: [
      { label: "CONVERSION PREDICTABILITY", value: "Unvalidated", percent: 28 },
      { label: "ACCESSIBILITY COVERAGE", value: "Afterthought", percent: 30 },
      { label: "ENGINEERING EFFICIENCY", value: "High Rework", percent: 34 },
      { label: "EVIDENCE ALIGNMENT", value: "Opinion Driven", percent: 26 },
    ],
    footerNote: "A 10-day UX audit prevents months of expensive cosmetic guesswork",
  },
};

// -------------------------------------------------------------
// 4. 4-Stage Audit Lifecycle
// -------------------------------------------------------------
const lifecycleStages = [
  {
    id: "intake",
    step: "01",
    duration: "DAYS 1–2",
    title: "Journey & Analytics Intake",
    summary:
      "We align on your highest-value user journeys, inspect GA4 funnels and support tickets, and install or review Microsoft Clarity / PostHog recordings.",
    outputs: [
      "Scoped list of priority journeys (signup, checkout, core app)",
      "Baseline funnel drop-off & device split snapshot",
      "Support queue & user feedback friction summary",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "inspection",
    step: "02",
    duration: "DAYS 3–5",
    title: "Heuristics, Replays & WCAG Check",
    summary:
      "Senior UX designers and front-end specialists walk every screen on desktop and real mobile phones, cross-checking heuristics with live session clips and WCAG 2.2 AA rules.",
    outputs: [
      "Screen-by-screen heuristic & usability findings log",
      "Timestamped rage-click & abandonment video clips",
      "Manual WCAG 2.2 AA & keyboard accessibility matrix",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "prototypes",
    step: "03",
    duration: "DAYS 6–8",
    title: "Severity Scoring & Figma Fixes",
    summary:
      "We rank every issue into P0, P1, and P2 tiers by business impact and effort — and design clean before-and-after Figma screens for your most critical bottlenecks.",
    outputs: [
      "Impact-vs-effort prioritized remediation backlog",
      "High-fidelity Figma fix prototypes for P0 screens",
      "Concrete microcopy, validation & layout redlines",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "handoff",
    step: "04",
    duration: "DAYS 9–10",
    title: "Live Walkthrough & Dev Handoff",
    summary:
      "We present the findings live to product, design, and engineering leads, export clean Linear/Jira tickets, and remain available to QA fixes once shipped.",
    outputs: [
      "Recorded executive & engineering walkthrough session",
      "Ticket-ready Linear / Jira tasks with acceptance criteria",
      "Optional post-ship verification pass on staging",
    ],
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 5. Comparison Battlecards
// -------------------------------------------------------------
const comparisonData = {
  redesign: [
    "Rebuilds visuals from scratch based on internal tastes rather than user behavior",
    "Delivers vague design critiques with no priority order or engineering effort estimate",
    "Relies solely on automated accessibility extensions that miss keyboard and screen-reader traps",
    "Tests only on a designer's wide monitor instead of real mid-range mobile devices",
    "Hands over static PDF slides that engineers struggle to translate into sprint tickets",
  ],
  injaazh: [
    "Grounds every recommendation in real session recordings, funnel drop-offs, and heuristics",
    "Ranks every issue into P0 / P1 / P2 tiers by revenue impact vs. engineering effort",
    "Performs manual WCAG 2.2 AA testing with keyboard navigation and screen readers",
    "Audits live flows on real iOS and Android devices under realistic network conditions",
    "Delivers Figma before/after fix screens plus ticket-ready Linear/Jira specs",
  ],
};

// -------------------------------------------------------------
// 6. UX Diagnostic Stack (8 Tools)
// -------------------------------------------------------------
const uxTooling = [
  { name: "Microsoft Clarity", role: "Heatmaps & Session Clips" },
  { name: "PostHog & GA4", role: "Funnel & Drop-Off Data" },
  { name: "Figma Prototypes", role: "Before/After Fix Specs" },
  { name: "Axe & WAVE A11y", role: "WCAG 2.2 Diagnostics" },
  { name: "VoiceOver & NVDA", role: "Manual Screen-Reader QA" },
  { name: "Chrome DevTools", role: "Latency & CLS Profiling" },
  { name: "Real iOS & Android", role: "Touch & Viewport Testing" },
  { name: "Linear & Jira", role: "Dev-Ready Ticket Handoff" },
];

// -------------------------------------------------------------
// 7. Candid FAQs (Exact parity with page.tsx FAQPage JSON-LD)
// -------------------------------------------------------------
const UX_FAQS = [
  {
    q: "What do we actually receive at the end of a 10-day UX Audit?",
    a: "You receive an annotated screen-by-screen heuristic report, timestamped session replay clips, a manual WCAG 2.2 AA accessibility scorecard, a P0/P1/P2 priority matrix, high-fidelity Figma fix prototypes for your highest-impact screens, and ready-to-import Linear or Jira tickets.",
  },
  {
    q: "Do we need existing analytics or heatmap tools installed before starting?",
    a: "No. If you already run GA4, PostHog, Hotjar, or Microsoft Clarity, we plug right into your historical data. If not, we help you add lightweight tracking on day one while conducting our expert heuristic and real-device usability teardown in parallel.",
  },
  {
    q: "How is a UX Audit different from a full website or product redesign?",
    a: "A full redesign takes months and risks breaking what already works. A UX Audit takes 10 days and isolates the exact 10 to 20 friction points costing you signups, checkouts, or support hours — letting you fix high-ROI bottlenecks immediately without a costly rewrite.",
  },
  {
    q: "Can your team implement the Figma fixes after the audit?",
    a: "Yes, if you want us to. Many clients hand our Figma prototypes and tickets directly to their internal engineers, while others ask our UI/UX and Next.js teams to ship the P0 fixes and verify the conversion lift.",
  },
  {
    q: "Will the accessibility review help us pass enterprise procurement checks?",
    a: "Yes. We audit against WCAG 2.2 AA criteria using both automated tools and manual keyboard and screen-reader testing, documenting every failing element with exact code-level remediation steps your engineers can close quickly.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function UxAuditsClient() {
  const { openModal } = useProjectModal();

  const [activeModIdx, setActiveModIdx] = useState(0);
  const [mobileOpenMod, setMobileOpenMod] = useState<number | null>(0);
  const [activePlaybook, setActivePlaybook] = useState<UxModeKey>("onboarding");
  const [scaleIdx, setScaleIdx] = useState(0);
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

  const selectedModule = auditModules[activeModIdx];
  const SelectedModIcon = selectedModule.icon;
  const selectedPlaybook = UX_PLAYBOOKS[activePlaybook];
  const selectedScale = PRODUCT_SCALES[scaleIdx];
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
    const count = auditModules.length;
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
    Math.round(selectedPlaybook.baseScore * selectedScale.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="ux-hero-title"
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
                  <Eye aria-hidden="true" className="w-3.5 h-3.5" />
                  STRATEGY {"//"} TRACK 03
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  HEURISTICS, REPLAYS &amp; WCAG 2.2
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-8">
                <h1
                  id="ux-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  FIX FRICTION.{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">LIFT</span>{" "}
                  <span className="stroke-text">CONVERSIONS.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-5">
                  Before spending months on a full redesign, pinpoint the exact usability traps, mobile glitches, and WCAG gaps quietly leaking revenue — backed by real session evidence and Figma fix specs.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/55">
                  <span>10-Day Teardown</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>WCAG 2.2 AA</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>Figma Fix Specs</span>
                </div>
              </div>
            </div>

            {/* 6 Capability Pills */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {[
                "10-Heuristic Review",
                "Session Replay Analysis",
                "WCAG 2.2 AA Audit",
                "Mobile Touch Diagnostics",
                "Checkout & Onboarding Teardown",
                "Figma Fix Prototypes",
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
              <ServiceAuditCta onClick={() => openModal("UX Audit")}>
                Book a 10-Day UX Audit
              </ServiceAuditCta>
              <a
                href="#ux-modules"
                onClick={(e) => scrollToSection(e, "ux-modules")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Inspect 4 Diagnostic Lenses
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
                        "--ux-val-light": metric.lightAccent,
                        "--ux-val-dark": metric.accent,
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
                          className="w-5 h-5 text-[color:var(--ux-val-light)] dark:text-[color:var(--ux-val-dark)]"
                        />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                        {metric.id} {"//"} {metric.tag}
                      </span>
                    </div>

                    <div className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-2 text-[color:var(--ux-val-light)] dark:text-[color:var(--ux-val-dark)]">
                      <AnimatedUxMetric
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
            2. UNIFIED SPLIT CONSOLE — 4 DIAGNOSTIC LENSES
            ========================================================= */}
        <section
          id="ux-modules"
          aria-labelledby="ux-modules-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    EVIDENCE-FIRST DIAGNOSTICS
                  </span>
                </div>
                <h2
                  id="ux-modules-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  4 DIAGNOSTIC{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">LENSES.</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                Hover or select any lens to inspect how we combine usability heuristics, real user recordings, manual WCAG testing, and Figma fix handoff.
              </p>
            </div>

            {/* Unified Split Console Container */}
            <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="h-[2px] w-full bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#00FFA3]" />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Recessed Rail */}
                <div
                  role="tablist"
                  aria-label="UX audit diagnostic lenses"
                  onKeyDown={handleModuleKeyDown}
                  className="lg:col-span-5 bg-[#F4F3EE]/90 dark:bg-[#07070B] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-white/45">
                    <span>01–04 {"//"} AUDIT PILLARS</span>
                    <span>SELECT TO INSPECT</span>
                  </div>

                  {auditModules.map((mod, idx) => {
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
                                  onClick={() => openModal("UX Audit")}
                                  className="w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer touch-manipulation"
                                >
                                  Include In My Audit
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
                                  LENS {selectedModule.id} {"//"} {selectedModule.tag}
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
                            onClick={() => openModal("UX Audit")}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                          >
                            Include In My Audit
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
            3. UX FRICTION DIAGNOSTIC STUDIO (HOMEPAGE-STYLE)
            ========================================================= */}
        <section
          id="ux-studio"
          aria-labelledby="ux-studio-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#EEECEA]/70 dark:bg-[#050507]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-4">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                INTERACTIVE FRICTION BENCHMARK
              </div>
              <h2
                id="ux-studio-heading"
                className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white mb-4"
              >
                UX FRICTION{" "}
                <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">DIAGNOSTIC</span>{" "}
                <span className="stroke-text">STUDIO.</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light">
                Hover or click a focus area and product type to see how targeted UX diagnostics outperform blind redesigns.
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
                  aria-label="UX diagnostic focus areas"
                  className="relative w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 bg-white/95 dark:bg-[#0B0B10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full p-1.5 z-10"
                >
                  {(Object.keys(UX_PLAYBOOKS) as UxModeKey[]).map((key) => {
                    const pb = UX_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;
                    const isNegativeKey = key === "redesign";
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
                            layoutId="ux-playbook-pill"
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
              {/* Left Info + Product Type + 4-Node Flow */}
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

                {/* Product Type Selector (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
                    <span>PRODUCT ENVIRONMENT</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      {selectedScale.sub}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {PRODUCT_SCALES.map((sc, idx) => {
                      const isSel = idx === scaleIdx;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setScaleIdx(idx)}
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
                            {sc.label}
                          </div>
                          <div
                            className={`font-mono text-[9px] uppercase tracking-[0.14em] mt-0.5 ${
                              isSel ? "text-white/85" : "text-neutral-500 dark:text-white/50"
                            }`}
                            style={isSel ? { color: "rgba(255,255,255,0.85)" } : undefined}
                          >
                            {sc.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4-Node Flow */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mb-2.5">
                    REMEDIATION PATH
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
                      <span className="shrink-0 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA]">
                        {selectedScale.label}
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
                          USABILITY CLARITY SCORE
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
                                width: `${Math.min(100, Math.round(bar.percent * selectedScale.mult))}%`,
                              }}
                              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full"
                              style={{
                                background:
                                  selectedPlaybook.id === "redesign"
                                    ? "linear-gradient(90deg, #F43F5E, #FB7185)"
                                    : "linear-gradient(90deg, #6324FC, #00E5FF)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mobile Inline Product Type Toggle */}
                    <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                          PRODUCT ENVIRONMENT
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA]">
                          {selectedScale.sub}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {PRODUCT_SCALES.map((sc, idx) => {
                          const isSel = idx === scaleIdx;
                          return (
                            <button
                              key={`m-${sc.id}`}
                              type="button"
                              aria-pressed={isSel}
                              onClick={() => setScaleIdx(idx)}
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
                                {sc.label}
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
                        onClick={() => openModal("UX Audit")}
                        className="inline-flex items-center gap-1 text-[#5220C6] dark:text-[#00E5FF] font-semibold hover:underline cursor-pointer"
                      >
                        AUDIT MY PRODUCT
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
            4. 4-STAGE AUDIT LIFECYCLE TABS
            ========================================================= */}
        <section
          aria-labelledby="ux-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    10-DAY SPRINT CADENCE
                  </span>
                </div>
                <h2
                  id="ux-lifecycle-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  10 DAYS FROM{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">AUDIT TO FIXES.</span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                Structured to respect your team&apos;s calendar — one short kickoff call, async progress updates, and a shippable handoff on day ten.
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
                            STAGE {stage.step}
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
                                CONCRETE OUTPUTS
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
                        STAGE {stage.step}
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
                      STAGE {selectedStage.step} {"//"} {selectedStage.duration}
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
                      CONCRETE OUTPUTS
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
          aria-labelledby="ux-compare-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-3">
                WHY EVIDENCE BEATS OPINION
              </div>
              <h2
                id="ux-compare-heading"
                className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
              >
                OPINION REDESIGNS{" "}
                <span className="stroke-text">VS</span>{" "}
                <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">EVIDENCE AUDITS.</span>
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
                    BLIND AESTHETIC REDESIGN
                  </div>
                  <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                    Cosmetic Changes, Same Leaks
                  </h3>
                  <ul className="space-y-4 mb-8">
                    {comparisonData.redesign.map((item) => (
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
                  RESULT: MONTHS SPENT RESTYLING WHILE CONVERSIONS STAY FLAT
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
                    INJAAZH EVIDENCE-LED UX AUDIT
                  </div>
                  <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                    Targeted Fixes, Measurable Lift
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
                  RESULT: CLEAR P0 FIXES, CLEAN WCAG 2.2 AA &amp; FASTER CONVERSIONS
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. 8-TOOL UX DIAGNOSTIC STACK GRID
            ========================================================= */}
        <section
          aria-labelledby="ux-stack-heading"
          className="relative w-full py-20 md:py-24 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-2">
                  DIAGNOSTIC TOOLCHAIN
                </div>
                <h2
                  id="ux-stack-heading"
                  className="font-heading normal-case text-3xl sm:text-4xl md:text-5xl tracking-tighter text-neutral-900 dark:text-white"
                >
                  HOW WE <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">INSPECT.</span>
                </h2>
              </div>
              <p className="text-sm text-neutral-600 dark:text-white/65 font-light max-w-md">
                Real behavioral telemetry paired with hands-on accessibility and device verification.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
              {uxTooling.map((tool) => (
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
              idPrefix="ux"
              eyebrow="UX AUDIT FAQ"
              title="Straight Answers On"
              accent="UX Audits."
              items={UX_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            8. FULL-BLEED CINEMATIC CLOSING CTA
            ========================================================= */}
        <section
          aria-labelledby="ux-cta-heading"
          className="relative w-full py-24 md:py-32 overflow-hidden bg-white dark:bg-[#07070B]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,229,255,0.14)_0%,transparent_65%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.22)_0%,transparent_65%)]"
          />
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-6">
              NEXT STEP {"//"} 10-DAY UX TEARDOWN
            </div>
            <h2
              id="ux-cta-heading"
              className="font-heading normal-case text-4xl sm:text-6xl md:text-7xl leading-[0.94] tracking-tighter text-neutral-900 dark:text-white mb-6"
            >
              FIND THE LEAKS{" "}
              <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">BEFORE YOU REDESIGN.</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light max-w-2xl mx-auto leading-relaxed mb-10">
              Send us your live URL or staging link and tell us which funnel matters most. We will reply within 24 hours with a fixed 10-day audit plan.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ServiceAuditCta onClick={() => openModal("UX Audit")}>
                Start a UX Audit
              </ServiceAuditCta>
              <Link
                href="/services/strategy/business-intelligence"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Explore Business Intelligence
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
