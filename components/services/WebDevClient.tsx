"use client";

import {
  useState,
  useMemo,
  useEffect,
  useRef,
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
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Zap,
  ShoppingBag,
  Code,
  Cpu,
  Globe,
  Database,
  Server,
  CheckCircle2,
  XCircle,
  Layers,
  Gauge,
  Activity,
  ShieldCheck,
  ShieldAlert,
  Boxes,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import ServiceBackLink from "./ServiceBackLink";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { useProjectModal } from "@/components/ProjectModalContext";

// -------------------------------------------------------------
// Smooth Hydration-Safe Animated Counter
// -------------------------------------------------------------
function AnimatedWebDevCounter({
  from = 0,
  to,
  decimals = 0,
  suffix = "",
  duration = 2,
}: {
  from?: number;
  to: number;
  decimals?: number;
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
    <span ref={ref} aria-label={`${formattedTarget}${suffix}`} className="tabular-nums">
      <span aria-hidden="true">
        {formattedCurrent}
        {suffix}
      </span>
    </span>
  );
}

// -------------------------------------------------------------
// Metric Telemetry Card (CardSpotlight + Shimmer + Lift)
// -------------------------------------------------------------
interface WebDevStat {
  id: string;
  tag: string;
  from: number;
  to: number;
  decimals?: number;
  suffix?: string;
  label: string;
  desc: string;
  status: string;
  icon: typeof Gauge;
  color: string;
  lightColor: string;
}

function WebDevMetricCard({ stat, idx }: { stat: WebDevStat; idx: number }) {
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <CardSpotlight
        color={stat.color}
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
                backgroundColor: `${stat.color}15`,
                border: `1px solid ${stat.color}35`,
              }}
            >
              <Icon
                aria-hidden="true"
                className="w-5 h-5 text-[color:var(--wd-ic-light)] dark:text-[color:var(--wd-ic-dark)]"
                style={
                  {
                    "--wd-ic-light": stat.lightColor,
                    "--wd-ic-dark": stat.color,
                  } as CSSProperties
                }
              />
            </div>

            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55 group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors">
              {stat.id} {"//"} {stat.tag}
            </span>
          </div>

          <div
            className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--wd-val-light)] dark:text-[color:var(--wd-val-dark)] mb-2 leading-none"
            style={
              {
                "--wd-val-light": stat.lightColor,
                "--wd-val-dark": stat.color,
              } as CSSProperties
            }
          >
            <AnimatedWebDevCounter
              from={stat.from}
              to={stat.to}
              decimals={stat.decimals}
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
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--wd-st-light)] dark:text-[color:var(--wd-st-dark)]"
            style={
              {
                "--wd-st-light": stat.lightColor,
                "--wd-st-dark": stat.color,
              } as CSSProperties
            }
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0"
              style={{ backgroundColor: stat.color }}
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
}

// -------------------------------------------------------------
// Architecture Simulator Types & Data
// -------------------------------------------------------------
type ArchitectureType =
  | "NEXTJS_EDGE"
  | "HEADLESS_COMMERCE"
  | "CLOUD_SAAS"
  | "LEGACY_MONOLITH";

interface ArchConfig {
  id: ArchitectureType;
  shortLabel: string;
  name: string;
  tagline: string;
  badge: string;
  accent: string;
  lightAccent: string;
  icon: typeof Zap;
  framework: string;
  edgeNodes: string;
  ttfbBase: number;
  lcpBase: number;
  score: number;
  jsPayload: string;
  jsEfficiency: number;
  cacheHitRatio: string;
  cacheHitPercent: number;
  renderStrategy: string;
  topology: {
    edge: string;
    runtime: string;
    cache: string;
    data: string;
  };
}

const TRAFFIC_TIERS = [
  { id: "startup", label: "10K", caption: "Startup", volume: 10000 },
  { id: "scale", label: "150K", caption: "Scale-Up", volume: 150000 },
  { id: "surge", label: "500K+", caption: "Enterprise Surge", volume: 500000 },
] as const;

const ARCHITECTURES: Record<ArchitectureType, ArchConfig> = {
  NEXTJS_EDGE: {
    id: "NEXTJS_EDGE",
    shortLabel: "Next.js Edge",
    name: "Next.js Edge Engine",
    tagline: "React Server Components + Global Edge Streaming Architecture",
    badge: "RECOMMENDED // TIER 1",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Zap,
    framework: "Next.js 16 + React 19 + Turbopack",
    edgeNodes: "320+ Global Edge PoPs",
    ttfbBase: 22,
    lcpBase: 0.65,
    score: 99,
    jsPayload: "42 KB",
    jsEfficiency: 97,
    cacheHitRatio: "99.4%",
    cacheHitPercent: 99,
    renderStrategy: "React Server Components (RSC) + Streaming ISR",
    topology: {
      edge: "Vercel / Cloudflare CDN",
      runtime: "V8 Edge Isolates",
      cache: "Edge KV & ISR",
      data: "PostgreSQL Pool",
    },
  },
  HEADLESS_COMMERCE: {
    id: "HEADLESS_COMMERCE",
    shortLabel: "Headless Commerce",
    name: "Headless Shopify & Hydrogen",
    tagline: "Decoupled Storefront with Sub-Second Product Filtering",
    badge: "HIGH CONVERSION RETAIL",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: ShoppingBag,
    framework: "Shopify Hydrogen + Oxygen Edge + Storefront API",
    edgeNodes: "285+ Global PoPs",
    ttfbBase: 32,
    lcpBase: 0.78,
    score: 98,
    jsPayload: "54 KB",
    jsEfficiency: 95,
    cacheHitRatio: "98.8%",
    cacheHitPercent: 99,
    renderStrategy: "Dynamic Edge Hydration + Micro-Frontend Cart",
    topology: {
      edge: "Shopify Oxygen CDN",
      runtime: "Storefront GraphQL",
      cache: "SWR Edge Cache",
      data: "Shopify Plus Core",
    },
  },
  CLOUD_SAAS: {
    id: "CLOUD_SAAS",
    shortLabel: "Cloud SaaS",
    name: "Enterprise Cloud SaaS",
    tagline: "Full-Stack Microservices with Distributed Redis & PostgreSQL",
    badge: "MISSION CRITICAL SAAS",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Server,
    framework: "Next.js + Node.js / Go + Redis + PostgreSQL",
    edgeNodes: "Multi-Region Cloud + Edge Gateways",
    ttfbBase: 38,
    lcpBase: 0.84,
    score: 97,
    jsPayload: "78 KB",
    jsEfficiency: 91,
    cacheHitRatio: "96.2%",
    cacheHitPercent: 96,
    renderStrategy: "Hybrid SSR + Edge WebSocket Channels",
    topology: {
      edge: "Edge API Gateway",
      runtime: "Microservices Cluster",
      cache: "Redis Enterprise",
      data: "Aurora PostgreSQL",
    },
  },
  LEGACY_MONOLITH: {
    id: "LEGACY_MONOLITH",
    shortLabel: "Legacy CMS",
    name: "Legacy Monolithic CMS",
    tagline: "Traditional PHP Theme + Heavy Plugins on Shared Hosting",
    badge: "LEGACY ARCHITECTURE",
    accent: "#FF2D55",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    framework: "Monolithic CMS (Traditional WordPress / Drupal)",
    edgeNodes: "Single Origin Data Center",
    ttfbBase: 520,
    lcpBase: 3.9,
    score: 42,
    jsPayload: "1,520 KB",
    jsEfficiency: 18,
    cacheHitRatio: "26.4%",
    cacheHitPercent: 26,
    renderStrategy: "Server-Side PHP Compilation on Every Hit",
    topology: {
      edge: "Single Apache Origin",
      runtime: "Single-Thread PHP",
      cache: "Local Disk Cache",
      data: "Shared MySQL DB",
    },
  },
};

