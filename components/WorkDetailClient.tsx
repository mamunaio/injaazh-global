"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, MoveRight, Monitor, Smartphone, Maximize2, X } from "lucide-react";
import { type CatalogProject, projectLinkLabel } from "@/lib/projectsData";
import { CardSpotlight } from "./ui/CardSpotlight";
import { insightAction, insightArrow, insightCard, insightFocus, insightPrimary, insightText } from "./ui/insightStyles";

const controlFocus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] motion-reduce:transition-none";
const frame = "mx-auto max-w-[1400px]";
const gutter = "relative z-10 px-5 sm:px-6 lg:px-12";
const coverSizes = "(min-width: 1496px) 631px, (min-width: 768px) 46vw, 94vw";
type Screen = { img: string; title: string };

function ScreenViewer({ screens, start, onClose }: {
  screens: Screen[];
  start: number;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const current = screens[index];
  const step = (offset: number) => setIndex(i => (i + offset + screens.length) % screens.length);

  useEffect(() => {
    const dialog = ref.current!;
    const root = document.documentElement;
    const oldOverflow = root.style.overflowY;
    dialog.showModal();
    root.style.overflowY = "hidden";
    return () => {
      dialog.close();
      root.style.overflowY = oldOverflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="screen-title"
      onClose={event => { if (!event.currentTarget.open) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      className="fixed inset-0 m-auto w-fit min-w-[min(94vw,320px)] max-w-[min(94vw,1440px)] max-h-[96dvh] overscroll-contain rounded-3xl bg-white text-neutral-900 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm dark:bg-[#111118] dark:text-white"
    >
      <div className="flex items-center justify-between gap-2 p-3 sm:p-5">
        <h3 id="screen-title" aria-live="polite" className="min-w-0 font-heading text-base leading-tight sm:text-xl">
          {current.title} <span className="ml-1 whitespace-nowrap font-mono text-xs opacity-70">{index + 1} / {screens.length}</span>
        </h3>
        <button type="button" aria-label="Close preview" onClick={() => ref.current?.close()} className={insightAction}><X className="size-4" /></button>
      </div>
      <div className="relative grid min-h-24 place-items-center bg-neutral-100 dark:bg-black/50">
        <Image key={current.img} src={current.img} alt={current.title} width={0} height={0} unoptimized loading="eager"
          className="block h-auto max-h-[min(74dvh,calc(100dvh-11rem))] w-auto max-w-full object-contain" />
      </div>
      <div className="flex items-center justify-center gap-2 px-2 py-3">
        {screens.length > 1 && <button type="button" aria-label="Previous screen" onClick={() => step(-1)} className={insightAction}><ChevronLeft className="size-4" /></button>}
        <a href={current.img} target="_blank" rel="noopener noreferrer" className={insightAction}>Full size <ArrowUpRight className="size-4" aria-hidden="true" /></a>
        {screens.length > 1 && <button type="button" aria-label="Next screen" onClick={() => step(1)} className={insightAction}><ChevronRight className="size-4" /></button>}
      </div>
    </dialog>
  );
}

interface WorkDetailClientProps {
  children: React.ReactNode;
  project: CatalogProject;
  overviewHeading?: string;
  archiveHref: string;
  nextHref: string;
  nextProject: CatalogProject;
}

export default function WorkDetailClient({
  children,
  project,
  overviewHeading = "Design focus",
  nextProject,
  nextHref,
  archiveHref,
}: WorkDetailClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const showcaseDesktopRef = useRef<HTMLDivElement>(null);
  const [activeDeviceView, setActiveDeviceView] = useState<"desktop" | "mobile">("desktop");
  const [selected, setSelected] = useState<number | null>(null);
  const words = project.title.split(" ");
  const accentColor = project.accent || "#6324FC";
  const mobileImageSrc = project.mobileImg;
  const fullDesktopCapture = project.desktopCapture?.fullPage;
  const showcaseScrolls = fullDesktopCapture?.scroll !== false;
  const mobile = activeDeviceView === "mobile" && !!mobileImageSrc;

  // The device switcher already exposes the cover and phone capture.
  // Some legacy projects also label the same screenshot several different ways.
  const previews: Screen[] = [{ img: project.img, title: "Project overview" }];
  if (mobileImageSrc) previews.push({ img: mobileImageSrc, title: "Mobile preview" });
  const gallery = (project.gallery ?? []).filter((item, i, all) =>
    !previews.some(p => p.img === item.img) && item.img !== fullDesktopCapture?.src &&
    all.findIndex(p => p.img === item.img) === i
  );
  const screens = [...previews, ...gallery];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Mockup Parallax shifts
  const mockupY1 = useTransform(scrollYProgress, [0.35, 0.85], [30, -30]);
  const mockupY2 = useTransform(scrollYProgress, [0.35, 0.85], [80, -80]);

  const desktopCaptureFrame = (scrolls: boolean) => ({
    className: `relative z-10 aspect-[16/10] w-full rounded-b-xl ${scrolls ? 'overflow-x-hidden overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary' : 'overflow-hidden bg-neutral-100 dark:bg-neutral-950'}`,
    role: scrolls ? 'region' : undefined,
    tabIndex: scrolls ? 0 : undefined,
    'aria-label': scrolls ? 'Full desktop screenshot, scroll to explore' : undefined,
  });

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
    <main ref={containerRef} className="relative min-h-screen w-full overflow-x-clip bg-[#F5F5F0] font-sans text-neutral-900 dark:bg-[#060608] dark:text-white">
      <div aria-hidden="true" className="pointer-events-none fixed left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6324FC]/15 via-[#00E5FF]/10 to-transparent blur-[160px]" />

      <section aria-labelledby="work-title" className={`${gutter} border-b border-black/5 pb-8 pt-24 sm:pb-12 sm:pt-32 lg:pb-16 lg:pt-48 dark:border-white/5`}>
        <div className={frame}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] sm:gap-x-3 sm:tracking-[0.2em] text-neutral-700 sm:text-sm dark:text-neutral-300">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC]" />
              <span>{project.kind}</span>
              <span aria-hidden="true">•</span>
              <span className="font-semibold text-[#6324FC] dark:text-[#00E5FF]">{project.category}</span>
            </div>
            <Link href={archiveHref} className={`${insightAction} order-first lg:order-last`}>
              <ArrowLeft className="size-4" aria-hidden="true" /> Back to portfolio
            </Link>
          </div>
          <div className="grid items-end gap-4 sm:gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
            <motion.h1 id="work-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="min-w-0 font-heading text-[clamp(1.75rem,8vw,4rem)] uppercase leading-[0.96] tracking-tighter [overflow-wrap:anywhere] md:text-6xl lg:text-[clamp(3.5rem,6.25vw,6.3rem)]">
              {words.length === 1 ? project.title : <>
                {words.length > 2 && <>{words.slice(0, -2).join(" ")}{" "}</>}
                <span className="mr-[0.07em] italic text-[#6324FC] dark:text-[#A889FF]">{words.at(-2)}</span>{" "}
                <span className="stroke-text">{words.at(-1)}</span>
              </>}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className={`max-w-md border-l-2 border-[#6324FC]/50 pl-4 text-sm leading-relaxed sm:text-base lg:pl-8 lg:text-lg ${insightText}`}>
              {project.subtitle}
            </motion.p>
          </div>
        </div>
      </section>

      <div className={`${gutter} border-b border-black/10 bg-[#F5F5F0]/90 py-4 backdrop-blur-xl sm:py-5 dark:border-white/10 dark:bg-[#060608]/90`}>
        <div className={`${frame} flex flex-wrap items-center justify-between gap-4`}>
          <ul aria-label="Project tags" className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <li key={tag} className="rounded-full border border-black/10 bg-white px-3.5 py-2 font-mono text-xs text-neutral-700 shadow-sm sm:text-sm dark:border-white/10 dark:bg-[#111118] dark:text-neutral-200">
                #{tag}
              </li>
            ))}
          </ul>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={insightPrimary}>
              {projectLinkLabel(project)} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <section aria-labelledby="design-focus" className={`${gutter} border-b border-black/5 py-6 sm:py-8 lg:py-10 dark:border-white/5`}>
        <div className={frame}>
          <CardSpotlight elevation="subtle" className={`isolate grid items-center gap-6 p-4 sm:p-6 md:grid-cols-2 lg:gap-10 lg:p-10 xl:p-12 ${insightCard}`}>
            <div className="relative z-10 min-w-0 space-y-5">
              <h2 id="design-focus" className="font-heading text-3xl tracking-tight sm:text-4xl xl:text-5xl">{overviewHeading}</h2>
              <p className={`max-w-xl text-base leading-relaxed lg:text-lg ${insightText}`}>{project.overview}</p>
              <Link href="/contact" className={`${insightPrimary} max-w-full text-center`}>
                Discuss a similar project <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative z-10 min-w-0 max-md:order-first">
              {mobileImageSrc && (
                <div role="group" aria-label="Device preview mode" className="mb-3 flex flex-wrap items-center gap-2">
                  {(["desktop", "mobile"] as const).map(device => (
                    <button key={device} type="button" onClick={() => setActiveDeviceView(device)}
                      aria-label={device === "desktop" ? "Desktop preview mode" : "Mobile preview mode"}
                      aria-controls="case-study-device-preview" aria-pressed={activeDeviceView === device}
                      className={`cursor-pointer ${activeDeviceView === device ? insightPrimary : insightAction}`}>
                      {device === "desktop" ? <Monitor className="size-4" /> : <Smartphone className="size-4" />}
                      {device}
                    </button>
                  ))}
                </div>
              )}
              <div id="case-study-device-preview">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={activeDeviceView} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    <button type="button" aria-haspopup="dialog" aria-label={mobile ? "Enlarge mobile preview" : "Enlarge project cover"}
                      onClick={() => setSelected(mobile ? 1 : 0)}
                      className={`group/cover relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-[#111118] ${insightFocus}`}>
                      {mobile ? (
                        <span className="relative mx-auto block h-[min(460px,58vh)] w-full">
                          <Image src={mobileImageSrc} alt={`${project.title} mobile`} fill sizes="360px" className="object-contain" />
                        </span>
                      ) : project.desktopCapture ? (
                        <Image src={project.img} alt={`${project.title} desktop preview`} width={project.desktopCapture.width} height={project.desktopCapture.height}
                          sizes={coverSizes} loading="eager" className="max-h-[480px] h-auto w-full object-contain" />
                      ) : (
                        <span className="relative block aspect-[4/3]">
                          <Image src={project.img} alt={`${project.title} project cover`} fill sizes={coverSizes} loading="eager" className="object-contain" />
                        </span>
                      )}
                      <span aria-hidden="true" className="absolute left-3 bottom-3 grid sm:right-3 sm:left-auto size-10 place-items-center rounded-full border border-black/10 bg-white/95 text-neutral-900 shadow-sm transition-colors group-hover/cover:bg-[#6324FC] group-hover/cover:text-white">
                        <Maximize2 className="size-4" />
                      </span>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </CardSpotlight>
        </div>
      </section>

      {fullDesktopCapture && (
        <section className={`${gutter} overflow-hidden border-b border-black/5 py-16 lg:py-24 dark:border-white/5`}>
          <div className={frame}>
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
                <div ref={showcaseDesktopRef} {...desktopCaptureFrame(showcaseScrolls)}>
                  <Image
                    src={fullDesktopCapture.src}
                    alt={`${project.title} ${showcaseScrolls ? "full desktop page" : "desktop screenshot"}`}
                    width={fullDesktopCapture.width}
                    height={fullDesktopCapture.height}
                    sizes="(min-width: 1496px) 950px, (min-width: 1024px) 65vw, 100vw"
                    className={showcaseScrolls ? "h-auto w-full" : "h-full w-full object-contain"}
                  />
                </div>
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
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section aria-labelledby="screens-heading" className={`${gutter} py-10 sm:py-12 lg:py-16`}>
          <div className={frame}>
            <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
              <h2 id="screens-heading" className="font-heading text-3xl tracking-tight sm:text-4xl xl:text-5xl">Project screens</h2>
              <span className="hidden items-center gap-2 font-mono text-sm text-neutral-600 sm:inline-flex dark:text-neutral-300">
                <Maximize2 className="size-4" aria-hidden="true" /> Select a screen to enlarge
              </span>
            </div>
            <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-8 ${gallery.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
              {gallery.map((item, index) => (
                <button key={item.img} type="button" aria-haspopup="dialog" onClick={() => setSelected(previews.length + index)}
                  className={`group min-w-0 cursor-zoom-in overflow-hidden text-left transition-colors hover:border-[#6324FC]/50 ${insightCard} ${insightFocus}`}>
                  <span className="relative block aspect-[4/3] overflow-hidden border-b border-black/5 bg-neutral-100 dark:border-white/10 dark:bg-[#111118]">
                    <Image src={item.img} alt="" fill sizes="(min-width: 1496px) 446px, (min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain" />
                  </span>
                  <span className="flex items-center justify-between gap-3 p-4 lg:p-5">
                    <span className="font-heading text-xl leading-tight tracking-tight">{item.title}</span>
                    <span className={insightArrow}><Maximize2 className="size-4" aria-hidden="true" /></span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {children}

      {selected !== null && <ScreenViewer screens={screens} start={selected} onClose={() => setSelected(null)} />}

      <section className="relative py-12 md:py-20 px-5 sm:px-6 lg:px-12 w-full flex items-center justify-center bg-transparent dark:bg-gradient-to-b dark:from-[#060608] dark:to-[#0D0D14] border-t border-black/5 dark:border-white/5 overflow-hidden group">
        <Link
          href={nextHref}
          className={`relative z-10 w-full max-w-[1400px] flex flex-col items-center text-center cursor-pointer py-6 ${controlFocus}`}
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
            className="font-heading text-[clamp(1.75rem,7vw,6rem)] tracking-tighter uppercase [overflow-wrap:anywhere] text-neutral-900 dark:text-white group-hover:text-[#6324FC] transition-colors duration-300 leading-none mb-8"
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
