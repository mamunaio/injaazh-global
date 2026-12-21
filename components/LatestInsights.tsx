"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCardSpotlight } from "./ui/CardSpotlight";
import type { InsightCardDTO } from "@/lib/insightsData";

export type LatestInsightPost = Pick<InsightCardDTO, "slug" | "title" | "excerpt" | "category" | "date" | "readTime" | "image">;

const cardColors = ["#6324FC", "#00E5FF", "#00FFA3"];

function ArticleMagazineCard({
  post,
  idx,
}: {
  post: LatestInsightPost;
  idx: number;
}) {
  const color = cardColors[idx % cardColors.length];
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets, AmbientGlow } =
    useCardSpotlight(color, { elevation: "lift" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className="group relative flex flex-col h-full rounded-[2.5rem] bg-white dark:bg-[#0A0A0E] dark:bg-gradient-to-b dark:from-white/[0.03] dark:to-white/[0.01] border border-black/10 dark:border-white/[0.07] transition-all duration-500 overflow-hidden backdrop-blur-2xl shadow-xl dark:shadow-2xl hover:-translate-y-2 motion-reduce:hover:translate-y-0"
      style={hoverStyle}
    >
      {/* Dynamic Cursor Spotlight & Ambient Glow */}
      <SpotlightOverlay />
      <AmbientGlow />
      <CornerBrackets />

      {/* Top Image Container */}
      <Link href={`/insights/${post.slug}`} className="relative h-64 sm:h-72 w-full overflow-hidden block">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 767px) 100vw, 33vw"
          className="object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out opacity-90 group-hover:opacity-100"
        />
        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent dark:from-[#060608] dark:via-[#060608]/40 dark:to-transparent opacity-90" />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
          style={{ backgroundColor: color }}
        />

        {/* Top Category Badge */}
        <div className="absolute top-6 left-6 z-10">
          <span
            className="px-3.5 py-1.5 backdrop-blur-md text-white font-mono text-[12px] font-semibold tracking-wider uppercase rounded-full border shadow-lg"
            style={{
              backgroundColor: `${color}CC`,
              borderColor: color,
            }}
          >
            {post.category}
          </span>
        </div>

      </Link>

      {/* Content Area */}
      <div className="p-7 sm:p-8 flex flex-col flex-1 relative z-10 justify-between">
        <div>
          {/* Meta Bar */}
          <div className="flex items-center gap-5 mb-5 font-mono text-[12px] text-neutral-500 dark:text-white/45">
            <div className="flex items-center gap-1.5 group-hover:text-neutral-800 dark:group-hover:text-white/70 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-[#6324FC]" />
              {post.date}
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5 group-hover:text-neutral-800 dark:group-hover:text-white/70 transition-colors">
              <Clock className="w-3.5 h-3.5 text-[#00E5FF]" />
              {post.readTime}
            </div>
          </div>

          {/* Title */}
          <Link href={`/insights/${post.slug}`}>
            <h3 className="font-heading text-xl sm:text-2xl tracking-tight text-neutral-900 dark:text-white mb-4 leading-snug group-hover:text-[#6324FC] dark:group-hover:text-[#00E5FF] transition-colors duration-300">
              {post.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/50 text-sm leading-relaxed mb-6 line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="pt-5 border-t border-black/10 dark:border-white/[0.06] mt-auto">
          <Link
            href={`/insights/${post.slug}`}
            className="inline-flex items-center justify-between w-full text-neutral-700 dark:text-white/60 font-mono tracking-wider text-[14px] group/btn transition-colors duration-300 hover:text-neutral-900 dark:hover:text-white"
          >
            <span className="font-semibold uppercase flex items-center gap-2">
              READ ARTICLE
            </span>
            <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] flex items-center justify-center group-hover/btn:bg-[#6324FC] group-hover/btn:border-[#6324FC] group-hover/btn:text-white transition-all duration-300 shadow-sm">
              <ArrowRight className="w-4 h-4 text-neutral-700 dark:text-white/70 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
            </div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function LatestInsights({ posts }: { posts: readonly LatestInsightPost[] }) {
  return (
    <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-20 md:py-28 relative overflow-hidden border-t border-black/5 dark:border-white/5 text-neutral-900 dark:text-white">
      {/* Background Ambient Glows - GPU Accelerated */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(99,36,252,0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <div className="mb-16 md:mb-20">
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
              INSIGHTS & GUIDES
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-16">
            {/* Signature Triad Heading */}
            <div className="max-w-2xl">
              <h2 className="sr-only">
                Insights that drive growth: guides on web design, SEO and marketing
              </h2>
              <div
                aria-hidden="true"
                className="font-heading text-5xl md:text-7xl leading-[0.88] tracking-tighter text-neutral-900 dark:text-white"
              >
                <span className="mr-3 md:mr-4">INSIGHTS</span>
                <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                  THAT
                </span>
                <br />
                <span className="stroke-text opacity-95">DRIVE GROWTH.</span>
              </div>

            </div>

            {/* Editorial Description */}
            <div className="max-w-lg">
              <p className="font-sans font-light text-neutral-700 dark:text-white/75 text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5 sm:pl-6 py-0.5 mb-4">
                Practical guides on websites, SEO and marketing, based on the projects we build for clients.
              </p>
            </div>
          </div>
        </div>

        {/* Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-16 md:mb-20">
          {posts.map((post, idx) => (
            <ArticleMagazineCard key={post.slug} post={post} idx={idx} />
          ))}
        </div>

        {/* Global Hub CTA Button */}
        <div className="flex justify-center">
          <Link href="/insights" className="group block w-full md:w-auto relative">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 w-full hover:shadow-[0_0_35px_rgba(99,36,252,0.35)] isolate"
            >
              {/* Centered spinning conic border */}
              <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
              </div>

              <div className="relative w-full h-full px-8 py-4 md:px-12 md:py-5 rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                <span className="w-2 h-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)] animate-pulse shrink-0 relative z-10" />

                <span className="relative z-10 flex items-center justify-center gap-4 font-heading md:text-lg tracking-[0.2em] text-neutral-900 dark:text-white uppercase text-center font-bold">
                  VIEW ALL ARTICLES
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500 text-[#00E5FF]" />
                </span>
              </div>
            </motion.div>

            <div className="absolute -inset-4 bg-[#6324FC]/10 blur-[30px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}
