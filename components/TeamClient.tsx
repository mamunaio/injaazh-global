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
  CheckCircle2,
  Code,
  Code2,
  Compass,
  Globe,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { useProjectModal } from "@/components/ProjectModalContext";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import {
  getTeamMemberVisuals,
  teamMembers,
  type SquadDiscipline as BaseSquadDiscipline,
  type TeamMember,
} from "@/lib/teamData";

const socialLabels = {
  linkedin: "LinkedIn",
  twitter: "X",
  github: "GitHub",
  website: "Website",
  email: "Email",
};

const socialIcons: Partial<Record<keyof typeof socialLabels, typeof Globe>> = {
  github: Code,
  website: Globe,
  email: Mail,
};

type SquadDiscipline = "All" | BaseSquadDiscipline;

const disciplineFilters: readonly SquadDiscipline[] = [
  "All",
  "Leadership",
  "Engineering",
  "Operations",
];

interface TeamMetric {
  id: string;
  tag: string;
  from: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  status: string;
  accent: string;
  lightAccent: string;
  icon: typeof Users;
}

const teamMetrics: readonly TeamMetric[] = [
  {
    id: "01",
    tag: "IN-HOUSE",
    from: 0,
    to: 100,
    suffix: "%",
    label: "Senior In-House Squad",
    detail: "Zero outsourced agency layers — direct principal execution",
    status: "Founder-Led Rigor",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: Users,
  },
  {
    id: "02",
    tag: "DELIVERY",
    from: 0,
    to: 500,
    suffix: "+",
    label: "Projects Delivered",
    detail: "Enterprise web apps, headless builds & Technical SEO",
    status: "99.4% On-Time SLA",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Layers,
  },
  {
    id: "03",
    tag: "GLOBAL",
    from: 0,
    to: 25,
    suffix: "+",
    label: "Countries Served",
    detail: "Active partners across US, UK, Canada, Australia & UAE",
    status: "Cross-Timezone Sync",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Globe,
  },
  {
    id: "04",
    tag: "QUALITY",
    from: 0,
    to: 4.9,
    decimals: 1,
    suffix: "★",
    label: "Client Rating",
    detail: "Verified 4.9/5 average across 120+ audited engagements",
    status: "Clutch & Google Verified",
    accent: "#F59E0B",
    lightAccent: "#985600",
    icon: Award,
  },
];

const operatingPillars = [
  {
    id: "01",
    tag: "OWNERSHIP",
    title: "Principal-Led Execution",
    desc: "The architects who shape your technical roadmap stay hands-on through design reviews, pull requests, and production launch — never handed off to junior tiers.",
    status: "DIRECT PRINCIPAL ACCESS",
    accent: "#6324FC",
    lightAccent: "#5220C6",
    icon: ShieldCheck,
  },
  {
    id: "02",
    tag: "UNIFIED CRAFT",
    title: "Design, Code & SEO As One",
    desc: "Strategy, UI/UX systems, Next.js engineering, and Technical SEO operate in a single integrated squad so speed, schema, and conversion are engineered from line one.",
    status: "ZERO HANDOFF FRICTION",
    accent: "#00E5FF",
    lightAccent: "#087889",
    icon: Code2,
  },
  {
    id: "03",
    tag: "GLOBAL AGILITY",
    title: "24-Hour Response Discipline",
    desc: "Async-first documentation paired with deliberate timezone overlap ensures rapid iteration and predictable milestone delivery across North America, Europe, and APAC.",
    status: "24H RESPONSE SLA",
    accent: "#00FFA3",
    lightAccent: "#087C59",
    icon: Compass,
  },
] as const;

function AnimatedStatCounter({
  from,
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 2,
}: {
  from: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  useEffect(() => {
    if (!isInView) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const controls = animate(from, to, {
      duration: reduceMotion ? 0 : duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        if (decimals > 0) {
          const factor = Math.pow(10, decimals);
          setValue(Math.round(latest * factor) / factor);
        } else {
          setValue(Math.round(latest));
        }
      },
    });

    return () => controls.stop();
  }, [from, to, decimals, duration, isInView]);

  const formattedTarget =
    decimals > 0 ? to.toFixed(decimals) : to.toLocaleString();
  const formattedCurrent =
    decimals > 0 ? value.toFixed(decimals) : value.toLocaleString();

  return (
    <span
      ref={ref}
      aria-label={`${prefix}${formattedTarget}${suffix}`}
      className="tabular-nums"
    >
      <span aria-hidden="true">
        {prefix}
        {formattedCurrent}
        {suffix}
      </span>
    </span>
  );
}

