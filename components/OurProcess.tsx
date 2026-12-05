"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Hexagon,
  Layers,
  Cpu,
  Zap,
  CheckCircle2,
  ArrowRight,
  Gauge,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import { useCardSpotlight } from "./ui/CardSpotlight";

const steps = [
  {
    id: "01",
    phase: "PHASE 01 // 1-2 WEEKS",
    title: "DISCOVERY & FORENSIC AUDIT",
    subtitle: "Data-Driven Gap Analysis & Technical Architecture",
    icon: Hexagon,
    desc: "Every Injaazh engagement begins with a forensic technical SEO audit, full Core Web Vitals profiling, and competitor keyword gap analysis. We uncover structural bottlenecks and engineer a surgical roadmap tailored for global search dominance.",
    deliverables: [
      "100% Core Web Vitals, indexation & crawl budget audit",
      "Competitor search gap & programmatic keyword roadmap",
      "Full-stack security, API gateway & headless architecture specs",
    ],
    tags: ["MARKET RESEARCH", "ENTERPRISE SEO AUDIT", "TECHNICAL BLUEPRINT"],
    accentColor: "#6324FC",
    previewType: "audit",
  },
  {
    id: "02",
    phase: "PHASE 02 // 2-3 WEEKS",
    title: "ENTERPRISE SYSTEM DESIGN",
    subtitle: "Awwwards Aesthetics Mapped to Conversion Psychology",
    icon: Layers,
    desc: "We bridge high-end visual elegance with cognitive conversion psychology. We engineer headless design systems, bespoke component libraries, and dynamic micro-interactions engineered to engage enterprise decision-makers.",
    deliverables: [
      "Figma design system with global token architecture",
      "High-fidelity interactive prototypes with 60fps micro-animations",
      "Conversion-engineered responsive UX for desktop, tablet & mobile",
    ],
    tags: ["DESIGN SYSTEMS", "UI/UX ARCHITECTURE", "CONVERSION PSYCHOLOGY"],
    accentColor: "#8B5CF6",
    previewType: "design",
  },
  {
    id: "03",
    phase: "PHASE 03 // 4-8 WEEKS",
    title: "NEXT.JS CORE ENGINEERING",
    subtitle: "Edge Runtime Infrastructure & Sub-Second Latency",
    icon: Cpu,
    desc: "Speed is a competitive moat. We deploy ultra-fast Next.js architectures on edge runtime — guaranteeing sub-second TTFB, 99/100 Google Lighthouse scores, and zero technical debt across international deployments.",
    deliverables: [
      "Next.js 15 App Router with Edge SSR & ISR caching layer",
      "Headless CMS, GraphQL & enterprise API integrations",
      "Sub-second load speeds & automated security headers",
    ],
    tags: ["NEXT.JS 15", "EDGE RUNTIME", "CORE WEB VITALS 99+"],
    accentColor: "#6324FC",
    previewType: "engineering",
  },
  {
    id: "04",
    phase: "PHASE 04 // ONGOING",
    title: "SCALE, DOMINATE & EXPAND",
    subtitle: "Programmatic Growth & Algorithmic Search Dominance",
    icon: Zap,
    desc: "Deployment is just Day One. We deploy programmatic content silos, comprehensive JSON-LD schema networks, and continuous CRO experiments to turn your digital platform into a high-converting growth engine.",
    deliverables: [
      "Structured data / JSON-LD schema syndication",
      "Real-time analytics telemetry & conversion funnel optimization",
      "Programmatic SEO expansion & international keyword dominance",
    ],
    tags: ["TECHNICAL SEO", "SCHEMA NETWORKS", "CONVERSION RATE OPT."],
    accentColor: "#8B5CF6",
    previewType: "growth",
  },
];

/**
 * Editorial Engineering Technical Evidence Area
 * Replaces nested-card SaaS dashboard with a refined, borderless architectural specification panel.
 */
