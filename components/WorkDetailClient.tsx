"use client";

import { useRef, useEffect, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Zap,
  Target,
  TrendingUp,
  Cpu,
  Globe,
  Code,
  MessageSquare,
  Quote,
  MoveRight,
  Hash,
  Calendar,
  User,
  Database,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
  Monitor,
  Smartphone,
  ChevronDown,
  Clock,
  Activity,
  HelpCircle,
  Award,
} from "lucide-react";
import { ProjectDetail, catalogProjects, projectsData as defaultProjects } from "@/lib/projectsData";

import { CardSpotlight } from "./ui/CardSpotlight";

const controlFocus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] motion-reduce:transition-none";

const iconMap: Record<string, typeof Zap> = {
  Hash,
  User,
  Zap,
  TrendingUp,
  Calendar,
  Target,
  Code,
  Database,
  Globe,
  Cpu,
  MessageSquare,
};

function NumberTicker({
  value,
  suffix = "",
  prefix = "",
}: {
  value: string;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const numericValue = Number(value.replaceAll(",", ""));
  const decimals = value.split(".")[1]?.length ?? 0;
  const animatable = /^-?[\d,]+(?:\.\d+)?$/.test(value) && Number.isFinite(numericValue);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!visible || reducedMotion || !animatable) return;
    const animation = animate(0, numericValue, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: setFrame,
    });
    return () => animation.stop();
  }, [animatable, numericValue, reducedMotion, visible]);

  const display = reducedMotion || !animatable || frame === numericValue
    ? value
    : frame.toFixed(decimals);

  return (
    <span ref={ref} className="font-heading tabular-nums">
      <span className="sr-only">{prefix}{value}{suffix}</span>
      <span aria-hidden="true">{prefix}{display}{suffix}</span>
    </span>
  );
}

