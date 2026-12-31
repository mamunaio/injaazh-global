"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code,
  Zap,
  Globe,
  Search,
  ArrowRight,
} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import Counter from "@/components/Counter";
import { catalogProjects } from "@/lib/projectsData";
const timeline = [
  {
    year: "2020",
    title: "69 Freelance Projects",
    desc: "Md Mamun Hossain worked on blog posts, website copy, product descriptions, and web design for clients.",
  },
  {
    year: "2021",
    title: "60+ Freelance Projects",
    desc: "Alongside writing for websites and social media, Mamun took on brochure design and website management.",
  },
  {
    year: "2022",
    title: "65+ Freelance Projects",
    desc: "By the end of 2022, Mamun had worked on at least 194 freelance projects over three years.",
  },
  {
    year: "2023",
    title: "From Freelancer to Founder",
    desc: "Mamun founded Injaazh with a focus on web development and SEO, building sites that load quickly and are easy to navigate.",
  },
  {
    year: "2024",
    title: "ThemesJet & International Work",
    desc: "We launched ThemesJet and expanded our client work across Canada, the UK, Australia, Europe, and the Middle East.",
  },
  {
    year: "2025",
    title: "Client Projects",
    desc: "Two years after Injaazh launched, the team continued working on projects for clients.",
  },
  {
    year: "2026",
    title: "Client Sites & Our Products",
    desc: "Our portfolio now spans client websites, design demos, templates, and our own products.",
  },
];

