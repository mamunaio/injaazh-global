"use client";

import {
  useState,
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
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
  Code2,
  Compass,
  Globe,
  Layers,
  Paintbrush,
  PenTool,
  Rocket,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  Activity,
} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceFaq from "@/components/services/ServiceFaq";

// -------------------------------------------------------------
// Animated Hero Telemetry Counter
// -------------------------------------------------------------
function AnimatedAgencyMetric({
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
    tag: "PRODUCTION TRACK",
    prefix: "",
    target: 500,
    suffix: "+",
    decimals: 0,
    label: "Flagship Digital Builds",
    detail:
      "Web platforms, headless stores, SaaS applications, and growth systems shipped for ambitious companies.",
    status: "PRODUCTION VERIFIED",
    icon: Rocket,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    lightBorderHover: "hover:border-[#6324FC]/45",
  },
  {
    id: "02",
    tag: "GLOBAL FOOTPRINT",
    prefix: "",
    target: 25,
    suffix: "+",
    decimals: 0,
    label: "Countries Served",
    detail:
      "Async-first delivery across the US, UK, Canada, Australia, Europe, and the Middle East with clear timezone overlap.",
    status: "WORLDWIDE DELIVERY",
    icon: Globe,
    accent: "#00E5FF",
    lightAccent: "#087889",
    lightBorderHover: "hover:border-[#00E5FF]/50",
  },
  {
    id: "03",
    tag: "SENIOR EXECUTION",
    prefix: "",
    target: 100,
    suffix: "%",
    decimals: 0,
    label: "Principal-Led Squads",
    detail:
      "The architects, designers, and SEOs who scope your roadmap are the exact people who build and ship it.",
    status: "ZERO JUNIOR HANDOFF",
    icon: Users,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    lightBorderHover: "hover:border-[#00FFA3]/50",
  },
  {
    id: "04",
    tag: "OWNERSHIP MODEL",
    prefix: "",
    target: 100,
    suffix: "%",
    decimals: 0,
    label: "Client IP & Code Control",
    detail:
      "Every repo, Figma library, analytics property, and cloud account stays inside your organization from day one.",
    status: "ZERO LOCK-IN",
    icon: ShieldCheck,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    lightBorderHover: "hover:border-[#F59E0B]/50",
  },
];

// -------------------------------------------------------------
// 2. Operating Principles — Unified Split Console (4 Pillars)
// -------------------------------------------------------------
const operatingPrinciples = [
  {
    id: "01",
    tag: "DIRECT ACCESS",
    title: "Zero Account-Manager Telephone",
    subtitle: "Speak directly with the engineers, designers, and strategists doing the actual work.",
    icon: Users,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    summary:
      "Traditional agencies put non-technical account managers between you and the builders, slowing decisions and losing nuance. At Injaazh, you share Slack and Linear channels directly with your principal squad.",
    kpis: [
      { value: "Direct", label: "BUILDER SLACK" },
      { value: "< 24h", label: "ASYNC RESPONSE" },
      { value: "Founder", label: "REVIEWED QA" },
    ],
    deliverables: [
      "Shared Slack channel with your actual engineering & design leads",
      "Weekly Loom walkthroughs of live staging builds",
      "Real-time Linear / Jira visibility into every active ticket",
      "Zero pitch-team bait-and-switch after contract signature",
    ],
    tags: ["Senior-Only", "Slack Direct", "Linear Boards", "Loom Demos"],
  },
  {
    id: "02",
    tag: "INTEGRATED STACK",
    title: "Six Disciplines Under One Roof",
    subtitle: "Strategy, UI/UX, Web Engineering, SEO, Marketing, and Content moving in lockstep.",
    icon: Layers,
    accent: "#00E5FF",
    lightAccent: "#087889",
    summary:
      "When one vendor designs your site, another builds it, and a third runs SEO and ads, everyone blames each other when conversions stall. Our six divisions share one codebase, one analytics layer, and one revenue goal.",
    kpis: [
      { value: "6", label: "CORE DIVISIONS" },
      { value: "1", label: "SHARED ROADMAP" },
      { value: "End-to-End", label: "ACCOUNTABILITY" },
    ],
    deliverables: [
      "Design systems built directly around Next.js & Tailwind constraints",
      "Technical SEO & JSON-LD baked into initial engineering sprints",
      "Landing copy and PPC campaigns aligned with live conversion data",
      "Unified GA4 & BI telemetry tracking every release",
    ],
    tags: ["Web Dev", "UI/UX", "SEO", "Marketing", "Content", "Strategy"],
  },
  {
    id: "03",
    tag: "SHIPPING CADENCE",
    title: "Weekly Working Releases",
    subtitle: "Review real interactive builds on staging every week instead of waiting months for a reveal.",
    icon: Zap,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    summary:
      "Big-reveal agency launches create expensive surprises. We break every engagement into crisp weekly milestones so you click through real code, test mobile flows, and steer priorities early.",
    kpis: [
      { value: "Weekly", label: "STAGING DEMOS" },
      { value: "CI/CD", label: "AUTOMATED QA" },
      { value: "Zero", label: "SURPRISE LAUNCH" },
    ],
    deliverables: [
      "Live Vercel / preview URLs updated on every pull request",
      "Lighthouse, TypeScript & accessibility checks on every build",
      "Clear milestone acceptance criteria before moving to the next sprint",
      "Transparent scope tracking with no surprise agency change orders",
    ],
    tags: ["Preview URLs", "Weekly Sprints", "Lighthouse CI", "TypeScript"],
  },
  {
    id: "04",
    tag: "CLEAN HANDOFF",
    title: "Built For Your Team To Own",
    subtitle: "Maintainable code, tokenized Figma libraries, and full documentation — zero vendor lock-in.",
    icon: ShieldCheck,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    summary:
      "We stay with clients because we keep earning results — never because we trapped you in proprietary CMS themes or opaque infrastructure. Everything is documented cleanly for your internal hires.",
    kpis: [
      { value: "100%", label: "REPO OWNERSHIP" },
      { value: "Open", label: "STANDARDS ONLY" },
      { value: "Docs", label: "RUNBOOKS INCLUDED" },
    ],
    deliverables: [
      "Git repositories hosted inside your organization's GitHub/GitLab",
      "Component-level Figma files with tokens & usage rules",
      "Cloud, analytics & DNS accounts registered directly under your name",
      "Recorded architecture handover session for your internal team",
    ],
    tags: ["GitHub Ownership", "Figma Tokens", "Cloud Runbooks", "Zero Lock-In"],
  },
];

// -------------------------------------------------------------
// 3. Engagement Model Studio (Homepage-Style Interactive)
// -------------------------------------------------------------
type ModelKey = "squad" | "flagship" | "growth" | "traditional";

interface EngagementModel {
  id: ModelKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  accent: string;
  lightAccent: string;
  icon: typeof Rocket;
  flow: { step: string; label: string; value: string }[];
  baseFirstShip: string;
  baseFirstShipLabel: string;
  baseVelocity: number;
  bars: { label: string; value: string; percent: number }[];
  footerNote: string;
}

