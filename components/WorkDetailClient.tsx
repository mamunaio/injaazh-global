"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MoveRight, Monitor, Smartphone } from "lucide-react";
import { type CatalogProject, projectLinkLabel } from "@/lib/projectsData";

import { CardSpotlight } from "./ui/CardSpotlight";

const controlFocus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] motion-reduce:transition-none";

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
        Back to portfolio
      </span>
    </Link>
  );
}

interface WorkDetailClientProps {
  project: CatalogProject;
  archiveHref: string;
  nextHref: string;
  nextProject: CatalogProject;
}

export default function WorkDetailClient({
  project,
  nextProject,
  nextHref,
  archiveHref,
}: WorkDetailClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const showcaseDesktopRef = useRef<HTMLDivElement>(null);
  const [activeDeviceView, setActiveDeviceView] = useState<"desktop" | "mobile">("desktop");

  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Mockup Parallax shifts
  const mockupY1 = useTransform(scrollYProgress, [0.35, 0.85], [30, -30]);
  const mockupY2 = useTransform(scrollYProgress, [0.35, 0.85], [80, -80]);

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
        className="relative min-h-[92vh] pt-32 md:pt-40 pb-20 w-full flex flex-col items-center justify-center overflow-hidden border-b border-black/5 dark:border-white/5"
      >
        <div className="px-6 lg:px-12 w-full relative z-10">

          {/* Breadcrumb Navigation & Status Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              {/* Back to portfolio Button */}
              <ArchiveLink accentColor={accentColor} href={archiveHref} />

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/10 backdrop-blur-md shadow-xs dark:shadow-none">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: accentColor, boxShadow: `0 0 12px ${accentColor}` }}
                />
                <span className="font-mono text-[14px] tracking-[0.25em] uppercase text-neutral-600 dark:text-white/70">
                {project.kind}
                </span>
                <span className="text-black/20 dark:text-white/20">|</span>
                <span className="font-mono text-[14px] tracking-wider uppercase font-semibold" style={{ color: accentText }}>
                  {project.category}
                </span>
              </div>
            </div>

          </motion.div>

          {/* Project Title & Subtitle */}
          <div className="space-y-6 mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-heading text-[clamp(2rem,11vw,3rem)] sm:text-6xl md:text-7xl lg:text-[clamp(4rem,8vw,7rem)] leading-[0.88] tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white"
            >
              {project.title.split(" ")[0]}{" "}
              <span
                className="italic font-light stroke-text"
                style={{
                  color: "transparent",
                  WebkitTextStroke: `1.5px ${accentText}`,
                }}
              >
                {project.title.split(" ").slice(1).join(" ")}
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
                  {projectLinkLabel(project)}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            )}
          </motion.div>

          {/* ─────────────────────────────────────────────────────────────
              INTERACTIVE SAFARI BROWSER FRAME
          ───────────────────────────────────────────────────────────── */}
          <motion.div className="relative mt-12 w-full">
            {mobileImageSrc && <div className="mb-3 flex justify-end">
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
            </div>}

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

      <section className="mx-auto grid w-full max-w-[1200px] gap-6 px-6 py-12 md:grid-cols-[1fr_2fr] md:py-20">
        <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">Design focus</h2>
        <div className="space-y-5">
          <p className="text-lg leading-relaxed text-neutral-700 dark:text-white/80">{project.overview}</p>
          <Link href="/contact" className="inline-flex items-center gap-2 font-semibold text-[#5921df] dark:text-[#00E5FF] hover:underline">
            Discuss a similar project <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {(mobileImageSrc || fullDesktopCapture) && (

      <section className="py-24 px-6 lg:px-12 border-b border-black/5 dark:border-white/5 relative overflow-hidden">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50">
            <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
            Project screenshots
            <span className="w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white">
            {mobileImageSrc ? "Desktop and mobile" : "Desktop layout"}
          </h2>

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
      )}
      {/* ─────────────────────────────────────────────────────────────
          7B. MULTI-SCREEN CLINICAL ARCHITECTURE GALLERY (IF PRESENT)
      ───────────────────────────────────────────────────────────── */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="py-24 px-6 lg:px-12 border-b border-black/5 dark:border-white/5 relative overflow-hidden">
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
              Select a screen to explore {project.title}.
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
                  <span>{item.title}</span>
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
                  {project.title} — {project.gallery[activeGalleryIndex]?.title || "VIEWPORT"}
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

                </motion.div>
              </AnimatePresence>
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
                      {item.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </CardSpotlight>
        </section>
      )}

      <section className="relative py-28 px-6 lg:px-12 w-full flex items-center justify-center bg-transparent dark:bg-gradient-to-b dark:from-[#060608] dark:to-[#0D0D14] border-t border-black/5 dark:border-white/5 overflow-hidden group">
        <Link
          href={nextHref}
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
            CONTINUE EXPLORING
          </span>

          <h2
            className="font-heading text-5xl sm:text-7xl md:text-9xl tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white group-hover:text-[#6324FC] transition-colors duration-300 leading-none mb-8"
          >
            {nextProject.title}
          </h2>

          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10 group-hover:border-black/25 dark:group-hover:border-white/30 transition-all duration-500 shadow-md dark:shadow-xl">
            <span className="font-heading text-[14px] tracking-[0.2em] uppercase text-neutral-900 dark:text-white">
              View next project
            </span>
            <MoveRight className="w-5 h-5 text-neutral-900 dark:text-white group-hover:translate-x-2 transition-transform duration-300" />
          </div>
        </Link>
      </section>
    </main>
  );
}
