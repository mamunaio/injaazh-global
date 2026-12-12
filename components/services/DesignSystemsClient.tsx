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
  CheckCircle2,
  ChevronDown,
  Code2,
  Component,
  Eye,
  Gauge,
  Layers,
  Layout,
  Palette,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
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
function AnimatedSystemCounter({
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
// Hero Telemetry Stats
// -------------------------------------------------------------
interface SystemMetric {
  id: string;
  tag: string;
  from: number;
  to: number;
  decimals?: number;
  suffix?: string;
  label: string;
  desc: string;
  status: string;
  icon: typeof Component;
  accent: string;
  lightAccent: string;
}

const heroMetrics: readonly SystemMetric[] = [
  {
    id: "01",
    tag: "LIBRARY",
    from: 0,
    to: 60,
    suffix: "+",
    label: "Core UI Components",
    desc: "Buttons, forms, modals, tables, and navigation patterns built with full state coverage.",
    status: "Auto-Layout Ready",
    icon: Component,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "02",
    tag: "ACCESSIBILITY",
    from: 0,
    to: 100,
    suffix: "%",
    label: "WCAG AA Verified",
    desc: "Contrast ratios, keyboard focus rings, and touch targets baked into every primitive.",
    status: "Accessible Defaults",
    icon: Eye,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "03",
    tag: "VELOCITY",
    from: 0,
    to: 2.4,
    decimals: 1,
    suffix: "x",
    label: "Faster Feature UI",
    desc: "Teams assemble new screens from tested building blocks instead of styling from scratch.",
    status: "Less UI Rework",
    icon: TrendingUp,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "04",
    tag: "PARITY",
    from: 0,
    to: 1,
    suffix: " Source",
    label: "Synced Token Layer",
    desc: "Figma Variables mapped cleanly to CSS custom properties and Tailwind utility scales.",
    status: "Zero Design Drift",
    icon: Layers,
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// Interactive System Playbook (Homepage DigitalExperience Style)
// -------------------------------------------------------------
type SystemLayerKey = "TOKENS" | "FIGMA" | "CODE" | "DOCS";

interface SystemPlaybookSpec {
  id: SystemLayerKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  icon: typeof Layers;
  accent: string;
  lightAccent: string;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bestFor: readonly string[];
  bars: readonly { label: string; value: string; percent: number }[];
  flow: readonly { step: string; label: string; value: string }[];
  footerNote: string;
}

const SYSTEM_PLAYBOOKS: Record<SystemLayerKey, SystemPlaybookSpec> = {
  TOKENS: {
    id: "TOKENS",
    shortLabel: "Design Tokens",
    eyebrow: "LAYER 01 // FOUNDATION VALUES",
    title: "Semantic Tokens Synced Across Figma & CSS",
    summary:
      "Hardcoding hex values and random pixel margins is how design systems fall out of sync. We define semantic tokens for surfaces, text, borders, spacing, and typography so changing a theme updates every screen cleanly.",
    icon: Layers,
    accent: "#00E5FF",
    lightAccent: "#087889",
    heroStatA: { value: "Dual", label: "LIGHT & DARK MODES" },
    heroStatB: { value: "JSON", label: "CSS / TAILWIND SYNC" },
    bestFor: ["Multi-Theme Apps", "Rebrand Rollouts", "Multi-Product Suites"],
    bars: [
      { label: "LIGHT / DARK THEME PARITY", value: "Semantic Vars", percent: 99 },
      { label: "SPACING & GRID CONSISTENCY", value: "4px / 8px Scale", percent: 98 },
      { label: "BRAND UPDATE SPEED", value: "1 Token Change", percent: 97 },
      { label: "DEV INSPECTION CLARITY", value: "Exact Var Names", percent: 96 },
    ],
    flow: [
      { step: "01", label: "Primitives", value: "Raw Scales" },
      { step: "02", label: "Semantic", value: "Surface & Text" },
      { step: "03", label: "Export", value: "JSON / CSS" },
      { step: "04", label: "Consume", value: "Tailwind & App" },
    ],
    footerNote: "Same token names in Figma Dev Mode and your frontend stylesheet",
  },
  FIGMA: {
    id: "FIGMA",
    shortLabel: "Figma Library",
    eyebrow: "LAYER 02 // MODULAR UI KIT",
    title: "Auto-Layout Components Built Like Real Code",
    summary:
      "Flat static artboards break the moment real copy wraps onto two lines. Every Figma component we build uses clean Auto-Layout, realistic prop names, and complete interactive states so designers work fast without detaching instances.",
    icon: Component,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    heroStatA: { value: "60+", label: "VARIANT SETS" },
    heroStatB: { value: "All", label: "STATES COVERED" },
    bestFor: ["Growing Design Teams", "Complex SaaS Flows", "Rapid Prototyping"],
    bars: [
      { label: "INTERACTIVE STATE COVERAGE", value: "Hover/Focus/Error", percent: 98 },
      { label: "RESPONSIVE AUTO-LAYOUT", value: "Mobile to 4K", percent: 97 },
      { label: "PROP NAMING PARITY", value: "Matches React", percent: 95 },
      { label: "ZERO-DETACH USABILITY", value: "Slot Patterns", percent: 94 },
    ],
    flow: [
      { step: "01", label: "Atoms", value: "Inputs & Badges" },
      { step: "02", label: "Molecules", value: "Cards & Toolbars" },
      { step: "03", label: "Organisms", value: "Navs & Tables" },
      { step: "04", label: "Templates", value: "Page Shells" },
    ],
    footerNote: "Structured around Brad Frost's atomic layers without unnecessary bloat",
  },
  CODE: {
    id: "CODE",
    shortLabel: "React & Storybook",
    eyebrow: "LAYER 03 // PRODUCTION PRIMITIVES",
    title: "Accessible React & Tailwind Components Ready to Ship",
    summary:
      "When code delivery is in scope, we pair the Figma library with typed React components built on accessible primitives (Radix / semantic HTML), documented in Storybook so engineers can drop them straight into features.",
    icon: Code2,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    heroStatA: { value: "Strict", label: "TYPESCRIPT PROPS" },
    heroStatB: { value: "AA+", label: "ARIA & KEYBOARD" },
    bestFor: ["Next.js & React Teams", "Monorepo Packages", "Replacing Legacy UI"],
    bars: [
      { label: "KEYBOARD & ARIA SUPPORT", value: "Built-In", percent: 99 },
      { label: "FIGMA-TO-CODE PROP MATCH", value: "1:1 Variants", percent: 96 },
      { label: "BUNDLE WEIGHT CONTROL", value: "Tree-Shakable", percent: 95 },
      { label: "VISUAL REGRESSION SAFETY", value: "Storybook Ready", percent: 93 },
    ],
    flow: [
      { step: "01", label: "Tokens", value: "Tailwind Config" },
      { step: "02", label: "Primitives", value: "Typed React UI" },
      { step: "03", label: "Sandbox", value: "Storybook Docs" },
      { step: "04", label: "Ship", value: "Shared Package" },
    ],
    footerNote: "Can live as a clean local folder in your Next.js app or a shared monorepo package",
  },
  DOCS: {
    id: "DOCS",
    shortLabel: "Docs & Governance",
    eyebrow: "LAYER 04 // TEAM ADOPTION",
    title: "Clear Usage Docs & Lightweight Governance",
    summary:
      "A design system fails if nobody knows when to use a drawer versus a modal or how to propose a new component. We write concise usage notes, clear do/don't examples, and a simple contribution checklist for your team.",
    icon: BookOpen,
    accent: "#F59E0B",
    lightAccent: "#985600",
    heroStatA: { value: "Day 1", label: "DEV ONBOARDING" },
    heroStatB: { value: "Clear", label: "UPDATE PROCESS" },
    bestFor: ["Scaling Product Orgs", "Multi-Squad Teams", "External Contractors"],
    bars: [
      { label: "NEW HIRE RAMP SPEED", value: "Self-Serve Docs", percent: 96 },
      { label: "DO / DON'T CLARITY", value: "Real UI Cases", percent: 97 },
      { label: "CHANGE GOVERNANCE", value: "PR Checklist", percent: 92 },
      { label: "LONG-TERM ADOPTION", value: "Low Friction", percent: 95 },
    ],
    flow: [
      { step: "01", label: "Specs", value: "Usage Rules" },
      { step: "02", label: "Examples", value: "Do / Don't UI" },
      { step: "03", label: "Walkthrough", value: "Team Training" },
      { step: "04", label: "Evolve", value: "Versioned Updates" },
    ],
    footerNote: "Includes a live handoff workshop with your designers and frontend engineers",
  },
};

// -------------------------------------------------------------
// Unified Split Console: 4 System Deliverables
// -------------------------------------------------------------
const systemModules = [
  {
    id: "01",
    badge: "MODULE 01 // TOKENS",
    title: "Token Architecture & Theme Modes",
    tagline: "Color, type, spacing, elevation, and light/dark variables",
    keyMetric: "JSON + CSS",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Layers,
    benchmarks: [
      { value: "Light/Dark", label: "Native Modes" },
      { value: "4px Grid", label: "Spacing Scale" },
      { value: "WCAG AA", label: "Contrast Pairs" },
    ],
    description:
      "We replace scattered hardcoded styles with a single semantic token layer covering surfaces, text hierarchy, borders, focus rings, and status accents — exported cleanly for Figma and CSS.",
    deliverables: [
      "Figma Variable collections for light and dark themes",
      "Typography scale, line-height, and letter-spacing tokens",
      "Spacing, border-radius, and elevation shadow scales",
      "Ready-to-drop CSS variables or Tailwind v4 theme block",
    ],
    tools: ["Figma Variables", "Tokens Studio", "CSS Custom Props", "Tailwind v4"],
  },
  {
    id: "02",
    badge: "MODULE 02 // FIGMA KIT",
    title: "Master Figma Component Library",
    tagline: "Organized variant sets with Auto-Layout and real state coverage",
    keyMetric: "60+ Variants",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Layout,
    benchmarks: [
      { value: "60+ UI", label: "Core Components" },
      { value: "Auto-Layout", label: "Responsive Frames" },
      { value: "Annotated", label: "Dev-Mode Ready" },
    ],
    description:
      "Every repeated UI pattern in your product — from form inputs and date pickers to data tables, toasts, and slide-over drawers — organized into a clean, searchable Figma library.",
    deliverables: [
      "Form controls (inputs, selects, checkboxes, toggles, validation)",
      "Navigation, tabs, breadcrumbs, modals, drawers, and tooltips",
      "Cards, empty states, skeleton loaders, and alert banners",
      "Page layout templates for desktop, tablet, and mobile viewports",
    ],
    tools: ["Figma Master", "Auto-Layout", "Component Props", "Dev Mode Specs"],
  },
  {
    id: "03",
    badge: "MODULE 03 // CODE PACKAGE",
    title: "React, Tailwind & Storybook Implementation",
    tagline: "Optional coded primitives matching your Figma library 1:1",
    keyMetric: "TypeScript",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Code2,
    benchmarks: [
      { value: "Strict TS", label: "Typed Props" },
      { value: "ARIA", label: "Keyboard Tested" },
      { value: "Storybook", label: "Live Sandbox" },
    ],
    description:
      "If you want the system shipped in code as well as Figma, our frontend engineers build the matching React components with strict TypeScript props, ARIA keyboard behavior, and interactive Storybook stories.",
    deliverables: [
      "Modular React / Next.js UI primitives with CVA variant props",
      "Accessible dialogs, tabs, popovers, and focus management",
      "Interactive Storybook documentation with live prop controls",
      "Automated lint, typecheck, and visual check scripts in CI",
    ],
    tools: ["React 19", "Next.js 16", "Tailwind CSS", "Storybook", "Radix / ARIA"],
  },
  {
    id: "04",
    badge: "MODULE 04 // GOVERNANCE",
    title: "Living Style Guide & Team Handoff",
    tagline: "Clear usage notes, contribution rules, and live team onboarding",
    keyMetric: "Self-Serve",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: BookOpen,
    benchmarks: [
      { value: "Guides", label: "Do / Don't Specs" },
      { value: "Workshop", label: "Live Team Session" },
      { value: "100%", label: "Full Ownership" },
    ],
    description:
      "We make sure your team can actually run the system after we step back — documenting usage patterns, naming rules, and how to add new components without breaking existing screens.",
    deliverables: [
      "Component usage guidelines with clear do and don't examples",
      "Accessibility checklist for contrast, labels, and focus states",
      "Lightweight contribution workflow for adding new patterns",
      "Recorded live walkthrough for your designers and engineers",
    ],
    tools: ["Figma Docs", "Storybook", "Markdown Runbooks", "Team Workshop"],
  },
] as const;

// -------------------------------------------------------------
// No System vs. Systemized UI Comparison
// -------------------------------------------------------------
const systemComparison = {
  without: [
    "Similar buttons, forms, and modals behave differently across screens",
    "Engineers recreate the same layout patterns from scratch every sprint",
    "Figma files and live production code drift apart within weeks",
    "A simple brand color or font tweak requires hunting down dozens of files",
    "Accessibility and keyboard support depend on whoever built that page",
  ],
  withSystem: [
    "Shared components with documented hover, focus, loading, and error states",
    "New screens assembled in hours from tested, reusable building blocks",
    "Semantic tokens keep Figma Dev Mode and frontend CSS locked in sync",
    "Updating a core color or radius propagates cleanly across every page",
    "WCAG AA contrast and keyboard navigation built into every primitive",
  ],
} as const;

// -------------------------------------------------------------
// 3-Step Rollout Workflow
// -------------------------------------------------------------
const systemSteps = [
  {
    step: "01",
    timeframe: "Week 1",
    title: "UI Debt Audit & Component Inventory",
    desc: "We screenshot and catalog your live product screens to spot duplicate buttons, inconsistent spacing, and broken states — then agree on the exact core components to standardize first.",
    deliverables: ["UI Inconsistency Audit", "Prioritized Component List", "Token Naming Spec"],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "02",
    timeframe: "Weeks 2 – 4",
    title: "Token & Component Library Build",
    desc: "We build the Figma Variables, Auto-Layout component sets, and (when in scope) the matching React/Tailwind primitives in weekly reviewable drops tested against real product screens.",
    deliverables: ["Figma Variables & Components", "Real-Screen Stress Tests", "Optional React / Storybook Build"],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "03",
    timeframe: "Week 5",
    title: "Documentation, QA & Team Onboarding",
    desc: "We finalize usage notes, verify WCAG AA contrast and keyboard behavior, hand over every file to your workspace, and run a practical walkthrough with your design and dev teams.",
    deliverables: ["Living Usage Guidelines", "Accessibility Sign-Off", "Recorded Team Handoff"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
] as const;

// -------------------------------------------------------------
// Honest Design Systems FAQs
// -------------------------------------------------------------
const systemFaqs = [
  {
    q: "Can we scope Figma only, or both Figma and coded React components?",
    a: "Either works. Some teams already have strong frontend capacity and only need a clean, tokenized Figma library; others ask us to ship both Figma and the matching React/Tailwind + Storybook package so design and code stay aligned from day one.",
  },
  {
    q: "How long does it take to build a practical design system?",
    a: "A focused Figma token + core component kit (40–60 components) typically takes 3 to 4 weeks. Adding a coded React/Storybook library and migrating key product screens generally runs 5 to 8 weeks.",
  },
  {
    q: "Can you build a design system on top of our existing app without a full rewrite?",
    a: "Yes — in fact, gradual adoption is usually the smartest path. We align new tokens with your current Tailwind or CSS setup so your team can swap in standardized components screen by screen without halting feature work.",
  },
  {
    q: "What if our frontend uses Vue, Angular, or native mobile instead of React?",
    a: "Figma Variables and our exported JSON/CSS token layer are framework-agnostic. Our core coded libraries are built in React and Next.js, and we coordinate closely with non-React teams on naming conventions and CSS token handoff.",
  },
  {
    q: "How do we keep the design system from going stale after handoff?",
    a: "We keep the system intentionally lean — covering the 80% of patterns your team actually repeats — and include a simple governance checklist plus a team walkthrough so your own designers and engineers can extend it safely.",
  },
] as const;

// -------------------------------------------------------------
// Main Component
// -------------------------------------------------------------
export default function DesignSystemsClient() {
  const { openModal } = useProjectModal();
  const [activePlaybook, setActivePlaybook] = useState<SystemLayerKey>("TOKENS");
  const [activeModule, setActiveModule] = useState<number>(0);
  const [mobileOpenModule, setMobileOpenModule] = useState<number | null>(0);

  function handleModuleSelect(idx: number) {
    setActiveModule(idx);
    setMobileOpenModule((prev) => (prev === idx ? null : idx));
  }

  const selectedPlaybook = SYSTEM_PLAYBOOKS[activePlaybook];
  const selectedModule = systemModules[activeModule];
  const SelectedModuleIcon = selectedModule.icon;

  // Homepage-style 3D tilt for Right Telemetry Card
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

  function handleModuleKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % systemModules.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + systemModules.length) % systemModules.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = systemModules.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveModule(nextIdx);
      const nextEl = document.getElementById(`ds-mod-tab-${systemModules[nextIdx].id}`);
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
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="ds-hero-title"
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
              <ServiceBackLink href="/services/ui-ux-design" label="Back to Product & UI/UX" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                  <Component aria-hidden="true" className="w-3.5 h-3.5" />
                  PRODUCT DESIGN // TRACK 02
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  FIGMA TOKENS &amp; REACT UI
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="ds-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  DESIGN <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    SYSTEMS
                  </span>
                  <span className="stroke-text opacity-95">BUILT TO SCALE.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  When five pages ship five slightly different buttons, inputs,
                  and modals, every new feature slows down. We build tokenized
                  Figma component libraries — and optional React/Tailwind
                  packages — so design and engineering stay in sync.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Figma Variables
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Code2
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    React &amp; Storybook
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    WCAG 2.1 AA
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Semantic Color & Spacing Tokens",
                "Auto-Layout Variant Kits",
                "Light & Dark Mode Parity",
                "React / Tailwind Primitives",
                "Storybook Documentation",
                "Team Handoff Workshop",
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
              <ServiceAuditCta onClick={() => openModal()}>
                Plan Your Design System
              </ServiceAuditCta>

              <a
                href="#system-playbook"
                onClick={(e) => scrollToSection(e, "system-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Inspect System Layers</span>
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
                              className="w-5 h-5 text-[color:var(--ds-ic-light)] dark:text-[color:var(--ds-ic-dark)]"
                              style={
                                {
                                  "--ds-ic-light": metric.lightAccent,
                                  "--ds-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--ds-val-light)] dark:text-[color:var(--ds-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--ds-val-light": metric.lightAccent,
                              "--ds-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedSystemCounter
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
                          {metric.desc}
                        </p>
                      </div>

                      <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--ds-st-light)] dark:text-[color:var(--ds-st-dark)]"
                          style={
                            {
                              "--ds-st-light": metric.lightAccent,
                              "--ds-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--ds-dot-light)] dark:bg-[var(--ds-dot-dark)]"
                            style={
                              {
                                "--ds-dot-light": metric.lightAccent,
                                "--ds-dot-dark": metric.accent,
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
            2. INTERACTIVE SYSTEM ARCHITECTURE PLAYBOOK (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="system-playbook"
          aria-labelledby="ds-playbook-heading"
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
                <span>ATOMIC ARCHITECTURE // FIGMA TO CODE</span>
              </div>
              <h2
                id="ds-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                SYSTEM{" "}
                <span className="italic text-[#6324FC]">FOUNDATION</span>{" "}
                <span className="stroke-text opacity-95">LAYERS.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or select a layer below to see how tokens, Auto-Layout
                components, React primitives, and usage docs work together.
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
                  aria-label="Explore design system layers"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(SYSTEM_PLAYBOOKS) as SystemLayerKey[]).map((key) => {
                    const pb = SYSTEM_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`ds-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="ds-pb-panel"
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
              id="ds-pb-panel"
              role="tabpanel"
              aria-labelledby={`ds-pb-tab-${activePlaybook}`}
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
                    ATOMIC ASSEMBLY FLOW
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
                    className="rounded-[1.75rem] lg:rounded-[2rem] bg-white dark:bg-[#0D0D14] border border-black/10 dark:border-white/10 p-5 sm:p-7 lg:p-9 shadow-xl dark:shadow-2xl overflow-hidden transition-colors duration-500 group-hover/card:border-[#6324FC]/35 dark:group-hover/card:border-white/20"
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
                          <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPlaybook.heroStatA.value}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPlaybook.heroStatA.label}
                          </div>
                        </div>
                        <div>
                          <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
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

                      <div className="mt-4 lg:mt-7 pt-4 lg:pt-5 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs text-neutral-600 dark:text-white/60">
                          {selectedPlaybook.footerNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal()}
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Audit Our UI Debt</span>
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
            3. UNIFIED SPLIT CONSOLE — FULL SYSTEM DELIVERABLES
            ========================================================= */}
        <section
          aria-labelledby="ds-modules-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    DELIVERABLES // 04 CORE MODULES
                  </span>
                </div>
                <h2
                  id="ds-modules-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  ONE SOURCE.{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    EVERY
                  </span>{" "}
                  <span className="stroke-text opacity-95">SCREEN.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Not a cluttered Figma dump with 200 unorganized frames — a
                structured, documented component foundation your whole product
                team can ship from.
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
                  <span>01–04 {"//"} SYSTEM MODULES</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Design system deliverable modules"
                  aria-orientation="vertical"
                  className="flex-1 flex flex-col gap-2.5"
                >
                  {systemModules.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeModule === idx;
                    const isMobileOpen = mobileOpenModule === idx;

                    return (
                      <div key={item.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`ds-mod-tab-${item.id}`}
                          aria-selected={isActive}
                          aria-expanded={isMobileOpen}
                          aria-controls={`ds-mod-panel-${item.id}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => handleModuleSelect(idx)}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActiveModule(idx);
                          }}
                          onKeyDown={(e) => handleModuleKeyDown(e, idx)}
                          className={`normal-case group/row relative flex-1 w-full text-left rounded-2xl border px-4 sm:px-5 py-3.5 transition-all duration-300 overflow-hidden flex items-center gap-3.5 cursor-pointer touch-manipulation motion-safe:lg:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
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
                            className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full transition-all duration-300 bg-[var(--dm-bar-light)] dark:bg-[var(--dm-bar-dark)] ${
                              isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                            }`}
                            style={
                              {
                                "--dm-bar-light": item.lightAccent,
                                "--dm-bar-dark": item.accent,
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
                              className="w-5 h-5 text-[color:var(--dm-ic-light)] dark:text-[color:var(--dm-ic-dark)]"
                              style={
                                {
                                  "--dm-ic-light": item.lightAccent,
                                  "--dm-ic-dark": item.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span
                                className="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[color:var(--dm-bg-light)] dark:text-[color:var(--dm-bg-dark)]"
                                style={
                                  {
                                    "--dm-bg-light": item.lightAccent,
                                    "--dm-bg-dark": item.accent,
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

                        {/* Mobile & Tablet (< lg): Inline Expanded Module Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-mod-${item.id}`}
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
                                            ? "text-[color:var(--m-ds-light)] dark:text-[color:var(--m-ds-dark)]"
                                            : "text-neutral-900 dark:text-white"
                                        }`}
                                        style={
                                          bmIdx === 0
                                            ? ({
                                                "--m-ds-light": item.lightAccent,
                                                "--m-ds-dark": item.accent,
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
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-ck-light)] dark:text-[color:var(--m-ck-dark)]"
                                        style={
                                          {
                                            "--m-ck-light": item.lightAccent,
                                            "--m-ck-dark": item.accent,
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
                                  <span>Scope Your System</span>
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

              {/* Right 7 Columns (Desktop Only) */}
              <div className="hidden lg:flex lg:col-span-7">
                <CardSpotlight
                  color={selectedModule.accent}
                  elevation="none"
                  showBrackets={false}
                  id={`ds-mod-panel-${selectedModule.id}`}
                  role="tabpanel"
                  aria-labelledby={`ds-mod-tab-${selectedModule.id}`}
                  className="w-full p-6 sm:p-8 bg-white dark:bg-[#0B0B11] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedModule.id}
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
                              backgroundColor: `${selectedModule.accent}16`,
                              border: `1px solid ${selectedModule.accent}38`,
                            }}
                          >
                            <SelectedModuleIcon
                              aria-hidden="true"
                              className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--dmd-ic-light)] dark:text-[color:var(--dmd-ic-dark)]"
                              style={
                                {
                                  "--dmd-ic-light": selectedModule.lightAccent,
                                  "--dmd-ic-dark": selectedModule.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-flex items-center font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border uppercase mb-1.5 text-[color:var(--dmd-bg-light)] dark:text-[color:var(--dmd-bg-dark)]"
                              style={
                                {
                                  borderColor: `${selectedModule.accent}38`,
                                  backgroundColor: `${selectedModule.accent}12`,
                                  "--dmd-bg-light": selectedModule.lightAccent,
                                  "--dmd-bg-dark": selectedModule.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedModule.badge}
                            </span>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                              {selectedModule.title}
                            </h3>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                          {selectedModule.benchmarks.map((bm, bmIdx) => (
                            <div
                              key={bm.label}
                              className="px-3.5 py-3 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <div
                                className={`font-heading text-lg sm:text-2xl font-bold leading-none ${
                                  bmIdx === 0
                                    ? "text-[color:var(--dmd-bm-light)] dark:text-[color:var(--dmd-bm-dark)]"
                                    : "text-neutral-900 dark:text-white"
                                }`}
                                style={
                                  bmIdx === 0
                                    ? ({
                                        "--dmd-bm-light": selectedModule.lightAccent,
                                        "--dmd-bm-dark": selectedModule.accent,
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
                          {selectedModule.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedModule.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-[13px] text-neutral-800 dark:text-white/85 transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--dmd-ck-light)] dark:text-[color:var(--dmd-ck-dark)]"
                                style={
                                  {
                                    "--dmd-ck-light": selectedModule.lightAccent,
                                    "--dmd-ck-dark": selectedModule.accent,
                                  } as CSSProperties
                                }
                              />
                              <span className="leading-snug">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {selectedModule.tools.map((tool) => (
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
                          <span>Scope Your System</span>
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
            4. COMPARISON BATTLECARDS: NO SYSTEM VS. SYSTEMIZED UI
            ========================================================= */}
        <section
          aria-labelledby="ds-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>THE REAL COST OF UI DEBT</span>
              </div>
              <h2
                id="ds-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                AD-HOC UI{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">ONE SYSTEM.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Start with the components your team repeats every week — here is
                what changes once design and code share one source of truth.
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
                        Without a Design System
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      UI DEBT
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {systemComparison.without.map((point) => (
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
                  Every new sprint compounds rework between design reviews and
                  pull requests.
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
                        With an Injaazh Design System
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      SHARED TRUTH
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {systemComparison.withSystem.map((point) => (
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
                    Faster feature delivery with consistent, accessible UI
                    across every screen.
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
            5. 3-STEP SYSTEM ROLLOUT + SIBLING TRACKS
            ========================================================= */}
        <section
          aria-labelledby="ds-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>SYSTEM ROLLOUT // 5-WEEK SPRINT</span>
              </div>
              <h2
                id="ds-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM AUDIT{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">ADOPTION.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {systemSteps.map((s, idx) => (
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
                        className="inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border mb-5 text-[color:var(--ss-light)] dark:text-[color:var(--ss-dark)]"
                        style={
                          {
                            borderColor: `${s.accent}38`,
                            backgroundColor: `${s.accent}12`,
                            "--ss-light": s.lightAccent,
                            "--ss-dark": s.accent,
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
                            className="w-3.5 h-3.5 shrink-0 text-[color:var(--sd-light)] dark:text-[color:var(--sd-dark)]"
                            style={
                              {
                                "--sd-light": s.lightAccent,
                                "--sd-dark": s.accent,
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

            {/* Sibling Design Tracks */}
            <div className="rounded-3xl bg-white/90 dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45 mb-1">
                  OTHER PRODUCT DESIGN TRACKS
                </div>
                <div className="font-heading text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  Need a fresh brand identity or purposeful UI motion choreography too?
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/services/ui-ux-design/brand-identity"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <Palette aria-hidden="true" className="w-4 h-4" />
                  <span>Brand Identity</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services/ui-ux-design/motion-graphics"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <Sparkles aria-hidden="true" className="w-4 h-4" />
                  <span>Motion Graphics</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. DESIGN SYSTEM FAQ
            ========================================================= */}
        <section
          aria-label="Design systems frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="ds-faq"
              eyebrow="COMMON QUESTIONS // BEFORE KICKOFF"
              title="DESIGN SYSTEM"
              accent="FAQ."
              description="Practical answers on Figma-only vs. coded libraries, gradual adoption in existing codebases, and team maintenance."
              items={systemFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="ds-cta-heading"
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
              <span>UI DEBT &amp; COMPONENT SYSTEM AUDIT</span>
            </div>

            <h2
              id="ds-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              PLAN YOUR{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                DESIGN
              </span>
              <br />
              <span className="stroke-text opacity-95">SYSTEM.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your current app URL or Figma file. Within 24 hours, a
              senior design-systems lead will highlight your highest-leverage
              components to standardize first.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Initiate System Audit
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Product Work</span>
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
                Figma + Optional React Code
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                WCAG 2.1 AA Defaults
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Live Team Handoff Workshop
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
