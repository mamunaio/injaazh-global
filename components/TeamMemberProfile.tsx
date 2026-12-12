"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { animate, motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Code,
  Copy,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Quote,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { useProjectModal } from "@/components/ProjectModalContext";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import {
  getTeamMemberVisuals,
  teamMembers,
  type TeamMember,
  type TeamMemberVisualMeta,
} from "@/lib/teamData";

const socialLabels = {
  linkedin: "LinkedIn",
  twitter: "X",
  github: "GitHub",
  website: "Website",
  email: "Email",
} as const;

const socialIcons: Partial<Record<keyof typeof socialLabels, typeof Globe>> = {
  github: Code,
  website: Globe,
  email: Mail,
};

function AnimatedProfileCounter({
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

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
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

function ProfileMetricCard({
  metric,
  idx,
}: {
  metric: TeamMemberVisualMeta["metrics"][number];
  idx: number;
}) {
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
          <div className="flex items-center justify-between gap-3 mb-4">
            <span
              className="font-mono text-xs font-bold tracking-widest text-[color:var(--pm-id-light)] dark:text-[color:var(--pm-id-dark)]"
              style={
                {
                  "--pm-id-light": metric.lightAccent,
                  "--pm-id-dark": metric.accent,
                } as CSSProperties
              }
            >
              {"// "}
              {metric.id}
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55 group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors">
              {metric.tag}
            </span>
          </div>

          <div
            className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--pm-val-light)] dark:text-[color:var(--pm-val-dark)] mb-2 leading-none"
            style={
              {
                "--pm-val-light": metric.lightAccent,
                "--pm-val-dark": metric.accent,
              } as CSSProperties
            }
          >
            <AnimatedProfileCounter
              from={metric.from}
              to={metric.to}
              prefix={metric.prefix}
              suffix={metric.suffix}
            />
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.16em] font-bold text-neutral-900 dark:text-white mb-1.5">
            {metric.label}
          </div>
          <p className="font-sans text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 leading-relaxed">
            {metric.detail}
          </p>
        </div>

        <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--pm-st-light)] dark:text-[color:var(--pm-st-dark)]"
            style={
              {
                "--pm-st-light": metric.lightAccent,
                "--pm-st-dark": metric.accent,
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

export default function TeamMemberProfile({
  member,
  image,
  bio,
}: {
  member: TeamMember;
  image: string;
  bio: string;
}) {
  const { openModal } = useProjectModal();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const meta = getTeamMemberVisuals(member);
  const nameParts = member.name.split(" ");
  const surname = nameParts.pop() ?? "";
  const givenNames = nameParts.join(" ");
  const firstName =
    nameParts[0] === "Md" && nameParts[1] ? nameParts[1] : nameParts[0] ?? member.name;

  // Separate optional opening quote from extended narrative paragraphs
  const rawExtendedBio = member.extendedBio ?? [];
  const quoteParagraph = rawExtendedBio[0]?.startsWith('"')
    ? rawExtendedBio[0].replace(/^"|"$/g, "")
    : null;
  const narrativeParagraphs = quoteParagraph
    ? rawExtendedBio.slice(1)
    : rawExtendedBio;

  const hasAchievements = Boolean(member.achievements?.length);
  const hasExperience = Boolean(member.experience?.length);
  const hasEducation = Boolean(member.education?.length);

  const rawEmail = member.socials?.email?.replace(/^mailto:/i, "") ?? null;

  const socialEntries = (
    Object.keys(socialLabels) as (keyof typeof socialLabels)[]
  ).flatMap((platform) => {
    const href = member.socials?.[platform];
    return href ? [{ platform, href }] : [];
  });

  const peerMembers = teamMembers.filter((m) => m.slug !== member.slug);

  function handleCopyEmail() {
    if (!rawEmail) return;
    navigator.clipboard.writeText(rawEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  }

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child overrides */}
      <div className="relative overflow-x-clip">
        {/* ============================================================
            1. CINEMATIC PROFILE HERO & TELEMETRY STRIP
            ============================================================ */}
        <section
          aria-labelledby="profile-name"
          className="relative w-full pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          {/* Architectural Grid + Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(99,36,252,0.16)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.22)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.10)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Top Navigation & Dossier Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <Link
                href="/team"
                className="group inline-flex min-h-11 items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs sm:text-[13px] uppercase tracking-[0.18em] text-neutral-700 dark:text-white/75 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
                />
                <span>Back to Squad</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-neutral-700 dark:text-white/65 font-semibold">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse"
                    style={{ backgroundColor: member.color }}
                  />
                  SQUAD DOSSIER // {member.id}
                </span>
                <span
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full border font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] font-semibold text-[color:var(--hero-b-light)] dark:text-[color:var(--hero-b-dark)]"
                  style={
                    {
                      backgroundColor: `${member.color}14`,
                      borderColor: `${member.color}38`,
                      "--hero-b-light": meta.lightAccent,
                      "--hero-b-dark": meta.darkAccent,
                    } as CSSProperties
                  }
                >
                  {meta.discipline}
                </span>
              </div>
            </div>

            {/* Flagship Profile Hero Panel */}
            <CardSpotlight
              color={member.color}
              elevation="subtle"
              className="rounded-3xl bg-white dark:bg-[#0A0A10] dark:bg-gradient-to-br dark:from-[#12121D] dark:via-[#0A0A10] dark:to-[#07070A] border border-black/10 dark:border-white/10 shadow-xl dark:shadow-2xl overflow-hidden mb-10 md:mb-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#6324FC] z-20"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
                {/* Left Portrait Column */}
                <div className="lg:col-span-5 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] overflow-hidden bg-neutral-100 dark:bg-[#111118]">
                  <Image
                    src={image}
                    alt={member.name}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className={`object-cover ${meta.portraitPosition} motion-safe:group-hover:scale-105 transition-transform duration-700`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Floating Index & Role Crest */}
                  <div className="absolute top-5 inset-x-5 flex items-center justify-between gap-2 z-10">
                    <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-[#060608]/80 backdrop-blur-md border border-black/10 dark:border-white/15 font-mono text-xs font-bold text-neutral-900 dark:text-white">
                      {"// "}
                      {member.id}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6324FC] text-[#FFFFFF] font-mono text-[11px] font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(99,36,252,0.45)]">
                      <Sparkles aria-hidden="true" className="w-3 h-3" />
                      {meta.badge}
                    </span>
                  </div>

                  {/* Floating Bottom Identity Bar (High Contrast Light & Dark) */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-black/65 backdrop-blur-md border border-black/10 dark:border-white/15 font-mono text-xs text-neutral-900 dark:text-neutral-100 shadow-sm">
                    <span className="truncate">{member.role}</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                      Active Principal
                    </span>
                  </div>
                </div>

                {/* Right Profile Details Column */}
                <div className="lg:col-span-7 p-6 sm:p-9 lg:p-12 flex flex-col justify-between gap-7">
                  <div className="space-y-5">
                    <p
                      className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] font-semibold text-[color:var(--role-light)] dark:text-[color:var(--role-dark)]"
                      style={
                        {
                          "--role-light": meta.lightAccent,
                          "--role-dark": meta.darkAccent,
                        } as CSSProperties
                      }
                    >
                      {member.role}
                    </p>

                    <h1
                      id="profile-name"
                      className="font-heading normal-case text-4xl sm:text-6xl lg:text-7xl leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                    >
                      {givenNames}{" "}
                      <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                        {surname}
                      </span>
                    </h1>

                    <p className="font-sans font-normal dark:font-light text-base sm:text-lg text-neutral-700 dark:text-white/75 leading-relaxed max-w-2xl">
                      {bio}
                    </p>

                    {/* Signature Quote Callout (when available) */}
                    {quoteParagraph && (
                      <blockquote className="rounded-2xl bg-[#F5F5F0] dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] border-l-4 border-l-[#6324FC] p-4 sm:p-5 flex items-start gap-3">
                        <Quote
                          aria-hidden="true"
                          className="w-5 h-5 text-[#6324FC] dark:text-[#A78BFA] shrink-0 mt-0.5"
                        />
                        <p className="font-heading normal-case italic text-base sm:text-lg text-neutral-900 dark:text-white/90 leading-snug">
                          &ldquo;{quoteParagraph}&rdquo;
                        </p>
                      </blockquote>
                    )}

                    {/* Core Tag Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {member.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs text-neutral-700 dark:text-white/80"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: member.color }}
                          />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct Actions + Socials + Copyable Email */}
                  <div className="pt-6 border-t border-black/10 dark:border-white/[0.08] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <ServiceAuditCta onClick={() => openModal()}>
                        Work with {firstName}
                      </ServiceAuditCta>

                      {socialEntries.length > 0 && (
                        <div
                          className="flex flex-wrap items-center gap-2"
                          role="group"
                          aria-label={`${member.name} social links`}
                        >
                          {socialEntries.map(({ platform, href }) => {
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
                                rel={
                                  platform === "email"
                                    ? undefined
                                    : "noopener noreferrer"
                                }
                                className="normal-case inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/80 hover:border-[#6324FC] hover:bg-[#6324FC] hover:text-white dark:hover:border-[#00E5FF] dark:hover:bg-[#6324FC]/25 dark:hover:text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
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
                      )}
                    </div>

                    {rawEmail && (
                      <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#F5F5F0] dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] max-w-full">
                        <Mail
                          aria-hidden="true"
                          className="w-4 h-4 text-[#6324FC] dark:text-[#A78BFA] shrink-0"
                        />
                        <a
                          href={`mailto:${rawEmail}`}
                          className="normal-case font-mono text-xs sm:text-[13px] text-neutral-800 dark:text-white/85 hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors truncate"
                        >
                          {rawEmail}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={
                            copiedEmail
                              ? "Email copied to clipboard"
                              : `Copy ${rawEmail} to clipboard`
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-[#0D0D14] border border-black/10 dark:border-white/10 font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:text-white/75 hover:border-[#6324FC] hover:text-[#6324FC] transition-colors cursor-pointer"
                        >
                          {copiedEmail ? (
                            <>
                              <Check
                                aria-hidden="true"
                                className="w-3 h-3 text-emerald-500"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy aria-hidden="true" className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <span className="sr-only" aria-live="polite">
                          {copiedEmail ? "Email copied to clipboard" : ""}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardSpotlight>

            {/* 4-Card Member Impact / Scope Telemetry Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {meta.metrics.map((metric, idx) => (
                <ProfileMetricCard key={metric.id} metric={metric} idx={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            2. ARCHITECTURAL NARRATIVE & AREAS OF EXPERTISE
            ============================================================ */}
        <section
          aria-labelledby="profile-focus"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Narrative Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold">
                    SPECIALIZATION // FOCUS
                  </span>
                </div>

                <h2
                  id="profile-focus"
                  className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  AREAS OF{" "}
                  <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    EXPERTISE.
                  </span>
                </h2>

                <div className="space-y-4 border-l-2 border-[#6324FC]/50 pl-5 sm:pl-6">
                  {narrativeParagraphs.length > 0 ? (
                    narrativeParagraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/75 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/75 leading-relaxed">
                      {meta.summary}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Expertise Bento Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {(member.expertise ?? member.tags).map((area, idx) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="h-full"
                  >
                    <CardSpotlight
                      color={member.color}
                      elevation="lift"
                      className="h-full rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-6 sm:p-7 shadow-sm dark:shadow-xl flex flex-col justify-between"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                      />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <span
                            className="font-mono text-xs font-bold tracking-widest text-[color:var(--exp-light)] dark:text-[color:var(--exp-dark)]"
                            style={
                              {
                                "--exp-light": meta.lightAccent,
                                "--exp-dark": meta.darkAccent,
                              } as CSSProperties
                            }
                          >
                            {"// 0"}
                            {idx + 1}
                          </span>
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{
                              backgroundColor: `${member.color}15`,
                              border: `1px solid ${member.color}30`,
                            }}
                          >
                            <Layers
                              aria-hidden="true"
                              className="w-4 h-4 text-[color:var(--exi-light)] dark:text-[color:var(--exi-dark)]"
                              style={
                                {
                                  "--exi-light": meta.lightAccent,
                                  "--exi-dark": meta.darkAccent,
                                } as CSSProperties
                              }
                            />
                          </div>
                        </div>

                        <h3 className="font-heading normal-case text-xl sm:text-2xl text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#C4B5FD] transition-colors leading-snug">
                          {area}
                        </h3>
                      </div>

                      <div className="relative z-10 mt-6 pt-3.5 border-t border-black/5 dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-white/45 uppercase tracking-wider">
                        <span>Core Capability</span>
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: member.color }}
                        />
                      </div>
                    </CardSpotlight>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            3. VERIFIED ACHIEVEMENTS & IMPACT (When Present)
            ============================================================ */}
        {hasAchievements && (
          <section
            aria-labelledby="profile-achievements"
            className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.06]"
          >
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                    <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                      <Trophy
                        aria-hidden="true"
                        className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                      />
                      TRACK RECORD // VERIFIED OUTCOMES
                    </span>
                  </div>

                  <h2
                    id="profile-achievements"
                    className="font-heading text-4xl sm:text-5xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                  >
                    MEASURABLE{" "}
                    <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                      IMPACT.
                    </span>
                  </h2>
                </div>

                <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/70 max-w-md leading-relaxed border-l-2 border-[#6324FC]/60 pl-5">
                  Documented delivery outcomes across enterprise architecture,
                  organic search scaling, and platform reliability.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {member.achievements?.map((achievement, idx) => (
                  <motion.div
                    key={achievement}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="h-full"
                  >
                    <CardSpotlight
                      color={idx % 2 === 0 ? member.color : "#00E5FF"}
                      elevation="lift"
                      className="h-full rounded-3xl bg-white dark:bg-[#0B0B11] border border-black/10 dark:border-white/[0.08] p-7 sm:p-8 shadow-md dark:shadow-2xl flex flex-col justify-between"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
                      />

                      <div className="relative z-10 flex items-start gap-4">
                        <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-5 h-5 text-emerald-600 dark:text-emerald-400"
                          />
                        </div>
                        <div className="space-y-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500 dark:text-white/45 block">
                            IMPACT // 0{idx + 1}
                          </span>
                          <p className="font-heading normal-case text-lg sm:text-xl text-neutral-900 dark:text-white leading-snug">
                            {achievement}
                          </p>
                        </div>
                      </div>
                    </CardSpotlight>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            4. PROFESSIONAL EXPERIENCE TIMELINE (When Present)
            ============================================================ */}
        {hasExperience && (
          <section
            aria-labelledby="profile-experience"
            className="relative w-full py-20 md:py-28 bg-[#EEECEA]/70 dark:bg-[#050507] border-b border-black/10 dark:border-white/[0.06]"
          >
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                    <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                      <Briefcase aria-hidden="true" className="w-3.5 h-3.5" />
                      CAREER TRACK
                    </span>
                  </div>

                  <h2
                    id="profile-experience"
                    className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white"
                  >
                    PROFESSIONAL{" "}
                    <span className="italic text-[#6324FC]">EXPERIENCE.</span>
                  </h2>

                  <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/70 leading-relaxed border-l-2 border-[#6324FC]/50 pl-5">
                    Leadership and hands-on engineering roles across global
                    digital agencies, enterprise platforms, and technical SEO
                    operations.
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  {member.experience?.map((entry, idx) => {
                    const isCurrent = entry.duration
                      .toLowerCase()
                      .includes("present");

                    return (
                      <motion.div
                        key={`${entry.company}-${entry.role}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: idx * 0.06 }}
                      >
                        <CardSpotlight
                          color={member.color}
                          elevation="subtle"
                          className="rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-6 sm:p-8 shadow-md dark:shadow-xl"
                        >
                          <div className="relative z-10 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span
                                className="font-mono text-xs uppercase tracking-[0.18em] font-semibold text-[color:var(--exp-d-light)] dark:text-[color:var(--exp-d-dark)]"
                                style={
                                  {
                                    "--exp-d-light": meta.lightAccent,
                                    "--exp-d-dark": meta.darkAccent,
                                  } as CSSProperties
                                }
                              >
                                {entry.duration}
                              </span>

                              {isCurrent && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                                  Current Role
                                </span>
                              )}
                            </div>

                            <div>
                              <h3 className="font-heading normal-case text-2xl sm:text-3xl text-neutral-900 dark:text-white leading-tight mb-1.5">
                                {entry.role}
                              </h3>
                              <div className="inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/60">
                                <Building2
                                  aria-hidden="true"
                                  className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#A78BFA]"
                                />
                                <span>{entry.company}</span>
                              </div>
                            </div>

                            {entry.description && (
                              <p className="font-sans font-normal dark:font-light text-sm sm:text-[15px] text-neutral-600 dark:text-white/70 leading-relaxed pt-3 border-t border-black/5 dark:border-white/[0.06]">
                                {entry.description}
                              </p>
                            )}
                          </div>
                        </CardSpotlight>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            5. ACADEMIC BACKGROUND / EDUCATION (When Present)
            ============================================================ */}
        {hasEducation && (
          <section
            aria-labelledby="profile-education"
            className="relative w-full py-20 md:py-24 border-b border-black/10 dark:border-white/[0.06]"
          >
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                  <GraduationCap aria-hidden="true" className="w-4 h-4" />
                  CREDENTIALS // EDUCATION
                </span>
              </div>

              <h2
                id="profile-education"
                className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-10 md:mb-12"
              >
                ACADEMIC{" "}
                <span className="italic text-[#6324FC]">BACKGROUND.</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {member.education?.map((entry) => (
                  <CardSpotlight
                    key={entry.degree}
                    color={member.color}
                    elevation="subtle"
                    className="rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] p-7 sm:p-8 shadow-sm dark:shadow-xl"
                  >
                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="font-mono text-xs uppercase tracking-[0.18em] font-semibold text-[color:var(--edu-light)] dark:text-[color:var(--edu-dark)]"
                          style={
                            {
                              "--edu-light": meta.lightAccent,
                              "--edu-dark": meta.darkAccent,
                            } as CSSProperties
                          }
                        >
                          {entry.year}
                        </span>
                        <GraduationCap
                          aria-hidden="true"
                          className="w-5 h-5 text-[#6324FC] dark:text-[#A78BFA]"
                        />
                      </div>

                      <h3 className="font-heading normal-case text-xl sm:text-2xl text-neutral-900 dark:text-white leading-snug">
                        {entry.degree}
                      </h3>
                      <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/65">
                        {entry.institution}
                      </p>
                    </div>
                  </CardSpotlight>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            6. MEET THE REST OF THE SQUAD (Peer Discovery Grid)
            ============================================================ */}
        <section
          aria-labelledby="more-squad-heading"
          className="relative w-full py-20 md:py-28 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-12">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
                  <span className="font-mono text-xs sm:text-[13px] tracking-[0.35em] text-[#5220C6] dark:text-[#A78BFA] uppercase font-semibold flex items-center gap-2">
                    <Users aria-hidden="true" className="w-3.5 h-3.5" />
                    CONTINUE EXPLORING // THE COLLECTIVE
                  </span>
                </div>

                <h2
                  id="more-squad-heading"
                  className="font-heading text-3xl sm:text-5xl leading-[0.9] tracking-tighter uppercase text-neutral-900 dark:text-white"
                >
                  MEET THE REST OF{" "}
                  <span className="italic text-[#6324FC]">THE SQUAD.</span>
                </h2>
              </div>

              <Link
                href="/team"
                className="inline-flex min-h-11 w-fit items-center gap-2 border-b border-neutral-900 dark:border-white pb-1.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:text-[#6324FC] hover:border-[#6324FC] dark:hover:text-[#00E5FF] dark:hover:border-[#00E5FF] transition-colors"
              >
                <span>All Team Members</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {peerMembers.map((peer) => {
                const peerMeta = getTeamMemberVisuals(peer);
                return (
                  <Link
                    key={peer.id}
                    href={`/team/${peer.slug}`}
                    className="group block normal-case rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
                  >
                    <CardSpotlight
                      color={peer.color}
                      elevation="lift"
                      className="h-full rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/[0.08] overflow-hidden shadow-sm dark:shadow-xl flex flex-col"
                    >
                      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-neutral-100 dark:bg-[#111118]">
                        <Image
                          src={peerMeta.portrait}
                          alt={peer.name}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                          className={`object-cover ${peerMeta.portraitPosition} grayscale-[65%] group-hover:grayscale-0 motion-safe:group-hover:scale-105 transition-all duration-700`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity" />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#060608]/80 backdrop-blur-md border border-black/10 dark:border-white/15 font-mono text-[10px] font-bold text-neutral-900 dark:text-white">
                          {"// "}
                          {peer.id}
                        </span>
                        <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-[#060608]/85 border border-black/10 dark:border-white/15 flex items-center justify-center text-neutral-900 dark:text-white group-hover:bg-[#6324FC] group-hover:text-white group-hover:border-[#6324FC] transition-colors">
                          <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                        </span>
                      </div>

                      <div className="relative z-10 p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div
                            className="font-mono text-[11px] uppercase tracking-wider font-semibold mb-1 text-[color:var(--pr-light)] dark:text-[color:var(--pr-dark)]"
                            style={
                              {
                                "--pr-light": peerMeta.lightAccent,
                                "--pr-dark": peerMeta.darkAccent,
                              } as CSSProperties
                            }
                          >
                            {peer.role}
                          </div>
                          <h3 className="font-heading normal-case text-xl text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-[#C4B5FD] transition-colors leading-snug">
                            {peer.name}
                          </h3>
                        </div>

                        <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                          {peer.tags.slice(0, 2).map((tag) => (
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
            7. CLOSING CONVERSION CTA
            ============================================================ */}
        <section
          aria-labelledby="profile-contact"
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
              <span>DIRECT PRINCIPAL ACCESS // START YOUR BUILD</span>
            </div>

            <h2
              id="profile-contact"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              HAVE A PROJECT{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                IN
              </span>
              <br />
              <span className="stroke-text opacity-95">MIND?</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Partner directly with {firstName} and the Injaazh Global squad to
              architect fast Next.js platforms, scale technical SEO, and build
              lasting digital momentum.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta href="/contact">
                Start a Conversation
              </ServiceAuditCta>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Our Work</span>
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
                Mutual NDA Available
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
                100% In-House Delivery
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
