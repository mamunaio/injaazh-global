"use client";

import { motion } from "framer-motion";
import { useCardSpotlight } from "./ui/CardSpotlight";
import {

  Sparkles,
  MapPin,

  Compass,

} from "lucide-react";

const markets = [
  {
    country: "United States",
    code: "US",
    flag: "🇺🇸",
    cities: "New York · San Francisco",
    focus: "Enterprise & High-Growth SaaS",
    color: "#6324FC",
  },
  {
    country: "United Kingdom",
    code: "UK",
    flag: "🇬🇧",
    cities: "London · Manchester",
    focus: "Fintech & B2B Platforms",
    color: "#00E5FF",
  },
  {
    country: "Canada",
    code: "CA",
    flag: "🇨🇦",
    cities: "Toronto · Vancouver",
    focus: "Next.js Tech & Cloud",
    color: "#FF2D55",
  },
  {
    country: "Australia",
    code: "AU",
    flag: "🇦🇺",
    cities: "Sydney · Melbourne",
    focus: "Global Headless Commerce",
    color: "#00FFA3",
  },
  {
    country: "UAE & Gulf",
    code: "AE",
    flag: "🇦🇪",
    cities: "Dubai · Abu Dhabi",
    focus: "Luxury Portals & Enterprise",
    color: "#F59E0B",
  },
];

const industries = [
  "E-COMMERCE",
  "SAAS",
  "REAL ESTATE",
  "HEALTHCARE",
  "FINTECH",
  "FASHION",
  "HOSPITALITY",
  "EDUCATION",
  "LAW FIRMS",
  "STARTUPS",
  "RETAIL",
  "TECH",
  "MARKETING",
  "AUTOMOTIVE",
  "TRAVEL",
  "WELLNESS",
  "LOGISTICS",
  "DTC BRANDS",
  "LUXURY",
];

function RegionalMarketCard({
  m,
  idx,
}: {
  m: (typeof markets)[0];
  idx: number;
}) {
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets, AmbientGlow } =
    useCardSpotlight(m.color, { elevation: "subtle" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className="group relative rounded-2xl bg-white dark:bg-white/[0.02] border border-black/10 dark:border-white/[0.06] p-4.5 transition-all duration-500 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 overflow-hidden shadow-xs dark:shadow-none"
      style={hoverStyle}
    >
      <SpotlightOverlay />
      <AmbientGlow />
      <CornerBrackets />

      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="flex items-center gap-2">
          <span className="text-xl leading-none">{m.flag}</span>
          <span className="font-heading font-bold text-sm text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#00E5FF] transition-colors">
            {m.country}
          </span>
        </div>
        <span className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.05] border border-black/5 dark:border-white/[0.08] font-mono text-[12px] text-neutral-600 dark:text-white/60 font-semibold">
          {m.code}
        </span>
      </div>

      <div className="relative z-10">
        <div className="font-mono text-[12px] text-neutral-700 dark:text-white/70 font-medium mb-1">
          {m.cities}
        </div>
        <div className="font-sans text-[12px] text-neutral-500 dark:text-white/45 line-clamp-1">
          {m.focus}
        </div>
      </div>

    </motion.div>
  );
}

