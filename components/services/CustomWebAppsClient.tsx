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
  Boxes,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Gauge,
  Layers,
  Lock,
  Radio,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Workflow,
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
function AnimatedAppCounter({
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
// Hero Telemetry Data
// -------------------------------------------------------------
interface AppMetric {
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

const heroMetrics: readonly AppMetric[] = [
  {
    id: "01",
    tag: "RELIABILITY",
    from: 0,
    to: 99.99,
    decimals: 2,
    suffix: "%",
    label: "Target App Uptime",
    desc: "Containerized deployments with health checks, backups, and automatic failover.",
    status: "Production Hardened",
    icon: ShieldCheck,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "02",
    tag: "API SPEED",
    from: 0,
    to: 80,
    prefix: "<",
    suffix: "ms",
    label: "Median API Latency",
    desc: "Indexed PostgreSQL queries paired with Redis caching on hot dashboard reads.",
    status: "Low-Latency Data",
    icon: Zap,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    tag: "OWNERSHIP",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Source & IP Rights",
    desc: "Every repository, schema migration, and Docker config lives in your org account.",
    status: "Zero Vendor Lock-In",
    icon: Lock,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "04",
    tag: "VELOCITY",
    from: 0,
    to: 6,
    suffix: " wks",
    label: "First Usable Beta",
    desc: "Core workflows pushed to staging early so real users can test before full rollout.",
    status: "Weekly Staging Drops",
    icon: Gauge,
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// Interactive Product Playbook (Homepage DigitalExperience Style)
// -------------------------------------------------------------
type AppTrackKey = "SAAS" | "PORTALS" | "INTERNAL" | "REALTIME";

interface AppTrackSpec {
  id: AppTrackKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  icon: typeof Boxes;
  accent: string;
  lightAccent: string;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bestFor: readonly string[];
  bars: readonly { label: string; value: string; percent: number }[];
  flow: readonly { step: string; label: string; value: string }[];
  footerNote: string;
}

const APP_PLAYBOOKS: Record<AppTrackKey, AppTrackSpec> = {
  SAAS: {
    id: "SAAS",
    shortLabel: "Multi-Tenant SaaS",
    eyebrow: "TRACK 01 // COMMERCIAL SOFTWARE",
    title: "Multi-Tenant SaaS Products Built to Scale",
    summary:
      "Shipping a SaaS product takes more than screens — it needs clean tenant isolation, organization invites, role permissions, and reliable Stripe subscriptions from day one so you are not rewriting auth six months after launch.",
    icon: Boxes,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    heroStatA: { value: "RLS", label: "TENANT ISOLATION" },
    heroStatB: { value: "RBAC", label: "ORG PERMISSIONS" },
    bestFor: ["B2B SaaS MVPs", "Usage & Seat Billing", "Enterprise SSO / SAML"],
    bars: [
      { label: "DATA ISOLATION BOUNDARY", value: "Row-Level", percent: 99 },
      { label: "BILLING & WEBHOOK SYNC", value: "Stripe Native", percent: 96 },
      { label: "API TYPE SAFETY", value: "End-to-End TS", percent: 98 },
      { label: "AUDIT LOG COVERAGE", value: "Every Mutation", percent: 94 },
    ],
    flow: [
      { step: "01", label: "Auth", value: "Org & Role Gate" },
      { step: "02", label: "App API", value: "Typed Services" },
      { step: "03", label: "Billing", value: "Stripe Sync" },
      { step: "04", label: "Data", value: "Isolated Postgres" },
    ],
    footerNote: "Clean schema migrations and full CI test suites ready for your team",
  },
  PORTALS: {
    id: "PORTALS",
    shortLabel: "Client Portals",
    eyebrow: "TRACK 02 // CUSTOMER EXPERIENCE",
    title: "Self-Serve Client Portals & Dashboards",
    summary:
      "Stop emailing spreadsheets and PDF invoices back and forth. We build branded portals where your customers log in, track project or order status, approve quotes, download files, and pay invoices in one place.",
    icon: Users,
    accent: "#00E5FF",
    lightAccent: "#087889",
    heroStatA: { value: "24/7", label: "SELF-SERVE ACCESS" },
    heroStatB: { value: "Signed", label: "FILE VAULT URLS" },
    bestFor: ["B2B Service Firms", "Logistics & Supply Chain", "Financial & Healthcare Ops"],
    bars: [
      { label: "SUPPORT TICKET REDUCTION", value: "Self-Serve UI", percent: 93 },
      { label: "DOCUMENT ACCESS SECURITY", value: "Expiring URLs", percent: 98 },
      { label: "MOBILE USABILITY", value: "Responsive App", percent: 95 },
      { label: "CRM / ERP DATA SYNC", value: "Two-Way API", percent: 94 },
    ],
    flow: [
      { step: "01", label: "Portal", value: "Branded Login" },
      { step: "02", label: "Sync", value: "CRM / ERP Bridge" },
      { step: "03", label: "Actions", value: "Approvals & Pay" },
      { step: "04", label: "Notify", value: "Email & Alerts" },
    ],
    footerNote: "Connects cleanly with HubSpot, Salesforce, Xero, QuickBooks, or custom ERPs",
  },
  INTERNAL: {
    id: "INTERNAL",
    shortLabel: "Internal Ops & ERP",
    eyebrow: "TRACK 03 // WORKFLOW AUTOMATION",
    title: "Internal Tools That Replace Broken Spreadsheets",
    summary:
      "When operations outgrow Airtable and shared sheets, manual copy-pasting causes costly mistakes. We design focused internal apps for inventory, dispatching, approvals, and reporting tailored around how your staff actually work.",
    icon: Workflow,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    heroStatA: { value: "Custom", label: "APPROVAL FLOWS" },
    heroStatB: { value: "Zero", label: "PER-SEAT BLOAT" },
    bestFor: ["Inventory & Dispatch", "Finance & Approvals", "Multi-Branch Operations"],
    bars: [
      { label: "MANUAL ENTRY ELIMINATED", value: "Automated Sync", percent: 95 },
      { label: "ROLE-BASED APPROVALS", value: "Audit Trail", percent: 97 },
      { label: "CSV / PDF EXPORT SPEED", value: "Background Jobs", percent: 92 },
      { label: "TRAINING CURVE", value: "Built for Staff", percent: 96 },
    ],
    flow: [
      { step: "01", label: "Input", value: "Validated Forms" },
      { step: "02", label: "Queue", value: "Async Workers" },
      { step: "03", label: "Approve", value: "Role Workflows" },
      { step: "04", label: "Report", value: "Live Ops Metrics" },
    ],
    footerNote: "No recurring per-seat SaaS fees as your internal team grows",
  },
  REALTIME: {
    id: "REALTIME",
    shortLabel: "APIs & Real-Time",
    eyebrow: "TRACK 04 // LIVE DATA SYSTEMS",
    title: "Real-Time Streams, Queues & System Integrations",
    summary:
      "Some workflows cannot wait for a manual page refresh. We engineer WebSocket / SSE channels for live status boards, idempotent background queues for heavy jobs, and resilient API bridges between tools that refuse to talk to each other.",
    icon: Radio,
    accent: "#F59E0B",
    lightAccent: "#985600",
    heroStatA: { value: "<50ms", label: "EVENT FAN-OUT" },
    heroStatB: { value: "Retry", label: "DEAD-LETTER QUEUE" },
    bestFor: ["Live Ops Dashboards", "Webhook Pipelines", "Legacy API Bridges"],
    bars: [
      { label: "LIVE EVENT DELIVERY", value: "WebSocket / SSE", percent: 97 },
      { label: "WEBHOOK RELIABILITY", value: "Idempotent Jobs", percent: 98 },
      { label: "CACHE HIT EFFICIENCY", value: "Redis Pub/Sub", percent: 95 },
      { label: "FAILURE OBSERVABILITY", value: "Structured Logs", percent: 96 },
    ],
    flow: [
      { step: "01", label: "Event", value: "Webhook / Trigger" },
      { step: "02", label: "Queue", value: "BullMQ / Redis" },
      { step: "03", label: "Stream", value: "Live Socket Push" },
      { step: "04", label: "Store", value: "Indexed History" },
    ],
    footerNote: "Automatic retries and alerting so silent webhook failures never slip through",
  },
};

// -------------------------------------------------------------
// Unified Split Console: 4 Core Software Layers
// -------------------------------------------------------------
const softwareLayers = [
  {
    id: "01",
    badge: "LAYER 01 // DATA & TENANCY",
    title: "Database Design, Auth & Multi-Tenancy",
    tagline: "Relational schemas and strict permission checks on every query",
    keyMetric: "Postgres + RLS",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Database,
    benchmarks: [
      { value: "ACID", label: "PostgreSQL Core" },
      { value: "RLS + RBAC", label: "Access Control" },
      { value: "Versioned", label: "SQL Migrations" },
    ],
    description:
      "A sloppy database schema slows down every feature you try to add later. We model your entities cleanly in PostgreSQL, enforce tenant and role boundaries in code and at the database level, and manage every schema change through tracked migrations.",
    deliverables: [
      "Normalized PostgreSQL schema with proper composite indexes",
      "Organization workspaces, team invites, and granular RBAC roles",
      "Automated database backups and point-in-time recovery setup",
      "Audit logs recording who changed sensitive records and when",
    ],
    tools: ["PostgreSQL", "Prisma / Drizzle", "Supabase", "Auth.js / Clerk", "Zod"],
  },
  {
    id: "02",
    badge: "LAYER 02 // BACKEND & APIS",
    title: "Typed APIs, Background Jobs & Integrations",
    tagline: "Predictable endpoints, webhook retries, and clean third-party syncs",
    keyMetric: "tRPC / REST",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Server,
    benchmarks: [
      { value: "Type-Safe", label: "Shared Contracts" },
      { value: "Queued", label: "Heavy Jobs Async" },
      { value: "Rate-Limited", label: "Abuse Protection" },
    ],
    description:
      "We keep request paths fast by offloading PDF generation, bulk imports, email sends, and third-party API syncs into background worker queues. Every endpoint validates input strictly and returns clear, documented error codes.",
    deliverables: [
      "Type-safe REST, GraphQL, or tRPC API layer with OpenAPI docs",
      "Redis-backed job queues for emails, exports, and webhook retries",
      "Stripe billing, invoicing, and metered usage webhook handlers",
      "Clean adapter modules for CRM, ERP, Slack, and accounting APIs",
    ],
    tools: ["Node.js", "TypeScript", "tRPC / REST", "Redis / BullMQ", "Stripe API"],
  },
  {
    id: "03",
    badge: "LAYER 03 // INTERFACE",
    title: "Fast Dashboards, Tables & Interactive UX",
    tagline: "Responsive data-heavy screens that never freeze on large datasets",
    keyMetric: "60fps UI",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Layers,
    benchmarks: [
      { value: "Server", label: "Filtered Tables" },
      { value: "Optimistic", label: "Instant Edits" },
      { value: "Accessible", label: "Keyboard First" },
    ],
    description:
      "Business software gets used for hours every day — sluggish tables and clunky forms frustrate users fast. We build clean React interfaces with server-side pagination, keyboard shortcuts, optimistic updates, and clear loading or empty states.",
    deliverables: [
      "Reusable component library with light & dark mode support",
      "Server-paginated, sortable, filterable data tables & CSV exports",
      "Multi-step forms with inline validation and draft persistence",
      "Real-time charts, activity feeds, and notification centers",
    ],
    tools: ["Next.js 16", "React 19", "TanStack Table", "Tailwind CSS", "Playwright"],
  },
  {
    id: "04",
    badge: "LAYER 04 // CLOUD & OPS",
    title: "Docker, AWS Deployment & Observability",
    tagline: "Reproducible environments, live alerts, and clean team handoff",
    keyMetric: "CI/CD Ready",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: ShieldCheck,
    benchmarks: [
      { value: "Docker", label: "Portable Builds" },
      { value: "Sentry", label: "Error Tracking" },
      { value: "Zero-Down", label: "Rolling Deploys" },
    ],
    description:
      "We set up clean staging and production environments in your own cloud account (AWS, GCP, Vercel, or DigitalOcean), wire structured logging and uptime alerts, and hand over readable runbooks so your developers can operate everything confidently.",
    deliverables: [
      "Dockerfile & CI/CD pipelines with automated lint, typecheck & tests",
      "Isolated staging and production environments with secret management",
      "Sentry error tracking, health endpoints, and uptime alerts",
      "Architecture overview and onboarding runbook for your internal devs",
    ],
    tools: ["Docker", "AWS ECS / RDS", "GitHub Actions", "Sentry", "Vercel"],
  },
] as const;

// -------------------------------------------------------------
// Honest Buy vs. Build Decision Guide
// -------------------------------------------------------------
const buyVsBuild = {
  useExisting: [
    "Your workflow matches a standard off-the-shelf SaaS tool out of the box",
    "You only need basic forms, CRM tracking, or simple reporting for a small team",
    "You do not have budget set aside for ongoing hosting and maintenance",
    "Speed to test an idea this week matters more than deep customization",
  ],
  buildCustom: [
    "Your core product IS the software — a commercial SaaS or customer-facing portal",
    "Teams waste hours every week patching together spreadsheets and 6 disconnected tools",
    "Per-seat SaaS licensing costs are scaling faster than your margins",
    "You need strict data ownership, custom approval rules, or deep ERP/API sync",
  ],
} as const;

// -------------------------------------------------------------
// 3-Step Product Lifecycle Workflow
// -------------------------------------------------------------
const productSteps = [
  {
    step: "01",
    timeframe: "Weeks 1 – 2",
    title: "Workflow Spec, Schema & Prototype",
    desc: "We map every user role, edge case, and external integration first. We draw the data model and clickable wireframes so your stakeholders validate the workflow before engineering locks in.",
    deliverables: ["Functional & Technical Spec", "PostgreSQL ERD & Roles Map", "Clickable UI Wireframes"],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "02",
    timeframe: "Weeks 3 – 8",
    title: "Weekly Sprints & Staging Releases",
    desc: "We build the core database, APIs, auth, and user screens in prioritized milestones. Every Friday you get a working staging build to test real flows, give feedback, and keep scope tight.",
    deliverables: ["Weekly Live Staging Builds", "Automated API & E2E Tests", "Third-Party & Billing Hooks"],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "03",
    timeframe: "Weeks 9 – 10",
    title: "Security QA, Launch & Team Handoff",
    desc: "We run load and permission checks, migrate any legacy data cleanly, deploy to your cloud account with live monitoring, and run a full codebase walkthrough with your internal team.",
    deliverables: ["Permission & Load Verification", "Production Cloud Deployment", "Codebase & Ops Runbook"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
] as const;

// -------------------------------------------------------------
// Honest Product Engineering FAQs
// -------------------------------------------------------------
const customAppFaqs = [
  {
    q: "How long does it take to build a custom web app or SaaS MVP?",
    a: "A focused internal tool, client portal, or first-release SaaS MVP typically reaches a usable beta in 6 to 8 weeks and full production launch in 8 to 12 weeks. Larger multi-module ERP or regulated platforms are scoped into clear 4-week release phases.",
  },
  {
    q: "Who owns the source code, database schema, and cloud infrastructure?",
    a: "You own 100% of the custom codebase and IP. We develop directly inside your GitHub or GitLab organization and deploy to your own AWS, Vercel, or cloud accounts so there is zero vendor lock-in.",
  },
  {
    q: "Can you take over or modernize an existing legacy codebase?",
    a: "Yes. We start with a short codebase audit to inspect dependencies, database queries, auth patterns, and test coverage — then tell you honestly whether incremental refactoring or a staged rewrite is the smarter use of budget.",
  },
  {
    q: "What tech stack do you typically recommend for custom web apps?",
    a: "For most products, TypeScript end-to-end with Next.js, Node.js, PostgreSQL, and Redis gives the best balance of speed, hiring availability, and long-term maintainability. When Python or Go fits a specific data or AI workload better, we integrate those cleanly as dedicated services.",
  },
  {
    q: "How do maintenance and new features work after launch?",
    a: "Every build includes a post-launch stabilization window for bug fixes and monitoring. After that, you can either hand the repo completely to your internal developers or keep a flexible monthly engineering pod for ongoing features and upgrades.",
  },
] as const;

// -------------------------------------------------------------
// Main Component
// -------------------------------------------------------------
export default function CustomWebAppsClient() {
  const { openModal } = useProjectModal();
  const [activeTrack, setActiveTrack] = useState<AppTrackKey>("SAAS");
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [mobileOpenLayer, setMobileOpenLayer] = useState<number | null>(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  function handleLayerSelect(idx: number) {
    setActiveLayer(idx);
    setMobileOpenLayer((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  const selectedTrack = APP_PLAYBOOKS[activeTrack];
  const selectedLayer = softwareLayers[activeLayer];
  const SelectedLayerIcon = selectedLayer.icon;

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

  function handleLayerKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % softwareLayers.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + softwareLayers.length) % softwareLayers.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = softwareLayers.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveLayer(nextIdx);
      const nextEl = document.getElementById(`cwa-layer-tab-${softwareLayers[nextIdx].id}`);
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
          aria-labelledby="cwa-hero-title"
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
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,255,163,0.10)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Top Navigation Breadcrumb & Track Badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <ServiceBackLink href="/services/web-dev" label="Back to Web Engineering" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Code2 aria-hidden="true" className="w-3.5 h-3.5" />
                  WEB ENGINEERING // TRACK 03
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  SAAS &amp; CLOUD SOFTWARE
                </span>
              </div>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="cwa-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  CUSTOM <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    WEB APPS
                  </span>
                  <span className="stroke-text opacity-95">&amp; SAAS.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  When off-the-shelf tools force your team into clunky
                  workarounds, we build custom web software — from multi-tenant
                  SaaS products and client portals to internal ops dashboards
                  and resilient API bridges.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Boxes
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Multi-Tenant SaaS
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Database
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    PostgreSQL &amp; Redis
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    RBAC &amp; Audit Logs
                  </span>
                </div>
              </div>
            </div>

            {/* Scope Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Multi-Tenant SaaS MVPs",
                "Customer & B2B Portals",
                "Internal Ops & ERP Tools",
                "Real-Time Dashboards",
                "REST, GraphQL & tRPC APIs",
                "Docker & AWS Cloud Setup",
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

            {/* Hero Action Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <ServiceAuditCta onClick={() => openModal()}>
                Scope Your Web App
              </ServiceAuditCta>

              <a
                href="#software-playbook"
                onClick={(e) => scrollToSection(e, "software-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore What We Build</span>
                <ArrowDown aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card Telemetry Strip with Animated Counters */}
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
                          className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--cw-val-light)] dark:text-[color:var(--cw-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--cw-val-light": metric.lightAccent,
                              "--cw-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedAppCounter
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
            2. INTERACTIVE SOFTWARE PLAYBOOK (HOMEPAGE SIGNATURE STYLE)
            ========================================================= */}
        <section
          id="software-playbook"
          aria-labelledby="cwa-playbook-heading"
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
                <span>PRODUCT ENGINEERING TRACKS</span>
              </div>
              <h2
                id="cwa-playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                SOFTWARE{" "}
                <span className="italic text-[#6324FC]">SYSTEMS</span>{" "}
                <span className="stroke-text opacity-95">WE SHIP.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or select a product category below to see how we structure
                permissions, data layers, background jobs, and live updates.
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
                  aria-label="Explore custom web app tracks"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(APP_PLAYBOOKS) as AppTrackKey[]).map((key) => {
                    const pb = APP_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activeTrack === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`cwa-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="cwa-pb-panel"
                        onClick={() => setActiveTrack(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActiveTrack(key);
                        }}
                        className={`normal-case relative z-20 min-h-11 py-2.5 sm:py-3 px-2.5 sm:px-6 rounded-xl sm:rounded-full font-heading text-[11px] sm:text-sm tracking-wide sm:tracking-wider font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isSelected
                            ? "bg-[#6324FC] text-white shadow-md shadow-[#6324FC]/30"
                            : "bg-black/[0.025] sm:bg-transparent dark:bg-white/[0.03] sm:dark:bg-transparent text-neutral-700 dark:text-white/65 hover:text-neutral-900 dark:hover:text-white"
                        }`}
                      >
                        <span
                          className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 min-w-0"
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
                          <span className="truncate">{pb.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2-Column Cinematic Split (Mobile: Telemetry Card FIRST so changes are visible immediately on tap) */}
            <div
              id="cwa-pb-panel"
              role="tabpanel"
              aria-labelledby={`cwa-pb-tab-${activeTrack}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Left 6 Columns */}
              <div className="order-2 lg:order-1 lg:col-span-6 space-y-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedTrack.id}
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
                            "--cp-bar-light": selectedTrack.lightAccent,
                            "--cp-bar-dark": selectedTrack.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--cp-light)] dark:text-[color:var(--cp-dark)]"
                        style={
                          {
                            "--cp-light": selectedTrack.lightAccent,
                            "--cp-dark": selectedTrack.accent,
                          } as CSSProperties
                        }
                      >
                        {selectedTrack.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-heading normal-case text-3xl sm:text-5xl leading-[0.96] tracking-tight text-neutral-900 dark:text-white">
                      {selectedTrack.title}
                    </h3>

                    <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/45 pl-5">
                      {selectedTrack.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedTrack.bestFor.map((item) => (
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

                {/* 4-Node System Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    SYSTEM ARCHITECTURE FLOW
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedTrack.flow.map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--af-light)] dark:bg-[var(--af-dark)]"
                            style={
                              {
                                "--af-light": selectedTrack.lightAccent,
                                "--af-dark": selectedTrack.accent,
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
                    color={selectedTrack.accent}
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
                      {/* Mobile Compact Active Track Header */}
                      <div className="lg:hidden flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                        <div className="min-w-0">
                          <div
                            className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold truncate text-[color:var(--m-ct-light)] dark:text-[color:var(--m-ct-dark)]"
                            style={
                              {
                                "--m-ct-light": selectedTrack.lightAccent,
                                "--m-ct-dark": selectedTrack.accent,
                              } as CSSProperties
                            }
                          >
                            {selectedTrack.eyebrow}
                          </div>
                          <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
                            {selectedTrack.title}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                        <div>
                          <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedTrack.heroStatA.value}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedTrack.heroStatA.label}
                          </div>
                        </div>
                        <div>
                          <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white tabular-nums leading-none">
                            {selectedTrack.heroStatB.value}
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                            {selectedTrack.heroStatB.label}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3.5 lg:space-y-5">
                        {selectedTrack.bars.map((bar) => (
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
                          {selectedTrack.footerNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal()}
                          className="normal-case shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          <span>Scope This Build</span>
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
            3. UNIFIED SPLIT CONSOLE — 4 SOFTWARE ENGINEERING LAYERS
            ========================================================= */}
        <section
          aria-labelledby="cwa-layers-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    FULL-STACK SCOPE // 04 CORE LAYERS
                  </span>
                </div>
                <h2
                  id="cwa-layers-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  UNDER THE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    HOOD.
                  </span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Every reliable web product rests on four clean layers — data
                modeling, typed APIs, responsive UI, and predictable cloud
                operations.
              </p>
            </div>

            {/* Unified Split Console */}
            <div className="relative rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] shadow-xl dark:shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-30 transition-all duration-500"
                style={{
                  background: `linear-gradient(90deg, ${selectedLayer.accent}, #6324FC 55%, transparent)`,
                }}
              />

              {/* Left 5 Columns: Recessed Selector Rail */}
              <div className="lg:col-span-5 bg-[#FAF9F6] dark:bg-[#08080D] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/[0.08] p-3.5 sm:p-5 flex flex-col">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-black/[0.07] dark:border-white/[0.07] font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                  <span>01–04 {"//"} APPLICATION LAYERS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Custom web application layers"
                  aria-orientation="vertical"
                  className="flex-1 flex flex-col gap-2.5"
                >
                  {softwareLayers.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeLayer === idx;
                    const isMobileOpen = mobileOpenLayer === idx;

                    return (
                      <div key={item.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`cwa-layer-tab-${item.id}`}
                          aria-selected={isActive}
                          aria-expanded={isMobileOpen}
                          aria-controls={`cwa-layer-panel-${item.id}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => handleLayerSelect(idx)}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActiveLayer(idx);
                          }}
                          onKeyDown={(e) => handleLayerKeyDown(e, idx)}
                          className={`normal-case group/row relative flex-1 text-left rounded-2xl border px-4 sm:px-5 py-3.5 transition-all duration-300 overflow-hidden flex items-center gap-3.5 cursor-pointer touch-manipulation motion-safe:lg:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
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
                            className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full transition-all duration-300 bg-[var(--cl-bar-light)] dark:bg-[var(--cl-bar-dark)] ${
                              isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                            }`}
                            style={
                              {
                                "--cl-bar-light": item.lightAccent,
                                "--cl-bar-dark": item.accent,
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
                              className="w-5 h-5 text-[color:var(--cl-ic-light)] dark:text-[color:var(--cl-ic-dark)]"
                              style={
                                {
                                  "--cl-ic-light": item.lightAccent,
                                  "--cl-ic-dark": item.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span
                                className="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[color:var(--cl-bg-light)] dark:text-[color:var(--cl-bg-dark)]"
                                style={
                                  {
                                    "--cl-bg-light": item.lightAccent,
                                    "--cl-bg-dark": item.accent,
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

                        {/* Mobile & Tablet (< lg): Inline Expanded Layer Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-cwa-layer-${item.id}`}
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
                                            ? "text-[color:var(--m-cb-light)] dark:text-[color:var(--m-cb-dark)]"
                                            : "text-neutral-900 dark:text-white"
                                        }`}
                                        style={
                                          bmIdx === 0
                                            ? ({
                                                "--m-cb-light": item.lightAccent,
                                                "--m-cb-dark": item.accent,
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
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-cc-light)] dark:text-[color:var(--m-cc-dark)]"
                                        style={
                                          {
                                            "--m-cc-light": item.lightAccent,
                                            "--m-cc-dark": item.accent,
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
                                  <span>Discuss Your Product</span>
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

              {/* Right 7 Columns (Desktop Only): Integrated CardSpotlight Detail Panel */}
              <div className="hidden lg:flex lg:col-span-7">
                <CardSpotlight
                  color={selectedLayer.accent}
                  elevation="none"
                  showBrackets={false}
                  id={`cwa-layer-panel-${selectedLayer.id}`}
                  role="tabpanel"
                  aria-labelledby={`cwa-layer-tab-${selectedLayer.id}`}
                  className="w-full p-6 sm:p-8 bg-white dark:bg-[#0B0B11] flex flex-col justify-between"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedLayer.id}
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
                              backgroundColor: `${selectedLayer.accent}16`,
                              border: `1px solid ${selectedLayer.accent}38`,
                            }}
                          >
                            <SelectedLayerIcon
                              aria-hidden="true"
                              className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--cd-ic-light)] dark:text-[color:var(--cd-ic-dark)]"
                              style={
                                {
                                  "--cd-ic-light": selectedLayer.lightAccent,
                                  "--cd-ic-dark": selectedLayer.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-flex items-center font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border uppercase mb-1.5 text-[color:var(--cd-bg-light)] dark:text-[color:var(--cd-bg-dark)]"
                              style={
                                {
                                  borderColor: `${selectedLayer.accent}38`,
                                  backgroundColor: `${selectedLayer.accent}12`,
                                  "--cd-bg-light": selectedLayer.lightAccent,
                                  "--cd-bg-dark": selectedLayer.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedLayer.badge}
                            </span>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                              {selectedLayer.title}
                            </h3>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                          {selectedLayer.benchmarks.map((bm, bmIdx) => (
                            <div
                              key={bm.label}
                              className="px-3.5 py-3 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <div
                                className={`font-heading text-lg sm:text-2xl font-bold leading-none ${
                                  bmIdx === 0
                                    ? "text-[color:var(--cd-bm-light)] dark:text-[color:var(--cd-bm-dark)]"
                                    : "text-neutral-900 dark:text-white"
                                }`}
                                style={
                                  bmIdx === 0
                                    ? ({
                                        "--cd-bm-light": selectedLayer.lightAccent,
                                        "--cd-bm-dark": selectedLayer.accent,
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
                          {selectedLayer.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedLayer.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-[13px] text-neutral-800 dark:text-white/85 transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--cd-ck-light)] dark:text-[color:var(--cd-ck-dark)]"
                                style={
                                  {
                                    "--cd-ck-light": selectedLayer.lightAccent,
                                    "--cd-ck-dark": selectedLayer.accent,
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
                          {selectedLayer.tools.map((tool) => (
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
                          <span>Discuss Your Product</span>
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
            4. HONEST DECISION GUIDE: OFF-THE-SHELF VS. CUSTOM BUILD
            ========================================================= */}
        <section
          aria-labelledby="buy-build-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-[#5220C6] dark:text-[#A78BFA] text-xs font-mono font-semibold tracking-widest uppercase mb-5">
                <span>PRACTICAL BUILD-VS-BUY ADVICE</span>
              </div>
              <h2
                id="buy-build-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                OFF-THE-SHELF{" "}
                <span className="italic text-[#6324FC]">OR</span>{" "}
                <span className="stroke-text opacity-95">CUSTOM?</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Custom software is an investment. We will tell you upfront if an
                existing tool can solve 90% of your workflow for less.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <CardSpotlight
                color="#F59E0B"
                elevation="lift"
                className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] flex flex-col justify-between shadow-md dark:shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Use an Existing Platform When...
                    </h3>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-amber-500/12 text-[#985600] dark:text-amber-400 uppercase font-bold">
                      FASTER START
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {buyVsBuild.useExisting.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 dark:text-white/75"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 text-[#985600] dark:text-amber-400 shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative z-10 p-4 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-xs sm:text-[13px] text-neutral-700 dark:text-white/70 font-mono">
                  In these cases, a lightweight API glue script or clean SaaS
                  integration beats maintaining a full custom application.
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
                      Build Custom Software When...
                    </h3>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-[#6324FC]/12 text-[#5220C6] dark:text-[#A78BFA] uppercase font-bold">
                      OWN THE MOAT
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {buyVsBuild.buildCustom.map((point) => (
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
                    When your workflow is your competitive edge, owning the code
                    pays back in speed, margin, and control.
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
            5. SHIPPED SAAS PROOF (ODYSSEY), WORKFLOW & SIBLING TRACKS
            ========================================================= */}
        <section
          aria-labelledby="cwa-workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Related Shipped SaaS Proof: ODYSSEY */}
            <CardSpotlight
              color="#8B5CF6"
              elevation="lift"
              className="rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] p-6 sm:p-10 mb-16 shadow-xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8B5CF6]/55 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-widest text-[#5220C6] dark:text-[#A78BFA] font-bold">
                    SHIPPED SAAS BUILD // CASE STUDY
                  </div>
                  <h2 className="font-heading text-3xl sm:text-5xl leading-[0.94] tracking-tighter uppercase text-neutral-900 dark:text-white">
                    ODYSSEY{" "}
                    <span className="italic text-[#6324FC]">PLATFORM.</span>
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/70 leading-relaxed">
                    A multi-tenant SaaS application engineered with strict RBAC
                    permissions, real-time operational dashboards, and modular
                    workspace isolation — showing how we structure complex web
                    software for everyday enterprise teams.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Multi-Tenant SaaS", "RBAC Security", "Real-Time Dashboards", "Next.js & Node"].map(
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
                      href="/work/odyssey"
                      className="inline-flex min-h-11 items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-md shadow-[#6324FC]/25 transition-all duration-300 group/cs"
                    >
                      <span>View the Odyssey Case Study</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/cs:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Link
                    href="/work/odyssey"
                    aria-label="View Odyssey multi-tenant SaaS case study"
                    className="block relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#0A0A0E] shadow-lg group/img"
                  >
                    <Image
                      src="/assets/odyssey.png"
                      alt="Odyssey multi-tenant SaaS platform dashboard interface"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top motion-safe:group-hover/img:scale-105 transition-transform duration-700"
                    />
                  </Link>
                </div>
              </div>
            </CardSpotlight>

            {/* 3-Step Delivery Lifecycle */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>PRODUCT LIFECYCLE // STAGED MILESTONES</span>
              </div>
              <h2
                id="cwa-workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM SPEC{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">LIVE APP.</span>
              </h2>
            </div>

            {/* Mobile & Tablet (< lg): Inline Expandable Accordion Lifecycle */}
            <div className="lg:hidden space-y-3 mb-14">
              {productSteps.map((s, idx) => {
                const isSelected = mobileOpenStage === idx;
                return (
                  <div
                    key={`mobile-cwa-step-${s.step}`}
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
                          className="block font-mono text-xs font-bold mb-1 tracking-widest uppercase text-[color:var(--m-ps-light)] dark:text-[color:var(--m-ps-dark)]"
                          style={
                            {
                              "--m-ps-light": isSelected ? s.lightAccent : "#6B7280",
                              "--m-ps-dark": isSelected ? s.accent : "rgba(255,255,255,0.5)",
                            } as CSSProperties
                          }
                        >
                          STEP {s.step} · {s.timeframe}
                        </span>
                        <span className="block font-heading text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                          {s.title}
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
                          key={`mobile-cwa-step-panel-${s.step}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-4">
                            <p className="font-sans text-sm text-neutral-600 dark:text-white/75 leading-relaxed">
                              {s.desc}
                            </p>
                            <div className="space-y-2">
                              {s.deliverables.map((del) => (
                                <div
                                  key={del}
                                  className="p-3 rounded-xl bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-center gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-white/85"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="w-4 h-4 shrink-0 text-[color:var(--m-pd-light)] dark:text-[color:var(--m-pd-dark)]"
                                    style={
                                      {
                                        "--m-pd-light": s.lightAccent,
                                        "--m-pd-dark": s.accent,
                                      } as CSSProperties
                                    }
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

            {/* Desktop (lg+): 3-Column Delivery Lifecycle */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-14">
              {productSteps.map((s, idx) => (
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
                        className="inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border mb-5 text-[color:var(--ps-light)] dark:text-[color:var(--ps-dark)]"
                        style={
                          {
                            borderColor: `${s.accent}38`,
                            backgroundColor: `${s.accent}12`,
                            "--ps-light": s.lightAccent,
                            "--ps-dark": s.accent,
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
                            className="w-3.5 h-3.5 shrink-0 text-[color:var(--pd-light)] dark:text-[color:var(--pd-dark)]"
                            style={
                              {
                                "--pd-light": s.lightAccent,
                                "--pd-dark": s.accent,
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

            {/* Sibling Web Tracks Quick Links */}
            <div className="rounded-3xl bg-white/90 dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45 mb-1">
                  OTHER WEB ENGINEERING TRACKS
                </div>
                <div className="font-heading text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  Need a core Next.js site architecture or headless storefront instead?
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/services/web-dev/nextjs-architectures"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <Cpu aria-hidden="true" className="w-4 h-4" />
                  <span>Next.js Architectures</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services/web-dev/headless-commerce"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <ShoppingBag aria-hidden="true" className="w-4 h-4" />
                  <span>Headless Commerce</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. TECHNICAL FAQ
            ========================================================= */}
        <section
          aria-label="Custom web application frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="cwa-faq"
              eyebrow="COMMON QUESTIONS // BEFORE YOU BUILD"
              title="PRODUCT"
              accent="FAQ."
              description="Straight answers on timelines, full code ownership, stepping into existing repos, and cloud infrastructure."
              items={customAppFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="cwa-cta-heading"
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
              <span>PRODUCT SCOPING &amp; ARCHITECTURE REVIEW</span>
            </div>

            <h2
              id="cwa-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              PLAN YOUR{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                WEB
              </span>
              <br />
              <span className="stroke-text opacity-95">APPLICATION.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share the workflow you want to build or modernize, who will use
              it, and what systems it needs to connect with. Within 24 hours, a
              senior full-stack engineer will reply with practical scoping notes
              and a realistic first-release plan.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Discuss Your Web App
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Shipped Software</span>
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
                100% IP &amp; Repo Ownership
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Weekly Staging Releases
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                AWS, Docker or Vercel Deploy
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