const stats: readonly WebDevStat[] = [
  {
    id: "01",
    tag: "GOOGLE SLA",
    from: 0,
    to: 99,
    suffix: "/100",
    label: "PageSpeed Score",
    desc: "Guaranteed 99/100 Core Web Vitals on both mobile and desktop views.",
    status: "Core Web Vitals Green",
    icon: Gauge,
    color: "#00FFA3",
    lightColor: "#087C59",
  },
  {
    id: "02",
    tag: "EDGE SPEED",
    from: 0,
    to: 0.8,
    decimals: 1,
    suffix: "s",
    label: "Average LCP Load",
    desc: "Sub-second Largest Contentful Paint across 320+ global edge CDN PoPs.",
    status: "Sub-30ms TTFB",
    icon: Zap,
    color: "#00E5FF",
    lightColor: "#087889",
  },
  {
    id: "03",
    tag: "PRECISION",
    from: 0,
    to: 100,
    suffix: "%",
    label: "On-Time Delivery",
    desc: "Strict sprint milestones with automated CI/CD staging verification.",
    status: "Zero Launch Delays",
    icon: ShieldCheck,
    color: "#6324FC",
    lightColor: "#5220C6",
  },
  {
    id: "04",
    tag: "PROVEN",
    from: 0,
    to: 500,
    suffix: "+",
    label: "Enterprise Builds",
    desc: "Engineered for clients across the US, UK, Canada, Australia & UAE.",
    status: "25+ Global Markets",
    icon: Globe,
    color: "#F59E0B",
    lightColor: "#985600",
  },
];

