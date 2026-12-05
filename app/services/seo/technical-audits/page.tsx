"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  X,
  Sparkles,
  Activity,
  Binary,
  FileSearch,
  Globe,
  BarChart3,
  FileText,
  Code,
  TrendingUp,
  Shield,
  Eye,
  BookOpen,
} from "lucide-react";

import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import SeoAuditButton from "@/components/services/SeoAuditButton";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

export default function TechnicalAuditsPage() {
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "Core Web Vitals",
      description:
        "We review Core Web Vitals (LCP, INP, and CLS) on representative pages and use field data where available to identify loading, responsiveness, and layout stability issues.",
      icon: Activity,
      color: "#6324FC",
    },
    {
      title: "Semantic Architecture",
      description:
        "We inspect page structure, metadata, and relevant structured data to identify issues that may make content harder to interpret.",
      icon: Binary,
      color: "#00E5FF",
    },
    {
      title: "Crawl Budget Ops",
      description:
        "We review internal links, crawl directives, and indexability signals on priority pages.",
      icon: FileSearch,
      color: "#FF2D55",
    },
    {
      title: "Global Visibility",
      description:
        "We review language and regional URL patterns, hreflang, and canonical signals where they are part of the site.",
      icon: Globe,
      color: "#00FFA3",
    },
  ];

  const bullets = [
    {
      label: "Site Depth",
      desc: "We check internal links and click depth so important pages can be discovered through useful navigation.",
    },
    {
      label: "Schema Validation",
      desc: "We validate structured data against the supported feature and flag markup issues that can affect eligibility.",
    },
    {
      label: "Speed Protocol",
      desc: "We investigate rendering, image delivery, and server response issues and recommend fixes based on the evidence.",
    },
  ];

  const auditProtocol = [
    {
      step: "01",
      title: "Full Crawl",
      desc: "We crawl the URLs in scope and review response codes, redirects, duplicates, internal links, and indexing signals.",
    },
    {
      step: "02",
      title: "Data Analysis",
      desc: "Where access is available, we compare crawl evidence with Search Console and analytics to prioritize findings.",
    },
    {
      step: "03",
      title: "Execution Plan",
      desc: "We sequence recommended fixes by affected pages, likely impact, implementation effort, and dependencies.",
    },
  ];

  const auditCoverage = [
    {
      category: "Crawlability & Indexation",
      items: [
        "robots.txt and XML sitemap validation",
        "Crawl errors, blocked URLs, and noindex misconfigurations",
        "Redirect chain mapping and canonicalization audit",
        "Orphaned page identification",
      ],
    },
    {
      category: "Performance & Core Web Vitals",
      items: [
        "LCP, CLS, and INP scoring across mobile and desktop",
        "Time To First Byte (TTFB) and server response analysis",
        "Render-blocking resource identification",
        "Image format, compression, and lazy-load audit",
      ],
    },
    {
      category: "On-Page Technical Signals",
      items: [
        "H-tag hierarchy and keyword placement audit",
        "Meta title and description quality scoring",
        "Internal link architecture and anchor text distribution",
        "Duplicate content and thin page identification",
      ],
    },
    {
      category: "Schema & Structured Data",
      items: [
        "Schema markup validation (JSON-LD)",
        "Rich snippet eligibility assessment",
        "Knowledge Graph signal alignment",
      ],
    },
    {
      category: "Security & Trust Signals",
      items: [
        "HTTPS implementation and mixed content check",
        "SSL certificate status and expiry",
        "Core security header audit (HSTS, CSP, X-Frame)",
      ],
    },
    {
      category: "International SEO (if applicable)",
      items: [
        "Hreflang implementation and conflict detection",
        "Geo-targeting configuration in Google Search Console",
        "CDN and regional server performance review",
      ],
    },
  ];

  const checklistItems = [
    "Your rankings dropped after a Google core update",
    "You publish content consistently but organic traffic isn't growing",
    "Your site was recently migrated, redesigned, or moved to a new domain",
    "You have a large site with hundreds or thousands of pages",
    "Your Core Web Vitals are failing or borderline in Google Search Console",
    "You're launching an international SEO campaign and need a clean foundation",
  ];

  const deliverables = [
    {
      title: "Executive Summary",
      desc: "A summary of the highest-priority findings, affected areas, and the next steps for the team.",
      icon: FileText,
      color: "#6324FC",
    },
    {
      title: "Issue Log (Priority Tiered)",
      desc: "Documented findings with examples, severity, and a suggested way to verify each fix.",
      icon: Activity,
      color: "#00E5FF",
    },
    {
      title: "Developer Action Sheet",
      desc: "A structured task list written for your engineering team — with specific file references, recommended fixes, and acceptance criteria for each technical issue. No ambiguity, no back-and-forth.",
      icon: Code,
      color: "#FF2D55",
    },
    {
      title: "Benchmark Scores",
      desc: "A baseline for page experience, indexing signals, and structured data on the routes in scope.",
      icon: BarChart3,
      color: "#00FFA3",
    },
    {
      title: "30-Day Fix Roadmap",
      desc: "An implementation plan sequenced by priority and dependencies.",
      icon: TrendingUp,
      color: "#FACC15",
    },
  ];

  const faqs = [
    {
      q: "What's the difference between an SEO audit and a technical SEO audit?",
      a: "A technical SEO audit focuses on crawling, rendering, indexing signals, site structure, and page experience. A broader SEO review may also cover content, keywords, and links.",
    },
    {
      q: "How long does a technical audit take?",
      a: "The timeline depends on URL volume, templates, access, and the depth of review. We confirm the scope and estimated schedule before starting.",
    },
    {
      q: "Do you fix the issues, or just report them?",
      a: "You can use the report with your own team or request help implementing and verifying the agreed fixes.",
    },
    {
      q: "My site was just redesigned. Do I still need an audit?",
      a: "Yes. A migration review can check redirects, canonical tags, metadata, and representative URLs before and after launch.",
    },
    {
      q: "Can you audit a site built on WordPress, Shopify, or custom code?",
      a: "We can review public pages on different platforms. Rendering, authentication, crawl limits, and the access available determine what can be tested.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      {/* Cinematic Background */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-[#6324FC]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[#00E5FF]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <WebDevDetailHero
        division="SEARCH OPTIMIZATION"
        title="TECHNICAL"
        accentTitle="AUDITS."
        action={<SeoAuditButton service="Technical SEO Audit" />}
        visual={
          <ArchitectureDiagram
            description="Crawl evidence informs audit findings, which are used to prioritize a fix plan."
            entry="Crawl"
            service="Findings"
            primary="Priorities"
            secondary="Fix Plan"
          />
        }
      >
        We review crawlability, indexing, page experience, and technical issues across the routes in scope. You get a prioritized report with evidence and a plan for the fixes.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">

        {/* 02. Precision Revealed */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              PRECISION <span className="italic text-[#5220C6] dark:text-[#A78BFA]">REVEALED.</span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              Our audit process covers over 200+ technical data points that
              impact your organic visibility and user retention — from crawl
              architecture to Core Web Vitals to international SEO configuration.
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

        {/* 03. Data Over Guesswork */}
        <div className="py-16 md:py-24 bg-white/[0.01] border border-white/5 rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden relative border-b border-black/5 dark:border-white/10">
          <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-transparent via-[#6324FC] to-transparent motion-safe:animate-scan opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="grid min-w-0 gap-4">
              {[
                ["Crawl signals","Review status codes, redirects, internal links, and crawl directives."],
                ["Indexing checks","Compare canonical and indexability signals on representative pages."],
                ["Page experience","Establish a performance baseline for key templates before proposing fixes."],
              ].map(([label, detail]) => (
                <CardSpotlight key={label} elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
                  <h3 className="mb-2 font-heading text-xl">{label}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-white/70">{detail}</p>
                </CardSpotlight>
              ))}
            </div>

            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
                DATA OVER <br />
                <span className="italic text-[#006B77] dark:text-[#67E8F9]">GUESSWORK.</span>
              </h2>

              <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 mb-12 leading-relaxed">
                We use enterprise-grade crawling technology to simulate how Google
                sees your site, identifying every friction point in the user journey
                — not just the obvious ones.
              </p>

              <div className="space-y-8">
                {bullets.map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-2 motion-safe:group-hover:scale-150 transition-transform" />
                    <div className="space-y-1">
                      <div className="font-heading text-2xl text-white capitalize ">
                        Bullet 0{i + 1} — {item.label}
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

        {/* 04. The Audit Protocol */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-10 text-center sm:mb-14">
            THE AUDIT <span className="italic text-[#5220C6] dark:text-[#A78BFA]">PROTOCOL.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {auditProtocol.map((s) => (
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

        {/* SECTION A — What the Audit Covers */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              200+ DATA POINTS
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl">
                Nothing <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Gets Missed.</span>
              </h2>
            </div>
            <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 max-w-md leading-relaxed border-l border-[#6324FC]/20 pl-8">
              Most SEO audits check the same 20 surface-level issues. Ours goes six
              layers deep — into your code, your server, your architecture, and your
              content signals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {auditCoverage.map((cov, i) => (
              <CardSpotlight elevation="subtle"
                key={i}
                className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white"
              >
                <h3 className="font-heading text-2xl text-white mb-6 uppercase tracking-tight group-hover:text-[#6324FC] transition-colors">
                  {cov.category}
                </h3>
                <ul className="space-y-4">
                  {cov.items.map((item, j) => (
                    <li key={j} className="flex gap-3 items-start">
                      <Check className="w-4 h-4 text-[#6324FC] shrink-0 mt-1" />
                      <span className="font-sans font-light text-white/50 text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardSpotlight>
            ))}
          </div>
        </div>

        {/* SECTION B — Who Needs a Technical Audit */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              AUDIT CLARITY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
                Your Content Is Good. <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">So Why Aren&apos;t You Ranking?</span>
              </h2>
              <p className="font-sans font-light text-xl text-white/50 leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
                Technical issues are the most common reason sites with strong content
                fail to rank. They&apos;re also invisible without the right tools. If any
                of these apply, your site needs a technical audit before anything else.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {checklistItems.map((item, i) => (
                <CardSpotlight elevation="subtle"
                  key={i}
                  className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white flex gap-4"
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
            <SeoAuditButton service="Technical SEO Audit" />
          </div>
        </div>

        {/* SECTION C — Audit Deliverables */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              WHAT YOU RECEIVE
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              A Report That <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Actually Does Something.</span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              You receive a prioritized report with examples and verification steps your developers can use.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((item, i) => (
              <CardSpotlight elevation="subtle"
                key={i}
                className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white flex flex-col justify-between"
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
                    <item.icon className="w-8 h-8" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-heading text-2xl text-white mb-4 capitalize">
                    Deliverable 0{i + 1} — {item.title}
                  </h3>
                  <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>

        {/* SECTION D — Technical Audit FAQ */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="ta-faq"
            title="Technical Audit"
            accent="FAQ."
            items={faqs}
          />
        </div>

        {/* 05. Final CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
            PLAN YOUR <span className="italic text-[#5220C6] dark:text-[#A78BFA]">TECHNICAL AUDIT.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Share your site URL and the issues you want to investigate. We can discuss the audit scope and access needed.
          </p>
          <SeoAuditButton service="Technical SEO Audit" />
        </div>
      </div>
    </main>
  );
}
