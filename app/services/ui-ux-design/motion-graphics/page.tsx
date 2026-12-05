"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Zap,
  Cpu,
  Globe,
  Film,
  Layers,
  MousePointer2,
  Box,
  Sparkles,
  Move,
  Camera,
  Check,
  X,
} from "lucide-react";
import Link from "next/link";
import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

export default function MotionGraphicsPage() {
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "Kinetic Branding",
      description:
        "Bringing static logos and identities to life with fluid, purposeful motion that defines brand character — so your brand doesn't just look premium, it feels it.",
      icon: Move,
      color: "#6324FC",
    },
    {
      title: "3D Immersion",
      description:
        "Creating depth-rich environments and product visualizations using Spline and After Effects — for a premium, tactile feel that flat design simply cannot replicate.",
      icon: Box,
      color: "#00E5FF",
    },
    {
      title: "Micro-Interactions",
      description:
        "We design motion cues for loading, feedback, and transitions where they help users understand what changed.",
      icon: MousePointer2,
      color: "#FF2D55",
    },
    {
      title: "Explainer Systems",
      description:
        "We storyboard and produce explainers for product launches, presentations, and onboarding.",
      icon: Film,
      color: "#00FFA3",
    },
  ];

  const applications = [
    {
      title: "Website & Landing Pages",
      desc: "Scroll animations, hero sequences, and hover interactions that reveal content or give feedback where movement supports the page.",
    },
    {
      title: "Product UI & Onboarding",
      desc: "Micro-interactions, loading states, success animations, and empty state illustrations — the moments inside your product that build trust and reduce friction without the user noticing.",
    },
    {
      title: "Brand Videos & Reels",
      desc: "Logo animations, brand idents, and launch clips adapted to the agreed channels and aspect ratios.",
    },
    {
      title: "Explainer & Demo Videos",
      desc: "Product walkthroughs, feature explainers, and demo videos with a duration suited to the brief and channel.",
    },
    {
      title: "Presentations & Pitch Decks",
      desc: "Animated slide transitions, data visualizations, and kinetic typography — so your next investor meeting doesn't look like a Google Slides template.",
    },
  ];

  const withoutMotion = [
    "The information is clear in a static layout",
    "People need to scan or compare several details",
    "Repeated movement could interrupt a task",
    "A smaller asset budget matters on the target device",
    "A reduced-motion preference calls for a static alternative",
  ];

  const withMotion = [
    "Show the change between two interface states",
    "Guide attention to new content without blocking a task",
    "Explain a product workflow in sequence",
    "Create an identifiable brand opener or transition",
    "Give feedback after an action when it helps users confirm what happened",
  ];

  const faqs = [
    {
      q: "What's the difference between UI animation and brand motion?",
      a: "UI motion helps communicate a state change or action. Brand motion includes assets such as logo reveals and launch videos. The two can share timing and visual rules.",
    },
    {
      q: "Will animations slow down my website?",
      a: "Animation can add load or rendering cost. We select an implementation and format for the target experience, then test its impact on representative devices.",
    },
    {
      q: "Do you animate for mobile as well as desktop?",
      a: "We review motion at agreed breakpoints and test reduced-motion behavior. The implementation can simplify movement or provide a static alternative where appropriate.",
    },
    {
      q: "Can you animate an existing brand identity we already have?",
      a: "Yes. We use the approved identity as a starting point and can document timing, easing, and examples for future use.",
    },
    {
      q: "What do you deliver at the end of a motion project?",
      a: "Deliverables depend on the brief and channel. We agree on source files, export formats, and usage guidance at the start of the project.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      {/* Cinematic Background */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-[#6324FC]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[#00E5FF]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <WebDevDetailHero
        division="MOTION DIVISION"
        title="MOTION"
        accentTitle="GRAPHICS."
        action="Discuss Your Motion Project"
        visual={
          <ArchitectureDiagram
            description="A storyboard guides animation that can be delivered for the web or video."
            entry="Storyboard"
            service="Animation"
            primary="Web"
            secondary="Video"
          />
        }
      >
        We design motion for product interfaces, brand assets, and explainers.
        We plan timing, format, and reduced-motion alternatives around
        the experience you want to create.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 02. Movement With Purpose */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              MOVEMENT WITH <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">PURPOSE.</span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              Motion is not just decoration. It is a functional layer that
              directs attention, builds emotional resonance, and separates
              products that feel premium from products that feel plain.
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

        {/* 03. The Motion Arsenal */}
        <div className="py-16 md:py-24 bg-white/[0.01] border border-white/5 rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden relative border-b border-black/5 dark:border-white/10">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6324FC] to-transparent motion-safe:animate-scan opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
                THE MOTION <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">ARSENAL.</span>
              </h2>

              <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 mb-12 leading-relaxed">
                We utilize the world&apos;s most advanced motion tools to
                deliver broadcast-quality animations for the digital age —
                chosen for the output required, not for personal preference.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  {
                    label: "High-End 3D",
                    val: "Spline / Blender",
                    desc: "Real-time 3D scenes, interactive product renders, and immersive web experiences — built for performance, not just aesthetics.",
                  },
                  {
                    label: "Web Motion",
                    val: "GSAP / Framer",
                    desc: "Scroll-triggered animations, page transitions, and interactive sequences tested on representative devices, with attention to playback and layout stability.",
                  },
                  {
                    label: "VFX",
                    val: "After Effects",
                    desc: "Broadcast-quality compositing, kinetic typography, and brand animation — rendered for web, social, and presentation formats.",
                  },
                  {
                    label: "UI Motion",
                    val: "Figma / Principle",
                    desc: "Prototype-level interaction design and UI animation specs — so developers build exactly what was designed, not an approximation.",
                  },
                ].map((tool, i) => (
                  <CardSpotlight elevation="subtle"
                    key={i}
                    className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white"
                  >
                    <div className="font-heading text-[12px] tracking-widest text-[#6324FC] capitalize">
                      {tool.label}
                    </div>
                    <div className="font-heading text-xl text-white capitalize">
                      {tool.val}
                    </div>
                    <p className="font-sans text-[14px] text-neutral-600 dark:text-white/65 leading-relaxed">
                      {tool.desc}
                    </p>
                  </CardSpotlight>
                ))}
              </div>
            </div>

            <div className="relative aspect-square bg-[#0A0A0C] border border-white/10 rounded-3xl p-10 shadow-2xl shadow-black overflow-hidden group flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <Camera className="w-6 h-6 text-[#6324FC]" />
                <div className="font-heading text-[8px] text-white/20 capitalize tracking-[0.3em]">
                  Illustrative preview
                </div>
              </div>

              <div className="flex items-center justify-center flex-1">
                <motion.div
                  animate={reduceMotion ? { rotate: 0, scale: 1, x: 0, y: 0 } : { rotate: 360 }}
                  transition={{
                    duration: 10,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "linear",
                  }}
                  className="w-48 h-48 border border-dashed border-[#6324FC]/30 rounded-full flex items-center justify-center relative"
                >
                  <Sparkles className="w-12 h-12 text-[#6324FC] motion-safe:animate-pulse" />
                  <motion.div
                    animate={reduceMotion ? { rotate: 0, scale: 1, x: 0, y: 0 } : { scale: [1, 1.2, 1] }}
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#6324FC] rounded-full shadow-[0_0_15px_rgba(99,36,252,0.8)]"
                  />
                </motion.div>
              </div>

              <div className="space-y-4">
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    animate={reduceMotion ? { rotate: 0, scale: 1, x: 0, y: 0 } : { x: ["-100%", "100%"] }}
                    transition={{
                      duration: 3,
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: "linear",
                    }}
                    className="h-full w-1/3 bg-[#6324FC]"
                  />
                </div>
                <div className="flex justify-between font-heading text-[8px] text-neutral-600 dark:text-white/70 capitalize">
                  <span>Motion study</span>
                  <span>Playback example</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 04. Storyboard To Screen */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-10 text-center sm:mb-14">
            STORYBOARD <span className="italic text-[#5220C6] dark:text-[#A78BFA]">TO SCREEN.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Visual Narrative",
                desc: "Crafting a compelling storyboard that aligns with your brand message and user journey objectives. Every motion piece starts with a defined story — before a single frame is animated.",
              },
              {
                step: "02",
                title: "Motion Design",
                desc: "We iterate on timing, easing, and transitions with your feedback, including any reduced-motion alternatives.",
              },
              {
                step: "03",
                title: "Optimization",
                desc: "Exporting for performance. Ensuring high-quality playback with minimal impact on web loading speeds — Lottie, WebM, MP4, and SVG animation formats, delivered ready for production.",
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

        {/* SECTION A — Where Motion Lives */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              MOTION APPLICATIONS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
                Motion by <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">channel.</span>
              </h2>
              <p className="font-sans text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
                Choose the channel first so timing, framing, and file formats
                fit where the motion will play.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {applications.map((app, i) => (
                <CardSpotlight elevation="subtle"
                  key={i}
                  className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white space-y-4"
                >
                  <h3 className="font-heading text-2xl text-white group-hover:text-[#6324FC] transition-colors">
                    {app.title}
                  </h3>
                  <p className="font-sans font-light text-white/60 leading-relaxed">
                    {app.desc}
                  </p>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION B — Why Motion Converts */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              THE CASE FOR MOTION
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
                When to use <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">motion.</span>
              </h2>
              <p className="font-sans text-lg text-neutral-600 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
                Use motion where it adds context or feedback. Keep the experience
                still when the information is already clear or when movement would distract.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Column 1 - When still works better */}
              <CardSpotlight elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
                <h3 className="font-heading text-3xl text-red-500 mb-8 tracking-tight capitalize">
                  Without Motion
                </h3>
                <div className="space-y-6">
                  {withoutMotion.map((item, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <X className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                      <p className="font-sans text-neutral-600 dark:text-white/70 leading-relaxed text-base">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </CardSpotlight>

              {/* Column 2 - When motion helps */}
              <CardSpotlight elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
                <h3 className="font-heading text-3xl text-[#00E5FF] mb-8 tracking-tight capitalize">
                  With Injaazh Motion
                </h3>
                <div className="space-y-6">
                  {withMotion.map((item, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <Check className="w-5 h-5 text-[#00FFA3] shrink-0 mt-1" />
                      <p className="font-sans text-neutral-600 dark:text-white/70 leading-relaxed text-base">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </CardSpotlight>
            </div>
          </div>

          {/* Bottom Line Alert Banner */}
          <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 border border-[#6324FC]/20 text-center max-w-4xl mx-auto">
            <p className="font-sans text-lg text-neutral-700 dark:text-white/80 leading-relaxed">
              &quot;Attention is the scarcest resource on the internet. Motion
              is how you hold it.&quot;
            </p>
          </div>
        </div>

        {/* SECTION C — Motion FAQ */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="mg-faq"
            title="Motion"
            accent="FAQ."
            items={faqs}
          />
        </div>

        {/* 05. Final CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
            PLAN YOUR <span className="italic text-[#5220C6] dark:text-[#A78BFA]">MOTION PROJECT.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Tell us where the motion will play, what it needs to explain,
            and which assets you already have. We&apos;ll discuss scope and formats.
          </p>
          <Link href="/contact" className="group inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                START MOTION AUDIT
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
        </div>
      </div>
    </main>
  );
}
