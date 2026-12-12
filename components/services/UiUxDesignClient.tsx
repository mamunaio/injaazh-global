"use client";

import {
  useEffect,
  useMemo,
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
  Component,
  Eye,
  Gauge,
  Layers,
  Layout,
  Palette,
  PenTool,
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
function AnimatedDesignCounter({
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
interface DesignStat {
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

const stats: readonly DesignStat[] = [
  {
    id: "01",
    tag: "SYSTEMS",
    from: 0,
    to: 60,
    suffix: "+",
    label: "Reusable Components",
    desc: "Documented Figma variants mapped directly to clean Tailwind and React props.",
    status: "Tokenized Libraries",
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
    label: "WCAG AA Contrast",
    desc: "Color tokens, focus states, and tap targets verified across light and dark modes.",
    status: "Audit Verified",
    icon: Eye,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "03",
    tag: "MOTION",
    from: 0,
    to: 60,
    suffix: "fps",
    label: "GPU-Smooth Motion",
    desc: "Transform and opacity transitions built to feel crisp without hurting Core Web Vitals.",
    status: "Reduced-Motion Safe",
    icon: Zap,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "04",
    tag: "HANDOFF",
    from: 0,
    to: 2.4,
    decimals: 1,
    suffix: "x",
    label: "Faster UI Shipping",
    desc: "Engineers build new screens in hours instead of guessing spacing and states.",
    status: "Dev-Ready Specs",
    icon: TrendingUp,
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// 3 Core Design Tracks (Unified Split Console)
// -------------------------------------------------------------
const designTracks = [
  {
    id: "01",
    title: "Brand Identity & Visual Language",
    slug: "/services/ui-ux-design/brand-identity",
    tagline: "Typography, Color Systems & Distinct Visual Positioning",
    badge: "TRACK 01 // IDENTITY",
    keyMetric: "Full Kit",
    benchmarks: [
      { value: "Logos", label: "Wordmark & Marks" },
      { value: "Tokens", label: "Light & Dark Palette" },
      { value: "2–4 Wks", label: "Brand Sprint" },
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Palette,
    description:
      "A visual identity only works if it holds up inside real product interfaces, pitch decks, and social feeds — not just on a static brand PDF. We build sharp logos, type pairings, and web-ready color systems that give your company an unmistakable look.",
    highlights: [
      "Primary logos, responsive marks, and favicon suites",
      "Typography scale tuned for marketing headlines and dense UI",
      "Accessible light and dark color palettes with usage rules",
      "Practical brand guidelines your marketing and dev teams actually use",
    ],
    techPills: ["Figma", "Brand Tokens", "Type Scales", "Art Direction", "Pitch Assets"],
  },
  {
    id: "02",
    title: "Design Systems & Figma Libraries",
    slug: "/services/ui-ux-design/design-systems",
    tagline: "Component Kits, Auto-Layout & Clean Engineering Handoff",
    badge: "TRACK 02 // SYSTEMS",
    keyMetric: "60+ UI",
    benchmarks: [
      { value: "60+ UI", label: "Component Variants" },
      { value: "WCAG AA", label: "Contrast Verified" },
      { value: "3–5 Wks", label: "System Rollout" },
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Component,
    description:
      "When every new page invents its own buttons, spacing, and modal styles, products start feeling stitched together. We build clean Figma variable systems and interactive component libraries that match how React and Tailwind actually work in production.",
    highlights: [
      "Figma Variables for spacing, radii, typography, and theme modes",
      "All interactive states covered (hover, focus, loading, empty, error)",
      "Responsive Auto-Layout templates for desktop, tablet, and mobile",
      "Direct Storybook / React handoff specs with zero guesswork",
    ],
    techPills: ["Figma Variables", "Auto-Layout", "Design Tokens", "Storybook", "WCAG 2.1 AA"],
  },
  {
    id: "03",
    title: "Motion Design & Micro-Interactions",
    slug: "/services/ui-ux-design/motion-graphics",
    tagline: "Purposeful Transitions, Product Demos & 60fps UI Feedback",
    badge: "TRACK 03 // MOTION",
    keyMetric: "60fps",
    benchmarks: [
      { value: "60fps", label: "GPU Accelerated" },
      { value: "<30KB", label: "Lottie / Rive Assets" },
      { value: "A11y", label: "Reduced Motion" },
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Sparkles,
    description:
      "Good motion guides attention and confirms user actions without ever slowing someone down. We design tactile micro-interactions, lightweight Rive/Lottie animations, and Framer Motion choreography that make your product feel responsive and refined.",
    highlights: [
      "Interactive hover, tab, drawer, and page transition specs",
      "Lightweight Rive and Lottie product illustrations (<30KB)",
      "Scroll-linked storytelling that respects prefers-reduced-motion",
      "Production-ready Framer Motion or CSS timing curves for devs",
    ],
    techPills: ["Framer Motion", "Rive", "Lottie", "CSS Keyframes", "Motion Specs"],
  },
] as const;

// -------------------------------------------------------------
// Interactive Design Studio (Homepage DigitalExperience Style)
// -------------------------------------------------------------
type StudioMode = "SYSTEMS" | "CONVERSION" | "MOTION" | "ADHOC";

interface StudioSpec {
  id: StudioMode;
  shortLabel: string;
  eyebrow: string;
  title: string;
  tagline: string;
  icon: typeof Component;
  accent: string;
  lightAccent: string;
  consistencyBase: number;
  handoffBase: number;
  conversionBase: number;
  a11yBase: number;
  flow: readonly { step: string; label: string; value: string }[];
  footerNote: string;
}

const TEAM_SCALES = [
  { id: "mvp", label: "1–3", caption: "MVP Squad", factor: 0.96 },
  { id: "growth", label: "5–15", caption: "Growth Product", factor: 1.0 },
  { id: "multi", label: "20+", caption: "Multi-Product", factor: 1.04 },
] as const;

const STUDIO_MODES: Record<StudioMode, StudioSpec> = {
  SYSTEMS: {
    id: "SYSTEMS",
    shortLabel: "Design Systems",
    eyebrow: "MODE 01 // SCALABLE UI ARCHITECTURE",
    title: "Tokenized Figma & React Design Systems",
    tagline:
      "Shared variables, strict component variants, and synced React primitives eliminate visual drift across teams and cut new-feature UI build time in half.",
    icon: Component,
    accent: "#00E5FF",
    lightAccent: "#087889",
    consistencyBase: 98,
    handoffBase: 95,
    conversionBase: 91,
    a11yBase: 100,
    flow: [
      { step: "01", label: "Audit", value: "UI Inventory" },
      { step: "02", label: "Tokens", value: "Figma Variables" },
      { step: "03", label: "Library", value: "Component Kit" },
      { step: "04", label: "Code", value: "React + Tailwind" },
    ],
    footerNote: "Zero spacing guesswork between Figma files and production code",
  },
  CONVERSION: {
    id: "CONVERSION",
    shortLabel: "Conversion UX",
    eyebrow: "MODE 02 // FUNNEL & CHECKOUT CLARITY",
    title: "Research-Backed Onboarding & Checkout UX",
    tagline:
      "We map where users hesitate on landing pages, sign-up forms, and checkouts, then prototype cleaner hierarchy and fewer required steps before engineering ships.",
    icon: Layout,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    consistencyBase: 94,
    handoffBase: 92,
    conversionBase: 97,
    a11yBase: 98,
    flow: [
      { step: "01", label: "Data", value: "Funnel Drop-Offs" },
      { step: "02", label: "Flows", value: "Task Wireframes" },
      { step: "03", label: "Test", value: "Clickable Figma" },
      { step: "04", label: "Ship", value: "Measured A/B Lift" },
    ],
    footerNote: "Tested with clickable prototypes before a single engineer writes UI code",
  },
  MOTION: {
    id: "MOTION",
    shortLabel: "Motion & Polish",
    eyebrow: "MODE 03 // TACTILE INTERFACE FEEDBACK",
    title: "60fps Micro-Interactions & Visual Craft",
    tagline:
      "Restrained spring physics, clear hover feedback, and GPU-composited transitions make web products feel solid without adding script bloat or layout shift.",
    icon: Sparkles,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    consistencyBase: 95,
    handoffBase: 90,
    conversionBase: 93,
    a11yBase: 96,
    flow: [
      { step: "01", label: "Choreo", value: "Motion Spec" },
      { step: "02", label: "Timing", value: "Spring Curves" },
      { step: "03", label: "Assets", value: "Rive / Lottie" },
      { step: "04", label: "Guard", value: "Reduced Motion" },
    ],
    footerNote: "Zero CLS penalties — transform and opacity animations only",
  },
  ADHOC: {
    id: "ADHOC",
    shortLabel: "Ad-Hoc Templates",
    eyebrow: "BASELINE // UNSYSTEMIZED UI",
    title: "Disconnected Screens & Generic Themes",
    tagline:
      "Copy-pasting mismatched components and skipping mobile or error states leads to slow developer handoffs, visual inconsistency, and avoidable checkout drop-offs.",
    icon: ShieldAlert,
    accent: "#FF2D55",
    lightAccent: "#BE123C",
    consistencyBase: 41,
    handoffBase: 36,
    conversionBase: 48,
    a11yBase: 54,
    flow: [
      { step: "01", label: "Guess", value: "Static Mockups" },
      { step: "02", label: "Drift", value: "7 Button Styles" },
      { step: "03", label: "Rework", value: "Missing States" },
      { step: "04", label: "Lag", value: "Slow UI Releases" },
    ],
    footerNote: "Every new screen gets harder to maintain and slower to ship",
  },
};

// -------------------------------------------------------------
// 4-Stage Design Process Tabs
// -------------------------------------------------------------
const designStages = [
  {
    id: "01",
    title: "UX Audit & User Flows",
    subtitle: "Finding Friction Before Sketching",
    description:
      "We start by reviewing analytics, session recordings, and live screens with your team. Before opening Figma, we agree on the exact user journeys, edge cases, and conversion goals that matter most.",
    deliverables: [
      "Live UX & Accessibility Findings",
      "Information Architecture Map",
      "Core User Flow Diagrams",
      "Prioritized Screen List",
    ],
    icon: Eye,
    color: "#6324FC",
    lightColor: "#5220C6",
  },
  {
    id: "02",
    title: "Wireframes & Interactive Prototypes",
    subtitle: "Validating Structure Early",
    description:
      "We map out key screens in clean wireframes and clickable Figma prototypes so stakeholders and test users can walk through navigation, forms, and mobile layouts before visual polish locks in.",
    deliverables: [
      "Desktop & Mobile Wireframes",
      "Clickable Figma Prototype",
      "Copy & Content Hierarchy",
      "Stakeholder Review Notes",
    ],
    icon: Layout,
    color: "#00E5FF",
    lightColor: "#087889",
  },
  {
    id: "03",
    title: "Visual Direction & Component System",
    subtitle: "Tokens, Variants & Dark/Light Parity",
    description:
      "Once the flow feels obvious, we craft the visual language — typography, color tokens, spacing scales, and reusable Figma components covering hover, focus, loading, empty, and error states.",
    deliverables: [
      "High-Fidelity Production Screens",
      "Figma Variable & Token Library",
      "Light & Dark Mode Contrast Checks",
      "Motion & Interaction Guidelines",
    ],
    icon: Palette,
    color: "#00FFA3",
    lightColor: "#087C59",
  },
  {
    id: "04",
    title: "Developer Handoff & QA",
    subtitle: "Zero Translation Loss Into Code",
    description:
      "Our designers work alongside engineers, not over a wall. We annotate responsive rules, export clean SVG/Rive assets, and review staging builds side-by-side so the shipped site matches the design.",
    deliverables: [
      "Annotated Figma Dev-Mode Specs",
      "Token JSON / Tailwind Config Map",
      "Staging Visual QA Pass",
      "Full Figma File Ownership",
    ],
    icon: Code2,
    color: "#F59E0B",
    lightColor: "#985600",
  },
] as const;

// -------------------------------------------------------------
// Battlecard Comparison
// -------------------------------------------------------------
const battlecardComparison = {
  adhoc: [
    "Static mockups missing hover, loading, empty, and mobile states",
    "Developers forced to guess padding, breakpoints, and font weights",
    "Low-contrast text and broken keyboard navigation hurting accessibility",
    "Inconsistent components across marketing pages and product screens",
    "Heavy unoptimized animations that drag down mobile PageSpeed",
  ],
  injaazh: [
    "Complete Figma variable systems mapped directly to React & Tailwind",
    "Every screen designed across desktop, tablet, and mobile breakpoints",
    "WCAG 2.1 AA contrast and focus-ring checks verified before handoff",
    "Clickable prototypes tested with real workflows before coding starts",
    "Designers stay through staging QA so shipped pixels match the spec",
  ],
} as const;

// -------------------------------------------------------------
// Design Tooling Stack
// -------------------------------------------------------------
const designTools = [
  {
    name: "Figma & Dev Mode",
    category: "Core Design Tool",
    desc: "Auto-layout screens, variable modes, and inspectable developer specs.",
    color: "#6324FC",
    lightColor: "#5220C6",
  },
  {
    name: "Design Tokens",
    category: "Theme Architecture",
    desc: "Structured color, spacing, and typography tokens synced to CSS.",
    color: "#00E5FF",
    lightColor: "#087889",
  },
  {
    name: "Framer Motion",
    category: "UI Choreography",
    desc: "GPU-accelerated springs, layout transitions, and reduced-motion guards.",
    color: "#00FFA3",
    lightColor: "#087C59",
  },
  {
    name: "Rive & Lottie",
    category: "Interactive Motion",
    desc: "Lightweight vector product animations under 30KB with crisp scaling.",
    color: "#F59E0B",
    lightColor: "#985600",
  },
  {
    name: "Storybook",
    category: "UI Documentation",
    desc: "Isolated component sandboxes for visual regression and team reuse.",
    color: "#EC4899",
    lightColor: "#BE185D",
  },
  {
    name: "Tailwind CSS v4",
    category: "Design-to-Code",
    desc: "Zero-runtime utility tokens matching our Figma grid and color scales.",
    color: "#38BDF8",
    lightColor: "#0369A1",
  },
  {
    name: "Maze & Clarity",
    category: "UX Validation",
    desc: "Prototype usability checks, heatmaps, and real-session drop-off insights.",
    color: "#8B5CF6",
    lightColor: "#6D28D9",
  },
  {
    name: "WCAG / Axe",
    category: "Accessibility QA",
    desc: "Contrast ratios, semantic landmarks, and keyboard focus verification.",
    color: "#3ECF8E",
    lightColor: "#087C59",
  },
] as const;

// -------------------------------------------------------------
// Honest UI/UX FAQs
// -------------------------------------------------------------
const designFaqs = [
  {
    q: "Can we hire Injaazh for UI/UX design only, if our own engineers will build it?",
    a: "Yes. Many product teams bring us in solely for UX redesigns, brand identity, or Figma design systems. We structure our Figma variables, naming conventions, and component specs around your frontend stack so your engineers can implement them smoothly.",
  },
  {
    q: "Do we get full ownership of the Figma source files and design system?",
    a: "Yes — 100%. All Figma files, component libraries, icon sets, motion exports, and brand assets are transferred directly into your team's workspace with no ongoing licensing fees.",
  },
  {
    q: "How do you make sure the final live website actually matches the designs?",
    a: "Our designers do not disappear after exporting Figma links. Whether our own engineers build the frontend or your internal team does, we include a dedicated staging visual QA pass to check spacing, typography, responsive breakpoints, and interactive states before launch.",
  },
  {
    q: "How long does a typical UI/UX redesign or design system take?",
    a: "A focused marketing site redesign or brand refresh usually takes 2 to 4 weeks. A comprehensive SaaS product redesign with a tokenized Figma component library and clickable prototypes typically runs 4 to 7 weeks.",
  },
  {
    q: "Can you audit and improve our existing UI without starting from scratch?",
    a: "Definitely. If your product already works well but suffers from high checkout drop-off, cluttered navigation, or inconsistent screens, we can start with a 1-week UX audit and tackle high-impact flows first.",
  },
] as const;

// -------------------------------------------------------------
// Main Component
// -------------------------------------------------------------
export default function UiUxDesignClient() {
  const { openModal } = useProjectModal();
  const [activeTrack, setActiveTrack] = useState<number>(0);
  const [activeStudio, setActiveStudio] = useState<StudioMode>("SYSTEMS");
  const [teamScaleIdx, setTeamScaleIdx] = useState<number>(1);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [mobileOpenTrack, setMobileOpenTrack] = useState<number | null>(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  function handleTrackSelect(idx: number) {
    setActiveTrack(idx);
    setMobileOpenTrack((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setActiveStageIdx(idx);
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  const selectedTrack = designTracks[activeTrack];
  const SelectedTrackIcon = selectedTrack.icon;
  const selectedStudio = STUDIO_MODES[activeStudio];
  const isAdhoc = activeStudio === "ADHOC";
  const activeStage = designStages[activeStageIdx];
  const ActiveStageIcon = activeStage.icon;

  // Dynamic studio telemetry based on mode + team scale
  const studioMetrics = useMemo(() => {
    const scale = TEAM_SCALES[teamScaleIdx];
    const clamp = (val: number) => Math.max(18, Math.min(100, Math.round(val)));

    if (isAdhoc) {
      const penalty = teamScaleIdx === 2 ? 0.72 : teamScaleIdx === 1 ? 0.86 : 1;
      return {
        consistency: clamp(selectedStudio.consistencyBase * penalty),
        handoff: clamp(selectedStudio.handoffBase * penalty),
        conversion: clamp(selectedStudio.conversionBase * penalty),
        a11y: clamp(selectedStudio.a11yBase * penalty),
        velocityLabel: teamScaleIdx === 2 ? "0.6x" : "0.9x",
      };
    }

    return {
      consistency: clamp(selectedStudio.consistencyBase * scale.factor),
      handoff: clamp(selectedStudio.handoffBase * scale.factor),
      conversion: clamp(selectedStudio.conversionBase),
      a11y: clamp(selectedStudio.a11yBase),
      velocityLabel: teamScaleIdx === 2 ? "2.8x" : teamScaleIdx === 1 ? "2.4x" : "1.9x",
    };
  }, [selectedStudio, teamScaleIdx, isAdhoc]);

  // Homepage-style 3D tilt for the Studio Telemetry Card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const tiltXSpring = useSpring(tiltX, { stiffness: 260, damping: 26 });
  const tiltYSpring = useSpring(tiltY, { stiffness: 260, damping: 26 });
  const cardRotateX = useTransform(tiltYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const cardRotateY = useTransform(tiltXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  function handleTelemetryMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    tiltX.set((event.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleTelemetryMouseLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  function handleTrackKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % designTracks.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + designTracks.length) % designTracks.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = designTracks.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveTrack(nextIdx);
      const nextBtn = document.getElementById(`uiux-track-tab-${designTracks[nextIdx].id}`);
      nextBtn?.focus();
    }
  }

  function scrollToTracks(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const section = document.getElementById("design-tracks");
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
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="uiux-hero-title"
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
              <ServiceBackLink href="/services" label="Back to Services" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                  <PenTool aria-hidden="true" className="w-3.5 h-3.5" />
                  PRODUCT DESIGN // PILLAR 02
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  FIGMA SYSTEMS &amp; UX
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="uiux-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  PRODUCT <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    UI/UX
                  </span>
                  <span className="stroke-text opacity-95">SYSTEMS.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Good product design makes complex workflows feel obvious. We
                  build brand identities, tokenized Figma component libraries,
                  and cleaner checkout or SaaS interfaces that engineers can
                  ship without guesswork.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Component
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Figma Variables
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    WCAG 2.1 AA
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Dev-Ready Specs
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Brand Identity & Guidelines",
                "Figma Component Libraries",
                "Interactive Prototypes",
                "Checkout & Funnel UX",
                "60fps Micro-Interactions",
                "Staging Visual QA",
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
                Book a UX &amp; Design Review
              </ServiceAuditCta>

              <a
                href="#design-tracks"
                onClick={scrollToTracks}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore 3 Design Tracks</span>
                <ArrowDown aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card Telemetry Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.id}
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
                      color={stat.accent}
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
                              backgroundColor: `${stat.accent}15`,
                              border: `1px solid ${stat.accent}35`,
                            }}
                          >
                            <Icon
                              aria-hidden="true"
                              className="w-5 h-5 text-[color:var(--ux-ic-light)] dark:text-[color:var(--ux-ic-dark)]"
                              style={
                                {
                                  "--ux-ic-light": stat.lightAccent,
                                  "--ux-ic-dark": stat.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {stat.id} {"//"} {stat.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--ux-val-light)] dark:text-[color:var(--ux-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--ux-val-light": stat.lightAccent,
                              "--ux-val-dark": stat.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedDesignCounter
                            from={stat.from}
                            to={stat.to}
                            decimals={stat.decimals}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                          />
                        </div>

                        <div className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 dark:text-white mb-1.5">
                          {stat.label}
                        </div>
                        <p className="font-sans text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 leading-relaxed">
                          {stat.desc}
                        </p>
                      </div>

                      <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--ux-st-light)] dark:text-[color:var(--ux-st-dark)]"
                          style={
                            {
                              "--ux-st-light": stat.lightAccent,
                              "--ux-st-dark": stat.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--ux-dot-light)] dark:bg-[var(--ux-dot-dark)]"
                            style={
                              {
                                "--ux-dot-light": stat.lightAccent,
                                "--ux-dot-dark": stat.accent,
                              } as CSSProperties
                            }
                          />
                          {stat.status}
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
            2. UNIFIED SPLIT CONSOLE — OUR 3 CORE DESIGN TRACKS
            ========================================================= */}
        <section
          id="design-tracks"
          aria-labelledby="design-tracks-heading"
          className="relative w-full py-16 md:py-24 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    SPECIALIZED DESIGN PRACTICES
                  </span>
                </div>
                <h2
                  id="design-tracks-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR 3 CORE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    DESIGN
                  </span>
                  <br />
                  <span className="stroke-text opacity-95">TRACKS.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Hover or select a practice below to inspect deliverables,
                timelines, and tooling — or jump straight into its dedicated
                service specification.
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
                  <span>01–03 {"//"} DESIGN TRACKS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Core UI/UX design tracks"
                  aria-orientation="vertical"
                  className="flex-1 flex flex-col gap-2.5"
                >
                  {designTracks.map((sub, i) => {
                    const Icon = sub.icon;
                    const isActive = activeTrack === i;
                    const isMobileOpen = mobileOpenTrack === i;

                    return (
                      <div key={sub.id} className="flex-1 flex flex-col">
                        <div
                          className={`group/row relative flex-1 rounded-2xl border transition-all duration-300 overflow-hidden flex items-stretch motion-safe:lg:hover:-translate-y-0.5 ${
                            isActive
                              ? `bg-white dark:bg-[#12121B] shadow-md dark:shadow-xl ${
                                  isMobileOpen ? "rounded-b-none lg:rounded-b-2xl" : ""
                                }`
                              : "bg-white/55 dark:bg-white/[0.02] border-black/[0.07] dark:border-white/[0.06] hover:bg-white dark:hover:bg-white/[0.05] hover:border-black/15 dark:hover:border-white/15 hover:shadow-md"
                          }`}
                          style={
                            isActive
                              ? {
                                  borderColor: `${sub.accent}80`,
                                  boxShadow: `0 10px 28px -14px ${sub.accent}45`,
                                }
                              : undefined
                          }
                        >
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full transition-all duration-300 bg-[var(--ut-bar-light)] dark:bg-[var(--ut-bar-dark)] ${
                              isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                            }`}
                            style={
                              {
                                "--ut-bar-light": sub.lightAccent,
                                "--ut-bar-dark": sub.accent,
                              } as CSSProperties
                            }
                          />

                          <button
                            type="button"
                            role="tab"
                            id={`uiux-track-tab-${sub.id}`}
                            aria-selected={isActive}
                            aria-controls={`uiux-track-panel-${sub.id}`}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => handleTrackSelect(i)}
                            onPointerEnter={(e) => {
                              if (e.pointerType === "mouse") setActiveTrack(i);
                            }}
                            onKeyDown={(e) => handleTrackKeyDown(e, i)}
                            className="normal-case flex-1 text-left px-4 sm:px-5 py-4 pr-2.5 flex flex-col justify-center cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 motion-safe:group-hover/row:scale-105"
                                style={{
                                  backgroundColor: `${sub.accent}16`,
                                  border: `1px solid ${sub.accent}38`,
                                }}
                              >
                                <Icon
                                  aria-hidden="true"
                                  className="w-5 h-5 text-[color:var(--ut-ic-light)] dark:text-[color:var(--ut-ic-dark)]"
                                  style={
                                    {
                                      "--ut-ic-light": sub.lightAccent,
                                      "--ut-ic-dark": sub.accent,
                                    } as CSSProperties
                                  }
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span
                                    className="font-mono text-[11px] font-bold tracking-wider uppercase text-[color:var(--ut-bg-light)] dark:text-[color:var(--ut-bg-dark)]"
                                    style={
                                      {
                                        "--ut-bg-light": sub.lightAccent,
                                        "--ut-bg-dark": sub.accent,
                                      } as CSSProperties
                                    }
                                  >
                                    {sub.badge}
                                  </span>
                                  {isActive && (
                                    <span
                                      aria-hidden="true"
                                      className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse bg-[var(--ut-dot-light)] dark:bg-[var(--ut-dot-dark)]"
                                      style={
                                        {
                                          "--ut-dot-light": sub.lightAccent,
                                          "--ut-dot-dark": sub.accent,
                                        } as CSSProperties
                                      }
                                    />
                                  )}
                                </div>
                                <div className="font-heading normal-case text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                                  {sub.title}
                                </div>
                              </div>
                            </div>

                            <p className="font-sans text-xs text-neutral-600 dark:text-white/55 line-clamp-1 mb-2.5">
                              {sub.tagline}
                            </p>

                            <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-neutral-500 dark:text-white/45 pt-2 border-t border-black/[0.06] dark:border-white/[0.06]">
                              <span className="truncate">
                                {sub.techPills.slice(0, 3).join(" · ")}
                              </span>
                              <span
                                className="shrink-0 font-bold text-[color:var(--ut-mt-light)] dark:text-[color:var(--ut-mt-dark)]"
                                style={
                                  {
                                    "--ut-mt-light": sub.lightAccent,
                                    "--ut-mt-dark": sub.accent,
                                  } as CSSProperties
                                }
                              >
                                {sub.keyMetric}
                              </span>
                            </div>
                          </button>

                          {/* Desktop: Direct Spec Link | Mobile/Tablet: Accordion Chevron */}
                          <div className="hidden lg:flex items-center pr-3.5 sm:pr-4">
                            <Link
                              href={sub.slug}
                              aria-label={`Open full specification for ${sub.title}`}
                              title={`Open ${sub.title} deep spec`}
                              className="w-8 h-8 rounded-lg flex items-center justify-center border border-black/10 dark:border-white/10 bg-[#F5F5F0]/80 dark:bg-white/[0.04] text-neutral-700 dark:text-white/70 hover:bg-[#6324FC] hover:!text-white hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
                            >
                              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                            </Link>
                          </div>
                          <button
                            type="button"
                            aria-label={`Toggle ${sub.title} details`}
                            aria-expanded={isMobileOpen}
                            onClick={() => handleTrackSelect(i)}
                            className="flex lg:hidden items-center px-3.5 text-neutral-500 dark:text-white/55 touch-manipulation cursor-pointer"
                          >
                            <ChevronDown
                              aria-hidden="true"
                              className={`w-5 h-5 transition-transform duration-300 ${
                                isMobileOpen ? "rotate-180 text-[#6324FC] dark:text-[#A78BFA]" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {/* Mobile & Tablet (< lg): Inline Expanded Track Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-track-${sub.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-3 pt-3 bg-white dark:bg-[#11111A] border-x border-b border-black/10 dark:border-white/10 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-3 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {sub.benchmarks.map((bm, bmIdx) => (
                                    <div
                                      key={bm.label}
                                      className="px-2.5 py-2.5 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07]"
                                    >
                                      <div
                                        className={`font-heading text-base font-bold leading-none tabular-nums ${
                                          bmIdx === 0
                                            ? "text-[color:var(--m-bm-light)] dark:text-[color:var(--m-bm-dark)]"
                                            : "text-neutral-900 dark:text-white"
                                        }`}
                                        style={
                                          bmIdx === 0
                                            ? ({
                                                "--m-bm-light": sub.lightAccent,
                                                "--m-bm-dark": sub.accent,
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
                                  {sub.description}
                                </p>

                                <div className="space-y-2">
                                  {sub.highlights.map((h) => (
                                    <div
                                      key={h}
                                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-xs text-neutral-800 dark:text-white/85"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-ck-light)] dark:text-[color:var(--m-ck-dark)]"
                                        style={
                                          {
                                            "--m-ck-light": sub.lightAccent,
                                            "--m-ck-dark": sub.accent,
                                          } as CSSProperties
                                        }
                                      />
                                      <span className="leading-snug">{h}</span>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {sub.techPills.map((pill) => (
                                    <span
                                      key={pill}
                                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07]"
                                    >
                                      {pill}
                                    </span>
                                  ))}
                                </div>

                                <Link
                                  href={sub.slug}
                                  className="w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs tracking-wider uppercase font-bold shadow-md shadow-[#6324FC]/20 transition-all"
                                >
                                  <span>Explore Deep Spec</span>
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

              {/* Right 7 Columns (Desktop Only): Integrated CardSpotlight Stage */}
              <div className="hidden lg:flex lg:col-span-7">
                <CardSpotlight
                  color={selectedTrack.accent}
                  elevation="none"
                  showBrackets={false}
                  id={`uiux-track-panel-${selectedTrack.id}`}
                  role="tabpanel"
                  aria-labelledby={`uiux-track-tab-${selectedTrack.id}`}
                  className="w-full p-6 sm:p-8 bg-white dark:bg-[#0B0B11] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedTrack.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 flex flex-col justify-between h-full gap-5"
                    >
                      <div className="space-y-5">
                        <div className="flex items-start gap-4">
                          <div
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-xs"
                            style={{
                              backgroundColor: `${selectedTrack.accent}16`,
                              border: `1px solid ${selectedTrack.accent}38`,
                            }}
                          >
                            <SelectedTrackIcon
                              aria-hidden="true"
                              className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--ud-ic-light)] dark:text-[color:var(--ud-ic-dark)]"
                              style={
                                {
                                  "--ud-ic-light": selectedTrack.lightAccent,
                                  "--ud-ic-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-flex items-center font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border uppercase mb-1.5 text-[color:var(--ud-bg-light)] dark:text-[color:var(--ud-bg-dark)]"
                              style={
                                {
                                  borderColor: `${selectedTrack.accent}38`,
                                  backgroundColor: `${selectedTrack.accent}12`,
                                  "--ud-bg-light": selectedTrack.lightAccent,
                                  "--ud-bg-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedTrack.badge}
                            </span>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                              {selectedTrack.title}
                            </h3>
                            <p
                              className="font-mono text-[11px] sm:text-xs tracking-wider uppercase mt-1 font-semibold text-[color:var(--ud-tg-light)] dark:text-[color:var(--ud-tg-dark)]"
                              style={
                                {
                                  "--ud-tg-light": selectedTrack.lightAccent,
                                  "--ud-tg-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedTrack.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                          {selectedTrack.benchmarks.map((bm, bmIdx) => (
                            <div
                              key={bm.label}
                              className="px-3.5 py-3 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <div
                                className={`font-heading text-lg sm:text-2xl font-bold leading-none tabular-nums ${
                                  bmIdx === 0
                                    ? "text-[color:var(--ud-bm-light)] dark:text-[color:var(--ud-bm-dark)]"
                                    : "text-neutral-900 dark:text-white"
                                }`}
                                style={
                                  bmIdx === 0
                                    ? ({
                                        "--ud-bm-light": selectedTrack.lightAccent,
                                        "--ud-bm-dark": selectedTrack.accent,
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
                          {selectedTrack.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedTrack.highlights.map((h) => (
                            <div
                              key={h}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-[13px] text-neutral-800 dark:text-white/85 transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--ud-ck-light)] dark:text-[color:var(--ud-ck-dark)]"
                                style={
                                  {
                                    "--ud-ck-light": selectedTrack.lightAccent,
                                    "--ud-ck-dark": selectedTrack.accent,
                                  } as CSSProperties
                                }
                              />
                              <span className="leading-snug">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {selectedTrack.techPills.map((pill) => (
                            <span
                              key={pill}
                              className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07]"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={selectedTrack.slug}
                          className="shrink-0 inline-flex min-h-11 items-center justify-center gap-2.5 px-6 py-2.5 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs sm:text-[13px] tracking-wider uppercase font-bold shadow-md shadow-[#6324FC]/20 transition-all duration-300 group/cta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
                        >
                          <span>Explore Deep Spec</span>
                          <ArrowRight
                            aria-hidden="true"
                            className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/cta:translate-x-1"
                          />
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
            3. DESIGN IMPACT STUDIO (HOMEPAGE SIGNATURE STYLE)
            ========================================================= */}
        <section
          aria-labelledby="design-studio-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.09)_0%,transparent_70%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-[#087889] dark:text-[#00E5FF] text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                <span>DESIGN BENCHMARK STUDIO</span>
              </div>
              <h2
                id="design-studio-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                DESIGN{" "}
                <span className="italic text-[#6324FC]">IMPACT</span>{" "}
                <span className="stroke-text opacity-95">STUDIO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover across design disciplines and team sizes to see how
                systemized UI speeds up product releases compared to ad-hoc
                templates.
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
                  aria-label="Compare design approaches"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(STUDIO_MODES) as StudioMode[]).map((key) => {
                    const mode = STUDIO_MODES[key];
                    const ModeIcon = mode.icon;
                    const isSelected = activeStudio === key;
                    const isAdhocKey = key === "ADHOC";

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`ux-studio-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="ux-studio-panel"
                        onClick={() => setActiveStudio(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActiveStudio(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-3 sm:px-6 rounded-xl sm:rounded-full font-heading text-xs sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? isAdhocKey
                              ? "bg-rose-600 text-white shadow-md shadow-rose-600/25"
                              : "bg-[#6324FC] text-white shadow-md shadow-[#6324FC]/30"
                            : "bg-black/[0.025] sm:bg-transparent dark:bg-white/[0.03] sm:dark:bg-transparent text-neutral-700 dark:text-white/65 hover:text-neutral-900 dark:hover:text-white"
                        }`}
                      >
                        <span
                          className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                          style={isSelected ? { color: "#ffffff" } : undefined}
                        >
                          <ModeIcon
                            aria-hidden="true"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                            style={
                              isSelected
                                ? { color: "#ffffff", stroke: "#ffffff" }
                                : undefined
                            }
                          />
                          <span>{mode.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2-Column Cinematic Split (Mobile: Telemetry Card FIRST) */}
            <div
              id="ux-studio-panel"
              role="tabpanel"
              aria-labelledby={`ux-studio-tab-${activeStudio}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Left 6 Columns (Desktop) / Second (Mobile) */}
              <div className="order-2 lg:order-1 lg:col-span-6 space-y-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedStudio.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-[1.5px] bg-[var(--sm-bar-light)] dark:bg-[var(--sm-bar-dark)]"
                        style={
                          {
                            "--sm-bar-light": selectedStudio.lightAccent,
                            "--sm-bar-dark": selectedStudio.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--sm-light)] dark:text-[color:var(--sm-dark)]"
                        style={
                          {
                            "--sm-light": selectedStudio.lightAccent,
                            "--sm-dark": selectedStudio.accent,
                          } as CSSProperties
                        }
                      >
                        {selectedStudio.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-heading normal-case text-3xl sm:text-5xl leading-[0.95] tracking-tight text-neutral-900 dark:text-white">
                      {selectedStudio.title}
                    </h3>

                    <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/45 pl-5">
                      {selectedStudio.tagline}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Team Scale Switcher (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50">
                      PRODUCT TEAM SIZE
                    </span>
                    <span className="font-mono text-xs font-bold text-[#5220C6] dark:text-[#A78BFA]">
                      {TEAM_SCALES[teamScaleIdx].caption.toUpperCase()}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Select product team scale"
                    className="grid grid-cols-3 gap-2.5"
                  >
                    {TEAM_SCALES.map((tier, idx) => {
                      const isActiveTier = teamScaleIdx === idx;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          aria-pressed={isActiveTier}
                          onClick={() => setTeamScaleIdx(idx)}
                          className={`normal-case px-3.5 py-3 rounded-2xl border text-left transition-all duration-300 cursor-pointer motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                            isActiveTier
                              ? "bg-[#6324FC] border-[#6324FC] shadow-md shadow-[#6324FC]/20"
                              : "bg-white dark:bg-white/[0.03] border-black/10 dark:border-white/[0.08] hover:border-[#6324FC]/50 hover:shadow-md"
                          }`}
                        >
                          <div
                            className={`font-heading text-base sm:text-lg font-bold leading-none tabular-nums ${
                              isActiveTier
                                ? "text-white"
                                : "text-neutral-900 dark:text-white"
                            }`}
                            style={isActiveTier ? { color: "#ffffff" } : undefined}
                          >
                            {tier.label} Devs
                          </div>
                          <div
                            className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-wider mt-1 ${
                              isActiveTier
                                ? "text-white/85"
                                : "text-neutral-500 dark:text-white/50"
                            }`}
                            style={
                              isActiveTier
                                ? { color: "rgba(255,255,255,0.88)" }
                                : undefined
                            }
                          >
                            {tier.caption}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4-Node Design-to-Code Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    DESIGN-TO-CODE WORKFLOW
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedStudio.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--df-light)] dark:bg-[var(--df-dark)]"
                            style={
                              {
                                "--df-light": selectedStudio.lightAccent,
                                "--df-dark": selectedStudio.accent,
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

              {/* Right 6 Columns (Desktop) / First (Mobile): 3D-Tilt Floating Telemetry Card */}
              <div className="order-1 lg:order-2 lg:col-span-6 relative group/telemetry perspective-[1000px]">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-0 group-hover/telemetry:opacity-100 transition-opacity duration-700 ${
                    isAdhoc
                      ? "bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.22)_0%,transparent_70%)]"
                      : "bg-[radial-gradient(ellipse_at_center,rgba(99,36,252,0.22)_0%,rgba(0,229,255,0.12)_45%,transparent_75%)]"
                  }`}
                />

                <motion.div
                  onMouseMove={handleTelemetryMouseMove}
                  onMouseLeave={handleTelemetryMouseLeave}
                  style={{
                    rotateX: cardRotateX,
                    rotateY: cardRotateY,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <CardSpotlight
                    color={isAdhoc ? "#F43F5E" : "#6324FC"}
                    elevation="none"
                    className="rounded-[1.75rem] lg:rounded-[2rem] bg-white dark:bg-[#0D0D14] border border-black/10 dark:border-white/10 p-5 sm:p-7 lg:p-9 shadow-xl dark:shadow-2xl overflow-hidden transition-colors duration-500 group-hover/telemetry:border-[#6324FC]/35 dark:group-hover/telemetry:border-white/20"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#6324FC]/60 dark:via-[#00E5FF]/60 to-transparent -translate-x-full group-hover/telemetry:translate-x-full transition-transform duration-1000 ease-out z-20"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full transition-opacity duration-500 ${
                        isAdhoc
                          ? "bg-[radial-gradient(circle,rgba(244,63,94,0.18)_0%,transparent_70%)]"
                          : "bg-[radial-gradient(circle,rgba(99,36,252,0.18)_0%,transparent_70%)]"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full transition-opacity duration-500 ${
                        isAdhoc
                          ? "bg-[radial-gradient(circle,rgba(249,115,22,0.12)_0%,transparent_70%)]"
                          : "bg-[radial-gradient(circle,rgba(0,229,255,0.14)_0%,transparent_70%)]"
                      }`}
                    />

                    <div className="relative z-10" style={{ transform: "translateZ(24px)" }}>
                      {/* Mobile Compact Active Mode Header */}
                      <div className="lg:hidden flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold text-[#5220C6] dark:text-[#A78BFA] truncate">
                            {selectedStudio.eyebrow}
                          </div>
                          <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
                            {selectedStudio.title}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA] tabular-nums">
                          {TEAM_SCALES[teamScaleIdx].label} Devs
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                        <div>
                          <div
                            className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter tabular-nums leading-none ${
                              isAdhoc
                                ? "text-[#BE123C] dark:text-[#FF2D55]"
                                : "text-neutral-900 dark:text-white"
                            }`}
                          >
                            {studioMetrics.velocityLabel}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            UI SHIPPING SPEED
                          </div>
                        </div>
                        <div>
                          <div
                            className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter tabular-nums leading-none ${
                              isAdhoc
                                ? "text-[#BE123C] dark:text-[#FF2D55]"
                                : "text-neutral-900 dark:text-white"
                            }`}
                          >
                            {studioMetrics.a11y}
                            <span className="text-xl sm:text-2xl text-neutral-400 dark:text-white/35 font-normal">
                              %
                            </span>
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            WCAG AA SCORE
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3.5 lg:space-y-5">
                        {[
                          {
                            label: "VISUAL CONSISTENCY",
                            value: `${studioMetrics.consistency}%`,
                            percent: studioMetrics.consistency,
                          },
                          {
                            label: "DESIGN-TO-DEV CLARITY",
                            value: `${studioMetrics.handoff}%`,
                            percent: studioMetrics.handoff,
                          },
                          {
                            label: "CHECKOUT & FLOW CLARITY",
                            value: `${studioMetrics.conversion}%`,
                            percent: studioMetrics.conversion,
                          },
                          {
                            label: "ACCESSIBILITY COMPLIANCE",
                            value: `${studioMetrics.a11y}%`,
                            percent: studioMetrics.a11y,
                          },
                        ].map((bar) => (
                          <div key={bar.label} className="space-y-2">
                            <div className="flex items-center justify-between font-mono text-xs tracking-[0.16em] uppercase">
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
                                className={`absolute inset-y-0 left-0 rounded-full ${
                                  isAdhoc
                                    ? "bg-gradient-to-r from-rose-600 to-amber-500 shadow-[0_0_12px_rgba(225,29,72,0.4)]"
                                    : "bg-gradient-to-r from-[#6324FC] to-[#00E5FF] shadow-[0_0_14px_rgba(99,36,252,0.45)]"
                                }`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mobile Inline Team Scale Toggle */}
                      <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/[0.08]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                            PRODUCT TEAM SIZE
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA] uppercase">
                            {TEAM_SCALES[teamScaleIdx].caption}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {TEAM_SCALES.map((tier, idx) => {
                            const isActiveTier = teamScaleIdx === idx;
                            return (
                              <button
                                key={`m-${tier.id}`}
                                type="button"
                                aria-pressed={isActiveTier}
                                onClick={() => setTeamScaleIdx(idx)}
                                className={`normal-case py-2 px-2 rounded-xl border text-center transition-all duration-200 cursor-pointer touch-manipulation ${
                                  isActiveTier
                                    ? "bg-[#6324FC] border-[#6324FC] shadow-sm"
                                    : "bg-[#F5F5F0]/80 dark:bg-white/[0.04] border-black/10 dark:border-white/[0.08]"
                                }`}
                              >
                                <span
                                  className={`block font-heading text-xs font-bold tabular-nums ${
                                    isActiveTier ? "text-white" : "text-neutral-900 dark:text-white"
                                  }`}
                                  style={isActiveTier ? { color: "#ffffff" } : undefined}
                                >
                                  {tier.label} Devs
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-4 lg:mt-7 pt-4 lg:pt-5 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs text-neutral-600 dark:text-white/60">
                          {selectedStudio.footerNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal()}
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Review My UI</span>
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
            4. 4-STAGE DESIGN PROCESS TABS
            ========================================================= */}
        <section
          aria-labelledby="design-process-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="mb-12 md:mb-14">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold">
                  DESIGN WORKFLOW // 04 CLEAR STAGES
                </span>
              </div>
              <h2
                id="design-process-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
              >
                HOW WE{" "}
                <span className="italic text-[#6324FC]">DESIGN</span>
                <br />
                <span className="stroke-text opacity-95">PRODUCTS.</span>
              </h2>
            </div>

            {/* Mobile & Tablet (< lg): Inline Expandable Accordion Lifecycle */}
            <div className="lg:hidden space-y-3">
              {designStages.map((stage, idx) => {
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
                          className="block font-mono text-xs font-bold mb-1 tracking-widest uppercase text-[color:var(--m-us-light)] dark:text-[color:var(--m-us-dark)]"
                          style={
                            {
                              "--m-us-light": isSelected ? stage.lightColor : "#6B7280",
                              "--m-us-dark": isSelected ? stage.color : "rgba(255,255,255,0.5)",
                            } as CSSProperties
                          }
                        >
                          STAGE {stage.id}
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
                            <p className="font-mono text-[11px] text-[#5220C6] dark:text-[#A78BFA] tracking-wider uppercase font-semibold">
                              {stage.subtitle}
                            </p>
                            <p className="font-sans text-sm text-neutral-600 dark:text-white/75 leading-relaxed">
                              {stage.description}
                            </p>
                            <div className="space-y-2">
                              {stage.deliverables.map((del) => (
                                <div
                                  key={del}
                                  className="p-3 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-center gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-white/85"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="w-4 h-4 shrink-0 text-[#087C59] dark:text-[#00FFA3]"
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

            {/* Desktop (lg+): Accessible 4-Column Tab Bar */}
            <div
              role="tablist"
              aria-label="Design workflow stages"
              className="hidden lg:grid lg:grid-cols-4 gap-3 mb-8"
            >
              {designStages.map((stage, idx) => {
                const isSelected = activeStageIdx === idx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    id={`ux-stage-tab-${stage.id}`}
                    aria-selected={isSelected}
                    aria-controls={`ux-stage-panel-${stage.id}`}
                    onClick={() => setActiveStageIdx(idx)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveStageIdx(idx);
                    }}
                    className={`normal-case min-h-20 p-5 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between cursor-pointer motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                      isSelected
                        ? "bg-white dark:bg-[#101018] shadow-lg border-[#6324FC]"
                        : "bg-white/75 dark:bg-white/[0.02] border-black/10 dark:border-white/[0.08] hover:border-[#6324FC]/45 hover:shadow-md"
                    }`}
                  >
                    <span
                      className="font-mono text-xs font-bold mb-1.5 tracking-widest uppercase text-[color:var(--us-tab-light)] dark:text-[color:var(--us-tab-dark)]"
                      style={
                        {
                          "--us-tab-light": isSelected ? stage.lightColor : "#6B7280",
                          "--us-tab-dark": isSelected ? stage.color : "rgba(255,255,255,0.5)",
                        } as CSSProperties
                      }
                    >
                      STAGE {stage.id}
                    </span>
                    <span className="font-heading text-base font-bold text-neutral-900 dark:text-white line-clamp-1">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <CardSpotlight
              color={activeStage.color}
              elevation="subtle"
              id={`ux-stage-panel-${activeStage.id}`}
              role="tabpanel"
              aria-labelledby={`ux-stage-tab-${activeStage.id}`}
              className="hidden lg:block p-7 sm:p-10 lg:p-12 rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/10 shadow-xl"
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border text-[color:var(--uas-light)] dark:text-[color:var(--uas-dark)]"
                    style={
                      {
                        backgroundColor: `${activeStage.color}14`,
                        borderColor: `${activeStage.color}38`,
                        "--uas-light": activeStage.lightColor,
                        "--uas-dark": activeStage.color,
                      } as CSSProperties
                    }
                  >
                    STAGE {activeStage.id} {"//"} DELIVERABLES
                  </div>
                  <h3 className="font-heading normal-case text-3xl sm:text-4xl text-neutral-900 dark:text-white mb-2">
                    {activeStage.title}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-[#5220C6] dark:text-[#A78BFA] tracking-wider uppercase mb-5 font-semibold">
                    {activeStage.subtitle}
                  </p>
                  <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed mb-8">
                    {activeStage.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeStage.deliverables.map((del) => (
                      <div
                        key={del}
                        className="p-3.5 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-center gap-3 text-sm text-neutral-800 dark:text-white/85"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 shrink-0 text-[#087C59] dark:text-[#00FFA3]"
                        />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 rounded-2xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-center">
                  <div
                    className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-md"
                    style={{
                      backgroundColor: `${activeStage.color}18`,
                      border: `1px solid ${activeStage.color}38`,
                    }}
                  >
                    <ActiveStageIcon
                      aria-hidden="true"
                      className="w-10 h-10 text-[color:var(--uasi-light)] dark:text-[color:var(--uasi-dark)]"
                      style={
                        {
                          "--uasi-light": activeStage.lightColor,
                          "--uasi-dark": activeStage.color,
                        } as CSSProperties
                      }
                    />
                  </div>
                  <div className="font-heading text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    Built for Real Shipping
                  </div>
                  <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-white/60 font-sans leading-relaxed">
                    Every Figma file is reviewed by a frontend engineer before
                    handoff so spacing, states, and responsive rules translate
                    cleanly into code.
                  </p>
                </div>
              </div>
            </CardSpotlight>
          </div>
        </section>

        {/* =========================================================
            5. HEAD-TO-HEAD COMPARISON BATTLECARDS
            ========================================================= */}
        <section
          aria-labelledby="ux-battlecard-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>SYSTEMIZED VS. AD-HOC UI</span>
              </div>
              <h2
                id="ux-battlecard-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-5"
              >
                TEMPLATES{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">DESIGN SYSTEMS.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-base sm:text-lg">
                Why growing product teams move away from disconnected static
                mockups toward tokenized design systems.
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
                        Ad-Hoc Mockups &amp; Templates
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      UI DRIFT
                    </span>
                  </div>

                  <div className="space-y-3.5 mb-8">
                    {battlecardComparison.adhoc.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm text-neutral-700 dark:text-white/75"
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

                <div className="relative z-10 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs sm:text-[13px] text-rose-700 dark:text-rose-300 font-mono tracking-wide font-semibold">
                  Result: Slow engineering handoffs, inconsistent screens, and
                  preventable funnel drop-offs.
                </div>
              </CardSpotlight>

              <CardSpotlight
                color="#00FFA3"
                elevation="lift"
                className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#09120E] border border-emerald-500/35 flex flex-col justify-between shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading normal-case text-2xl font-bold text-neutral-900 dark:text-white">
                        Injaazh Product Design Systems
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 uppercase font-bold">
                      DEV-READY
                    </span>
                  </div>

                  <div className="space-y-3.5 mb-8">
                    {battlecardComparison.injaazh.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm text-neutral-800 dark:text-white/90 font-medium"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-[13px] text-emerald-800 dark:text-emerald-300 font-mono tracking-wide font-semibold flex items-center justify-between gap-3">
                  <span>
                    Result: Faster UI shipping, higher user trust, and a product
                    that stays cohesive as you grow.
                  </span>
                  <Sparkles
                    aria-hidden="true"
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                  />
                </div>
              </CardSpotlight>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. DESIGN & PROTOTYPING TOOLING GRID
            ========================================================= */}
        <section
          aria-labelledby="design-tools-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 md:mb-16 gap-8">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold">
                    DESIGN TOOLING // SHARED WITH ENGINEERING
                  </span>
                </div>
                <h2
                  id="design-tools-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  TOOLS WE{" "}
                  <span className="italic text-[#6324FC]">DESIGN</span>{" "}
                  <span className="stroke-text opacity-95">WITH.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Standard, modern design and prototyping tools your internal team
                already knows — zero proprietary lock-in.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {designTools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.04 }}
                  className="h-full"
                >
                  <CardSpotlight
                    color={tool.color}
                    elevation="lift"
                    className="h-full p-6 rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] shadow-sm dark:shadow-xl flex flex-col justify-between"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                    />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          aria-hidden="true"
                          className="w-3 h-3 rounded-full bg-[var(--dt-light)] dark:bg-[var(--dt-dark)]"
                          style={
                            {
                              "--dt-light": tool.lightColor,
                              "--dt-dark": tool.color,
                            } as CSSProperties
                          }
                        />
                        <span className="font-mono text-[11px] tracking-wider uppercase text-neutral-500 dark:text-white/45">
                          {tool.category}
                        </span>
                      </div>
                      <h3 className="font-heading normal-case text-2xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#6324FC] dark:group-hover:text-[#C4B5FD] transition-colors">
                        {tool.name}
                      </h3>
                      <p className="font-sans text-sm text-neutral-600 dark:text-white/65 leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  </CardSpotlight>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            7. FAQ ACCORDION
            ========================================================= */}
        <section
          aria-label="UI/UX design frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="uiux-faq"
              eyebrow="COMMON QUESTIONS // BEFORE KICKOFF"
              title="DESIGN"
              accent="FAQ."
              description="Straight answers on standalone design sprints, Figma file ownership, timelines, and working alongside your engineers."
              items={designFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* =========================================================
            8. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="uiux-cta-heading"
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
              <span>UX &amp; DESIGN SYSTEM REVIEW</span>
            </div>

            <h2
              id="uiux-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              READY FOR{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                SHARPER
              </span>
              <br />
              <span className="stroke-text opacity-95">PRODUCT UX?</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Send over your live URL, Figma link, or product brief. Within 24
              hours, a senior product designer will share practical UX notes and
              a clear sprint plan.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Request a UX Review
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Design Work</span>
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
                100% Figma File Ownership
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Dev-Ready Component Tokens
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                WCAG 2.1 AA Verified
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