const COMPANY_SCALES = [
  { id: "seed", label: "Startup / Seed", sub: "Fast Launch", mult: 0.98 },
  { id: "growth", label: "Scale-Up", sub: "Multi-Track", mult: 1.0 },
  { id: "ent", label: "Enterprise", sub: "High Compliance", mult: 1.02 },
] as const;

const ENGAGEMENT_MODELS: Record<ModelKey, EngagementModel> = {
  squad: {
    id: "squad",
    shortLabel: "Dedicated Squad",
    eyebrow: "MODEL 01 // EMBEDDED PRODUCT TEAM",
    title: "Cross-Functional Senior Pod",
    summary:
      "Plug a principal Next.js engineer, product designer, and growth specialist directly into your Slack and roadmap to ship continuously without a 4-month hiring cycle.",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Users,
    flow: [
      { step: "01", label: "EMBED", value: "Slack + Linear" },
      { step: "02", label: "SPRINT", value: "Weekly Ships" },
      { step: "03", label: "MEASURE", value: "Live KPIs" },
      { step: "04", label: "SCALE", value: "Flexible Capacity" },
    ],
    baseFirstShip: "5 Days",
    baseFirstShipLabel: "TO FIRST PR",
    baseVelocity: 97,
    bars: [
      { label: "SENIORITY RATIO", value: "100% Principal", percent: 99 },
      { label: "COMMUNICATION LATENCY", value: "Direct Slack", percent: 97 },
      { label: "CROSS-DISCIPLINE SYNC", value: "Design + Code", percent: 96 },
      { label: "COST VS IN-HOUSE HIRING", value: "-45% Overhead", percent: 94 },
    ],
    footerNote: "Ideal for SaaS & digital companies shipping weekly product releases",
  },
  flagship: {
    id: "flagship",
    shortLabel: "Flagship Build",
    eyebrow: "MODEL 02 // FIXED-SCOPE LAUNCH",
    title: "End-to-End Platform or Redesign",
    summary:
      "Fixed timeline and clear deliverables for high-stakes website rebuilds, headless commerce migrations, design systems, or custom web applications.",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Rocket,
    flow: [
      { step: "01", label: "SCOPE", value: "Fixed Blueprint" },
      { step: "02", label: "DESIGN", value: "Figma System" },
      { step: "03", label: "BUILD", value: "Next.js Edge" },
      { step: "04", label: "LAUNCH", value: "Zero Downtime" },
    ],
    baseFirstShip: "4–8 Wks",
    baseFirstShipLabel: "FULL LAUNCH",
    baseVelocity: 96,
    bars: [
      { label: "TIMELINE PREDICTABILITY", value: "Milestone Gated", percent: 97 },
      { label: "CORE WEB VITALS BAR", value: "95+ Target", percent: 98 },
      { label: "SEO & SCHEMA READINESS", value: "Baked In", percent: 96 },
      { label: "HANDOVER DOCUMENTATION", value: "100% Owned", percent: 98 },
    ],
    footerNote: "Clear fixed milestones from discovery through production cutover",
  },
  growth: {
    id: "growth",
    shortLabel: "Growth Engine",
    eyebrow: "MODEL 03 // COMPOUNDING ACQUISITION",
    title: "SEO, CRO, Content & Paid Acquisition",
    summary:
      "Unify technical SEO, conversion rate experiments, editorial authority, and paid campaigns under one revenue-focused BI dashboard.",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: TrendingUp,
    flow: [
      { step: "01", label: "AUDIT", value: "Funnel + SEO" },
      { step: "02", label: "SHIP", value: "CRO + Content" },
      { step: "03", label: "AMPLIFY", value: "Paid + Local" },
      { step: "04", label: "PROVE", value: "CRM Revenue" },
    ],
    baseFirstShip: "14 Days",
    baseFirstShipLabel: "FIRST WINS LIVE",
    baseVelocity: 95,
    bars: [
      { label: "REVENUE ATTRIBUTION", value: "CRM Reconciled", percent: 96 },
      { label: "EXPERIMENT VELOCITY", value: "Bi-Weekly Tests", percent: 95 },
      { label: "ORGANIC + PAID SYNERGY", value: "Shared Data", percent: 97 },
      { label: "REPORTING CLARITY", value: "Live BI Hub", percent: 98 },
    ],
    footerNote: "Measured on pipeline and net revenue — never vanity impressions",
  },
  traditional: {
    id: "traditional",
    shortLabel: "Legacy Agency",
    eyebrow: "BASELINE // WHY PROJECTS DRAG",
    title: "Layers of Managers & Junior Handoffs",
    summary:
      "Senior partners sell the deal, junior generalists execute behind slow ticket portals, and disconnected vendors leave you stitching strategy, design, and SEO together yourself.",
    accent: "#F43F5E",
    lightAccent: "#BE123C",
    icon: ShieldAlert,
    flow: [
      { step: "01", label: "PITCH", value: "Senior Sales" },
      { step: "02", label: "HANDOFF", value: "Junior Devs" },
      { step: "03", label: "DELAY", value: "Long Approvals" },
      { step: "04", label: "PATCH", value: "Tech Debt" },
    ],
    baseFirstShip: "6–10 Wks",
    baseFirstShipLabel: "JUST FOR DECKS",
    baseVelocity: 33,
    bars: [
      { label: "BUILDER ACCESS", value: "Blocked By AMs", percent: 28 },
      { label: "DELIVERY SPEED", value: "Meeting Heavy", percent: 34 },
      { label: "CODE & SEO QUALITY", value: "Template Bloated", percent: 32 },
      { label: "BUDGET EFFICIENCY", value: "High Overhead", percent: 30 },
    ],
    footerNote: "Injaazh was founded specifically to eliminate traditional agency bloat",
  },
};

// -------------------------------------------------------------
// 4. Six Core Disciplines
// -------------------------------------------------------------
const sixPillars = [
  {
    num: "01",
    title: "Web Development",
    href: "/services/web-dev",
    icon: Code2,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    desc: "Next.js edge architectures, headless commerce storefronts, and custom multi-tenant SaaS applications.",
    tracks: ["Next.js", "Headless Commerce", "Custom Web Apps"],
  },
  {
    num: "02",
    title: "UI/UX Design",
    href: "/services/ui-ux-design",
    icon: Paintbrush,
    accent: "#00E5FF",
    lightAccent: "#087889",
    desc: "Distinctive brand identities, scalable Figma design systems, and 60fps interactive motion graphics.",
    tracks: ["Brand Identity", "Design Systems", "Motion Graphics"],
  },
  {
    num: "03",
    title: "Technical SEO",
    href: "/services/seo",
    icon: Search,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    desc: "Deep crawl and Core Web Vitals audits, local map-pack dominance, and revenue-mapped keyword architectures.",
    tracks: ["Technical Audits", "Local Rankings", "Keyword Strategy"],
  },
  {
    num: "04",
    title: "Performance Marketing",
    href: "/services/marketing",
    icon: TrendingUp,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    desc: "High-intent PPC campaigns, CRM lifecycle automation, and evidence-led conversion rate optimization.",
    tracks: ["PPC Campaigns", "Growth Automation", "CRO"],
  },
  {
    num: "05",
    title: "Content & Copy",
    href: "/services/content",
    icon: PenTool,
    accent: "#EC4899",
    lightAccent: "#BE185D",
    desc: "Subject-matter editorial hubs, crisp brand narratives, and conversion copywriting built for buyers.",
    tracks: ["Editorial Writing", "Brand Narrative", "Copywriting"],
  },
  {
    num: "06",
    title: "Digital Strategy",
    href: "/services/strategy",
    icon: Compass,
    accent: "#8B5CF6",
    lightAccent: "#5B21B6",
    desc: "Phased legacy modernization roadmaps, live executive BI dashboards, and 10-day WCAG UX audits.",
    tracks: ["Transformation", "Business Intelligence", "UX Audits"],
  },
];

