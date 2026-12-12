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
  FileText,
  Gauge,
  Layout,
  Mail,
  MessageSquare,
  MousePointerClick,
  PenTool,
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
function AnimatedCopyCounter({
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
interface CopyMetric {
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
  icon: typeof PenTool;
}

const heroMetrics: CopyMetric[] = [
  {
    id: "01",
    tag: "INSTANT CLARITY",
    from: 10,
    to: 5,
    suffix: " Sec",
    label: "Hero Comprehension",
    desc: "Visitors understand what you sell, who it is for, and the next step before scrolling past the first screen.",
    status: "Zero Vague Slogans",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Target,
  },
  {
    id: "02",
    tag: "CONVERSION LIFT",
    from: 0,
    to: 38,
    prefix: "+",
    suffix: "%",
    label: "Landing Page Gain",
    desc: "Replacing generic feature lists with buyer-language outcomes and proof consistently lifts form & demo completions.",
    status: "CRO Backed",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: TrendingUp,
  },
  {
    id: "03",
    tag: "LAYOUT NATIVE",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Figma Wireframe Fit",
    desc: "Headlines, cards, and CTAs are written directly for real screen proportions so nothing breaks in design.",
    status: "Design-Synced",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Layout,
  },
  {
    id: "04",
    tag: "TURNAROUND",
    from: 0,
    to: 48,
    suffix: "h",
    label: "Revision Turnaround",
    desc: "Fast, direct copy iterations with A/B headline alternatives included so your team ships on schedule.",
    status: "Includes A/B Hooks",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Zap,
  },
];

// -------------------------------------------------------------
// 2. Interactive Channel Playbook (Homepage Style)
// -------------------------------------------------------------
type CopyChannelKey = "website" | "landing" | "email" | "microcopy";

interface CopyPlaybook {
  id: CopyChannelKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  bestFor: string[];
  accent: string;
  lightAccent: string;
  icon: typeof Layout;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bars: { label: string; value: string; percent: number }[];
  flow: { step: string; label: string; value: string }[];
  footerNote: string;
}

const COPY_PLAYBOOKS: Record<CopyChannelKey, CopyPlaybook> = {
  website: {
    id: "website",
    shortLabel: "Website & Core Pages",
    eyebrow: "CHANNEL 01 // FLAGSHIP PAGES",
    title: "Homepage, Product & Pricing Copy",
    summary:
      "Turn your core website into a clear, persuasive salesperson. We structure every section around real buyer questions — leading with concrete value, verifiable proof, and honest plan comparisons.",
    bestFor: ["Homepages", "Service & Feature Pages", "Pricing Tables", "Site Redesigns"],
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: Layout,
    heroStatA: { value: "5 Sec", label: "CLARITY RULE" },
    heroStatB: { value: "Figma", label: "NATIVE COPY" },
    bars: [
      { label: "VALUE PROPOSITION SHARPNESS", value: "Zero Jargon", percent: 98 },
      { label: "SCANNABLE VISUAL HIERARCHY", value: "Built For Skimmers", percent: 97 },
      { label: "PROOF & OBJECTION PLACEMENT", value: "Next To CTAs", percent: 96 },
      { label: "SEO HEADING ALIGNMENT", value: "Intent Matched", percent: 95 },
    ],
    flow: [
      { step: "01", label: "MINE", value: "Sales & Reviews" },
      { step: "02", label: "WIRE", value: "Section Flow" },
      { step: "03", label: "WRITE", value: "Figma Copy" },
      { step: "04", label: "POLISH", value: "A/B Headlines" },
    ],
    footerNote: "Delivered in annotated wireframes or directly inside Figma",
  },
  landing: {
    id: "landing",
    shortLabel: "Paid Landing Pages",
    eyebrow: "CHANNEL 02 // DIRECT RESPONSE",
    title: "Message-Matched Campaign & Offer Pages",
    summary:
      "When someone clicks a Google or Meta ad, the landing page must finish the exact sentence the ad started. We write focused, distraction-free offer pages built to maximize paid ROAS.",
    bestFor: ["Google Ads LPs", "Meta Offer Pages", "Product Launches", "Lead Magnets"],
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: MousePointerClick,
    heroStatA: { value: "1:1", label: "AD MATCH" },
    heroStatB: { value: "3x", label: "HOOK VARIANTS" },
    bars: [
      { label: "AD-TO-HERO CONTINUITY", value: "Exact Intent Echo", percent: 99 },
      { label: "SINGLE-GOAL FOCUS", value: "Zero Exit Noise", percent: 96 },
      { label: "URGENCY & RISK REVERSAL", value: "Honest & Credible", percent: 95 },
      { label: "SPLIT-TEST HEADLINE KIT", value: "3 Variants Ready", percent: 97 },
    ],
    flow: [
      { step: "01", label: "MATCH", value: "Ad -> Page Hook" },
      { step: "02", label: "FRAME", value: "Offer & Proof" },
      { step: "03", label: "TRIM", value: "Cut Friction" },
      { step: "04", label: "TEST", value: "A/B Variants" },
    ],
    footerNote: "Includes 3 hero headline & CTA test variants per page",
  },
  email: {
    id: "email",
    shortLabel: "Email & Lifecycle",
    eyebrow: "CHANNEL 03 // INBOX CONVERSION",
    title: "Onboarding, Nurture & Sales Sequences",
    summary:
      "Short, human emails that sound like a sharp colleague — not a shouting brochure. Built for trial activation, abandoned checkouts, post-demo follow-ups, and launch announcements.",
    bestFor: ["SaaS Onboarding", "Cart Recovery", "B2B Nurture", "Launch Sequences"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Mail,
    heroStatA: { value: "Plain", label: "HUMAN TONE" },
    heroStatB: { value: "2x", label: "SUBJECT TESTS" },
    bars: [
      { label: "SUBJECT LINE OPEN PULL", value: "Curiosity + Clarity", percent: 95 },
      { label: "MOBILE READABILITY", value: "Under 150 Words", percent: 98 },
      { label: "SINGLE CLEAR CTA", value: "One Ask Per Mail", percent: 97 },
      { label: "DELIVERABILITY HYGIENE", value: "Zero Spam Triggers", percent: 99 },
    ],
    flow: [
      { step: "01", label: "TRIGGER", value: "User Context" },
      { step: "02", label: "HOOK", value: "Subject Pairs" },
      { step: "03", label: "DRAFT", value: "Concise Body" },
      { step: "04", label: "SYNC", value: "Klaviyo / HubSpot" },
    ],
    footerNote: "Formatted cleanly for Klaviyo, HubSpot, ActiveCampaign & Resend",
  },
  microcopy: {
    id: "microcopy",
    shortLabel: "UI Micro-Copy",
    eyebrow: "CHANNEL 04 // PRODUCT UX WRITING",
    title: "Forms, Checkout, Empty States & CTAs",
    summary:
      "Tiny words carry huge conversion weight. Clear button labels, reassuring privacy notes under email fields, helpful error messages, and crisp onboarding prompts remove last-second hesitation.",
    bestFor: ["SaaS Apps", "Checkout Flows", "Signup Forms", "Design Systems"],
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: MessageSquare,
    heroStatA: { value: "0", label: "FORM CONFUSION" },
    heroStatB: { value: "UX", label: "DESIGN SYNCED" },
    bars: [
      { label: "CTA ACTION CLARITY", value: "Outcome-Led Verbs", percent: 98 },
      { label: "ERROR MESSAGE HELPFULNESS", value: "Fix-Oriented", percent: 97 },
      { label: "PRIVACY & TRUST REASSURANCE", value: "Inline Micro-Notes", percent: 96 },
      { label: "DESIGN SYSTEM CONSISTENCY", value: "Tokenized Terms", percent: 95 },
    ],
    flow: [
      { step: "01", label: "AUDIT", value: "Friction Screens" },
      { step: "02", label: "SIMPLIFY", value: "Labels & Hints" },
      { step: "03", label: "ALIGN", value: "Voice & Errors" },
      { step: "04", label: "SHIP", value: "Figma / PR Copy" },
    ],
    footerNote: "Small copy fixes inside forms often unlock the fastest lift",
  },
};

// -------------------------------------------------------------
// 3. Unified Split Console — Copywriting Deliverables
// -------------------------------------------------------------
interface CopyModule {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof PenTool;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  formats: string[];
}

const copyModules: CopyModule[] = [
  {
    id: "voc-mining",
    num: "01",
    tag: "VOICE-OF-CUSTOMER MINING",
    title: "Buyer Language & Objection Extraction",
    tagline: "Your best headlines already exist inside customer reviews, support tickets, and sales calls.",
    summary:
      "We never invent clever slogans in a vacuum. Before drafting a single page, we mine your sales transcripts, G2/Google reviews, and competitor complaints to capture the exact phrases your buyers use.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Target,
    metrics: [
      { label: "SOURCES", value: "Calls + Reviews" },
      { label: "OBJECTIONS", value: "Top 10 Mapped" },
      { label: "OUTPUT", value: "Copy Brief" },
    ],
    deliverables: [
      "Voice-of-customer phrasing bank from real buyers",
      "Top conversion blockers & hesitation points ranked",
      "Competitor headline & promise comparison sheet",
      "Section-by-section page persuasion hierarchy",
    ],
    formats: ["VoC Research Doc", "Objection Map", "Page Outline", "Angle Brief"],
  },
  {
    id: "wireframe-copy",
    num: "02",
    tag: "WIREFRAME-READY PAGE COPY",
    title: "Layout-Native Website & Landing Copy",
    tagline: "Written directly for real cards, grids, and mobile screens — zero awkward text overflow.",
    summary:
      "Handing a designer a 10-page blank Word doc forces awkward cuts later. We deliver clean, visually structured copy wireframes (or edit directly in Figma) with exact character balance and CTA hierarchy.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Layout,
    metrics: [
      { label: "DELIVERY", value: "Figma / Wireframe" },
      { label: "REVISIONS", value: "2 Rounds (48h)" },
      { label: "SEO FIT", value: "H1–H3 & Meta" },
    ],
    deliverables: [
      "Complete hero, proof, feature, comparison & CTA copy",
      "Clean character-balanced copy for cards and mobile views",
      "SEO-aligned H1/H2 hierarchy, title tags & meta descriptions",
      "Annotated rationale explaining why each section exists",
    ],
    formats: ["Figma Copy", "Annotated Wireframe", "Meta & H1 Kit", "Google Docs"],
  },
  {
    id: "ad-email",
    num: "03",
    tag: "AD & EMAIL SEQUENCES",
    title: "Campaign Copy & Lifecycle Funnels",
    tagline: "Cohesive ad angles and inbox sequences that carry the exact same promise end to end.",
    summary:
      "Disconnect between ad copy, landing page copy, and follow-up emails kills trust. We write matching Google/Meta ad copy matrices alongside concise onboarding, nurture, and recovery email flows.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Mail,
    metrics: [
      { label: "AD ANGLES", value: "Multi-Hook" },
      { label: "EMAILS", value: "A/B Subjects" },
      { label: "MATCH", value: "Ad -> Inbox" },
    ],
    deliverables: [
      "Google RSA & Meta primary-text / headline copy matrices",
      "Welcome, trial-activation & cart-recovery email sequences",
      "Two subject-line & preview-text variants per email",
      "Plain-text sales follow-up templates for inbound leads",
    ],
    formats: ["Ad Copy Matrix", "Email Sequence Doc", "Subject A/B Pairs", "CRM Snippets"],
  },
  {
    id: "ab-variants",
    num: "04",
    tag: "A/B HEADLINE & CTA VARIANTS",
    title: "Ready-to-Test Conversion Variants",
    tagline: "Give your CRO and growth teams sharp, testable copy alternatives from day one.",
    summary:
      "Even strong first-draft copy gets sharper in live traffic. For every core landing or pricing page, we include alternative hero angles, CTA button copy, and objection-handling micro-copy ready to split-test.",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Sparkles,
    metrics: [
      { label: "HERO HOOKS", value: "3 Angles / Page" },
      { label: "CTA TESTS", value: "Value-Driven" },
      { label: "MICRO-COPY", value: "Forms Included" },
    ],
    deliverables: [
      "3 distinct hero headline & subhead test angles per page",
      "Outcome-led primary & secondary CTA button variants",
      "Inline form micro-copy & trust-reassurance lines",
      "Post-launch copy review after first 30 days of live data",
    ],
    formats: ["A/B Copy Sheet", "CTA Bank", "Form Micro-Copy", "30-Day Review"],
  },
];

// -------------------------------------------------------------
// 4. Comparison Battlecards
// -------------------------------------------------------------
const copyComparison = {
  cleverSlogans: [
    "Opens with abstract slogans ('Reimagining tomorrow's possibilities') that hide what you sell",
    "Lists internal features without connecting them to time saved, risk reduced, or revenue gained",
    "Ignores buyer skepticism — makes bold claims with zero specific proof beside the CTA",
    "Writes dense paragraphs that look heavy on mobile and cause visitors to bounce immediately",
  ],
  clearCopy: [
    "States clearly what you do, who it is for, and the concrete outcome in the first 5 seconds",
    "Mirrors the exact phrases and frustrations your real customers share on sales calls",
    "Pairs every major claim with specific proof, transparent trade-offs, and candid FAQs",
    "Built for real web layouts and mobile scanning with crisp headings and outcome-led CTAs",
  ],
};

// -------------------------------------------------------------
// 5. 3-Step Copy Sprint
// -------------------------------------------------------------
const copySteps = [
  {
    step: "01",
    duration: "DAYS 1–3",
    title: "Customer & Sales Mining",
    summary:
      "We review your current site analytics, sales call notes, and customer reviews, then lock a clear section-by-section persuasion outline before drafting.",
    outputs: [
      "Voice-of-customer phrasing bank",
      "Top buyer objections & proof list",
      "Approved section-by-section outline",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    duration: "DAYS 4–8",
    title: "Wireframe Copy Draft",
    summary:
      "A senior conversion copywriter writes every headline, proof block, CTA, and micro-copy line directly inside a structured wireframe or your Figma file.",
    outputs: [
      "Layout-native full page or funnel draft",
      "Annotated persuasion & CRO notes",
      "3 hero headline & CTA test variants",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    duration: "DAYS 9–10",
    title: "Polish, Figma Fit & Handoff",
    summary:
      "We run two fast 48-hour refinement rounds, verify mobile scannability inside the final design, and hand over clean copy ready to ship or split-test.",
    outputs: [
      "Final design-checked copy in Figma/Docs",
      "SEO titles, metas & H1–H3 check",
      "Ready-to-test A/B copy sheet",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
];

// -------------------------------------------------------------
// 6. Candid FAQs
// -------------------------------------------------------------
const COPY_FAQS = [
  {
    q: "Can you rewrite just our homepage and pricing page, or do we need a full site rewrite?",
    a: "You can start with whatever pages carry the highest revenue leverage — often just a homepage, a flagship pricing page, or two paid-search landing pages. Many clients start with a focused 2-to-3-page sprint and expand once they see the lift.",
  },
  {
    q: "Do we need a Brand Narrative guide before hiring you for copywriting?",
    a: "Not required. If you already have positioning docs, we plug straight into them. If not, our Step 1 Voice-of-Customer mining and section outline give us everything needed to write sharp, consistent copy.",
  },
  {
    q: "How do you hand off copy so it does not break our website design?",
    a: "We write directly inside your Figma frames (or deliver clean visual wireframes with strict word-count discipline) so headlines do not wrap onto five lines and cards stay balanced across desktop and mobile.",
  },
  {
    q: "Will the copy also be optimized for SEO?",
    a: "Yes. We align H1s, H2s, body semantics, and meta tags with your target commercial keywords — without awkward keyword stuffing that hurts readability or conversion rates.",
  },
  {
    q: "Can your team also design and build the landing pages?",
    a: "Yes. Because our copywriters sit next to our UI/UX designers and Next.js developers, we can deliver copy alone or take the page all the way from wireframe to live production.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function CopywritingClient() {
  const { openModal } = useProjectModal();

  const [activePlaybook, setActivePlaybook] = useState<CopyChannelKey>("website");
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [mobileOpenModule, setMobileOpenModule] = useState<number | null>(0);

  function handleModuleSelect(idx: number) {
    setActiveModuleIndex(idx);
    setMobileOpenModule((prev) => (prev === idx ? null : idx));
  }

  const selectedPlaybook = COPY_PLAYBOOKS[activePlaybook];
  const selectedModule = copyModules[activeModuleIndex];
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
    const count = copyModules.length;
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
          aria-labelledby="cw-hero-title"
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
              <ServiceBackLink href="/services/content" label="Back to Content" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                  <PenTool aria-hidden="true" className="w-3.5 h-3.5" />
                  EDITORIAL STUDIO // TRACK 01
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  WEB, LANDING &amp; EMAIL COPY
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="cw-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  COPY <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    THAT
                  </span>
                  <span className="stroke-text opacity-95">CLOSES.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Clarity outsells cleverness every time. We write website
                  pages, paid landing pages, email sequences, and UI micro-copy
                  grounded in real customer language and delivered ready for
                  Figma and A/B testing.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Layout
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Figma-Native Copy
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Target
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    VoC Research
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    A/B Hook Variants
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Homepage & Service Pages",
                "Paid-Ad Landing Pages",
                "Pricing Page Persuasion",
                "Onboarding & Sales Emails",
                "Checkout & Form Micro-Copy",
                "3 Hero Test Variants / Page",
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
              <ServiceAuditCta onClick={() => openModal("Conversion Copywriting Audit")}>
                Audit My Page Copy
              </ServiceAuditCta>

              <a
                href="#copy-playbook"
                onClick={(e) => scrollToSection(e, "copy-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Copy Channels</span>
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
                              className="w-5 h-5 text-[color:var(--cw-ic-light)] dark:text-[color:var(--cw-ic-dark)]"
                              style={
                                {
                                  "--cw-ic-light": metric.lightAccent,
                                  "--cw-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--cw-val-light)] dark:text-[color:var(--cw-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--cw-val-light": metric.lightAccent,
                              "--cw-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedCopyCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--cw-st-light)] dark:text-[color:var(--cw-st-dark)]"
                          style={
                            {
                              "--cw-st-light": metric.lightAccent,
                              "--cw-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--cw-dot-light)] dark:bg-[var(--cw-dot-dark)]"
                            style={
                              {
                                "--cw-dot-light": metric.lightAccent,
                                "--cw-dot-dark": metric.accent,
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
            2. INTERACTIVE COPY CHANNEL PLAYBOOK (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="copy-playbook"
          aria-labelledby="cw-playbook-heading"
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
                <span>CONVERSION WRITING // 04 CHANNELS</span>
              </div>
              <h2
                id="cw-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                COPY{" "}
                <span className="italic text-[#6324FC]">BY</span>{" "}
                <span className="stroke-text opacity-95">CHANNEL.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or select a copywriting surface below to inspect how we
                structure messaging, proof, and A/B test variants.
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
                  aria-label="Explore copywriting channels"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(COPY_PLAYBOOKS) as CopyChannelKey[]).map((key) => {
                    const pb = COPY_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`cw-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="cw-pb-panel"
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

            {/* 2-Column Cinematic Split */}
            <div
              id="cw-pb-panel"
              role="tabpanel"
              aria-labelledby={`cw-pb-tab-${activePlaybook}`}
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
                    WRITING FLOW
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
                            openModal(`Copywriting — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Scope This Copy</span>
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
            3. UNIFIED SPLIT CONSOLE — COPYWRITING DELIVERABLES
            ========================================================= */}
        <section
          aria-labelledby="cw-modules-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    DELIVERABLES // 04 COPY MODULES
                  </span>
                </div>
                <h2
                  id="cw-modules-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  COPY{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    OUTPUTS
                  </span>{" "}
                  <span className="stroke-text opacity-95">READY TO SHIP.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Every copy sprint hands your designers, marketers, and engineers
                clean, layout-fitted words — plus ready-to-test headline
                variants.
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
                  <span>01–04 {"//"} COPY MODULES</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Copywriting deliverables"
                  onKeyDown={handleModuleKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {copyModules.map((mod, idx) => {
                    const ModIcon = mod.icon;
                    const isSelected = idx === activeModuleIndex;
                    const isMobileOpen = mobileOpenModule === idx;

                    return (
                      <div key={mod.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`cw-mod-tab-${mod.id}`}
                          aria-selected={isSelected}
                          aria-controls="cw-mod-panel"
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

                        {/* Mobile & Tablet (< lg): Inline Accordion Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-mod-${mod.id}`}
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
                                        className="font-heading normal-case text-sm sm:text-base font-bold leading-none text-[color:var(--m-md-light)] dark:text-[color:var(--m-md-dark)]"
                                        style={
                                          {
                                            "--m-md-light": mod.lightAccent,
                                            "--m-md-dark": mod.accent,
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
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-md-light)] dark:text-[color:var(--m-md-dark)]"
                                        style={
                                          {
                                            "--m-md-light": mod.lightAccent,
                                            "--m-md-dark": mod.accent,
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
                                  onClick={() =>
                                    openModal(`Conversion Copywriting — ${mod.title}`)
                                  }
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation shadow-md shadow-[#6324FC]/20"
                                >
                                  <span>Audit My Page Copy</span>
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
                id="cw-mod-panel"
                role="tabpanel"
                aria-labelledby={`cw-mod-tab-${selectedModule.id}`}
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
                            openModal(`Conversion Copywriting — ${selectedModule.title}`)
                          }
                          className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-md shadow-[#6324FC]/25"
                        >
                          <span>Audit My Page Copy</span>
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
            4. COMPARISON BATTLECARDS: CLEVER SLOGANS VS. CLEAR COPY
            ========================================================= */}
        <section
          aria-labelledby="cw-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>WHY BEAUTIFUL PAGES STILL BOUNCE</span>
              </div>
              <h2
                id="cw-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                CLEVER SLOGANS{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">CLEAR COPY.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Confused visitors never convert. Here is the difference between
                vague brand slogans and direct-response copy built from buyer
                research.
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
                        Vague Brochure Copy
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      HIGH BOUNCE
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {copyComparison.cleverSlogans.map((point) => (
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
                  Visitors leave without knowing what you actually offer or why
                  they should act now.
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
                        Injaazh Conversion Copy
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      DECISION READY
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {copyComparison.clearCopy.map((point) => (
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
                    Clear, grounded words that turn hesitant browsers into
                    qualified demos and orders.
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
            5. 3-STEP COPY SPRINT + SIBLING CONTENT TRACKS
            ========================================================= */}
        <section
          aria-labelledby="cw-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>COPY SPRINT // 10-DAY TURNAROUND</span>
              </div>
              <h2
                id="cw-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM RESEARCH{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">CONVERSION.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {copySteps.map((s, idx) => (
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

            {/* Sibling Content Tracks Bar */}
            <div className="rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm dark:shadow-xl">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] font-bold text-[#5220C6] dark:text-[#A78BFA] mb-1.5">
                  RELATED CONTENT TRACKS
                </div>
                <h3 className="font-heading normal-case text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Extend Your Voice Into Editorial &amp; Brand Positioning
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services/content/editorial-writing"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <BookOpen aria-hidden="true" className="w-4 h-4" />
                  <span>Editorial Writing</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services/content/brand-narrative"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <Compass aria-hidden="true" className="w-4 h-4" />
                  <span>Brand Narrative</span>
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
          aria-labelledby="cw-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="copywriting-faq"
              eyebrow="DIRECT ANSWERS"
              title="COPYWRITING"
              accent="QUESTIONS."
              items={COPY_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="cw-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <FileText
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>CONVERSION COPY TEARDOWN</span>
            </div>

            <h2
              id="cw-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              SHARPEN THE{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                WORDS THAT
              </span>
              <br />
              <span className="stroke-text opacity-95">DRIVE REVENUE.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Send us your homepage or landing page URL. Within 24 hours, a
              senior conversion copywriter will send back three concrete rewrites
              you can test immediately.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Conversion Copywriting Audit — Closing CTA")}
              >
                Audit My Page Copy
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
                VoC Research Backed
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Figma-Native Delivery
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                3 A/B Hook Variants Included
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
