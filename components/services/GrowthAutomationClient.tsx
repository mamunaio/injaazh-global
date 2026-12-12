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
  BellRing,
  CheckCircle2,
  ChevronDown,
  Clock,
  Database,
  Gauge,
  Layers,
  Mail,
  Megaphone,
  MousePointerClick,
  Repeat,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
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
function AnimatedAutoCounter({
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
interface AutoMetric {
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
  icon: typeof Clock;
}

const heroMetrics: AutoMetric[] = [
  {
    id: "01",
    tag: "SPEED TO LEAD",
    from: 10,
    to: 2,
    prefix: "< ",
    suffix: " Min",
    label: "Instant Lead Routing",
    desc: "New inquiries hit your CRM, Slack, or WhatsApp with full UTM context and an instant reply before prospects cool off.",
    status: "Webhook Driven",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Clock,
  },
  {
    id: "02",
    tag: "DATA HYGIENE",
    from: 0,
    to: 100,
    suffix: "%",
    label: "CRM Attribution Sync",
    desc: "Every form submission carries campaign source, landing URL, and deal stage cleanly — no more mystery leads.",
    status: "Zero Manual Entry",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Database,
  },
  {
    id: "03",
    tag: "RETENTION LIFT",
    from: 0,
    to: 28,
    prefix: "+",
    suffix: "%",
    label: "Lifecycle LTV Impact",
    desc: "Behavior-triggered onboarding, cart recovery, and renewal flows capture revenue that one-off campaigns leave behind.",
    status: "24/7 Triggered",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Repeat,
  },
  {
    id: "04",
    tag: "RELIABILITY",
    from: 10,
    to: 0,
    label: "Silent Workflow Breaks",
    desc: "Built-in retry queues, dead-letter error alerts, and clean documentation so automations never fail silently.",
    status: "Monitored & Alerted",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: BellRing,
  },
];

// -------------------------------------------------------------
// 2. Interactive Lifecycle Playbook (Homepage Style)
// -------------------------------------------------------------
type AutoStageKey = "routing" | "nurture" | "crm" | "retention";

interface AutoPlaybook {
  id: AutoStageKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  bestFor: string[];
  accent: string;
  lightAccent: string;
  icon: typeof Workflow;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bars: { label: string; value: string; percent: number }[];
  flow: { step: string; label: string; value: string }[];
  footerNote: string;
}

const AUTO_PLAYBOOKS: Record<AutoStageKey, AutoPlaybook> = {
  routing: {
    id: "routing",
    shortLabel: "Lead Capture & Routing",
    eyebrow: "STAGE 01 // FIRST-TOUCH SPEED",
    title: "Instant Enrichment & Sales Alerts",
    summary:
      "Responding within five minutes makes prospects dramatically more likely to book. We wire your site forms, calendars, and ad lead forms directly into your CRM with instant owner assignment.",
    bestFor: ["B2B Sales Teams", "High-Ticket Services", "Multi-Rep Routing", "Paid Lead Forms"],
    accent: "#A78BFA",
    lightAccent: "#5220C6",
    icon: Zap,
    heroStatA: { value: "< 2m", label: "RESPONSE WINDOW" },
    heroStatB: { value: "100%", label: "UTM CAPTURED" },
    bars: [
      { label: "FORM-TO-CRM SYNC SPEED", value: "Real-Time Webhook", percent: 99 },
      { label: "DUPLICATE CONTACT MERGING", value: "Auto-Deduped", percent: 96 },
      { label: "SLACK / WHATSAPP ALERTS", value: "Instant Notify", percent: 98 },
      { label: "LEAD QUALIFICATION SCORING", value: "Rule-Based", percent: 94 },
    ],
    flow: [
      { step: "01", label: "CAPTURE", value: "Form + UTMs" },
      { step: "02", label: "ENRICH", value: "Company Data" },
      { step: "03", label: "ASSIGN", value: "Round-Robin" },
      { step: "04", label: "REPLY", value: "Instant Booking" },
    ],
    footerNote: "Works with HubSpot, Pipedrive, Salesforce & custom CRMs",
  },
  nurture: {
    id: "nurture",
    shortLabel: "Nurture & Lifecycle",
    eyebrow: "STAGE 02 // BEHAVIORAL EMAIL & SMS",
    title: "Action-Triggered Follow-Up Sequences",
    summary:
      "Generic weekly newsletter blasts get ignored. We build focused email and SMS flows triggered by what prospects actually do — pricing views, trial signups, abandoned carts, or missed calls.",
    bestFor: ["SaaS Onboarding", "E-Commerce Carts", "Long B2B Cycles", "Webinar Funnels"],
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Mail,
    heroStatA: { value: "24/7", label: "TRIGGERED FLOWS" },
    heroStatB: { value: "99%", label: "INBOX DELIVERY" },
    bars: [
      { label: "SPF / DKIM / DMARC HEALTH", value: "Verified Clean", percent: 100 },
      { label: "BEHAVIORAL BRANCHING", value: "Action-Driven", percent: 96 },
      { label: "ABANDONED FUNNEL RECOVERY", value: "Multi-Touch", percent: 93 },
      { label: "UNSUBSCRIBE COMPLIANCE", value: "GDPR / CAN-SPAM", percent: 100 },
    ],
    flow: [
      { step: "01", label: "EVENT", value: "User Trigger" },
      { step: "02", label: "BRANCH", value: "Intent Split" },
      { step: "03", label: "SEND", value: "Plain + Branded" },
      { step: "04", label: "STOP", value: "Goal Reached" },
    ],
    footerNote: "Sequences pause automatically the moment a prospect books or replies",
  },
  crm: {
    id: "crm",
    shortLabel: "CRM & Pipeline Ops",
    eyebrow: "STAGE 03 // SINGLE SOURCE OF TRUTH",
    title: "Automated Deal Stages & Closed-Loop Sync",
    summary:
      "Sales reps hate manual data entry, which leaves CRM dashboards half-empty. We automate contact creation, stage updates, task reminders, and offline conversion feedback back to Google & Meta Ads.",
    bestFor: ["HubSpot Ops", "Pipedrive", "Stripe Billing Sync", "Ad Attribution"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Database,
    heroStatA: { value: "0", label: "MANUAL COPY-PASTE" },
    heroStatB: { value: "Closed", label: "AD LOOP SYNC" },
    bars: [
      { label: "DEAL STAGE AUTOMATION", value: "Calendar + Stripe", percent: 97 },
      { label: "STALE DEAL REMINDERS", value: "Auto-Escalated", percent: 95 },
      { label: "OFFLINE AD CONVERSIONS", value: "Google & Meta", percent: 96 },
      { label: "REPORTING ACCURACY", value: "Single Truth", percent: 98 },
    ],
    flow: [
      { step: "01", label: "SYNC", value: "Website -> CRM" },
      { step: "02", label: "UPDATE", value: "Stage Triggers" },
      { step: "03", label: "BILL", value: "Stripe / Invoice" },
      { step: "04", label: "FEED", value: "Ad Platforms" },
    ],
    footerNote: "Keeps marketing, sales, and finance reading the exact same numbers",
  },
  retention: {
    id: "retention",
    shortLabel: "Reactivation & LTV",
    eyebrow: "STAGE 04 // COMPOUNDING REVENUE",
    title: "Win-Back, Renewal & Referral Systems",
    summary:
      "Acquiring a new customer costs 5x more than retaining or reactivating one who already trusts you. We build automated check-ins, renewal nudges, review requests, and cold-lead win-back loops.",
    bestFor: ["Subscriptions", "Repeat E-Commerce", "Retainer Services", "Cold Lead Lists"],
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Repeat,
    heroStatA: { value: "+28%", label: "REPEAT LTV LIFT" },
    heroStatB: { value: "Auto", label: "RENEWAL NUDGES" },
    bars: [
      { label: "CHURN-RISK ALERTS", value: "Usage-Based", percent: 94 },
      { label: "COLD-LEAD REACTIVATION", value: "90-Day Check-In", percent: 92 },
      { label: "POST-PURCHASE UPSELL", value: "Timed Flows", percent: 95 },
      { label: "REVIEW & REFERRAL LOOP", value: "Automated Ask", percent: 96 },
    ],
    flow: [
      { step: "01", label: "DETECT", value: "Cohort Signal" },
      { step: "02", label: "ENGAGE", value: "Value Check-In" },
      { step: "03", label: "RECOVER", value: "Offer / Call" },
      { step: "04", label: "MEASURE", value: "LTV Cohort" },
    ],
    footerNote: "Turns past leads and customers into predictable recurring revenue",
  },
};

// -------------------------------------------------------------
// 3. Unified Split Console — Workflow Deliverables
// -------------------------------------------------------------
interface AutoModule {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Workflow;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  formats: string[];
}

const autoModules: AutoModule[] = [
  {
    id: "lead-routing",
    num: "01",
    tag: "LEAD CAPTURE & ROUTING",
    title: "Real-Time Ingestion & Qualification",
    tagline: "Every website form, booking link, and ad lead routed to the right owner in seconds.",
    summary:
      "We connect your Next.js forms, Typeform, Calendly, and Meta/Google lead forms into one clean ingestion pipeline with deduplication, UTM persistence, and instant Slack or WhatsApp notifications.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Zap,
    metrics: [
      { label: "LATENCY", value: "< 5 Sec" },
      { label: "DEDUPE", value: "Auto-Matched" },
      { label: "ATTRIBUTION", value: "Full UTMs" },
    ],
    deliverables: [
      "Unified webhook ingestion from all web & ad lead sources",
      "Hidden UTM & referrer persistence across multi-page visits",
      "Territory or deal-size lead routing with instant alerts",
      "Automated confirmation email + calendar booking link",
    ],
    formats: ["n8n / Make Flows", "Webhook Specs", "UTM Schema", "Slack / WhatsApp"],
  },
  {
    id: "email-sms",
    num: "02",
    tag: "BEHAVIOR-TRIGGERED EMAIL & SMS",
    title: "Lifecycle & Nurture Flow Library",
    tagline: "Human-sounding sequences triggered by real user behavior — never robotic spam.",
    summary:
      "We write, design, and wire your core lifecycle sequences in Klaviyo, HubSpot, ActiveCampaign, or Resend — complete with authenticated sending domains (SPF/DKIM/DMARC) so messages land in Primary.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Mail,
    metrics: [
      { label: "DELIVERABILITY", value: "DMARC Ready" },
      { label: "TRIGGERS", value: "Event-Based" },
      { label: "COPY", value: "Human Written" },
    ],
    deliverables: [
      "DNS authentication check (SPF, DKIM, DMARC & custom domain)",
      "Welcome, trial-onboarding & high-intent nurture sequences",
      "Cart/checkout recovery & missed-booking follow-up flows",
      "Clean suppression rules so active deals never get promo blasts",
    ],
    formats: ["Klaviyo / HubSpot", "Copy & Templates", "DNS Auth Check", "Trigger Map"],
  },
  {
    id: "crm-ops",
    num: "03",
    tag: "CRM PIPELINE & ENRICHMENT",
    title: "Clean Pipeline Architecture & Billing Sync",
    tagline: "Automated deal stages, task creation, and closed-won revenue sync across tools.",
    summary:
      "Messy CRMs kill forecasting. We streamline your pipeline stages, sync Stripe or invoicing events automatically, and push qualified or closed-won conversions back to Google Ads and Meta CAPI.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Database,
    metrics: [
      { label: "STAGES", value: "Auto-Updated" },
      { label: "REVENUE", value: "Stripe Synced" },
      { label: "AD FEEDBACK", value: "Offline Sync" },
    ],
    deliverables: [
      "Clean CRM object, property & deal-stage standardization",
      "Automatic deal creation on calendar booking or checkout",
      "Stale-opportunity alerts and automated follow-up tasks",
      "Closed-won offline conversion sync to Google & Meta",
    ],
    formats: ["CRM Blueprint", "Stripe Sync", "Offline CAPI", "Pipeline Report"],
  },
  {
    id: "monitoring-handoff",
    num: "04",
    tag: "ERROR ALERTS & DOCUMENTATION",
    title: "Resilient Ops, Monitoring & Team Handoff",
    tagline: "Retry queues, failure alerts, and visual flow maps so your team owns the system.",
    summary:
      "The worst part of agency-built automations is a tangled web of undocumented Zaps that break silently. Every workflow we ship includes error notifications, fallback retries, and clear visual diagrams.",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: BellRing,
    metrics: [
      { label: "ALERTS", value: "Real-Time" },
      { label: "DOCS", value: "Visual Map" },
      { label: "OWNERSHIP", value: "100% Client" },
    ],
    deliverables: [
      "Dead-letter error handling & instant failure notifications",
      "Visual architecture diagram of every trigger and branch",
      "Loom video walkthroughs for marketing & sales admins",
      "30-day post-launch monitoring & edge-case tuning",
    ],
    formats: ["Error Alerts", "Flow Diagrams", "Loom SOPs", "30-Day QA"],
  },
];

// -------------------------------------------------------------
// 4. Comparison Battlecards
// -------------------------------------------------------------
const autoComparison = {
  manual: [
    "Leads sit in a shared inbox for 12+ hours while competitors call them first",
    "Sales reps manually copy-paste form entries into spreadsheets or half-empty CRMs",
    "Zero automated follow-up when a prospect ghosts after receiving a proposal",
    "Fragile one-off Zaps break silently and drop leads for weeks without anyone noticing",
  ],
  automated: [
    "Every inquiry is captured, enriched, routed, and acknowledged in under 2 minutes",
    "Clean CRM pipeline updated automatically from forms, calendars, and Stripe billing",
    "Thoughtful, behavior-triggered email/SMS sequences follow up without feeling robotic",
    "Monitored, documented workflows with instant error alerts and 100% client ownership",
  ],
};

// -------------------------------------------------------------
// 5. 3-Step Automation Sprint
// -------------------------------------------------------------
const autoSteps = [
  {
    step: "01",
    duration: "WEEK 1",
    title: "Stack & Leak Audit",
    summary:
      "We map your current forms, CRM, email platform, and sales handoffs to locate every manual bottleneck, dropped lead, and broken attribution link.",
    outputs: [
      "Current-state tool & data-flow map",
      "Lead-leak & response-time diagnosis",
      "Approved workflow logic blueprint",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    duration: "WEEKS 2–3",
    title: "Workflow, CRM & Email Build",
    summary:
      "We build and connect the webhooks, CRM rules, authenticated email sequences, and offline ad-conversion loops inside your own accounts.",
    outputs: [
      "Live lead-routing & enrichment flows",
      "Authenticated email/SMS nurture library",
      "CRM pipeline & Stripe/ad sync",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    duration: "WEEK 4",
    title: "End-to-End QA & Handoff",
    summary:
      "We run test leads through every branch, verify error alerts and unsubscribe rules, record clear admin SOPs, and monitor live runs for 30 days.",
    outputs: [
      "Full edge-case & failure-alert testing",
      "Visual flow maps & Loom SOP library",
      "30-day live monitoring & tuning",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
];

// -------------------------------------------------------------
// 6. Candid FAQs
// -------------------------------------------------------------
const AUTO_FAQS = [
  {
    q: "Which automation and CRM tools do you work with?",
    a: "We build inside the tools you already pay for — including HubSpot, Pipedrive, Salesforce, Klaviyo, ActiveCampaign, Make, n8n, Zapier, Resend, and custom Next.js API webhooks. We never force an expensive platform switch unless your current stack genuinely blocks growth.",
  },
  {
    q: "Will automated emails feel robotic or hurt our brand reputation?",
    a: "Only if they are written like generic templates. We write concise, plain-text or cleanly styled messages triggered by real user actions, authenticate your sending domain (SPF/DKIM/DMARC), and automatically pause sequences the moment a human replies or books.",
  },
  {
    q: "What happens if an API changes or a webhook fails?",
    a: "Every workflow includes retry logic and automated error notifications sent straight to Slack or email with the exact payload that failed — so leads are never silently lost.",
  },
  {
    q: "Can you clean up an existing messy HubSpot or Zapier setup?",
    a: "Yes. Half of our automation projects start by auditing tangled legacy Zaps, removing duplicate contacts, standardizing deal stages, and consolidating expensive multi-step tasks into cleaner, cheaper workflows (often cutting SaaS bills at the same time).",
  },
  {
    q: "Do we own all workflows, scripts, and templates after handoff?",
    a: "100%. Everything is built inside your own CRM, email, and automation accounts with visual flow diagrams and recorded walkthroughs so your team is never locked in.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function GrowthAutomationClient() {
  const { openModal } = useProjectModal();

  const [activePlaybook, setActivePlaybook] = useState<AutoStageKey>("routing");
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [mobileOpenModule, setMobileOpenModule] = useState<number | null>(0);

  function handleModuleSelect(idx: number) {
    setActiveModuleIndex(idx);
    setMobileOpenModule((prev) => (prev === idx ? null : idx));
  }

  const selectedPlaybook = AUTO_PLAYBOOKS[activePlaybook];
  const selectedModule = autoModules[activeModuleIndex];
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
    const count = autoModules.length;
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
          aria-labelledby="ga-hero-title"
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
                  <Workflow aria-hidden="true" className="w-3.5 h-3.5" />
                  PERFORMANCE MEDIA // TRACK 03
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  CRM, EMAIL &amp; LIFECYCLE
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="ga-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  SYSTEMS <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    THAT
                  </span>
                  <span className="stroke-text opacity-95">FOLLOW UP.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Paying to win a lead and then letting them go cold in a slow
                  inbox ruins acquisition math. We wire your forms, CRM, and
                  behavior-triggered email/SMS flows so every prospect gets
                  fast, relevant follow-up automatically.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Database
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    HubSpot &amp; Pipedrive
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Klaviyo &amp; Lifecycle
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Workflow
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    n8n, Make &amp; Webhooks
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Sub-2-Minute Lead Routing",
                "CRM Deduplication & Hygiene",
                "Behavior-Triggered Email/SMS",
                "Stripe & Pipeline Sync",
                "Offline Ad Conversion Loops",
                "Real-Time Failure Alerts",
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
              <ServiceAuditCta onClick={() => openModal("Growth Automation & CRM Audit")}>
                Audit My Growth Workflows
              </ServiceAuditCta>

              <a
                href="#automation-playbook"
                onClick={(e) => scrollToSection(e, "automation-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Inspect Lifecycle Stages</span>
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
                              className="w-5 h-5 text-[color:var(--ga-ic-light)] dark:text-[color:var(--ga-ic-dark)]"
                              style={
                                {
                                  "--ga-ic-light": metric.lightAccent,
                                  "--ga-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading normal-case text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--ga-val-light)] dark:text-[color:var(--ga-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--ga-val-light": metric.lightAccent,
                              "--ga-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedAutoCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--ga-st-light)] dark:text-[color:var(--ga-st-dark)]"
                          style={
                            {
                              "--ga-st-light": metric.lightAccent,
                              "--ga-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--ga-dot-light)] dark:bg-[var(--ga-dot-dark)]"
                            style={
                              {
                                "--ga-dot-light": metric.lightAccent,
                                "--ga-dot-dark": metric.accent,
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
            2. INTERACTIVE LIFECYCLE PLAYBOOK (HOMEPAGE STYLE)
            ========================================================= */}
        <section
          id="automation-playbook"
          aria-labelledby="ga-playbook-heading"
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
                <span>LIFECYCLE ARCHITECTURE // 04 STAGES</span>
              </div>
              <h2
                id="ga-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                AUTOMATION{" "}
                <span className="italic text-[#6324FC]">BY</span>{" "}
                <span className="stroke-text opacity-95">STAGE.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or select a lifecycle stage below to inspect the exact
                triggers, CRM rules, and reliability checks we build.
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
                  aria-label="Explore automation lifecycle stages"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(AUTO_PLAYBOOKS) as AutoStageKey[]).map((key) => {
                    const pb = AUTO_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`ga-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="ga-pb-panel"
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
              id="ga-pb-panel"
              role="tabpanel"
              aria-labelledby={`ga-pb-tab-${activePlaybook}`}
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
                        className="w-8 h-[1.5px] bg-[var(--ap-bar-light)] dark:bg-[var(--ap-bar-dark)]"
                        style={
                          {
                            "--ap-bar-light": selectedPlaybook.lightAccent,
                            "--ap-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--ap-light)] dark:text-[color:var(--ap-dark)]"
                        style={
                          {
                            "--ap-light": selectedPlaybook.lightAccent,
                            "--ap-dark": selectedPlaybook.accent,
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
                    WORKFLOW LOGIC
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedPlaybook.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--af-light)] dark:bg-[var(--af-dark)]"
                            style={
                              {
                                "--af-light": selectedPlaybook.lightAccent,
                                "--af-dark": selectedPlaybook.accent,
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
                      {/* Mobile Compact Active Stage Header */}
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
                            openModal(`Growth Automation — ${selectedPlaybook.shortLabel}`)
                          }
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Scope This Flow</span>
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
            3. UNIFIED SPLIT CONSOLE — WORKFLOW DELIVERABLES
            ========================================================= */}
        <section
          aria-labelledby="ga-modules-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    DELIVERABLES // 04 AUTOMATION MODULES
                  </span>
                </div>
                <h2
                  id="ga-modules-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  WORKFLOW{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    MODULES
                  </span>{" "}
                  <span className="stroke-text opacity-95">YOU OWN.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Clean, monitored workflows built inside your own accounts —
                documented with visual flow maps and failure alerts.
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
                  <span>01–04 // AUTOMATION MODULES</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    HOVER TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Growth automation modules"
                  onKeyDown={handleModuleKeyDown}
                  className="flex flex-col gap-2.5 flex-1"
                >
                  {autoModules.map((mod, idx) => {
                    const ModIcon = mod.icon;
                    const isSelected = idx === activeModuleIndex;
                    const isMobileOpen = mobileOpenModule === idx;

                    return (
                      <div key={mod.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`ga-mod-tab-${mod.id}`}
                          aria-selected={isSelected}
                          aria-controls="ga-mod-panel"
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
                                  onClick={() => openModal(`Growth Automation — ${mod.title}`)}
                                  className="normal-case w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation shadow-md shadow-[#6324FC]/25"
                                >
                                  <span>Audit My Growth Workflows</span>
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
                id="ga-mod-panel"
                role="tabpanel"
                aria-labelledby={`ga-mod-tab-${selectedModule.id}`}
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
                            openModal(`Growth Automation — ${selectedModule.title}`)
                          }
                          className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-md shadow-[#6324FC]/25"
                        >
                          <span>Audit My Growth Workflows</span>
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
            4. COMPARISON BATTLECARDS: MANUAL VS. CLEAN AUTOMATION
            ========================================================= */}
        <section
          aria-labelledby="ga-compare-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>THE HIDDEN LEAK AFTER LEAD CAPTURE</span>
              </div>
              <h2
                id="ga-compare-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                MANUAL INBOX{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">CLEAN OPS.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Most teams lose more revenue to slow response times and forgotten
                follow-ups than to ad costs. Here is what changes once your CRM
                and email stack work together.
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
                        Manual Follow-Up &amp; Fragile Zaps
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      DROPPED LEADS
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {autoComparison.manual.map((point) => (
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
                  Hot prospects go cold while your team spends hours on manual
                  copy-paste admin work.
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
                        Injaazh Growth Automation
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/15 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      MONITORED OPS
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {autoComparison.automated.map((point) => (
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
                    Faster lead response, cleaner CRM data, and higher customer
                    lifetime value on autopilot.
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
            5. 3-STEP AUTOMATION SPRINT + SIBLING MARKETING TRACKS
            ========================================================= */}
        <section
          aria-labelledby="ga-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>BUILD SPRINT // 4-WEEK ROLLOUT</span>
              </div>
              <h2
                id="ga-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM AUDIT{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">AUTOPILOT.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {autoSteps.map((s, idx) => (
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
                  Feed Your Automated Pipeline With PPC &amp; CRO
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
                  href="/services/marketing/conversion-optimization"
                  className="normal-case inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] hover:bg-[#6324FC] hover:!text-white border border-black/10 dark:border-white/10 hover:border-[#6324FC] font-heading text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white transition-all duration-300"
                >
                  <MousePointerClick aria-hidden="true" className="w-4 h-4" />
                  <span>Conversion Optimization</span>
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
          aria-labelledby="ga-faq-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="growth-automation-faq"
              eyebrow="DIRECT ANSWERS"
              title="AUTOMATION"
              accent="QUESTIONS."
              items={AUTO_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="ga-cta-heading"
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
              <span>CRM &amp; WORKFLOW AUDIT</span>
            </div>

            <h2
              id="ga-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              STOP LOSING{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                WARM
              </span>
              <br />
              <span className="stroke-text opacity-95">PIPELINE.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Tell us which CRM and email tools you use today. Within 24 hours,
              we will map out the highest-leverage lead routing and lifecycle
              flows to build first.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta
                onClick={() => openModal("Growth Automation & CRM Audit — Closing CTA")}
              >
                Audit My Growth Workflows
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
                Error-Monitored Flows
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Full Visual Documentation
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
