"use client";

import ServiceFaq from "@/components/services/ServiceFaq";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  X,
  Sparkles,
  MapPin,
  Navigation,
  Building2,
  Star,
  Map,
} from "lucide-react";

import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import SeoAuditButton from "@/components/services/SeoAuditButton";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

export default function LocalRankingsPage() {
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "Business Profile Review",
      description:
        "We review your Google Business Profile, including business information, categories, photos, and service areas.",
      icon: MapPin,
      color: "#6324FC",
    },
    {
      title: "Geo-Targeted Content",
      description:
        "We plan location pages around services, locations, and details that are useful to customers.",
      icon: Navigation,
      color: "#00E5FF",
    },
    {
      title: "Listing Consistency",
      description:
        "We compare business details across the agreed listings and document discrepancies that need correction.",
      icon: Building2,
      color: "#FF2D55",
    },
    {
      title: "Review Practices",
      description:
        "We review how your team asks for and responds to genuine reviews.",
      icon: Star,
      color: "#00FFA3",
    },
  ];

  const bullets = [
    {
      label: "Mobile First",
      desc: "We review location information on mobile, including whether people can find contact details, opening hours, and next steps.",
    },
    {
      label: "Voice Search",
      desc: "We use customer questions to inform clear service and location information.",
    },
    {
      label: "Customer Actions",
      desc: "We agree how to measure actions such as calls or direction requests when reporting data is available.",
    },
  ];

  const blueprintSteps = [
    {
      step: "01",
      title: "Map Audit",
      desc: "We compare business name, address, and phone details across the profile, website, and relevant listings.",
    },
    {
      step: "02",
      title: "Listing Updates",
      desc: "We identify relevant maps and directories, then agree which listings to update.",
    },
    {
      step: "03",
      title: "Review Loop",
      desc: "We plan review requests and response templates that your team can use for genuine customer feedback.",
    },
  ];

  const checklistItems = [
    "You serve customers in a specific city, region, or set of locations",
    "Your Google Business Profile is incomplete, unverified, or rarely updated",
    "You're not appearing in the local map pack for your core service keywords",
    "Your business has inconsistent NAP data across online directories",
    "Competitors with fewer reviews are ranking above you locally",
    "You're getting website traffic but not enough calls, visits, or direction requests",
  ];

  const industries = [
    {
      title: "Professional Services",
      subtitle: "Law firms, accountants, financial advisors, consultancies.",
      desc: "We review service details, locations, and ways to contact your team.",
    },
    {
      title: "Health & Medical",
      subtitle: "Dental clinics, physiotherapists, optometrists, GPs.",
      desc: "We review appointment information and profile details that can help patients find the right location.",
    },
    {
      title: "Home Services",
      subtitle: "Plumbers, electricians, HVAC, cleaners, landscapers.",
      desc: "We check service coverage and whether customer contact options are easy to find.",
    },
    {
      title: "Retail & Hospitality",
      subtitle: "Restaurants, cafés, boutiques, gyms.",
      desc: "We check hours, locations, and directions for people planning an in-person visit.",
    },
    {
      title: "E-commerce with Physical Presence",
      subtitle: "Brands with both online and physical locations.",
      desc: "We check that store information and location pages support the online and in-person parts of the business.",
    },
  ];

  const faqs = [
    {
      q: "How long does local SEO take to show results?",
      a: "Timing varies with your current visibility, location, competition, and what can be changed. We agree how to measure progress and do not promise a position or date.",
    },
    {
      q: "Do I need a physical address to rank locally?",
      a: "A service-area business that visits customers can use service areas. If customers are not served at the business address, Google says to remove that address from the public profile.",
    },
    {
      q: "My business has multiple locations. Can you handle all of them?",
      a: "We can review multiple locations. We check eligibility and existing profiles before recommending profile, location page, and listing updates.",
    },
    {
      q: "How important are Google reviews for local rankings?",
      a: "Genuine reviews can help customers make decisions. We review your review process and measure visibility separately, without treating a review count or rating as a ranking promise.",
    },
    {
      q: "Can you help with negative reviews or reputation damage?",
      a: "We can help plan requests for genuine feedback and write response templates for both positive and negative experiences.",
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
        title="LOCAL"
        accentTitle="RANKINGS."
        action={<SeoAuditButton service="Local SEO Audit" />}
        visual={
          <ArchitectureDiagram
            description="A business profile and local pages are reviewed with listings and reporting."
            entry="Profile"
            service="Local Pages"
            primary="Listings"
            secondary="Reporting"
          />
        }
      >
        We review your business profile, website, and listings to find gaps in how customers discover and contact you in the areas you serve.
      </WebDevDetailHero>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* 02. Hyper-Local Authority */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl max-w-xl">
              Hyper-Local <br />
              <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Authority.</span>
            </h2>
            <p className="font-sans font-light text-xl text-white/50 max-w-md leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
              Local search is about proximity, relevance, and prominence. We
              optimize all three to put you on the map — and keep your
              competitors off it.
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

        {/* 03. Be The Only Choice */}
        <div className="py-16 md:py-24 bg-white/[0.01] border border-white/5 rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden relative border-b border-black/5 dark:border-white/10">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent motion-safe:animate-scan opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="grid min-w-0 gap-4">
              {[
                ["Business profile","Review how business details, service areas, and categories are presented."],
                ["Listings","Check key directories for inconsistent contact and location information."],
                ["Measurement","Agree how to track visibility and customer actions using the data available."],
              ].map(([label, detail]) => (
                <CardSpotlight key={label} elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
                  <h3 className="mb-2 font-heading text-xl">{label}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-white/70">{detail}</p>
                </CardSpotlight>
              ))}
            </div>

            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
                Be The Only <br />
                <span className="italic text-[#006B77] dark:text-[#67E8F9]">Choice.</span>
              </h2>

              <p className="font-sans font-light text-xl text-neutral-600 dark:text-white/70 mb-12 leading-relaxed">
                When local intent peaks, we ensure your business is the most
                prominent, relevant, and trusted option on the screen — at the
                exact moment a nearby customer is ready to act.
              </p>

              <div className="space-y-8">
                {bullets.map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-2 motion-safe:group-hover:scale-150 transition-transform" />
                    <div className="space-y-1">
                      <div className="font-heading text-2xl text-white capitalize">
                        Bullet 0{i + 1} — {item.label}
                      </div>
                      <p className="font-sans font-light text-sm text-white/35">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 04. The Local Blueprint */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-10 text-center sm:mb-14">
            The Local <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Blueprint.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {blueprintSteps.map((s) => (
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

        {/* SECTION A — Who Needs Local SEO */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              LOCAL CLARITY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-8">
                Your Competitors Are <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">
                  Taking Your Customers.
                </span>
              </h2>
              <p className="font-sans font-light text-xl text-white/50 leading-relaxed border-l-2 border-[#6324FC]/40 pl-8">
                Local search is one way people find nearby businesses. We review where your business information appears and whether customers can act on it.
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
            <SeoAuditButton service="Local SEO Audit" />
          </div>
        </div>

        {/* SECTION B — Local SEO vs General SEO */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              KNOW THE DIFFERENCE
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl">
                Two Different <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Battlefields.</span>
              </h2>
            </div>
            <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 max-w-md leading-relaxed border-l-2 border-[#6324FC]/20 pl-8">
              General SEO targets keywords with national or global intent. Local
              SEO targets searches made by people within a specific geographic
              radius who are ready to buy now. The signals, the strategy, and
              the timeline are different — and most agencies treat them the
              same.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* General SEO Card */}
            <CardSpotlight elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
              <h3 className="font-heading text-3xl text-white mb-8">
                General SEO
              </h3>
              <ul className="space-y-6">
                {[
                  "Targets national or global keyword intent",
                  "Competes across the entire web",
                  "Timing varies with scope, market, and competition",
                  "Primary asset: domain authority and content",
                  "Conversion path: long, research-driven",
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <X className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                    <span className="font-sans font-light text-white/60 text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </CardSpotlight>

            {/* Local SEO Card */}
            <CardSpotlight elevation="subtle" className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#6324FC]/10 blur-3xl rounded-full pointer-events-none" />
              <h3 className="font-heading text-3xl text-[#6324FC] mb-8">
                Local SEO (Injaazh)
              </h3>
              <ul className="space-y-6">
                {[
                  "Targets high-intent searches within your service area",
                  "Competes within your city, suburb, or region",
                  "Track visibility and customer actions over time",
                  "Primary asset: GMB profile, local citations, reviews",
                  "Conversion path: short — search, call/visit, sale",
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <Check className="w-5 h-5 text-[#00FFA3] shrink-0 mt-1" />
                    <span className="font-sans font-light text-white/90 text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </CardSpotlight>
          </div>

          <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 text-center max-w-4xl mx-auto">
            <p className="font-sans font-light text-lg text-white/70">
              <strong className="font-heading text-white">Bottom Line:</strong>{" "}
              Local SEO focuses on discovery in the areas you serve. Broader SEO can support other search needs. The right priorities depend on your customers and how they find you.</p>
          </div>
        </div>

        {/* SECTION C — Industries We Dominate Locally */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">
              PROVEN IN YOUR MARKET
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
            <div>
              <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl">
                We Know Your <br />
                <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Industry.</span>
              </h2>
            </div>
            <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/70 max-w-md leading-relaxed border-l-2 border-[#6324FC]/20 pl-8">
              The audit can be tailored to different service areas, business types, and customer needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, i) => (
              <CardSpotlight elevation="subtle"
                key={i}
                className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 text-neutral-900 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-heading text-2xl text-white mb-3 group-hover:text-[#6324FC] transition-colors">
                    {ind.title}
                  </h3>
                  <div className="font-sans font-light text-sm text-[#00E5FF] mb-4">
                    {ind.subtitle}
                  </div>
                  <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-sm leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>

        {/* SECTION D — Local SEO FAQ */}
        <div className="py-16 md:py-24 border-b border-black/5 dark:border-white/10">
          <ServiceFaq
            idPrefix="lr-faq"
            title="Local SEO"
            accent="FAQ."
            items={faqs}
          />
        </div>

        {/* 05. Bottom CTA */}
        <div className="text-center py-16 md:py-24 border-t border-black/5 dark:border-white/10">
          <h2 className="font-heading [overflow-wrap:anywhere] text-3xl leading-[0.95] tracking-tighter sm:text-5xl md:text-7xl mb-12">
            Own The <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Street.</span>
          </h2>
          <p className="font-sans text-neutral-600 dark:text-white/70 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            Tell us which locations you serve and how customers contact you. We can review your profile and local search priorities.</p>
          <SeoAuditButton service="Local SEO Audit" />
        </div>
      </div>
    </main>
  );
}