const subServices = [
  {
    id: "01",
    title: "Next.js & Edge Architectures",
    slug: "/services/web-dev/nextjs-architectures",
    tagline: "React Server Components, Edge Runtimes & Sub-Second Delivery",
    badge: "TRACK 01 // REACT 19",
    keyMetric: "Sub-30ms",
    keyMetricLabel: "Global Edge TTFB",
    benchmarks: [
      { value: "Sub-30ms", label: "Global Edge TTFB" },
      { value: "-80% JS", label: "Client Bundle Cut" },
      { value: "3–6 Wks", label: "Launch Sprint" },
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Cpu,
    description:
      "The gold standard for modern web engineering. We harness React Server Components, Edge Middleware, and granular ISR caching to cut client-side JavaScript by up to 80% and achieve instant global load times.",
    highlights: [
      "React Server Components (RSC) for zero-bloat client bundles",
      "Sub-30ms global TTFB via Vercel / Cloudflare Edge isolates",
      "On-Demand Incremental Static Regeneration (ISR)",
      "Strict TypeScript typing & Core Web Vitals CI/CD budgets",
    ],
    techPills: ["Next.js 16", "React 19", "Turbopack", "Edge Middleware", "Vercel"],
  },
  {
    id: "02",
    title: "Headless Commerce & Shopify Plus",
    slug: "/services/web-dev/headless-commerce",
    tagline: "Decoupled Storefronts Engineered for Maximum Conversion",
    badge: "TRACK 02 // HIGH CONVERSION",
    keyMetric: "+38%",
    keyMetricLabel: "Avg. Conversion Lift",
    benchmarks: [
      { value: "+38%", label: "Avg. Conversion Lift" },
      { value: "<300ms", label: "Product Renders" },
      { value: "4–6 Wks", label: "Zero-Downtime Go-Live" },
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: ShoppingBag,
    description:
      "Break free from sluggish monolithic themes. We build decoupled Shopify and custom headless e-commerce stores with sub-second product filtering, zero-lag micro-cart interactions, and seamless inventory sync.",
    highlights: [
      "Sub-300ms product page renders & instant faceted search",
      "Shopify Storefront API & Hydrogen custom storefronts",
      "Multi-currency, localized tax, and cross-border edge routing",
      "Average +38% conversion rate lift over standard themes",
    ],
    techPills: ["Shopify Plus", "Hydrogen", "Storefront API", "Stripe Connect", "Algolia"],
  },
  {
    id: "03",
    title: "Custom Web Applications & SaaS",
    slug: "/services/web-dev/custom-web-apps",
    tagline: "Full-Stack Cloud Platforms, Multi-Tenant SaaS & Custom APIs",
    badge: "TRACK 03 // CLOUD NATIVE",
    keyMetric: "99.99%",
    keyMetricLabel: "Multi-Tenant SLA",
    benchmarks: [
      { value: "99.99%", label: "Multi-Tenant SLA" },
      { value: "RLS + RBAC", label: "Enterprise Security" },
      { value: "6–12 Wks", label: "Full-Stack Delivery" },
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Code,
    description:
      "When off-the-shelf software falls short, we engineer bespoke, high-concurrency cloud web applications — from multi-tenant SaaS engines to real-time analytics dashboards and custom API automation fabrics.",
    highlights: [
      "Multi-tenant SaaS architectures with Row-Level Security (RLS)",
      "Real-time WebSocket streams and interactive dashboards",
      "Custom REST & GraphQL microservices with Redis caching",
      "Containerized Docker / AWS deployments with 99.99% uptime",
    ],
    techPills: ["Node.js", "Python", "PostgreSQL", "Redis", "GraphQL / tRPC"],
  },
] as const;

const protocolStages = [
  {
    id: "01",
    title: "Discovery & System Architecture",
    subtitle: "Technical Blueprint & Data Modeling",
    description:
      "Before writing a single line of code, we construct a rigorous technical architecture plan: database entity schemas, edge routing topologies, third-party API contracts, and non-negotiable performance budgets.",
    deliverables: [
      "Architecture Blueprint Doc",
      "ERD & Database Schemas",
      "Security & Auth Audit",
      "Lighthouse Budget SLA",
    ],
    icon: Boxes,
    color: "#6324FC",
    lightColor: "#5220C6",
  },
  {
    id: "02",
    title: "Frontend & RSC Orchestration",
    subtitle: "Component Architecture & Micro-Interactions",
    description:
      "We build modular, accessible design systems using React Server Components, zero-runtime CSS tokens, and Framer Motion micro-animations — ensuring 60 FPS fluidity with near-zero client JavaScript footprint.",
    deliverables: [
      "Tokenized Component Library",
      "Streaming SSR Wireframes",
      "Mobile Gestures & UX",
      "WCAG 2.1 AA/AAA Accessibility",
    ],
    icon: Layers,
    color: "#00E5FF",
    lightColor: "#087889",
  },
  {
    id: "03",
    title: "Distributed Backend & API Fabric",
    subtitle: "High-Concurrency Services & Edge Caching",
    description:
      "Engineering high-speed data layers with PostgreSQL, Redis caching, and edge middleware. Every endpoint is protected with rate-limiting, strict schema validation (Zod), and automated regression test suites.",
    deliverables: [
      "Type-Safe tRPC / GraphQL APIs",
      "Distributed Redis Cache",
      "Automated Migration Scripts",
      "Automated Test Coverage Suite",
    ],
    icon: Server,
    color: "#00FFA3",
    lightColor: "#087C59",
  },
  {
    id: "04",
    title: "Global Edge Rollout & Observability",
    subtitle: "Zero-Downtime CI/CD & Active Telemetry",
    description:
      "Deploying across 300+ edge locations worldwide with automated rollback pipelines, synthetic uptime monitoring, and Sentry/Datadog real-time error tracking. We stay engaged long after go-live.",
    deliverables: [
      "Global CDN Edge Config",
      "Synthetic Real-User Monitoring",
      "Automated Sentry Tracking",
      "30-Day Post-Launch SLA",
    ],
    icon: ShieldCheck,
    color: "#F59E0B",
    lightColor: "#985600",
  },
] as const;

const techStack = [
  {
    name: "Next.js 16",
    category: "Full-Stack Framework",
    desc: "App Router, React Server Components & Turbopack bundler.",
    color: "#00FFA3",
    lightColor: "#087C59",
  },
  {
    name: "React 19",
    category: "Core UI Library",
    desc: "Server actions, asset loading, and concurrent rendering engine.",
    color: "#00E5FF",
    lightColor: "#087889",
  },
  {
    name: "TypeScript",
    category: "Strict Typing",
    desc: "End-to-end type safety eliminating runtime null reference bugs.",
    color: "#3B82F6",
    lightColor: "#1D4ED8",
  },
  {
    name: "Tailwind CSS",
    category: "Design Engine",
    desc: "Atomic, zero-runtime CSS with tokenized light/dark harmonies.",
    color: "#38BDF8",
    lightColor: "#0369A1",
  },
  {
    name: "Cloudflare & Vercel",
    category: "Global Edge CDN",
    desc: "Sub-20ms edge compute nodes deployed across 300+ cities.",
    color: "#F38020",
    lightColor: "#C2410C",
  },
  {
    name: "PostgreSQL & Supabase",
    category: "Relational Database",
    desc: "ACID-compliant relational database with Row Level Security.",
    color: "#3ECF8E",
    lightColor: "#087C59",
  },
  {
    name: "Redis Enterprise",
    category: "High-Speed Cache",
    desc: "Sub-millisecond in-memory caching and real-time pub/sub queues.",
    color: "#FF4438",
    lightColor: "#B91C1C",
  },
  {
    name: "GraphQL & tRPC",
    category: "API Layer",
    desc: "Unified data fetching protocols with zero over-fetching overhead.",
    color: "#E10098",
    lightColor: "#9D174D",
  },
] as const;

const battlecardComparison = {
  legacy: [
    "Bloated PHP theme with 40+ third-party WordPress plugins",
    "Sluggish 3.5s – 6.0s mobile load times causing 53%+ bounce rates",
    "Frequent server crashes when traffic spikes from paid ads or PR",
    "Heavy client-side script payloads exceeding 1.5MB on initial visit",
    "Constant vulnerability patches and fragile database backup headaches",
  ],
  injaazh: [
    "Next.js App Router with React Server Components & zero bloat",
    "Guaranteed sub-second LCP and 99/100 Google Core Web Vitals",
    "Serverless auto-scaling handling 500k+ concurrent visits smoothly",
    "Ultra-lean client bundles (<50KB) served from the nearest edge node",
    "Enterprise security headers, automated CI/CD rollback, and 99.99% uptime",
  ],
} as const;

const faqs = [
  {
    q: "Why do you specialize in Next.js and Headless Architectures?",
    a: "Next.js and headless architectures deliver unmatched speed, security, and scalability. By separating the frontend presentation layer from the backend database and deploying React Server Components to global edge nodes, we guarantee sub-second load times and 99/100 Core Web Vitals. This directly translates to higher Google search rankings and dramatically improved ad conversion rates.",
  },
  {
    q: "Can you migrate our existing WordPress or Shopify store without downtime?",
    a: "Yes. We execute seamless zero-downtime migrations. For Shopify clients, we connect your existing product catalog, customer records, and orders via the Shopify Storefront API while replacing the sluggish theme frontend with a lightning-fast Hydrogen or Next.js edge storefront. Your operations continue running without interruption.",
  },
  {
    q: "How do you guarantee a 99/100 PageSpeed score?",
    a: "We engineer for performance from day one: React Server Components eliminate unnecessary client JavaScript, dynamic image optimization delivers next-gen WebP/AVIF formats at exact viewport dimensions, critical CSS is inlined, and static assets are cached on 320+ edge CDN points worldwide. We back our performance targets with an SLA.",
  },
  {
    q: "What is your typical project timeline for custom web development?",
    a: "Standard Next.js brand architectures and headless commerce builds typically launch within 3 to 6 weeks from technical blueprint sign-off. Highly complex custom web applications and multi-tenant SaaS platforms range between 6 to 12 weeks. We operate in weekly sprints with live staging URLs so you see constant progress.",
  },
  {
    q: "Do you offer post-launch maintenance and continuous optimization?",
    a: "Absolutely. Every engagement includes a dedicated post-launch warranty window. Beyond launch, we offer enterprise retainer tiers covering proactive security audits, continuous Core Web Vitals monitoring, synthetic uptime tracking, and on-demand engineering pods to roll out new features as your business scales.",
  },
] as const;

// -------------------------------------------------------------
// Main Component
// -------------------------------------------------------------
export default function WebDevClient() {
  const { openModal } = useProjectModal();

  const [activeTrack, setActiveTrack] = useState<number>(0);
  const [activeArch, setActiveArch] = useState<ArchitectureType>("NEXTJS_EDGE");
  const [trafficVolume, setTrafficVolume] = useState<number>(150000);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [mobileOpenTrack, setMobileOpenTrack] = useState<number | null>(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  function handleTrackSelect(idx: number) {
    setActiveTrack(idx);
    setMobileOpenTrack((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setActiveTab(idx);
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  const selectedTrack = subServices[activeTrack];
  const SelectedTrackIcon = selectedTrack.icon;

  function handleTrackKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % subServices.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + subServices.length) % subServices.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = subServices.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveTrack(nextIdx);
      const nextBtn = document.getElementById(`web-track-tab-${subServices[nextIdx].id}`);
      nextBtn?.focus();
    }
  }

  const selectedArch = ARCHITECTURES[activeArch];
  const isLegacyArch = activeArch === "LEGACY_MONOLITH";

  // Homepage-style 3D mouse-tracking tilt for the Benchmark Telemetry Card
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

  const dynamicMetrics = useMemo(() => {
    const trafficFactor = trafficVolume / 150000;
    let ttfb = selectedArch.ttfbBase;
    let lcp = selectedArch.lcpBase;
    let score = selectedArch.score;

    if (activeArch === "LEGACY_MONOLITH") {
      ttfb = Math.round(selectedArch.ttfbBase * (1 + trafficFactor * 0.95));
      lcp = Number((selectedArch.lcpBase * (1 + trafficFactor * 0.8)).toFixed(2));
      score = Math.max(18, Math.round(selectedArch.score - trafficFactor * 14));
    } else {
      ttfb = Math.round(selectedArch.ttfbBase + Math.min(12, trafficFactor * 3));
      lcp = Number((selectedArch.lcpBase + Math.min(0.15, trafficFactor * 0.04)).toFixed(2));
    }

    const ttfbScore =
      activeArch === "LEGACY_MONOLITH"
        ? Math.max(12, Math.round(32 - trafficFactor * 7))
        : Math.max(88, Math.min(99, Math.round(100 - ttfb * 0.14)));

    return { ttfb, lcp, score, ttfbScore };
  }, [selectedArch, activeArch, trafficVolume]);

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

    const section = document.getElementById("sub-services");
    if (!section) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  const activeStage = protocolStages[activeTab];
  const ActiveStageIcon = activeStage.icon;

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & INTEGRATED TELEMETRY STRIP
            ========================================================= */}
        <section
          aria-labelledby="webdev-hero-title"
          className="relative w-full pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          {/* Architectural Grid + GPU-Accelerated Ambient Glows */}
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
            {/* Top Back Link & Telemetry Badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <ServiceBackLink href="/services" label="Back to Services" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
                  WEB ENGINEERING // PILLAR 01
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  320+ EDGE POPS ACTIVE
                </span>
              </div>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="webdev-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  ENTERPRISE <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    WEB
                  </span>
                  <span className="stroke-text opacity-95">ENGINEERING.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  We don&apos;t build bloated sites that crumble under traffic
                  spikes. We architect high-concurrency Next.js platforms,
                  headless commerce stores, and cloud web applications engineered
                  to load in under a second.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Next.js 16 &amp; RSC
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Sub-Second LCP
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    99+ Vitals SLA
                  </span>
                </div>
              </div>
            </div>

            {/* Architecture Capability Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Next.js 16 App Router",
                "React Server Components",
                "Sub-Second Edge CDN",
                "Headless Commerce",
                "TypeScript Strict",
                "Core Web Vitals 99+",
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
                Launch Architecture Audit
              </ServiceAuditCta>

              <a
                href="#sub-services"
                onClick={scrollToTracks}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore 3 Core Tracks</span>
                <ArrowDown aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card Integrated Telemetry Strip with Animated Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              {stats.map((stat, i) => (
                <WebDevMetricCard key={stat.id} stat={stat} idx={i} />
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            2. CORE SUB-SERVICES UNIFIED SPLIT CONSOLE
            ========================================================= */}
        <section
          id="sub-services"
          aria-labelledby="sub-services-heading"
          className="relative w-full py-16 md:py-24 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    SPECIALIZED ARCHITECTURAL DIVISIONS
                  </span>
                </div>
                <h2
                  id="sub-services-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  OUR 3 CORE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    WEB
                  </span>
                  <br />
                  <span className="stroke-text opacity-95">TRACKS.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                Select an architectural division below to inspect its SLA
                benchmarks, deliverables, and production stack — or jump
                straight into its full technical specification.
              </p>
            </div>

            {/* Unified Architectural Split Console (Zero Awkward Whitespace) */}
            <div className="relative rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.09] shadow-xl dark:shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Top Console Accent Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-30 transition-all duration-500"
                style={{
                  background: `linear-gradient(90deg, ${selectedTrack.accent}, #6324FC 55%, transparent)`,
                }}
              />

              {/* Left 5 Columns: Recessed Navigation Rail */}
              <div className="lg:col-span-5 bg-[#FAF9F6] dark:bg-[#08080D] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/[0.08] p-3.5 sm:p-5 flex flex-col">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-black/[0.07] dark:border-white/[0.07] font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                  <span>01–03 // ENGINEERING TRACKS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Core web engineering tracks"
                  aria-orientation="vertical"
                  className="flex-1 flex flex-col gap-2.5"
                >
                  {subServices.map((sub, i) => {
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
                        {/* Active Left Vertical Accent Indicator */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full transition-all duration-300 bg-[var(--tr-bar-light)] dark:bg-[var(--tr-bar-dark)] ${
                            isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                          }`}
                          style={
                            {
                              "--tr-bar-light": sub.lightAccent,
                              "--tr-bar-dark": sub.accent,
                            } as CSSProperties
                          }
                        />

                        {/* Primary Tab Selector Button */}
                        <button
                          type="button"
                          role="tab"
                          id={`web-track-tab-${sub.id}`}
                          aria-selected={isActive}
                          aria-controls={`web-track-panel-${sub.id}`}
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
                                className="w-5 h-5 text-[color:var(--tr-ic-light)] dark:text-[color:var(--tr-ic-dark)]"
                                style={
                                  {
                                    "--tr-ic-light": sub.lightAccent,
                                    "--tr-ic-dark": sub.accent,
                                  } as CSSProperties
                                }
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span
                                  className="font-mono text-[11px] font-bold tracking-wider uppercase text-[color:var(--tr-bg-light)] dark:text-[color:var(--tr-bg-dark)]"
                                  style={
                                    {
                                      "--tr-bg-light": sub.lightAccent,
                                      "--tr-bg-dark": sub.accent,
                                    } as CSSProperties
                                  }
                                >
                                  {sub.badge}
                                </span>
                                {isActive && (
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse bg-[var(--tr-dot-light)] dark:bg-[var(--tr-dot-dark)]"
                                    style={
                                      {
                                        "--tr-dot-light": sub.lightAccent,
                                        "--tr-dot-dark": sub.accent,
                                      } as CSSProperties
                                    }
                                  />
                                )}
                              </div>
                              <div
                                className={`font-heading normal-case text-base sm:text-lg font-bold leading-snug transition-colors ${
                                  isActive
                                    ? "text-neutral-900 dark:text-white"
                                    : "text-neutral-800 dark:text-white/80 group-hover/row:text-neutral-900 dark:group-hover/row:text-white"
                                }`}
                              >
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
                              className="shrink-0 font-bold text-[color:var(--tr-mt-light)] dark:text-[color:var(--tr-mt-dark)]"
                              style={
                                {
                                  "--tr-mt-light": sub.lightAccent,
                                  "--tr-mt-dark": sub.accent,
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
                              {/* 3-Column Compact SLA Strip */}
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

              {/* Right 7 Columns (Desktop Only): Integrated CardSpotlight Detail Stage */}
              <div className="hidden lg:flex lg:col-span-7">
                <CardSpotlight
                  color={selectedTrack.accent}
                  elevation="none"
                  showBrackets={false}
                  id={`web-track-panel-${selectedTrack.id}`}
                  role="tabpanel"
                  aria-labelledby={`web-track-tab-${selectedTrack.id}`}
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
                        {/* Detail Stage Header */}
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
                              className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--dt-ic-light)] dark:text-[color:var(--dt-ic-dark)]"
                              style={
                                {
                                  "--dt-ic-light": selectedTrack.lightAccent,
                                  "--dt-ic-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border uppercase mb-1.5 text-[color:var(--dt-bg-light)] dark:text-[color:var(--dt-bg-dark)]"
                              style={
                                {
                                  borderColor: `${selectedTrack.accent}38`,
                                  backgroundColor: `${selectedTrack.accent}12`,
                                  "--dt-bg-light": selectedTrack.lightAccent,
                                  "--dt-bg-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedTrack.badge}
                            </span>
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                              {selectedTrack.title}
                            </h3>
                            <p
                              className="font-mono text-[11px] sm:text-xs tracking-wider uppercase mt-1 font-semibold text-[color:var(--dt-tg-light)] dark:text-[color:var(--dt-tg-dark)]"
                              style={
                                {
                                  "--dt-tg-light": selectedTrack.lightAccent,
                                  "--dt-tg-dark": selectedTrack.accent,
                                } as CSSProperties
                              }
                            >
                              {selectedTrack.tagline}
                            </p>
                          </div>
                        </div>

                        {/* 3-Column Compact SLA Benchmark Strip */}
                        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                          {selectedTrack.benchmarks.map((bm, bmIdx) => (
                            <div
                              key={bm.label}
                              className="px-3.5 py-3 rounded-xl bg-[#F5F5F0]/85 dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-sm motion-safe:hover:-translate-y-0.5"
                            >
                              <div
                                className={`font-heading text-lg sm:text-2xl font-bold leading-none tabular-nums ${
                                  bmIdx === 0
                                    ? "text-[color:var(--dt-bm-light)] dark:text-[color:var(--dt-bm-dark)]"
                                    : "text-neutral-900 dark:text-white"
                                }`}
                                style={
                                  bmIdx === 0
                                    ? ({
                                        "--dt-bm-light": selectedTrack.lightAccent,
                                        "--dt-bm-dark": selectedTrack.accent,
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

                        {/* Concise Description */}
                        <p className="font-sans font-normal dark:font-light text-sm sm:text-[15px] text-neutral-700 dark:text-white/75 leading-relaxed">
                          {selectedTrack.description}
                        </p>

                        {/* 2x2 Architectural Deliverables Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedTrack.highlights.map((h) => (
                            <div
                              key={h}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5F5F0]/75 dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] text-[13px] text-neutral-800 dark:text-white/85 transition-all duration-300 hover:border-[#6324FC]/35 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-xs motion-safe:hover:-translate-y-0.5"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--dt-ck-light)] dark:text-[color:var(--dt-ck-dark)]"
                                style={
                                  {
                                    "--dt-ck-light": selectedTrack.lightAccent,
                                    "--dt-ck-dark": selectedTrack.accent,
                                  } as CSSProperties
                                }
                              />
                              <span className="leading-snug">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Footer: Tech Stack Pills + Primary Spec CTA */}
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
            3. PERFORMANCE BENCHMARK STUDIO (HOMEPAGE SIGNATURE STYLE)
            ========================================================= */}
        <section
          aria-labelledby="simulator-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06] overflow-hidden"
        >
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.09)_0%,transparent_70%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-[#00FFA3] text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                <span>BENCHMARK STUDIO // LIVE TELEMETRY</span>
              </div>
              <h2
                id="simulator-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                EDGE SPEED{" "}
                <span className="italic text-[#6324FC]">BENCHMARK</span>{" "}
                <span className="stroke-text opacity-95">STUDIO.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Switch stack architectures and traffic tiers to see how modern
                edge engineering outperforms legacy monoliths under load.
              </p>
            </div>

            {/* Homepage Signature Spinning Conic-Gradient Switcher (2x2 Grid on Mobile, Pill Row on Desktop) */}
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
                  aria-label="Compare stack architectures"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(ARCHITECTURES) as ArchitectureType[]).map((key) => {
                    const arch = ARCHITECTURES[key];
                    const ArchIcon = arch.icon;
                    const isSelected = activeArch === key;
                    const isLegacyKey = key === "LEGACY_MONOLITH";

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`arch-bench-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="arch-bench-panel"
                        onClick={() => setActiveArch(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActiveArch(key);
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
                          <ArchIcon
                            aria-hidden="true"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                            style={
                              isSelected
                                ? { color: "#ffffff", stroke: "#ffffff" }
                                : undefined
                            }
                          />
                          <span>{arch.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2-Column Cinematic Split (Mobile: Telemetry Card FIRST so score changes are visible immediately on tap) */}
            <div
              id="arch-bench-panel"
              role="tabpanel"
              aria-labelledby={`arch-bench-tab-${activeArch}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Left 6 Columns (Desktop) / Second (Mobile): Narrative, Load Tier Chips & Clean Flow Diagram */}
              <div className="order-2 lg:order-1 lg:col-span-6 space-y-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedArch.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-[1.5px] bg-[var(--ab-bar-light)] dark:bg-[var(--ab-bar-dark)]"
                        style={
                          {
                            "--ab-bar-light": selectedArch.lightAccent,
                            "--ab-bar-dark": selectedArch.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--ab-light)] dark:text-[color:var(--ab-dark)]"
                        style={
                          {
                            "--ab-light": selectedArch.lightAccent,
                            "--ab-dark": selectedArch.accent,
                          } as CSSProperties
                        }
                      >
                        {selectedArch.badge}
                      </span>
                    </div>

                    <h3 className="font-heading normal-case text-3xl sm:text-5xl leading-[0.95] tracking-tight text-neutral-900 dark:text-white">
                      {selectedArch.name}
                    </h3>

                    <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/45 pl-5">
                      {selectedArch.tagline}. Built on{" "}
                      <span className="font-medium text-neutral-900 dark:text-white">
                        {selectedArch.framework}
                      </span>{" "}
                      powered by{" "}
                      <span className="font-medium text-neutral-900 dark:text-white">
                        {selectedArch.renderStrategy}
                      </span>
                      .
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Compact Traffic Load Scenario Pills (Desktop — shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50">
                      TRAFFIC SURGE SCENARIO
                    </span>
                    <span className="font-mono text-xs font-bold text-[#5220C6] dark:text-[#A78BFA] tabular-nums">
                      {trafficVolume.toLocaleString()} SESSIONS / MO
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Select monthly traffic load tier"
                    className="grid grid-cols-3 gap-2.5"
                  >
                    {TRAFFIC_TIERS.map((tier) => {
                      const isActiveTier = trafficVolume === tier.volume;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          aria-pressed={isActiveTier}
                          onClick={() => setTrafficVolume(tier.volume)}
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
                            {tier.label}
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

                {/* Clean 4-Node Visual Edge Request Pipeline */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    REQUEST EXECUTION FLOW
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      {
                        step: "01",
                        label: "Edge",
                        value: selectedArch.topology.edge,
                        icon: Globe,
                      },
                      {
                        step: "02",
                        label: "Compute",
                        value: selectedArch.topology.runtime,
                        icon: Cpu,
                      },
                      {
                        step: "03",
                        label: "Cache",
                        value: selectedArch.topology.cache,
                        icon: Layers,
                      },
                      {
                        step: "04",
                        label: "Data",
                        value: selectedArch.topology.data,
                        icon: Database,
                      },
                    ].map((node, nodeIdx) => (
                      <div
                        key={node.step}
                        className="relative p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:border-[#6324FC]/45 hover:shadow-md motion-safe:hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <node.icon
                            aria-hidden="true"
                            className="w-4 h-4 text-[color:var(--nd-light)] dark:text-[color:var(--nd-dark)]"
                            style={
                              {
                                "--nd-light": selectedArch.lightAccent,
                                "--nd-dark": selectedArch.accent,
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

              {/* Right 6 Columns (Desktop) / First (Mobile): Homepage-Style 3D-Tilt Floating Telemetry Card */}
              <div className="order-1 lg:order-2 lg:col-span-6 relative group/telemetry perspective-[1000px]">
                {/* Outer Hover Aura Glow (Mirrors Homepage DigitalExperience) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-0 group-hover/telemetry:opacity-100 transition-opacity duration-700 ${
                    isLegacyArch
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
                    color={isLegacyArch ? "#F43F5E" : "#6324FC"}
                    elevation="none"
                    className="rounded-[1.75rem] lg:rounded-[2rem] bg-white dark:bg-[#0D0D14] border border-black/10 dark:border-white/10 p-5 sm:p-7 lg:p-10 shadow-xl dark:shadow-2xl overflow-hidden transition-colors duration-500 group-hover/telemetry:border-[#6324FC]/35 dark:group-hover/telemetry:border-white/20"
                  >
                    {/* Top Shimmer Sweep */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#6324FC]/60 dark:via-[#00E5FF]/60 to-transparent -translate-x-full group-hover/telemetry:translate-x-full transition-transform duration-1000 ease-out z-20"
                    />

                    {/* GPU-Accelerated Ambient Corner Glows */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full transition-opacity duration-500 ${
                        isLegacyArch
                          ? "bg-[radial-gradient(circle,rgba(244,63,94,0.18)_0%,transparent_70%)]"
                          : "bg-[radial-gradient(circle,rgba(99,36,252,0.18)_0%,transparent_70%)]"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full transition-opacity duration-500 ${
                        isLegacyArch
                          ? "bg-[radial-gradient(circle,rgba(249,115,22,0.12)_0%,transparent_70%)]"
                          : "bg-[radial-gradient(circle,rgba(0,229,255,0.14)_0%,transparent_70%)]"
                      }`}
                    />

                    <div className="relative z-10" style={{ transform: "translateZ(24px)" }}>
                    {/* Mobile Compact Active Stack Header (keeps title + live scores in 1 viewport) */}
                    <div className="lg:hidden flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold text-[#5220C6] dark:text-[#A78BFA] truncate">
                          {selectedArch.badge}
                        </div>
                        <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
                          {selectedArch.name}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA] tabular-nums">
                        {trafficVolume >= 500000 ? "500K+" : `${Math.round(trafficVolume / 1000)}K`} / MO
                      </span>
                    </div>

                    {/* Top 2 Hero KPIs (Mirrors Homepage DigitalExperience Card) */}
                    <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-7 mb-4 lg:mb-7 border-b border-black/10 dark:border-white/[0.08]">
                      <div>
                        <div
                          className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter tabular-nums leading-none ${
                            isLegacyArch
                              ? "text-[#BE123C] dark:text-[#FF2D55]"
                              : "text-neutral-900 dark:text-white"
                          }`}
                        >
                          {dynamicMetrics.score}
                          <span className="text-xl sm:text-2xl text-neutral-400 dark:text-white/35 font-normal">
                            /100
                          </span>
                        </div>
                        <div className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                          LIGHTHOUSE SCORE
                        </div>
                      </div>

                      <div>
                        <div
                          className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter tabular-nums leading-none ${
                            isLegacyArch
                              ? "text-[#BE123C] dark:text-[#FF2D55]"
                              : "text-neutral-900 dark:text-white"
                          }`}
                        >
                          {dynamicMetrics.lcp}
                          <span className="text-xl sm:text-2xl text-neutral-400 dark:text-white/35 font-normal">
                            s
                          </span>
                        </div>
                        <div className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase font-bold text-[#6324FC] dark:text-[#00E5FF] mt-2">
                          LCP LOAD TIME
                        </div>
                      </div>
                    </div>

                    {/* 4 Smooth Animated Gradient Progress Bars */}
                    <div className="space-y-3.5 lg:space-y-5">
                      {[
                        {
                          label: "TIME TO FIRST BYTE",
                          value: `${dynamicMetrics.ttfb} ms`,
                          percent: dynamicMetrics.ttfbScore,
                        },
                        {
                          label: "CORE WEB VITALS",
                          value: `${dynamicMetrics.score}%`,
                          percent: dynamicMetrics.score,
                        },
                        {
                          label: "EDGE CACHE HIT RATIO",
                          value: selectedArch.cacheHitRatio,
                          percent: selectedArch.cacheHitPercent,
                        },
                        {
                          label: "JS BUNDLE EFFICIENCY",
                          value: selectedArch.jsPayload,
                          percent: selectedArch.jsEfficiency,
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
                                isLegacyArch
                                  ? "bg-gradient-to-r from-rose-600 to-amber-500 shadow-[0_0_12px_rgba(225,29,72,0.4)]"
                                  : "bg-gradient-to-r from-[#6324FC] to-[#00E5FF] shadow-[0_0_14px_rgba(99,36,252,0.45)]"
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mobile Inline Traffic Surge Toggle (fits all controls in 1 viewport) */}
                    <div className="lg:hidden mt-4 pt-4 border-t border-black/10 dark:border-white/[0.08]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500 dark:text-white/50">
                          TRAFFIC SURGE
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#5220C6] dark:text-[#A78BFA] tabular-nums">
                          {trafficVolume.toLocaleString()} / MO
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {TRAFFIC_TIERS.map((tier) => {
                          const isActiveTier = trafficVolume === tier.volume;
                          return (
                            <button
                              key={`m-${tier.id}`}
                              type="button"
                              aria-pressed={isActiveTier}
                              onClick={() => setTrafficVolume(tier.volume)}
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
                                {tier.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Clean Telemetry Footer */}
                    <div className="mt-4 lg:mt-7 pt-4 lg:pt-5 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 font-mono text-xs text-neutral-600 dark:text-white/60">
                        <span
                          aria-hidden="true"
                          className={`w-2 h-2 rounded-full motion-safe:animate-pulse ${
                            isLegacyArch ? "bg-rose-500" : "bg-emerald-500"
                          }`}
                        />
                        <span className="font-semibold text-neutral-900 dark:text-white">
                          {isLegacyArch
                            ? "Degraded Under Surge"
                            : "Google Green SLA"}
                        </span>
                        <span aria-hidden="true" className="text-neutral-400">
                          ·
                        </span>
                        <span>{selectedArch.edgeNodes}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openModal()}
                        className="normal-case inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                      >
                        <span>Benchmark My Site</span>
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
            4. 4-STAGE ENGINEERING PROTOCOL LIFECYCLE TABS
            ========================================================= */}
        <section
          aria-labelledby="lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="mb-12 md:mb-14">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold">
                  ENGINEERING LIFECYCLE // 04-STAGE SYSTEM
                </span>
              </div>
              <h2
                id="lifecycle-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
              >
                HOW WE{" "}
                <span className="italic text-[#6324FC]">ENGINEER</span>
                <br />
                <span className="stroke-text opacity-95">WEB SYSTEMS.</span>
              </h2>
            </div>

            {/* Mobile & Tablet (< lg): Inline Expandable Accordion Lifecycle */}
            <div className="lg:hidden space-y-3">
              {protocolStages.map((stage, idx) => {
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
                          className="block font-mono text-xs font-bold mb-1 tracking-widest uppercase text-[color:var(--m-st-light)] dark:text-[color:var(--m-st-dark)]"
                          style={
                            {
                              "--m-st-light": isSelected ? stage.lightColor : "#6B7280",
                              "--m-st-dark": isSelected ? stage.color : "rgba(255,255,255,0.5)",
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
                                  className="p-3 rounded-xl bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-center gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-white/85"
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
              aria-label="Engineering lifecycle stages"
              className="hidden lg:grid lg:grid-cols-4 gap-3 mb-8"
            >
              {protocolStages.map((stage, idx) => {
                const isSelected = activeTab === idx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    id={`stage-tab-${stage.id}`}
                    aria-selected={isSelected}
                    aria-controls={`stage-panel-${stage.id}`}
                    onClick={() => setActiveTab(idx)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveTab(idx);
                    }}
                    className={`normal-case min-h-20 p-5 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between cursor-pointer motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                      isSelected
                        ? "bg-white dark:bg-[#101018] shadow-lg border-[#6324FC]"
                        : "bg-white/75 dark:bg-white/[0.02] border-black/10 dark:border-white/[0.08] hover:border-[#6324FC]/45 hover:shadow-md"
                    }`}
                  >
                    <span
                      className="font-mono text-xs font-bold mb-1.5 tracking-widest uppercase text-[color:var(--st-tab-light)] dark:text-[color:var(--st-tab-dark)]"
                      style={
                        {
                          "--st-tab-light": isSelected ? stage.lightColor : "#6B7280",
                          "--st-tab-dark": isSelected ? stage.color : "rgba(255,255,255,0.5)",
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

            {/* Desktop (lg+): Active Stage Panel (CardSpotlight) */}
            <CardSpotlight
              color={activeStage.color}
              elevation="subtle"
              id={`stage-panel-${activeStage.id}`}
              role="tabpanel"
              aria-labelledby={`stage-tab-${activeStage.id}`}
              className="hidden lg:block p-7 sm:p-10 lg:p-12 rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/10 shadow-xl"
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border text-[color:var(--as-light)] dark:text-[color:var(--as-dark)]"
                    style={
                      {
                        backgroundColor: `${activeStage.color}14`,
                        borderColor: `${activeStage.color}38`,
                        "--as-light": activeStage.lightColor,
                        "--as-dark": activeStage.color,
                      } as CSSProperties
                    }
                  >
                    STAGE {activeStage.id} {"//"} PROTOCOL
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
                        className="p-3.5 rounded-xl bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] flex items-center gap-3 text-sm text-neutral-800 dark:text-white/85"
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

                <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 rounded-2xl bg-[#F5F5F0] dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-center">
                  <div
                    className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-md"
                    style={{
                      backgroundColor: `${activeStage.color}18`,
                      border: `1px solid ${activeStage.color}38`,
                    }}
                  >
                    <ActiveStageIcon
                      aria-hidden="true"
                      className="w-10 h-10 text-[color:var(--asi-light)] dark:text-[color:var(--asi-dark)]"
                      style={
                        {
                          "--asi-light": activeStage.lightColor,
                          "--asi-dark": activeStage.color,
                        } as CSSProperties
                      }
                    />
                  </div>
                  <div className="font-heading text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    Zero Technical Debt
                  </div>
                  <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-white/60 font-sans leading-relaxed">
                    Every deliverable undergoes automated static analysis,
                    Lighthouse CI, and security scanning before milestone
                    approval.
                  </p>
                </div>
              </div>
            </CardSpotlight>
          </div>
        </section>

        {/* =========================================================
            5. HEAD-TO-HEAD ARCHITECTURE BATTLECARDS
            ========================================================= */}
        <section
          aria-labelledby="battlecard-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-[13px] font-mono font-semibold tracking-widest uppercase mb-5">
                <span>HEAD-TO-HEAD BATTLECARD</span>
              </div>
              <h2
                id="battlecard-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-5"
              >
                LEGACY{" "}
                <span className="italic text-[#6324FC]">VS</span>{" "}
                <span className="stroke-text opacity-95">INJAAZH EDGE.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-base sm:text-lg">
                Why leading international enterprises abandon bloated WordPress
                plugins and monolithic tech stacks for our Next.js edge
                engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Legacy Card */}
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
                        Legacy Monoliths &amp; Generic Agencies
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400 uppercase font-bold">
                      HIGH RISK
                    </span>
                  </div>

                  <div className="space-y-3.5 mb-8">
                    {battlecardComparison.legacy.map((point) => (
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
                  Outcome: Lost search rankings, sluggish conversion rates, and
                  constant emergency maintenance.
                </div>
              </CardSpotlight>

              {/* Injaazh Edge Card */}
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
                        Injaazh Edge Engineering
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 uppercase font-bold">
                      99+ LIGHTHOUSE SLA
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
                    Outcome: Sub-second global performance, higher Google rank,
                    and maximum ad ROAS.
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
            6. PRODUCTION TECH STACK RADAR GRID
            ========================================================= */}
        <section
          aria-labelledby="tech-stack-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 md:mb-16 gap-8">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold">
                    ENTERPRISE TOOLING // ZERO LEGACY BLOAT
                  </span>
                </div>
                <h2
                  id="tech-stack-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  PRODUCTION{" "}
                  <span className="italic text-[#6324FC]">TECH</span>{" "}
                  <span className="stroke-text opacity-95">STACK.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                We engineer with cutting-edge, battle-tested technologies
                trusted by high-growth scale-ups and global enterprises.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.04 }}
                  className="h-full"
                >
                  <CardSpotlight
                    color={tech.color}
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
                          className="w-3 h-3 rounded-full bg-[var(--ts-light)] dark:bg-[var(--ts-dark)]"
                          style={
                            {
                              "--ts-light": tech.lightColor,
                              "--ts-dark": tech.color,
                            } as CSSProperties
                          }
                        />
                        <span className="font-mono text-[11px] tracking-wider uppercase text-neutral-500 dark:text-white/45">
                          {tech.category}
                        </span>
                      </div>
                      <h3 className="font-heading normal-case text-2xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#6324FC] dark:group-hover:text-[#C4B5FD] transition-colors">
                        {tech.name}
                      </h3>
                      <p className="font-sans text-sm text-neutral-600 dark:text-white/65 leading-relaxed">
                        {tech.desc}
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
          aria-label="Web development frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="webdev-faq"
              eyebrow="TECHNICAL BRIEFING // QUESTIONS ANSWERED"
              title="FREQUENTLY ASKED"
              accent="QUESTIONS."
              description="Got technical questions about our architecture stack, timelines, or migrations? Here are the answers."
              items={faqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* =========================================================
            8. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="webdev-cta-heading"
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
              <span>START YOUR ARCHITECTURE SPRINT</span>
            </div>

            <h2
              id="webdev-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              READY TO BUILD{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                AT EDGE
              </span>
              <br />
              <span className="stroke-text opacity-95">VELOCITY?</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Send us your current site URL or project brief. Within 24 hours,
              our senior engineering architects will deliver a comprehensive
              technical roadmap and performance audit.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Claim Your Free Audit
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Case Studies</span>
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
                99/100 Core Web Vitals SLA
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                24-Hour Technical Audit
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Zero-Downtime Migrations
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
