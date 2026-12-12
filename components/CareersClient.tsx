"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { animate, motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Globe,
  Heart,
  Layers,
  MapPin,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceFaq from "@/components/services/ServiceFaq";
import {
  careerDepartments,
  careerFaqs,
  careerJobs,
  culturePillars,
  hiringStages,
  squadMetrics,
  type CareerDepartment,
  type CulturePillar,
  type SquadMetric,
} from "@/lib/careersData";
import { teamMembers } from "@/lib/teamData";

const cultureIconMap: Record<CulturePillar["iconName"], typeof Globe> = {
  globe: Globe,
  zap: Zap,
  heart: Heart,
  shield: ShieldCheck,
};

const metricIconMap: Record<SquadMetric["iconName"], typeof Globe> = {
  globe: Globe,
  layers: Layers,
  clock: Clock,
  award: Award,
};

function AnimatedMetricCounter({
  from,
  to,
  prefix = "",
  suffix = "",
  duration = 2,
}: {
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  useEffect(() => {
    if (!isInView) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(from, to, {
      duration: reduceMotion ? 0 : duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [from, to, duration, isInView]);

  return (
    <span
      ref={ref}
      aria-label={`${prefix}${to.toLocaleString()}${suffix}`}
      className="tabular-nums"
    >
      <span aria-hidden="true">
        {prefix}
        {value.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
}

function SquadMetricCard({ metric, idx }: { metric: SquadMetric; idx: number }) {
  const Icon = metricIconMap[metric.iconName];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <CardSpotlight
        color={metric.accent}
        elevation="lift"
        className="h-full rounded-3xl bg-white dark:bg-[#0A0A0E] dark:bg-gradient-to-b dark:from-white/[0.04] dark:to-white/[0.01] border border-black/10 dark:border-white/[0.08] p-6 shadow-sm dark:shadow-2xl flex flex-col justify-between"
      >
        {/* Top Shimmer Light Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
        />

        <div className="relative z-10">
          {/* Top Row: Icon Badge + Telemetry Tag */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 motion-safe:group-hover:scale-110 shadow-xs"
              style={{
                backgroundColor: `${metric.accent}15`,
                border: `1px solid ${metric.accent}35`,
              }}
            >
              <Icon
                aria-hidden="true"
                className="w-5 h-5 text-[color:var(--metric-icon-light)] dark:text-[color:var(--metric-icon-dark)]"
                style={
                  {
                    "--metric-icon-light": metric.lightAccent,
                    "--metric-icon-dark": metric.accent,
                  } as CSSProperties
                }
              />
            </div>

            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55 group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors">
              {metric.id} {"//"} {metric.tag}
            </span>
          </div>

          {/* Animated Number Counter */}
          <div
            className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--metric-light)] dark:text-[color:var(--metric-dark)] mb-2 leading-none"
            style={
              {
                "--metric-light": metric.lightAccent,
                "--metric-dark": metric.accent,
              } as CSSProperties
            }
          >
            <AnimatedMetricCounter
              from={metric.from}
              to={metric.to}
              prefix={metric.prefix}
              suffix={metric.suffix}
              duration={2}
            />
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 dark:text-white mb-1.5">
            {metric.label}
          </div>
          <p className="font-sans text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 leading-relaxed">
            {metric.detail}
          </p>
        </div>

        {/* Bottom Interactive Status Footer */}
        <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--status-light)] dark:text-[color:var(--status-dark)]"
            style={
              {
                "--status-light": metric.lightAccent,
                "--status-dark": metric.accent,
              } as CSSProperties
            }
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0"
              style={{ backgroundColor: metric.accent }}
            />
            {metric.status}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="w-4 h-4 text-neutral-400 dark:text-white/25 group-hover:text-neutral-900 dark:group-hover:text-white motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 shrink-0"
          />
        </div>
      </CardSpotlight>
    </motion.div>
  );
}

export default function CareersClient() {
  const [activeDepartment, setActiveDepartment] = useState<CareerDepartment>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openJobId, setOpenJobId] = useState<string | null>(careerJobs[0]?.id ?? null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const departmentCounts = useMemo(() => {
    const counts: Record<CareerDepartment, number> = {
      All: careerJobs.length,
      Engineering: 0,
      "SEO & Search": 0,
      "Performance Marketing": 0,
    };

    for (const job of careerJobs) {
      counts[job.department] += 1;
    }

    return counts;
  }, []);

  const filteredJobs = useMemo(() => {
    const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);

    return careerJobs.filter((job) => {
      if (activeDepartment !== "All" && job.department !== activeDepartment) {
        return false;
      }

      if (tokens.length === 0) return true;

      const haystack = [
        job.title,
        job.department,
        job.type,
        job.location,
        job.summary,
        job.desc,
        ...job.stack,
        ...job.requirements,
      ]
        .join(" ")
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [activeDepartment, searchQuery]);

  const isFiltered = activeDepartment !== "All" || searchQuery.trim().length > 0;

  function scrollToRoles(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const rolesSection = document.getElementById("open-roles");
    const rolesHeading = document.getElementById("open-roles-heading");
    if (!rolesSection || !rolesHeading) return;

    event.preventDefault();
    if (window.location.hash !== "#open-roles") {
      window.history.pushState(null, "", "#open-roles");
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rolesSection.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
    rolesHeading.focus({ preventScroll: true });
  }

  function handleDepartmentChange(dept: CareerDepartment) {
    setActiveDepartment(dept);
    const firstMatch = careerJobs.find((job) => dept === "All" || job.department === dept);
    setOpenJobId(firstMatch?.id ?? null);
  }

  function resetFilters() {
    setActiveDepartment("All");
    setSearchQuery("");
    setOpenJobId(careerJobs[0]?.id ?? null);
    searchInputRef.current?.focus();
  }

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper keeps globals.css homepage nth-child rules scoped away from decorative layers */}
      <div className="relative overflow-x-clip">
        {/* ============================================================
            1. CINEMATIC HERO & SQUAD TELEMETRY
            ============================================================ */}
        <section
          aria-labelledby="careers-hero-title"
          className="relative w-full pt-32 sm:pt-36 md:pt-44 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          {/* Architectural Grid + GPU-Accelerated Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[720px] h-[720px] bg-[radial-gradient(circle,rgba(99,36,252,0.16)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.22)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.11)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Eyebrow Telemetry Badge */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs sm:text-[14px] tracking-[0.25em] sm:tracking-[0.38em] uppercase text-neutral-600 dark:text-white/55 mb-6">
              <span className="w-2 h-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC] motion-safe:animate-pulse" />
              <span>CAREERS // JOIN THE COLLECTIVE</span>
              <span aria-hidden="true" className="hidden sm:inline text-neutral-300 dark:text-white/20">
                •
              </span>
              <span className="text-[#5220C6] dark:text-[#00E5FF] font-semibold">
                {careerJobs.length} ACTIVE GLOBAL MISSIONS
              </span>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-12 md:mb-16">
              <div className="max-w-3xl">
                <h1
                  id="careers-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  ENGINEER THE <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    FUTURE
                  </span>
                  <span className="stroke-text opacity-95">WITH US.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  We don&apos;t hire headcount. We partner with senior engineers, technical SEO
                  scientists, and growth strategists building high-velocity digital ecosystems for
                  global brands.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Globe aria-hidden="true" className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#00E5FF]" />
                    100% Remote
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap aria-hidden="true" className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#A78BFA]" />
                    Async-First
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]" />
                    Founder-Led
                  </span>
                </div>
              </div>
            </div>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <a
                href="#open-roles"
                onClick={scrollToRoles}
                className="group relative isolate inline-flex min-h-12 max-w-full cursor-pointer items-stretch justify-center overflow-hidden rounded-full p-[1.5px] transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(99,36,252,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] motion-reduce:transition-none dark:focus-visible:outline-[#00E5FF]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-full"
                >
                  <span className="aspect-square w-[150%] shrink-0 rounded-full bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] motion-safe:animate-[spin_6s_linear_infinite]" />
                </span>
                <span className="relative z-10 flex w-full min-w-0 items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 sm:px-8 dark:bg-[#060608]">
                  <span className="w-2 h-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)] motion-safe:animate-pulse shrink-0" />
                  <span className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-neutral-900 dark:text-white">
                    Explore Open Roles
                  </span>
                  <ArrowDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#6324FC] dark:text-[#00E5FF] motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
                  />
                </span>
              </a>

              <Link
                href="/team"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Meet The Squad</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>

            {/* Squad Telemetry Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              {squadMetrics.map((metric, idx) => (
                <SquadMetricCard key={metric.id} metric={metric} idx={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            2. CULTURE & OPERATING PRINCIPLES (WhyChoose Bento Language)
            ============================================================ */}
        <section
          aria-labelledby="careers-culture-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/4 left-0 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(99,36,252,0.09)_0%,transparent_70%)] -translate-x-1/2"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Section Header */}
            <div className="mb-14 md:mb-18">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] motion-safe:animate-pulse" />
                  OPERATING PRINCIPLES // WHY BUILD HERE
                </span>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-14">
                <h2
                  id="careers-culture-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  BUILT FOR{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    ELITE
                  </span>
                  <br />
                  <span className="stroke-text opacity-95">AUTONOMY.</span>
                </h2>

                <div className="max-w-lg space-y-4">
                  <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                    Every detail of how Injaazh operates is designed to protect deep craft, remove
                    agency friction, and reward people who own outcomes end to end.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pl-5">
                    {[
                      { label: "OUTPUT OVER HOURS", dot: "#6324FC" },
                      { label: "SENIOR SQUADS", dot: "#00E5FF" },
                      { label: "DIRECT OWNERSHIP", dot: "#00FFA3" },
                    ].map((pill) => (
                      <span
                        key={pill.label}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-[11px] text-neutral-700 dark:text-white/75"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: pill.dot }}
                        />
                        {pill.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Card Interactive CardSpotlight Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {culturePillars.map((pillar, idx) => {
                const Icon = cultureIconMap[pillar.iconName];
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                  >
                    <CardSpotlight
                      color={pillar.accentColor}
                      elevation="subtle"
                      className="h-full rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-7 sm:p-9 lg:p-10 shadow-md dark:shadow-2xl flex flex-col justify-between"
                    >
                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-4 mb-7">
                          <div
                            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 motion-safe:group-hover:scale-105"
                            style={{
                              backgroundColor: `${pillar.accentColor}16`,
                              border: `1px solid ${pillar.accentColor}35`,
                            }}
                          >
                            <Icon
                              aria-hidden="true"
                              className="w-7 h-7 sm:w-8 sm:h-8 text-[color:var(--icon-light)] dark:text-[color:var(--icon-dark)]"
                              style={
                                {
                                  "--icon-light": pillar.lightAccentColor,
                                  "--icon-dark": pillar.accentColor,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <div className="text-right">
                            <span className="block font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-500 dark:text-white/45">
                              {pillar.tag}
                            </span>
                            <span
                              className="font-mono text-xs font-bold tracking-widest text-[color:var(--id-light)] dark:text-[color:var(--id-dark)]"
                              style={
                                {
                                  "--id-light": pillar.lightAccentColor,
                                  "--id-dark": pillar.accentColor,
                                } as CSSProperties
                              }
                            >
                              {"// "}
                              {pillar.id}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-heading text-2xl sm:text-3xl tracking-tight text-neutral-900 dark:text-white mb-3">
                          {pillar.title}
                        </h3>
                        <p className="font-sans font-normal dark:font-light text-base text-neutral-600 dark:text-white/65 leading-relaxed max-w-xl">
                          {pillar.desc}
                        </p>
                      </div>

                      <div className="relative z-10 mt-8 pt-5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-600 dark:text-white/45">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse"
                            style={{ backgroundColor: pillar.accentColor }}
                          />
                          {pillar.status}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="w-4 h-4 text-neutral-400 dark:text-white/25 group-hover:text-neutral-900 dark:group-hover:text-white motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        />
                      </div>
                    </CardSpotlight>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            3. OPEN ROLES / ACTIVE MISSIONS (Interactive Job Board)
            ============================================================ */}
        <section
          id="open-roles"
          aria-labelledby="open-roles-heading"
          className="relative w-full py-20 md:py-28 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-24 right-0 w-[620px] h-[620px] bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)] translate-x-1/3"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 md:mb-12">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                    OPEN POSITIONS // GLOBAL INTAKE
                  </span>
                </div>

                <h2
                  id="open-roles-heading"
                  tabIndex={-1}
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white focus:outline-none"
                >
                  OPEN{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    MISSIONS.
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/55">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  <span>{careerJobs.length} Active Openings</span>
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08]">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]" />
                  <span>Rolling Review</span>
                </span>
              </div>
            </div>

            {/* Filter & Search Toolbar (Aligned with /work and /insights) */}
            <div className="rounded-3xl bg-white/90 dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-4 sm:p-5 mb-8 shadow-sm dark:shadow-none">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Department Filter Pills */}
                <div
                  role="group"
                  aria-label="Filter open roles by department"
                  className="flex flex-wrap items-center gap-2"
                >
                  {careerDepartments.map((dept) => {
                    const isActive = activeDepartment === dept;
                    const count = departmentCounts[dept];
                    return (
                      <button
                        key={dept}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleDepartmentChange(dept)}
                        className={`inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full font-mono text-xs sm:text-[13px] uppercase tracking-wider border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                          isActive
                            ? "bg-[#6324FC] text-white border-[#6324FC] shadow-[0_0_20px_rgba(99,36,252,0.35)]"
                            : "bg-[#F5F5F0] dark:bg-white/[0.03] text-neutral-700 dark:text-white/65 border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-neutral-900 dark:hover:text-white"
                        }`}
                      >
                        <span>{dept}</span>
                        <span
                          className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-black/5 dark:bg-white/10 text-neutral-600 dark:text-white/55"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Role Search Input */}
                <div className="relative w-full lg:w-80" role="search" aria-label="Search open roles">
                  <label htmlFor="careers-role-search" className="sr-only">
                    Search roles, skills, or locations
                  </label>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 dark:text-white/45"
                  />
                  <input
                    ref={searchInputRef}
                    id="careers-role-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search roles, skills, location..."
                    className="min-h-11 w-full rounded-full border border-black/10 dark:border-white/10 bg-[#F5F5F0] dark:bg-[#111118] py-2.5 pl-11 pr-11 font-mono text-xs sm:text-[13px] text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] [&::-webkit-search-cancel-button]:appearance-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear role search"
                      onClick={() => {
                        setSearchQuery("");
                        searchInputRef.current?.focus();
                      }}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full text-neutral-600 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                    >
                      <X aria-hidden="true" className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div role="status" className="sr-only">
                {filteredJobs.length} {filteredJobs.length === 1 ? "role" : "roles"} matching current filters
              </div>
              {isFiltered && (
                <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-neutral-600 dark:text-white/55">
                  <span>
                    Showing {filteredJobs.length} of {careerJobs.length}{" "}
                    {careerJobs.length === 1 ? "role" : "roles"}
                  </span>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-[#5220C6] dark:text-[#A78BFA] hover:underline cursor-pointer uppercase tracking-wider font-semibold"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>

            {/* Roles List or Empty State */}
            {filteredJobs.length === 0 ? (
              <div className="rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-10 sm:p-14 text-center shadow-sm dark:shadow-none">
                <div className="w-14 h-14 rounded-2xl bg-[#6324FC]/10 border border-[#6324FC]/25 flex items-center justify-center mx-auto mb-5 text-[#6324FC] dark:text-[#A78BFA]">
                  <Briefcase aria-hidden="true" className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl text-neutral-900 dark:text-white mb-2">
                  No Matching Roles Found
                </h3>
                <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/60 max-w-md mx-auto mb-7">
                  No open mission matched &ldquo;{searchQuery}&rdquo;. Reset your filters or send a
                  speculative portfolio directly to our founding team.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="min-h-11 px-6 py-2.5 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                  <Link
                    href="/careers/apply"
                    className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 rounded-full border border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-neutral-900 dark:text-white hover:border-[#6324FC] transition-colors"
                  >
                    <span>Pitch Your Role</span>
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredJobs.map((job) => {
                  const isOpen = openJobId === job.id;
                  const buttonId = `role-trigger-${job.id}`;
                  const panelId = `role-panel-${job.id}`;

                  return (
                    <CardSpotlight
                      key={job.id}
                      color={job.accentColor}
                      className="rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] shadow-md dark:shadow-2xl transition-all duration-300"
                    >
                      <div className="relative z-10">
                        {/* Clickable Role Summary Header */}
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenJobId(isOpen ? null : job.id)}
                          className="w-full text-left normal-case p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] rounded-3xl"
                        >
                          <div className="space-y-4 min-w-0 flex-1">
                            {/* Top Meta Badges */}
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span
                                className="font-mono text-xs font-bold tracking-widest text-[color:var(--job-light)] dark:text-[color:var(--job-dark)]"
                                style={
                                  {
                                    "--job-light": job.lightAccentColor,
                                    "--job-dark": job.accentColor,
                                  } as CSSProperties
                                }
                              >
                                {"// "}
                                {job.number}
                              </span>
                              <span
                                className="inline-flex items-center px-3 py-1 rounded-full border font-mono text-[11px] uppercase tracking-wider font-semibold text-[color:var(--badge-light)] dark:text-[color:var(--badge-dark)]"
                                style={
                                  {
                                    backgroundColor: `${job.accentColor}14`,
                                    borderColor: `${job.accentColor}38`,
                                    "--badge-light": job.lightAccentColor,
                                    "--badge-dark": job.accentColor,
                                  } as CSSProperties
                                }
                              >
                                {job.department}
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:text-white/70">
                                {job.type}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-white/50">
                                <MapPin aria-hidden="true" className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#A78BFA]" />
                                {job.location}
                              </span>
                            </div>

                            {/* Job Title */}
                            <h3 className="font-heading normal-case text-2xl sm:text-3xl lg:text-4xl tracking-tight text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#C4B5FD] transition-colors">
                              {job.title}
                            </h3>

                            {/* Concise Summary */}
                            <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-600 dark:text-white/65 max-w-3xl leading-relaxed">
                              {job.summary}
                            </p>

                            {/* Stack Chips */}
                            <div className="flex flex-wrap gap-2 pt-1">
                              {job.stack.map((item) => (
                                <span
                                  key={item}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.07] font-mono text-[11px] text-neutral-700 dark:text-white/75"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1 h-1 rounded-full"
                                    style={{ backgroundColor: job.accentColor }}
                                  />
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Right Side Experience + Expand Toggle */}
                          <div className="flex items-center justify-between md:flex-col md:items-end gap-4 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-black/5 dark:border-white/[0.06]">
                            <span className="font-mono text-xs text-neutral-500 dark:text-white/45 uppercase tracking-wider">
                              {job.experience}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                                isOpen
                                  ? "bg-[#6324FC] border-[#6324FC] text-white shadow-[0_0_20px_rgba(99,36,252,0.35)]"
                                  : "bg-[#F5F5F0] dark:bg-white/[0.04] border-black/15 dark:border-white/15 text-neutral-700 dark:text-white/70 group-hover:border-[#6324FC] group-hover:text-[#6324FC] dark:group-hover:text-white"
                              }`}
                            >
                              {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            </span>
                          </div>
                        </button>

                        {/* Expandable Mission Dossier */}
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          aria-hidden={!isOpen}
                          inert={!isOpen}
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <div className="px-6 sm:px-8 lg:px-10 pb-7 sm:pb-9 lg:pb-10 pt-6 border-t border-black/10 dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.015] space-y-8">
                              <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed max-w-4xl">
                                {job.desc}
                              </p>

                              {/* Two-Column Responsibilities & Requirements */}
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="space-y-3.5">
                                  <div className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#5220C6] dark:text-[#A78BFA]">
                                    What You&apos;ll Own
                                  </div>
                                  <ul className="space-y-2.5">
                                    {job.responsibilities.map((item) => (
                                      <li
                                        key={item}
                                        className="flex items-start gap-2.5 font-sans text-sm sm:text-[15px] text-neutral-700 dark:text-white/75 leading-relaxed"
                                      >
                                        <CheckCircle2
                                          aria-hidden="true"
                                          className="w-4 h-4 mt-1 shrink-0 text-[color:var(--check-light)] dark:text-[color:var(--check-dark)]"
                                          style={
                                            {
                                              "--check-light": job.lightAccentColor,
                                              "--check-dark": job.accentColor,
                                            } as CSSProperties
                                          }
                                        />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="space-y-3.5">
                                  <div className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-neutral-600 dark:text-white/55">
                                    Baseline Requirements
                                  </div>
                                  <ul className="space-y-2.5">
                                    {job.requirements.map((req) => (
                                      <li
                                        key={req}
                                        className="flex items-start gap-2.5 font-sans text-sm sm:text-[15px] text-neutral-700 dark:text-white/75 leading-relaxed"
                                      >
                                        <span
                                          aria-hidden="true"
                                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                          style={{ backgroundColor: job.accentColor }}
                                        />
                                        <span>{req}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {/* Bottom Role Action Row */}
                              <div className="pt-6 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-neutral-600 dark:text-white/50">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]" />
                                    {job.timezone}
                                  </span>
                                  <span aria-hidden="true" className="hidden sm:inline text-neutral-300 dark:text-white/20">
                                    •
                                  </span>
                                  <span>Direct principal review within 72h</span>
                                </div>

                                <Link
                                  href={`/careers/apply/${job.id}`}
                                  className="inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] shadow-[0_10px_30px_rgba(99,36,252,0.35)] hover:shadow-[0_12px_36px_rgba(99,36,252,0.5)] transition-all duration-300 group/apply focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
                                >
                                  <span>Initiate Application</span>
                                  <ArrowRight
                                    aria-hidden="true"
                                    className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/apply:translate-x-1"
                                  />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardSpotlight>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ============================================================
            4. 4-STAGE HIRING PROTOCOL (ServicesClient & OurProcess Rhythm)
            ============================================================ */}
        <section
          aria-labelledby="hiring-protocol-heading"
          className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
              <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] motion-safe:animate-pulse" />
                HIRING PROTOCOL // TRANSPARENT &amp; FAST
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
              <h2
                id="hiring-protocol-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
              >
                FROM BRIEF{" "}
                <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                  TO
                </span>
                <br />
                <span className="stroke-text opacity-95">SQUAD.</span>
              </h2>

              <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/70 max-w-md leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                No endless recruiter loops or unpaid spec work. Four transparent milestones built to
                respect your time and evaluate real-world craft.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hiringStages.map((stage, idx) => (
                <motion.div
                  key={stage.phase}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <CardSpotlight
                    color={stage.accentColor}
                    elevation="subtle"
                    className="h-full rounded-3xl bg-white dark:bg-[#09090E] border border-black/10 dark:border-white/[0.08] p-6 sm:p-7 shadow-md dark:shadow-xl flex flex-col justify-between"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span
                          className="font-mono text-xs font-bold tracking-widest text-[color:var(--phase-light)] dark:text-[color:var(--phase-dark)]"
                          style={
                            {
                              "--phase-light": stage.lightAccentColor,
                              "--phase-dark": stage.accentColor,
                            } as CSSProperties
                          }
                        >
                          {stage.phase}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.05] border border-black/10 dark:border-white/[0.08] font-mono text-[11px] text-neutral-700 dark:text-white/60">
                          {stage.duration}
                        </span>
                      </div>

                      <h3 className="font-heading normal-case text-xl sm:text-2xl text-neutral-900 dark:text-white mb-3 leading-tight">
                        {stage.title}
                      </h3>
                      <p className="font-sans text-sm text-neutral-600 dark:text-white/65 leading-relaxed mb-6">
                        {stage.desc}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-black/10 dark:border-white/[0.06] space-y-2">
                      <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 dark:text-white/40 mb-1.5">
                        WHAT TO EXPECT
                      </div>
                      {stage.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-start gap-2 font-sans text-[13px] text-neutral-700 dark:text-white/75"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[color:var(--hl-light)] dark:text-[color:var(--hl-dark)]"
                            style={
                              {
                                "--hl-light": stage.lightAccentColor,
                                "--hl-dark": stage.accentColor,
                              } as CSSProperties
                            }
                          />
                          <span className="leading-snug">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </CardSpotlight>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            5. WHO YOU WILL BUILD WITH (Connected to /team)
            ============================================================ */}
        <section
          aria-labelledby="careers-squad-heading"
          className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <Users aria-hidden="true" className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]" />
                    THE COLLECTIVE // YOUR FUTURE PEERS
                  </span>
                </div>

                <h2
                  id="careers-squad-heading"
                  className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  BUILD ALONGSIDE{" "}
                  <span className="italic text-[#6324FC]">PRINCIPALS.</span>
                </h2>
              </div>

              <Link
                href="/team"
                className="inline-flex min-h-11 w-fit items-center gap-2 border-b border-neutral-900 dark:border-white pb-1.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:text-[#6324FC] hover:border-[#6324FC] dark:hover:text-[#00E5FF] dark:hover:border-[#00E5FF] transition-colors"
              >
                <span>View Full Team Directory</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {teamMembers.map((member) => {
                const portraitSrc =
                  member.slug === "md-mamun-hossain"
                    ? "/assets/mamun-hossain-agency-headshot.webp"
                    : member.image;

                return (
                  <Link
                    key={member.id}
                    href={`/team/${member.slug}`}
                    className="group block normal-case rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
                  >
                    <CardSpotlight
                      color={member.color}
                      elevation="subtle"
                      className="h-full rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] overflow-hidden shadow-sm dark:shadow-xl flex flex-col"
                    >
                      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-neutral-100 dark:bg-[#111118]">
                        <Image
                          src={portraitSrc}
                          alt={member.name}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 20vw"
                          className="object-cover object-top grayscale group-hover:grayscale-0 motion-safe:group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity" />
                        <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-[#060608]/85 border border-black/10 dark:border-white/15 flex items-center justify-center text-neutral-900 dark:text-white group-hover:bg-[#6324FC] group-hover:text-white group-hover:border-[#6324FC] transition-colors">
                          <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="relative z-10 p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA] mb-1">
                            {member.role}
                          </div>
                          <h3 className="font-heading text-lg sm:text-xl text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#C4B5FD] transition-colors leading-snug">
                            {member.name}
                          </h3>
                        </div>
                        <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                          {member.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-md bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-white/55"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardSpotlight>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            6. CANDIDATE FAQ (Shared Accessible ServiceFaq Pattern)
            ============================================================ */}
        <section
          aria-label="Careers frequently asked questions"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <ServiceFaq
              idPrefix="careers-faq"
              eyebrow="CANDIDATE BRIEFING // QUESTIONS ANSWERED"
              title="HIRING"
              accent="FAQ."
              description="Everything you should know about working remotely at Injaazh, our compensated practical assessments, and how quickly our team responds."
              items={careerFaqs}
              defaultOpen={0}
            />
          </div>
        </section>

        {/* ============================================================
            7. CLOSING SPECULATIVE APPLICATION CTA (ServicesClient Pattern)
            ============================================================ */}
        <section
          aria-labelledby="speculative-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <Sparkles aria-hidden="true" className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]" />
              <span>OPEN SPECULATIVE INTAKE // RARE TALENT</span>
            </div>

            <h2
              id="speculative-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              DON&apos;T SEE{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                YOUR ROLE?
              </span>
              <br />
              <span className="stroke-text opacity-95">PITCH US.</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              &ldquo;If you are exceptionally sharp at what you build, we will craft a mission
              around you.&rdquo; Send your portfolio, GitHub, or case studies directly to our
              founding principals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta href="/careers/apply">
                Send Open Application
              </ServiceAuditCta>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>General Contact</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4 text-[#6324FC] dark:text-[#A78BFA]" />
              </Link>
            </div>

            {/* Trust Guarantees */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-mono text-neutral-600 dark:text-white/50 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#087C59] dark:text-[#00FFA3]" />
                100% Confidential Review
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap aria-hidden="true" className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]" />
                Direct Principal Access
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]" />
                72-Hour Feedback Target
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