function TeamMetricCard({ metric, idx }: { metric: TeamMetric; idx: number }) {
  const Icon = metric.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: 0.1 + idx * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <CardSpotlight
        color={metric.accent}
        elevation="lift"
        className="h-full rounded-3xl bg-white dark:bg-[#0A0A0E] dark:bg-gradient-to-b dark:from-white/[0.04] dark:to-white/[0.01] border border-black/10 dark:border-white/[0.08] p-6 shadow-sm dark:shadow-2xl flex flex-col justify-between"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
        />

        <div className="relative z-10">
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
                className="w-5 h-5 text-[color:var(--m-icon-light)] dark:text-[color:var(--m-icon-dark)]"
                style={
                  {
                    "--m-icon-light": metric.lightAccent,
                    "--m-icon-dark": metric.accent,
                  } as CSSProperties
                }
              />
            </div>

            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55 group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors">
              {metric.id} {"//"} {metric.tag}
            </span>
          </div>

          <div
            className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--m-val-light)] dark:text-[color:var(--m-val-dark)] mb-2 leading-none"
            style={
              {
                "--m-val-light": metric.lightAccent,
                "--m-val-dark": metric.accent,
              } as CSSProperties
            }
          >
            <AnimatedStatCounter
              from={metric.from}
              to={metric.to}
              decimals={metric.decimals}
              prefix={metric.prefix}
              suffix={metric.suffix}
            />
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 dark:text-white mb-1.5">
            {metric.label}
          </div>
          <p className="font-sans text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 leading-relaxed">
            {metric.detail}
          </p>
        </div>

        <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--m-st-light)] dark:text-[color:var(--m-st-dark)]"
            style={
              {
                "--m-st-light": metric.lightAccent,
                "--m-st-dark": metric.accent,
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

function MemberSocialButtons({ member }: { member: TeamMember }) {
  const links = (
    Object.keys(socialLabels) as (keyof typeof socialLabels)[]
  ).flatMap((platform) => {
    const href = member.socials?.[platform];
    return href ? [{ platform, href }] : [];
  });

  if (links.length === 0) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label={`${member.name} social links`}
    >
      {links.map(({ platform, href }) => {
        const Icon = socialIcons[platform];
        return (
          <a
            key={platform}
            href={href}
            aria-label={
              platform === "email"
                ? `Email ${member.name}`
                : `${member.name} on ${socialLabels[platform]}`
            }
            target={platform === "email" ? undefined : "_blank"}
            rel={platform === "email" ? undefined : "noopener noreferrer"}
            className="normal-case inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/75 hover:border-[#6324FC] hover:bg-[#6324FC] hover:text-white dark:hover:border-[#00E5FF] dark:hover:bg-[#6324FC]/25 dark:hover:text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
          >
            {Icon ? (
              <Icon aria-hidden="true" className="w-4 h-4" />
            ) : (
              <span
                aria-hidden="true"
                className="font-heading text-xs font-bold leading-none"
              >
                {platform === "linkedin" ? "in" : "X"}
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}

export default function TeamClient() {
  const { openModal } = useProjectModal();
  const [activeDiscipline, setActiveDiscipline] =
    useState<SquadDiscipline>("All");

  const disciplineCounts = useMemo(() => {
    const counts: Record<SquadDiscipline, number> = {
      All: teamMembers.length,
      Leadership: 0,
      Engineering: 0,
      Operations: 0,
    };

    for (const member of teamMembers) {
      const meta = getTeamMemberVisuals(member);
      counts[meta.discipline] += 1;
    }

    return counts;
  }, []);

  const filteredMembers = useMemo(() => {
    if (activeDiscipline === "All") return teamMembers;
    return teamMembers.filter(
      (member) => getTeamMemberVisuals(member).discipline === activeDiscipline
    );
  }, [activeDiscipline]);

  const founderMember =
    activeDiscipline === "All"
      ? filteredMembers.find((m) => m.slug === "md-mamun-hossain")
      : undefined;

  const gridMembers = founderMember
    ? filteredMembers.filter((m) => m.slug !== founderMember.slug)
    : filteredMembers;

  function scrollToRoster(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const section = document.getElementById("squad-roster");
    const heading = document.getElementById("squad-roster-heading");
    if (!section || !heading) return;

    event.preventDefault();
    if (window.location.hash !== "#squad-roster") {
      window.history.pushState(null, "", "#squad-roster");
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    section.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
    heading.focus({ preventScroll: true });
  }

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single wrapper isolates light-mode globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* ============================================================
            1. CINEMATIC HERO & SQUAD TELEMETRY
            ============================================================ */}
        <section
          aria-labelledby="team-hero-title"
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
            {/* Eyebrow Kicker */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs sm:text-[14px] tracking-[0.25em] sm:tracking-[0.38em] uppercase text-neutral-600 dark:text-white/55 mb-6">
              <span className="w-2 h-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC] motion-safe:animate-pulse" />
              <span>THE COLLECTIVE // LEADERSHIP &amp; ARCHITECTURE</span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-neutral-300 dark:text-white/20"
              >
                •
              </span>
              <span className="text-[#5220C6] dark:text-[#00E5FF] font-semibold">
                {teamMembers.length} CORE PRINCIPALS
              </span>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-12 md:mb-16">
              <div className="max-w-3xl">
                <h1
                  id="team-hero-title"
                  className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  THE MINDS <br />
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                    BEHIND
                  </span>
                  <span className="stroke-text opacity-95">INJAAZH.</span>
                </h1>
              </div>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                  A specialized collective of software architects, technical SEO
                  scientists, and operations leaders — building high-velocity
                  digital ecosystems for global brands without legacy agency bloat.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#00E5FF]"
                    />
                    Founder-Led
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#A78BFA]"
                    />
                    100% In-House
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Global SLA
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Action Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <a
                href="#squad-roster"
                onClick={scrollToRoster}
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
                    Explore The Squad
                  </span>
                  <ArrowDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#6324FC] dark:text-[#00E5FF] motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
                  />
                </span>
              </a>

              <Link
                href="/careers"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Join Our Collective</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>

            {/* 4-Card Squad Telemetry Strip with Animated Counters & Hover Lift */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              {teamMetrics.map((metric, idx) => (
                <TeamMetricCard key={metric.id} metric={metric} idx={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            2. CORE SQUAD ROSTER (Filterable + Founder Spotlight + Bento)
            ============================================================ */}
        <section
          id="squad-roster"
          aria-labelledby="squad-roster-heading"
          className="relative w-full py-20 md:py-28 scroll-mt-24 border-b border-black/10 dark:border-white/[0.06]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-32 right-0 w-[620px] h-[620px] bg-[radial-gradient(circle,rgba(99,36,252,0.1)_0%,transparent_70%)] translate-x-1/3"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Section Header + Discipline Filters */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 md:mb-12">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] motion-safe:animate-pulse" />
                    DIRECT ACCESS // CORE COLLECTIVE
                  </span>
                </div>

                <h2
                  id="squad-roster-heading"
                  tabIndex={-1}
                  className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white focus:outline-none"
                >
                  MEET THE{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    ARCHITECTS.
                  </span>
                </h2>
              </div>

              {/* Quick Anchor Directory */}
              <nav
                aria-label="Jump to a team member"
                className="flex flex-wrap items-center gap-2"
              >
                {teamMembers.map((member) => (
                  <a
                    key={member.id}
                    href={`#${member.slug}`}
                    onClick={() => setActiveDiscipline("All")}
                    className="normal-case inline-flex min-h-10 items-center px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] font-mono text-xs text-neutral-700 dark:text-white/65 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors"
                  >
                    {member.name.split(" ").slice(0, 2).join(" ")}
                  </a>
                ))}
              </nav>
            </div>

            {/* Discipline Filter Toolbar */}
            <div className="rounded-3xl bg-white/90 dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-4 sm:p-5 mb-10 shadow-sm dark:shadow-none flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Filter team members by discipline"
                className="flex flex-wrap items-center gap-2"
              >
                {disciplineFilters.map((disc) => {
                  const isActive = activeDiscipline === disc;
                  return (
                    <button
                      key={disc}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveDiscipline(disc)}
                      className={`inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full font-mono text-xs sm:text-[13px] uppercase tracking-wider border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                        isActive
                          ? "bg-[#6324FC] text-white border-[#6324FC] shadow-[0_0_20px_rgba(99,36,252,0.35)]"
                          : "bg-[#F5F5F0] dark:bg-white/[0.03] text-neutral-700 dark:text-white/65 border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-neutral-900 dark:hover:text-white"
                      }`}
                    >
                      <span>{disc === "All" ? "All Squad" : disc}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-black/5 dark:bg-white/10 text-neutral-600 dark:text-white/55"
                        }`}
                      >
                        {disciplineCounts[disc]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                role="status"
                className="font-mono text-xs text-neutral-600 dark:text-white/50 uppercase tracking-wider"
              >
                Showing {filteredMembers.length} of {teamMembers.length} principals
              </div>
            </div>

            {/* Founder Flagship Spotlight Card (When viewing All) */}
            {founderMember && (() => {
              const meta = getTeamMemberVisuals(founderMember);
              return (
                <motion.article
                  id={founderMember.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55 }}
                  className="mb-8 scroll-mt-28"
                >
                  <CardSpotlight
                    color={founderMember.color}
                    elevation="subtle"
                    className="rounded-3xl bg-white dark:bg-[#0A0A10] dark:bg-gradient-to-br dark:from-[#12121D] dark:via-[#0A0A10] dark:to-[#07070A] border border-black/10 dark:border-white/10 shadow-xl dark:shadow-2xl overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#6324FC] z-20"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
                      {/* Founder Portrait */}
                      <Link
                        href={`/team/${founderMember.slug}`}
                        aria-label={`View ${founderMember.name}'s full profile`}
                        className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] block overflow-hidden bg-neutral-100 dark:bg-[#101018] group/portrait"
                      >
                        <Image
                          src={meta.portrait}
                          alt={founderMember.name}
                          fill
                          priority
                          sizes="(max-width: 1023px) 100vw, 42vw"
                          className={`object-cover ${meta.portraitPosition} grayscale-[35%] group-hover/portrait:grayscale-0 motion-safe:group-hover/portrait:scale-105 transition-all duration-700`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 group-hover/portrait:opacity-45 transition-opacity" />

                        {/* Floating Index & Founder Badges */}
                        <div className="absolute top-5 inset-x-5 flex items-center justify-between gap-2 z-10">
                          <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-[#060608]/80 backdrop-blur-md border border-black/10 dark:border-white/15 font-mono text-xs font-bold text-neutral-900 dark:text-white">
                            {"// "}
                            {founderMember.id}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6324FC] text-[#FFFFFF] font-mono text-[11px] font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(99,36,252,0.5)]">
                            <Sparkles aria-hidden="true" className="w-3 h-3" />
                            {meta.badge}
                          </span>
                        </div>

                        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-black/65 backdrop-blur-md border border-black/10 dark:border-white/15 font-mono text-xs text-neutral-900 dark:text-neutral-100 shadow-sm">
                          <span>Founder &amp; Chief Architect</span>
                          <span className="text-[#5220C6] dark:text-[#00E5FF] font-semibold inline-flex items-center gap-1">
                            Profile
                            <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>

                      {/* Founder Details */}
                      <div className="lg:col-span-7 p-6 sm:p-9 lg:p-12 flex flex-col justify-between gap-7">
                        <div className="space-y-5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/30 font-mono text-xs font-semibold uppercase tracking-wider text-[#5220C6] dark:text-[#A78BFA]">
                              Leadership Spotlight
                            </span>
                            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-white/45">
                              {founderMember.role}
                            </span>
                          </div>

                          <h3 className="font-heading normal-case text-3xl sm:text-5xl tracking-tight text-neutral-900 dark:text-white leading-[0.95]">
                            <Link
                              href={`/team/${founderMember.slug}`}
                              className="normal-case hover:text-[#6324FC] dark:hover:text-[#C4B5FD] transition-colors"
                            >
                              {founderMember.name}
                            </Link>
                          </h3>

                          <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed">
                            {meta.summary}
                          </p>

                          {/* Key Highlights */}
                          {founderMember.achievements && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                              {founderMember.achievements
                                .slice(0, 2)
                                .map((achievement) => (
                                  <div
                                    key={achievement}
                                    className="p-3.5 rounded-2xl bg-[#F5F5F0] dark:bg-white/[0.03] border border-black/5 dark:border-white/[0.07] flex items-start gap-2.5"
                                  >
                                    <CheckCircle2
                                      aria-hidden="true"
                                      className="w-4 h-4 mt-0.5 shrink-0 text-[#5220C6] dark:text-[#00FFA3]"
                                    />
                                    <span className="font-sans text-xs sm:text-[13px] text-neutral-700 dark:text-white/75 leading-snug">
                                      {achievement}
                                    </span>
                                  </div>
                                ))}
                            </div>
                          )}

                          {/* Focus Areas */}
                          {founderMember.expertise && (
                            <div className="flex flex-wrap gap-2 pt-1">
                              {founderMember.expertise.map((area) => (
                                <span
                                  key={area}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-[11px] text-neutral-700 dark:text-white/75"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1 h-1 rounded-full bg-[#6324FC]"
                                  />
                                  {area}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Actions & Socials */}
                        <div className="pt-6 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                          <Link
                            href={`/team/${founderMember.slug}`}
                            className="inline-flex min-h-11 items-center gap-2.5 px-6 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.15em] shadow-[0_10px_25px_rgba(99,36,252,0.35)] transition-all group/btn"
                          >
                            <span>View Full Profile</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/btn:translate-x-1"
                            />
                          </Link>

                          <MemberSocialButtons member={founderMember} />
                        </div>
                      </div>
                    </div>
                  </CardSpotlight>
                </motion.article>
              );
            })()}

            {/* Core Squad 2-Column Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {gridMembers.map((member, idx) => {
                const meta = getTeamMemberVisuals(member);

                return (
                  <motion.article
                    key={member.id}
                    id={member.slug}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.5, delay: idx * 0.06 }}
                    className="scroll-mt-28 h-full"
                  >
                    <CardSpotlight
                      color={member.color}
                      elevation="lift"
                      className="h-full rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] shadow-md dark:shadow-2xl overflow-hidden flex flex-col sm:flex-row"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                      />

                      {/* Portrait Column */}
                      <Link
                        href={`/team/${member.slug}`}
                        aria-label={`View ${member.name}'s profile`}
                        className="relative w-full sm:w-[42%] aspect-[4/3.8] sm:aspect-auto sm:min-h-[320px] shrink-0 overflow-hidden bg-neutral-100 dark:bg-[#111118] block group/img"
                      >
                        <Image
                          src={meta.portrait}
                          alt={member.name}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 42vw, 22vw"
                          className={`object-cover ${meta.portraitPosition} grayscale-[65%] group-hover:grayscale-0 motion-safe:group-hover:scale-105 transition-all duration-700`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-65 group-hover:opacity-35 transition-opacity" />

                        <div className="absolute top-4 left-4 z-10">
                          <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#060608]/80 backdrop-blur-md border border-black/10 dark:border-white/15 font-mono text-[11px] font-bold text-neutral-900 dark:text-white">
                            {"// "}
                            {member.id}
                          </span>
                        </div>

                        <span className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-[#060608]/85 border border-black/10 dark:border-white/15 flex items-center justify-center text-neutral-900 dark:text-white group-hover:bg-[#6324FC] group-hover:border-[#6324FC] group-hover:text-white transition-colors">
                          <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                        </span>
                      </Link>

                      {/* Details Column */}
                      <div className="relative z-10 flex-1 p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div className="space-y-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="inline-flex items-center px-2.5 py-1 rounded-full border font-mono text-[10px] font-bold uppercase tracking-wider text-[color:var(--mb-light)] dark:text-[color:var(--mb-dark)]"
                              style={
                                {
                                  backgroundColor: `${member.color}16`,
                                  borderColor: `${member.color}38`,
                                  "--mb-light": meta.lightAccent,
                                  "--mb-dark": meta.darkAccent,
                                } as CSSProperties
                              }
                            >
                              {meta.badge}
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-white/45">
                              {meta.discipline}
                            </span>
                          </div>

                          <div>
                            <h3 className="font-heading normal-case text-2xl sm:text-[1.75rem] tracking-tight text-neutral-900 dark:text-white leading-tight group-hover:text-[#6324FC] dark:group-hover:text-[#C4B5FD] transition-colors">
                              <Link
                                href={`/team/${member.slug}`}
                                className="normal-case"
                              >
                                {member.name}
                              </Link>
                            </h3>
                            <p className="font-mono text-xs text-neutral-600 dark:text-white/55 mt-1">
                              {member.role}
                            </p>
                          </div>

                          <p className="font-sans font-normal dark:font-light text-sm text-neutral-600 dark:text-white/65 leading-relaxed">
                            {meta.summary}
                          </p>

                          {member.expertise && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {member.expertise.slice(0, 3).map((area) => (
                                <span
                                  key={area}
                                  className="px-2.5 py-1 rounded-lg bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.07] font-mono text-[11px] text-neutral-700 dark:text-white/75"
                                >
                                  {area}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-4 border-t border-black/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                          <Link
                            href={`/team/${member.slug}`}
                            className="inline-flex min-h-10 items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors group/link"
                          >
                            <span>View Profile</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF] motion-safe:transition-transform motion-safe:group-hover/link:translate-x-1"
                            />
                          </Link>

                          <MemberSocialButtons member={member} />
                        </div>
                      </div>
                    </CardSpotlight>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            3. HOW OUR SQUAD OPERATES (3-Column Spotlight Grid)
            ============================================================ */}
        <section
          aria-labelledby="team-principles-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
              <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                SQUAD ARCHITECTURE // HOW WE DELIVER
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
              <h2
                id="team-principles-heading"
                className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
              >
                SMALL SQUADS.{" "}
                <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                  MASSIVE
                </span>
                <br />
                <span className="stroke-text opacity-95">OUTPUT.</span>
              </h2>

              <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/70 max-w-md leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                We intentionally stay senior-dense and flat-structured so every
                client engagement gets direct technical rigor and rapid execution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {operatingPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="h-full"
                  >
                    <CardSpotlight
                      color={pillar.accent}
                      elevation="lift"
                      className="h-full rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-7 sm:p-8 shadow-md dark:shadow-2xl flex flex-col justify-between"
                    >
                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-4 mb-6">
                          <div
                            className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 motion-safe:group-hover:scale-110"
                            style={{
                              backgroundColor: `${pillar.accent}15`,
                              border: `1px solid ${pillar.accent}35`,
                            }}
                          >
                            <Icon
                              aria-hidden="true"
                              className="w-6 h-6 text-[color:var(--op-light)] dark:text-[color:var(--op-dark)]"
                              style={
                                {
                                  "--op-light": pillar.lightAccent,
                                  "--op-dark": pillar.accent,
                                } as CSSProperties
                              }
                            />
                          </div>

                          <div className="text-right">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-white/45">
                              {pillar.tag}
                            </span>
                            <span
                              className="font-mono text-xs font-bold tracking-widest text-[color:var(--op-id-light)] dark:text-[color:var(--op-id-dark)]"
                              style={
                                {
                                  "--op-id-light": pillar.lightAccent,
                                  "--op-id-dark": pillar.accent,
                                } as CSSProperties
                              }
                            >
                              {"// "}
                              {pillar.id}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-heading normal-case text-2xl text-neutral-900 dark:text-white mb-3">
                          {pillar.title}
                        </h3>
                        <p className="font-sans font-normal dark:font-light text-sm sm:text-[15px] text-neutral-600 dark:text-white/65 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>

                      <div className="relative z-10 mt-7 pt-4 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/50">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse"
                            style={{ backgroundColor: pillar.accent }}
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
            4. CLOSING DUAL CONVERSION CTA (Build With Us / Join Us)
            ============================================================ */}
        <section
          aria-labelledby="team-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <Sparkles
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>COLLABORATE OR JOIN // DIRECT PRINCIPAL ACCESS</span>
            </div>

            <h2
              id="team-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              READY TO{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                BUILD
              </span>
              <br />
              <span className="stroke-text opacity-95">WITH US?</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Whether you&apos;re launching a flagship digital platform with our
              squad or looking to join Injaazh as an engineer, strategist, or
              designer — start a direct conversation today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Start a Project
              </ServiceAuditCta>

              <Link
                href="/careers"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Open Roles</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#6324FC] dark:text-[#A78BFA]"
                />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-mono text-neutral-600 dark:text-white/50 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087C59] dark:text-[#00FFA3]"
                />
                Direct Principal Access
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                24-Hour Response SLA
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                100% In-House Squad
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
