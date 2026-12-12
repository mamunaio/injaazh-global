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
  Compass,
  Feather,
  FileText,
  Gauge,
  MessageSquareText,
  PenTool,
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
function AnimatedContentCounter({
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
interface ContentMetric {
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
  icon: typeof Feather;
}

const heroMetrics: ContentMetric[] = [
  {
    id: "01",
    tag: "ORIGINAL CRAFT",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Senior Human Writers",
    desc: "Every headline, case study, and technical guide is interviewed, researched, and written by experienced editors.",
    status: "SME Interviewed",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Feather,
  },
  {
    id: "02",
    tag: "VOICE CLARITY",
    from: 10,
    to: 0,
    label: "AI-Filler Clichés",
    desc: "No padded intros, buzzword soup, or recycled phrasing that makes your product sound identical to five competitors.",
    status: "Strict Editorial Bar",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: ShieldCheck,
  },
  {
    id: "03",
    tag: "FULL SPECTRUM",
    from: 0,
    to: 3,
    suffix: " Tracks",
    label: "Copy, Editorial & Brand",
    desc: "One cohesive voice across high-converting landing pages, search-driven articles, and core positioning docs.",
    status: "Unified Voice",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: BookOpen,
  },
  {
    id: "04",
    tag: "TURNAROUND",
    from: 0,
    to: 48,
    suffix: "h",
    label: "Revision Turnaround",
    desc: "Clean Google Docs or Figma-embedded copy rounds with direct editor comments — no endless agency bottlenecks.",
    status: "Async & Fast",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Zap,
  },
];

// -------------------------------------------------------------
// 2. Unified Split Console — 3 Core Content Tracks
// -------------------------------------------------------------
interface ContentTrack {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  href: string;
  accent: string;
  lightAccent: string;
  icon: typeof PenTool;
  kpis: { value: string; label: string }[];
  deliverables: string[];
  stack: string[];
}

const contentTracks: ContentTrack[] = [
  {
    id: "copywriting",
    num: "01",
    tag: "WEBSITE, LANDING & EMAIL COPY",
    title: "Conversion Copywriting",
    tagline: "Clear, buyer-tested website copy, landing pages, pricing tables, and email sequences.",
    summary:
      "Visitors leave when they cannot tell what you do, who it is for, and why it is better in five seconds. We write sharp wireframe-ready website copy, product pages, and lifecycle emails rooted in real customer language.",
    href: "/services/content/copywriting",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: PenTool,
    kpis: [
      { value: "Figma", label: "Wireframe Copy" },
      { value: "5 Sec", label: "Clarity Rule" },
      { value: "Sales", label: "Call Sourced" },
    ],
    deliverables: [
      "Homepage, product, service & pricing page copywriting",
      "Message-matched paid-ad landing page copy",
      "Sales-enablement & onboarding email sequences",
      "UI micro-copy for forms, CTAs & error states",
    ],
    stack: ["Figma Copy", "Customer Interviews", "CRO Headlines", "Email Funnels"],
  },
  {
    id: "editorial-writing",
    num: "02",
    tag: "THOUGHT LEADERSHIP & SEO GUIDES",
    title: "Editorial Writing",
    tagline: "Deep, expert-reviewed articles, technical guides, case studies, and research reports.",
    summary:
      "Generic 1,500-word SEO filler no longer earns trust or rankings. We interview your founders and engineers to produce original technical guides, customer case studies, and op-eds that buyers actually bookmark and share.",
    href: "/services/content/editorial-writing",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: BookOpen,
    kpis: [
      { value: "SME", label: "Interview Backed" },
      { value: "SERP", label: "& AI Citation Fit" },
      { value: "100%", label: "Original Research" },
    ],
    deliverables: [
      "Technical deep-dives & buyer-intent SEO articles",
      "Founder thought-leadership essays & LinkedIn series",
      "Structured customer case studies with real proof",
      "Quarterly white papers, benchmarks & playbooks",
    ],
    stack: ["SME Interviews", "Entity Briefs", "Fact Verification", "CMS Ready"],
  },
  {
    id: "brand-narrative",
    num: "03",
    tag: "POSITIONING & VOICE SYSTEMS",
    title: "Brand Narrative & Messaging",
    tagline: "Category positioning, messaging matrices, and voice guidelines your whole team can use.",
    summary:
      "When sales, marketing, and founders describe your product three different ways, prospects hesitate. We distill your market point of view into one crisp messaging framework and voice guide that scales across every channel.",
    href: "/services/content/brand-narrative",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Compass,
    kpis: [
      { value: "1", label: "Unified Story" },
      { value: "ICP", label: "Persona Mapped" },
      { value: "Team", label: "Voice Playbook" },
    ],
    deliverables: [
      "Category positioning & competitive differentiation brief",
      "ICP messaging matrix (pain points, proof & objections)",
      "Practical tone-of-voice guide with do/don't examples",
      "Founder pitch narrative & company boilerplate kit",
    ],
    stack: ["Positioning Canvas", "Voice Playbook", "Sales Scripts", "Notion Docs"],
  },
];

// -------------------------------------------------------------
// 3. Homepage-Style Editorial Quality Studio
// -------------------------------------------------------------
type ContentModeKey = "web-copy" | "editorial" | "narrative" | "ai-slop";

interface ContentPlaybook {
  id: ContentModeKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Feather;
  flow: { step: string; label: string; value: string }[];
  baseClarity: string;
  baseClarityLabel: string;
  baseAuthority: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const CADENCE_SCALES = [
  { id: "launch", label: "Launch Sprint", caption: "Site + 5 Pages", mult: 0.96 },
  { id: "engine", label: "Monthly Engine", caption: "4–8 Assets / mo", mult: 1.0 },
  { id: "rebrand", label: "Full System", caption: "Voice + Site + Hub", mult: 1.04 },
] as const;

const CONTENT_PLAYBOOKS: Record<ContentModeKey, ContentPlaybook> = {
  "web-copy": {
    id: "web-copy",
    shortLabel: "Website & LP Copy",
    eyebrow: "MODE 01 // DIRECT RESPONSE CLARITY",
    title: "Wireframe-Ready Conversion Copy",
    summary:
      "Written directly inside your layout hierarchy so headlines, subheads, proof blocks, and CTAs work visually on desktop and mobile without awkward text overflow.",
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: PenTool,
    flow: [
      { step: "01", label: "LISTEN", value: "Sales & Reviews" },
      { step: "02", label: "FRAME", value: "Page Hierarchy" },
      { step: "03", label: "DRAFT", value: "Figma Wire Copy" },
      { step: "04", label: "REFINE", value: "CRO Polish" },
    ],
    baseClarity: "5 Sec",
    baseClarityLabel: "VALUE CLARITY",
    baseAuthority: 96,
    bars: [
      { label: "BUYER LANGUAGE MATCH", value: "Voice-of-Customer", percent: 97 },
      { label: "OBJECTION HANDLING", value: "Near Primary CTA", percent: 95 },
      { label: "SCANNABILITY & RHYTHM", value: "Zero Wall-of-Text", percent: 98 },
      { label: "DESIGN LAYOUT FIT", value: "Figma Native", percent: 96 },
    ],
    footerNote: "Delivered directly in Figma or structured Markdown/Docs",
  },
  editorial: {
    id: "editorial",
    shortLabel: "Editorial & SEO",
    eyebrow: "MODE 02 // COMPOUNDING AUTHORITY",
    title: "SME-Backed Guides & Case Studies",
    summary:
      "Long-form articles built from real subject-matter interviews, concrete examples, and clean entity structure — earning respect from both senior buyers and search engines.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: BookOpen,
    flow: [
      { step: "01", label: "BRIEF", value: "Intent & Angle" },
      { step: "02", label: "SME", value: "20-Min Interview" },
      { step: "03", label: "WRITE", value: "Senior Editor" },
      { step: "04", label: "SHIP", value: "CMS + Schema" },
    ],
    baseClarity: "100%",
    baseClarityLabel: "ORIGINAL INSIGHT",
    baseAuthority: 95,
    bars: [
      { label: "SUBJECT-MATTER DEPTH", value: "Practitioner Level", percent: 96 },
      { label: "SEARCH & AI CITATION FIT", value: "Structured Answers", percent: 95 },
      { label: "FACT & LINK ACCURACY", value: "Editor Verified", percent: 99 },
      { label: "CONVERSION BRIDGES", value: "Contextual CTAs", percent: 93 },
    ],
    footerNote: "Zero generic summaries — every piece says something concrete",
  },
  narrative: {
    id: "narrative",
    shortLabel: "Brand Positioning",
    eyebrow: "MODE 03 // STRATEGIC VOICE",
    title: "Category Positioning & Voice Playbook",
    summary:
      "A clear, repeatable messaging system that aligns your founders, sales decks, website, and social channels around the exact reason buyers should pick you.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Compass,
    flow: [
      { step: "01", label: "AUDIT", value: "Market & Rivals" },
      { step: "02", label: "DEFINE", value: "Core Thesis" },
      { step: "03", label: "CODIFY", value: "Voice Rules" },
      { step: "04", label: "ROLLOUT", value: "Team Kit" },
    ],
    baseClarity: "1",
    baseClarityLabel: "UNIFIED VOICE",
    baseAuthority: 97,
    bars: [
      { label: "COMPETITIVE SEPARATION", value: "Clear Point of View", percent: 97 },
      { label: "SALES & MARKETING SYNC", value: "Shared Matrix", percent: 96 },
      { label: "VOICE USABILITY", value: "Real Do/Don'ts", percent: 95 },
      { label: "CHANNEL CONSISTENCY", value: "Web, Deck & Email", percent: 98 },
    ],
    footerNote: "Built so any writer or rep can sound unmistakably like your brand",
  },
  "ai-slop": {
    id: "ai-slop",
    shortLabel: "Generic AI Copy",
    eyebrow: "BASELINE // WHAT HURTS TRUST",
    title: "Recycled AI & Content-Mill Filler",
    summary:
      "Padded 'In today's fast-paced digital landscape' intros and buzzword-heavy landing pages that buyers skim past in two seconds and search engines quietly demote.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "PROMPT", value: "Zero Research" },
      { step: "02", label: "PAD", value: "Buzzword Soup" },
      { step: "03", label: "PUBLISH", value: "No Proof" },
      { step: "04", label: "IGNORE", value: "High Bounce" },
    ],
    baseClarity: "2 Sec",
    baseClarityLabel: "AVG. SKIM EXIT",
    baseAuthority: 31,
    bars: [
      { label: "BUYER TRUST SIGNAL", value: "Reads Synthetic", percent: 26 },
      { label: "COMPETITIVE DIFFERENCE", value: "Interchangeable", percent: 22 },
      { label: "FACTUAL DEPTH", value: "Surface Level", percent: 34 },
      { label: "CONVERSION IMPACT", value: "Flat Pipeline", percent: 28 },
    ],
    footerNote: "Why cheap volume content quietly erodes premium brand positioning",
  },
};

// -------------------------------------------------------------
// 4. 4-Stage Editorial Execution Lifecycle
// -------------------------------------------------------------
const lifecycleStages = [
  {
    id: "discovery",
    step: "01",
    duration: "WEEK 1",
    title: "Voice & Buyer Discovery",
    summary:
      "We read your customer reviews, listen to sales recordings, and run a focused 45-minute kickoff with your founders or SMEs to capture real language and objections.",
    outputs: [
      "Voice-of-customer phrasing & objection sheet",
      "Competitor messaging & differentiation map",
      "Approved tone, terminology & style guardrails",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "architecture",
    step: "02",
    duration: "WEEK 2",
    title: "Messaging & Brief Architecture",
    summary:
      "Before drafting full pages or articles, we lock the page hierarchy, primary angle, proof points, and search-intent outline so there are zero surprises on draft one.",
    outputs: [
      "Wireframe section outline per key page",
      "Editorial brief with angle, sources & CTAs",
      "Internal linking & conversion path map",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "drafting",
    step: "03",
    duration: "WEEKS 3–4",
    title: "Senior Drafting & SME Review",
    summary:
      "Experienced writers produce crisp, scannable first drafts reviewed by a senior editor for clarity, factual accuracy, and zero filler — then refine fast based on your comments.",
    outputs: [
      "Senior-edited copy in Docs or Figma",
      "Fact-checked stats, examples & quotes",
      "Two focused 48-hour revision rounds",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "publish",
    step: "04",
    duration: "ONGOING",
    title: "Publish, Measure & Refresh",
    summary:
      "We format copy cleanly for your CMS or Next.js codebase, track scroll depth, rankings, and conversions, and refresh high-value pages as your product evolves.",
    outputs: [
      "Clean metadata, headings & FAQ schema copy",
      "Scroll, CTR & lead conversion check-in",
      "Quarterly content refresh & expansion plan",
    ],
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// 5. Comparison Battlecards
// -------------------------------------------------------------
const contentComparison = {
  filler: [
    "Rehashes the top 3 Google results using generic AI prompts with zero original insight",
    "Fills hero sections with vague slogans ('Unleash seamless digital transformation') that say nothing",
    "Delivers raw wall-of-text Google Docs that break layouts when pasted into your website",
    "Forces founders to spend hours rewriting every draft just to make it sound accurate",
  ],
  injaazh: [
    "Built from real founder interviews, product walkthroughs, and actual customer language",
    "Leads with concrete value, specific proof, and clear answers to buyer objections",
    "Written directly for real web layouts, scannability, search intent, and mobile screens",
    "Senior-edited before it reaches your inbox so review takes 10 minutes — not 3 hours",
  ],
};

// -------------------------------------------------------------
// 6. Editorial & Content Stack
// -------------------------------------------------------------
const contentTooling = [
  { name: "SME Interviews", role: "Real Product & Founder Insight" },
  { name: "Figma Wireframe Copy", role: "Layout-Native Writing" },
  { name: "Voice & Tone Guides", role: "Repeatable Brand Rules" },
  { name: "SERP & Entity Briefs", role: "Search & AI Overview Fit" },
  { name: "Notion Editorial Ops", role: "Clean Async Approvals" },
  { name: "Fact & Proof Review", role: "Zero Unverified Claims" },
  { name: "GA4 & Clarity Signals", role: "Scroll & Conversion Data" },
  { name: "CMS & Next.js Ready", role: "Direct Publish Formatting" },
];

// -------------------------------------------------------------
// 7. Candid FAQs
// -------------------------------------------------------------
const CONTENT_FAQS = [
  {
    q: "Do you use AI to write our website copy or articles?",
    a: "No. We never generate client copy or articles with AI templates. Every deliverable is researched, structured, and written by senior human writers using real interviews, product context, and verified facts so it actually sounds like an authority in your field.",
  },
  {
    q: "How do you write accurately about technical or specialized industries?",
    a: "We start with a focused 20-to-30-minute interview with your founder, engineer, or product lead, plus review of your docs and sales calls. That gives our writers genuine technical accuracy without asking your team to write drafts themselves.",
  },
  {
    q: "Can you write copy directly inside our Figma designs or Next.js site?",
    a: "Yes. Writing in isolation inside a blank document often breaks visual balance. We work directly alongside your designers (or ours) in Figma so headlines, cards, and buttons fit cleanly on both desktop and mobile.",
  },
  {
    q: "How many revision rounds are included?",
    a: "Every project includes two focused revision rounds with a 48-hour turnaround. Because we align on the outline, angle, and voice rules before drafting, most clients approve copy on round one.",
  },
  {
    q: "Should we start with Brand Narrative, Copywriting, or Editorial Writing?",
    a: "If your positioning feels unclear or inconsistent across teams, start with Brand Narrative. If your positioning is clear but your site or landing pages under-convert, start with Conversion Copywriting. If you want compounding organic authority and case studies, start with Editorial Writing.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function ContentClient() {
  const { openModal } = useProjectModal();

  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [mobileOpenTrack, setMobileOpenTrack] = useState<number | null>(0);
  const [activePlaybook, setActivePlaybook] = useState<ContentModeKey>("web-copy");
  const [cadenceIdx, setCadenceIdx] = useState(1);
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

  const selectedTrack = contentTracks[activeTrackIndex];
  const SelectedTrackIcon = selectedTrack.icon;
  const selectedPlaybook = CONTENT_PLAYBOOKS[activePlaybook];
  const selectedCadence = CADENCE_SCALES[cadenceIdx];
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
    const count = contentTracks.length;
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

  const adjustedAuthorityScore = Math.min(
    100,
    Math.round(selectedPlaybook.baseAuthority * selectedCadence.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="cnt-hero-title"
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
                  <Feather aria-hidden="true" className="w-3.5 h-3.5" />
                  SERVICE PILLAR 05 // CONTENT
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  COPY, EDITORIAL &amp; POSITIONING
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="cnt-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  WORDS <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    THAT
                  </span>
                  <span className="stroke-text opacity-95">EARN TRUST.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  In a web flooded with recycled AI filler, clear human writing
                  is an unfair advantage. We craft conversion copy, expert
                  editorial guides, and sharp brand positioning that sound like
                  your smartest people.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <PenTool
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Conversion Copy
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    SME Editorial
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Compass
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Brand Positioning
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Website & Landing Page Copy",
                "Founder Thought Leadership",
                "Technical SEO Articles",
                "Customer Case Studies",
                "Brand Positioning & Voice",
                "100% Human Senior Editors",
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
              <ServiceAuditCta onClick={() => openModal("Content & Messaging Audit")}>
                Audit My Messaging
              </ServiceAuditCta>

              <a
                href="#content-tracks"
                onClick={(e) => scrollToSection(e, "content-tracks")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore 3 Content Tracks</span>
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
                              className="w-5 h-5 text-[color:var(--cn-ic-light)] dark:text-[color:var(--cn-ic-dark)]"
                              style={
                                {
                                  "--cn-ic-light": metric.lightAccent,
                                  "--cn-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--cn-val-light)] dark:text-[color:var(--cn-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--cn-val-light": metric.lightAccent,
                              "--cn-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedContentCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--cn-st-light)] dark:text-[color:var(--cn-st-dark)]"
                          style={
                            {
                              "--cn-st-light": metric.lightAccent,
                              "--cn-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--cn-dot-light)] dark:bg-[var(--cn-dot-dark)]"
                            style={
                              {
                                "--cn-dot-light": metric.lightAccent,
                                "--cn-dot-dark": metric.accent,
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
            2. UNIFIED SPLIT CONSOLE — OUR 3 CORE CONTENT TRACKS
            ========================================================= */}
        <section
          id="content-tracks"
          aria-labelledby="cnt-tracks-heading"
          className="relative w-full py-16 md:py-24 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    SPECIALIZED EDITORIAL DIVISIONS
                  </span>
                </div>
                <h2
                  id="cnt-tracks-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR 3 CORE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    CONTENT
                  </span>{" "}
                  <span className="stroke-text opacity-95">TRACKS.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Hover or select a track below to inspect its deliverables,
                standards, and formats — or open its full service breakdown.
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
                  <span>01–03 {"//"} CONTENT TRACKS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Content service tracks"
                  onKeyDown={handleTrackKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {contentTracks.map((track, idx) => {
                    const TrackIcon = track.icon;
                    const isSelected = idx === activeTrackIndex;
                    const isMobileOpen = mobileOpenTrack === idx;

                    return (
                      <div key={track.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`cnt-track-tab-${track.id}`}
                          aria-selected={isSelected}
                          aria-controls="cnt-track-panel"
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
                                  className="w-4 h-4 text-[color:var(--ct-light)] dark:text-[color:var(--ct-dark)]"
                                  style={
                                    {
                                      "--ct-light": isSelected ? track.lightAccent : "#52525b",
                                      "--ct-dark": isSelected ? track.accent : "#a1a1aa",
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
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-3 pt-3 bg-white dark:bg-[#11111A] border-x border-b border-black/10 dark:border-white/10 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-3 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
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
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-tr-light)] dark:text-[color:var(--m-tr-dark)]"
                                        style={
                                          {
                                            "--m-tr-light": track.lightAccent,
                                            "--m-tr-dark": track.accent,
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
                                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#F5F5F0]/90 dark:bg-white/[0.04] text-neutral-700 dark:text-white/75 border border-black/10 dark:border-white/[0.07] normal-case"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>

                                <Link
                                  href={track.href}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] text-white hover:bg-[#521bd6] font-heading text-xs font-semibold uppercase tracking-[0.14em] shadow-md shadow-[#6324FC]/20 transition-all"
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
                id="cnt-track-panel"
                role="tabpanel"
                aria-labelledby={`cnt-track-tab-${selectedTrack.id}`}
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
            3. HOMEPAGE-STYLE EDITORIAL QUALITY STUDIO
            ========================================================= */}
        <section
          aria-labelledby="cnt-studio-heading"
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
                <span>EDITORIAL STANDARDS BENCHMARK</span>
              </div>
              <h2
                id="cnt-studio-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                EDITORIAL{" "}
                <span className="italic text-[#6324FC]">QUALITY</span>{" "}
                <span className="stroke-text opacity-95">STUDIO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover between content disciplines and engagement cadences to see
                how interview-backed senior writing outperforms generic AI copy.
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
                  aria-label="Compare content disciplines"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(CONTENT_PLAYBOOKS) as ContentModeKey[]).map((key) => {
                    const pb = CONTENT_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;
                    const isLegacyKey = key === "ai-slop";

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`cnt-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="cnt-pb-panel"
                        onClick={() => setActivePlaybook(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePlaybook(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-3 sm:px-6 rounded-xl sm:rounded-full font-heading text-xs sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? isLegacyKey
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

            {/* 2-Column Cinematic Split */}
            <div
              id="cnt-pb-panel"
              role="tabpanel"
              aria-labelledby={`cnt-pb-tab-${activePlaybook}`}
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
                  </motion.div>
                </AnimatePresence>

                {/* Cadence Selector (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    <span>ENGAGEMENT CADENCE</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA]">
                      {selectedCadence.caption}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {CADENCE_SCALES.map((cadence, idx) => {
                      const active = idx === cadenceIdx;
                      return (
                        <button
                          key={cadence.id}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setCadenceIdx(idx);
                          }}
                          onClick={() => setCadenceIdx(idx)}
                          className={`normal-case rounded-2xl p-3.5 text-left border transition-all duration-300 cursor-pointer touch-manipulation ${
                            active
                              ? "bg-[#6324FC] border-[#6324FC] text-white shadow-md shadow-[#6324FC]/25"
                              : "bg-white dark:bg-white/[0.03] border-black/10 dark:border-white/[0.08] text-neutral-800 dark:text-white/80 hover:border-[#6324FC]/45"
                          }`}
                        >
                          <div
                            className="font-heading text-sm font-bold leading-tight"
                            style={active ? { color: "#ffffff" } : undefined}
                          >
                            {cadence.label}
                          </div>
                          <div
                            className={`font-mono text-[10px] uppercase tracking-wider mt-1 ${
                              active ? "text-white/85" : "text-neutral-500 dark:text-white/45"
                            }`}
                            style={active ? { color: "rgba(255,255,255,0.85)" } : undefined}
                          >
                            {cadence.caption}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4-Node Editorial Pipeline Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    EDITORIAL PROCESS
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
                          {selectedCadence.label}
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
                            {adjustedAuthorityScore}
                            <span className="text-xl text-neutral-400 dark:text-white/40">
                              /100
                            </span>
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            AUTHORITY SIGNAL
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

                      {/* Mobile Inline Engagement Cadence Toggle */}
                      <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/[0.08]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                            ENGAGEMENT CADENCE
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA]">
                            {selectedCadence.caption}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {CADENCE_SCALES.map((cadence, idx) => {
                            const active = idx === cadenceIdx;
                            return (
                              <button
                                key={`m-${cadence.id}`}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setCadenceIdx(idx)}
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
                                  {cadence.label}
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
                            openModal(`Content Audit — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Audit My Copy</span>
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
            4. 4-STAGE EDITORIAL EXECUTION LIFECYCLE
            ========================================================= */}
        <section
          aria-labelledby="cnt-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>EDITORIAL CADENCE // 04 PHASES</span>
              </div>
              <h2
                id="cnt-lifecycle-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                HOW WE{" "}
                <span className="italic text-[#6324FC]">CRAFT</span>{" "}
                <span className="stroke-text opacity-95">AUTHORITY.</span>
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
                          className="block font-mono text-xs font-bold mb-1 tracking-widest uppercase text-[color:var(--m-lc-light)] dark:text-[color:var(--m-lc-dark)]"
                          style={
                            {
                              "--m-lc-light": isSelected ? stage.lightAccent : "#6B7280",
                              "--m-lc-dark": isSelected ? stage.accent : "rgba(255,255,255,0.5)",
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
            5. COMPARISON BATTLECARDS: AI FILLER VS. SENIOR EDITORIAL
            ========================================================= */}
        <section
          aria-labelledby="cnt-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>WHY READERS IGNORE GENERIC COPY</span>
              </div>
              <h2
                id="cnt-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                AI FILLER{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">SENIOR CRAFT.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Sophisticated buyers spot padded, generic writing in seconds —
                and assume your product quality matches your copy quality.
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
                        Content Mills &amp; Raw AI Prompts
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      COMMODITY COPY
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {contentComparison.filler.map((point) => (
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
                  Sounds like every other vendor in your category — forcing you
                  to compete on price alone.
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
                        Injaazh Senior Editorial Team
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      AUTHORITY VOICE
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {contentComparison.injaazh.map((point) => (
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
                    Clear, credible writing that shortens sales cycles and wins
                    both buyers and search engines.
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
            6. EDITORIAL & CONTENT STACK
            ========================================================= */}
        <section
          aria-labelledby="cnt-stack-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-3">
                  RESEARCH &amp; PUBLISHING OPS
                </div>
                <h2
                  id="cnt-stack-heading"
                  className="font-heading text-3xl sm:text-5xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR EDITORIAL{" "}
                  <span className="italic text-[#6324FC]">STACK.</span>
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/65 max-w-md">
                Structured interviews, Figma-native copywriting, and clean
                editorial operations built for fast-moving teams.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {contentTooling.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-2xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 transition-all duration-300 hover:border-[#6324FC]/45 motion-safe:hover:-translate-y-1 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <FileText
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
            7. CANDID CONTENT FAQ
            ========================================================= */}
        <section
          aria-labelledby="cnt-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="content-faq"
              eyebrow="DIRECT ANSWERS"
              title="CONTENT"
              accent="QUESTIONS."
              items={CONTENT_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            8. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="cnt-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <MessageSquareText
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>MESSAGING &amp; EDITORIAL REVIEW</span>
            </div>

            <h2
              id="cnt-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              MAKE YOUR{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                MESSAGE
              </span>
              <br />
              <span className="stroke-text opacity-95">UNMISTAKABLE.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your homepage URL or content goals. Within 24 hours, a
              senior editor will send back specific notes on where your current
              messaging loses clarity — and how to sharpen it.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Content & Messaging Audit — Closing CTA")}
              >
                Audit My Messaging
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Selected Work</span>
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
                100% Senior Human Writers
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Target
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                SME Interview Backed
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                48h Revision Turnaround
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
