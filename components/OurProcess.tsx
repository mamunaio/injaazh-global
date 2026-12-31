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

} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import { useCardSpotlight } from "./ui/CardSpotlight";

const steps = [
  {
    id: "01",
    phase: "PHASE 01 // 1-2 WEEKS",
    title: "GOALS & PLANNING",
    subtitle: "Data-Driven Gap Analysis & Technical Architecture",
    icon: Hexagon,
    desc: "Every Injaazh engagement begins with a forensic technical SEO audit, full Core Web Vitals profiling, and competitor keyword gap analysis. We uncover structural bottlenecks and engineer a surgical roadmap tailored for global search dominance.",
    deliverables: [
      "Core Web Vitals, indexing, and crawl review",
      "Competitor search gap & programmatic keyword roadmap",
      "Full-stack security, API gateway & headless architecture specs",
    ],
    tags: ["MARKET RESEARCH", "ENTERPRISE SEO AUDIT", "TECHNICAL BLUEPRINT"],
    accentColor: "#6324FC",
    question: "Where do visitors lose their way, and which pages need attention first?",
  },
  {
    id: "02",
    phase: "PHASE 02 // 2-3 WEEKS",
    title: "WEBSITE DESIGN",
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
    question: "Can a customer understand the offer and find the next step on a phone?",
  },
  {
    id: "03",
    phase: "PHASE 03 // 4-8 WEEKS",
    title: "BUILD & TEST",
    subtitle: "Edge Runtime Infrastructure & Sub-Second Latency",
    icon: Cpu,
    desc: "We build the agreed features, check the main customer journeys, and test speed and accessibility before launch.",
    deliverables: [
      "Next.js 15 App Router with Edge SSR & ISR caching layer",
      "Headless CMS, GraphQL & enterprise API integrations",
      "Page performance testing and deployment checks",
    ],
    tags: ["NEXT.JS", "DEPLOYMENT", "CORE WEB VITALS"],
    accentColor: "#6324FC",
    question: "Do forms, navigation, and integrations work on the devices customers use?",
  },
  {
    id: "04",
    phase: "PHASE 04 // ONGOING",
    title: "MEASURE AND IMPROVE",
    subtitle: "Search visibility and customer journeys",
    icon: Zap,
    desc: "After launch, we can review search visibility and customer activity, then choose the next improvement based on what visitors actually do.",
    deliverables: [
      "Structured data / JSON-LD schema syndication",
      "Real-time analytics telemetry & conversion funnel optimization",
      "Content planning and local search research",
    ],
    tags: ["TECHNICAL SEO", "SCHEMA NETWORKS", "CONVERSION RATE OPT."],
    accentColor: "#8B5CF6",
    question: "Which pages lead to inquiries, and what should we test next?",
  },
];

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
                How We Build <br />
                <span className="inline-block italic text-[#6324FC] mr-3">
                  Your
                </span>
                <span className="inline-block stroke-text opacity-90">
                  Website.
                </span>
              </div>

              <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-base sm:text-lg border-l-2 border-[#6324FC]/40 pl-6 leading-relaxed">
                We start with what your customers need to do on your website. Then we plan the pages, design your website, and test key steps like finding the right service, requesting an estimate, booking an appointment, or completing a purchase.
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
                  <span className="w-[14.4em] max-[340px]:min-h-[2lh] font-heading text-[14px] tracking-widest text-neutral-900 dark:text-white uppercase font-bold">
                    DISCUSS YOUR PROJECT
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
                            className={`font-heading text-sm font-bold block leading-tight transition-colors ${idx < 2 ? "max-[345px]:min-h-[2lh]" : ""} ${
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
                      <h3 className={`font-heading text-2xl sm:text-3xl text-neutral-900 dark:text-white font-bold tracking-tight mb-1.5 leading-tight ${step.id === "01" ? "max-[445px]:min-h-[2lh]" : step.id !== "04" ? "max-[410px]:min-h-[2lh]" : ""}`}>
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

                    <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-5 dark:border-white/10 dark:bg-white/[0.03]">
                      <span className="font-mono text-sm uppercase text-[#6324FC] dark:text-[#00E5FF]">Review question</span>
                      <p className="mt-2 text-lg font-medium">{step.question}</p>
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
