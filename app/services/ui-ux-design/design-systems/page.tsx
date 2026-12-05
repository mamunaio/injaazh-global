"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  Box,
  Layers,
  Layout,
  Globe,
  MousePointer2,
  Type,
  Check,
  X,
  Shield,
  Code,
  BookOpen,
  Eye,
  FileText,
  Activity,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { useProjectModal } from "@/components/ProjectModalContext";

export default function DesignSystemsPage() {
  const { openModal } = useProjectModal();
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "Atomic Frameworks",
      description:
        "We organize reusable patterns from basic controls to complete layouts. We define common states and responsive behavior for the screens in scope.",
      icon: Box,
      color: "#6324FC",
    },
    {
      title: "Design Tokens",
      description:
        "We define shared values for color, spacing, and type and map them to the agreed design and code tools.",
      icon: Layers,
      color: "#00E5FF",
    },
    {
      title: "Component Libraries",
      description:
        "We build reusable components in Figma and, when included in scope, implement corresponding components in your frontend stack.",
      icon: Layout,
      color: "#FF2D55",
    },
    {
      title: "Living Documentation",
      description:
        "We document usage, supported states, and accessibility considerations so new team members have a reference.",
      icon: Globe,
      color: "#00FFA3",
    },
  ];

  const checklistItems = [
    "Your buttons look different across three different pages",
    "Teams spend time recreating patterns for new features",
    "Designers and developers are using different color values for the same brand color",
    "New team members can't ship without breaking the visual language",
    "Your product has grown but your design files haven't kept up",
    "You're preparing for a major product expansion or rebrand",
  ];

  const deliverables = [
    {
      title: "Token Architecture",
      desc: "A complete set of design tokens covering color, spacing, typography, border radius, shadow, and motion — exported as JSON and ready for integration with Tailwind, CSS variables, or your existing stack.",
      icon: Layers,
      color: "#6324FC",
    },
    {
      title: "Figma Component Library",
      desc: "A master Figma file with auto-layout components, variant sets, and interactive states — organized, named, and annotated for immediate designer handoff.",
      icon: Layout,
      color: "#00E5FF",
    },
    {
      title: "React / Next.js Component Library",
      desc: "If code delivery is in scope, we implement the agreed components in React and choose a package or monorepo module with your engineering team.",
      icon: Code,
      color: "#FF2D55",
    },
    {
      title: "Accessibility Standards",
      desc: "We review agreed accessibility criteria such as contrast, keyboard operation, and focus states on the components in scope.",
      icon: Activity,
      color: "#00FFA3",
    },
    {
      title: "Living Style Guide",
      desc: "We document component states and usage examples. The documentation format and versioning approach depend on your team’s tools.",
      icon: BookOpen,
      color: "#FACC15",
    },
    {
      title: "Handoff Documentation",
      desc: "Component specs, token maps, and integration guides written for your engineering team — so they can implement and maintain the system without design dependency.",
      icon: FileText,
      color: "#9333EA",
    },
  ];

  const noSystemCost = [
    "Similar components behave differently across screens",
    "Teams recreate the same common patterns",
    "Design files and code drift apart",
    "Usage rules are difficult to find",
    "Brand updates require changes in multiple places",
    "Accessibility checks vary by team",
  ];

  const withSystemValue = [
    "Shared patterns with documented states",
    "Reusable components for common workflows",
    "An agreed mapping between design tokens and code",
    "Usage examples for onboarding and review",
    "A defined process for updating shared styles",
    "Component-level checks for contrast, focus, and keyboard use",
  ];

  const faqs = [
    {
      q: "How long does it take to build a design system?",
      a: "Timing depends on the component inventory, supported states, and whether the scope includes code and documentation. We estimate milestones after reviewing the existing UI.",
    },
    {
      q: "Do you build for Figma, code, or both?",
      a: "The scope can include Figma, a coded library, or both. If both are included, we agree how tokens and component updates move between them.",
    },
    {
      q: "Can you build a design system on top of our existing codebase?",
      a: "Yes. We can audit existing components, identify inconsistencies, and agree which patterns to keep, update, or replace.",
    },
    {
      q: "What if our team doesn't use React?",
      a: "We work with React and Next.js and can review what integration involves for another frontend stack before confirming scope.",
    },
    {
      q: "How do we maintain the system after you hand it off?",
      a: "Documentation, team training, and ongoing maintenance can be scoped based on how your team plans to maintain the system.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      {/* Cinematic Background */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-[#6324FC]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[#00E5FF]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <WebDevDetailHero
        division="DESIGN DIVISION"
        title="DESIGN"
        accentTitle="SYSTEMS."
        action="Build Your System"
        visual={
          <ArchitectureDiagram
            description="Design tokens inform reusable components used in products and documented in guidelines."
            entry="Tokens"
            service="Components"
            primary="Products"
            secondary="Guidelines"
          />
        }
      >
        Build a shared foundation for product design and engineering.
        We create design tokens, reusable components, and documentation
        around your product and the tools your team uses.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 02. Consistency At Scale */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              CONSISTENCY <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">AT SCALE.</span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              Stop reinventing the wheel. Invest in a system that allows your
              team to build faster and maintain a unified brand voice — from the
              first component to the thousandth screen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduceMotion ? 0 : i * 0.1 }}
              >
                <CardSpotlight color={f.color} elevation="subtle" className="h-full min-w-0 rounded-3xl border border-black/10 bg-white p-6 text-neutral-900 shadow-lg sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white dark:shadow-xl">
                  <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                    <f.icon className="w-24 h-24 text-white" />
                  </div>
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-all duration-500 motion-safe:group-hover:scale-110"
                    style={{
                      backgroundColor: `${f.color}15`,
                      border: `1px solid ${f.color}30`,
                    }}
                  >
                    <f.icon className="w-8 h-8" style={{ color: f.color }} />
                  </div>
                  <h3 className="font-heading text-2xl mb-4 capitalize ">
                    {f.title}
                  </h3>
                  <p className="font-sans text-neutral-600 dark:text-white/65 text-base leading-relaxed">
                    {f.description}
                  </p>
                </CardSpotlight>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 03. Atomic Methodology */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
                ATOMIC <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">METHODOLOGY.</span>
              </h2>

              <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 mb-12 leading-relaxed">
                We follow Brad Frost&apos;s atomic design principles to build
                modular components that are durable, testable, and reusable —
                structured so your product can grow without visual chaos.
              </p>

              <div className="space-y-6">
                {[
                  {
                    label: "Atoms",
                    desc: "Colors, icons, typography, and input fields form a starting set of reusable design primitives.",
                  },
                  {
                    label: "Molecules",
                    desc: "Search Bars, Card Headers, List Items. Purposeful combinations of atoms that form distinct UI functions.",
                  },
                  {
                    label: "Organisms",
                    desc: "Navbars, Footers, Data Grids, Forms. Complete sections of an interface — assembled from molecules, ready to deploy.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6324FC] mt-2 motion-safe:group-hover:scale-150 transition-transform" />
                    <div>
                      <div className="font-heading text-xl text-white capitalize ">
                        {item.label}
                      </div>
                      <p className="font-sans text-white/45 text-base leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative aspect-square bg-[#0A0A0C] border border-white/10 rounded-3xl p-10 shadow-2xl shadow-black overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6324FC]/10 to-transparent blur-3xl" />

              <div className="relative z-10 h-full flex flex-col items-center justify-center gap-12">
                <motion.div
                  animate={reduceMotion ? { rotate: 0, scale: 1, x: 0, y: 0 } : { y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-48 h-48 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center relative shadow-2xl"
                >
                  <Layout className="w-12 h-12 text-[#6324FC]" />
                  {/* Floating sub-elements */}
                  <motion.div
                    animate={reduceMotion ? { rotate: 0, scale: 1, x: 0, y: 0 } : { x: [-20, 0, -20] }}
                    className="absolute -top-4 -left-4 w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center"
                  >
                    <MousePointer2 className="w-5 h-5 text-[#00E5FF]" />
                  </motion.div>
                  <motion.div
                    animate={reduceMotion ? { rotate: 0, scale: 1, x: 0, y: 0 } : { x: [20, 0, 20] }}
                    className="absolute -bottom-4 -right-4 w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center"
                  >
                    <Type className="w-5 h-5 text-[#FF2D55]" />
                  </motion.div>
                </motion.div>

                <div className="text-center space-y-2">
                  <div className="font-heading  text-[12px] tracking-[0.5em] text-[#6324FC] capitalize ">
                    System Assembly
                  </div>
                  <div className="font-heading text-2xl text-white">
                    COMPONENT-DRIVEN
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 04. System Deployment */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-10 text-center sm:mb-14">
            SYSTEM <span className="italic text-[#5220C6] dark:text-[#A78BFA]">DEPLOYMENT.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Audit & Align",
                desc: "Analyzing your current UI debt and aligning on a unified visual direction for the entire organization. We document what exists, identify what conflicts, and define what needs to be built.",
              },
              {
                step: "02",
                title: "System Build",
                desc: "We create the agreed tokens and components, map them to the implementation, and review their states with the product team.",
              },
              {
                step: "03",
                title: "Documentation",
                desc: "Deploying a living style guide that serves as the single source of truth for design, engineering, and product. Versioned, searchable, and maintained as your product evolves.",
              },
            ].map((s) => (
              <CardSpotlight key={s.step} elevation="subtle" className="h-full min-w-0 rounded-3xl border border-black/10 bg-white text-neutral-900 shadow-lg dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white dark:shadow-xl p-6 sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute right-5 top-0 font-heading text-7xl text-[#6324FC]/10 dark:text-[#A78BFA]/15">
                  {s.step}
                </div>
                <div className="relative z-10 pt-8 space-y-4">
                  <h3 className="font-heading text-2xl uppercase [overflow-wrap:anywhere]">
                    {s.title}
                  </h3>
                  <p className="font-sans text-base text-neutral-600 dark:text-white/65 leading-relaxed border-l border-black/10 dark:border-white/15 pl-4 group-hover:border-[#6324FC] transition-colors">
                    {s.desc}
                  </p>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>

        {/* SECTION A — Who Needs a Design System? */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading  text-[#6324FC] text-[12px] tracking-[0.5em] capitalize ">
              SYSTEM CLARITY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
                Is Your Product <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Inconsistent?</span>
              </h2>
              <p className="font-sans text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
                If your team is rebuilding the same components across different
                screens, your product has UI debt. Here&apos;s how to know
                it&apos;s time for a system.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {checklistItems.map((item, i) => (
                <CardSpotlight elevation="subtle"
                  key={i}
                  className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white flex gap-4"
                >
                  <Sparkles className="w-5 h-5 text-[#6324FC] shrink-0 mt-0.5" />
                  <p className="font-sans font-light text-white/60 group-hover:text-white transition-colors leading-relaxed">
                    {item}
                  </p>
                </CardSpotlight>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <Link href="/contact" className="group inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                My Team Needs This
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
          </div>
        </div>

        {/* SECTION B — What You Receive */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading  text-[#6324FC] text-[12px] tracking-[0.5em] capitalize ">
              FULL SYSTEM DELIVERABLES
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              One Source. <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Every Screen.</span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              Not a Figma file with 200 unorganized frames. A structured,
              developer-synchronized design system your entire product
              organization can operate from — indefinitely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((item, i) => (
              <CardSpotlight elevation="subtle"
                key={i}
                className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                  <item.icon className="w-24 h-24 text-white" />
                </div>
                <div>
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-all duration-500 motion-safe:group-hover:scale-110"
                    style={{
                      backgroundColor: `${item.color}15`,
                      border: `1px solid ${item.color}30`,
                    }}
                  >
                    <item.icon
                      className="w-8 h-8"
                      style={{ color: item.color }}
                    />
                  </div>
                  <h3 className="font-heading text-2xl text-white mb-4 capitalize ">
                    {item.title}
                  </h3>
                  <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>

        {/* SECTION C — Design System vs No System */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
              The Cost of <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">No System.</span>
            </h2>
            <p className="font-sans text-lg text-neutral-600 dark:text-white/70 leading-relaxed">
              Teams without a design system don&apos;t move faster — they move
              in circles. Here&apos;s what that looks like in practice.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Column 1 - No System */}
            <CardSpotlight elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
              <h3 className="font-heading text-3xl text-red-500 mb-8 tracking-tight capitalize">
                No Design System
              </h3>
              <div className="space-y-6">
                {noSystemCost.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <X className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                    <p className="font-sans font-light text-white/50 leading-relaxed text-lg">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </CardSpotlight>

            {/* Column 2 - Injaazh System */}
            <CardSpotlight elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
              <h3 className="font-heading text-3xl text-[#00E5FF] mb-8 tracking-tight capitalize">
                Injaazh Design System
              </h3>
              <div className="space-y-6">
                {withSystemValue.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <Check className="w-5 h-5 text-[#00FFA3] shrink-0 mt-1" />
                    <p className="font-sans font-light text-white/70 leading-relaxed text-lg">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </CardSpotlight>
          </div>

          {/* Bottom Line Alert Banner */}
          <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 border border-[#6324FC]/20 text-center max-w-4xl mx-auto">
            <p className="font-sans text-lg text-neutral-700 dark:text-white/80 leading-relaxed">
              Start with the patterns your team repeats most often. Review adoption
              and component reuse before expanding the library.
            </p>
          </div>
        </div>

        {/* SECTION D — Design System FAQ */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="ds-faq"
            title="Design System"
            accent="FAQ."
            items={faqs}
          />
        </div>

        {/* 05. Final CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
            PLAN YOUR <span className="italic text-[#5220C6] dark:text-[#A78BFA]">DESIGN SYSTEM.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Tell us which UI patterns your team repeats and where design and code
            diverge. We&apos;ll discuss what to standardize first.
          </p>
          <button type="button" onClick={() => openModal()} className="group inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                INITIATE SYSTEM AUDIT
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </button>
        </div>
      </div>
    </main>
  );
}
