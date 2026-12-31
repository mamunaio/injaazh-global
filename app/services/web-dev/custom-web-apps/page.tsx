"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Terminal,
  Box,
  Activity,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";

export default function CustomWebAppsPage() {
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "SaaS applications",
      description:
        "We build SaaS applications around your onboarding, account roles, and billing requirements. When the product serves multiple organizations, we plan how to separate their data and access.",
      icon: Box,
      color: "#6324FC",
    },
    {
      title: "Internal tools and integrations",
      description:
        "We map how your team works and build tools around approvals, reporting, and connections to existing systems.",
      icon: Terminal,
      color: "#00E5FF",
    },
    {
      title: "Live updates",
      description:
        "We design dashboards and notifications around how fresh the data needs to be. We choose polling, streaming, or push updates based on the workflow.",
      icon: Activity,
      color: "#FF2D55",
    },
    {
      title: "Deployment and operations",
      description:
        "We choose deployment, monitoring, and recovery practices based on workload, hosting, and who will operate the app.",
      icon: Globe,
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
        division="SOFTWARE DIVISION"
        title="CUSTOM"
        accentTitle="WEB APPS."
        action="START YOUR PRODUCT"
        visual={
          <ArchitectureDiagram
            description="A user interacts with the web app, which connects to an application API and a database."
            entry="User"
            service="Web App"
            primary="App API"
            secondary="Database"
          />
        }
      >
        We build custom web apps for product teams and internal workflows.
        Plan a SaaS product, client portal, or system integration around
        the people, data, and tools it needs to support.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 2. Key Pillars */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter max-w-xl">
              WHAT WE{" "}
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">BUILD.</span>
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-neutral-600 dark:text-white/70">
              We start with the workflow and agree which integrations, permissions,
              and operational requirements belong in the first release.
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

        {/* 3. Tech Specs Grid */}
        <div className="py-16 md:py-24 bg-white/[0.01] border border-white/5 rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden relative border-b border-black/5 dark:border-white/10">
          <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-transparent via-[#00E5FF] to-transparent motion-safe:animate-scan opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div className="relative min-w-0 bg-white border border-black/10 rounded-3xl overflow-hidden shadow-lg p-5 sm:p-8 dark:bg-[#0D0D14] dark:border-white/10">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1h1v1H1z\' fill=\'%236324FC\' fill-opacity=\'0.1\'/%3E%3C/svg%3E')] opacity-30" />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex justify-between">
                  <Terminal className="w-8 h-8 text-[#6324FC]" />
                  <div className="font-heading text-[12px] text-neutral-600 dark:text-white/65 uppercase tracking-widest">
                    EXAMPLE STACK
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="font-heading text-3xl tracking-tighter">
                    Application layers
                  </div>
                </div>

                <div className="space-y-4 border-t border-black/5 dark:border-white/10 pt-8">
                  {[
                    "NEXT.JS",
                    "NODE.JS",
                    "POSTGRESQL",
                    "REDIS",
                    "AWS",
                    "DOCKER",
                  ].map((tech, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between font-heading text-[12px] text-neutral-600 dark:text-white/65 uppercase"
                    >
                      <span>{tech}</span>

                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-12">
                ARCHITECTURE <br />
                <span className="italic text-[#006B77] dark:text-[#67E8F9]">CHOICES.</span>
              </h2>

              <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 mb-12 leading-relaxed">
                We select the frontend, API, database, and hosting based on your
                product requirements, budget, and the team that will operate the app.
              </p>

              <div className="space-y-8">
                {[
                  {
                    label: "SECURITY",
                    val: "Access and data",
                    desc: "We define roles, access boundaries, and data handling. We review sensitive workflows and agree on additional security testing where needed.",
                  },
                  {
                    label: "PERFORMANCE",
                    val: "Measured workflows",
                    desc: "We agree on representative devices and workflows, measure their response times, and prioritize bottlenecks before launch.",
                  },
                  {
                    label: "SCALE",
                    val: "Capacity planning",
                    desc: "We estimate traffic and data volumes, plan capacity with your hosting constraints, and test against agreed load targets.",
                  },
                ].map((item, i) => (
                  <div key={i} className="group flex min-w-0 gap-3 sm:gap-6">
                    <div className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#00E5FF] mt-2 motion-safe:group-hover:scale-150 transition-transform" />
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-heading text-2xl uppercase">
                          {item.label}
                        </span>
                        <span className="font-heading text-xs text-[#006B77] dark:text-[#67E8F9] tracking-widest uppercase">
                          {item.val}
                        </span>
                      </div>
                      <p className="font-sans font-light text-sm text-neutral-600 dark:text-white/65">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Strategic Flow */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-10 text-center sm:mb-14">
            THE PRODUCT{" "}
            <span className="italic text-[#5220C6] dark:text-[#A78BFA]">LIFECYCLE.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "PROTOTYPING",
                desc: "We map key workflows and test important assumptions with wireframes or a prototype when that helps the team decide what to build.",
              },
              {
                step: "02",
                title: "ARCHITECTURE",
                desc: "We design the data model, permissions, and integrations, then build and test the highest-priority workflows in stages.",
              },
              {
                step: "03",
                title: "SCALE-UP",
                desc: "We verify production workflows, configure the agreed monitoring, and document deployment and handoff responsibilities.",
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

        {/* [NEW] SECTION A — IS THIS FOR YOU? */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-center">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-8">
                IS THIS <span className="italic text-[#5220C6] dark:text-[#A78BFA]">FOR YOU?</span>
              </h2>
              <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 leading-relaxed mb-12">
                We work best with founders, CTOs, and product teams who have
                outgrown off-the-shelf solutions. If any of these sound
                familiar, we should talk.
              </p>
              <Link href="/contact" className="group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full bg-[#6324FC] px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                Discuss Your Workflow
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "You have a SaaS idea that needs to be built from the ground up",
                "Your current software is struggling with an important workflow or workload",
                "You need a client portal, internal tool, or dashboard that fits your process",
                "You're rebuilding a legacy system that's slowing your team down",
                "You need API integrations between systems that don't talk to each other",
                "You want to automate parts of a manual workflow",
              ].map((text, i) => (
                <div
                  key={i}
                  className="flex min-w-0 items-start gap-4 rounded-3xl border border-black/10 bg-white p-5 shadow-sm transition-colors hover:border-[#6324FC]/45 sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:hover:border-[#A78BFA]/60"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#6324FC] shrink-0 mt-0.5" />
                  <p className="font-sans text-neutral-600 dark:text-white/70 text-base leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section aria-labelledby="custom-related-work" className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 id="custom-related-work" className="mb-5 font-heading text-3xl uppercase leading-tight tracking-tight sm:text-5xl">
                Related work <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Trader SME.</span>
              </h2>
              <p className="mb-6 text-base leading-relaxed text-neutral-600 dark:text-white/70">
                Explore the Trader SME dashboard demo in our portfolio for an example of a finance dashboard and listing interface.
              </p>
              <Link href="/work/trader-sme" className="group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full bg-[#6324FC] px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
                View Trader SME
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
            </div>
            <CardSpotlight elevation="subtle" className="aspect-[16/10] min-w-0 rounded-3xl border border-black/10 bg-neutral-100 shadow-lg dark:border-white/10 dark:bg-[#0D0D14]">
              <Image src="/assets/trader-sme-featured.png" alt="Trader SME dashboard showing listings and activity" fill sizes="(max-width: 1023px) 100vw, 45vw" className="object-contain transition-transform duration-700 motion-safe:group-hover:scale-105" />
            </CardSpotlight>
          </div>
        </section>

        <section aria-labelledby="custom-build-options" className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 id="custom-build-options" className="mb-4 font-heading text-3xl uppercase leading-tight tracking-tight sm:text-5xl">
              Platform or <span className="italic text-[#5220C6] dark:text-[#A78BFA]">custom build?</span>
            </h2>
            <p className="text-base leading-relaxed text-neutral-600 dark:text-white/70">
              We compare both options against your workflows, integration needs, total costs, and who will maintain the app.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {[
              ["Existing platform", "Can be a good fit for standard workflows and a faster start. Check limits on permissions, integrations, exports, and plan costs before committing."],
              ["Custom application", "Can suit specialized workflows or integrations. Allow time for development and plan for hosting, maintenance, and any third-party services."],
            ].map(([title, description]) => (
              <CardSpotlight key={title} elevation="subtle" className="h-full min-w-0 rounded-3xl border border-black/10 bg-white p-6 shadow-lg sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90">
                <h3 className="mb-3 font-heading text-2xl">{title}</h3>
                <p className="text-base leading-relaxed text-neutral-600 dark:text-white/70">{description}</p>
              </CardSpotlight>
            ))}
          </div>
        </section>

        {/* [NEW] SECTION D — FAQ (Custom Web App Specific) */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="cwa-faq"
            title="PRODUCT"
            accent="FAQ."
            items={[
              {
                q: "How long does it take to build a custom web application?",
                a: "Timing depends on the workflows, integrations, data migration, and approval process. We estimate milestones after reviewing your brief and agreeing on the first release.",
              },
              {
                q: "Who owns the code after the project is complete?",
                a: "The project agreement defines ownership, repository access, and handoff for custom code. Third-party and open-source components retain their own licenses.",
              },
              {
                q: "Can you build on top of an existing codebase?",
                a: "We can review an existing app for maintenance, new features, or a rebuild. We assess the code, dependencies, and deployment setup before proposing changes.",
              },
              {
                q: "Do you handle hosting and infrastructure?",
                a: "Hosting setup and handoff can be included in the scope. We agree on the provider, environments, backups, and who will operate them before launch.",
              },
              {
                q: "What happens after launch?",
                a: "We agree on handoff and support before work starts. Ongoing maintenance, monitoring, and feature work can be scoped separately.",
              },
            ]}
          />
        </div>

        {/* 5. Bottom CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-12">
            PLAN YOUR <span className="italic text-[#5220C6] dark:text-[#A78BFA]">WEB APP.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Tell us which workflow you want to improve, who will use the app,
            and what it needs to connect to. We&apos;ll discuss what to build first.
          </p>
          <Link href="/contact" className="group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full bg-[#6324FC] px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]">
            Discuss Your Web App
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}