// -------------------------------------------------------------
// 5. Selected Flagship Work (Real Project Assets)
// -------------------------------------------------------------
const flagshipWork = [
  {
    title: "ThemesJet — Digital Marketplace",
    href: "/work/themesjet",
    category: "WEB DEV · MARKETPLACE",
    metric: "500+ Assets · 10k+ Developers",
    image: "/assets/themes_jet_final.webp",
    description:
      "Full-stack Next.js marketplace engineered with sub-second faceted search, secure license vaults, and instant checkout.",
  },
  {
    title: "INJAAZH OS — Internal Operations Suite",
    href: "/work/injaazh-os",
    category: "CUSTOM WEB APP · PRODUCTIVITY",
    metric: "Built & Run Internally Daily",
    image: "/assets/injaazh-os-featured.png",
    description:
      "Our own production workspace managing leads, project pipelines, team capacity, and financial reporting in real time.",
  },
  {
    title: "Odyssey — Multi-Tenant SaaS & BI",
    href: "/work/odyssey",
    category: "SAAS ARCHITECTURE · ANALYTICS",
    metric: "99.99% SLA · Real-Time Telemetry",
    image: "/assets/odyssey.png",
    description:
      "Enterprise multi-tenant infrastructure platform with row-level isolation, live workspace analytics, and audit trails.",
  },
];

// -------------------------------------------------------------
// 5b. Core Leadership Squad (Matches Homepage TeamPreview)
// -------------------------------------------------------------
const leadershipSquad = [
  {
    id: "02",
    name: "Imtiaz Ahmed",
    role: "Head of Global Operations",
    badge: "OPERATIONS",
    image: "/assets/team_imtiaz_real.webp",
    href: "/team/imtiaz-ahmed",
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    name: "Sakib Hasan Ruhin",
    role: "Co-Founder & Tech Lead",
    badge: "TECH LEAD",
    image: "/assets/team_ruhin_real.webp",
    href: "/team/sakib-hasan-ruhin",
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "04",
    name: "Ismail Hossain",
    role: "Senior Backend Architect",
    badge: "BACKEND ARCHITECT",
    image: "/assets/team_ismail_real.webp",
    href: "/team/ismail-hossain",
    accent: "#FF2D55",
    lightAccent: "#BE123C",
  },
];

const marqueeRow1 = [
  { label: "FULL-SERVICE DIGITAL STUDIO", href: "/agency" },
  { label: "NEXT.JS ARCHITECTURE", href: "/services/web-dev" },
  { label: "HEADLESS COMMERCE", href: "/services/web-dev/headless-commerce" },
  { label: "TECHNICAL SEO & GEO", href: "/services/seo" },
  { label: "UI/UX DESIGN SYSTEMS", href: "/services/ui-ux-design" },
  { label: "PERFORMANCE MARKETING", href: "/services/marketing" },
];

const marqueeRow2 = [
  { label: "FOUNDER-LED EXECUTION", href: "/team/md-mamun-hossain" },
  { label: "DIGITAL TRANSFORMATION", href: "/services/strategy/digital-transformation" },
  { label: "BUSINESS INTELLIGENCE", href: "/services/strategy/business-intelligence" },
  { label: "BRAND NARRATIVE & COPY", href: "/services/content" },
  { label: "10-DAY UX AUDITS", href: "/services/strategy/ux-audits" },
  { label: "US · UK · CA · AU · GLOBAL", href: "/contact" },
];

