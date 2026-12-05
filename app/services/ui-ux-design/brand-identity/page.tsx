"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Paintbrush,
  Target,
  Heart,
  Sparkles,
  PenTool,
  Type,
  Palette,
  Layout,
  Globe,
  Star,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

export default function BrandIdentityPage() {
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "Visual Systems",
      description:
        "We define visual rules for the formats in scope, such as your website, social assets, or packaging.",
      icon: Layout,
      color: "#6324FC",
    },
    {
      title: "Luxury Typography",
      description:
        "We select and document typefaces based on readability, brand direction, and the formats your team uses.",
      icon: Type,
      color: "#00E5FF",
    },
    {
      title: "Color Strategy",
      description:
        "We develop a palette around the brand direction and check contrast for the digital uses in scope.",
      icon: Palette,
      color: "#FF2D55",
    },
    {
      title: "Global Positioning",
      description:
        "We review your audience, markets, and competitors when developing the brand direction and guidelines.",
      icon: Globe,
      color: "#00FFA3",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      {/* Cinematic Background */}
      <div className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-[#6324FC]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-[#00E5FF]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <WebDevDetailHero
        division="BRAND DIVISION"
        title="BRAND"
        accentTitle="IDENTITY."
        action="Discuss Your Brand"
        visual={
          <ArchitectureDiagram
            description="Brand strategy informs the visual identity used on digital surfaces and documented in guidelines."
            entry="Strategy"
            service="Identity"
            primary="Digital"
            secondary="Guidelines"
          />
        }
      >
        We design visual identities for new brands and refreshes, from logos
        and typography to color and usage guidelines your team can apply.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 2. Key Pillars */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              Crafting Visual{" "}
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Authority.</span>
            </h2>
            <p className="font-heading text-[16px] tracking-widest text-neutral-600 dark:text-white/65 capitalize max-w-xs leading-loose">
              A premium brand is built on consistency, precision, and a deep
              understanding of market psychology.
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

        {/* 3. Beyond The Logo Section */}
        <div className="py-16 md:py-24 bg-white/[0.01] border border-white/5 rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden relative border-b border-black/5 dark:border-white/10">
          <div className="absolute bottom-0 right-0 w-full h-[1px] bg-gradient-to-l from-transparent via-[#6324FC] to-transparent motion-safe:animate-scan opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-20 items-center">
            <div className="space-y-12">
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl ">
                Beyond The <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Logo.</span>
              </h2>

              <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 leading-relaxed max-w-xl">
                We document the parts of the identity your team needs to apply,
                from typography and color to messaging or motion when included.
              </p>

              <div className="grid grid-cols-2 gap-8">
                {[
                  {
                    label: "Core Colors",
                    desc: "A primary, secondary, and neutral palette with color specifications for the digital and print formats in scope.",
                    colors: ["bg-black", "bg-[#6324FC]", "bg-white"],
                  },
                  {
                    label: "Typography",
                    desc: "Heading and body typeface pairings selected for your specific audience. Bold and dominant, or refined and editorial — chosen with intention.",
                    font: "font-heading",
                  },
                  {
                    label: "Iconography",
                    desc: "A custom icon set built on a unified grid system. Surgical precision across every symbol, consistent weight, consistent meaning.",
                    icon: Star,
                  },
                  {
                    label: "Voice",
                    desc: "Your brand's verbal identity — tone, language rules, and messaging hierarchy. Premium / Bold. Market Authority.",
                  },
                ].map((spec, i) => (
                  <div key={i} className="space-y-4">
                    <div className="font-heading text-[12px] tracking-widest text-[#6324FC] uppercase">
                      {spec.label}
                    </div>
                    {spec.colors ? (
                      <div className="flex gap-2">
                        {spec.colors.map((c, ci) => (
                          <div
                            key={ci}
                            className={`w-8 h-8 rounded-full border border-white/10 ${c}`}
                          />
                        ))}
                      </div>
                    ) : spec.font ? (
                      <div className={`${spec.font} text-2xl text-white`}>
                        ABC
                      </div>
                    ) : spec.icon ? (
                      <spec.icon className="w-8 h-8 text-white" />
                    ) : null}
                    <p className="font-sans text-[14px] text-neutral-600 dark:text-white/70 leading-relaxed">
                      {spec.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <CardSpotlight elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white space-y-5">
              <h3 className="font-heading text-2xl">Related work: Nexus Esports</h3>
              <p className="text-base leading-relaxed text-neutral-600 dark:text-white/70">
                Explore the visual direction of our esports website, including its dark palette, typography, and interface.
              </p>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100 dark:bg-[#060608]">
                <Image src="/assets/nexus_esports.png" alt="Nexus Esports website showing dark colors and bold typography" fill sizes="(max-width: 1023px) 100vw, 45vw" className="object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105" />
              </div>
              <Link href="/work/nexus-esports" className="group inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                View Nexus Esports
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
            </CardSpotlight>
          </div>
        </div>

        {/* 4. Strategic Process */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12 text-center">
            The Brand{" "}
            <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Archaeology.</span>
          </h2>
          <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 text-center max-w-3xl mx-auto leading-relaxed mb-24">
            Our process doesn&apos;t start with aesthetics. It starts with
            excavation — uncovering what your brand needs to own in your market
            before we draw a single line.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Analysis",
                desc: "Deep-diving into your market, competitors, and target audience psychology to find your unique positioning gap. We define what your brand must own before we design anything.",
              },
              {
                step: "02",
                title: "Concepting",
                desc: "We develop visual directions from the approved brief and explain how each uses typography, color, and imagery.",
              },
              {
                step: "03",
                title: "Guideline",
                desc: "We document the approved identity and show how to use the assets in the formats your team needs.",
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

        {/* [NEW] SECTION A — WHO THIS IS FOR (BRAND CLARITY) */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-center">
            <div>
              <span className="font-heading text-[#6324FC] text-[14px] uppercase tracking-widest block mb-4">
                BRAND CLARITY
              </span>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
                Is Your Brand{" "}
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">
                  Working Hard Enough?
                </span>
              </h2>
              <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 leading-relaxed mb-12">
                A refresh can help when your current identity no longer fits
                your audience, channels, or the way your team works.
              </p>
              <Link href="/contact" className="group inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                My Brand Needs This
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Your logo was made in Canva and it shows",
                "Competitors look more premium than you — even if you're better",
                "You have no consistent visual identity across your channels",
                "You're entering a new market and need to command respect from day one",
                "Your current brand doesn't reflect your actual price point",
                "You've outgrown your identity but don't know where to start",
              ].map((text, i) => (
                <CardSpotlight elevation="subtle"
                  key={i}
                  className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white flex gap-4 items-start"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#6324FC] shrink-0 mt-0.5" />
                  <p className="font-sans font-light text-white/60 text-base leading-relaxed">
                    {text}
                  </p>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </div>

        {/* [NEW] SECTION B — WHAT YOU RECEIVE (FULL DELIVERABLE SET) */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
            <div>
              <span className="font-heading text-[#6324FC] text-[14px] uppercase tracking-widest block mb-4">
                FULL DELIVERABLE SET
              </span>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl">
                Everything.{" "}
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Documented.</span>
              </h2>
            </div>
            <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 max-w-md leading-relaxed">
              We agree on which files, guidelines, and examples your team
              needs to use the identity after handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Logo Suite",
                desc: "Primary logo, secondary lockup, icon-only variant, and reverse versions. Delivered in SVG, PNG, and PDF — ready for print, web, and motion.",
              },
              {
                num: "02",
                title: "Color System",
                desc: "Primary, secondary, and neutral palettes with specifications for agreed formats. Print references and light or dark variants can be scoped as needed.",
              },
              {
                num: "03",
                title: "Typography System",
                desc: "Heading, subheading, body, and caption typeface pairings — with scale ratios, line height, and letter spacing specifications documented for developers and designers.",
              },
              {
                num: "04",
                title: "Icon Set",
                desc: "When icons are in scope, we define a shared grid, stroke weight, and alignment rules for the agreed sizes.",
              },
              {
                num: "05",
                title: "Brand Voice Guidelines",
                desc: "Tone of voice, vocabulary rules, messaging hierarchy, and example copy — so every piece of communication sounds like it came from the same source.",
              },
              {
                num: "06",
                title: "Brand Book (PDF)",
                desc: "A handoff guide with approved assets, usage rules, and examples for your team and partners.",
              },
            ].map((del, i) => (
              <CardSpotlight elevation="subtle"
                key={i}
                className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white"
              >
                <div className="font-heading text-6xl text-white/[0.02] absolute top-6 right-6 group-hover:text-[#6324FC]/5 transition-colors">
                  {del.num}
                </div>
                <h3 className="font-heading text-2xl text-white mb-4 uppercase">
                  {del.title}
                </h3>
                <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-base leading-relaxed">
                  {del.desc}
                </p>
              </CardSpotlight>
            ))}
          </div>
        </div>

        {/* [NEW] SECTION C — BRAND FAQ */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="bi-faq"
            title="BRAND"
            accent="FAQ."
            items={[
              {
                q: "How long does a brand identity project take?",
                a: "Timing depends on the number of assets, applications, review rounds, and stakeholders. We estimate the schedule once the brief and deliverables are agreed.",
              },
              {
                q: "What if I already have a logo but need everything else?",
                a: "Yes. We can review your existing logo and propose a system around it, or include a logo refresh if the brief calls for one.",
              },
              {
                q: "Do you design for specific industries?",
                a: "We work with teams that need a new identity or a refresh. We review your audience, goals, and the channels where the identity will be used.",
              },
              {
                q: "Will I own everything after the project?",
                a: "The agreement defines ownership and which source files are delivered. Fonts and other third-party assets retain their applicable licenses.",
              },
              {
                q: "Can you redesign an existing brand without losing brand recognition?",
                a: "Yes. We review the existing identity and discuss which elements to retain, evolve, or replace.",
              },
            ]}
          />
        </div>

        {/* 5. Bottom CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
            LEAVE A <span className="italic text-[#5220C6] dark:text-[#A78BFA]">LEGACY.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Tell us where your identity needs to work and which assets you already have.
            We&apos;ll discuss what to keep, what to refresh, and what to deliver.
          </p>
          <Link href="/contact" className="group inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                START BRAND DISCOVERY
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
        </div>
      </div>
    </main>
  );
}
