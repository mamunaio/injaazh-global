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
  Gauge,
  Layers,
  Megaphone,
  MousePointerClick,
  Repeat,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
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
function AnimatedMarketingCounter({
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
interface MarketingMetric {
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

const heroMetrics: MarketingMetric[] = [
  {
    id: "01",
    tag: "PAID EFFICIENCY",
    from: 0,
    to: 3.8,
    decimals: 1,
    suffix: "x",
    label: "Blended ROAS Focus",
    desc: "Tight negative-keyword hygiene, intent-based ad groups, and server-side conversion signals that protect margin.",
    status: "Profit-First Bidding",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: TrendingUp,
  },
  {
    id: "02",
    tag: "CAC REDUCTION",
    from: 0,
    to: 32,
    prefix: "-",
    suffix: "%",
    label: "Wasted Spend Cut",
    desc: "Eliminate broad-match bleed, weak landing pages, and unverified conversion triggers inside the first 30 days.",
    status: "First-Month Audit",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Target,
  },
  {
    id: "03",
    tag: "CONVERSION LIFT",
    from: 0,
    to: 41,
    prefix: "+",
    suffix: "%",
    label: "Landing Page Conversion",
    desc: "Fast, message-matched landing pages tested with real heatmaps and A/B experiments so every paid click works harder.",
    status: "Experiment Verified",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: MousePointerClick,
  },
  {
    id: "04",
    tag: "ATTRIBUTION",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Server-Side Signal Match",
    desc: "Clean Meta CAPI, Google Enhanced Conversions, and CRM revenue feedback so ad algorithms optimize for buyers.",
    status: "sGTM & CAPI Ready",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: BarChart3,
  },
];

// -------------------------------------------------------------
// 2. Unified Split Console — 3 Core Marketing Tracks
// -------------------------------------------------------------
interface MarketingTrack {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  href: string;
  accent: string;
  lightAccent: string;
  icon: typeof Megaphone;
  kpis: { value: string; label: string }[];
  deliverables: string[];
  stack: string[];
}

const marketingTracks: MarketingTrack[] = [
  {
    id: "ppc-campaigns",
    num: "01",
    tag: "GOOGLE, META & LINKEDIN ADS",
    title: "PPC & Paid Acquisition",
    tagline: "High-intent search, paid social, and retargeting engineered around qualified pipeline.",
    summary:
      "Most ad accounts bleed 25–40% of budget on loose match types, weak creative testing, and broken conversion events. We restructure campaigns around real unit economics and send offline CRM outcomes back to Google and Meta.",
    href: "/services/marketing/ppc-campaigns",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Megaphone,
    kpis: [
      { value: "Weekly", label: "Creative & Bid Ops" },
      { value: "CAPI", label: "Offline Sync" },
      { value: "100%", label: "Account Ownership" },
    ],
    deliverables: [
      "Full Google Ads & Meta Ads waste audit and restructure",
      "Search intent segmentation & aggressive negative lists",
      "Structured ad-creative testing sprints (static + video)",
      "Enhanced Conversions, Meta CAPI & Looker ROI dashboard",
    ],
    stack: ["Google Ads", "Meta Ads", "LinkedIn Ads", "Server-Side GTM", "Looker Studio"],
  },
  {
    id: "conversion-optimization",
    num: "02",
    tag: "LANDING PAGES & A/B TESTING",
    title: "Conversion Rate Optimization",
    tagline: "Session recordings, message-matched landing pages, and statistically clean split tests.",
    summary:
      "Doubling ad spend when your landing page converts at 1.2% is the most expensive way to grow. We inspect heatmaps, form drop-offs, and page speed, then ship cleaner copy, UX, and A/B tests that lift conversion rates.",
    href: "/services/marketing/conversion-optimization",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: MousePointerClick,
    kpis: [
      { value: "Sub-1s", label: "Landing Load" },
      { value: "A/B", label: "Tested Hypotheses" },
      { value: "+41%", label: "Avg. Page Lift" },
    ],
    deliverables: [
      "Heatmap, scroll-depth & session-recording friction audit",
      "Dedicated message-matched landing pages per ad group",
      "Checkout & multi-step lead form friction removal",
      "Prioritized A/B test backlog with clean statistical readouts",
    ],
    stack: ["Microsoft Clarity", "GA4 Funnels", "Next.js Landing Pages", "A/B Testing"],
  },
  {
    id: "growth-automation",
    num: "03",
    tag: "CRM, EMAIL & LIFECYCLE",
    title: "Growth Automation & Retention",
    tagline: "Automated lead routing, lifecycle email flows, and reactivation systems that protect LTV.",
    summary:
      "Paying to acquire a lead and then letting them go cold in an unmonitored inbox destroys ROAS. We connect your forms, CRM, and email/SMS flows so every prospect gets fast, relevant follow-up automatically.",
    href: "/services/marketing/growth-automation",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Workflow,
    kpis: [
      { value: "< 2m", label: "Lead Response" },
      { value: "24/7", label: "Lifecycle Flows" },
      { value: "CRM", label: "Revenue Synced" },
    ],
    deliverables: [
      "CRM pipeline setup & instant lead-routing automation",
      "Behavior-triggered welcome, nurture & cart-recovery flows",
      "Lead scoring & sales-alert webhooks (Slack / WhatsApp)",
      "Cohort retention & LTV reporting tied to acquisition source",
    ],
    stack: ["HubSpot", "Klaviyo", "Make / n8n", "Postmark / Resend", "CRM Webhooks"],
  },
];

// -------------------------------------------------------------
// 3. Homepage-Style Interactive Benchmark Studio
// -------------------------------------------------------------
type GrowthModeKey = "paid" | "cro" | "automation" | "leak";

interface GrowthPlaybook {
  id: GrowthModeKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Megaphone;
  flow: { step: string; label: string; value: string }[];
  baseCacLift: string;
  baseCacLabel: string;
  baseEfficiency: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const SPEND_TIERS = [
  { id: "starter", label: "$5K–$15K", caption: "Growth Spend / mo", mult: 0.94 },
  { id: "scale", label: "$15K–$50K", caption: "Scale Spend / mo", mult: 1.0 },
  { id: "enterprise", label: "$50K+", caption: "Multi-Region / mo", mult: 1.04 },
] as const;

const GROWTH_PLAYBOOKS: Record<GrowthModeKey, GrowthPlaybook> = {
  paid: {
    id: "paid",
    shortLabel: "Paid Search & Meta",
    eyebrow: "ENGINE 01 // HIGH-INTENT ACQUISITION",
    title: "Profit-Controlled Paid Media",
    summary:
      "Tightly segmented Google Search campaigns paired with systematic Meta creative sprints and server-side conversion tracking so ad platforms optimize for qualified buyers — not cheap clicks.",
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: Megaphone,
    flow: [
      { step: "01", label: "TRACK", value: "sGTM & CAPI" },
      { step: "02", label: "TARGET", value: "Intent Groups" },
      { step: "03", label: "TEST", value: "Weekly Creatives" },
      { step: "04", label: "SCALE", value: "CRM ROAS Bids" },
    ],
    baseCacLift: "3.8x",
    baseCacLabel: "BLENDED ROAS",
    baseEfficiency: 94,
    bars: [
      { label: "SEARCH TERM RELEVANCE", value: "96% Clean", percent: 96 },
      { label: "SERVER-SIDE SIGNAL MATCH", value: "9.2 / 10 EMQ", percent: 94 },
      { label: "CREATIVE TESTING CADENCE", value: "Weekly Sprints", percent: 92 },
      { label: "CRM REVENUE FEEDBACK", value: "Closed Loop", percent: 98 },
    ],
    footerNote: "100% ad account & pixel ownership stays with you",
  },
  cro: {
    id: "cro",
    shortLabel: "Landing Page CRO",
    eyebrow: "ENGINE 02 // CONVERSION MULTIPLIER",
    title: "Fast, Message-Matched Funnels",
    summary:
      "Dedicated sub-second landing pages built for each offer, paired with session recordings and clean A/B tests that turn existing paid and organic visitors into more booked calls.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: MousePointerClick,
    flow: [
      { step: "01", label: "OBSERVE", value: "Heatmaps & Clips" },
      { step: "02", label: "BUILD", value: "Fast LP Variants" },
      { step: "03", label: "SPLIT", value: "A/B Experiments" },
      { step: "04", label: "SHIP", value: "Winning Control" },
    ],
    baseCacLift: "+41%",
    baseCacLabel: "CONVERSION LIFT",
    baseEfficiency: 95,
    bars: [
      { label: "AD-TO-PAGE MESSAGE MATCH", value: "1:1 Per Offer", percent: 98 },
      { label: "MOBILE LANDING SPEED", value: "< 1.1s LCP", percent: 96 },
      { label: "FORM COMPLETION RATE", value: "Low Friction", percent: 93 },
      { label: "EXPERIMENT RIGOR", value: "95% Confidence", percent: 95 },
    ],
    footerNote: "Lifts both paid ROAS and organic lead conversion together",
  },
  automation: {
    id: "automation",
    shortLabel: "CRM & Automation",
    eyebrow: "ENGINE 03 // LIFECYCLE & LTV",
    title: "Automated Nurture & Lead Routing",
    summary:
      "Instant CRM enrichment, automated lead routing, and behavior-driven email or SMS sequences that recover abandoned signups and increase repeat customer revenue.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Repeat,
    flow: [
      { step: "01", label: "CAPTURE", value: "Enriched Forms" },
      { step: "02", label: "ROUTE", value: "Instant Alerts" },
      { step: "03", label: "NURTURE", value: "Lifecycle Flows" },
      { step: "04", label: "RETAIN", value: "LTV Expansion" },
    ],
    baseCacLift: "< 2m",
    baseCacLabel: "SPEED TO LEAD",
    baseEfficiency: 96,
    bars: [
      { label: "LEAD FOLLOW-UP SPEED", value: "Instant Trigger", percent: 99 },
      { label: "ABANDONED FUNNEL RECOVERY", value: "Multi-Touch", percent: 92 },
      { label: "CRM ATTRIBUTION HYGIENE", value: "Source + UTM", percent: 97 },
      { label: "REPEAT REVENUE SHARE", value: "+28% LTV Lift", percent: 91 },
    ],
    footerNote: "Connects cleanly with HubSpot, Klaviyo, Slack & Stripe",
  },
  leak: {
    id: "leak",
    shortLabel: "Ad-Spend Leak",
    eyebrow: "BASELINE // WHAT WE FIX FIRST",
    title: "Untracked & Unoptimized Ad Accounts",
    summary:
      "Sending cold paid traffic to a slow homepage with broken pixels, broad-match search bleed, and zero follow-up automation — burning budget while dashboards claim 'great CTR'.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "BLEED", value: "Broad-Match Waste" },
      { step: "02", label: "BOUNCE", value: "Slow Homepage" },
      { step: "03", label: "BLIND", value: "Broken Pixels" },
      { step: "04", label: "STALL", value: "Rising CAC" },
    ],
    baseCacLift: "-38%",
    baseCacLabel: "WASTED BUDGET",
    baseEfficiency: 39,
    bars: [
      { label: "SEARCH TERM RELEVANCE", value: "46% Irrelevant", percent: 46 },
      { label: "TRACKING ACCURACY", value: "38% Unmatched", percent: 38 },
      { label: "LANDING PAGE CONVERSION", value: "1.1% Baseline", percent: 28 },
      { label: "LEAD FOLLOW-UP SPEED", value: "24h+ Delay", percent: 24 },
    ],
    footerNote: "Why scaling ad spend alone fails without funnel fixes",
  },
};

// -------------------------------------------------------------
// 4. 4-Stage Growth Execution Lifecycle
// -------------------------------------------------------------
const lifecycleStages = [
  {
    id: "audit",
    step: "01",
    duration: "DAYS 1–10",
    title: "Tracking, Spend & Funnel Audit",
    summary:
      "Before spending a new dollar, we fix broken GA4/CAPI events, cut obvious wasted ad spend, and identify the biggest drop-off points on your landing pages.",
    outputs: [
      "Server-side GTM, GA4 & Meta CAPI verification",
      "Ad-account waste & search-term cleanup",
      "Heatmap & conversion friction baseline",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "build",
    step: "02",
    duration: "WEEKS 2–4",
    title: "Campaign & Landing Page Build",
    summary:
      "We launch tightly structured search and social campaigns pointed at dedicated, message-matched landing pages connected directly to your CRM.",
    outputs: [
      "Restructured Google, Meta or LinkedIn campaigns",
      "Fast, offer-specific landing pages",
      "Automated lead routing & CRM attribution",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "sprints",
    step: "03",
    duration: "MONTHS 2–3",
    title: "Creative, CRO & Lifecycle Sprints",
    summary:
      "Weekly creative iterations and disciplined landing-page A/B tests lower your cost per qualified lead while automated nurture flows convert undecided prospects.",
    outputs: [
      "Weekly ad-creative & angle testing log",
      "Live landing page & form A/B experiments",
      "Email/SMS nurture & reactivation sequences",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "scale",
    step: "04",
    duration: "ONGOING",
    title: "Profit-Controlled Scaling",
    summary:
      "Once CAC and payback windows are proven on closed-won CRM data, we systematically expand winning audiences, geos, and channels without tanking efficiency.",
    outputs: [
      "Live Looker Studio CAC, ROAS & pipeline view",
      "Offline conversion imports from closed deals",
      "Quarterly channel expansion & budget pacing",
    ],
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// 5. Comparison Battlecards
// -------------------------------------------------------------
const marketingComparison = {
  mediaBuyer: [
    "Optimizes for cheap clicks and raw lead volume that your sales team calls 'junk leads'",
    "Sends paid traffic straight to a slow generic homepage with weak message match",
    "Relies on broken browser pixels that lose 30%+ of conversion data on iOS and Safari",
    "Locks ad accounts or hides real cost-per-acquisition behind vanity impression slides",
  ],
  injaazh: [
    "Optimizes campaigns around qualified pipeline, booked demos, and real net-margin ROAS",
    "Builds fast, dedicated landing pages and runs continuous A/B tests to lift conversion rates",
    "Implements server-side GTM, Meta CAPI, and offline CRM conversion feedback cleanly",
    "100% client-owned ad accounts, transparent weekly logs, and live Looker Studio reporting",
  ],
};

// -------------------------------------------------------------
// 6. Marketing & Attribution Stack
// -------------------------------------------------------------
const marketingTooling = [
  { name: "Google & Meta Ads", role: "Search, Shopping & Paid Social" },
  { name: "Server-Side GTM", role: "First-Party Event Tracking" },
  { name: "Meta CAPI & Enhanced", role: "High-Match Signal Sync" },
  { name: "HubSpot & Klaviyo", role: "CRM & Lifecycle Automation" },
  { name: "Microsoft Clarity", role: "Heatmaps & Session Replay" },
  { name: "Next.js Landing Pages", role: "Sub-Second Conversion UX" },
  { name: "Looker Studio", role: "Live CAC & ROAS Telemetry" },
  { name: "Make / n8n Webhooks", role: "Instant Lead Routing" },
];

// -------------------------------------------------------------
// 7. Candid FAQs
// -------------------------------------------------------------
const MARKETING_FAQS = [
  {
    q: "What monthly ad budget do we need before working with Injaazh?",
    a: "We work best with teams spending at least $3,000 to $5,000+ per month on paid media (or planning to scale there) so there is enough conversion volume for reliable A/B testing and algorithm learning. For smaller budgets, we focus first on landing-page CRO and tracking hygiene.",
  },
  {
    q: "Do we keep full ownership of our Google Ads, Meta Ads, and CRM accounts?",
    a: "Always. Every campaign, audience, pixel, landing page, and automation workflow lives inside your own accounts. You never lose historical data or assets.",
  },
  {
    q: "How do you prevent 'cheap leads' that never close?",
    a: "We pass actual CRM stages (qualified lead, booked call, closed-won deal) back to Google Ads and Meta via offline conversions and server-side CAPI. That trains the bidding algorithms to find buyers like your best customers instead of bots or tire-kickers.",
  },
  {
    q: "Do you also design the ad creatives and landing pages?",
    a: "Yes. Because our performance marketers sit alongside our UI/UX designers, motion artists, and Next.js developers, we produce the static/video ad variants and sub-second landing pages in-house without waiting weeks on external vendors.",
  },
  {
    q: "Should we start with PPC, CRO, or Growth Automation?",
    a: "If you already have steady traffic that under-converts, start with CRO. If your offer converts well and you need immediate pipeline, start with PPC + clean tracking. If leads are slipping through the cracks after form submission, start with Growth Automation.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function MarketingClient() {
  const { openModal } = useProjectModal();

  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [mobileOpenTrack, setMobileOpenTrack] = useState<number | null>(0);
  const [activePlaybook, setActivePlaybook] = useState<GrowthModeKey>("paid");
  const [spendTierIdx, setSpendTierIdx] = useState(1);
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

  const selectedTrack = marketingTracks[activeTrackIndex];
  const SelectedTrackIcon = selectedTrack.icon;
  const selectedPlaybook = GROWTH_PLAYBOOKS[activePlaybook];
  const selectedSpendTier = SPEND_TIERS[spendTierIdx];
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
    const count = marketingTracks.length;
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

  const adjustedEfficiencyScore = Math.min(
    100,
    Math.round(selectedPlaybook.baseEfficiency * selectedSpendTier.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="mkt-hero-title"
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
                  <Megaphone aria-hidden="true" className="w-3.5 h-3.5" />
                  SERVICE PILLAR 04 // MARKETING
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  PAID MEDIA, CRO &amp; AUTOMATION
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="mkt-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  DEMAND <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    THAT
                  </span>
                  <span className="stroke-text opacity-95">CONVERTS.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Buying clicks is easy — turning ad spend into profitable
                  pipeline takes clean tracking, fast landing pages, and
                  automated follow-up. We run Google &amp; Meta Ads, CRO
                  experiments, and CRM automation under one roof.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Megaphone
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Google &amp; Meta Ads
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MousePointerClick
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Landing Page CRO
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Workflow
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    CRM &amp; Lifecycle
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Google Search & Shopping",
                "Meta & LinkedIn Paid Social",
                "Server-Side GTM & CAPI",
                "Sub-Second Landing Pages",
                "A/B Split Testing",
                "CRM & Email Automation",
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
              <ServiceAuditCta onClick={() => openModal("Performance Marketing & Funnel Audit")}>
                Audit My Growth Funnel
              </ServiceAuditCta>

              <a
                href="#marketing-tracks"
                onClick={(e) => scrollToSection(e, "marketing-tracks")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore 3 Growth Tracks</span>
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
                              className="w-5 h-5 text-[color:var(--mk-ic-light)] dark:text-[color:var(--mk-ic-dark)]"
                              style={
                                {
                                  "--mk-ic-light": metric.lightAccent,
                                  "--mk-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--mk-val-light)] dark:text-[color:var(--mk-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--mk-val-light": metric.lightAccent,
                              "--mk-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedMarketingCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--mk-st-light)] dark:text-[color:var(--mk-st-dark)]"
                          style={
                            {
                              "--mk-st-light": metric.lightAccent,
                              "--mk-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--mk-dot-light)] dark:bg-[var(--mk-dot-dark)]"
                            style={
                              {
                                "--mk-dot-light": metric.lightAccent,
                                "--mk-dot-dark": metric.accent,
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
            2. UNIFIED SPLIT CONSOLE — OUR 3 CORE GROWTH TRACKS
            ========================================================= */}
        <section
          id="marketing-tracks"
          aria-labelledby="mkt-tracks-heading"
          className="relative w-full py-16 md:py-24 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    SPECIALIZED GROWTH DIVISIONS
                  </span>
                </div>
                <h2
                  id="mkt-tracks-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR 3 CORE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    GROWTH
                  </span>{" "}
                  <span className="stroke-text opacity-95">TRACKS.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Hover or select a track below to inspect its KPIs, deliverables,
                and stack — or open its full service specification.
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
                  <span>01–03 // GROWTH TRACKS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    HOVER TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Marketing service tracks"
                  onKeyDown={handleTrackKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {marketingTracks.map((track, idx) => {
                    const TrackIcon = track.icon;
                    const isSelected = idx === activeTrackIndex;
                    const isMobileOpen = mobileOpenTrack === idx;

                    return (
                      <div key={track.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`mkt-track-tab-${track.id}`}
                          aria-selected={isSelected}
                          aria-controls="mkt-track-panel"
                          aria-expanded={isMobileOpen}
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
                                  className="w-4 h-4 text-[color:var(--mt-light)] dark:text-[color:var(--mt-dark)]"
                                  style={
                                    {
                                      "--mt-light": isSelected ? track.lightAccent : "#52525b",
                                      "--mt-dark": isSelected ? track.accent : "#a1a1aa",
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

                        {/* Mobile & Tablet (< lg): Inline Expanded Track Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-track-${track.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl -mt-px bg-white dark:bg-[#11111A] border-x border-b border-black/15 dark:border-white/15 shadow-sm"
                            >
                              <div className="px-4 sm:px-5 pb-5 pt-4 space-y-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                                <div className="grid grid-cols-3 gap-2">
                                  {track.kpis.map((kpi) => (
                                    <div
                                      key={kpi.label}
                                      className="rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.08] px-2.5 py-2.5"
                                    >
                                      <div
                                        className="font-heading normal-case text-base font-bold text-[color:var(--m-tr-light)] dark:text-[color:var(--m-tr-dark)] leading-none"
                                        style={
                                          {
                                            "--m-tr-light": track.lightAccent,
                                            "--m-tr-dark": track.accent,
                                          } as CSSProperties
                                        }
                                      >
                                        {kpi.value}
                                      </div>
                                      <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 dark:text-white/50 mt-1 truncate">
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
                                      className="px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-white/75 normal-case"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>

                                <Link
                                  href={track.href}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors shadow-md shadow-[#6324FC]/25"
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
                id="mkt-track-panel"
                role="tabpanel"
                aria-labelledby={`mkt-track-tab-${selectedTrack.id}`}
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
            3. HOMEPAGE-STYLE PAID & FUNNEL BENCHMARK STUDIO
            ========================================================= */}
        <section
          aria-labelledby="mkt-studio-heading"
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
                <span>FULL-FUNNEL PERFORMANCE BENCHMARK</span>
              </div>
              <h2
                id="mkt-studio-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                PAID &amp; FUNNEL{" "}
                <span className="italic text-[#6324FC]">BENCHMARK</span>{" "}
                <span className="stroke-text opacity-95">STUDIO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover between growth engines and monthly ad-spend tiers to see
                how clean tracking, CRO, and automation protect margin.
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
                  aria-label="Compare growth engines"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(GROWTH_PLAYBOOKS) as GrowthModeKey[]).map((key) => {
                    const pb = GROWTH_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;
                    const isLeakKey = key === "leak";

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`mkt-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="mkt-pb-panel"
                        onClick={() => setActivePlaybook(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePlaybook(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-3 sm:px-6 rounded-xl sm:rounded-full font-heading text-xs sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? isLeakKey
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
              id="mkt-pb-panel"
              role="tabpanel"
              aria-labelledby={`mkt-pb-tab-${activePlaybook}`}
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
                        className="w-8 h-[1.5px] bg-[var(--gp-bar-light)] dark:bg-[var(--gp-bar-dark)]"
                        style={
                          {
                            "--gp-bar-light": selectedPlaybook.lightAccent,
                            "--gp-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--gp-light)] dark:text-[color:var(--gp-dark)]"
                        style={
                          {
                            "--gp-light": selectedPlaybook.lightAccent,
                            "--gp-dark": selectedPlaybook.accent,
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

                {/* Monthly Spend Scale Selector (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    <span>MONTHLY AD SPEND TIER</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA]">
                      {selectedSpendTier.caption}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {SPEND_TIERS.map((tier, idx) => {
                      const active = idx === spendTierIdx;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setSpendTierIdx(idx);
                          }}
                          onClick={() => setSpendTierIdx(idx)}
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
                            {tier.label}
                          </div>
                          <div
                            className={`font-mono text-[10px] uppercase tracking-wider mt-1 ${
                              active ? "text-white/85" : "text-neutral-500 dark:text-white/45"
                            }`}
                            style={active ? { color: "rgba(255,255,255,0.85)" } : undefined}
                          >
                            {tier.caption}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4-Node Funnel Pipeline Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    EXECUTION PIPELINE
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--gf-light)] dark:bg-[var(--gf-dark)]"
                            style={
                              {
                                "--gf-light": selectedPlaybook.lightAccent,
                                "--gf-dark": selectedPlaybook.accent,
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
                      {/* Mobile Compact Active Engine Header */}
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
                          {selectedSpendTier.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedPlaybook.baseCacLift}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedPlaybook.baseCacLabel}
                          </div>
                        </div>
                        <div>
                          <div className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {adjustedEfficiencyScore}
                            <span className="text-xl text-neutral-400 dark:text-white/40">
                              /100
                            </span>
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            FUNNEL EFFICIENCY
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

                      {/* Mobile Inline Spend Tier Toggle */}
                      <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/[0.08]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                            MONTHLY AD SPEND
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA]">
                            {selectedSpendTier.caption}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {SPEND_TIERS.map((tier, idx) => {
                            const active = idx === spendTierIdx;
                            return (
                              <button
                                key={`m-${tier.id}`}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setSpendTierIdx(idx)}
                                className={`normal-case py-2 px-2 rounded-xl border text-center transition-all duration-200 cursor-pointer touch-manipulation ${
                                  active
                                    ? "bg-[#6324FC] border-[#6324FC] shadow-sm"
                                    : "bg-[#F5F5F0]/80 dark:bg-white/[0.04] border-black/10 dark:border-white/[0.08]"
                                }`}
                              >
                                <span
                                  className={`block font-heading text-xs font-bold tabular-nums ${
                                    active ? "text-white" : "text-neutral-900 dark:text-white"
                                  }`}
                                  style={active ? { color: "#ffffff" } : undefined}
                                >
                                  {tier.label}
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
                            openModal(`Marketing Audit — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Audit My Funnel</span>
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
            4. 4-STAGE GROWTH EXECUTION LIFECYCLE
            ========================================================= */}
        <section
          aria-labelledby="mkt-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>EXECUTION CADENCE // 04 PHASES</span>
              </div>
              <h2
                id="mkt-lifecycle-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                HOW WE{" "}
                <span className="italic text-[#6324FC]">SCALE</span>{" "}
                <span className="stroke-text opacity-95">PIPELINE.</span>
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
            5. COMPARISON BATTLECARDS: MEDIA BUYER VS. FULL-FUNNEL
            ========================================================= */}
        <section
          aria-labelledby="mkt-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>WHY AD ACCOUNTS PLATEAU</span>
              </div>
              <h2
                id="mkt-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                CLICK BUYING{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">FULL-FUNNEL.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Treating ads, landing pages, tracking, and CRM follow-up as four
                separate silos is why acquisition costs climb every quarter.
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
                        Siloed Media Buying Agency
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      RISING CAC
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {marketingComparison.mediaBuyer.map((point) => (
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
                  Ad dashboards look busy while cost-per-qualified-customer
                  quietly eats your margin.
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
                        Injaazh Full-Funnel Growth
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      MARGIN FIRST
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {marketingComparison.injaazh.map((point) => (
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
                    Paid media, landing pages, tracking, and CRM working as one
                    accountable revenue engine.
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
            6. MARKETING & ATTRIBUTION STACK
            ========================================================= */}
        <section
          aria-labelledby="mkt-stack-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-3">
                  ATTRIBUTION &amp; AUTOMATION
                </div>
                <h2
                  id="mkt-stack-heading"
                  className="font-heading text-3xl sm:text-5xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR GROWTH{" "}
                  <span className="italic text-[#6324FC]">STACK.</span>
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/65 max-w-md">
                Clean first-party tracking, fast landing-page engineering, and
                automated CRM workflows wired together cleanly.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {marketingTooling.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-2xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 transition-all duration-300 hover:border-[#6324FC]/45 motion-safe:hover:-translate-y-1 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <BarChart3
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
            7. CANDID MARKETING FAQ
            ========================================================= */}
        <section
          aria-labelledby="mkt-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="marketing-faq"
              eyebrow="DIRECT ANSWERS"
              title="MARKETING"
              accent="QUESTIONS."
              items={MARKETING_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            8. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="mkt-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <Layers
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>FULL-FUNNEL PERFORMANCE AUDIT</span>
            </div>

            <h2
              id="mkt-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              STOP LEAKING{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                PAID
              </span>
              <br />
              <span className="stroke-text opacity-95">ACQUISITION.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your website and current channels. Within 24 hours, a senior
              growth lead will flag wasted ad spend, tracking gaps, and the
              fastest landing-page wins to improve your CAC.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Performance Marketing & Funnel Audit — Closing CTA")}
              >
                Audit My Growth Funnel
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
                100% Account Ownership
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Server-Side Tracking
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Weekly Creative &amp; CRO Sprints
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