function TechnicalEvidencePanel({ type }: { type: string }) {
  if (type === "audit") {
    return (
      <div className="w-full h-full rounded-2xl bg-neutral-50/80 dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] p-5 sm:p-6 flex flex-col justify-between">
        {/* Header Row */}
        <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.06] dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Gauge className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-neutral-900 dark:text-white block leading-tight">
                LIGHTHOUSE PERFORMANCE
              </span>
              <span className="font-mono text-[10px] text-neutral-500 dark:text-white/40 block leading-tight">
                Core Web Vitals Spec
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            100/100 PASSED
          </span>
        </div>

        {/* 4-Metric Clean Editorial Specification Grid (Borderless, Hairline Separated) */}
        <div className="grid grid-cols-2 divide-x divide-y divide-black/[0.06] dark:divide-white/[0.06] my-4 border-y border-black/[0.06] dark:border-white/[0.06]">
          <div className="p-3 sm:p-3.5">
            <span className="font-mono text-[10px] tracking-wider text-neutral-500 dark:text-white/40 uppercase block mb-1">
              FIRST CONTENTFUL PAINT
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-heading text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                0.4
              </span>
              <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">s</span>
              <span className="ml-auto text-[10px] font-mono text-neutral-400 dark:text-white/30">p99</span>
            </div>
          </div>

          <div className="p-3 sm:p-3.5">
            <span className="font-mono text-[10px] tracking-wider text-neutral-500 dark:text-white/40 uppercase block mb-1">
              TIME TO FIRST BYTE
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-heading text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                38
              </span>
              <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">ms</span>
              <span className="ml-auto text-[10px] font-mono text-neutral-400 dark:text-white/30">Edge</span>
            </div>
          </div>

          <div className="p-3 sm:p-3.5">
            <span className="font-mono text-[10px] tracking-wider text-neutral-500 dark:text-white/40 uppercase block mb-1">
              CUMULATIVE LAYOUT SHIFT
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-heading text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                0.00
              </span>
              <span className="ml-auto text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">Zero Shift</span>
            </div>
          </div>

          <div className="p-3 sm:p-3.5">
            <span className="font-mono text-[10px] tracking-wider text-neutral-500 dark:text-white/40 uppercase block mb-1">
              TOTAL BLOCKING TIME
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-heading text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                0
              </span>
              <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">ms</span>
              <span className="ml-auto text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">Instant</span>
            </div>
          </div>
        </div>

        {/* Footer Audit Governance */}
        <div className="flex items-center justify-between pt-3 text-[11px] font-mono text-neutral-500 dark:text-white/50">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Security Audit: Grade A+
          </span>
          <span className="font-medium text-emerald-600 dark:text-emerald-400">
            0 Vulnerabilities
          </span>
        </div>
      </div>
    );
  }

  if (type === "design") {
    return (
      <div className="w-full h-full rounded-2xl bg-neutral-50/80 dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] p-5 sm:p-6 flex flex-col justify-between">
        {/* Header Row */}
        <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.06] dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5 text-[#8B5CF6]" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-neutral-900 dark:text-white block leading-tight">
                GLOBAL TOKEN ARCHITECTURE
              </span>
              <span className="font-mono text-[10px] text-neutral-500 dark:text-white/40 block leading-tight">
                Design System Specification
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#8B5CF6] font-mono text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
            FIGMA // 60 FPS
          </span>
        </div>

        {/* Technical Token Rows (Clean, Hairline Separated) */}
        <div className="my-4 divide-y divide-black/[0.06] dark:divide-white/[0.06] border-y border-black/[0.06] dark:border-white/[0.06]">
          <div className="py-2.5 flex items-center justify-between">
            <span className="font-mono text-[12px] text-neutral-600 dark:text-white/60">Palette Tokens</span>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                <span className="w-4 h-4 rounded-full bg-[#6324FC] ring-2 ring-white dark:ring-[#0B0B11]" title="Primary Purple (#6324FC)" />
                <span className="w-4 h-4 rounded-full bg-[#8B5CF6] ring-2 ring-white dark:ring-[#0B0B11]" title="Secondary Violet (#8B5CF6)" />
                <span className="w-4 h-4 rounded-full bg-[#00E5FF] ring-2 ring-white dark:ring-[#0B0B11]" title="Cyan Accent (#00E5FF)" />
                <span className="w-4 h-4 rounded-full bg-[#0E0E14] ring-2 ring-white dark:ring-[#0B0B11]" title="Obsidian Surface (#0E0E14)" />
              </div>
              <span className="font-mono text-[11px] text-neutral-400 dark:text-white/40 font-semibold">4 Tokens</span>
            </div>
          </div>

          <div className="py-2.5 flex items-center justify-between">
            <span className="font-mono text-[12px] text-neutral-600 dark:text-white/60">Typography Scale</span>
            <span className="font-mono text-[12px] font-semibold text-neutral-900 dark:text-white">
              Cabinet <span className="text-neutral-400 font-normal">+</span> JetBrains Mono
            </span>
          </div>

          <div className="py-2.5 flex items-center justify-between">
            <span className="font-mono text-[12px] text-neutral-600 dark:text-white/60">Responsive Geometry</span>
            <span className="font-mono text-[12px] font-semibold text-emerald-600 dark:text-emerald-400">
              Fluid 12-Column Grid
            </span>
          </div>
        </div>

        {/* Footer Standard */}
        <div className="flex items-center justify-between pt-3 text-[11px] font-mono text-neutral-500 dark:text-white/50">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
            Awwwards Aesthetic Standard
          </span>
          <span className="font-medium text-[#8B5CF6]">
            Verified Accessible (AAA)
          </span>
        </div>
      </div>
    );
  }

  if (type === "engineering") {
    return (
      <div className="w-full h-full rounded-2xl bg-neutral-50/80 dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] p-5 sm:p-6 flex flex-col justify-between font-mono">
        {/* Header Row */}
        <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.06] dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-[#6324FC]/10 border border-[#6324FC]/20 flex items-center justify-center">
              <Terminal className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#8B5CF6]" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-neutral-900 dark:text-white block leading-tight">
                EDGE RUNTIME TELEMETRY
              </span>
              <span className="text-[10px] text-neutral-500 dark:text-white/40 block leading-tight">
                Serverless Manifest
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/20 text-[#6324FC] dark:text-[#8B5CF6] text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] dark:bg-[#8B5CF6]" />
            NEXT.JS 15 APP ROUTER
          </span>
        </div>

        {/* Clean Syntax Manifest */}
        <div className="my-3 p-3.5 rounded-xl bg-white dark:bg-[#07070A] border border-black/[0.06] dark:border-white/[0.06] text-[11px] leading-relaxed text-neutral-800 dark:text-neutral-200">
          <div className="text-neutral-400 dark:text-neutral-500 mb-1">{"// Edge SSR Middleware & Cache Header"}</div>
          <div>
            <span className="text-[#6324FC] dark:text-[#A78BFA] font-semibold">export const</span> runtime ={" "}
            <span className="text-emerald-600 dark:text-emerald-400">&apos;edge&apos;</span>;
          </div>
          <div>
            <span className="text-[#6324FC] dark:text-[#A78BFA] font-semibold">export async function</span>{" "}
            <span className="text-[#6324FC] dark:text-[#00E5FF]">GET</span>() &#123;
          </div>
          <div className="pl-4">
            <span className="text-[#6324FC] dark:text-[#A78BFA] font-semibold">return</span> Response.json(&#123;{" "}
            <span className="text-[#6324FC] dark:text-[#00E5FF]">ttfb</span>:{" "}
            <span className="text-emerald-600 dark:text-emerald-400">&apos;38ms&apos;</span>,{" "}
            <span className="text-[#6324FC] dark:text-[#00E5FF]">cache</span>:{" "}
            <span className="text-emerald-600 dark:text-emerald-400">&apos;HIT&apos;</span> &#125;);
          </div>
          <div>&#125;</div>
        </div>

        {/* Footer Standard */}
        <div className="flex items-center justify-between pt-3 border-t border-black/[0.06] dark:border-white/[0.06] text-[11px] text-neutral-500 dark:text-white/50">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Global Edge CDN: 300+ PoPs
          </span>
          <span className="font-medium text-emerald-600 dark:text-emerald-400">
            99.99% SLA Uptime
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-2xl bg-neutral-50/80 dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] p-5 sm:p-6 flex flex-col justify-between">
      {/* Header Row */}
      <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.06] dark:border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-neutral-900 dark:text-white block leading-tight">
              SEARCH DOMINANCE TELEMETRY
            </span>
            <span className="font-mono text-[10px] text-neutral-500 dark:text-white/40 block leading-tight">
              Algorithmic Growth Engine
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          GEO & AEO OPTIMIZED
        </span>
      </div>

      {/* 2 Prominent Metric Rows (Clean & High Contrast) */}
      <div className="my-4 divide-y divide-black/[0.06] dark:divide-white/[0.06] border-y border-black/[0.06] dark:border-white/[0.06]">
        <div className="py-3 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] tracking-wider text-neutral-500 dark:text-white/40 uppercase block mb-0.5">
              ORGANIC TRAFFIC SCALE
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-heading text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">
                +340
              </span>
              <span className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">%</span>
            </div>
          </div>
          <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 font-bold px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
            COMPOUNDING
          </span>
        </div>

        <div className="py-3 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] tracking-wider text-neutral-500 dark:text-white/40 uppercase block mb-0.5">
              COMPETITIVE SERP RANKINGS
            </span>
            <span className="font-heading text-xl font-bold text-neutral-900 dark:text-white tracking-tight">
              Top 3 Dominance
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#6324FC] dark:text-[#8B5CF6] px-2 py-1 rounded bg-[#6324FC]/10 border border-[#6324FC]/20 font-semibold">
            High Intent
          </span>
        </div>
      </div>

      {/* Footer Standard */}
      <div className="flex items-center justify-between pt-3 text-[11px] font-mono text-neutral-500 dark:text-white/50">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Rich Snippet Silos: Active
        </span>
        <span className="font-medium text-emerald-600 dark:text-emerald-400">
          Zero Technical Debt
        </span>
      </div>
    </div>
  );
}