export default function GlobalImpact() {
  return (
    <section className="relative w-full bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white pt-20 md:pt-28 pb-0 overflow-hidden transition-colors duration-500">
      {/* Background Ambient Glows - GPU Accelerated */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(99,36,252,0.12)_0%,transparent_70%)] -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)] translate-x-1/2 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 mb-20 md:mb-28">
        {/* Header Section */}
        <div className="mb-14 md:mb-20">
          {/* Eyebrow Kicker */}
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]"
            />
            <span className="font-mono text-[14px] md:text-sm tracking-[0.45em] text-[#6324FC] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
            INTERNATIONAL PROJECTS
            </span>
          </div>

          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-10 lg:gap-16">
            {/* Signature Triad Heading */}
            <div className="max-w-2xl">
              <h2 className="sr-only">
            Working with clients across time zones
              </h2>
              <div
                aria-hidden="true"
                className="font-heading text-5xl md:text-7xl  leading-[0.88] tracking-tighter text-neutral-900 dark:text-white"
              >
              <span>WORKING</span>
                <br className="hidden sm:inline" />
                <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)] mr-3 md:mr-4">
                ACROSS
                </span>
              <span> BORDERS.</span>
              </div>

            </div>

            {/* Editorial Description */}
            <div className="max-w-lg">
              <p className="font-sans font-light text-neutral-600 dark:text-white/75 text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5 sm:pl-6 py-0.5 mb-4">
              We work remotely with businesses across time zones. Tell us about your market, your customers, and the hours that work for your team.
              </p>
              <div className="flex items-center gap-2 text-[14px] font-mono text-neutral-500 dark:text-white/40 pl-5 sm:pl-6">
                <Compass className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span>REMOTE COLLABORATION</span>
              </div>
            </div>
          </div>
        </div>

        {/* Market focus */}
        <div className="mb-14 md:mb-18">
          <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-black/5 dark:border-white/[0.06]">
            <span className="font-mono text-[14px] uppercase tracking-widest text-neutral-500 dark:text-white/50 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#6324FC]" />
              MARKETS WE FOCUS ON
            </span>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {markets.map((m, idx) => (
              <RegionalMarketCard key={m.code} m={m} idx={idx} />
            ))}
          </div>
        </div>

      </div>

      {/* Massive Typography Marquee for Industries */}
      <div className="w-full bg-[#EEECEA] dark:bg-[#050507] py-16 md:py-20 border-t border-black/5 dark:border-white/5 relative overflow-hidden group">
        {/* Edge Gradients for smooth fade out */}
        <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-gradient-to-r from-[#EEECEA] dark:from-[#050507] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-gradient-to-l from-[#EEECEA] dark:from-[#050507] to-transparent z-10 pointer-events-none" />

        {/* Section Label */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-8 flex items-center justify-between text-neutral-500 dark:text-white/40 font-mono text-[14px] uppercase tracking-widest">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#6324FC]" />
              INDUSTRY FOCUS
          </span>
          <span className="hidden sm:inline text-neutral-400 dark:text-white/25">
              EXPLORE INDUSTRIES
          </span>
        </div>

        <div className="flex flex-col gap-6 md:gap-8 -rotate-1 scale-102">
          {/* Row 1: Left moving */}
          <div
            className="animate-marquee flex whitespace-nowrap opacity-60 group-hover:opacity-100 transition-opacity duration-700"
            style={{ animationDuration: "50s" }}
          >
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex gap-10 items-center font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight mr-10"
              >
                {industries.slice(0, 10).map((industry, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-10">
                    <span
                      className={`hover:text-[#6324FC] transition-colors cursor-crosshair ${pIdx % 2 !== 0
                        ? "stroke-text italic opacity-85"
                        : "text-neutral-900 dark:text-white"
                        }`}
                    >
                      {industry}
                    </span>
                    <span className="text-[#6324FC] text-2xl md:text-3xl">
                      ✦
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Row 2: Right moving */}
          <div
            className="animate-marquee-reverse flex whitespace-nowrap opacity-60 group-hover:opacity-100 transition-opacity duration-700"
            style={{ animationDuration: "55s" }}
          >
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex gap-10 items-center font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight mr-10"
              >
                {industries.slice(10).map((industry, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-10">
                    <span
                      className={`hover:text-[#00E5FF] transition-colors cursor-crosshair ${pIdx % 2 === 0
                        ? "stroke-text italic opacity-85"
                        : "text-neutral-900 dark:text-white"
                        }`}
                    >
                      {industry}
                    </span>
                    <span className="text-[#00E5FF] text-2xl md:text-3xl">
                      ✦
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
