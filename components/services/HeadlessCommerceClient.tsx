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
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  CreditCard,
  Database,
  Gauge,
  Globe,
  Layers,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  TrendingUp,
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
function AnimatedCommerceCounter({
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
interface CommerceMetric {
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

const heroMetrics: readonly CommerceMetric[] = [
  {
    id: "01",
    tag: "PDP SPEED",
    from: 0,
    to: 300,
    prefix: "<",
    suffix: "ms",
    label: "Product Page Render",
    desc: "Edge-cached product templates paired with fresh inventory and price checks.",
    status: "Sub-Second Browse",
    icon: Zap,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "02",
    tag: "CONVERSION",
    from: 0,
    to: 38,
    prefix: "+",
    suffix: "%",
    label: "Avg. Conversion Lift",
    desc: "Observed across high-traffic stores moving off script-heavy retail themes.",
    status: "Faster Mobile Checkout",
    icon: TrendingUp,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "03",
    tag: "PEAK LOAD",
    from: 0,
    to: 99.99,
    decimals: 2,
    suffix: "%",
    label: "Campaign Uptime",
    desc: "Stays responsive through BFCM surges, influencer drops, and paid traffic bursts.",
    status: "Edge Auto-Scaled",
    icon: ShieldCheck,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "04",
    tag: "BACK OFFICE",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Admin & ERP Parity",
    desc: "Your operations team keeps Shopify, BigCommerce, and fulfillment tools intact.",
    status: "Zero Ops Disruption",
    icon: Database,
    accent: "#F59E0B",
    lightAccent: "#985600",
  },
];

// -------------------------------------------------------------
// Interactive Commerce Playbook (Homepage DigitalExperience Style)
// -------------------------------------------------------------
type PlaybookKey = "SHOPIFY" | "SEARCH" | "MARKETS" | "CHECKOUT";

interface PlaybookSpec {
  id: PlaybookKey;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  icon: typeof ShoppingBag;
  accent: string;
  lightAccent: string;
  heroStatA: { value: string; label: string };
  heroStatB: { value: string; label: string };
  bestFor: readonly string[];
  bars: readonly { label: string; value: string; percent: number }[];
  flow: readonly { step: string; label: string; value: string }[];
  footerNote: string;
}

const COMMERCE_PLAYBOOKS: Record<PlaybookKey, PlaybookSpec> = {
  SHOPIFY: {
    id: "SHOPIFY",
    shortLabel: "Shopify Plus & Hydrogen",
    eyebrow: "PLAYBOOK 01 // DECOUPLED STOREFRONT",
    title: "Shopify Admin Power, Custom React Speed",
    summary:
      "You keep everything your ops team already likes about Shopify — order management, discounts, Shop Pay, and fulfillment — while replacing sluggish Liquid themes and competing app scripts with a clean Next.js or Hydrogen frontend.",
    icon: ShoppingBag,
    accent: "#00E5FF",
    lightAccent: "#087889",
    heroStatA: { value: "0.75s", label: "MOBILE PDP LCP" },
    heroStatB: { value: "98/100", label: "VITALS TARGET" },
    bestFor: ["Shopify Plus Brands", "App-Bloated Stores", "Custom Brand Experiences"],
    bars: [
      { label: "THIRD-PARTY SCRIPT TRIM", value: "-75% JS", percent: 94 },
      { label: "PRODUCT PAGE RENDER", value: "< 300 ms", percent: 97 },
      { label: "WEBHOOK STOCK SYNC", value: "Near Real-Time", percent: 96 },
      { label: "EDITORIAL FLEXIBILITY", value: "Sanity / Metaobjects", percent: 95 },
    ],
    flow: [
      { step: "01", label: "Shopper", value: "Next.js / Hydrogen" },
      { step: "02", label: "API", value: "Storefront GraphQL" },
      { step: "03", label: "Content", value: "Headless CMS" },
      { step: "04", label: "Orders", value: "Shopify Plus Core" },
    ],
    footerNote: "Shop Pay, Apple Pay, and existing warehouse sync continue untouched",
  },
  SEARCH: {
    id: "SEARCH",
    shortLabel: "Search & Filtering",
    eyebrow: "PLAYBOOK 02 // PRODUCT DISCOVERY",
    title: "Instant Faceted Search & Variant Switching",
    summary:
      "Waiting two seconds every time a shopper picks a size or color kills browsing momentum. We wire Algolia or Typesense indexes directly into your catalog webhooks so collection filters, sort orders, and variant images respond immediately.",
    icon: Search,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    heroStatA: { value: "<50ms", label: "QUERY RESPONSE" },
    heroStatB: { value: "0", label: "FULL PAGE RELOADS" },
    bestFor: ["Large SKU Catalogs", "Apparel & Multi-Variant", "B2B Parts & Hardware"],
    bars: [
      { label: "FACET FILTER LATENCY", value: "< 50 ms", percent: 98 },
      { label: "TYPO TOLERANCE & SYNONYMS", value: "Indexed", percent: 96 },
      { label: "URL-SYNCED FILTER SEO", value: "Clean Canonicals", percent: 94 },
      { label: "ZERO-RESULT RECOVERY", value: "Smart Suggestions", percent: 91 },
    ],
    flow: [
      { step: "01", label: "Update", value: "SKU / Price Change" },
      { step: "02", label: "Index", value: "Algolia / Typesense" },
      { step: "03", label: "Filter", value: "Instant Edge Query" },
      { step: "04", label: "Swatches", value: "Prefetched Variants" },
    ],
    footerNote: "Shareable filter URLs without creating duplicate-content SEO traps",
  },
  MARKETS: {
    id: "MARKETS",
    shortLabel: "Multi-Region & B2B",
    eyebrow: "PLAYBOOK 03 // CROSS-BORDER RETAIL",
    title: "Multi-Currency, Localization & B2B Tiers",
    summary:
      "Running separate themes for the US, UK, EU, and Australia turns every design tweak into four maintenance jobs. We run one codebase with edge geolocation routing, localized currencies and VAT display, and logged-in B2B wholesale pricing.",
    icon: Globe,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    heroStatA: { value: "1 Repo", label: "ALL GLOBAL MARKETS" },
    heroStatB: { value: "285+", label: "EDGE CDN LOCATIONS" },
    bestFor: ["US / UK / EU Expansion", "D2C + B2B Wholesale", "Multi-Brand Groups"],
    bars: [
      { label: "EDGE GEO DETECTION", value: "Automatic", percent: 97 },
      { label: "HREFLANG & LOCAL SEO", value: "Automated Maps", percent: 99 },
      { label: "CURRENCY & TAX ACCURACY", value: "Market Context", percent: 96 },
      { label: "REGIONAL STOCK RULES", value: "Per-Warehouse", percent: 92 },
    ],
    flow: [
      { step: "01", label: "Edge", value: "Country & Currency" },
      { step: "02", label: "Catalog", value: "Localized Pricing" },
      { step: "03", label: "Content", value: "Translated Copy" },
      { step: "04", label: "Tax/Ship", value: "Regional Rules" },
    ],
    footerNote: "Supports Shopify Markets, BigCommerce Channels, or custom B2B price lists",
  },
  CHECKOUT: {
    id: "CHECKOUT",
    shortLabel: "Cart & Attribution",
    eyebrow: "PLAYBOOK 04 // REVENUE CAPTURE",
    title: "Low-Friction Carts & Accurate Tracking",
    summary:
      "A fast homepage means little if the cart drawer stutters or half your ad conversions go untracked after iOS privacy updates. We engineer optimistic cart drawers, clean upsells, and server-side conversion tracking wired straight to checkout.",
    icon: CreditCard,
    accent: "#F59E0B",
    lightAccent: "#985600",
    heroStatA: { value: "1-Tap", label: "EXPRESS CHECKOUT" },
    heroStatB: { value: "Server", label: "CONVERSION EVENTS" },
    bestFor: ["High Paid-Media Spend", "Subscription & Bundles", "Mobile-First Traffic"],
    bars: [
      { label: "CART DRAWER INTERACTION", value: "Optimistic UI", percent: 98 },
      { label: "ATTRIBUTION ACCURACY", value: "Server-Side CAPI", percent: 95 },
      { label: "UPSELL / BUNDLE SPEED", value: "Preloaded Data", percent: 93 },
      { label: "CHECKOUT HANDOFF", value: "Native PCI Scope", percent: 100 },
    ],
    flow: [
      { step: "01", label: "Cart", value: "Optimistic Drawer" },
      { step: "02", label: "Bundles", value: "Dynamic Cross-Sells" },
      { step: "03", label: "Checkout", value: "Shopify / Stripe" },
      { step: "04", label: "Track", value: "GA4 + Meta CAPI" },
    ],
    footerNote: "Preserves PCI compliance using Shopify Checkout Extensibility or Stripe",
  },
};

// -------------------------------------------------------------
// Unified Split Console: 4 Storefront Engineering Layers
// -------------------------------------------------------------
const storefrontLayers = [
  {
    id: "01",
    badge: "LAYER 01 // STOREFRONT",
    title: "Catalog, PDP & Collection Architecture",
    tagline: "Fast templates for thousands of SKUs and complex variants",
    keyMetric: "Edge ISR",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Layers,
    benchmarks: [
      { value: "<300ms", label: "PDP Render" },
      { value: "AVIF/WebP", label: "Media Pipeline" },
      { value: "Tag Sync", label: "Live Stock Updates" },
    ],
    description:
      "Product and collection pages carry both your search traffic and your ad clicks. We build modular PDP and PLP templates with responsive media crops, preloaded variant imagery, and tag-based caching that updates stock counts the moment items sell out.",
    deliverables: [
      "Custom PDP templates with variant selectors, bundles, and size guides",
      "Collection pages with instant filtering, sorting, and pagination",
      "Automated Product, Offer, and Review JSON-LD structured data",
      "Webhook-triggered cache refreshes whenever pricing or stock changes",
    ],
    tools: ["Next.js 16", "Hydrogen", "Storefront API", "Next Image", "JSON-LD"],
  },
  {
    id: "02",
    badge: "LAYER 02 // CHECKOUT",
    title: "Cart State, Subscriptions & Payments",
    tagline: "Reliable carts across tabs, devices, and payment wallets",
    keyMetric: "PCI Native",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: ShoppingCart,
    benchmarks: [
      { value: "Optimistic", label: "Cart Updates" },
      { value: "Express", label: "Shop & Apple Pay" },
      { value: "Synced", label: "Customer Accounts" },
    ],
    description:
      "Broken promo codes or vanished carts ruin trust instantly. We build resilient cart state backed by your commerce API, integrate subscriptions (Recharge / Skio) cleanly, and hand off smoothly into Shopify Checkout or Stripe without losing attribution parameters.",
    deliverables: [
      "Slide-out cart drawer with free-shipping progress and smart upsells",
      "Discount code, gift note, and subscription cadence support",
      "Customer account portals for order history, returns, and reorders",
      "Express wallet handoff preserving UTM and referral attribution",
    ],
    tools: ["Shopify Checkout", "Stripe", "Recharge / Skio", "Shop Pay", "Customer API"],
  },
  {
    id: "03",
    badge: "LAYER 03 // INTEGRATIONS",
    title: "CMS, Reviews, Email & ERP Connections",
    tagline: "Replacing heavy browser widgets with clean API integrations",
    keyMetric: "API First",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Database,
    benchmarks: [
      { value: "Zero Bloat", label: "No Heavy Iframes" },
      { value: "Visual", label: "CMS Merchandising" },
      { value: "Resilient", label: "Webhook Queues" },
    ],
    description:
      "Standard stores slow to a crawl because every review app, loyalty widget, and banner tool injects its own JavaScript bundle. We pull reviews, CMS lookbooks, loyalty points, and ERP availability through server-side APIs so your marketing team keeps full control without tanking page speed.",
    deliverables: [
      "Sanity or Contentful visual landing page blocks for marketing teams",
      "Server-rendered review integration (Yotpo, Judge.me, Okendo)",
      "Klaviyo back-in-stock, newsletter, and browse-abandonment hooks",
      "ERP / OMS / PIM webhook integration with retry logging",
    ],
    tools: ["Sanity CMS", "Contentful", "Algolia", "Klaviyo", "Okendo / Yotpo"],
  },
  {
    id: "04",
    badge: "LAYER 04 // LAUNCH QA",
    title: "Tracking, SEO Parity & Traffic Cutover",
    tagline: "Verified purchase events and zero lost collection rankings",
    keyMetric: "100% Tested",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: ShieldCheck,
    benchmarks: [
      { value: "Server CAPI", label: "GA4 & Meta Events" },
      { value: "301 Mapped", label: "Every Old URL" },
      { value: "Load Tested", label: "Surge Ready" },
    ],
    description:
      "Launching a new storefront without validating purchase tracking and redirect rules is how brands lose a month of ad data overnight. We test every checkout scenario with real payment sandboxes, verify server-side analytics events, and crawl every legacy URL before launch.",
    deliverables: [
      "End-to-end sandbox order tests across mobile Safari, Chrome, and desktop",
      "Verified GA4 ecommerce events and Meta Conversions API deduplication",
      "Full 301 redirect audit for products, collections, and blog URLs",
      "Live launch war-room monitoring with instant fallback plan",
    ],
    tools: ["GA4 Server-Side", "Meta CAPI", "Playwright E2E", "Sentry", "Lighthouse CI"],
  },
] as const;

// -------------------------------------------------------------
// Honest Theme vs Headless Decision Guide
// -------------------------------------------------------------
const themeVsHeadless = {
  stayTheme: [
    "Under ~50 SKUs with a straightforward catalog and standard product pages",
    "You rely on 15+ visual drag-and-drop Shopify apps with no developer support",
    "Tight launch window or early-stage store still validating product-market fit",
    "One single currency and region with minimal custom merchandising logic",
  ],
  goHeadless: [
    "Significant mobile paid-ad spend where every 0.5s of lag visibly hurts ROAS",
    "Complex faceted search, custom configurators, or editorial lookbook storytelling",
    "Multi-region or multi-brand storefronts sharing one inventory and order backend",
    "You want full control over Core Web Vitals, URL structure, and design freedom",
  ],
} as const;

// -------------------------------------------------------------
// 3-Step Storefront Workflow
// -------------------------------------------------------------
const storefrontSteps = [
  {
    step: "01",
    timeframe: "Week 1",
    title: "Store Audit & Integration Map",
    desc: "We audit your current theme speed, app list, checkout extensions, ERP hooks, and analytics setup. We flag which apps can be replaced cleanly with native APIs and lock down the exact migration scope.",
    deliverables: ["App & Script Rationalization Plan", "API & Checkout Architecture", "Legacy URL & SEO Baseline"],
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    step: "02",
    timeframe: "Weeks 2 – 5",
    title: "Storefront, Search & CMS Sprints",
    desc: "We build the Next.js or Hydrogen storefront in weekly sprints pushed to live preview links. Your team tests real catalog browsing, filtering, CMS publishing, and sandbox checkouts against staging data.",
    deliverables: ["Weekly Live Preview Storefront", "Faceted Search & Cart Flows", "CMS Merchandising Blocks"],
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    step: "03",
    timeframe: "Week 6",
    title: "Sandbox QA, Cutover & Monitoring",
    desc: "We run real-device checkout tests, confirm GA4/Meta purchase events, verify every 301 redirect, and execute a monitored zero-downtime DNS cutover with post-launch Core Web Vitals tracking.",
    deliverables: ["Verified Purchase Tracking", "Zero-Downtime DNS Cutover", "Team Docs & Post-Launch SLA"],
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
] as const;

// -------------------------------------------------------------
// Candid Headless Commerce FAQs
// -------------------------------------------------------------
const commerceFaqs = [
  {
    q: "Should every Shopify store go headless, or is a standard theme sometimes better?",
    a: "A standard Shopify Online Store 2.0 theme is often the smarter choice for early-stage brands or small teams without engineering support. Headless pays off once slow mobile load times start eating into paid ad ROAS, when you outgrow theme layouts and app scripts, or when you run multi-region or complex custom catalogs.",
  },
  {
    q: "Will our team still use the normal Shopify or BigCommerce admin every day?",
    a: "Yes. Your operations team continues managing products, inventory, pricing, refunds, and fulfillment in the exact same backend admin. Marketing content like landing pages and lookbooks can live in Sanity, Contentful, or Shopify Metaobjects depending on what your editors prefer.",
  },
  {
    q: "What happens to Shopify apps like Klaviyo, reviews, and subscriptions?",
    a: "Most major commerce tools — including Klaviyo, Recharge, Skio, Okendo, Yotpo, Judge.me, and Algolia — expose clean APIs or headless SDKs. Instead of loading bloated browser scripts that stall rendering, we integrate only the endpoints you actually use.",
  },
  {
    q: "How do you protect our product and collection Google rankings during migration?",
    a: "We crawl every live product, collection, and editorial URL before building, preserve clean URL structures wherever possible, map any changed paths with tested 301 redirects, and verify Product/Offer JSON-LD schema and canonicals on staging before launch.",
  },
  {
    q: "How long does a headless storefront rebuild usually take?",
    a: "A focused D2C storefront on Shopify Plus with standard checkout and CMS blocks typically takes 5 to 8 weeks. Multi-region builds, custom ERP syncs, or B2B wholesale portals usually run 8 to 12 weeks in staged milestones.",
  },
] as const;

// -------------------------------------------------------------
// Main Component
// -------------------------------------------------------------
export default function HeadlessCommerceClient() {
  const { openModal } = useProjectModal();
  const [activePlaybook, setActivePlaybook] = useState<PlaybookKey>("SHOPIFY");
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

  const selectedPlaybook = COMMERCE_PLAYBOOKS[activePlaybook];
  const selectedLayer = storefrontLayers[activeLayer];
  const SelectedLayerIcon = selectedLayer.icon;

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

  function handleLayerKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % storefrontLayers.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + storefrontLayers.length) % storefrontLayers.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = storefrontLayers.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveLayer(nextIdx);
      const nextEl = document.getElementById(`hc-layer-tab-${storefrontLayers[nextIdx].id}`);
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
          aria-labelledby="hc-hero-title"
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
            {/* Top Navigation Breadcrumb & Track Badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <ServiceBackLink href="/services/web-dev" label="Back to Web Engineering" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                  <ShoppingBag aria-hidden="true" className="w-3.5 h-3.5" />
                  WEB ENGINEERING // TRACK 02
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  SHOPIFY PLUS &amp; HYDROGEN
                </span>
              </div>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-10 md:mb-12">
              <div className="max-w-3xl">
                <h1
                  id="hc-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  HEADLESS <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    COMMERCE
                  </span>
                  <span className="stroke-text opacity-95">BUILT FAST.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  Theme bottlenecks hit right where revenue lives — slow mobile
                  filters, competing app scripts, and clunky carts. We build
                  decoupled Next.js and Hydrogen storefronts on top of Shopify,
                  BigCommerce, or custom APIs so browsing feels instant even
                  during peak sales.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <ShoppingBag
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Shopify Storefront API
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Search
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Instant Faceted Search
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Native PCI Checkout
                  </span>
                </div>
              </div>
            </div>

            {/* Scope Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {[
                "Shopify Plus & Hydrogen",
                "Next.js Custom Storefronts",
                "Algolia & Typesense Search",
                "Multi-Currency & Markets",
                "Server-Side Attribution",
                "Zero-Downtime Migrations",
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

            {/* Hero Action Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <ServiceAuditCta onClick={() => openModal()}>
                Plan Your Storefront
              </ServiceAuditCta>

              <a
                href="#commerce-playbook"
                onClick={(e) => scrollToSection(e, "commerce-playbook")}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Storefront Playbook</span>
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
                              className="w-5 h-5 text-[color:var(--hc-ic-light)] dark:text-[color:var(--hc-ic-dark)]"
                              style={
                                {
                                  "--hc-ic-light": metric.lightAccent,
                                  "--hc-ic-dark": metric.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                            {metric.id} {"//"} {metric.tag}
                          </span>
                        </div>

                        <div
                          className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--hc-val-light)] dark:text-[color:var(--hc-val-dark)] mb-2 leading-none"
                          style={
                            {
                              "--hc-val-light": metric.lightAccent,
                              "--hc-val-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <AnimatedCommerceCounter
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--hc-st-light)] dark:text-[color:var(--hc-st-dark)]"
                          style={
                            {
                              "--hc-st-light": metric.lightAccent,
                              "--hc-st-dark": metric.accent,
                            } as CSSProperties
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0 bg-[var(--hc-dot-light)] dark:bg-[var(--hc-dot-dark)]"
                            style={
                              {
                                "--hc-dot-light": metric.lightAccent,
                                "--hc-dot-dark": metric.accent,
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
            2. INTERACTIVE COMMERCE PLAYBOOK (HOMEPAGE SIGNATURE STYLE)
            ========================================================= */}
        <section
          id="commerce-playbook"
          aria-labelledby="playbook-heading"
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
                <span>COMMERCE ARCHITECTURE PLAYBOOK</span>
              </div>
              <h2
                id="playbook-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                STOREFRONT{" "}
                <span className="italic text-[#6324FC]">SPEED</span>{" "}
                <span className="stroke-text opacity-95">PLAYBOOK.</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Hover or click any layer below to see how we decouple catalog
                browsing, instant filtering, multi-currency routing, and
                checkout without breaking your back-office workflow.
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
                  aria-label="Explore headless commerce architecture playbooks"
                  className="relative w-full sm:w-auto p-1.5 bg-white/95 dark:bg-[#0A0A10]/95 backdrop-blur-xl rounded-2xl sm:rounded-full grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 z-10"
                >
                  {(Object.keys(COMMERCE_PLAYBOOKS) as PlaybookKey[]).map((key) => {
                    const pb = COMMERCE_PLAYBOOKS[key];
                    const PbIcon = pb.icon;
                    const isSelected = activePlaybook === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`hc-pb-tab-${key}`}
                        aria-selected={isSelected}
                        aria-controls="hc-pb-panel"
                        onClick={() => setActivePlaybook(key)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActivePlaybook(key);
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
              id="hc-pb-panel"
              role="tabpanel"
              aria-labelledby={`hc-pb-tab-${activePlaybook}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Left 6 Columns */}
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
                        className="w-8 h-[1.5px] bg-[var(--pb-bar-light)] dark:bg-[var(--pb-bar-dark)]"
                        style={
                          {
                            "--pb-bar-light": selectedPlaybook.lightAccent,
                            "--pb-bar-dark": selectedPlaybook.accent,
                          } as CSSProperties
                        }
                      />
                      <span
                        className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[color:var(--pb-light)] dark:text-[color:var(--pb-dark)]"
                        style={
                          {
                            "--pb-light": selectedPlaybook.lightAccent,
                            "--pb-dark": selectedPlaybook.accent,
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

                {/* 4-Node Commerce Data Flow */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-white/50 mb-3">
                    COMMERCE DATA FLOW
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
                      {/* Mobile Compact Active Playbook Header */}
                      <div className="lg:hidden flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
                        <div className="min-w-0">
                          <div
                            className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold truncate text-[color:var(--m-pb-light)] dark:text-[color:var(--m-pb-dark)]"
                            style={
                              {
                                "--m-pb-light": selectedPlaybook.lightAccent,
                                "--m-pb-dark": selectedPlaybook.accent,
                              } as CSSProperties
                            }
                          >
                            {selectedPlaybook.eyebrow}
                          </div>
                          <div className="font-heading text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
                            {selectedPlaybook.title}
                          </div>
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
                          <span>Audit My Store</span>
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
            3. UNIFIED SPLIT CONSOLE — 4 STOREFRONT LAYERS
            ========================================================= */}
        <section
          aria-labelledby="layers-heading"
          className="relative w-full py-16 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    STOREFRONT SCOPE // 04 ENGINEERING LAYERS
                  </span>
                </div>
                <h2
                  id="layers-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  WHAT WE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    BUILD
                  </span>{" "}
                  <span className="stroke-text opacity-95">IN.</span>
                </h2>
              </div>

              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 max-w-md text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                A fast storefront still needs dependable checkout state,
                marketing flexibility, and clean tracking. Here is how each
                layer comes together.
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
                  <span>01–04 {"//"} STOREFRONT LAYERS</span>
                  <span className="text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Headless commerce storefront layers"
                  aria-orientation="vertical"
                  className="flex-1 flex flex-col gap-2.5"
                >
                  {storefrontLayers.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeLayer === idx;
                    const isMobileOpen = mobileOpenLayer === idx;

                    return (
                      <div key={item.id} className="flex-1 flex flex-col">
                        <button
                          type="button"
                          role="tab"
                          id={`hc-layer-tab-${item.id}`}
                          aria-selected={isActive}
                          aria-expanded={isMobileOpen}
                          aria-controls={`hc-layer-panel-${item.id}`}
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
                            className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full transition-all duration-300 bg-[var(--hl-bar-light)] dark:bg-[var(--hl-bar-dark)] ${
                              isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                            }`}
                            style={
                              {
                                "--hl-bar-light": item.lightAccent,
                                "--hl-bar-dark": item.accent,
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
                              className="w-5 h-5 text-[color:var(--hl-ic-light)] dark:text-[color:var(--hl-ic-dark)]"
                              style={
                                {
                                  "--hl-ic-light": item.lightAccent,
                                  "--hl-ic-dark": item.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span
                                className="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[color:var(--hl-bg-light)] dark:text-[color:var(--hl-bg-dark)]"
                                style={
                                  {
                                    "--hl-bg-light": item.lightAccent,
                                    "--hl-bg-dark": item.accent,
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
                              key={`mobile-hc-layer-${item.id}`}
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
                                            ? "text-[color:var(--m-hb-light)] dark:text-[color:var(--m-hb-dark)]"
                                            : "text-neutral-900 dark:text-white"
                                        }`}
                                        style={
                                          bmIdx === 0
                                            ? ({
                                                "--m-hb-light": item.lightAccent,
                                                "--m-hb-dark": item.accent,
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
                                        className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--m-hc-light)] dark:text-[color:var(--m-hc-dark)]"
                                        style={
                                          {
                                            "--m-hc-light": item.lightAccent,
                                            "--m-hc-dark": item.accent,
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
                                  <span>Discuss Your Store</span>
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
                  id={`hc-layer-panel-${selectedLayer.id}`}
                  role="tabpanel"
                  aria-labelledby={`hc-layer-tab-${selectedLayer.id}`}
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
                              className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--hd-ic-light)] dark:text-[color:var(--hd-ic-dark)]"
                              style={
                                {
                                  "--hd-ic-light": selectedLayer.lightAccent,
                                  "--hd-ic-dark": selectedLayer.accent,
                                } as CSSProperties
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-flex items-center font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-full border uppercase mb-1.5 text-[color:var(--hd-bg-light)] dark:text-[color:var(--hd-bg-dark)]"
                              style={
                                {
                                  borderColor: `${selectedLayer.accent}38`,
                                  backgroundColor: `${selectedLayer.accent}12`,
                                  "--hd-bg-light": selectedLayer.lightAccent,
                                  "--hd-bg-dark": selectedLayer.accent,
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
                                    ? "text-[color:var(--hd-bm-light)] dark:text-[color:var(--hd-bm-dark)]"
                                    : "text-neutral-900 dark:text-white"
                                }`}
                                style={
                                  bmIdx === 0
                                    ? ({
                                        "--hd-bm-light": selectedLayer.lightAccent,
                                        "--hd-bm-dark": selectedLayer.accent,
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
                                className="w-4 h-4 shrink-0 mt-0.5 text-[color:var(--hd-ck-light)] dark:text-[color:var(--hd-ck-dark)]"
                                style={
                                  {
                                    "--hd-ck-light": selectedLayer.lightAccent,
                                    "--hd-ck-dark": selectedLayer.accent,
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
                          <span>Discuss Your Store</span>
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
            4. HONEST DECISION GUIDE: STANDARD THEME VS. HEADLESS
            ========================================================= */}
        <section
          aria-labelledby="decision-guide-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-[#5220C6] dark:text-[#A78BFA] text-xs font-mono font-semibold tracking-widest uppercase mb-5">
                <span>HONEST ARCHITECTURE ADVICE</span>
              </div>
              <h2
                id="decision-guide-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                THEME{" "}
                <span className="italic text-[#6324FC]">OR</span>{" "}
                <span className="stroke-text opacity-95">HEADLESS?</span>
              </h2>
              <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                Not every store needs a decoupled frontend. Here is how we help
                founders decide whether staying on a theme or going headless
                makes financial sense.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* When Theme Works */}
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
                      Stay on a Standard Theme When...
                    </h3>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-amber-500/12 text-[#985600] dark:text-amber-400 uppercase font-bold">
                      SIMPLER OPS
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {themeVsHeadless.stayTheme.map((point) => (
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
                  If this fits your store today, a clean Online Store 2.0
                  performance tune-up usually gives better ROI than a full
                  headless rebuild.
                </div>
              </CardSpotlight>

              {/* When Headless Wins */}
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
                    <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Go Headless When...
                    </h3>
                    <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-cyan-500/12 text-[#087889] dark:text-[#00E5FF] uppercase font-bold">
                      SCALE &amp; SPEED
                    </span>
                  </div>
                  <div className="space-y-3.5 mb-8">
                    {themeVsHeadless.goHeadless.map((point) => (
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
                    When mobile speed, custom UX, and multi-market scale drive
                    margin, headless pays for itself quickly.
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
            5. SHIPPED COMMERCE PROOF, 3-STEP WORKFLOW & SIBLING TRACKS
            ========================================================= */}
        <section
          aria-labelledby="workflow-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Related Shipped Commerce Case Study (Themes Jet — Real Next.js Marketplace) */}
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
                    SHIPPED MARKETPLACE BUILD // CASE STUDY
                  </div>
                  <h2 className="font-heading text-3xl sm:text-5xl leading-[0.94] tracking-tighter uppercase text-neutral-900 dark:text-white">
                    THEMES{" "}
                    <span className="italic text-[#6324FC]">JET.</span>
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/70 leading-relaxed">
                    A full-stack digital marketplace built on Next.js with edge
                    faceted filtering, Stripe Connect checkout, and an instant
                    download &amp; license vault — showing how we pair fast
                    catalog discovery with clean transaction flows.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Next.js App Router", "Edge Faceted Search", "Stripe Connect", "License Vault"].map(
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
                      href="/work/themesjet"
                      className="inline-flex min-h-11 items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#6324FC] text-white hover:bg-[#521bd6] font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-md shadow-[#6324FC]/25 transition-all duration-300 group/cs"
                    >
                      <span>Read the Themes Jet Case Study</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/cs:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Link
                    href="/work/themesjet"
                    aria-label="View Themes Jet marketplace case study"
                    className="block relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#0A0A0E] shadow-lg group/img"
                  >
                    <Image
                      src="/assets/themes-jet.png"
                      alt="Themes Jet Next.js digital marketplace storefront interface"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top motion-safe:group-hover/img:scale-105 transition-transform duration-700"
                    />
                  </Link>
                </div>
              </div>
            </CardSpotlight>

            {/* 3-Step Delivery Workflow */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-5">
                <span>MIGRATION WORKFLOW // ZERO DOWNTIME</span>
              </div>
              <h2
                id="workflow-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-4"
              >
                FROM AUDIT{" "}
                <span className="italic text-[#6324FC]">TO</span>{" "}
                <span className="stroke-text opacity-95">LIVE STORE.</span>
              </h2>
            </div>

            {/* Mobile & Tablet (< lg): Inline Expandable Accordion Lifecycle */}
            <div className="lg:hidden space-y-3 mb-14">
              {storefrontSteps.map((s, idx) => {
                const isSelected = mobileOpenStage === idx;
                return (
                  <div
                    key={`mobile-hc-step-${s.step}`}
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
                          className="block font-mono text-xs font-bold mb-1 tracking-widest uppercase text-[color:var(--m-hs-light)] dark:text-[color:var(--m-hs-dark)]"
                          style={
                            {
                              "--m-hs-light": isSelected ? s.lightAccent : "#6B7280",
                              "--m-hs-dark": isSelected ? s.accent : "rgba(255,255,255,0.5)",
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
                          key={`mobile-hc-step-panel-${s.step}`}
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
                                    className="w-4 h-4 shrink-0 text-[color:var(--m-hd-light)] dark:text-[color:var(--m-hd-dark)]"
                                    style={
                                      {
                                        "--m-hd-light": s.lightAccent,
                                        "--m-hd-dark": s.accent,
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

            {/* Desktop (lg+): 3-Column Delivery Workflow */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-14">
              {storefrontSteps.map((s, idx) => (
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
                        className="inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border mb-5 text-[color:var(--hs-light)] dark:text-[color:var(--hs-dark)]"
                        style={
                          {
                            borderColor: `${s.accent}38`,
                            backgroundColor: `${s.accent}12`,
                            "--hs-light": s.lightAccent,
                            "--hs-dark": s.accent,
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
                            className="w-3.5 h-3.5 shrink-0 text-[color:var(--hd2-light)] dark:text-[color:var(--hd2-dark)]"
                            style={
                              {
                                "--hd2-light": s.lightAccent,
                                "--hd2-dark": s.accent,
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
                  Looking for a core Next.js rebuild or custom SaaS application?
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
                  href="/services/web-dev/custom-web-apps"
                  className="normal-case inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F0]/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-neutral-800 dark:text-white/85 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <Code2 aria-hidden="true" className="w-4 h-4" />
                  <span>Custom Web Apps &amp; SaaS</span>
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
          aria-label="Headless commerce frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="hc-faq"
              eyebrow="COMMON QUESTIONS // BEFORE YOU MIGRATE"
              title="COMMERCE"
              accent="FAQ."
              description="Straight answers on whether headless fits your store, keeping Shopify admin and apps running, and protecting search rankings."
              items={commerceFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* =========================================================
            7. CLOSING CONVERSION CTA
            ========================================================= */}
        <section
          aria-labelledby="hc-cta-heading"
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
              <span>STOREFRONT SPEED &amp; MIGRATION REVIEW</span>
            </div>

            <h2
              id="hc-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              PLAN YOUR{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                NEW
              </span>
              <br />
              <span className="stroke-text opacity-95">STOREFRONT.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Send over your current store URL and platform (Shopify,
              BigCommerce, or WooCommerce). Within 24 hours, our commerce team
              will review your mobile speed, script bottlenecks, and give you a
              candid recommendation on whether headless is worth the move.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Request Storefront Review
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>See Recent Builds</span>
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
                Zero Admin Disruption
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                Verified GA4 &amp; CAPI Tracking
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                Full 301 SEO Redirect Audit
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