function DeckCardInner({
  step,
  children,
}: {
  step: (typeof steps)[0];
  children: React.ReactNode;
}) {
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets, AmbientGlow } =
    useCardSpotlight(step.accentColor);

  return (
    <div
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className="deck-card-inner relative w-full rounded-3xl bg-white dark:bg-[#0B0B11] border border-[#E5E5EB] dark:border-white/[0.08] p-6 sm:p-8 lg:p-8 xl:p-10 shadow-[0_16px_50px_-8px_rgba(0,0,0,0.09),0_2px_8px_rgba(0,0,0,0.03)] dark:shadow-[0_25px_65px_-15px_rgba(0,0,0,0.95)] transition-colors duration-500 overflow-hidden group origin-top"
      style={hoverStyle}
    >
      <SpotlightOverlay />
      <AmbientGlow />
      <CornerBrackets />
      {children}
    </div>
  );
}

export default function OurProcess() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const { openModal } = useProjectModal();

  // Active step observer for the sticky left-hand telemetry tracker
  useEffect(() => {
    const cards = cardRefs.current;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-step-index"));
            if (!isNaN(index)) {
              setActiveStep(index);
            }
          }
        });
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0.15,
      },
    );

    cards.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToStep = (idx: number) => {
    const target = cardRefs.current[idx];
    if (target) {
      const yOffset = -110;
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="methodology"
      className="relative w-full bg-[#F8F8F6] dark:bg-[#060608] text-neutral-900 dark:text-white transition-colors duration-500 py-24 md:py-32"
    >
      {/* Background Ambience & Fine Architectural Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "radial-gradient(#6324FC 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8F8F6] via-transparent to-[#F8F8F6] dark:from-[#060608] dark:via-transparent dark:to-[#060608]" />
      </div>

      {/* Overflow container ONLY for ambient background glows (allows sticky children to track viewport window) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-[#6324FC]/10 blur-[180px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-[#8B5CF6]/5 blur-[180px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ========================================================= */}
          {/* LEFT COLUMN: Sticky Brand & Methodology Narrative Anchor  */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  viewport={{ once: true }}
                  className="h-[1px] bg-[#6324FC]"
                />
                <span className="font-mono text-[13px] md:text-sm tracking-[0.45em] text-[#6324FC] uppercase font-semibold">
                  OUR METHODOLOGY // 04-STEP SYSTEM
                </span>
              </div>

              <h2 className="sr-only">
                Our Digital Agency Process: Strategy, Web Design, Next.js Engineering, and SEO Growth
              </h2>
              <div
                aria-hidden="true"
                className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
              >
                The Architecture <br />
                <span className="inline-block italic text-[#6324FC] mr-3">
                  Of
                </span>
                <span className="inline-block stroke-text opacity-90">
                  Dominance.
                </span>
              </div>

              <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-base sm:text-lg border-l-2 border-[#6324FC]/40 pl-6 leading-relaxed">
                We don&apos;t just build websites. We engineer high-performance digital ecosystems — designed to capture market share, outrank competitors in Google search, and dominate every channel your enterprise clients use to find you.
              </p>

              <motion.button
                onClick={() => openModal()}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 w-fit hover:shadow-[0_0_30px_rgba(99,36,252,0.4)] isolate"
              >
                <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                  <div className="w-[160%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#8B5CF6,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                </div>
                <div className="relative w-full h-full px-7 py-3.5 rounded-full bg-white dark:bg-[#060608] flex items-center justify-center gap-3 z-10">
                  <span className="font-heading text-[14px] tracking-widest text-neutral-900 dark:text-white uppercase font-bold">
                    INITIATE YOUR BLUEPRINT
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8B5CF6] group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            </div>

            {/* Interactive Linear/Stripe-Style Phase Tracker */}
            <div className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 dark:text-white/40 uppercase tracking-widest mb-3">
                <span>EXECUTION PIPELINE</span>
                <span>PHASE {steps[activeStep].id} OF 04</span>
              </div>

              <div className="space-y-2">
                {steps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={step.id}
                      onClick={() => scrollToStep(idx)}
                      type="button"
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                        isActive
                          ? "bg-white dark:bg-white/[0.05] border-[#6324FC]/40 dark:border-white/20 shadow-md shadow-[#6324FC]/5"
                          : "bg-transparent border-transparent hover:bg-black/[0.03] dark:hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded transition-colors ${
                            isActive
                              ? "bg-[#6324FC] text-white"
                              : "bg-neutral-200 dark:bg-white/10 text-neutral-600 dark:text-white/60 group-hover:bg-[#6324FC]/20 group-hover:text-[#6324FC]"
                          }`}
                        >
                          {step.id}
                        </span>
                        <div>
                          <span
                            className={`font-heading text-sm font-bold block leading-tight transition-colors ${
                              isActive
                                ? "text-neutral-900 dark:text-white"
                                : "text-neutral-600 dark:text-white/60 group-hover:text-neutral-900 dark:group-hover:text-white"
                            }`}
                          >
                            {step.title}
                          </span>
                          <span className="font-mono text-[11px] text-neutral-400 dark:text-white/40 block mt-0.5">
                            {step.phase.split("//")[1]?.trim() || step.phase}
                          </span>
                        </div>
                      </div>

                      {isActive && (
                        <span className="flex h-2.5 w-2.5 relative shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6324FC] opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#6324FC]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: The 4 Enterprise Phase Cards (Stacked Deck)  */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 space-y-8 lg:space-y-12">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-step-index={idx}
                className="deck-card lg:sticky transition-all duration-300"
                style={{
                  top: `calc(96px + ${idx * 20}px)`,
                  zIndex: idx + 10,
                }}
              >
                <DeckCardInner step={step}>
                  {/* Top Edge Ambient Highlight */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none z-20"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${step.accentColor}, transparent)`,
                    }}
                  />

                  {/* Large Faded Background Number */}
                  <div className="absolute top-3 right-5 sm:right-9 font-heading text-[5.5rem] sm:text-[7.5rem] leading-none text-black/[0.03] group-hover:text-black/[0.05] dark:text-white/[0.02] dark:group-hover:text-white/[0.04] transition-colors duration-500 select-none pointer-events-none">
                    {step.id}
                  </div>

                  <div className="relative z-10 flex flex-col gap-6">
                    {/* Top Row: Phase Badge, Step Count & Icon */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F2FF] dark:bg-white/[0.04] border border-[#E4E0F5] dark:border-white/[0.08] font-mono text-[11px] tracking-wider uppercase font-semibold"
                          style={{ color: step.accentColor }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full animate-pulse"
                            style={{ backgroundColor: step.accentColor }}
                          />
                          {step.phase}
                        </span>
                        <span className="font-mono text-[12px] sm:text-[13px] text-neutral-400 dark:text-white/40 tracking-widest font-semibold">
                          PHASE {step.id} OF 04
                        </span>
                      </div>

                      {/* Step Icon Badge */}
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center border"
                        style={{
                          backgroundColor: `${step.accentColor}15`,
                          borderColor: `${step.accentColor}30`,
                          color: step.accentColor,
                        }}
                      >
                        <step.icon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="font-heading text-2xl sm:text-3xl text-neutral-900 dark:text-white font-bold tracking-tight mb-1.5 leading-tight">
                        {step.title}
                      </h3>
                      <div className="font-mono text-xs sm:text-[13px] text-neutral-500 dark:text-white/60 tracking-wide">
                        {step.subtitle}
                      </div>
                    </div>

                    {/* Body Text */}
                    <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-[14px] sm:text-[15px] leading-relaxed">
                      {step.desc}
                    </p>

                    {/* Milestone Deliverables */}
                    <div className="pt-3 pb-3 border-t border-black/[0.06] dark:border-white/[0.06]">
                      <span className="font-mono text-[11px] tracking-widest text-neutral-400 dark:text-white/40 uppercase block mb-2.5 font-semibold">
                        KEY DELIVERABLES & SPECS
                      </span>
                      <div className="space-y-1.5">
                        {step.deliverables.map((del, dIdx) => (
                          <div
                            key={dIdx}
                            className="flex items-start gap-2.5 text-[13px] sm:text-[14px] text-neutral-700 dark:text-white/80 font-sans"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {step.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-[11px] tracking-wide px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.06] text-neutral-600 dark:text-white/60 group-hover:text-neutral-900 dark:group-hover:text-white/90 group-hover:border-[#6324FC]/30 dark:group-hover:border-white/15 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Technical Evidence Panel */}
                    <div className="pt-1">
                      <TechnicalEvidencePanel type={step.previewType} />
                    </div>
                  </div>
                </DeckCardInner>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
