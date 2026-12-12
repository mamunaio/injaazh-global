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
  Layers,
  Cloud,
  Workflow,
  ShieldCheck,
  ShieldAlert,
  Cpu,
  Clock,
  Lock,
  Rocket,
  GitBranch,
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
function AnimatedDtMetric({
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
    tag: "CUTOVER TARGET",
    prefix: "",
    target: 0,
    suffix: " Downtime",
    decimals: 0,
    label: "Phased Strangler Rollouts",
    detail:
      "We swap legacy modules behind feature flags and traffic routing so live customers and revenue never pause during migration.",
    status: "ROLLBACK READY",
    icon: ShieldCheck,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    lightBorderHover: "hover:border-[#6324FC]/45",
  },
  {
    id: "02",
    tag: "ROADMAP CADENCE",
    prefix: "3–",
    target: 4,
    suffix: " Wks",
    decimals: 0,
    label: "Audit to Blueprint",
    detail:
      "From inspecting your existing repos and databases to handing over a costed, ticket-ready modernization sequence.",
    status: "FIXED TIMELINE",
    icon: Clock,
    accent: "#00E5FF",
    lightAccent: "#087889",
    lightBorderHover: "hover:border-[#00E5FF]/50",
  },
  {
    id: "03",
    tag: "INFRA OWNERSHIP",
    prefix: "",
    target: 100,
    suffix: "%",
    decimals: 0,
    label: "Open Cloud Standards",
    detail:
      "Every repo, Terraform file, and cloud account lives inside your organization — zero proprietary agency middleware.",
    status: "ZERO LOCK-IN",
    icon: Lock,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    lightBorderHover: "hover:border-[#00FFA3]/50",
  },
  {
    id: "04",
    tag: "SHIPPING SPEED",
    prefix: "",
    target: 3,
    suffix: "x",
    decimals: 0,
    label: "Faster Feature Delivery",
    detail:
      "Teams stop burning sprint capacity on brittle patches and legacy regressions once core services are decoupled.",
    status: "ENGINEERED ROI",
    icon: Rocket,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    lightBorderHover: "hover:border-[#F59E0B]/50",
  },
];

