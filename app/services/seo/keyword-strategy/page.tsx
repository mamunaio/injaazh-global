"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Sparkles,
  Brain,
  SlidersHorizontal,
  Target,
  TrendingUp,
  AlertCircle,
  Inbox,
  Briefcase,
  Layers,
} from "lucide-react";

import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import SeoAuditButton from "@/components/services/SeoAuditButton";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

export default function KeywordStrategyPage() {
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "Semantic Intelligence",
      description:
        "We group related queries by subject and intent to plan content that answers relevant questions.",
      icon: Brain,
      color: "#6324FC",
    },
    {
      title: "Competitor Gaps",
      description:
        "We compare observed competitor results to identify relevant topics and content gaps.",
      icon: SlidersHorizontal,
      color: "#00E5FF",
    },
    {
      title: "Intent Mapping",
      description:
        "We classify queries by intent and match them to appropriate page types.",
      icon: Target,
      color: "#FF2D55",
    },
    {
      title: "High-ROI Targets",
      description:
        "We prioritize topics by relevance to your audience, the needs behind the query, and the resources needed to compete.",
      icon: TrendingUp,
      color: "#00FFA3",
    },
  ];

  const bullets = [
    {
      label: "Topic Clusters",
      desc: "Building silos of content that signal deep expertise to search engines — each cluster anchored by a pillar page and supported by satellite content that internally links to reinforce topical authority across the entire subject area.",
    },
    {
      label: "Long-Tail Logic",
      desc: "We review specific queries and decide whether a focused page or a section of an existing page best answers them.",
    },
    {
      label: "Seasonal Strategy",
      desc: "When historical data is available, we review recurring demand and plan content around relevant seasonal windows.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Mining",
      desc: "Using advanced AI tools and manual research to discover high-potential keywords your competitors are missing — seed keyword expansion, question-based queries, forums, Reddit, and \"People Also Ask\" data mined for untapped intent.",
    },
    {
      step: "02",
      title: "Clustering",
      desc: "We group related queries and map each priority group to an existing or proposed page.",
    },
    {
      step: "03",
      title: "Funneling",
      desc: "We map queries to relevant pages, such as guides for research questions and product pages for product-specific needs.",
    },
  ];

  const mistakes = [
    {
      title: "Mistake 01 — Chasing Volume Over Intent",
      desc: "Ranking for \"what is project management\" when you sell project management software brings readers, not buyers. Every keyword in our strategy is evaluated for commercial intent before it makes the cut.",
    },
    {
      title: "Mistake 02 — Ignoring the Full Funnel",
      desc: "We identify topics for discovery, comparison, and action based on your audience and sales process.",
    },
    {
      title: "Mistake 03 — No Competitor Gap Analysis",
      desc: "Your competitors have already done years of SEO work. We identify exactly which keywords they rank for, which pages drive their traffic, and — more importantly — which high-value keywords they're missing. That's where we start.",
    },
    {
      title: "Mistake 04 — Static Strategy",
      desc: "We agree on review intervals based on seasonality, data availability, and the scope of the engagement.",
    },
  ];

  const deliverables = [
    {
      title: "Master Keyword Universe",
      desc: "Every keyword researched, scored, and categorized — by intent type, funnel stage, monthly search volume, keyword difficulty, and estimated traffic value. Filtered down to only the keywords worth targeting.",
      icon: Inbox,
      color: "#6324FC",
    },
    {
      title: "Topic Cluster Map",
      desc: "A visual and documented content architecture — showing which pillar pages and supporting articles to create, how they interlink, and what topical authority each cluster will build over time.",
      icon: Layers,
      color: "#00E5FF",
    },
    {
      title: "Competitor Keyword Gap Report",
      desc: "A comparison of relevant sites and observed search results to identify content gaps.",
      icon: SlidersHorizontal,
      color: "#FF2D55",
    },
    {
      title: "Priority Target List",
      desc: "A prioritized list of queries and pages, with the rationale and next steps for each recommendation.",
      icon: Target,
      color: "#00FFA3",
    },
    {
      title: "Content Brief Templates",
      desc: "For each priority keyword, a structured content brief — including target word count, required headings, semantic keywords to include, internal link suggestions, and the search intent the content must satisfy.",
      icon: Briefcase,
      color: "#FACC15",
    },
  ];

  const faqs = [
    {
      q: "How many keywords will the strategy cover?",
      a: "The scope depends on your market, site, and goals. We agree on the topics and deliver a prioritized list with page recommendations.",
    },
    {
      q: "How do you decide which keywords to prioritize?",
      a: "We look at relevance, intent, the existing page, and competition. Search volume and difficulty estimates help inform decisions alongside those factors.",
    },
    {
      q: "Do you do keyword research for e-commerce, SaaS, and service businesses?",
      a: "Yes. We adapt the research and page mapping to the products, services, and content your audience needs.",
    },
    {
      q: "How often should keyword strategy be updated?",
      a: "The review schedule depends on your market, seasonality, and reporting scope. We agree when to revisit priorities.",
    },
    {
      q: "Can I use this keyword strategy with my existing content team?",
      a: "We can prepare briefs for your writers with a recommended page purpose, relevant questions, and internal linking notes.",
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
        title="KEYWORD"
        accentTitle="STRATEGY."
        action={<SeoAuditButton service="Keyword Strategy Audit" />}
        visual={
          <ArchitectureDiagram
            description="Search intent informs topic groups, which are mapped to pages and content briefs."
            entry="Search Intent"
            service="Topic Groups"
            primary="Page Map"
            secondary="Briefs"
          />
        }
      >
        We research how your audience searches, group related topics, and map them to pages or content briefs. Priorities depend on relevance, competition, and the pages you can realistically build or improve.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 02. Targeting With Surgical Intent */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              Targeting With <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Surgical Intent.</span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              Finding the right keywords is about understanding the human
              psychology behind the search query — not just pulling a list from
              a tool and calling it a strategy.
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

        {/* 03. Mapping The Journey */}
        <div className="py-16 md:py-24 bg-white/[0.01] border border-white/5 rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden relative border-b border-black/5 dark:border-white/10">
          <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-transparent via-[#6324FC] to-transparent motion-safe:animate-scan opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="grid min-w-0 gap-4">
              {[
                ["Informational","What is inventory forecasting? Map to a practical guide."],
                ["Comparison","Inventory forecasting tools. Map to a comparison resource."],
                ["Action","Inventory forecasting software demo. Map to a relevant product or demo page."],
              ].map(([label, detail]) => (
                <CardSpotlight key={label} elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
                  <h3 className="mb-2 font-heading text-xl">{label}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-white/70">{detail}</p>
                </CardSpotlight>
              ))}
            </div>

            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
                Mapping The <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Journey.</span>
              </h2>

              <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 mb-12 leading-relaxed">
                Keywords are the breadcrumbs of user intent. We analyze how your
                customers talk, search, and behave to build a comprehensive
                search universe for your brand — from first awareness to final
                purchase.
              </p>

              <div className="space-y-8">
                {bullets.map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6324FC] mt-2 motion-safe:group-hover:scale-150 transition-transform" />
                    <div className="space-y-1">
                      <div className="font-heading text-2xl text-white capitalize">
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

        {/* 04. The Keyword Evolution */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-10 text-center sm:mb-14">
            The Keyword <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Evolution.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((s) => (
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

        {/* SECTION A — THE PROBLEM WITH MOST KEYWORD RESEARCH */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              WHY MOST STRATEGIES FAIL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
                High Volume. <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Zero Revenue.</span>
              </h2>
              <p className="font-sans font-light text-xl text-white/50 leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
                Most keyword strategies are built around search volume — the
                wrong metric. A keyword with 50,000 monthly searches and no
                commercial intent will drive traffic that bounces. We build
                strategies around intent, competition, and conversion
                probability — not vanity numbers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mistakes.map((item, i) => (
                <CardSpotlight elevation="subtle"
                  key={i}
                  className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white flex gap-4"
                >
                  <AlertCircle className="w-5 h-5 text-[#6324FC] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h4 className="font-heading text-lg text-white group-hover:text-[#6324FC] transition-colors">
                      {item.title}
                    </h4>
                    <p className="font-sans font-light text-sm text-white/50 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION B — WHAT YOU RECEIVE */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              KEYWORD STRATEGY DELIVERABLES
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              A Strategy. <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">
                Not Just A Spreadsheet.
              </span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              Our keyword strategy deliverable is a structured, prioritized, and
              immediately actionable document — not a raw export from Ahrefs
              with 10,000 unfiltered keywords and no direction.
            </p>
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
                    <item.icon
                      className="w-8 h-8"
                      style={{ color: item.color }}
                    />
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

        {/* SECTION C — KEYWORD STRATEGY FAQ */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="ks-faq"
            title="Keyword Strategy"
            accent="FAQ."
            items={faqs}
          />
        </div>

        {/* 05. Bottom CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
            Own The <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Search.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Share your website, audience, and priority services. We can identify where keyword research and page planning would help.</p>
          <SeoAuditButton service="Keyword Strategy Audit" />
        </div>
      </div>
    </main>
  );
}
