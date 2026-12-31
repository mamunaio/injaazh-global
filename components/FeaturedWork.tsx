"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {

  ArrowRight,
  Lock,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getProject, projectLinkLabel } from "@/lib/projectsData";

const cases = [
  { slug: "the-ultrasound-source", location: "United States", image: "/assets/tuss.png" },
  { slug: "aka-moving", location: "Canada", image: "/assets/aka_moving_final.webp" },
  { slug: "deliver-my-motor", location: "United Kingdom" },
  { slug: "salam-medical", location: "Saudi Arabia" },
  { slug: "themesjet", location: "Marketplace", image: "/assets/themes_jet_final.webp" },
  { slug: "nexus-esports", location: "Gaming" },
].flatMap(({ slug, location, image }) => {
  const project = getProject(slug);
  if (!project?.link) return [];
  return [{
    ...project,
    location,
    image: image ?? project.img,
    liveUrl: project.link,
    displayUrl: new URL(project.link).hostname.replace(/^www\./, ""),
  }];
});

type CaseItem = (typeof cases)[number];

function CaseStudyCard({
  project,
  index,
}: {
  project: CaseItem;
  index: number;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(
    useTransform(mouseY, [0, 400], [4, -4]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 400], [-4, 4]),
    springConfig,
  );

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="group relative flex flex-col h-full rounded-3xl bg-white dark:bg-[#09090D] border border-[#E4E4EB] dark:border-white/[0.08] hover:border-[#6324FC]/40 dark:hover:border-white/20 transition-all duration-500 overflow-hidden shadow-[0_10px_35px_-5px_rgba(0,0,0,0.06),0_2px_10px_rgba(0,0,0,0.03)] dark:shadow-2xl hover:shadow-[0_20px_50px_-10px_rgba(99,36,252,0.12)] dark:hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]"
      onMouseMove={handleMouseMove}
      style={{ perspective: 1000 }}
    >
      {/* Background Spotlight following cursor */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) =>
              `radial-gradient(650px circle at ${x}px ${y}px, ${project.accent + "33"}, transparent 50%)`,
          ),
        }}
      />

      {/* Top Safari Mockup Browser Chrome */}
      <div className="relative z-10 flex items-center justify-between px-5 py-3 bg-[#F5F5F8] dark:bg-[#0E0E14] border-b border-[#E8E8EE] dark:border-white/[0.06] rounded-t-3xl transition-colors">
        {/* macOS Traffic Lights */}
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80 group-hover:bg-[#FF5F56] transition-colors" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80 group-hover:bg-[#FFBD2E] transition-colors" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80 group-hover:bg-[#27C93F] transition-colors" />
        </div>

        {/* SSL Domain Bar */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`Visit ${project.displayUrl}`}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/[0.04] border border-[#DFDFE6] dark:border-white/[0.08] text-[12px] font-mono text-[#33333F] dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.08] transition-all shadow-sm dark:shadow-none"
        >
          <Lock className="w-3 h-3 text-emerald-500 dark:text-emerald-400 shrink-0" />
          <span className="truncate max-w-[130px] font-medium">{project.displayUrl}</span>
        </a>

        {/* Status Beacon */}
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[9px] font-mono font-bold tracking-wider text-emerald-600 dark:text-emerald-400/90 uppercase hidden sm:inline">
            {project.kind}
          </span>
        </div>
      </div>

      {/* Interactive Mockup Preview Frame */}
      <div className="relative z-10 p-3 pb-0">
        <Link
          href={`/work/${project.slug}`}
          className="block relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#ECECEF] dark:bg-[#13131A] border border-[#E2E2E8] dark:border-white/5 group/img"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            className="w-full h-full relative"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top filter grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out rounded-2xl"
            />

            {/* Subtle Gradient Veil */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent dark:from-[#09090D] dark:via-[#09090D]/30 dark:to-transparent opacity-75 group-hover:opacity-20 transition-opacity duration-500" />

            {/* Quick Inspection Pill on Image Hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none">
              <span className="px-4 py-2 rounded-full bg-white/95 dark:bg-[#060608]/90 backdrop-blur-md border border-black/10 dark:border-white/20 text-neutral-900 dark:text-white font-mono text-[14px] tracking-wider flex items-center gap-2 shadow-2xl">
                <Sparkles className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]" />
                EXPLORE PROJECT
              </span>
            </div>

          </motion.div>
        </Link>
      </div>

      {/* Card Content & Metadata */}
      <div className="relative z-10 p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Location Header */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className="font-mono text-[12px] tracking-widest uppercase font-semibold flex items-center gap-1.5"
              style={{ color: project.accent }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: project.accent }}
              />
              {project.category}
            </span>
            <span className="font-mono text-[12px] text-neutral-500 dark:text-white/40 tracking-wider font-medium dark:font-normal">
              {project.location}
            </span>
          </div>

          {/* Project Title */}
          <Link href={`/work/${project.slug}`}>
            <h3 className="font-heading text-2xl text-neutral-900 dark:text-white font-bold mb-3 hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors leading-tight group-hover:translate-x-0.5 duration-300">
              {project.title}
            </h3>
          </Link>

          {/* Project Body */}
          <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/60 text-[14px] sm:text-sm leading-relaxed mb-5 line-clamp-3">
            {project.subtitle}
          </p>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className="px-2.5 py-1 rounded-md bg-[#F2F2F6] dark:bg-white/[0.04] border border-[#E4E4EC] dark:border-white/[0.06] text-neutral-700 dark:text-white/70 font-mono text-[12px] tracking-wide font-medium dark:font-normal"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Dual Action Buttons Footer */}
        <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.07] flex items-center gap-3">
          {/* Live Preview Button */}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F4F7] hover:bg-[#EAEAEF] dark:bg-white/[0.05] dark:hover:bg-white/[0.12] border border-[#DFDFE6] dark:border-white/10 hover:border-[#CECED8] dark:hover:border-white/20 text-neutral-900 dark:text-white font-mono text-[12px] tracking-wider uppercase font-semibold transition-all group/btn shadow-sm dark:shadow-none"
          >
              <span>{projectLinkLabel(project)}</span>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-600 dark:text-white/60 group-hover/btn:text-neutral-900 dark:group-hover/btn:text-white transition-colors" />
          </a>

          {/* Detailed Project Button */}
          <Link
            href={`/work/${project.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-neutral-900 dark:text-white font-mono text-[12px] tracking-wider uppercase font-semibold transition-all relative overflow-hidden group/cs shadow-sm dark:shadow-none"
            style={{
              background: `linear-gradient(135deg, ${project.accent}22, ${project.accent}0A)`,
              borderColor: `${project.accent}44`,
              borderWidth: 1,
            }}
          >
            <span className="relative z-10 group-hover/cs:translate-x-[-2px] transition-transform">
              Project
            </span>
            <ArrowRight className="w-3.5 h-3.5 relative z-10 text-neutral-900 dark:text-white group-hover/cs:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedWork() {
  return (
    <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-20 md:py-28 relative overflow-hidden transition-colors duration-500">
      {/* Background Ambience & Lighting */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#6324FC]/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00E5FF]/10 blur-[140px] rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#6324FC]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              className="h-[1px] bg-[#6324FC]"
            />
            <span className="font-mono text-[14px] md:text-sm tracking-[0.5em] text-[#6324FC] uppercase font-semibold">
              SELECTED WORKS
            </span>
          </div>

          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-8">
            <div>
              <h2 className="sr-only">
          Selected websites, products, and design demos
              </h2>
              <div
                aria-hidden="true"
                className="font-heading text-5xl md:text-7xl lg:text-7xl leading-[0.85] tracking-tighter text-neutral-900 dark:text-white transition-colors duration-500"
              >
            SELECTED <br />
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="inline-block italic text-[#6324FC] mr-3 sm:mr-4"
                >
              WEB
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="inline-block stroke-text opacity-90"
                >
              PROJECTS.
                </motion.span>
              </div>
            </div>

            <div className="max-w-xl border-l-2 border-[#6324FC]/40 pl-6 sm:pl-8 py-1">
              <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/70 text-base sm:text-lg leading-relaxed mb-4 transition-colors">
            Browse client websites, an Injaazh product, and a design demo. Open a project to explore the screens or follow its link to see the site.
              </p>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 font-mono text-[14px] tracking-widest text-[#6324FC] hover:text-black dark:hover:text-white uppercase transition-colors"
              >
                <span>EXPLORE ALL PROJECTS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Interactive Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {cases.map((project, idx) => (
            <CaseStudyCard key={project.slug} project={project} index={idx} />
          ))}
        </div>

        {/* Bottom Banner & Full Archive CTA */}
        <div className="mt-16 pt-12 border-t border-black/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 transition-colors">
          <div className="relative">
            <div className="font-mono text-[14px] tracking-widest text-[#6324FC] uppercase mb-1 font-semibold">
              MORE PROJECTS
            </div>
            <div className="font-sans text-neutral-900 dark:text-white/90 text-lg sm:text-xl font-medium max-w-lg transition-colors">
              Filter the portfolio by client websites, templates, design demos, and our own products.
            </div>
          </div>

          <Link href="/work" className="group block w-full md:w-auto shrink-0">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 w-full hover:shadow-[0_0_35px_rgba(99,36,252,0.4)] isolate"
            >
              {/* Rotating Conic Border */}
              <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                <div className="w-[160%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
              </div>

              <div className="relative w-full h-full px-8 py-4 rounded-full bg-[#F5F5F0] dark:bg-[#060608] flex items-center justify-center gap-3.5 z-10 transition-colors duration-500">
                <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF] animate-pulse shrink-0" />
                <span className="font-heading text-sm md:text-base tracking-widest text-neutral-900 dark:text-white uppercase font-bold flex items-center gap-3 transition-colors">
                  VIEW FULL PORTFOLIO
                  <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300 text-[#00E5FF]" />
                </span>
              </div>
            </motion.div>
          </Link>
        </div>
      </div>
    </section>
  );
}