// -------------------------------------------------------------
// 2. Unified Split Console — 4 Modernization Modules
// -------------------------------------------------------------
const modernizationModules = [
  {
    id: "01",
    tag: "LEGACY DECONSTRUCTION",
    title: "Monolith-to-Modular Cutover",
    subtitle: "Retire aging codebases in safe, verifiable slices instead of gambling on a risky rewrite.",
    icon: Layers,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    summary:
      "We map every database table, cron job, and hidden third-party dependency in your current stack, then peel off high-friction workflows into clean services one milestone at a time.",
    kpis: [
      { value: "Strangler", label: "MIGRATION PATTERN" },
      { value: "Dual-Write", label: "DATA SYNC SAFETY" },
      { value: "Instant", label: "ROLLBACK PATH" },
    ],
    deliverables: [
      "Full codebase, database & dependency graph audit",
      "Boundary map separating core domain vs legacy debt",
      "Feature-flagged cutover plan with zero-downtime gates",
      "Shadow traffic & parity verification scripts",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Feature Flags", "OpenAPI"],
  },
  {
    id: "02",
    tag: "CLOUD INFRASTRUCTURE",
    title: "Cloud-Native & Serverless Stack",
    subtitle: "Right-size compute, caching, and storage so traffic spikes scale cleanly without runaway bills.",
    icon: Cloud,
    accent: "#00E5FF",
    lightAccent: "#087889",
    summary:
      "Instead of over-engineering Kubernetes clusters for a 10-person team, we architect pragmatic serverless and managed cloud stacks with Redis caching, CDN edge delivery, and predictable TCO.",
    kpis: [
      { value: "99.99%", label: "UPTIME TARGET" },
      { value: "IaC", label: "REPRODUCIBLE OPS" },
      { value: "3-Yr TCO", label: "COST MODELED" },
    ],
    deliverables: [
      "Workload-matched AWS, Cloudflare, or Vercel architecture",
      "Managed PostgreSQL, Redis caching & read-replica plan",
      "Infrastructure-as-Code (Terraform) & CI/CD pipelines",
      "Load testing benchmarks & cloud spend guardrails",
    ],
    stack: ["AWS", "Cloudflare", "Vercel", "Redis", "Terraform"],
  },
  {
    id: "03",
    tag: "WORKFLOW AUTOMATION",
    title: "API & Operations Orchestration",
    subtitle: "Replace manual spreadsheet handoffs and brittle cron scripts with reliable event-driven pipelines.",
    icon: Workflow,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    summary:
      "When staff copy-paste data between billing, CRM, and internal dashboards, errors compound daily. We design typed API layers, message queues, and automated operational alerts (like our Scalia Domain renewal bot).",
    kpis: [
      { value: "Event-Driven", label: "API ARCHITECTURE" },
      { value: "Idempotent", label: "QUEUE RETRIES" },
      { value: "Real-Time", label: "OPS ALERTS" },
    ],
    deliverables: [
      "Unified internal API gateway & webhook reliability layer",
      "Automated billing, renewal & CRM synchronization jobs",
      "Dead-letter queues & instant Slack/Telegram alert bots",
      "Staff-friendly admin portals replacing manual spreadsheets",
    ],
    stack: ["REST / GraphQL", "Webhooks", "BullMQ / Queues", "Stripe", "Telegram / Slack API"],
  },
  {
    id: "04",
    tag: "SECURITY & COMPLIANCE",
    title: "Zero-Trust & Enterprise Readiness",
    subtitle: "Close legacy security gaps so enterprise procurement and SOC-2 audits pass without panic.",
    icon: ShieldCheck,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    summary:
      "Unsupported runtimes, shared admin logins, and unencrypted backups stall enterprise deals. We establish modern auth, role-based access control, audit trails, and automated vulnerability scanning.",
    kpis: [
      { value: "RBAC", label: "LEAST PRIVILEGE" },
      { value: "Encrypted", label: "AT REST & TRANSIT" },
      { value: "Audit Logs", label: "FULL TRACEABILITY" },
    ],
    deliverables: [
      "Runtime, dependency & secret-management hardening",
      "SSO / OAuth2 & granular Role-Based Access Control",
      "Automated backup, disaster recovery & RTO/RPO drills",
      "Security architecture pack for enterprise client reviews",
    ],
    stack: ["OAuth2 / SSO", "Row-Level Security", "Secrets Manager", "OpenTelemetry", "Sentry"],
  },
];

// -------------------------------------------------------------
// 3. Migration Readiness Studio (Homepage-Style Interactive Section)
// -------------------------------------------------------------
type DtModeKey = "strangler" | "cloud" | "automation" | "bigbang";

interface DtPlaybook {
  id: DtModeKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Layers;
  flow: { step: string; label: string; value: string }[];
  baseTimeline: string;
  baseTimelineLabel: string;
  baseConfidence: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const TEAM_SCALES = [
  { id: "growth", label: "10–50 Staff", sub: "Growth Stage", mult: 0.96 },
  { id: "mid", label: "50–250 Staff", sub: "Mid-Market", mult: 1.0 },
  { id: "ent", label: "250+ Staff", sub: "Enterprise", mult: 1.03 },
] as const;

const DT_PLAYBOOKS: Record<DtModeKey, DtPlaybook> = {
  strangler: {
    id: "strangler",
    shortLabel: "Strangler Cutover",
    eyebrow: "MODE 01 // ZERO-DOWNTIME REPLACEMENT",
    title: "Phased Legacy Modernization",
    summary:
      "Keep your revenue-generating product online while routing one workflow at a time to a clean Next.js, Node.js, and PostgreSQL stack with instant rollback switches.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: GitBranch,
    flow: [
      { step: "01", label: "MAP", value: "Legacy Graph" },
      { step: "02", label: "SLICE", value: "First Domain" },
      { step: "03", label: "ROUTE", value: "Canary Traffic" },
      { step: "04", label: "RETIRE", value: "Decommission" },
    ],
    baseTimeline: "Zero",
    baseTimelineLabel: "DOWNTIME WINDOW",
    baseConfidence: 96,
    bars: [
      { label: "PRODUCTION STABILITY", value: "Canary Verified", percent: 98 },
      { label: "ROLLBACK SPEED", value: "< 60 Seconds", percent: 97 },
      { label: "TEAM VELOCITY LIFT", value: "2.5x–3x Faster", percent: 94 },
      { label: "SCOPE PREDICTABILITY", value: "Milestone Gated", percent: 95 },
    ],
    footerNote: "Used on Scalia Domain to replace legacy registrar ops without downtime",
  },
  cloud: {
    id: "cloud",
    shortLabel: "Cloud & Edge Move",
    eyebrow: "MODE 02 // ELASTIC INFRASTRUCTURE",
    title: "Serverless & Managed Data Architecture",
    summary:
      "Move off fragile single-server VPS setups into resilient cloud infrastructure with Redis caching, automated CI/CD deploys, and predictable monthly spend.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Cloud,
    flow: [
      { step: "01", label: "BENCH", value: "Load Profile" },
      { step: "02", label: "CODIFY", value: "Terraform IaC" },
      { step: "03", label: "CACHE", value: "Edge + Redis" },
      { step: "04", label: "SCALE", value: "Auto-Elastic" },
    ],
    baseTimeline: "99.99%",
    baseTimelineLabel: "UPTIME SLA",
    baseConfidence: 95,
    bars: [
      { label: "TRAFFIC SPIKE RESILIENCE", value: "Auto-Scaled", percent: 97 },
      { label: "DEPLOY AUTOMATION", value: "Git-to-Prod CI", percent: 96 },
      { label: "COST TRANSPARENCY", value: "3-Yr TCO Model", percent: 94 },
      { label: "OBSERVABILITY DEPTH", value: "Traces + Alerts", percent: 95 },
    ],
    footerNote: "Right-sized cloud architecture with zero unnecessary Kubernetes tax",
  },
  automation: {
    id: "automation",
    shortLabel: "Ops Automation",
    eyebrow: "MODE 03 // EVENT-DRIVEN WORKFLOWS",
    title: "API Orchestration & Automated Ops",
    summary:
      "Connect siloed billing, CRM, inventory, and customer support tools with typed APIs, retry queues, and real-time operational notifications.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Workflow,
    flow: [
      { step: "01", label: "TRACE", value: "Manual Loops" },
      { step: "02", label: "PIPE", value: "Typed APIs" },
      { step: "03", label: "QUEUE", value: "Retry Workers" },
      { step: "04", label: "NOTIFY", value: "Live Bots" },
    ],
    baseTimeline: "-70%",
    baseTimelineLabel: "MANUAL OPS TIME",
    baseConfidence: 97,
    bars: [
      { label: "DATA SYNC ACCURACY", value: "Idempotent Jobs", percent: 98 },
      { label: "ERROR VISIBILITY", value: "Instant Alerts", percent: 96 },
      { label: "STAFF TIME RECLAIMED", value: "15+ Hrs / Wk", percent: 95 },
      { label: "AUDITABILITY", value: "Full Event Log", percent: 96 },
    ],
    footerNote: "Eliminates copy-paste errors across finance, ops, and fulfillment",
  },
  bigbang: {
    id: "bigbang",
    shortLabel: "Big-Bang Rewrite",
    eyebrow: "BASELINE // WHY REWRITES FAIL",
    title: "12-Month Freeze & All-At-Once Launch",
    summary:
      "Freezing product features for a year to rewrite everything from scratch, discovering undocumented edge cases on launch night, and suffering emergency rollbacks.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "FREEZE", value: "No New Features" },
      { step: "02", label: "DRIFT", value: "Scope Bloat" },
      { step: "03", label: "SWITCH", value: "High-Risk Night" },
      { step: "04", label: "FIRE", value: "Regressions" },
    ],
    baseTimeline: "6–14 Mo",
    baseTimelineLabel: "FEATURE FREEZE",
    baseConfidence: 31,
    bars: [
      { label: "CUTOVER SAFETY", value: "All-or-Nothing", percent: 26 },
      { label: "BUDGET PREDICTABILITY", value: "Frequent Overruns", percent: 32 },
      { label: "COMPETITIVE MOMENTUM", value: "Stalled Roadmap", percent: 28 },
      { label: "ENGINEERING MORALE", value: "High Burnout", percent: 34 },
    ],
    footerNote: "Phased modernization delivers measurable wins in weeks, not years",
  },
};

// -------------------------------------------------------------
// 4. 4-Stage Transformation Lifecycle
// -------------------------------------------------------------
const lifecycleStages = [
  {
    id: "discovery",
    step: "01",
    duration: "WEEK 1",
    title: "Dependency & Debt Audit",
    summary:
      "We read your actual repositories, inspect database schemas, review hosting bills, and interview engineering and ops leads to uncover every hidden coupling.",
    outputs: [
      "Complete system & third-party dependency map",
      "Security, uptime & performance risk ledger",
      "Current maintenance-cost vs feature-velocity baseline",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "blueprint",
    step: "02",
    duration: "WEEK 2",
    title: "Target Architecture & TCO",
    summary:
      "We design the target cloud stack, data model, and API contracts — paired with a realistic 3-year total cost of ownership model and phased cutover sequence.",
    outputs: [
      "Target architecture & API contract diagrams",
      "Build-vs-buy & cloud TCO comparison sheet",
      "Milestone-gated migration sequence (Phase 1 → 3)",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "cutover",
    step: "03",
    duration: "WEEKS 3–8",
    title: "Phased Strangler Cutover",
    summary:
      "We ship the highest-leverage module first using dual-write data sync and feature flags, proving stability in production before retiring the next legacy slice.",
    outputs: [
      "Production-ready core services & automated workflows",
      "Shadow-traffic parity checks & rollback scripts",
      "Zero-downtime database migration & cutover",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "handover",
    step: "04",
    duration: "ONGOING",
    title: "Load Validation & Handover",
    summary:
      "Every upgraded service is load-tested, instrumented with OpenTelemetry and Sentry alerts, and documented cleanly so your internal engineers own it with confidence.",
    outputs: [
      "Load test reports & SLA alert runbooks",
      "CI/CD & Infrastructure-as-Code documentation",
      "Live architecture walkthrough with your dev team",
    ],
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 5. Comparison Battlecards
// -------------------------------------------------------------
const comparisonData = {
  legacy: [
    "Freezes customer-facing features for 9–12 months during an all-at-once rewrite",
    "Relies on high-level consultant slide decks that ignore actual database edge cases",
    "Over-engineers infrastructure with complex clusters that small teams struggle to maintain",
    "Leaves manual spreadsheet workflows untouched while only reskinning the UI",
    "Risks launch-night downtime with no fast rollback switch",
  ],
  injaazh: [
    "Replaces legacy systems slice by slice so your business ships new value every month",
    "Written and executed by principal engineers who inspect your real code and queries",
    "Selects pragmatic cloud-native stacks (Next.js, Node.js, Postgres, Redis) built for long-term speed",
    "Automates repetitive operations end-to-end with reliable APIs, queues, and live alerts",
    "Protects every release with feature flags, dual-write parity checks, and instant rollbacks",
  ],
};

// -------------------------------------------------------------
// 6. Modernization Stack (8 Tools)
// -------------------------------------------------------------
const dtTooling = [
  { name: "Next.js & TypeScript", role: "Modern Web & App Shell" },
  { name: "Node.js & Go APIs", role: "Typed Service Layer" },
  { name: "PostgreSQL & Prisma", role: "Reliable Core Data" },
  { name: "Redis & BullMQ", role: "Caching & Retry Queues" },
  { name: "AWS & Cloudflare", role: "Resilient Cloud & Edge" },
  { name: "Docker & Terraform", role: "Reproducible Infra" },
  { name: "GitHub Actions CI/CD", role: "Automated Safe Deploys" },
  { name: "OpenTelemetry & Sentry", role: "Live Traces & Alerts" },
];

// -------------------------------------------------------------
// 7. Candid FAQs (Exact parity with page.tsx FAQPage JSON-LD)
// -------------------------------------------------------------
const DT_FAQS = [
  {
    q: "Do we have to take our product offline to migrate off a legacy stack?",
    a: "No. We use the strangler-fig migration pattern — routing one workflow or service at a time to the new architecture behind feature flags and dual-write database sync. Customers stay online throughout, and every release has a tested rollback switch.",
  },
  {
    q: "Can we hire Injaazh only for the transformation audit and roadmap, then build internally?",
    a: "Yes. Many teams bring us in for a fixed 3-to-4-week architecture audit and modernization blueprint. You receive every diagram, TCO spreadsheet, and Linear/Jira implementation ticket with full ownership and zero obligation to retain us for execution.",
  },
  {
    q: "How do you decide what to modernize first versus what to leave alone?",
    a: "We score each legacy module by maintenance drag, outage risk, security exposure, and business bottleneck. Anything stable and low-cost stays untouched until later; we modernize the components blocking revenue or engineering velocity first.",
  },
  {
    q: "What happened in your Scalia Domain modernization project?",
    a: "Scalia Domain was running a domain registrar on fragmented legacy infrastructure with manual renewals and no automated alerts. We rebuilt the platform in phases on Next.js, Node.js, PostgreSQL, and Redis — adding an automated Telegram renewal notification bot with zero-downtime cutover.",
  },
  {
    q: "How do you prevent cloud bills from spiking after moving to modern infrastructure?",
    a: "Before provisioning anything, we model 3-year total cost of ownership against your real traffic and data volume. We avoid over-engineered clusters in favor of right-sized managed databases, edge caching, and spend alerts.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function DigitalTransformationClient() {
  const { openModal } = useProjectModal();

  const [activeModIdx, setActiveModIdx] = useState(0);
  const [mobileOpenMod, setMobileOpenMod] = useState<number | null>(0);
  const [activePlaybook, setActivePlaybook] = useState<DtModeKey>("strangler");
  const [scaleIdx, setScaleIdx] = useState(1);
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

  const selectedModule = modernizationModules[activeModIdx];
  const SelectedModIcon = selectedModule.icon;
  const selectedPlaybook = DT_PLAYBOOKS[activePlaybook];
  const selectedScale = TEAM_SCALES[scaleIdx];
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
    const count = modernizationModules.length;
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

  const adjustedConfidence = Math.min(
    100,
    Math.round(selectedPlaybook.baseConfidence * selectedScale.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED 4-METRIC TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="dt-hero-title"
          className="relative w-full pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[720px] h-[720px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.2)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.12)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <ServiceBackLink href="/services/strategy" label="Back to Strategy" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Cpu aria-hidden="true" className="w-3.5 h-3.5" />
                  STRATEGY {"//"} TRACK 01
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  ZERO-DOWNTIME ROADMAPS
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-8">
                <h1
                  id="dt-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  MODERNIZE{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">WITHOUT</span>{" "}
                  <span className="stroke-text">DOWNTIME.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-5">
                  Aging codebases and manual spreadsheet loops quietly tax every sprint. We plan and execute phased migrations to modern cloud architectures — keeping live operations running while your team regains speed.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/55">
                  <span>Strangler Cutovers</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>Cloud &amp; APIs</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>3-Yr TCO Clarity</span>
                </div>
              </div>
            </div>

            {/* 6 Capability Pills */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {[
                "Legacy Code Audits",
                "Phased Strangler Cutovers",
                "Cloud & Serverless Specs",
                "API & Data Orchestration",
                "Workflow Automation",
                "TCO & Security Modeling",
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
              <ServiceAuditCta onClick={() => openModal("Digital Transformation")}>
                Book a Transformation Audit
              </ServiceAuditCta>
              <a
                href="#dt-modules"
                onClick={(e) => scrollToSection(e, "dt-modules")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Inspect 4 Modules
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
                        "--dt-val-light": metric.lightAccent,
                        "--dt-val-dark": metric.accent,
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
                          className="w-5 h-5 text-[color:var(--dt-val-light)] dark:text-[color:var(--dt-val-dark)]"
                        />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                        {metric.id} {"//"} {metric.tag}
                      </span>
                    </div>

                    <div className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-2 text-[color:var(--dt-val-light)] dark:text-[color:var(--dt-val-dark)]">
                      <AnimatedDtMetric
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
            2. UNIFIED SPLIT CONSOLE — 4 MODERNIZATION MODULES
            ========================================================= */}
        <section
          id="dt-modules"
          aria-labelledby="dt-modules-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    MODERNIZATION ARCHITECTURE
                  </span>
                </div>
                <h2
                  id="dt-modules-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  4 MODERNIZATION{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">MODULES.</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                Hover or select any module to inspect how we deconstruct legacy debt, right-size cloud infrastructure, and automate manual ops without breaking live revenue.
              </p>
            </div>

            {/* Unified Split Console Container */}
            <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="h-[2px] w-full bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#00FFA3]" />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Recessed Rail */}
                <div
                  role="tablist"
                  aria-label="Modernization modules"
                  onKeyDown={handleModuleKeyDown}
                  className="lg:col-span-5 bg-[#F4F3EE]/90 dark:bg-[#07070B] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-white/45">
                    <span>01–04 {"//"} CORE CAPABILITIES</span>
                    <span>SELECT TO INSPECT</span>
                  </div>

                  {modernizationModules.map((mod, idx) => {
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
                                  onClick={() => openModal("Digital Transformation")}
                                  className="w-full inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer touch-manipulation"
                                >
                                  Scope This Module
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
                                  MODULE {selectedModule.id} {"//"} {selectedModule.tag}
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
                            onClick={() => openModal("Digital Transformation")}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                          >
                            Scope This Module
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
            3. MIGRATION READINESS STUDIO (HOMEPAGE-STYLE INTERACTIVE)
            ========================================================= */}
        <section
          id="dt-studio"
          aria-labelledby="dt-studio-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#EEECEA]/70 dark:bg-[#050507]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-4">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                INTERACTIVE CUTOVER BENCHMARK
              </div>
              <h2
                id="dt-studio-heading"
                className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white mb-4"
              >
                MIGRATION{" "}
                <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">READINESS</span>{" "}
                <span className="stroke-text">STUDIO.</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light">
                Hover or click a modernization approach and select your organization size to compare cutover risk, velocity lift, and delivery predictability.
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
                  aria-label="Modernization approaches"
                  className="relative w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 bg-white/95 dark:bg-[#0B0B10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full p-1.5 z-10"
                >
                  {(Object.keys(DT_PLAYBOOKS) as DtModeKey[]).map((key) => {
                    const pb = DT_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;
                    const isNegativeKey = key === "bigbang";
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
                            layoutId="dt-playbook-pill"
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
              {/* Left Info + Team Scale + 4-Node Flow */}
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

                {/* Team Scale Selector (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
                    <span>ORGANIZATION SCALE</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      {selectedScale.sub}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {TEAM_SCALES.map((sc, idx) => {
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

                {/* 4-Node Cutover Flow */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mb-2.5">
                    EXECUTION SEQUENCE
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
                      <span className="shrink-0 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA] tabular-nums">
                        {selectedScale.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-black/10 dark:border-white/10">
                      <div>
                        <div className="font-heading text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
                          {adjustedConfidence}
                          <span className="text-lg text-neutral-400 dark:text-white/40 font-normal">
                            /100
                          </span>
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mt-1">
                          CUTOVER SAFETY INDEX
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
                                  selectedPlaybook.id === "bigbang"
                                    ? "linear-gradient(90deg, #F43F5E, #FB7185)"
                                    : "linear-gradient(90deg, #6324FC, #00E5FF)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mobile Inline Team Scale Toggle */}
                    <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                          ORGANIZATION SCALE
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA]">
                          {selectedScale.sub}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {TEAM_SCALES.map((sc, idx) => {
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
                        onClick={() => openModal("Digital Transformation")}
                        className="inline-flex items-center gap-1 text-[#5220C6] dark:text-[#00E5FF] font-semibold hover:underline cursor-pointer"
                      >
                        PLAN MY MIGRATION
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
            4. 4-STAGE DELIVERY LIFECYCLE TABS
            ========================================================= */}
        <section
          aria-labelledby="dt-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    PHASED DELIVERY SEQUENCE
                  </span>
                </div>
                <h2
                  id="dt-lifecycle-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  4 PHASES TO{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">MODERN STACK.</span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                Every phase ends with tangible artifacts your engineering and leadership teams can inspect, verify, and ship independently.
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
                            PHASE {stage.step}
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
                                VERIFIABLE DELIVERABLES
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
                        PHASE {stage.step}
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
                      PHASE {selectedStage.step} {"//"} {selectedStage.duration}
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
                      VERIFIABLE DELIVERABLES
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
            5. COMPARISON BATTLECARDS + SCALIA DOMAIN PROOF STRIP
            ========================================================= */}
        <section
          aria-labelledby="dt-compare-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-3">
                WHY PHASED ARCHITECTURE WINS
              </div>
              <h2
                id="dt-compare-heading"
                className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
              >
                BIG-BANG REWRITES{" "}
                <span className="stroke-text">VS</span>{" "}
                <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">PHASED CUTOVER.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-10">
              {/* Rose Card — Risky Rewrite */}
              <div className="group relative overflow-hidden rounded-3xl border border-rose-500/25 bg-white/95 dark:bg-[#0C0A0E] p-7 sm:p-9 shadow-[0_18px_46px_-22px_rgba(244,63,94,0.2)] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-rose-500 to-transparent"
                />
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 font-mono text-[10px] uppercase tracking-[0.2em] text-rose-700 dark:text-rose-400 font-semibold mb-5">
                    <XCircle aria-hidden="true" className="w-3.5 h-3.5" />
                    TRADITIONAL BIG-BANG REWRITE
                  </div>
                  <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                    High-Risk Feature Freeze
                  </h3>
                  <ul className="space-y-4 mb-8">
                    {comparisonData.legacy.map((item) => (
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
                  RESULT: DELAYED LAUNCHES, COST OVERRUNS &amp; LAUNCH-NIGHT ROLLBACKS
                </div>
              </div>

              {/* Cyan/Purple Card — Injaazh Phased Modernization */}
              <div className="group relative overflow-hidden rounded-3xl border border-[#6324FC]/35 dark:border-[#00E5FF]/30 bg-white dark:bg-[#0A0C12] p-7 sm:p-9 shadow-[0_22px_54px_-22px_rgba(99,36,252,0.28)] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent"
                />
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#00E5FF] font-semibold mb-5">
                    <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5" />
                    INJAAZH PHASED MODERNIZATION
                  </div>
                  <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                    Continuous, Verifiable Upgrades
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
                  RESULT: ZERO DOWNTIME, PREDICTABLE BUDGETS &amp; FASTER ENGINEERING
                </div>
              </div>
            </div>

            {/* Real-World Proof Strip — Scalia Domain */}
            <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#0B0B10] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  FIELD PROOF {"//"} SCALIA DOMAIN (SAAS REGISTRAR)
                </div>
                <h3 className="font-heading normal-case text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Fragmented Legacy Registrar → Serverless Next.js, Postgres, Redis &amp; Automated Renewal Bot
                </h3>
                <p className="text-sm text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                  Replaced manual domain renewal workflows and brittle legacy infrastructure in phases using a zero-downtime cutover, automated Telegram alerts, and a clean Redis-cached dashboard.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openModal("Digital Transformation")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-colors shrink-0 cursor-pointer"
              >
                Discuss Your Cutover
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. 8-TOOL MODERNIZATION STACK GRID
            ========================================================= */}
        <section
          aria-labelledby="dt-stack-heading"
          className="relative w-full py-20 md:py-24 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-2">
                  PROVEN MODERNIZATION TOOLING
                </div>
                <h2
                  id="dt-stack-heading"
                  className="font-heading normal-case text-3xl sm:text-4xl md:text-5xl tracking-tighter text-neutral-900 dark:text-white"
                >
                  THE TARGET <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">STACK.</span>
                </h2>
              </div>
              <p className="text-sm text-neutral-600 dark:text-white/65 font-light max-w-md">
                Boringly reliable, widely supported technologies that senior engineers love to maintain.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
              {dtTooling.map((tool) => (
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
              idPrefix="dt"
              eyebrow="TRANSFORMATION FAQ"
              title="Straight Answers On"
              accent="Modernization."
              items={DT_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            8. FULL-BLEED CINEMATIC CLOSING CTA
            ========================================================= */}
        <section
          aria-labelledby="dt-cta-heading"
          className="relative w-full py-24 md:py-32 overflow-hidden bg-white dark:bg-[#07070B]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.14)_0%,transparent_65%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.22)_0%,transparent_65%)]"
          />
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-6">
              NEXT STEP {"//"} ARCHITECTURE AUDIT
            </div>
            <h2
              id="dt-cta-heading"
              className="font-heading normal-case text-4xl sm:text-6xl md:text-7xl leading-[0.94] tracking-tighter text-neutral-900 dark:text-white mb-6"
            >
              UPGRADE THE ENGINE.{" "}
              <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">KEEP THE FLIGHT.</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light max-w-2xl mx-auto leading-relaxed mb-10">
              Walk us through your current stack, bottlenecks, and upcoming growth targets. Within 48 hours we will outline a pragmatic audit scope and phased cutover options.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ServiceAuditCta onClick={() => openModal("Digital Transformation")}>
                Start a Transformation Study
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