// -------------------------------------------------------------
// 6. 4-Stage Partner Lifecycle
// -------------------------------------------------------------
const partnerStages = [
  {
    id: "brief",
    step: "01",
    duration: "DAYS 1–3",
    title: "Brief & Technical Alignment",
    summary:
      "We inspect your goals, current stack, analytics, and constraints — then agree on concrete scope, success metrics, and milestone dates before writing a line of code.",
    outputs: [
      "Written scope, milestone dates & success KPIs",
      "Shared Slack & Linear workspace setup",
      "Architecture & risk review with principal leads",
    ],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "design",
    step: "02",
    duration: "WEEKS 1–2",
    title: "Design System & Architecture",
    summary:
      "Designers and engineers work together on tokenized Figma components, data schemas, and interactive prototypes so every visual decision translates cleanly to production.",
    outputs: [
      "Interactive Figma prototype & design tokens",
      "Technical specification & SEO schema plan",
      "Early stakeholder review & refinement",
    ],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "sprints",
    step: "03",
    duration: "WEEKLY SPRINTS",
    title: "Weekly Staging Releases",
    summary:
      "You review working software on live preview URLs every week, paired with async Loom demos and automated TypeScript, Lighthouse, and accessibility checks.",
    outputs: [
      "Live preview URLs updated every sprint",
      "Short async Loom walkthroughs of new features",
      "Mobile, tablet & desktop QA on real viewports",
    ],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "launch",
    step: "04",
    duration: "LAUNCH & BEYOND",
    title: "Launch, Handover & Growth",
    summary:
      "Zero-downtime deployment, verified analytics and search indexing, complete documentation handover — plus optional ongoing growth sprints backed by live data.",
    outputs: [
      "Zero-downtime cutover & Core Web Vitals verification",
      "Full Git, Figma & cloud admin handover",
      "Post-launch telemetry & prioritized growth backlog",
    ],
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 7. Candid Agency FAQs (Exact parity with page.tsx FAQPage JSON-LD)
// -------------------------------------------------------------
const AGENCY_FAQS = [
  {
    q: "Where is Injaazh based and which timezones do you support?",
    a: "Injaazh operates as an async-first global studio serving clients across the US, UK, Canada, Australia, Europe, and the Middle East. We maintain daily overlap windows with both North American and European business hours alongside fast async Slack and Loom updates.",
  },
  {
    q: "Who actually works on our project after we sign?",
    a: "The exact senior engineers, product designers, and growth specialists you meet during discovery. We do not hand projects off to junior teams or outsource work behind the scenes.",
  },
  {
    q: "Can we engage Injaazh for a single discipline, or do we need a full-service bundle?",
    a: "You can start with any single track — such as a Next.js rebuild, a 10-day UX Audit, a Technical SEO sprint, or a Design System — and only expand into other disciplines if and when it makes business sense.",
  },
  {
    q: "How do you price projects — fixed scope or monthly retainers?",
    a: "Both. Defined launches (websites, headless commerce, audits, brand systems) are scoped with fixed milestone pricing. Ongoing product engineering, SEO, and growth partnerships run on transparent monthly squad retainers with no long-term lock-in.",
  },
  {
    q: "Do we keep full ownership of all code, designs, and ad accounts?",
    a: "Yes, 100%. Every Git repository, Figma file, analytics property, and cloud account is created inside your organization's accounts so you retain complete control from day one.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function AgencyClient() {
  const { openModal } = useProjectModal();

  const [activePrincipleIdx, setActivePrincipleIdx] = useState(0);
  const [mobileOpenPrinciple, setMobileOpenPrinciple] = useState<number | null>(0);
  const [activeModel, setActiveModel] = useState<ModelKey>("squad");
  const [scaleIdx, setScaleIdx] = useState(1);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [mobileOpenStage, setMobileOpenStage] = useState<number | null>(0);

  const selectedPrinciple = operatingPrinciples[activePrincipleIdx];
  const SelectedPrincipleIcon = selectedPrinciple.icon;
  const selectedModel = ENGAGEMENT_MODELS[activeModel];
  const selectedScale = COMPANY_SCALES[scaleIdx];
  const selectedStage = partnerStages[activeStageIdx];

  function handlePrincipleSelect(idx: number) {
    setActivePrincipleIdx(idx);
    setMobileOpenPrinciple((prev) => (prev === idx ? null : idx));
  }

  function handleStageSelect(idx: number) {
    setActiveStageIdx(idx);
    setMobileOpenStage((prev) => (prev === idx ? null : idx));
  }

  // 3D Tilt Telemetry Card Motion Values (Matches Homepage DigitalExperience)
  const cardMouseX = useMotionValue(0);
  const cardMouseY = useMotionValue(0);
  const cardRotateX = useSpring(useTransform(cardMouseY, [-0.5, 0.5], ["10deg", "-10deg"]), {
    stiffness: 260,
    damping: 26,
  });
  const cardRotateY = useSpring(useTransform(cardMouseX, [-0.5, 0.5], ["-10deg", "10deg"]), {
    stiffness: 260,
    damping: 26,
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

  function handlePrincipleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const count = operatingPrinciples.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActivePrincipleIdx((prev) => (prev + 1) % count);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActivePrincipleIdx((prev) => (prev - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActivePrincipleIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActivePrincipleIdx(count - 1);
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

  const adjustedVelocity = Math.min(
    100,
    Math.round(selectedModel.baseVelocity * selectedScale.mult)
  );

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & 4 COLORED TELEMETRY CARDS
            ========================================================= */}
        <section
          aria-labelledby="agency-hero-title"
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
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
                  ABOUT INJAAZH {"//"} GLOBAL DIGITAL STUDIO
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  US · UK · CA · AU · GLOBAL
                </span>
              </div>

              <Link
                href="/team"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-600 dark:text-white/60 hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors"
              >
                Meet The Team
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-8">
                <h1
                  id="agency-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  BUILT BY{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">SENIOR</span>{" "}
                  <span className="stroke-text">BUILDERS.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-5">
                  Injaazh brings strategy, UI/UX design, full-stack engineering, and growth under one roof — so the principals who shape your roadmap are the exact people who ship the code.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/55">
                  <span>Founder-Led</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>Async-First</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>Zero Bloat</span>
                </div>
              </div>
            </div>

            {/* 6 Capability Pills */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {[
                "Founder-Led Execution",
                "Zero Junior Handoffs",
                "Async-First Global Squads",
                "6 Integrated Disciplines",
                "Weekly Staging Releases",
                "100% Client IP Ownership",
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
              <ServiceAuditCta onClick={() => openModal()}>
                Start a Project
              </ServiceAuditCta>
              <a
                href="#selected-work"
                onClick={(e) => scrollToSection(e, "selected-work")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Explore Selected Work
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4 Colored Animated Telemetry Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {heroMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <CardSpotlight
                    key={metric.id}
                    color={metric.accent}
                    elevation="lift"
                    style={
                      {
                        "--ag-val-light": metric.lightAccent,
                        "--ag-val-dark": metric.accent,
                      } as CSSProperties
                    }
                    className={`rounded-3xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#0B0B10]/90 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.16)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)] ${metric.lightBorderHover}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${metric.accent}, transparent)`,
                      }}
                    />

                    <div className="relative z-10" style={{ transform: "translateZ(24px)" }}>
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
                            className="w-5 h-5 text-[color:var(--ag-val-light)] dark:text-[color:var(--ag-val-dark)]"
                          />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                          {metric.id} {"//"} {metric.tag}
                        </span>
                      </div>

                      <div className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-2 text-[color:var(--ag-val-light)] dark:text-[color:var(--ag-val-dark)]">
                        <AnimatedAgencyMetric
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
                  </CardSpotlight>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            1B. HOMEPAGE-SIGNATURE DUAL-RIBBON MARQUEE (MATCHES HeroMarquee)
            ========================================================= */}
        <div className="relative w-full py-16 md:py-20 border-b border-black/10 dark:border-white/[0.08] bg-[#F5F5F0] dark:bg-[#060608] overflow-hidden [overflow-x:clip] flex flex-col justify-center items-center gap-8 md:gap-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[220px] bg-gradient-to-r from-[#6324FC]/20 to-[#00E5FF]/20 blur-[110px]"
          />

          {/* Row 1: Forward Solid Purple Signature Band */}
          <div className="relative w-[110%] -ml-[5%] flex overflow-hidden bg-[#6324FC] py-4 md:py-6 rotate-[1.75deg] shadow-[0_12px_40px_rgba(99,36,252,0.35)] z-20">
            <div
              className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]"
              style={{ animationDuration: "55s" }}
            >
              {[0, 1, 2, 3].map((dup) => (
                <div
                  key={dup}
                  className="flex items-center gap-8 sm:gap-12 md:gap-14 px-4 sm:px-6 md:px-7 shrink-0"
                >
                  {marqueeRow1.map((item) => (
                    <Link
                      key={`${dup}-${item.label}`}
                      href={item.href}
                      className="normal-case flex items-center gap-8 sm:gap-12 md:gap-14 hover:opacity-80 transition-opacity"
                      style={{ color: "#ffffff" }}
                    >
                      <span
                        className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold leading-none tracking-tight uppercase"
                        style={{ color: "#ffffff" }}
                      >
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xl sm:text-3xl md:text-4xl leading-none"
                        style={{ color: "rgba(255,255,255,0.55)" }}
                      >
                        ✦
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Reverse Architectural Outlined Band */}
          <div className="relative w-[110%] -ml-[5%] flex overflow-hidden bg-white dark:bg-[#09090F] border-y border-[#6324FC]/25 dark:border-[#00E5FF]/30 py-4 md:py-6 -rotate-[1.75deg] shadow-[0_8px_30px_rgba(0,229,255,0.08)] z-10">
            <div
              className="flex whitespace-nowrap animate-marquee-reverse hover:[animation-play-state:paused]"
              style={{ animationDuration: "65s" }}
            >
              {[0, 1, 2, 3].map((dup) => (
                <div
                  key={dup}
                  className="flex items-center gap-8 sm:gap-12 md:gap-14 px-4 sm:px-6 md:px-7 shrink-0"
                >
                  {marqueeRow2.map((item) => (
                    <Link
                      key={`${dup}-${item.label}`}
                      href={item.href}
                      className="normal-case group/mq flex items-center gap-8 sm:gap-12 md:gap-14"
                    >
                      <span className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold leading-none tracking-tight uppercase text-neutral-900/45 dark:text-white/45 group-hover/mq:text-[#6324FC] dark:group-hover/mq:text-[#00E5FF] transition-colors duration-300">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xl sm:text-3xl md:text-4xl leading-none text-[#6324FC]/40 dark:text-[#00E5FF]/40"
                      >
                        ✦
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================
            2. HOW INJAAZH OPERATES — UNIFIED SPLIT CONSOLE (MOBILE ACCORDION)
            ========================================================= */}
        <section
          aria-labelledby="agency-principles-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    OPERATING PRINCIPLES
                  </span>
                </div>
                <h2
                  id="agency-principles-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  HOW INJAAZH{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">OPERATES.</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                We structured our studio around the exact things founders and CTOs hate about slow, bloated agencies.
              </p>
            </div>

            {/* Unified Split Console */}
            <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="h-[2px] w-full bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#00FFA3]" />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Recessed Rail */}
                <div
                  role="tablist"
                  aria-label="Injaazh operating principles"
                  onKeyDown={handlePrincipleKeyDown}
                  className="lg:col-span-5 bg-[#F4F3EE]/90 dark:bg-[#07070B] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-white/45">
                    <span>01–04 {"//"} STUDIO DNA</span>
                    <span>SELECT TO INSPECT</span>
                  </div>

                  {operatingPrinciples.map((item, idx) => {
                    const ItemIcon = item.icon;
                    const isActive = idx === activePrincipleIdx;
                    const isMobileOpen = mobileOpenPrinciple === idx;
                    return (
                      <div key={item.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-expanded={isMobileOpen}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setActivePrincipleIdx(idx);
                          }}
                          onClick={() => handlePrincipleSelect(idx)}
                          className={`group/row normal-case font-sans flex-1 w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 relative overflow-hidden cursor-pointer touch-manipulation motion-safe:lg:hover:-translate-y-0.5 ${
                            isActive
                              ? `bg-white dark:bg-[#101018] border-[#6324FC]/45 dark:border-[#6324FC]/60 shadow-[0_12px_28px_-14px_rgba(99,36,252,0.28)] ${
                                  isMobileOpen ? "rounded-b-none lg:rounded-b-2xl" : ""
                                }`
                              : "bg-white/60 dark:bg-white/[0.02] border-black/[0.07] dark:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.05] hover:border-[#6324FC]/35 hover:shadow-md"
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full"
                              style={{ backgroundColor: item.accent }}
                            />
                          )}
                          <div className="flex items-start gap-3.5">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 text-[color:var(--pr-ic-light)] dark:text-[color:var(--pr-ic-dark)]"
                              style={
                                {
                                  backgroundColor: `${item.accent}18`,
                                  border: `1px solid ${item.accent}35`,
                                  "--pr-ic-light": item.lightAccent,
                                  "--pr-ic-dark": item.accent,
                                } as CSSProperties
                              }
                            >
                              <ItemIcon aria-hidden="true" className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                                  {item.id} {"//"} {item.tag}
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
                                  className={`lg:hidden w-4 h-4 text-neutral-500 dark:text-white/55 transition-transform duration-300 ${
                                    isMobileOpen ? "rotate-180 text-[#6324FC] dark:text-[#A78BFA]" : ""
                                  }`}
                                />
                              </div>
                              <div className="font-heading normal-case text-lg font-semibold text-neutral-900 dark:text-white leading-snug">
                                {item.title}
                              </div>
                              <p className="text-xs text-neutral-600 dark:text-white/60 font-light line-clamp-2 mt-1">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                        </button>

                        {/* Mobile & Tablet (< lg): Inline Expanded Accordion Details */}
                        <AnimatePresence initial={false}>
                          {isMobileOpen && (
                            <motion.div
                              key={`mobile-principle-${item.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="lg:hidden overflow-hidden rounded-b-2xl bg-white dark:bg-[#101018] border-x border-b border-[#6324FC]/35 dark:border-[#6324FC]/45"
                            >
                              <div className="p-4 sm:p-5 pt-3 border-t border-black/[0.06] dark:border-white/[0.07] space-y-4">
                                <div className="grid grid-cols-3 gap-2">
                                  {item.kpis.map((kpi) => (
                                    <div
                                      key={kpi.label}
                                      className="rounded-xl border border-black/[0.08] dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] p-2.5"
                                    >
                                      <div className="font-heading text-sm font-bold text-neutral-900 dark:text-white">
                                        {kpi.value}
                                      </div>
                                      <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-500 dark:text-white/50 mt-0.5 truncate">
                                        {kpi.label}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                                <p className="text-sm text-neutral-600 dark:text-white/75 font-light leading-relaxed">
                                  {item.summary}
                                </p>
                                <div className="space-y-2">
                                  {item.deliverables.map((del) => (
                                    <div
                                      key={del}
                                      className="flex items-start gap-2.5 rounded-xl border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.02] p-3"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[#6324FC] dark:text-[#A78BFA]"
                                      />
                                      <span className="text-xs text-neutral-700 dark:text-white/80 leading-snug">
                                        {del}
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

                {/* Right Integrated Inspector (Desktop Only) */}
                <div className="hidden lg:flex lg:col-span-7">
                  <CardSpotlight
                    color={selectedPrinciple.accent}
                    elevation="none"
                    showBrackets={false}
                    className="w-full p-8 lg:p-10 flex flex-col justify-between bg-transparent"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedPrinciple.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22 }}
                        className="flex flex-col h-full justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-3.5 mb-6">
                            <div
                              className="w-12 h-12 rounded-2xl flex items-center justify-center text-[color:var(--pr-sel-light)] dark:text-[color:var(--pr-sel-dark)]"
                              style={
                                {
                                  backgroundColor: `${selectedPrinciple.accent}18`,
                                  border: `1px solid ${selectedPrinciple.accent}35`,
                                  "--pr-sel-light": selectedPrinciple.lightAccent,
                                  "--pr-sel-dark": selectedPrinciple.accent,
                                } as CSSProperties
                              }
                            >
                              <SelectedPrincipleIcon aria-hidden="true" className="w-6 h-6" />
                            </div>
                            <div>
                              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                                PRINCIPLE {selectedPrinciple.id} {"//"} {selectedPrinciple.tag}
                              </div>
                              <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                                {selectedPrinciple.title}
                              </h3>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-3 mb-6">
                            {selectedPrinciple.kpis.map((kpi) => (
                              <div
                                key={kpi.label}
                                className="rounded-2xl border border-black/[0.08] dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#6324FC]/40 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-sm motion-safe:hover:-translate-y-0.5"
                              >
                                <div className="font-heading text-xl font-bold text-neutral-900 dark:text-white">
                                  {kpi.value}
                                </div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/50 mt-0.5">
                                  {kpi.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          <p className="text-base text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-6">
                            {selectedPrinciple.summary}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                            {selectedPrinciple.deliverables.map((del) => (
                              <div
                                key={del}
                                className="flex items-start gap-2.5 rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.02] p-3.5 transition-all duration-300 hover:border-[#6324FC]/40 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-sm motion-safe:hover:-translate-y-0.5"
                              >
                                <CheckCircle2
                                  aria-hidden="true"
                                  className="w-4 h-4 shrink-0 mt-0.5 text-[#6324FC] dark:text-[#A78BFA]"
                                />
                                <span className="text-sm text-neutral-700 dark:text-white/80 font-light leading-snug">
                                  {del}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {selectedPrinciple.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/10 font-mono text-[11px] text-neutral-700 dark:text-white/75"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => openModal()}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                          >
                            Work With Us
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
            3. ENGAGEMENT MODEL STUDIO (2x2 MOBILE GRID + LIVE SCORE TOP)
            ========================================================= */}
        <section
          aria-labelledby="agency-studio-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#EEECEA]/70 dark:bg-[#050507]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-4">
                <Activity aria-hidden="true" className="w-3.5 h-3.5" />
                PARTNERSHIP MODELS
              </div>
              <h2
                id="agency-studio-heading"
                className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white mb-4"
              >
                ENGAGEMENT{" "}
                <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">VELOCITY</span>{" "}
                <span className="stroke-text">STUDIO.</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light">
                Compare how our senior pods, fixed-scope launches, and growth retainers outperform traditional agency overhead.
              </p>
            </div>

            {/* Spinning Conic-Gradient Switcher (2x2 Mobile Grid, Gliding Pill Row Desktop) */}
            <div className="flex justify-center mb-10 md:mb-12">
              <div className="relative p-[1.5px] rounded-2xl sm:rounded-full overflow-hidden w-full max-w-md sm:max-w-full sm:w-auto inline-flex items-center justify-center isolate shadow-lg shadow-[#6324FC]/10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-2xl sm:rounded-full"
                >
                  <div className="w-[160%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] motion-safe:animate-[spin_6s_linear_infinite] rounded-full" />
                </div>
                <div
                  role="tablist"
                  aria-label="Engagement models"
                  className="relative z-10 w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-nowrap justify-center gap-1.5 sm:gap-1 bg-white/95 dark:bg-[#0B0B10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full p-1.5"
                >
                  {(Object.keys(ENGAGEMENT_MODELS) as ModelKey[]).map((key) => {
                    const mod = ENGAGEMENT_MODELS[key];
                    const ModIcon = mod.icon;
                    const isSelected = activeModel === key;
                    const isLegacy = key === "traditional";
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActiveModel(key);
                        }}
                        onClick={() => setActiveModel(key)}
                        style={isSelected ? { color: "#ffffff" } : undefined}
                        className={`normal-case relative z-20 min-h-11 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl sm:rounded-full font-sans text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer touch-manipulation select-none ${
                          isSelected
                            ? isLegacy
                              ? "bg-rose-600 sm:bg-transparent shadow-md sm:shadow-none shadow-rose-600/25"
                              : "bg-[#6324FC] sm:bg-transparent shadow-[0_8px_20px_-6px_rgba(99,36,252,0.65)] sm:shadow-none"
                            : "bg-black/[0.025] sm:bg-transparent dark:bg-white/[0.03] sm:dark:bg-transparent text-neutral-700 dark:text-white/75 hover:text-neutral-900 dark:hover:text-white"
                        }`}
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="agency-model-pill"
                            className={`hidden sm:block absolute inset-0 rounded-full ${
                              isLegacy
                                ? "bg-rose-600 shadow-md shadow-rose-600/25"
                                : "bg-[#6324FC] shadow-[0_8px_20px_-6px_rgba(99,36,252,0.55)]"
                            }`}
                            transition={{
                              type: "spring",
                              stiffness: 340,
                              damping: 30,
                            }}
                          />
                        )}
                        <span
                          className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                          style={isSelected ? { color: "#ffffff" } : undefined}
                        >
                          <ModIcon
                            aria-hidden="true"
                            className="w-3.5 h-3.5 shrink-0"
                            style={
                              isSelected
                                ? { color: "#ffffff", stroke: "#ffffff" }
                                : undefined
                            }
                          />
                          <span>{mod.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Studio Content Grid (Mobile: Telemetry Card FIRST) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Narrative + Scale + Flow */}
              <div className="order-2 lg:order-1 lg:col-span-6 space-y-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedModel.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="w-6 h-[2px]"
                        style={{ backgroundColor: selectedModel.accent }}
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        {selectedModel.eyebrow}
                      </span>
                    </div>
                    <h3 className="font-heading normal-case text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-3">
                      {selectedModel.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                      {selectedModel.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Desktop Scale Selector (shown inline inside Telemetry Card on mobile) */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
                    <span>COMPANY STAGE</span>
                    <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      {selectedScale.sub}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {COMPANY_SCALES.map((sc, idx) => {
                      const isSel = idx === scaleIdx;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setScaleIdx(idx)}
                          className={`normal-case rounded-2xl p-3 text-left border transition-all duration-300 cursor-pointer motion-safe:hover:-translate-y-0.5 ${
                            isSel
                              ? "bg-[#6324FC] border-[#6324FC] shadow-[0_10px_24px_-10px_rgba(99,36,252,0.65)]"
                              : "bg-white/85 dark:bg-white/[0.03] border-black/10 dark:border-white/10 hover:border-[#6324FC]/50 hover:shadow-md"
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

                {/* 4-Node Operating Loop */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mb-2.5">
                    PARTNERSHIP RHYTHM
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedModel.flow.map((node) => (
                      <div
                        key={node.step}
                        className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-white/[0.03] p-3 transition-all duration-300 hover:border-[#6324FC]/45 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-md motion-safe:hover:-translate-y-1"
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

              {/* 3D Tilt Telemetry Card (First on Mobile) */}
              <div className="order-1 lg:order-2 lg:col-span-6 relative group/telemetry [perspective:1200px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-[2.25rem] opacity-0 group-hover/telemetry:opacity-100 transition-opacity duration-500 blur-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${selectedModel.accent}25, transparent 70%)`,
                  }}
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
                    color={selectedModel.accent}
                    elevation="none"
                    className="rounded-[1.75rem] lg:rounded-[2rem] border border-black/10 dark:border-white/12 bg-white dark:bg-[#0D0D14] p-5 sm:p-7 lg:p-9 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.2)] dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] -translate-x-full group-hover/telemetry:translate-x-full transition-transform duration-1000 ease-out z-20"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${selectedModel.accent}, transparent)`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20"
                      style={{ backgroundColor: selectedModel.accent }}
                    />

                    <div className="relative z-10" style={{ transform: "translateZ(24px)" }}>
                    {/* Mobile Compact Header */}
                    <div className="lg:hidden flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] font-bold truncate">
                          {selectedModel.eyebrow}
                        </div>
                        <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white truncate">
                          {selectedModel.title}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:gap-6 pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-black/10 dark:border-white/10">
                      <div>
                        <div className="font-heading text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
                          {adjustedVelocity}
                          <span className="text-lg text-neutral-400 dark:text-white/40 font-normal">
                            /100
                          </span>
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mt-1">
                          DELIVERY VELOCITY INDEX
                        </div>
                      </div>
                      <div>
                        <div className="font-heading text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
                          {selectedModel.baseFirstShip}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mt-1">
                          {selectedModel.baseFirstShipLabel}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3.5 lg:space-y-4 mb-5 lg:mb-7">
                      {selectedModel.bars.map((bar, barIdx) => (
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
                              transition={{
                                duration: 0.75,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="h-full rounded-full"
                              style={{
                                background:
                                  selectedModel.id === "traditional"
                                    ? "linear-gradient(90deg, #F43F5E, #FB7185)"
                                    : "linear-gradient(90deg, #6324FC, #00E5FF)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mobile Inline Company Scale Toggle */}
                    <div className="lg:hidden mb-4 pt-4 border-t border-black/10 dark:border-white/10">
                      <div className="flex items-center justify-between mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                        <span>COMPANY STAGE</span>
                        <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                          {selectedScale.sub}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {COMPANY_SCALES.map((sc, idx) => {
                          const isSel = idx === scaleIdx;
                          return (
                            <button
                              key={`m-${sc.id}`}
                              type="button"
                              onClick={() => setScaleIdx(idx)}
                              className={`py-2 px-2 rounded-xl border text-center transition-all cursor-pointer touch-manipulation ${
                                isSel
                                  ? "bg-[#6324FC] border-[#6324FC]"
                                  : "bg-[#F5F5F0]/80 dark:bg-white/[0.04] border-black/10 dark:border-white/10"
                              }`}
                            >
                              <span
                                className={`block font-heading text-xs font-bold ${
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

                    <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                      <span className="inline-flex items-center gap-2 text-neutral-600 dark:text-white/65">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: selectedModel.accent }}
                        />
                        {selectedModel.footerNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => openModal()}
                        className="inline-flex items-center gap-1 text-[#5220C6] dark:text-[#00E5FF] font-semibold hover:underline cursor-pointer"
                      >
                        DISCUSS SCOPE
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
            4. SIX CORE DISCIPLINES GRID
            ========================================================= */}
        <section
          aria-labelledby="agency-pillars-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    CAPABILITY ECOSYSTEM
                  </span>
                </div>
                <h2
                  id="agency-pillars-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  SIX PILLARS.{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">ONE STUDIO.</span>
                </h2>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] hover:underline font-semibold"
              >
                Explore All Services
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sixPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <CardSpotlight
                    key={pillar.num}
                    color={pillar.accent}
                    elevation="lift"
                    className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-sm"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${pillar.accent}, transparent)`,
                      }}
                    />
                    <Link
                      href={pillar.href}
                      className="normal-case font-sans relative z-10 h-full p-7 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <div
                            className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 text-[color:var(--pil-light)] dark:text-[color:var(--pil-dark)]"
                            style={
                              {
                                backgroundColor: `${pillar.accent}18`,
                                border: `1px solid ${pillar.accent}35`,
                                "--pil-light": pillar.lightAccent,
                                "--pil-dark": pillar.accent,
                              } as CSSProperties
                            }
                          >
                            <Icon aria-hidden="true" className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 dark:text-white/40">
                            PILLAR {pillar.num}
                          </span>
                        </div>

                        <h3 className="font-heading normal-case text-2xl font-bold text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#A78BFA] transition-colors mb-2.5">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-white/70 font-light leading-relaxed mb-6">
                          {pillar.desc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {pillar.tracks.map((tr) => (
                            <span
                              key={tr}
                              className="px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.05] font-mono text-[10px] text-neutral-600 dark:text-white/65"
                            >
                              {tr}
                            </span>
                          ))}
                        </div>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-[#6324FC] dark:group-hover:text-[#00E5FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </Link>
                  </CardSpotlight>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            5. SELECTED FLAGSHIP WORK (REAL ASSETS)
            ========================================================= */}
        <section
          id="selected-work"
          aria-labelledby="agency-work-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    PRODUCTION PORTFOLIO
                  </span>
                </div>
                <h2
                  id="agency-work-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  PROOF IN{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">PRODUCTION.</span>
                </h2>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] hover:underline font-semibold"
              >
                View All 44 Case Studies
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {flagshipWork.map((proj) => (
                <CardSpotlight
                  key={proj.href}
                  color="#6324FC"
                  elevation="lift"
                  className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-sm"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20 bg-gradient-to-r from-transparent via-[#6324FC] to-transparent"
                  />
                  <Link
                    href={proj.href}
                    className="normal-case font-sans relative z-10 h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-video w-full overflow-hidden bg-black/5 dark:bg-white/5 border-b border-black/[0.06] dark:border-white/[0.07]">
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                        />
                      </div>
                      <div className="p-6">
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-2">
                          {proj.category}
                        </div>
                        <h3 className="font-heading normal-case text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#A78BFA] transition-colors mb-2">
                          {proj.title}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                          {proj.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-2 border-t border-black/[0.06] dark:border-white/[0.07] font-mono text-[11px] text-neutral-500 dark:text-white/55">
                      <span>{proj.metric}</span>
                      <span className="inline-flex items-center gap-1 text-[#5220C6] dark:text-[#00E5FF] font-semibold">
                        Case Study <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            6. FOUNDER & LEADERSHIP SPOTLIGHT
            ========================================================= */}
        <section
          aria-labelledby="agency-founder-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <CardSpotlight
              color="#6324FC"
              elevation="subtle"
              className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.14)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20 bg-gradient-to-r from-transparent via-[#6324FC] to-transparent"
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#F5F5F0] dark:bg-[#11111A]">
                    <Image
                      src="/assets/mamun-hossain-agency-headshot.webp"
                      alt="Md Mamun Hossain — Founder & Chief Architect at Injaazh"
                      fill
                      sizes="(min-width: 1024px) 420px, 90vw"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    LEADERSHIP {"//"} FOUNDER-LED STUDIO
                  </div>

                  <div>
                    <h2
                      id="agency-founder-heading"
                      className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white mb-2"
                    >
                      Md Mamun{" "}
                      <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">Hossain.</span>
                    </h2>
                    <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-neutral-500 dark:text-white/55">
                      Founder &amp; Chief Architect · INJAAZH
                    </p>
                  </div>

                  <blockquote className="text-lg sm:text-xl text-neutral-700 dark:text-white/80 font-light leading-relaxed border-l-2 border-[#6324FC] pl-6">
                    &ldquo;Most digital projects fail in the handoff between strategy decks, design files, and production code. We built Injaazh so one tight, senior squad owns the entire journey from first architecture sketch to measurable revenue.&rdquo;
                  </blockquote>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href="/team/md-mamun-hossain"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                    >
                      View Founder Profile
                      <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/team"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                    >
                      Meet The Full Team
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/careers"
                      className="inline-flex items-center gap-1.5 px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-neutral-600 dark:text-white/65 hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors"
                    >
                      Join Us <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </CardSpotlight>

            {/* Core Leadership Squad Strip (Matches Homepage TeamPreview) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              {leadershipSquad.map((member) => (
                <CardSpotlight
                  key={member.id}
                  color={member.accent}
                  elevation="lift"
                  className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-sm"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${member.accent}, transparent)`,
                    }}
                  />
                  <Link
                    href={member.href}
                    className="normal-case font-sans relative z-10 p-5 flex items-center gap-4"
                  >
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-black/10 dark:border-white/10 bg-[#F5F5F0] dark:bg-[#11111A]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span
                        className="inline-block font-mono text-[10px] font-bold uppercase tracking-[0.16em] mb-0.5 text-[color:var(--ld-light)] dark:text-[color:var(--ld-dark)]"
                        style={
                          {
                            "--ld-light": member.lightAccent,
                            "--ld-dark": member.accent,
                          } as CSSProperties
                        }
                      >
                        {"//"} {member.id} · {member.badge}
                      </span>
                      <h3 className="font-heading normal-case text-lg font-bold text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#A78BFA] transition-colors truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs text-neutral-600 dark:text-white/60 font-light truncate">
                        {member.role}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-[#6324FC] dark:group-hover:text-[#00E5FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            7. 4-STAGE PARTNER LIFECYCLE (MOBILE ACCORDION + DESKTOP TABS)
            ========================================================= */}
        <section
          aria-labelledby="agency-lifecycle-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#EEECEA]/70 dark:bg-[#050507]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-[#6324FC]" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    DELIVERY CADENCE
                  </span>
                </div>
                <h2
                  id="agency-lifecycle-heading"
                  className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white"
                >
                  FROM BRIEF{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">TO LAUNCH.</span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-white/70 font-light max-w-md lg:border-l border-black/10 dark:border-white/15 lg:pl-6 leading-relaxed">
                A calm, predictable 4-stage cadence built for founders and technical leaders who value momentum over status meetings.
              </p>
            </div>

            {/* Mobile & Tablet (< lg): Inline Accordion */}
            <div className="lg:hidden space-y-3">
              {partnerStages.map((stage, idx) => {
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
                        className="normal-case font-sans w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer touch-manipulation"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md text-[color:var(--st-m-light)] dark:text-[color:var(--st-m-dark)]"
                              style={
                                {
                                  backgroundColor: `${stage.accent}18`,
                                  "--st-m-light": stage.lightAccent,
                                  "--st-m-dark": stage.accent,
                                } as CSSProperties
                              }
                            >
                            STAGE {stage.step}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/50">
                            {stage.duration}
                          </span>
                        </div>
                        <div className="font-heading normal-case text-lg font-bold text-neutral-900 dark:text-white">
                          {stage.title}
                        </div>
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
                          key={`m-ag-stage-${stage.id}`}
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

            {/* Desktop (lg+): 4-Column Tab Bar */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-3 mb-8">
              {partnerStages.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActiveStageIdx(idx);
                    }}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`normal-case font-sans text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer motion-safe:hover:-translate-y-0.5 ${
                      isActive
                        ? "bg-white dark:bg-[#11111A] border-[#6324FC]/50 shadow-[0_14px_32px_-16px_rgba(99,36,252,0.3)]"
                        : "bg-white/60 dark:bg-white/[0.02] border-black/10 dark:border-white/10 hover:bg-white dark:hover:bg-white/[0.05] hover:border-[#6324FC]/40 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg text-[color:var(--st-d-light)] dark:text-[color:var(--st-d-dark)]"
                        style={
                          {
                            backgroundColor: `${stage.accent}18`,
                            "--st-d-light": stage.lightAccent,
                            "--st-d-dark": stage.accent,
                          } as CSSProperties
                        }
                      >
                        STAGE {stage.step}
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
                >
                  <CardSpotlight
                    color={selectedStage.accent}
                    elevation="subtle"
                    className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-10 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.14)]"
                  >
                    <div className="relative z-10 grid grid-cols-12 gap-8 items-center">
                      <div className="col-span-6">
                        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-2">
                          STAGE {selectedStage.step} {"//"} {selectedStage.duration}
                        </div>
                        <h3 className="font-heading normal-case text-4xl font-bold text-neutral-900 dark:text-white mb-4">
                          {selectedStage.title}
                        </h3>
                        <p className="text-base text-neutral-600 dark:text-white/75 font-light leading-relaxed">
                          {selectedStage.summary}
                        </p>
                      </div>

                      <div className="col-span-6 space-y-3">
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 mb-2">
                          STAGE OUTPUTS
                        </div>
                        {selectedStage.outputs.map((out) => (
                          <div
                            key={out}
                            className="flex items-start gap-3 rounded-2xl border border-black/[0.08] dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#6324FC]/40 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-sm motion-safe:hover:-translate-y-0.5"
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
                  </CardSpotlight>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* =========================================================
            8. CANDID AGENCY FAQS + CINEMATIC CLOSING CTA
            ========================================================= */}
        <section className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#F5F5F0] dark:bg-[#060608]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <ServiceFaq
              idPrefix="agency"
              eyebrow="WORKING WITH INJAAZH"
              title="Straight Answers"
              accent="Before We Start."
              items={AGENCY_FAQS}
            />
          </div>
        </section>

        <section
          aria-labelledby="agency-cta-heading"
          className="relative w-full py-24 md:py-32 overflow-hidden bg-white dark:bg-[#07070B]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.14)_0%,transparent_65%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.22)_0%,transparent_65%)]"
          />
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-6">
              NEXT STEP {"//"} DIRECT PRINCIPAL CONSULTATION
            </div>
            <h2
              id="agency-cta-heading"
              className="font-heading normal-case text-4xl sm:text-6xl md:text-7xl leading-[0.94] tracking-tighter text-neutral-900 dark:text-white mb-6"
            >
              WHAT ARE YOU{" "}
              <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">BUILDING NEXT?</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light max-w-2xl mx-auto leading-relaxed mb-10">
              Share your product goals, timeline, and bottlenecks. A principal architect will reply within 24 hours with honest next steps — no sales scripts.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ServiceAuditCta onClick={() => openModal()}>
                Start a Project
              </ServiceAuditCta>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Contact Our Studio
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