function AgencyTimeline() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const total = timeline.length;
  const current = timeline[index];

  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const range = useRef<HTMLDivElement>(null);
  const scrollMap = useRef({ top: 0, step: 0 });

  // Map native page scroll to the seven stops. Never capture wheel or touch input.
  useEffect(() => {
    const root = track.current;
    const card = panel.current;
    const travel = range.current;
    if (!root || !card || !travel) return;

    let frame = 0;
    let previous = -1;
    const sync = () => {
      frame = 0;
      const { top, step } = scrollMap.current;
      if (!step) return;
      const distance = top - root.getBoundingClientRect().top;
      const year = Math.max(0, Math.min(total - 1, Math.round(distance / step)));
      if (year !== previous) {
        previous = year;
        setIndex(year);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    const measure = () => {
      const margin = parseFloat(getComputedStyle(root).scrollMarginTop) || 0;
      // On short screens keep the year controls in view while the panel is pinned.
      const tabTop = card.querySelector<HTMLElement>('[role="tablist"]')?.offsetTop ?? 0;
      const top = Math.min(margin, Math.max(84 - tabTop, window.innerHeight - card.offsetHeight + 52));
      const step = travel.offsetHeight / (total - 1);
      scrollMap.current = { top, step };
      card.style.top = step ? top + "px" : "auto";
      previous = -1;
      onScroll();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    observer.observe(travel);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, [total]);

  function selectYear(next: number, focus = false) {
    const selected = (next + total) % total;
    // Keep the scroll position in sync with tab, button and keyboard selections.
    const { top, step } = scrollMap.current;
    if (track.current && step) {
      window.scrollBy({
        top: track.current.getBoundingClientRect().top - top + selected * step,
        behavior: "instant",
      });
    }
    setIndex(selected);
    if (focus) tabs.current[selected]?.focus({ preventScroll: true });
  }

  function yearKeys(event: React.KeyboardEvent<HTMLButtonElement>, position: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: position - 1,
      ArrowRight: position + 1,
      Home: 0,
      End: total - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    selectYear(destinations[event.key], true);
  }

  const controls = (
    <div className="flex items-center gap-3">
      {([-1, 1] as const).map((step) => (
        <button
          type="button"
          key={step}
          aria-label={step < 0 ? "Previous year" : "Next year"}
          onClick={() => selectYear(index + step)}
          className="inline-flex size-12 items-center justify-center rounded-full border border-black/20 dark:border-white/25 text-neutral-900 dark:text-white hover:text-white hover:bg-[#6324FC] hover:border-[#6324FC] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9775ff]"
        >
          <ArrowRight aria-hidden="true" className={step < 0 ? "size-5 rotate-180" : "size-5"} />
        </button>
      ))}
      <span className="ml-3 font-mono text-sm tabular-nums tracking-widest text-neutral-500 dark:text-white/65" aria-hidden="true">
        <span className="text-neutral-900 dark:text-white">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
      </span>
      <span className="sr-only" aria-live="polite" aria-atomic="true">{current.year}. {current.title}. {current.desc}</span>
    </div>
  );

  const details = (
    <div className="grid min-w-0">
      {timeline.map((item, i) => (
        <div
          key={item.year}
          role="tabpanel"
          id={"story-" + item.year}
          aria-labelledby={"year-" + item.year}
          aria-hidden={index !== i}
          tabIndex={index === i ? 0 : -1}
          className={`col-start-1 row-start-1 min-w-0 self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9775ff] motion-safe:transition-[opacity,transform] motion-safe:duration-300 ${index === i ? "visible opacity-100" : "invisible pointer-events-none opacity-0 motion-safe:translate-y-2"}`}
        >
          <h3 className="font-heading text-[clamp(2rem,3.5vw,3.5rem)] leading-[1.05] tracking-[-0.045em] text-neutral-900 dark:text-white">
            {item.title}
          </h3>
          <p className="mt-4 max-w-[34rem] font-sans text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-white/70">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  );

  return (
    <div ref={track} id="timeline" className="relative scroll-mt-[max(3.5rem,calc(50svh_-_20rem))]">
      <section ref={panel} aria-labelledby="evolution-heading" className="sticky overflow-hidden border-t border-black/10 bg-[#F5F5F0] py-14 dark:border-white/10 dark:bg-[#060608] md:py-20">
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3 font-heading text-xs font-semibold tracking-[0.32em] text-[#5820ce] dark:text-[#b09aff]">
                <span aria-hidden="true" className="h-px w-10 bg-current" />
                OUR STORY
              </div>
              <h2 id="evolution-heading" className="font-heading text-[clamp(2.125rem,7vw,4.5rem)] tracking-tighter leading-none text-neutral-900 dark:text-white">
                THE{" "}
                <span className="inline-block pr-[0.12em] italic text-transparent bg-clip-text bg-gradient-to-r from-[#6324FC] to-[#007c9e] dark:from-[#916eff] dark:to-[#00E5FF]">
                  EVOLUTION
                </span>
              </h2>
            </div>
            <p className="max-w-md font-sans text-base sm:text-lg text-neutral-600 dark:text-white/70 leading-relaxed">
              Our story spans Md Mamun Hossain’s freelance work and the agency he founded in 2023.
            </p>
          </div>

          <div role="tablist" aria-label="Year" className="relative mt-8 grid grid-cols-7 sm:mt-12">
            <div aria-hidden="true" className="absolute bottom-[13px] left-[7.142857%] right-[7.142857%] h-px bg-black/20 dark:bg-white/20">
              <div className="h-full origin-left bg-gradient-to-r from-[#6324FC] to-[#008aac] dark:to-[#00E5FF] motion-safe:transition-transform motion-safe:duration-300" style={{ transform: "scaleX(" + index / (total - 1) + ")" }} />
            </div>
            {timeline.map((item, i) => (
              <button
                key={item.year}
                ref={(el) => { tabs.current[i] = el; }}
                id={"year-" + item.year}
                type="button"
                role="tab"
                aria-controls={"story-" + item.year}
                aria-selected={index === i}
                tabIndex={index === i ? 0 : -1}
                onClick={() => selectYear(i)}
                onKeyDown={(event) => yearKeys(event, index)}
                className="group relative flex cursor-pointer flex-col items-center gap-2 rounded-lg pt-2 font-heading text-[clamp(0.82rem,3.55vw,1.5rem)] tabular-nums tracking-tight text-neutral-600 transition-colors hover:text-[#6324fc] aria-selected:text-[#5923df] focus-visible:outline-2 focus-visible:outline-[#9672ff] dark:text-white/65 dark:hover:text-white dark:aria-selected:text-white"
              >
                {item.year}
                <span aria-hidden="true" className="flex h-[27px] items-center justify-center">
                  <span className={`block rounded-full motion-safe:transition-all ${i === index
                    ? "size-3 bg-[#6324FC] ring-4 ring-[#6324FC]/20 outline outline-offset-4 outline-[#6324FC]/60 dark:bg-[#50e6ff] dark:ring-[#50e6ff]/15 dark:outline-[#50e6ff]/60"
                    : i < index ? "size-2 bg-[#7847ED] dark:bg-[#9370ff]" : "size-2 bg-neutral-400 dark:bg-[#676772] group-hover:bg-[#6324FC] dark:group-hover:bg-white"}`} />
                </span>
              </button>
            ))}
          </div>

          <div className="relative mt-8 grid items-center md:mt-10 md:grid-cols-[1.05fr_1fr] md:gap-8">
            <div className="relative z-10 min-w-0">
              {details}
              <div className="mt-6 md:mt-8">{controls}</div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-16 w-64 opacity-30 md:relative md:inset-auto md:w-full md:opacity-100">
              <div className="absolute inset-[15%] rounded-full bg-[#6324FC]/10 blur-3xl" />
              <svg viewBox="0 0 640 296" className="relative w-full" fill="none">
                <defs>
                  <linearGradient id="story-wave">
                    <stop stopColor="#6324FC" stopOpacity="0" />
                    <stop offset=".22" stopColor="#7542ff" />
                    <stop offset=".6" stopColor="#766AFF" />
                    <stop offset=".85" stopColor="#00c6eb" />
                    <stop offset="1" stopColor="#00c6eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {Array.from({ length: 28 }, (_, n) => (
                  <path key={n} d={`M0 ${109+n*3} C145 ${-36+n*7} 170 ${295-n*3} 325 ${168+n*2.8} S500 ${33+n*10} 640 ${118+n*1.9}`} stroke="url(#story-wave)" strokeWidth="1.1" opacity={0.34+n*0.012} />
                ))}
              </svg>
              <div className="absolute inset-0 hidden items-center justify-center font-heading text-[clamp(5rem,10vw,9.75rem)] leading-none tabular-nums tracking-[-0.08em] text-[#242034] drop-shadow-[0_4px_14px_#f5f5f0] md:flex dark:text-white dark:drop-shadow-[0_5px_20px_#090322]">
                {current.year}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* One short scroll interval per year. Reduced motion keeps the manual controls. */}
      <div ref={range} aria-hidden="true" className="h-[clamp(1080px,150svh,1800px)] motion-reduce:hidden print:hidden" />
    </div>
  );
}

const projectFocus: Record<string, string> = {
  "the-ultrasound-source": "Product Catalog",
  "aka-moving": "Bilingual Quotes",
  "deliver-my-motor": "Transport Quotes",
  "salam-medical": "Appointments",
  "ultrasound-battery": "Parts Catalog",
  "across-canada-movers": "Moving Quotes",
};

const clientProjects = catalogProjects.filter(p => p.kind === "Client website");
const clients = clientProjects.slice(0, 6).map(project => ({
  name: project.title,
  slug: project.slug,
  image: project.img,
  industry: project.category,
  focus: projectFocus[project.slug] ?? project.kind,
  accent: "group-hover:bg-[#6324FC]",
}));

const featuredCaseStudies = clientProjects.slice(6, 12).map(project => ({
  title: project.title,
  slug: project.slug,
  image: project.img,
  category: project.category,
}));

export default function AgencyClient() {
  const { openModal } = useProjectModal();
  const [hoveredClient, setHoveredClient] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Cursor tracking setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <main
      ref={containerRef}
      className="w-full bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white min-h-screen pb-0 font-sans overflow-clip selection:bg-[#6324FC] selection:text-white"
    >
      {/* 1. Immersive Hero Section */}
      <section className="relative w-full min-h-screen pt-32 pb-16 md:pt-40 md:pb-24 flex flex-col items-center justify-center overflow-hidden">
        {/* Dynamic Glow Orbs */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-[#6324FC]/20 to-[#00E5FF]/20 blur-[120px] rounded-full animate-pulse pointer-events-none"
          style={{ animationDuration: "4s" }}
        />
        <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.04] mix-blend-overlay pointer-events-none" />

        {/* Massive Background Text */}
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.02 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 flex items-center justify-center font-heading text-[22vw] md:text-[18vw] leading-none whitespace-nowrap tracking-tighter text-black/5 dark:text-white text-center w-full select-none"
        >
          INJAAZH
        </motion.div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 px-6 max-w-[1400px] text-center flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-md mb-12 shadow-sm text-neutral-800 dark:text-white"
          >
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
            <span className="font-heading text-[14px] tracking-widest capitalize">
              Global Digital Agency
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-5xl md:text-7xl leading-[0.85] tracking-tighter capitalize mb-8 max-w-5xl mx-auto text-neutral-900 dark:text-white"
          >
            Your Business{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#6324FC] to-[#00E5FF]">
              Website
            </span>{" "}
            <br />
            Built for Quotes, Bookings & Online&nbsp;Sales.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-sans font-normal dark:font-light text-lg text-neutral-600 dark:text-white/50 max-w-3xl"
          >
            We’re Injaazh. We design websites and online stores for small and midsize businesses and help customers find them on Google.
          </motion.h2>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden md:flex"
          >
            <span className="font-heading text-[12px] tracking-[0.3em] text-neutral-400 dark:text-white/30 capitalize">
              Scroll to Explore
            </span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-black/20 dark:from-white/30 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. The Manifesto (Bento Grid) */}
      <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-16 md:py-24 relative overflow-hidden border-t border-black/5 dark:border-white/[0.03] z-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-sm tracking-[0.5em] text-[#6324FC] capitalize">
              About Injaazh
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:h-[600px]">
            {/* Main Manifesto Block (Span 2) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.01 }}
              className="md:col-span-2 md:row-span-2 relative rounded-[2rem] p-12 overflow-hidden group bg-white dark:bg-[#0A0A0E] dark:bg-gradient-to-br dark:from-white/[0.03] dark:to-white/[0.01] border border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 shadow-xl dark:shadow-[0_0_40px_rgba(99,36,252,0.1)] transition-all duration-500 flex flex-col justify-center cursor-default"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,36,252,0.15),transparent_50%)]" />
              <h3 className="font-heading text-5xl md:text-7xl leading-[0.85] tracking-tighter capitalize mb-8 relative z-10 text-neutral-900 dark:text-white">
                The Team Behind <br />
                <span className="italic text-[#6324FC]">Your Website.</span>
              </h3>
              <p className="font-sans font-normal dark:font-light text-2xl md:text-3xl leading-[1.4] text-neutral-700 dark:text-white/70 max-w-2xl relative z-10">
              We’re based in Pabna, Bangladesh. We work with clients by email, WhatsApp, and video call. Md Mamun Hossain leads our technical work.

              </p>
            </motion.div>

            {/* Metric Block 1 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[2rem] p-10 flex flex-col justify-end relative overflow-hidden bg-white dark:bg-white/[0.02] hover:bg-neutral-50 dark:hover:bg-white/[0.04] border border-black/10 dark:border-white/5 hover:border-[#00E5FF]/30 transition-all duration-500 group cursor-default shadow-md dark:shadow-none"
            >
              <div className="absolute top-10 right-10 w-12 h-12 rounded-full bg-[#00E5FF]/10 flex items-center justify-center group-hover:bg-[#00E5FF]/20 group-hover:scale-110 transition-all duration-500">
                <Globe className="w-5 h-5 text-[#00E5FF]" />
              </div>
              <h4 className="font-heading text-7xl tracking-tighter text-neutral-900 dark:text-white mb-2">
                <Counter value={String(clientProjects.length)} />
              </h4>
              <p className="font-heading text-[14px] tracking-widest text-neutral-500 dark:text-white/50 capitalize">
                Client sites in our portfolio
              </p>
            </motion.div>

            {/* Metric Block 2 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[2rem] p-10 flex flex-col justify-end relative overflow-hidden bg-white dark:bg-[#6324FC]/5 hover:bg-purple-50/50 dark:hover:bg-[#6324FC]/10 border border-black/10 dark:border-[#6324FC]/20 hover:border-[#6324FC]/50 transition-all duration-500 group cursor-default shadow-md dark:shadow-none"
            >
              <div className="absolute top-10 right-10 w-12 h-12 rounded-full bg-[#6324FC]/20 flex items-center justify-center group-hover:bg-[#6324FC]/40 group-hover:scale-110 transition-all duration-500">
                <Zap className="w-5 h-5 text-[#6324FC]" />
              </div>
              <h4 className="font-heading text-7xl tracking-tighter text-neutral-900 dark:text-white mb-2">
                <Counter value={String(catalogProjects.length)} />
              </h4>
              <p className="font-heading text-[14px] tracking-widest text-neutral-600 dark:text-white/70 capitalize">
                Portfolio projects
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Methodology Bento */}
      <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-16 md:py-24 relative overflow-hidden border-t border-black/5 dark:border-white/[0.03]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="p-12 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-black/10 dark:border-white/5 group hover:bg-neutral-50 dark:hover:bg-white/[0.04] hover:border-[#6324FC]/30 transition-all duration-500 cursor-default shadow-lg dark:shadow-none"
            >
              <Search className="w-10 h-10 text-[#6324FC] mb-8" />
              <h3 className="font-heading text-3xl capitalize tracking-tighter mb-4 text-neutral-900 dark:text-white">
                Search Strategy & SEO
              </h3>
              <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/50 leading-relaxed">
                We look at what customers search for, which pages they find, and what’s missing. Then we plan the service pages, product descriptions, and technical fixes your site needs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-12 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-black/10 dark:border-white/5 group hover:bg-neutral-50 dark:hover:bg-white/[0.04] hover:border-[#00E5FF]/30 transition-all duration-500 cursor-default shadow-lg dark:shadow-none"
            >
              <Code className="w-10 h-10 text-[#00E5FF] mb-8" />
              <h3 className="font-heading text-3xl capitalize tracking-tighter mb-4 text-neutral-900 dark:text-white">
                Website Design & Development
              </h3>
              <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/50 leading-relaxed">
                  We build and test the steps customers take on your site, from finding a service to requesting a quote, booking an appointment, or placing an order.

              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Client Roster */}
      <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-16 md:py-24 relative overflow-hidden border-t border-black/5 dark:border-white/[0.03] z-30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-sm tracking-[0.5em] text-[#6324FC] capitalize">
              Selected client websites
            </span>
          </div>

          <div className="flex flex-col border-t border-black/10 dark:border-white/5 relative">
            {/* Floating Cursor Image */}
            <motion.div
              style={{
                x: cursorX,
                y: cursorY,
                translateX: "-50%",
                translateY: "-50%",
                opacity: hoveredClient !== null ? 1 : 0,
                scale: hoveredClient !== null ? 1 : 0.8,
              }}
              transition={{
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 },
              }}
              className="fixed top-0 left-0 w-[400px] h-[300px] rounded-3xl overflow-hidden pointer-events-none z-50 hidden lg:block shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
            >
              {clients.map((client, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-500 ${hoveredClient === idx ? "opacity-100" : "opacity-0"}`}
                >
                  <Image
                    src={client.image}
                    alt={client.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </motion.div>

            {clients.map((client, idx) => (
              <Link href={`/work/${client.slug}`}
                key={idx}
                onMouseEnter={() => setHoveredClient(idx)}
                onMouseLeave={() => setHoveredClient(null)}
                className="group relative border-b border-black/10 dark:border-white/5 py-9 px-4 sm:px-8 flex flex-col md:flex-row md:items-center gap-4 justify-between cursor-pointer overflow-hidden transition-all duration-500 lg:hover:px-10 z-10"
              >
                {/* Dynamic Hover Background */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${client.accent}`}
                />

                <h3 className="font-heading min-w-0 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.05] [overflow-wrap:anywhere] tracking-tighter relative z-10 text-neutral-900 dark:text-white group-hover:text-[#6324FC] dark:group-hover:text-white transition-colors duration-500">
                  {client.name}
                </h3>

                <div className="flex flex-col md:items-end gap-2 mt-4 md:mt-0 relative z-10">
                  <span className="font-sans font-normal dark:font-light text-xl text-neutral-600 dark:text-white/60 group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors">
                    {client.industry}
                  </span>
                  <span className="font-heading text-[14px] tracking-widest text-neutral-400 dark:text-white/30 capitalize group-hover:text-neutral-700 dark:group-hover:text-white/60 transition-colors">
                    {client.focus}
                  </span>
                </div>

                {/* Floating Arrow */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 -translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 hidden md:flex w-16 h-16 p-[1.5px] rounded-full overflow-hidden items-center justify-center z-10 hover:shadow-[0_0_30px_rgba(99,36,252,0.3)] hover:scale-105 active:scale-95 cursor-pointer isolate">
                  <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                    <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                  </div>
                  <div className="relative w-full h-full rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center z-10 shadow-md">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                    <ArrowRight className="relative z-10 w-6 h-6 text-[#6324FC] group-hover:text-[#6324FC] dark:group-hover:text-white transition-all duration-500" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Evolution (Timeline) */}
      <AgencyTimeline />

      {/* 6. Behind The Scenes */}
      <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-16 md:py-24 relative overflow-hidden border-t border-black/5 dark:border-white/[0.03]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="font-heading text-5xl md:text-7xl leading-[0.85] tracking-tighter capitalize mb-4 text-neutral-900 dark:text-white">
                MORE <br />
                <span className="italic text-[#6324FC]">CLIENT WORK</span>
              </h2>
              <p className="font-sans font-light text-neutral-600 dark:text-white/40 max-w-md">
                See how customers request a moving estimate, browse industrial parts, or shop for groceries.

              </p>
            </div>
            <Link href="/work" className="font-heading text-[14px] text-[#6324FC] tracking-widest capitalize flex items-center gap-2 hover:text-neutral-900 dark:hover:text-white transition-colors font-semibold">
              VIEW ALL WORK <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCaseStudies.map((item, idx) => (
              <Link
                href={`/work/${item.slug}`}
                key={idx}
                className="w-full aspect-[4/3] relative rounded-[2rem] overflow-hidden border border-black/10 dark:border-white/5 bg-white dark:bg-white/[0.02] shadow-md dark:shadow-none group block"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105 pointer-events-none"
                />
                {/* Overlay & Centered Glassmorphism Pill */}
                <div className="absolute inset-0 bg-black/40 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 font-heading text-sm tracking-widest text-white flex items-center gap-2 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                    VIEW PROJECT <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Bottom Slide-up Details */}
                <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-white via-white/80 dark:from-[#060608] dark:via-[#060608]/80 to-transparent pointer-events-none translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-out">
                  <div className="font-heading text-[14px] text-[#6324FC] dark:text-[#00E5FF] tracking-widest mb-2 uppercase font-semibold">
                      {item.category}
                  </div>
                  <h3 className="font-heading text-2xl lg:text-3xl [overflow-wrap:anywhere] text-neutral-900 dark:text-white tracking-tight">
                      {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Outro */}
      <section id="project-quote" className="py-24 flex flex-col items-center justify-center text-center px-6 border-t border-black/10 dark:border-white/5 relative overflow-hidden bg-[#F5F5F0] dark:bg-[#060608]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6324FC]/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

        <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl mb-12 relative z-10 max-w-5xl capitalize tracking-tighter text-neutral-900 dark:text-white">
          Tell Us About <br />{" "}
          <span className="italic text-[#6324FC]">Your Project.</span>
        </h2>

        <button
          onClick={() => openModal()}
          className="group relative z-10 p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-95 hover:shadow-[0_0_30px_rgba(99,36,252,0.3)] hover:scale-105 mb-8 w-full md:w-auto isolate"
        >
          {/* Centered square spinning infinitely to produce a perfect 360-degree rotating border */}
          <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
            <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
          </div>

          <div className="relative w-full h-full px-12 py-6 rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-4 z-10 shadow-xl">
            {/* Flowing background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

            {/* Keep the original button width and wrap points with the new label. */}
            <span className="relative z-10 flex items-center justify-center gap-4 mx-[3.42px] max-[24rem]:-mx-1 font-heading text-xl tracking-widest text-neutral-900 dark:text-white uppercase text-center font-bold">
              REQUEST A PROJECT QUOTE
              <ArrowUpRight className="w-5 h-5 text-[#6324FC] group-hover:text-black dark:group-hover:text-white transition-all duration-500" />
            </span>
          </div>
        </button>

        <div className="flex flex-wrap justify-center gap-8 font-heading text-[14px] text-neutral-500 dark:text-white/40 tracking-widest capitalize relative z-10">
          <span>✓ 4-Step Form</span>
          <span>✓ Budget in USD</span>
          <span>✓ Reply by Email</span>
        </div>
      </section>
    </main>
  );
}
