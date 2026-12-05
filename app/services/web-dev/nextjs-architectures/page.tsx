"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Cpu,
  Globe,
  Database,
} from "lucide-react";
import Link from "next/link";
import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";

export default function NextJsArchitecturesPage() {
  const reduceMotion = useReducedMotion();
  const features = [
    {
      title: "App Router and Server Components",
      description:
        "We plan routes and shared layouts around your product. We use Server Components where they fit and keep browser-side code focused on interactions.",
      icon: Cpu,
      color: "#6324FC",
    },
    {
      title: "Runtime and deployment",
      description:
        "We choose where each workload runs based on user location, data access, and dependencies. We test the deployment against your priority journeys.",
      icon: Globe,
      color: "#00E5FF",
    },
    {
      title: "Caching and freshness",
      description:
        "We define what can be cached, when it should refresh, and which routes need fresh data per request. We test invalidation when content or product data changes.",
      icon: Database,
      color: "#FF2D55",
    },
    {
      title: "Security architecture",
      description:
        "We define authentication and authorization boundaries, validate inputs, and keep secrets server-side. We review public endpoints and sensitive workflows before launch.",
      icon: Shield,
      color: "#00FFA3",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      {/* Cinematic Background */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-[#6324FC]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[#00E5FF]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <WebDevDetailHero
        division="ARCHITECTURE DIVISION"
        title="NEXT.JS"
        accentTitle="ARCHITECTURES."
        action="CONSULT AN ARCHITECT"
        visual={
          <ArchitectureDiagram
            description="Browser requests go to Next.js, which communicates with an API and a cache."
            entry="Browser"
            service="Next.js"
            primary="API"
            secondary="Cache"
          />
        }
      >
        We design and build Next.js applications for teams launching a new product
        or migrating an existing site. We plan rendering, data access, caching,
        and deployment around your users and how your team works.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 2. Technical Pillars */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter max-w-xl">
              WHAT WE{" "}
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">BUILD IN.</span>
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-neutral-600 dark:text-white/70">
              Four architecture decisions shape what visitors load and how your team
              keeps the application reliable after launch.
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
                <CardSpotlight color={f.color} elevation="subtle" className="h-full min-w-0 rounded-3xl border border-black/10 bg-white text-neutral-900 shadow-lg dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white dark:shadow-xl p-6 sm:p-8">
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

        <section aria-labelledby="architecture-validation" className="rounded-3xl border border-black/10 bg-neutral-100/80 px-5 py-10 sm:p-10 lg:p-14 dark:border-white/10 dark:bg-[#0D0D14]/80">
          <div className="mb-8 max-w-2xl">
            <h2 id="architecture-validation" className="mb-4 font-heading text-3xl uppercase leading-tight tracking-tight sm:text-5xl">
              What we <span className="italic text-[#5220C6] dark:text-[#A78BFA]">verify.</span>
            </h2>
            <p className="text-base leading-relaxed text-neutral-600 dark:text-white/70">
              We agree on a baseline and targets for your key pages, then check the build against them before launch.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Page experience", "Check loading, responsiveness, and layout stability on representative devices and networks."],
              ["Search readiness", "Review titles, indexability, and canonical URLs. For migrations, verify redirects and priority URLs."],
              ["Client-side JavaScript", "Measure the browser bundle on priority routes and flag unnecessary code."],
              ["Launch readiness", "Verify critical flows, monitoring, and the rollback plan in the agreed environment."],
            ].map(([title, description]) => (
              <CardSpotlight
                key={title}
                elevation="subtle"
                className="h-full min-w-0 rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#12121C]"
              >
                <h3 className="mb-2 font-heading text-xl">{title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-white/70">{description}</p>
              </CardSpotlight>
            ))}
          </div>
        </section>

        {/* 4. Strategic Flow */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-10 text-center sm:mb-14">
            OUR ARCHITECTURAL{" "}
            <span className="italic text-[#5220C6] dark:text-[#A78BFA]">WORKFLOW.</span>
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Discovery and design",
                desc: "We map priority journeys, data sources, and editorial needs. For migrations, we inventory routes and plan redirects before changing the site.",
              },
              {
                step: "02",
                title: "Build and validate",
                desc: "We build the application in stages and validate the key journeys in a preview environment. We check responsiveness, accessibility, and how pages load.",
              },
              {
                step: "03",
                title: "Launch and handoff",
                desc: "We deploy to the agreed infrastructure, verify production behavior, and document deployment, monitoring, and rollback so your team can operate the application.",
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

        {/* 5. Bottom CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-12">
            PLAN YOUR <span className="italic text-[#5220C6] dark:text-[#A78BFA]">NEXT.JS BUILD.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Tell us what you&apos;re building, what&apos;s slowing you down, and when you
            need to launch. We&apos;ll discuss the architecture and a realistic rollout plan.
          </p>
          <Link
            href="/contact"
            className="group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-[0_8px_24px_#6324FC55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
          >
            Discuss Your Project
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}