export function ArchiveLink({ accentColor, href }: { accentColor: string; href: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-[#0E0E14]/90 border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 hover:bg-neutral-50 dark:hover:bg-white/10 transition-all duration-300 shadow-sm dark:shadow-md backdrop-blur-xl ${controlFocus}`}
      style={{ borderColor: `${accentColor}40` }}
    >
      <div
        className="p-1 rounded-full transition-transform duration-300 group-hover:-translate-x-1"
        style={{ backgroundColor: `${accentColor}25` }}
      >
        <ArrowLeft className="w-3.5 h-3.5 text-neutral-800 dark:text-white" />
      </div>
      <span className="font-mono text-[14px] tracking-wider uppercase text-neutral-700 dark:text-white/80 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors duration-300">
        Back to Archive
      </span>
    </Link>
  );
}

const caseStudyGutter = "px-6 lg:px-[max(3rem,calc((100%_-_1400px)/2_+_3rem))]";

interface WorkDetailClientProps {
  project: ProjectDetail;
  archiveHref: string;
  allProjects?: Record<string, ProjectDetail>;
}

export default function WorkDetailClient({
  project,
  allProjects = defaultProjects,
  archiveHref,
}: WorkDetailClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const showcaseDesktopRef = useRef<HTMLDivElement>(null);
  const [activeDeviceView, setActiveDeviceView] = useState<"desktop" | "mobile">("desktop");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Hero Parallax & Fade
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.1]);
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 1.05]);

  // Mockup Parallax shifts
  const mockupY1 = useTransform(scrollYProgress, [0.35, 0.85], [30, -30]);
  const mockupY2 = useTransform(scrollYProgress, [0.35, 0.85], [80, -80]);

  const nextCatalogProject = catalogProjects.find(
    (p) =>
      p.slug.toLowerCase() === project.next?.id?.toLowerCase() ||
      p.id === project.next?.id
  );

  const nextProject =
    (project.next &&
      (allProjects[project.next.id] ||
        Object.values(allProjects).find(
          (p) => p.slug.toLowerCase() === project.next.id.toLowerCase()
        ))) ||
    defaultProjects[project.next?.id] ||
    (nextCatalogProject
      ? {
        title: nextCatalogProject.title,
        slug: nextCatalogProject.slug,
        accent: nextCatalogProject.accent || "#6324FC",
        category: nextCatalogProject.category,
      }
      : null) ||
    project;

  const accentColor = project.accent || "#6324FC";
  const accentText = project.lightAccent ? `light-dark(${project.lightAccent}, ${accentColor})` : accentColor;
  const activePreviewStyle = project.accentForeground ? { backgroundColor: accentColor, color: project.accentForeground } : undefined;
  const secondaryAccent = project.secondaryAccent || "#00E5FF";

  const mobileImageSrc = project.mobileImg;
  const desktopCaptureScrolls = project.desktopCapture?.scroll !== false;
  const desktopCaptureIsWide = project.desktopCapture && project.desktopCapture.width / project.desktopCapture.height > 16 / 10;
  const staticDesktopImageClass = desktopCaptureIsWide && project.desktopCapture?.fit !== "contain" ? "h-full w-full object-cover object-center" : "h-full w-full object-contain";
  const desktopCaptureFrame = (scrolls: boolean) => ({
    className: `relative z-10 aspect-[16/10] w-full rounded-b-xl ${scrolls ? 'overflow-x-hidden overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary' : 'overflow-hidden bg-neutral-100 dark:bg-neutral-950'}`,
    role: scrolls ? 'region' : undefined,
    tabIndex: scrolls ? 0 : undefined,
    'aria-label': scrolls ? 'Full desktop screenshot, scroll to explore' : undefined,
  });
  const fullDesktopCapture = project.desktopCapture?.fullPage;
  const showcaseScrolls = fullDesktopCapture ? fullDesktopCapture.scroll !== false : desktopCaptureScrolls;

  useEffect(() => {
    const frame = showcaseDesktopRef.current;
    if (!showcaseScrolls || !frame) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const pixelsPerSecond = 140;
    let animation = 0;
    let previousTime = 0;
    let position = frame.scrollTop;
    let stopped = false;

    const pause = () => {
      cancelAnimationFrame(animation);
      animation = 0;
      previousTime = 0;
    };

    const stop = () => {
      stopped = true;
      pause();
    };

    const scroll = (time: number) => {
      if (frame.contains(document.activeElement)) {
        stop();
        return;
      }
      const bottom = frame.scrollHeight - frame.clientHeight;
      if (previousTime) {
        position = Math.min(bottom, position + pixelsPerSecond * Math.min(time - previousTime, 50) / 1000);
        frame.scrollTo({ top: position, behavior: "instant" });
      }
      previousTime = time;
      if (position >= bottom) stop();
      else animation = requestAnimationFrame(scroll);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) {
        pause();
      } else if (!stopped && !animation && !frame.contains(document.activeElement)) {
        animation = requestAnimationFrame(scroll);
      }
    }, { threshold: 0.5 });

    observer.observe(frame);
    frame.addEventListener("wheel", stop, { passive: true });
    frame.addEventListener("pointerdown", stop);
    frame.addEventListener("touchstart", stop, { passive: true });
    frame.addEventListener("focusin", stop);
    reducedMotion.addEventListener("change", stop);

    return () => {
      pause();
      observer.disconnect();
      frame.removeEventListener("wheel", stop);
      frame.removeEventListener("pointerdown", stop);
      frame.removeEventListener("touchstart", stop);
      frame.removeEventListener("focusin", stop);
      reducedMotion.removeEventListener("change", stop);
    };
  }, [project.slug, showcaseScrolls]);
  const mobileCrop = project.mobileCrop;
  const mobileAspectRatio = mobileCrop ? `${mobileCrop.width} / ${mobileCrop.height}` : undefined;
  const mobileImageStyle = mobileCrop?.position ? { objectFit: "cover" as const, objectPosition: mobileCrop.position } : undefined;
  const isFullShowcase = mobileImageSrc?.toLowerCase().includes("showcase") ?? false;

  return (
    <main
      ref={containerRef}
      className="bg-[#F5F5F0] dark:bg-[#060608] min-h-screen text-neutral-900 dark:text-white relative overflow-x-hidden selection:bg-[#6324FC] selection:text-white"
    >
      {/* Ambient Radial Mesh Lighting */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] pointer-events-none opacity-20 blur-[170px] rounded-full z-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, ${accentColor} 0%, ${secondaryAccent} 40%, transparent 80%)`,
        }}
      />

      {/* ─────────────────────────────────────────────────────────────
          1. CINEMATIC HERO SECTION
      ───────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] pt-32 md:pt-40 pb-20 w-full flex flex-col items-center justify-center overflow-hidden border-b border-black/5 dark:border-white/5"
      >
        <div className={`w-full relative z-10 ${caseStudyGutter}`}>

          {/* Breadcrumb Navigation & Status Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              {/* Back to Archive Button */}
              <ArchiveLink accentColor={accentColor} href={archiveHref} />

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/10 backdrop-blur-md shadow-xs dark:shadow-none">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: accentColor, boxShadow: `0 0 12px ${accentColor}` }}
                />
                <span className="font-mono text-[14px] tracking-[0.25em] uppercase text-neutral-600 dark:text-white/70">
                  CASE STUDY // 0x{project.id}
                </span>
                <span className="text-black/20 dark:text-white/20">|</span>
                <span className="font-mono text-[14px] tracking-wider uppercase font-semibold" style={{ color: accentText }}>
                  {project.category}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono text-[14px] tracking-widest text-neutral-500 dark:text-white/40">
              <span>{project.client}</span>
              <span>•</span>
              <span>{project.year}</span>
            </div>
          </motion.div>

          {/* Project Title & Subtitle */}
          <div className="space-y-6 mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-9xl leading-[0.88] tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white"
            >
              {project.title.split(" ")[0]}{" "}
              <span
                className="italic font-light stroke-text"
                style={{
                  color: "transparent",
                  WebkitTextStroke: `1.5px ${accentText}`,
                }}
              >
                {project.title.split(" ").slice(1).join(" ") || "ARCHITECTURE"}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans font-light text-lg sm:text-xl md:text-2xl text-neutral-600 dark:text-white/60 max-w-4xl leading-relaxed"
            >
              {project.subtitle}
            </motion.p>
          </div>

          {/* Meta Ribbon & Primary Live CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10"
          >
            {/* Tag Pills */}
            <div className="flex flex-wrap gap-2.5 items-center">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full text-[14px] font-mono tracking-wider bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/80 hover:border-black/30 dark:hover:border-white/30 transition-colors shadow-xs dark:shadow-none"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Launch Live Project Button */}
            {project.link && (
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-heading text-[14px] tracking-[0.2em] uppercase text-white overflow-hidden transition-all duration-500 shadow-xl motion-safe:hover:scale-105 ${controlFocus}`}
                style={{
                  background: `linear-gradient(135deg, ${accentColor}, ${secondaryAccent})`,
                  color: project.accentForeground,
                  boxShadow: `0 0 35px -5px ${accentColor}80`,
                }}
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  {project.linkLabel ?? "Launch Live Project"}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            )}
          </motion.div>

          {/* ─────────────────────────────────────────────────────────────
              INTERACTIVE SAFARI BROWSER FRAME
          ───────────────────────────────────────────────────────────── */}
          <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="relative mt-12 w-full">
            <div className="mb-3 flex justify-end">
              {/* Device Preview Switcher */}
              <div
                role="group"
                aria-label="Device preview mode"
                className="flex shrink-0 items-center gap-1.5 bg-neutral-100 dark:bg-black/30 p-1 rounded-lg border border-black/5 dark:border-white/5"
              >
                <button
                  type="button"
                  onClick={() => setActiveDeviceView("desktop")}
                  aria-label="Desktop preview mode"
                  aria-controls="case-study-device-preview"
                  aria-pressed={activeDeviceView === "desktop"}
                  style={activeDeviceView === "desktop" ? activePreviewStyle : undefined}
                  className={`${controlFocus} grid min-h-11 min-w-11 place-items-center rounded transition-colors ${activeDeviceView === "desktop"
                    ? "bg-[#6324FC] text-white shadow-xs"
                    : "text-neutral-500 dark:text-white/40 hover:text-neutral-900 dark:hover:text-white"
                    }`}
                  title="Desktop View"
                >
                  <Monitor className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDeviceView("mobile")}
                  aria-label="Mobile preview mode"
                  aria-controls="case-study-device-preview"
                  aria-pressed={activeDeviceView === "mobile"}
                  style={activeDeviceView === "mobile" ? activePreviewStyle : undefined}
                  className={`${controlFocus} grid min-h-11 min-w-11 place-items-center rounded transition-colors ${activeDeviceView === "mobile"
                    ? "bg-[#6324FC] text-white shadow-xs"
                    : "text-neutral-500 dark:text-white/40 hover:text-neutral-900 dark:hover:text-white"
                    }`}
                  title="Mobile View"
                >
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div id="case-study-device-preview">
              <AnimatePresence mode="wait" initial={false}>
                {activeDeviceView === "desktop" ? (
                  <motion.div
                    key="desktop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-full rounded-2xl md:rounded-3xl p-2 md:p-3 bg-white dark:bg-[#12121A]/80 border border-black/10 dark:border-white/10 backdrop-blur-2xl shadow-xl dark:shadow-[0_10px_10px_rgba(0,0,0,0.2)] overflow-hidden"
                  >
                    {/* Ambient Behind Glow */}
                    <div
                      className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-40"
                      style={{ backgroundColor: accentColor }}
                    />
                    <div
                      className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-30"
                      style={{ backgroundColor: secondaryAccent }}
                    />
                    {/* Safari Chrome Header */}
                    <div className="relative z-10 flex min-h-12 items-center px-4 py-3 sm:grid sm:grid-cols-[1fr_minmax(0,20rem)_1fr] border-b border-black/10 dark:border-white/10 bg-[#F5F5F8] dark:bg-[#0A0A10]/90 rounded-t-xl">
                      {/* Traffic Light Dots */}
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/20" />
                        <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/20" />
                        <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/20" />
                      </div>

                      {/* Fake Address Bar */}
                      <div className="hidden min-w-0 shrink sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-black/10 dark:border-white/5 font-mono text-[14px] text-neutral-600 dark:text-white/50 w-full justify-center shadow-xs">
                        <span className="text-emerald-500 dark:text-emerald-400">🔒</span>
                        <span className="truncate">
                          {project.link ? (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                              {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                            </a>
                          ) : `injaazh.com/work/${project.slug}`}
                        </span>
                      </div>
                    </div>
                    {project.desktopCapture ? (
                      <div {...desktopCaptureFrame(desktopCaptureScrolls)}>
                        <Image
                          src={project.img}
                          alt={`${project.title} ${desktopCaptureScrolls ? "full desktop page" : "desktop screenshot"}`}
                          width={project.desktopCapture.width}
                          height={project.desktopCapture.height}
                          sizes="(min-width: 1024px) 90vw, 100vw"
                          className={desktopCaptureScrolls ? "h-auto w-full" : staticDesktopImageClass}
                        />
                      </div>
                    ) : (
                      <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-b-xl bg-[#08080C] md:aspect-[16/9]">
                        <Image
                          src={project.img}
                          alt={`${project.title} Interface`}
                          fill
                          sizes="(min-width: 1024px) 90vw, 100vw"
                          className="object-cover object-top"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="mobile"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex w-full justify-center px-2 py-4 sm:py-6"
                  >
                    {!mobileImageSrc ? (
                      <p role="status" className="py-12 text-center font-mono text-sm text-neutral-600 dark:text-white/70">
                        Mobile screenshot unavailable.
                      </p>
                    ) : isFullShowcase ? (
                      <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[2/3] rounded-[2.5rem] border border-white/20 overflow-hidden bg-black">
                        <Image
                          src={mobileImageSrc}
                          alt={`${project.title} Mobile Showcase`}
                          fill
                          sizes="(min-width: 640px) 380px, 90vw"
                          className="object-contain object-center"
                          priority
                        />
                      </div>
                    ) : (
                      <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/19] rounded-[2.5rem] border-[6px] border-[#222230] overflow-hidden shadow-2xl bg-black" style={{ aspectRatio: mobileAspectRatio }}>
                        {!mobileCrop && <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#222230] rounded-full z-20" />}
                        <Image
                          src={mobileImageSrc}
                          alt={`${project.title} Mobile Interface`}
                          fill
                          sizes="(min-width: 640px) 320px, 85vw"
                          className="object-contain object-top"
                          style={mobileImageStyle}
                        />
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. EXECUTIVE IMPACT BENTO GRID (KPI STATS)
      ───────────────────────────────────────────────────────────── */}
      <section className={`relative z-20 py-20 border-b border-black/5 dark:border-white/5 ${caseStudyGutter}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50 mb-3">
              <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
              Measurable Outcomes
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
              RESULTS THAT <span style={{ color: accentText }}>MOVE THE NEEDLE.</span>
            </h2>
          </div>
          <p className="font-sans font-light text-neutral-600 dark:text-white/50 max-w-sm text-sm md:text-base">
            Every architectural decision was measured against commercial conversion and latency benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {project.metrics.map((m, i) => {
            const IconComponent = (m.iconType && iconMap[m.iconType]) || Zap;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="h-full">
                <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle" className="h-full relative flex flex-col justify-between min-h-[220px] p-5 sm:min-h-[260px] sm:p-8 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl shadow-lg dark:shadow-xl overflow-hidden">

                  {/* Top Row: Icon + Index */}
                  <div className="flex items-center justify-between relative z-10">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center bg-neutral-100 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 transition-transform duration-500 motion-safe:group-hover:scale-110"
                      style={{ color: accentText }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[14px] tracking-widest text-neutral-400 dark:text-white/30">
                      0{i + 1}
                    </span>
                  </div>

                  {/* Bottom Row: Number & Label */}
                  <div className="relative z-10 pt-8 space-y-2">
                    <div className="font-heading text-[clamp(2.25rem,10vw,3rem)] sm:text-5xl 2xl:text-6xl tracking-tighter leading-none [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
                      <span
                        className="inline-block max-w-full"
                        style={{
                          background: `linear-gradient(135deg, var(--text-primary) 30%, ${accentText} 100%)`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        <NumberTicker value={m.val} suffix={m.suffix} prefix={m.prefix} />
                      </span>
                    </div>
                    <div className="font-mono text-[14px] tracking-widest text-neutral-500 dark:text-white/50 uppercase">
                      {m.label}
                    </div>
                  </div>
                </CardSpotlight>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. STRATEGIC NARRATIVE & BACKGROUND
      ───────────────────────────────────────────────────────────── */}
      <section className={`py-24 border-b border-black/5 dark:border-white/5 ${caseStudyGutter}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Context Sidebar (Sticky on Desktop) */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-36">

            {/* Meta Card */}
            <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle" className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl space-y-6 shadow-lg dark:shadow-xl">
              <div className="flex items-center gap-2 font-mono text-[14px] tracking-widest uppercase text-neutral-500 dark:text-white/50">
                <Sparkles className="w-3.5 h-3.5" style={{ color: accentText }} />
                Project Intelligence
              </div>

              <div className="space-y-4 divide-y divide-black/5 dark:divide-white/5 font-mono text-xs">
                <div className="flex justify-between gap-3 pt-2">
                  <span className="text-neutral-500 dark:text-white/40 uppercase">Client</span>
                  <span className="min-w-0 break-words text-right text-neutral-900 dark:text-white font-medium">{project.client}</span>
                </div>
                <div className="flex justify-between pt-3">
                  <span className="text-neutral-500 dark:text-white/40 uppercase">Timeline</span>
                  <span className="text-neutral-900 dark:text-white font-medium">{project.year}</span>
                </div>
                <div className="flex justify-between pt-3">
                  <span className="text-neutral-500 dark:text-white/40 uppercase">Domain</span>
                  <span className="text-neutral-900 dark:text-white font-medium">{project.category}</span>
                </div>
                <div className="flex justify-between pt-3">
                  <span className="text-neutral-500 dark:text-white/40 uppercase">Architect</span>
                  <span className="text-neutral-900 dark:text-white font-medium">INJAAZH Global</span>
                </div>
              </div>
            </CardSpotlight>

            {/* Scope & Deliverables Checklist */}
            <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle" className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl space-y-4 shadow-lg dark:shadow-xl">
              <div className="flex items-center gap-2 font-mono text-[14px] tracking-widest uppercase text-neutral-500 dark:text-white/50 mb-2">
                <Layers className="w-3.5 h-3.5" style={{ color: accentText }} />
                Delivered Engineering
              </div>

              <ul className="space-y-3 font-sans text-sm text-neutral-700 dark:text-white/70">
                {(project.deliverables || [
                  "Sub-second Edge Deployment",
                  "High-Converting UI/UX System",
                  "Technical SEO & Schema Integration",
                  "Cross-Device Responsive Architecture",
                ]).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: accentText }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardSpotlight>

            {/* Interactive Tech Stack */}
            <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle" className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl space-y-4 shadow-lg dark:shadow-xl">
              <div className="flex items-center gap-2 font-mono text-[14px] tracking-widest uppercase text-neutral-500 dark:text-white/50 mb-2">
                <Cpu className="w-3.5 h-3.5" style={{ color: accentText }} />
                Technology Stack
              </div>

              <div className="flex flex-wrap gap-2.5">
                {project.tech.map((t, idx) => {
                  const TechIcon = (t.iconType && iconMap[t.iconType]) || Code;
                  return (
                    <div
                      key={idx}
                      className="flex min-w-0 max-w-full items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-100 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 hover:border-black/20 dark:hover:border-white/30 transition-colors group cursor-default shadow-2xs dark:shadow-none"
                    >
                      <TechIcon className="w-3.5 h-3.5 shrink-0 text-neutral-500 dark:text-white/40 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                      <span className="min-w-0 font-mono text-[14px] text-neutral-800 [overflow-wrap:anywhere] dark:text-white/80">{t.name}</span>
                    </div>
                  );
                })}
              </div>
            </CardSpotlight>

          </div>

          {/* Right Column: Narrative Storyline */}
          <div className="lg:col-span-8 space-y-12">

            {/* Project Overview */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50">
                <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
                Executive Summary
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white leading-[0.9]">
                ARCHITECTING FOR <span style={{ color: accentText }}>SUPREMACY.</span>
              </h2>
              <p className="font-sans font-light text-xl md:text-2xl text-neutral-600 dark:text-white/70 leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Client Background & Industry Environment */}
            {project.background && (
              <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle" className="p-5 sm:p-8 md:p-10 rounded-3xl bg-white dark:bg-[#0D0D14]/70 border border-black/10 dark:border-white/5 backdrop-blur-xl space-y-4 shadow-md dark:shadow-none">
                <div className="flex items-center gap-2 font-mono text-[14px] tracking-widest uppercase text-neutral-500 dark:text-white/50">
                  <Award className="w-4 h-4" style={{ color: accentText }} />
                  Strategic Context & Market Landscape
                </div>
                <h3 className="font-heading text-2xl uppercase tracking-tight text-neutral-900 dark:text-white">
                  The Commercial Imperative
                </h3>
                <p className="font-sans font-light text-base md:text-lg text-neutral-600 dark:text-white/70 leading-relaxed">
                  {project.background}
                </p>
              </CardSpotlight>
            )}

            {/* The Friction vs The Solution Bento Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">

              {/* Challenge Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="h-full">
                <CardSpotlight showBrackets={false} color="#ef4444" elevation="subtle" className="h-full p-5 sm:p-8 md:p-10 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-red-500/20 backdrop-blur-xl relative overflow-hidden space-y-4 shadow-md dark:shadow-xl">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 dark:text-red-400">
                    <Target className="w-5 h-5" />
                  </div>
                  <div className="font-mono text-[14px] tracking-widest uppercase text-red-500 dark:text-red-400 font-semibold">
                    The Friction & Bottlenecks
                  </div>
                  <h3 className="font-heading text-2xl uppercase tracking-tight text-neutral-900 dark:text-white">
                    Why Legacy Methods Failed
                  </h3>
                  <p className="font-sans font-light text-base text-neutral-600 dark:text-white/60 leading-relaxed">
                    {project.problem}
                  </p>
                </CardSpotlight>
              </motion.div>

              {/* Solution Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="h-full">
                <CardSpotlight showBrackets={false} color="#10b981" elevation="subtle" className="h-full p-5 sm:p-8 md:p-10 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-emerald-500/20 backdrop-blur-xl relative overflow-hidden space-y-4 shadow-md dark:shadow-xl">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="font-mono text-[14px] tracking-widest uppercase text-emerald-600 dark:text-emerald-400 font-semibold">
                    The Engineering Breakthrough
                  </div>
                  <h3 className="font-heading text-2xl uppercase tracking-tight text-neutral-900 dark:text-white">
                    How INJAAZH Engineered Success
                  </h3>
                  <p className="font-sans font-light text-base text-neutral-600 dark:text-white/60 leading-relaxed">
                    {project.solution}
                  </p>
                </CardSpotlight>
              </motion.div>

            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. FOUR-PHASE ENGINEERING EXECUTION ROADMAP
      ───────────────────────────────────────────────────────────── */}
      {project.roadmap && project.roadmap.length > 0 && (
        <section className={`py-24 border-b border-black/5 dark:border-white/5 ${caseStudyGutter}`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50 mb-3">
                <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
                Methodology & Timeline
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
                THE 4-PHASE <span style={{ color: accentText }}>EXECUTION BLUEPRINT.</span>
              </h2>
            </div>
            <p className="font-sans font-light text-neutral-600 dark:text-white/50 max-w-sm text-sm md:text-base">
              A structured, sprint-based approach from technical discovery to production-ready global deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {project.roadmap.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="h-full">
                <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle" className="h-full p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl flex flex-col justify-between space-y-6 shadow-lg dark:shadow-xl">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className="px-3 py-1 rounded-full text-[14px] font-mono tracking-wider uppercase font-bold"
                        style={{ backgroundColor: `${accentColor}20`, color: accentText }}
                      >
                        {step.phase}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono text-[12px] text-neutral-500 dark:text-white/40">
                        <Clock className="w-3 h-3" />
                        <span>{step.duration}</span>
                      </div>
                    </div>

                    <h3 className="font-heading text-xl uppercase tracking-tight text-neutral-900 dark:text-white">
                      {step.title}
                    </h3>

                    <p className="font-sans font-light text-[14px] text-neutral-600 dark:text-white/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/5 dark:border-white/5 space-y-2">
                    <div className="font-mono text-[12px] tracking-wider uppercase text-neutral-500 dark:text-white/40 mb-2">
                      Milestone Deliverables:
                    </div>
                    {step.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 font-mono text-[14px] text-neutral-700 dark:text-white/80">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </CardSpotlight>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          5. BEFORE VS AFTER AUDIT BENCHMARKS (MEASURABLE ROI)
      ───────────────────────────────────────────────────────────── */}
      {project.beforeAfter && project.beforeAfter.length > 0 && (
        <section className={`py-24 border-b border-black/5 dark:border-white/5 ${caseStudyGutter}`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50 mb-3">
                <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
                Technical Proof & Audit
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
                BEFORE VS AFTER <span style={{ color: accentText }}>PERFORMANCE MATRIX.</span>
              </h2>
            </div>
            <p className="font-sans font-light text-neutral-600 dark:text-white/50 max-w-sm text-sm md:text-base">
              Hard data extracted from Google Lighthouse, Cloudflare analytics, and conversion telemetry.
            </p>
          </div>

          <CardSpotlight showBrackets={false} color={accentColor} className="overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D14]/90 backdrop-blur-xl shadow-lg dark:shadow-2xl">
            <div aria-hidden="true" className="hidden gap-6 border-b border-black/10 bg-[#F5F5F8] px-8 py-5 font-mono text-sm uppercase tracking-wider text-neutral-500 dark:border-white/10 dark:bg-[#08080E] dark:text-white/50 lg:grid lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
              <span>Benchmark Metric</span>
              <span>Legacy Baseline</span>
              <span>INJAAZH Architecture</span>
              <span>Net Gain</span>
            </div>

            <div className="divide-y divide-black/5 dark:divide-white/5">
              {project.beforeAfter.map((row, idx) => (
                <dl key={idx} className="grid grid-cols-2 gap-x-4 gap-y-3 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] lg:items-center lg:gap-6 lg:px-8">
                  <div className="col-span-full min-w-0 lg:col-span-1">
                    <dt className="sr-only">Benchmark Metric</dt>
                    <dd className="font-heading text-lg text-neutral-900 [overflow-wrap:anywhere] dark:text-white sm:text-xl">{row.metric}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="mb-1 font-mono text-xs text-neutral-600 dark:text-white/60 lg:sr-only">Legacy Baseline</dt>
                    <dd className="font-mono text-sm text-red-600 line-through [overflow-wrap:anywhere] dark:text-red-400">{row.before}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="mb-1 font-mono text-xs text-neutral-600 dark:text-white/60 lg:sr-only">INJAAZH Architecture</dt>
                    <dd className="inline-block max-w-full rounded-xl px-2 py-1 font-mono text-sm font-bold text-neutral-900 [overflow-wrap:anywhere] dark:text-white" style={{ backgroundColor: `${accentColor}15` }}>{row.after}</dd>
                  </div>
                  <div className="col-span-full min-w-0 sm:col-span-1">
                    <dt className="mb-1 font-mono text-xs text-neutral-600 dark:text-white/60 lg:sr-only">Net Gain</dt>
                    <dd className="font-heading text-base text-emerald-700 [overflow-wrap:anywhere] dark:text-emerald-400 sm:text-lg">{row.improvement}</dd>
                  </div>
                </dl>
              ))}
            </div>
          </CardSpotlight>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          6. ARCHITECTURAL DEEP-DIVE BENTO CARDS
      ───────────────────────────────────────────────────────────── */}
      {project.architectureHighlights && project.architectureHighlights.length > 0 && (
        <section className={`py-24 border-b border-black/5 dark:border-white/5 ${caseStudyGutter}`}>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50">
              <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
              Engineering Depth
              <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
              CORE TECHNICAL <span style={{ color: accentText }}>INNOVATIONS.</span>
            </h2>
            <p className="font-sans font-light text-neutral-600 dark:text-white/50 text-base">
              A breakdown of the proprietary systems and custom architecture developed for this project.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.architectureHighlights.map((item, idx) => (
              <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle"
                key={idx}
                className="p-5 sm:p-8 md:p-10 rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl relative overflow-hidden space-y-6 shadow-lg dark:shadow-xl"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center bg-neutral-100 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 motion-safe:group-hover:scale-110 transition-transform"
                  style={{ color: accentText }}
                >
                  <Cpu className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[12px] tracking-widest uppercase text-neutral-500 dark:text-white/40">
                    {item.tag}
                  </span>
                  <h3 className="font-heading text-2xl uppercase tracking-tight text-neutral-900 dark:text-white">
                    {item.title}
                  </h3>
                </div>

                <p className="font-sans font-light text-sm text-neutral-600 dark:text-white/60 leading-relaxed">
                  {item.description}
                </p>
              </CardSpotlight>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          7. INTERACTIVE DUAL DEVICE SHOWCASE
      ───────────────────────────────────────────────────────────── */}
      <section className={`py-24 border-b border-black/5 dark:border-white/5 relative overflow-hidden ${caseStudyGutter}`}>
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50">
            <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
            Cross-Device Fidelity
            <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
            SEAMLESS <span style={{ color: accentText }}>ACROSS VIEWPORTS.</span>
          </h2>
          <p className="font-sans font-light text-neutral-600 dark:text-white/50 text-base">
            {mobileImageSrc ? "Compare the desktop and mobile screenshots." : "Desktop screenshot. A mobile screenshot is unavailable."}
          </p>
        </div>

        {/* Dual Device Composition */}
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8">

          {/* Main Desktop Card */}
          <motion.div
            style={{ y: mockupY1 }}
            className={`w-full ${mobileImageSrc ? "lg:w-[68%]" : "lg:max-w-[960px]"} rounded-3xl p-3 bg-white dark:bg-[#111118]/90 border border-black/10 dark:border-white/10 backdrop-blur-2xl shadow-xl dark:shadow-2xl overflow-hidden`}
          >
            <div className="flex items-center gap-2 px-4 py-3 bg-[#F5F5F8] dark:bg-[#08080E] rounded-t-2xl border-b border-black/5 dark:border-white/5">
              <span className="w-2.5 h-2.5 rounded-full bg-black/20 dark:bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-black/20 dark:bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-black/20 dark:bg-white/20" />
              <span className="font-mono text-[12px] text-neutral-500 dark:text-white/40 ml-2 truncate">
                Desktop High-Resolution View
              </span>
            </div>
            {project.desktopCapture ? (
              <div ref={showcaseDesktopRef} {...desktopCaptureFrame(showcaseScrolls)}>
                <Image
                  src={fullDesktopCapture?.src ?? project.img}
                  alt={`${project.title} ${showcaseScrolls ? "full desktop page" : "desktop screenshot"}`}
                  width={fullDesktopCapture?.width ?? project.desktopCapture.width}
                  height={fullDesktopCapture?.height ?? project.desktopCapture.height}
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  className={showcaseScrolls ? "h-auto w-full" : "h-full w-full object-contain"}
                />
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full rounded-b-xl overflow-hidden">
                <Image
                  src={project.img}
                  alt={`${project.title} Desktop`}
                  fill
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            )}
          </motion.div>

          {/* Floating Mobile Companion Card */}
          {mobileImageSrc && (
            <motion.div
              style={{ y: mockupY2 }}
              className={`w-full max-w-[260px] sm:max-w-[300px] ${isFullShowcase ? 'lg:max-w-none lg:w-[32%]' : 'lg:max-w-none lg:w-[28%]'} rounded-[2.5rem] p-3 bg-white dark:bg-[#141420]/90 border border-black/10 dark:border-white/10 backdrop-blur-2xl shadow-2xl overflow-hidden lg:-ml-12 z-20`}
            >
              <div className={`relative ${isFullShowcase ? 'aspect-[2/3]' : 'aspect-[9/18]'} w-full rounded-[2rem] overflow-hidden bg-black border-2 border-black/10 dark:border-white/10`} style={{ aspectRatio: mobileAspectRatio }}>
                {!isFullShowcase && !mobileCrop && (
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-neutral-300 dark:bg-white/10 rounded-full z-20" />
                )}
                <Image
                  src={mobileImageSrc}
                  alt={`${project.title} Mobile`}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 300px, 82vw"
                  className={isFullShowcase ? "object-contain object-center" : "object-contain object-top"}
                  style={mobileImageStyle}
                />
              </div>
            </motion.div>
          )}

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7B. MULTI-SCREEN CLINICAL ARCHITECTURE GALLERY (IF PRESENT)
      ───────────────────────────────────────────────────────────── */}
      {project.gallery && project.gallery.length > 0 && (
        <section className={`py-24 border-b border-black/5 dark:border-white/5 relative overflow-hidden ${caseStudyGutter}`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50 mb-3">
                <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
                Interface Gallery
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
                EXPLORE THE <span style={{ color: accentText }}>PROJECT SCREENS.</span>
              </h2>
            </div>
            <p className="font-sans font-light text-neutral-600 dark:text-white/50 max-w-sm text-sm md:text-base">
              Browse screenshots from {project.title} across desktop and mobile.
            </p>
          </div>

          {/* Interactive Screen Tab Selectors */}
          <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {project.gallery.map((item, idx) => {
              const isActive = activeGalleryIndex === idx;
              return (
                <button
                  type="button"
                  aria-pressed={isActive}
                  key={idx}
                  onClick={() => setActiveGalleryIndex(idx)}
                  className={`${controlFocus} min-h-11 px-4 py-3 rounded-2xl sm:px-5 font-mono text-[14px] tracking-wider uppercase transition-all duration-300 flex items-center gap-3 whitespace-nowrap cursor-pointer border ${isActive
                    ? "bg-[#6324FC] text-white border-[#6324FC] shadow-lg"
                    : "bg-white dark:bg-[#0D0D14]/70 text-neutral-600 dark:text-white/40 border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 hover:text-neutral-900 dark:hover:text-white"
                    }`}
                  style={{
                    borderColor: isActive ? accentColor : undefined,
                    backgroundColor: isActive ? accentColor : undefined,
                    color: isActive ? "#ffffff" : undefined,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full transition-colors"
                    style={{ backgroundColor: isActive ? "#ffffff" : "currentColor" }}
                  />
                  <span>{item.tag}</span>
                </button>
              );
            })}
          </div>

          {/* Main Selected Viewport Showcase */}
          <CardSpotlight showBrackets={false} color={accentColor} className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D14]/90 backdrop-blur-2xl overflow-hidden shadow-xl dark:shadow-2xl p-4 sm:p-6">
            {/* Browser Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#F5F5F8] dark:bg-[#08080E] rounded-2xl border border-black/5 dark:border-white/5 mb-6">
              <div className="flex min-w-0 items-center gap-2">
                <span className="w-3 h-3 shrink-0 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 shrink-0 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 shrink-0 rounded-full bg-emerald-500/60" />
                <span className="min-w-0 truncate font-mono text-[12px] text-neutral-500 dark:text-white/40 ml-3">
                  {project.title} — {project.gallery[activeGalleryIndex]?.tag || "VIEWPORT"}
                </span>
              </div>
            </div>

            {/* Active Image Showcase with Smooth AnimatePresence */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-black/5 dark:border-white/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGalleryIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={project.gallery[activeGalleryIndex].img}
                    alt={project.gallery[activeGalleryIndex].title}
                    fill
                    sizes="(min-width: 1024px) 90vw, 100vw"
                    className="object-cover object-top"
                    priority
                  />
                  {/* Subtle Shadow Overlay on Desktop Only - Removed on Mobile/Tablet so Image is 100% Clear */}
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-black/40 dark:from-black/70 via-transparent to-transparent pointer-events-none" />

                  {/* Floating Caption Overlay (Desktop Only) */}
                  <div className="hidden lg:block absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/95 dark:bg-black/80 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-xl dark:shadow-2xl max-w-2xl">
                    <span
                      className="font-mono text-[12px] tracking-widest uppercase font-bold px-2.5 py-1 rounded-full inline-block mb-2"
                      style={{ backgroundColor: `${accentColor}15`, color: accentText }}
                    >
                      {project.gallery[activeGalleryIndex].tag}
                    </span>
                    <h4 className="font-heading text-xl sm:text-2xl text-neutral-900 dark:text-white uppercase tracking-tight mb-1">
                      {project.gallery[activeGalleryIndex].title}
                    </h4>
                    <p className="font-sans font-light text-[14px] sm:text-sm text-neutral-600 dark:text-white/80">
                      {project.gallery[activeGalleryIndex].subtitle}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile & Tablet Caption Card (Placed cleanly BELOW the image so it NEVER blocks the image) */}
            <div className="block lg:hidden mt-4 p-4 sm:p-5 rounded-2xl bg-[#F8F8FA] dark:bg-white/[0.04] border border-black/5 dark:border-white/5">
              <span
                className="font-mono text-[11px] tracking-widest uppercase font-bold px-2.5 py-0.5 rounded-full inline-block mb-1.5"
                style={{ backgroundColor: `${accentColor}15`, color: accentText }}
              >
                {project.gallery[activeGalleryIndex].tag}
              </span>
              <h4 className="font-heading text-lg text-neutral-900 dark:text-white uppercase tracking-tight mb-1">
                {project.gallery[activeGalleryIndex].title}
              </h4>
              <p className="font-sans font-light text-xs sm:text-sm text-neutral-600 dark:text-white/80">
                {project.gallery[activeGalleryIndex].subtitle}
              </p>
            </div>

            {/* Thumbnails Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              {project.gallery.map((item, idx) => {
                const isActive = activeGalleryIndex === idx;
                return (
                  <button
                    type="button"
                    aria-pressed={isActive}
                    key={idx}
                    onClick={() => setActiveGalleryIndex(idx)}
                    className={`${controlFocus} relative min-h-11 rounded-xl overflow-hidden aspect-[16/10] border-2 transition-all duration-300 text-left cursor-pointer group ${isActive
                      ? "border-[#6324FC] shadow-lg scale-[1.02]"
                      : "border-black/10 dark:border-white/10 opacity-80 hover:opacity-100 hover:border-black/30 dark:hover:border-white/30"
                      }`}
                  >
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="(min-width: 640px) 25vw, 50vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black/5 dark:bg-black/30 group-hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-2 left-2 right-2 font-mono text-[12px] tracking-wider text-neutral-900 dark:text-white font-medium truncate bg-white/95 dark:bg-black/75 backdrop-blur-xs px-2 py-1 rounded shadow-xs border border-black/5 dark:border-white/5">
                      {item.tag}
                    </div>
                  </button>
                );
              })}
            </div>
          </CardSpotlight>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          8. SEO-RICH INTERACTIVE FAQ ACCORDION
      ───────────────────────────────────────────────────────────── */}
      {project.faq && project.faq.length > 0 && (
        <section className={`py-24 border-b border-black/5 dark:border-white/5 ${caseStudyGutter}`}>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50">
              <HelpCircle className="w-4 h-4" style={{ color: accentText }} />
              Knowledge & Insights
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
              FREQUENTLY ASKED <span style={{ color: accentText }}>QUESTIONS.</span>
            </h2>
            <p className="font-sans font-light text-neutral-600 dark:text-white/50 text-base">
              Common architectural, technical, and strategic questions regarding this project.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {project.faq.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <CardSpotlight showBrackets={false} color={accentColor} elevation="none"
                  key={idx}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D14]/90 backdrop-blur-xl overflow-hidden shadow-sm dark:shadow-md"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`case-faq-${idx}`}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className={`w-full min-h-11 px-4 py-5 text-left sm:px-8 sm:py-6 flex items-center justify-between gap-4 cursor-pointer group ${controlFocus}`}
                  >
                    <span className="font-heading text-lg sm:text-xl text-neutral-900 dark:text-white group-hover:text-[#6324FC] transition-colors">
                      {item.question}
                    </span>
                    <div
                      className={`p-2 rounded-full border border-black/10 dark:border-white/10 transition-transform duration-300 ${isOpen ? "rotate-180 bg-neutral-100 dark:bg-white/10" : ""
                        }`}
                    >
                      <ChevronDown className="w-4 h-4 text-neutral-500 dark:text-white/60" />
                    </div>
                  </button>

                  <div id={`case-faq-${idx}`}>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-5 pt-2 font-sans sm:px-8 sm:pb-6 font-light text-sm md:text-base text-neutral-600 dark:text-white/70 leading-relaxed border-t border-black/5 dark:border-white/5">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </CardSpotlight>
              );
            })}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          9. STRATEGIC TAKEAWAYS FOR TECH LEADERS
      ───────────────────────────────────────────────────────────── */}
      {project.keyTakeaways && project.keyTakeaways.length > 0 && (
        <section className={`py-24 border-b border-black/5 dark:border-white/5 ${caseStudyGutter}`}>
          <div className="p-5 sm:p-10 md:p-14 rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#12121E] dark:to-[#0A0A10] border border-black/10 dark:border-white/10 shadow-xl dark:shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center gap-2 font-mono text-[14px] tracking-widest uppercase text-neutral-500 dark:text-white/50 mb-4">
              <Activity className="w-4 h-4" style={{ color: accentText }} />
              Executive Takeaways
            </div>
            <h3 className="font-heading text-3xl sm:text-4xl uppercase tracking-tight text-neutral-900 dark:text-white mb-8">
              Key Lessons for CTOs & Product Founders
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.keyTakeaways.map((takeaway, idx) => (
                <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle"
                  key={idx}
                  className="p-6 rounded-2xl bg-[#F8F8FA] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 space-y-3 shadow-xs dark:shadow-none"
                >
                  <div className="font-mono text-[14px] font-bold" style={{ color: accentText }}>
                    0{idx + 1} {"// Insight"}
                  </div>
                  <p className="font-sans text-sm text-neutral-600 dark:text-white/80 leading-relaxed">
                    {takeaway}
                  </p>
                </CardSpotlight>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          10. CLIENT TESTIMONIAL QUOTE
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 lg:px-12 max-w-[1200px] mx-auto border-b border-black/5 dark:border-white/5">
        <CardSpotlight showBrackets={false} color={accentColor} elevation="subtle" className="relative p-5 sm:p-10 md:p-14 rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#12121D] dark:to-[#0A0A10] border border-black/10 dark:border-white/10 shadow-xl dark:shadow-2xl backdrop-blur-2xl overflow-hidden text-center">
          <Quote
            className="absolute top-6 right-6 w-28 h-28 opacity-10 dark:opacity-5 pointer-events-none"
            style={{ color: accentText }}
          />
          <blockquote className="relative z-10 font-heading text-2xl sm:text-3xl md:text-4xl text-neutral-900 dark:text-white leading-snug tracking-tight mb-8 max-w-3xl mx-auto">
            &quot;{project.testimonial.quote}&quot;
          </blockquote>

          <div className="flex flex-col items-center gap-2 relative z-10">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center font-heading text-lg text-white font-bold mb-2 shadow-md"
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${secondaryAccent})`,
              }}
            >
              {project.testimonial.author.charAt(0)}
            </div>
            <div className="font-heading text-xl text-neutral-900 dark:text-white">
              {project.testimonial.author}
            </div>
            <div className="font-mono text-[14px] tracking-wider text-neutral-500 dark:text-white/50 uppercase">
              {project.testimonial.role}
            </div>
          </div>
        </CardSpotlight>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          11. MAGNETIC NEXT PROJECT TAKEOVER
      ───────────────────────────────────────────────────────────── */}
      <section className="relative py-28 px-6 lg:px-12 w-full flex items-center justify-center bg-transparent dark:bg-gradient-to-b dark:from-[#060608] dark:to-[#0D0D14] border-t border-black/5 dark:border-white/5 overflow-hidden group">
        <Link
          href={`/work/${project.next?.id || nextProject.slug}`}
          className={`relative z-10 w-full max-w-[1200px] flex flex-col items-center text-center cursor-pointer py-6 ${controlFocus}`}
        >
          {/* Subtle Ambient Background */}
          <div
            className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${nextProject.accent || "#6324FC"} 0%, transparent 70%)`,
            }}
          />

          <span className="font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/40 mb-4 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors duration-300">
            CONTINUE EXPLORING // NEXT CASE STUDY
          </span>

          <h2
            className="font-heading text-5xl sm:text-7xl md:text-9xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white group-hover:text-[#6324FC] transition-colors duration-300 leading-none mb-8"
          >
            {project.next.title}
          </h2>

          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10 group-hover:border-black/25 dark:group-hover:border-white/30 transition-all duration-500 shadow-md dark:shadow-xl">
            <span className="font-heading text-[14px] tracking-[0.2em] uppercase text-neutral-900 dark:text-white">
              View Next Case Study
            </span>
            <MoveRight className="w-5 h-5 text-neutral-900 dark:text-white group-hover:translate-x-2 transition-transform duration-300" />
          </div>
        </Link>
      </section>
      {project.slug === "the-ultrasound-source" && (
        <section className="mx-auto max-w-[1200px] px-6 py-12 lg:px-12">
          <Link
            href="/services/b2b-website-development"
            className={`inline-flex min-h-11 items-center font-semibold text-[#5220C6] underline underline-offset-4 dark:text-[#A78BFA] ${controlFocus}`}
          >
            Explore B2B website development for U.S. equipment suppliers
          </Link>
        </section>
      )}
    </main>
  );
}
