"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ShoppingCart,
  Zap,
  Shield,
  Globe,
  Layers,
  BarChart,
  CheckCircle2,
  Layout,
  Smartphone,
  Repeat,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";

export default function HeadlessCommercePage() {
  const reduceMotion = useReducedMotion();
  const features = [
    {
      title: "API-first storefronts",
      description:
        "We build the storefront separately from the commerce engine and define how it receives catalog, pricing, and inventory data.",
      icon: Layers,
      color: "#6324FC",
    },
    {
      title: "Shared commerce data",
      description:
        "Where the platform supports it, we connect multiple storefronts to the same catalog and define how product and inventory updates reach each channel.",
      icon: Smartphone,
      color: "#00E5FF",
    },
    {
      title: "Checkout and analytics",
      description:
        "We test the path from product discovery to checkout and confirm which events can be measured before and after launch.",
      icon: Repeat,
      color: "#FF2D55",
    },
    {
      title: "Traffic and reliability",
      description:
        "We plan for campaigns and launches using realistic traffic targets, then test caching, dependencies, and recovery before rollout.",
      icon: BarChart,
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
        division="COMMERCE DIVISION"
        title="HEADLESS"
        accentTitle="COMMERCE."
        action="REBUILD YOUR STORE"
        visual={
          <ArchitectureDiagram
            description="A shopper opens the storefront, which fetches catalog data from the Commerce API and sends the shopper to checkout."
            entry="Shopper"
            service="Storefront"
            primary="Commerce API"
            secondary="Checkout"
          />
        }
      >
        We build Next.js storefronts that connect to your commerce platform
        through APIs. Plan a new store or a migration around the catalog,
        checkout, and tools your team relies on.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 2. Key Pillars */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter max-w-xl">
              WHAT WE{" "}
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">BUILD IN.</span>
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-neutral-600 dark:text-white/70">
              We plan the storefront, commerce integrations, and launch checks
              around the needs of your customers and operations team.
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

        {/* 3. The Tech Stack Visualization */}
        <div className="py-16 md:py-24 bg-white/[0.01] border border-white/5 rounded-[3.5rem] p-12 lg:p-24 overflow-hidden relative border-b border-black/5 dark:border-white/10">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6324FC] to-transparent motion-safe:animate-scan opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-12">
                ELITE RETAIL <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">STACKS.</span>
              </h2>

              <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 mb-12 leading-relaxed">
                We assess how your commerce platform and content tools fit together.
                We check API access, checkout constraints, and what your team needs to manage day to day.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  "SHOPIFY PLUS",
                  "BIGCOMMERCE",
                  "WOOCOMMERCE",
                  "SANITY CMS",
                  "CONTENTFUL",
                  "SWELL",
                ].map((item) => (
                  <CardSpotlight
                    key={item}
                    elevation="subtle"
                    className="flex min-h-14 min-w-0 items-center justify-center rounded-xl border border-black/10 bg-white px-2 py-3 text-center font-heading text-xs font-semibold uppercase tracking-wide text-neutral-800 shadow-sm [overflow-wrap:anywhere] sm:px-4 dark:border-white/10 dark:bg-[#12121C] dark:text-white/85"
                  >
                    {item}
                  </CardSpotlight>
                ))}
              </div>
            </div>

            <div className="relative aspect-square bg-white border border-black/10 dark:bg-[#0A0A0C] dark:border-white/10 rounded-full flex items-center justify-center p-6 shadow-lg sm:p-12 dark:shadow-black/40">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6324FC]/20 to-transparent blur-3xl rounded-full" />
              <div className="text-center relative z-10">
                <ShoppingCart className="w-20 h-20 text-[#6324FC] mx-auto mb-8 motion-safe:animate-pulse" />
                <div className="font-heading text-3xl tracking-tighter uppercase sm:text-5xl">
                  API FIRST
                </div>
                <div className="font-heading text-[12px] tracking-[0.5em] text-[#6324FC] uppercase mt-4">
                  UNIFIED COMMERCE
                </div>
              </div>

              {/* Orbits */}
              <div className="absolute inset-0 border border-white/[0.05] rounded-full scale-75 motion-safe:animate-spin-slow" />
              <div className="absolute inset-0 border border-white/[0.03] rounded-full scale-110" />
            </div>
          </div>
        </div>

        {/* 4. Strategic Flow */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-10 text-center sm:mb-14">
            COMMERCE{" "}
            <span className="italic text-[#5220C6] dark:text-[#A78BFA]">ARCHITECTURE.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "DISCOVERY",
                desc: "We analyze your current store's bottlenecks — page speed, checkout drop-off points, and CMS limitations — then define the ideal technical path for maximum conversion and scalability.",
              },
              {
                step: "02",
                title: "ENGINEERING",
                desc: "We build the Next.js storefront and connect it to the agreed commerce engine. We validate catalog, cart, and checkout flows in a preview environment.",
              },
              {
                step: "03",
                title: "OPTIMIZATION",
                desc: "We review image delivery, caching, and checkout behavior against the baseline. Before launch, we review analytics, monitoring, and rollback with your team.",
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

        {/* [NEW] SECTION A — THE COST OF SLOW */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 items-center">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-8">
                WHAT WE <span className="italic text-[#5220C6] dark:text-[#A78BFA]">MEASURE.</span>
              </h2>
              <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 leading-relaxed mb-12">
                We record how your current store performs on key shopping journeys.
                Then we agree on targets and compare the new storefront against
                that baseline before and after launch.
              </p>
              <Link href="/contact"
                className="group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                Discuss Your Store
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { val: "Speed", label: "Page experience", sub: "Measure product and category pages on representative devices and networks." },
                { val: "Checkout", label: "Order flow", sub: "Check cart, payment, and confirmation on supported devices." },
                {
                  val: "Analytics",
                  label: "Event tracking",
                  sub: "Validate key events so the team can compare results after launch.",
                },
              ].map((stat) => (
                <CardSpotlight
                  key={stat.label}
                  elevation="subtle"
                  className="h-full min-w-0 rounded-3xl border border-black/10 bg-white text-neutral-900 shadow-lg dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white dark:shadow-xl p-5 text-center xl:p-7"
                >
                  <div className="font-heading text-2xl mb-2 [overflow-wrap:anywhere] group-hover:text-[#5220C6] dark:group-hover:text-[#C4B5FD] transition-colors">
                    {stat.val}
                  </div>
                  <div className="font-heading text-[12px] tracking-widest text-[#5220C6] dark:text-[#C4B5FD] uppercase mb-1">
                    {stat.label}
                  </div>
                  <div className="font-sans text-sm leading-relaxed text-neutral-600 dark:text-white/65">
                    {stat.sub}
                  </div>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </div>

        {/* [NEW] SECTION B — HEADLESS VS. TRADITIONAL */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="text-center mb-16">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter">
              HEADLESS{" "}
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">VS. TRADITIONAL.</span>
            </h2>
          </div>
          <p id="commerce-comparison-scroll" className="mb-3 text-sm text-neutral-600 dark:text-white/70 md:hidden">
            Swipe or use the arrow keys to see all columns.
          </p>
          <div
            role="region"
            aria-label="Headless and traditional commerce comparison"
            aria-describedby="commerce-comparison-scroll"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
              const region = event.currentTarget;
              if (region.scrollWidth <= region.clientWidth) return;
              event.preventDefault();
              region.scrollBy({ left: event.key === "ArrowRight" ? 80 : -80, behavior: "instant" });
            }}
            className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.01] backdrop-blur-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] sm:rounded-[2.5rem]"
          >
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th scope="col" className="p-4 md:p-8 font-heading text-lg text-neutral-900 dark:text-white uppercase tracking-wider">
                    Feature
                  </th>
                  <th scope="col" className="p-4 md:p-8 font-heading text-lg text-neutral-600 dark:text-white/70 uppercase tracking-wider">
                    Theme-based storefront
                  </th>
                  <th scope="col" className="p-4 md:p-8 font-heading text-lg text-[#5220C6] dark:text-[#A78BFA] uppercase tracking-wider">
                    Injaazh Headless
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    feature: "Page delivery",
                    traditional: "Theme and platform handle page delivery",
                    headless: "Separate frontend with its own rendering and cache settings",
                    highlight: true,
                  },
                  {
                    feature: "Flexibility",
                    traditional: "Customize within the platform theme and extensions",
                    headless: "Custom frontend with more integration work",
                    highlight: false,
                  },
                  {
                    feature: "SEO setup",
                    traditional: "Platform and theme supply the starting setup",
                    headless: "Frontend team configures and checks search signals",
                    highlight: true,
                  },
                  {
                    feature: "Operations",
                    traditional: "Fewer separate systems to maintain",
                    headless: "Frontend and commerce services may be deployed separately",
                    highlight: false,
                  },
                  {
                    feature: "Checkout Control",
                    traditional: "Uses the platform checkout and supported extensions",
                    headless: "Checkout options depend on the commerce platform and plan",
                    highlight: false,
                  },
                  {
                    feature: "Mobile experience",
                    traditional: "Depends on the theme, apps, and content",
                    headless: "Depends on frontend choices, integrations, and content",
                    highlight: true,
                  },
                ].map((row) => (
                  <tr
                    key={row.feature}
                    className="group border-b border-black/5 transition-colors hover:bg-[#6324FC]/[0.08] motion-reduce:transition-none dark:border-white/5 dark:hover:bg-[#6324FC]/[0.16]"
                  >
                    <th scope="row" className="relative p-4 text-left font-heading text-base font-medium text-neutral-800 transition-colors before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-[#6324FC] before:opacity-0 group-hover:text-[#5220C6] group-hover:before:opacity-100 md:p-8 motion-reduce:transition-none dark:text-white dark:before:bg-[#A78BFA] dark:group-hover:text-[#C4B5FD]">
                      {row.feature}
                    </th>
                    <td className="p-4 font-sans text-base text-neutral-600 md:p-8 dark:text-white/65">
                      {row.traditional}
                    </td>
                    <td
                      className={`p-4 font-sans text-base md:p-8 ${row.highlight ? "font-medium text-[#006B77] dark:text-[#67E8F9]" : "text-neutral-800 dark:text-white"}`}
                    >
                      {row.headless}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* [NEW] SECTION C — COMMERCE CASE STUDY */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-8">
                RELATED WORK <span className="italic text-[#5220C6] dark:text-[#A78BFA]">AKA MOVING.</span>
              </h2>
              <p className="mb-6 text-base leading-relaxed text-neutral-600 dark:text-white/70">
                AKA Moving is a custom WordPress service website for a Canadian moving company.
                It shows our work on bilingual content, service pages, and a mobile-friendly quote flow.
              </p>
              <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {["Custom WordPress theme", "English and French navigation", "Mobile quote flow"].map((label) => (
                  <CardSpotlight
                    key={label}
                    elevation="subtle"
                    className="flex min-w-0 items-center justify-center rounded-2xl border border-black/10 bg-white p-4 text-center text-sm font-semibold text-neutral-800 shadow-sm dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white"
                  >
                    {label}
                  </CardSpotlight>
                ))}
              </div>
              <Link
                href="/work/aka-moving"
                className="group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-[0_8px_24px_#6324FC55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                Read the Full Case Study
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
              </Link>
            </div>
            <CardSpotlight elevation="subtle" className="aspect-[16/10] min-w-0 rounded-3xl border border-black/10 bg-neutral-100 shadow-lg dark:border-white/10 dark:bg-[#0D0D14]">
              <Image
                src="/assets/aka_moving_final.webp"
                alt="Screenshot of the AKA Moving service website"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-contain transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            </CardSpotlight>
          </div>
        </div>

        {/* [NEW] SECTION D — COMMERCE FAQ */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="hc-faq"
            title="COMMERCE"
            accent="FAQ."
            items={[
              {
                q: "Will my existing product data and SEO rankings be preserved during migration?",
                a: "We plan the data migration and review redirects, metadata, and structured data. We verify priority URLs before launch and monitor search visibility after the switch. Rankings can change during a migration.",
              },
              {
                q: "Can headless commerce work with Shopify or WooCommerce?",
                a: "A separate storefront can connect to a supported commerce platform through APIs. We check your plan, API access, checkout requirements, and app dependencies before recommending an approach.",
              },
              {
                q: "How much faster will my store be after going headless?",
                a: "It depends on your current store and the new implementation. We measure representative product and category pages before the project and repeat those checks on the new build.",
              },
              {
                q: "Is headless commerce right for small stores?",
                a: "A headless build can suit stores with complex storefront or integration needs and a team that can maintain it. A theme-based store can be simpler to launch and operate.",
              },
              {
                q: "How long does a headless commerce build take?",
                a: "Timing depends on the catalog, integrations, checkout scope, and migration requirements. We estimate milestones after reviewing the current setup and launch constraints.",
              },
            ]}
          />
        </div>

        {/* 5. Bottom CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter mb-12">
            PLAN YOUR <span className="italic text-[#5220C6] dark:text-[#A78BFA]">STOREFRONT.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Tell us about your current store, the journeys you want to improve,
            and what needs to stay connected. We&apos;ll discuss a practical next step.
          </p>
          <Link href="/contact"
            className="group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
          >
            Plan Your Storefront
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}
