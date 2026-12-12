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
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Component,
  Eye,
  FileCheck2,
  Layers,
  MessageSquareText,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Type,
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
function AnimatedBrandCounter({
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
interface BrandMetric {
  id: string;
  tag: string;
  from: number;
  to: number;
  suffix?: string;
  label: string;
  desc: string;
  status: string;
  icon: typeof Palette;
  accent: string;
  lightAccent: string;
}

const heroMetrics: readonly BrandMetric[] = [
  {
    id: "01",
    tag: "TIMELINE",
    from: 0,
    to: 4,
    suffix: " wks",
    label: "Typical Brand Sprint",
    desc: "From initial positioning brief to approved logo suite and brand guide.",
    status: "Focused Weekly Reviews",
    icon: Zap,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "02",
    tag: "CONTRAST",
    from: 0,
    to: 100,
    suffix: "%",
    label: "WCAG AA Palettes",
    desc: "Every primary, accent, and neutral token checked for real screen readability.",
    status: "Light & Dark Tested",
    icon: Eye,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    tag: "DELIVERABLES",
    from: 0,
    to: 6,
    suffix: "+",
    label: "Core Brand Assets",
    desc: "Logo lockups, type scale, color tokens, icon grid, voice rules, and PDF book.",
    status: "Ready for Web & Print",
    icon: FileCheck2,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "04",
    tag: "OWNERSHIP",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Source File Rights",
    desc: "Editable Figma files, clean SVGs, print PDFs, and web tokens belong to you.",
    status: "Full Handoff Included",
    icon: ShieldCheck,
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// Interactive Brand Playbook (Homepage DigitalExperience Style)
// -------------------------------------------------------------
type BrandTrackKey = "LOGO" | "TYPOGRAPHY" | "COLOR" | "VOICE";

interface BrandPlaybookSpec {
  id: BrandTrackKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  icon: typeof Palette;
  accent: string;
  lightAccent: string;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bestFor: readonly string[];
  bars: readonly { label: string; value: string; percent: number }[];
  flow: readonly { step: string; label: string; value: string }[];
  footerNote: string;
}

const BRAND_PLAYBOOKS: Record<BrandTrackKey, BrandPlaybookSpec> = {
  LOGO: {
    id: "LOGO",
    shortLabel: "Logos & Marks",
    eyebrow: "SYSTEM 01 // RECOGNIZABLE MARKS",
    title: "Responsive Logos That Hold Up at Any Size",
    summary:
      "Intricate marks fall apart inside a 16px browser favicon or a crowded mobile navbar. We build clean primary wordmarks, compact icon marks, and monochrome lockups tested across screens, dark backgrounds, and physical print.",
    icon: PenTool,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    heroStatA: { value: "4+", label: "LOCKUP VARIANTS" },
    heroStatB: { value: "16px", label: "FAVICON TESTED" },
    bestFor: ["New Company Launches", "Outgrown DIY Logos", "Product Sub-Brands"],
    bars: [
      { label: "SMALL-SIZE LEGIBILITY", value: "16px Verified", percent: 98 },
      { label: "DARK & LIGHT ADAPTABILITY", value: "Full Reverse", percent: 100 },
      { label: "VECTOR PRECISION", value: "Pixel-Grid SVG", percent: 97 },
      { label: "CLEARSPACE & USAGE RULES", value: "Documented", percent: 95 },
    ],
    flow: [
      { step: "01", label: "Brief", value: "Market Audit" },
      { step: "02", label: "Sketches", value: "3 Core Concepts" },
      { step: "03", label: "Refine", value: "Grid & Geometry" },
      { step: "04", label: "Export", value: "SVG, PNG & Print" },
    ],
    footerNote: "Delivered in clean SVG, PNG, PDF, and editable Figma master files",
  },
  TYPOGRAPHY: {
    id: "TYPOGRAPHY",
    shortLabel: "Type & Hierarchy",
    eyebrow: "SYSTEM 02 // EDITORIAL & UI TYPE",
    title: "Typography Tuned for Both Headlines and Dense UI",
    summary:
      "A great display font can ruin a dashboard if the body pairing is hard to scan. We pair distinct display type with crisp, legible UI fonts and document exact size scales, line heights, and tracking for developers.",
    icon: Type,
    accent: "#00E5FF",
    lightAccent: "#087889",
    heroStatA: { value: "Web", label: "WOFF2 OPTIMIZED" },
    heroStatB: { value: "Scale", label: "CSS TOKEN READY" },
    bestFor: ["SaaS & Web Products", "Editorial Brands", "Investor Pitch Decks"],
    bars: [
      { label: "HEADLINE DISTINCTIVENESS", value: "Custom Pairing", percent: 96 },
      { label: "LONG-FORM READABILITY", value: "Tested Line Height", percent: 98 },
      { label: "WEB FONT PERFORMANCE", value: "Subset & Fast", percent: 95 },
      { label: "DEV CSS SPEC CLARITY", value: "Exact Scale Tokens", percent: 97 },
    ],
    flow: [
      { step: "01", label: "Audit", value: "Tone & Audience" },
      { step: "02", label: "Pairing", value: "Display + Body" },
      { step: "03", label: "Scale", value: "H1 to Caption" },
      { step: "04", label: "Tokens", value: "CSS / Figma Spec" },
    ],
    footerNote: "Includes clear font licensing guidance (open-source or commercial foundry)",
  },
  COLOR: {
    id: "COLOR",
    shortLabel: "Color & Themes",
    eyebrow: "SYSTEM 03 // SEMANTIC COLOR TOKENS",
    title: "Accessible Palettes Built for Light & Dark Modes",
    summary:
      "Choosing three pretty hex codes is not a color system. We define surface layers, borders, primary accents, and status colors with verified WCAG AA contrast ratios so your site and app stay sharp in both light and dark themes.",
    icon: Palette,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    heroStatA: { value: "AA+", label: "CONTRAST VERIFIED" },
    heroStatB: { value: "Dual", label: "LIGHT & DARK MODES" },
    bestFor: ["Modern Digital Products", "Rebrands Moving Upmarket", "Multi-Channel Teams"],
    bars: [
      { label: "TEXT CONTRAST COMPLIANCE", value: "WCAG 2.1 AA", percent: 100 },
      { label: "LIGHT / DARK PARITY", value: "Semantic Tokens", percent: 98 },
      { label: "PRINT & DIGITAL MATCH", value: "HEX, RGB, CMYK", percent: 94 },
      { label: "STATUS & UI COVERAGE", value: "Full Scale", percent: 96 },
    ],
    flow: [
      { step: "01", label: "Position", value: "Category Scan" },
      { step: "02", label: "Palette", value: "Primary + Neutrals" },
      { step: "03", label: "Contrast", value: "WCAG AA Audit" },
      { step: "04", label: "Export", value: "Figma + CSS Vars" },
    ],
    footerNote: "Zero neon-on-white legibility bugs when engineers ship light mode",
  },
  VOICE: {
    id: "VOICE",
    shortLabel: "Voice & Guidelines",
    eyebrow: "SYSTEM 04 // PRACTICAL BRAND BOOK",
    title: "Clear Guidelines Your Team Will Actually Open",
    summary:
      "Most 90-page brand PDFs collect dust in Google Drive because nobody has time to read them. We build concise, usable guidelines with real before-and-after examples, writing rules, and ready-to-use social and deck templates.",
    icon: BookOpen,
    accent: "#F59E0B",
    lightAccent: "#985600",
    heroStatA: { value: "Live", label: "FIGMA & PDF GUIDE" },
    heroStatB: { value: "Zero", label: "AGENCY FLUFF" },
    bestFor: ["Growing Marketing Teams", "External Contractors", "Multi-Channel Consistency"],
    bars: [
      { label: "TEAM ADOPTION CLARITY", value: "Real Examples", percent: 97 },
      { label: "TONE & MESSAGING RULES", value: "Do / Don't Copy", percent: 95 },
      { label: "TEMPLATE READINESS", value: "Decks & Social", percent: 93 },
      { label: "PARTNER HANDOFF SPEED", value: "Self-Serve Kit", percent: 98 },
    ],
    flow: [
      { step: "01", label: "Voice", value: "Tone & Pillars" },
      { step: "02", label: "Rules", value: "Do / Don't Usage" },
      { step: "03", label: "Templates", value: "Deck & Social Kits" },
      { step: "04", label: "Handoff", value: "PDF + Figma Hub" },
    ],
    footerNote: "Practical enough for a new hire or freelance designer to follow on day one",
  },
};

// -------------------------------------------------------------
// Unified Split Console: 4 Deliverable Groups
// -------------------------------------------------------------
const brandDeliverables = [
  {
    id: "01",
    badge: "KIT 01 // MARKS",
    title: "Logo Suite & Responsive Lockups",
    tagline: "Primary wordmark, compact icon, monochrome & app badges",
    keyMetric: "SVG + PDF",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: PenTool,
    benchmarks: [
      { value: "4+", label: "Logo Lockups" },
      { value: "Vector", label: "Clean SVG / EPS" },
      { value: "Tested", label: "Favicon to Print" },
    ],
    description:
      "Every logo suite is constructed on a clean geometric grid and tested across dark headers, white invoices, tiny browser tabs, and social avatars so your mark never looks cramped or blurry.",
    deliverables: [
      "Primary horizontal and stacked logo lockups",
      "Standalone symbol / icon mark for favicons and app icons",
      "Full-color, pure black, and reversed white variations",
      "Minimum size and clearspace rules documented visually",
    ],
    tools: ["SVG", "PNG @2x/@3x", "Print PDF", "Favicon Pack", "Figma Master"],
  },
  {
    id: "02",
    badge: "KIT 02 // VISUAL TOKENS",
    title: "Color Palette & Typography System",
    tagline: "Semantic web tokens and type scales ready for Tailwind or CSS",
    keyMetric: "WCAG AA",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Palette,
    benchmarks: [
      { value: "AA+", label: "Contrast Checked" },
      { value: "Light/Dark", label: "Theme Pairs" },
      { value: "CSS Vars", label: "Dev-Ready Spec" },
    ],
    description:
      "We bridge brand direction directly into digital execution by specifying exact hex/RGB/CMYK codes alongside semantic CSS tokens, heading scales, and body line heights.",
    deliverables: [
      "Primary, accent, surface, and neutral color scales",
      "Verified light-mode and dark-mode contrast pairings",
      "Display, heading, body, and mono typeface hierarchy",
      "Ready-to-paste CSS variable & Tailwind token reference",
    ],
    tools: ["Figma Variables", "CSS Tokens", "HEX / RGB / CMYK", "Google / Foundry Fonts"],
  },
  {
    id: "03",
    badge: "KIT 03 // GRAPHICS",
    title: "Iconography, Imagery & Social Templates",
    tagline: "Cohesive visual assets for web pages, decks, and LinkedIn",
    keyMetric: "Plug & Play",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Layers,
    benchmarks: [
      { value: "Unified", label: "Icon Stroke Grid" },
      { value: "Editable", label: "Social & OG Kits" },
      { value: "Cohesive", label: "Photo Art Direction" },
    ],
    description:
      "Brands break down when teams start grabbing random stock photos and mismatched icons. We set clear art-direction rules and hand over editable templates for OpenGraph banners, social posts, and sales decks.",
    deliverables: [
      "Icon style rules (stroke weight, grid size, and corner radius)",
      "Photography and illustration art-direction examples",
      "Editable Figma templates for OG cards and LinkedIn graphics",
      "Branded pitch deck cover, stat, and case-study slide masters",
    ],
    tools: ["Figma Templates", "OG Image Kit", "Deck Masters", "Art Direction"],
  },
  {
    id: "04",
    badge: "KIT 04 // GOVERNANCE",
    title: "Brand Voice & Handoff Guidelines",
    tagline: "Clear messaging rules and a self-serve brand hub",
    keyMetric: "PDF + Figma",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: MessageSquareText,
    benchmarks: [
      { value: "Tone", label: "Voice & Messaging" },
      { value: "Do / Don't", label: "Real Usage Specs" },
      { value: "100%", label: "Asset Ownership" },
    ],
    description:
      "A clear visual look works twice as hard when your headlines and emails match the same confident tone. We document voice principles, terminology rules, and package everything into a clean brand book.",
    deliverables: [
      "Brand voice pillars with real headline and copy examples",
      "Clear visual do/don't rules to prevent off-brand edits",
      "Downloadable Brand Book PDF for partners and press",
      "Organized cloud/Figma asset library handed to your team",
    ],
    tools: ["Brand Book PDF", "Figma Brand Hub", "Voice Guide", "Asset Archive"],
  },
] as const;

// -------------------------------------------------------------
// Honest Decision Guide: Refresh vs. Full Rebuild
// -------------------------------------------------------------
const refreshVsRebuild = {
  refresh: [
    "Customers already recognize your logo, but the typography and colors feel dated",
    "Your web app or site struggles with dark/light contrast and inconsistent layouts",
    "You need clean guidelines and templates so marketing and devs stay aligned",
    "You want a sharper look in 2–3 weeks without disrupting existing brand equity",
  ],
  rebuild: [
    "Your current logo was made quickly in a DIY tool and undersells your price point",
    "You are pivoting upmarket, launching a new company, or merging product lines",
    "Competitors look more established online even when your actual product is stronger",
    "You have no cohesive look across your website, pitch deck, and social channels",
  ],
} as const;

// -------------------------------------------------------------
// 3-Step Brand Workflow
// -------------------------------------------------------------
const brandSteps = [
  {
    step: "01",
    timeframe: "Week 1",
    title: "Positioning Brief & Visual Audit",
    desc: "We review your current materials, talk through your ideal buyers, and scan how direct competitors look so we know where the visual whitespace actually is before sketching.",
    deliverables: ["Audience & Category Audit", "Approved Creative Brief", "Visual Direction Moodboards"],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    timeframe: "Weeks 2 – 3",
    title: "Identity Concepts & Real-Screen Tests",
    desc: "Instead of showing isolated logos on plain backgrounds, we present focused visual directions applied directly to sample website headers, mobile screens, and social cards so you see how they really feel.",
    deliverables: ["2–3 Distinct Brand Directions", "Real UI & Web Mockup Tests", "Structured Refinement Rounds"],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    timeframe: "Week 4",
    title: "System Polish, Brand Book & Handoff",
    desc: "Once you approve the direction, we finalize every logo variation, check color contrast ratios, export all web/print formats, and deliver your clean Brand Book and editable Figma hub.",
    deliverables: ["Complete Logo & Icon Exports", "WCAG Color & Type Tokens", "Brand Book PDF & Figma Hub"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
] as const;

// -------------------------------------------------------------
// Honest Brand Identity FAQs
// -------------------------------------------------------------
const brandFaqs = [
  {
    q: "Can you refresh our brand without throwing away our existing logo?",
    a: "Yes. If your current mark already has customer recognition, we can keep or subtly refine the logo geometry while upgrading the typography, color tokens, layout system, and templates around it.",
  },
  {
    q: "How long does a brand identity project typically take?",
    a: "A targeted visual refresh usually takes 2 to 3 weeks. A full brand identity from scratch — including positioning brief, visual directions, refinements, templates, and Brand Book — typically runs 4 to 5 weeks.",
  },
  {
    q: "Will the brand system actually work for our website and React/Tailwind engineers?",
    a: "That is where we differ from traditional print-only studios. Because we also engineer production web apps, every palette, type scale, and logo lockup is tested for web contrast, responsive navbars, dark/light modes, and clean SVG rendering.",
  },
  {
    q: "Do we own all final logo files and source designs?",
    a: "Yes — 100% upon final payment. You receive all editable Figma files, vector SVGs, print PDFs, and raster exports. Commercial third-party fonts (if chosen over open-source pairings) follow standard foundry licensing.",
  },
  {
    q: "Can you also design and build our new website right after the brand sprint?",
    a: "Yes. Most clients roll straight from the approved brand kit into our UI/UX Design System and Next.js engineering tracks so the live website launches with zero translation loss.",
  },
] as const;

// -------------------------------------------------------------
// Main Component
// -------------------------------------------------------------
export default function BrandIdentityClient() {
  const { openModal } = useProjectModal();
  const [activePlaybook, setActivePlaybook] = useState<BrandTrackKey>("LOGO");
  const [activeKit, setActiveKit] = useState<number>(0);
  const [mobileOpenKit, setMobileOpenKit] = useState<number | null>(0);

  function handleKitSelect(idx: number) {
    setActiveKit(idx);
    setMobileOpenKit((prev) => (prev === idx ? null : idx));
  }

  const selectedPlaybook = BRAND_PLAYBOOKS[activePlaybook];
  const selectedKit = brandDeliverables[activeKit];
  const SelectedKitIcon = selectedKit.icon;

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

  function handleKitKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % brandDeliverables.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + brandDeliverables.length) % brandDeliverables.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = brandDeliverables.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveKit(nextIdx);
      const nextEl = document.getElementById(`bi-kit-tab-${brandDeliverables[nextIdx].id}`);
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
          aria-labelledby="bi-hero-title"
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
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <ServiceBackLink href="/services/ui-ux-design" label="Back to Product & UI/UX" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Palette aria-hidden="true" className="w-3.5 h-3.5" />
                  PRODUCT DESIGN // TRACK 01
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  IDENTITY &amp; GUIDELINES
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="bi-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  BRAND <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    IDENTITY
                  </span>
                  <span className="stroke-text opacity-95">BUILT TO STICK.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  A logo on a blank slide deck does not make a brand. We design
                  complete visual identities — responsive marks, type scales,
                  accessible light and dark color tokens, and practical
                  guidelines that actually hold up inside your website and
                  product UI.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <PenTool
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Responsive Logos
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Palette
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Dual-Mode Tokens
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Practical Brand Book
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Primary & Icon Marks",
                "Typography Scales",
                "Light & Dark Palettes",
                "Iconography Grids",
                "Voice & Tone Rules",
                "Deck & Social Templates",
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

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <ServiceAuditCta onClick={() => openModal()}>
                Start Brand Discovery
              </ServiceAuditCta>

              <a
                href="#brand-playbook"
                onClick={(e) => scrollToSection(e, "brand-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Brand Elements</span>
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
                              className="w-5 h-5 text-[color:var(--bi-ic-light)] dark:text-[color:var(--bi-ic-dark)]"
                              style={
                                {
                                  "--bi-ic-light": metric.lightAccent,
                                  "--bi-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--bi-val-light)] dark:text-[color:var(--bi-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--bi-val-light": metric.lightAccent,
                              "--bi-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedBrandCounter
                            from={metric.from}
                            to={metric.to}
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--bi-st-light)] dark:text-[color:var(--bi-st-dark)]"
                          style={
                            {
                              "--bi-st-light": metric.lightAccent,
                              "--bi-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--bi-dot-light)] dark:bg-[var(--bi-dot-dark)]"
                            style={
                              {
                                "--bi-dot-light": metric.lightAccent,
                                "--bi-dot-dark": metric.accent,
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
            2. INTERACTIVE BRAND SYSTEM PLAYBOOK (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="brand-playbook"
          aria-labelledby="bi-playbook-heading"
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
                <span>BEYOND THE LOGO // VISUAL ARCHITECTURE</span>
              </div>
              <h2
                id="bi-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                BRAND{" "}
                <span className="italic text-[#6324FC]">SYSTEM</span>{" "}
                <span className="stroke-text opacity-95">ELEMENTS.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or click any layer below to see how we build identities
                that stay consistent from browser favicons to enterprise decks.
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
                  aria-label="Explore brand identity elements"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(BRAND_PLAYBOOKS) as BrandTrackKey[]).map((key) => {
                    const pb = BRAND_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`bi-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="bi-pb-panel"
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
              id="bi-pb-panel"
              role="tabpanel"
              aria-labelledby={`bi-pb-tab-${activePlaybook}`}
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
                        className="w-8 h-[1.5px] bg-[var(--bp-bar-light)] dark:bg-[var(--bp-bar-dark)]"
                        style={
                          {
                            "--bp-bar-light": selectedPlaybook.lightAccent,
                            "--bp-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--bp-light)] dark:text-[color:var(--bp-dark)]"
                        style={
                          {
                            "--bp-light": selectedPlaybook.lightAccent,
                            "--bp-dark": selectedPlaybook.accent,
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
                    HOW THIS LAYER IS BUILT
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--bf-light)] dark:bg-[var(--bf-dark)]"
                            style={
                              {
                                "--bf-light": selectedPlaybook.lightAccent,
                                "--bf-dark": selectedPlaybook.accent,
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
                          <span>Discuss Brand Scope</span>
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
            3. UNIFIED SPLIT CONSOLE — FULL DELIVERABLE KIT
            ========================================================= */}
        <section
          aria-labelledby="bi-kit-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    FULL DELIVERABLE SET // HANDOFF READY
                  </span>
                </div>
                <h2
                  id="bi-kit-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  EVERYTHING{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    DOCUMENTED.
                  </span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Every file, token, and usage rule packaged cleanly so your
                internal team and future partners can apply the brand on day
                one.
              </p>
            </div>

            <div className="relative rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] shadow-xl dark:shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-30 transition-all duration-500"
                style={{
                  background: `linear-gradient(90deg, ${selectedKit.accent}, #6324FC 55%, transparent)`,
                }}
              />

              {/* Left 5 Columns: Recessed Selector Rail */}
              <div className="lg:col-span-5 bg-[#FAF9F6] dark:bg-[#08080D] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/[0.08] p-3.5 sm:p-5 flex flex-col">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-black/[0.07] dark:border-white/[0.07] font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                  <span>01–04 {"//"} HANDOFF MODULES</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Brand identity deliverable kits"
                  aria-orientation="vertical"
                  className="flex-1 flex flex-col gap-2.5"
                >
                  {brandDeliverables.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeKit === idx;
                    const isMobileOpen = mobileOpenKit === idx;

                    return (
                      <div key={item.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`bi-kit-tab-${item.id}`}
                          aria-selected={isActive}
                          aria-expanded={isMobileOpen}
                          aria-controls={`bi-kit-panel-${item.id}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => handleKitSelect(idx)}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActiveKit(idx);
                          }}
                          onKeyDown={(e) => handleKitKeyDown(e, idx)}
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
                            className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full transition-all duration-300 bg-[var(--bk-bar-light)] dark:bg-[var(--bk-bar-dark)] ${
                              isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                            }`}
                            style={
                              {
                                "--bk-bar-light": item.lightAccent,
                                "--bk-bar-dark": item.accent,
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
                              className="w-5 h-5 text-[color:var(--bk-ic-light)] dark:text-[color:var(--bk-ic-dark)]"
                              style={
                                {
                                  "--bk-ic-light": item.lightAccent,
                                  "--bk-ic-dark": item.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span
                                className="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[color:var(--bk-bg-light)] dark:text-[color:var(--bk-bg-dark)]"
                                style={
                                  {
                                    "--bk-bg-light": item.lightAccent,
                                    "--bk-bg-dark": item.accent,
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

                        {/* Mobile & Tablet (< lg): Inline Expanded Kit Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-kit-${item.id}`}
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
                                            ? "text-[color:var(--m-bd-light)] dark:text-[color:var(--m-bd-dark)]"
                                            : "text-neutral-900 dark:text-white"
                                        }`}
                                        style={
                                          bmIdx === 0
                                            ? ({
                                                "--m-bd-light": item.lightAccent,
                                                "--m-bd-dark": item.accent,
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
                                  <span>Discuss Your Brand</span>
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
                  color={selectedKit.accent}
                  elevation="none"
                  showBrackets={false}
                  id={`bi-kit-panel-${selectedKit.id}`}
                  role="tabpanel"
                  aria-labelledby={`bi-kit-tab-${selectedKit.id}`}
                  className="w-full p-6 sm:p-8 bg-white dark:bg-[#0B0B11] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedKit.id}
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
                              backgroundColor: `${selectedKit.accent}16`,
                              border: `1px solid ${selectedKit.accent}38`,
                            }}
                          >
                            <SelectedKitIcon
                              aria-hidden="true"
                              className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--bd-ic-light)] dark:text-[color:var(--bd-ic-dark)]"
                              style={
                                {
                                  "--bd-ic-light": selectedKit.lightAccent,
                                  "--bd-ic-dark": selectedKit.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-flex items-center font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border uppercase mb-1.5 text-[color:var(--bd-bg-light)] dark:text-[color:var(--bd-bg-dark)]"
                              style={
                                {
                                  borderColor: `${selectedKit.accent}38`,
                                  backgroundColor: `${selectedKit.accent}12`,
                                  "--bd-bg-light": selectedKit.lightAccent,
                                  "--bd-bg-dark": selectedKit.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedKit.badge}
                            </span>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                              {selectedKit.title}
                            </h3>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                          {selectedKit.benchmarks.map((bm, bmIdx) => (
                            <div
                              key={bm.label}
                              className="px-3.5 py-3 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <div
                                className={`font-heading text-lg sm:text-2xl font-bold leading-none ${
                                  bmIdx === 0
                                    ? "text-[color:var(--bd-bm-light)] dark:text-[color:var(--bd-bm-dark)]"
                                    : "text-neutral-900 dark:text-white"
                                }`}
                                style={
                                  bmIdx === 0
                                    ? ({
                                        "--bd-bm-light": selectedKit.lightAccent,
                                        "--bd-bm-dark": selectedKit.accent,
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
                          {selectedKit.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedKit.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-[13px] text-neutral-800 dark:text-white/85 transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--bd-ck-light)] dark:text-[color:var(--bd-ck-dark)]"
                                style={
                                  {
                                    "--bd-ck-light": selectedKit.lightAccent,
                                    "--bd-ck-dark": selectedKit.accent,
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
                          {selectedKit.tools.map((tool) => (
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
                          <span>Discuss Your Brand</span>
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
            4. HONEST DECISION GUIDE: REFRESH VS. FULL REBUILD
            ========================================================= */}
        <section
          aria-labelledby="refresh-rebuild-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-[#5220C6] dark:text-[#A78BFA] text-xs font-mono font-semibold tracking-widest uppercase mb-5">
                <span>BRAND CLARITY CHECK</span>
              </div>
              <h2
                id="refresh-rebuild-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                REFRESH{" "}
                <span className="italic text-[#6324FC]">OR</span>{" "}
                <span className="stroke-text opacity-95">REBUILD?</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                You do not always need to throw away what already works. Here is
                how we decide between a focused visual refresh and a ground-up
                rebrand.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <CardSpotlight
                color="#00E5FF"
                elevation="lift"
                className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] flex flex-col justify-between shadow-md dark:shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      A Targeted Refresh Works Best When...
                    </h3>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/12 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      2–3 WEEKS
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {refreshVsRebuild.refresh.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 dark:text-white/75"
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
                <div className="relative z-10 p-4 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-xs sm:text-[13px] text-neutral-700 dark:text-white/70 font-mono">
                  Preserves existing recognition while modernizing typography,
                  contrast, and web readiness.
                </div>
              </CardSpotlight>

              <CardSpotlight
                color="#6324FC"
                elevation="lift"
                className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#0D0A18] border border-[#6324FC]/30 flex flex-col justify-between shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#6324FC]/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      A Full Identity Rebuild Pays Off When...
                    </h3>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-[#6324FC]/12 text-[#5220C6] dark:text-[#A78BFA] uppercase font-bold">
                      4–5 WEEKS
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {refreshVsRebuild.rebuild.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-800 dark:text-white/90 font-medium"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA] shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative z-10 p-4 rounded-xl bg-[#6324FC]/10 border border-[#6324FC]/25 text-xs sm:text-[13px] text-[#5220C6] dark:text-[#C4B5FD] font-mono font-semibold flex items-center justify-between gap-3">
                  <span>
                    Gives your company a cohesive, memorable visual presence
                    across every touchpoint.
                  </span>
                  <Sparkles
                    aria-hidden="true"
                    className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA] shrink-0"
                  />
                </div>
              </CardSpotlight>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. RELATED VISUAL DIRECTION, WORKFLOW & SIBLING TRACKS
            ========================================================= */}
        <section
          aria-labelledby="bi-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Related Visual Identity Showcase: Nexus Esports */}
            <CardSpotlight
              color="#6324FC"
              elevation="lift"
              className="rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] p-6 sm:p-10 mb-16 shadow-xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#6324FC]/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-widest text-[#5220C6] dark:text-[#A78BFA] font-bold">
                    VISUAL DIRECTION // CASE STUDY
                  </div>
                  <h2 className="font-heading text-3xl sm:text-5xl leading-[0.94] tracking-tighter uppercase text-neutral-900 dark:text-white">
                    NEXUS{" "}
                    <span className="italic text-[#6324FC]">ESPORTS.</span>
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/70 leading-relaxed">
                    A high-contrast visual identity and web interface built
                    around sharp display typography, crimson-and-obsidian color
                    rules, and modular match-center cards — showing how bold art
                    direction translates cleanly into live web UI.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Visual Direction", "Display Typography", "Dark Palette", "Web UI System"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs text-neutral-700 dark:text-white/75"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <div className="pt-1">
                    <Link
                      href="/work/nexus-esports"
                      className="inline-flex min-h-11 items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-md shadow-[#6324FC]/25 transition-all duration-300 group/cs"
                    >
                      <span>View Nexus Esports Case Study</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/cs:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Link
                    href="/work/nexus-esports"
                    aria-label="View Nexus Esports visual direction case study"
                    className="block relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#0A0A0E] shadow-lg group/img"
                  >
                    <Image
                      src="/assets/nexus_esports.png"
                      alt="Nexus Esports dark brand identity and typography system"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top motion-safe:group-hover/img:scale-105 transition-transform duration-700"
                    />
                  </Link>
                </div>
              </div>
            </CardSpotlight>

            {/* 3-Step Brand Workflow */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>BRAND SPRINT // 4-WEEK RHYTHM</span>
              </div>
              <h2
                id="bi-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM BRIEF{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">BRAND KIT.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {brandSteps.map((s, idx) => (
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
                        className="inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border mb-5 text-[color:var(--bs-light)] dark:text-[color:var(--bs-dark)]"
                        style={
                          {
                            borderColor: `${s.accent}38`,
                            backgroundColor: `${s.accent}12`,
                            "--bs-light": s.lightAccent,
                            "--bs-dark": s.accent,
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
                            className="w-3.5 h-3.5 shrink-0 text-[color:var(--bd2-light)] dark:text-[color:var(--bd2-dark)]"
                            style={
                              {
                                "--bd2-light": s.lightAccent,
                                "--bd2-dark": s.accent,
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

            {/* Sibling Design Tracks Quick Links */}
            <div className="rounded-3xl bg-white/90 dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45 mb-1">
                  OTHER PRODUCT DESIGN TRACKS
                </div>
                <div className="font-heading text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  Ready to turn your identity into a full Figma library or motion system?
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/services/ui-ux-design/design-systems"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <Component aria-hidden="true" className="w-4 h-4" />
                  <span>Design Systems</span>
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
            6. BRAND FAQ
            ========================================================= */}
        <section
          aria-label="Brand identity frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="bi-faq"
              eyebrow="COMMON QUESTIONS // BEFORE KICKOFF"
              title="BRAND"
              accent="FAQ."
              description="Straight answers on refreshing an existing logo, web-ready tokens, timelines, and full source-file ownership."
              items={brandFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="bi-cta-heading"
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
              <span>BRAND AUDIT &amp; DISCOVERY CALL</span>
            </div>

            <h2
              id="bi-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              BUILD A{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                CLEARER
              </span>
              <br />
              <span className="stroke-text opacity-95">BRAND IDENTITY.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your current website, deck, or launch brief. Within 24
              hours, a senior brand designer will share honest thoughts on what
              to keep, what to refresh, and a realistic sprint scope.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Start Brand Discovery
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
                100% Source File Rights
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Palette
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Web &amp; Print Ready Exports
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                WCAG AA Palette Checked
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
