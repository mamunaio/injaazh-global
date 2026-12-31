"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Globe,
  Clock,
  BarChart2,

  Cpu,

} from "lucide-react";
import Link from "next/link";
import { useProjectModal } from "./ProjectModalContext";
import { useCardSpotlight } from "./ui/CardSpotlight";

const reasons = [
  {
    id: "01",
    icon: Zap,
    title: "One team for your website",
    body: "Plan design, development, content, and search together so each page gives your visitors a clear next step.",
    size: "large",
    color: "#6324FC",
  },
  {
    id: "02",
    icon: Globe,
    title: "Local search",
    body: "We organize service and location pages around the questions customers ask in your market.",
    size: "small",
    color: "#00E5FF",
  },
  {
    id: "03",
    icon: Clock,
    title: "Project communication",
    body: "Agree on a point of contact, a time zone, and an update schedule that works for your team.",
    size: "small",
    color: "#FF2D55",
  },
  {
    id: "04",
    icon: BarChart2,
    title: "Goals you can measure",
    body: "Choose the actions that matter to your business, from a quote request to a completed booking. Use those actions to guide the next round of improvements.",
    size: "large",
    color: "#00FFA3",
  },
];

function FeatureCard({
  item,
  index,
}: {
  item: (typeof reasons)[0];
  index: number;
}) {
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets, AmbientGlow } =
    useCardSpotlight(item.color, { elevation: "lift" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className={`group relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-[#09090D] border border-black/10 dark:border-white/[0.07] p-10 transition-all duration-500 hover:-translate-y-2 motion-reduce:hover:translate-y-0 flex flex-col justify-between shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)] dark:shadow-2xl ${
        index === 0 || index === 3
          ? "md:col-span-3"
          : "md:col-span-3 lg:col-span-3"
      }`}
      style={hoverStyle}
    >
      {/* Dynamic Cursor-Following Radial Spotlight & Ambient Accents */}
      <SpotlightOverlay />
      <AmbientGlow />
      <CornerBrackets />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-8">
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
            className="w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-700 shadow-lg dark:shadow-2xl relative overflow-hidden group-hover:scale-110"
            style={{
              backgroundColor: `${item.color}10`,
              border: `1px solid ${item.color}20`,
            }}
          >
            {/* Liquid Background in Icon Box */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
            <item.icon
              className="w-10 h-10 transition-all duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
              style={{ color: item.color }}
            />
          </motion.div>

          <div className="flex flex-col items-end opacity-40 group-hover:opacity-100 transition-opacity duration-500">
            <span className="font-heading text-[12px] tracking-[0.4em] text-neutral-500 dark:text-white capitalize mb-1">
              ARCHITECTURE
            </span>
            <span className="font-heading text-[12px] tracking-[0.2em] text-[#6324FC] capitalize ">
              {item.id}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-heading text-3xl md:text-4xl tracking-tight text-neutral-900 dark:text-white mb-4 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors duration-500">
            {item.title}
          </h3>

          <p className="font-sans font-light text-lg text-neutral-600 dark:text-white/60 leading-relaxed max-w-xl group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors duration-500">
            {item.body}
          </p>
        </div>
      </div>

      {/* Productive Accents */}

    </motion.div>
  );
}

function AIAuditBanner({ onOpenModal }: { onOpenModal: () => void }) {
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets } =
    useCardSpotlight("#6324FC");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={onOpenModal}
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className="md:col-span-6 rounded-[3rem] group group/audit cursor-pointer relative overflow-hidden mt-6 transition-all duration-500 hover:-translate-y-2 motion-reduce:hover:translate-y-0"
      style={hoverStyle}
    >
      <SpotlightOverlay />
      <CornerBrackets />

      <div className="w-full h-full bg-white dark:bg-[#09090D]/95 border border-black/10 dark:border-transparent backdrop-blur-3xl rounded-[3rem] p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10 transition-colors shadow-lg dark:shadow-none">
        <div className="flex flex-col lg:items-start text-center lg:text-left">
          <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
            <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-white/5 flex items-center justify-center border border-black/10 dark:border-white/10">
              <Cpu className="w-5 h-5 text-neutral-800 dark:text-white animate-spin-slow" />
            </div>
            <span className="font-heading text-[14px] text-[#6324FC] tracking-[0.4em] capitalize ">
              WEBSITE REVIEW
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl text-neutral-900 dark:text-white leading-none tracking-tighter mb-6 capitalize ">
            Get Your <br />
            <span className="italic text-[#6324FC] dark:text-[#00E5FF]">Free Audit</span>
          </h2>
          <p className="font-sans font-light text-neutral-600 dark:text-white/80 text-xl max-w-xl leading-relaxed">
              Start with an automated check of your site. Share your goals to discuss the findings and possible next steps with our team.

          </p>
        </div>

        <div className="relative flex-shrink-0">
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal();
            }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden group/btn px-8 md:px-12 py-4 md:py-6 bg-[#6324FC] text-white rounded-2xl font-heading text-lg tracking-widest shadow-xl flex items-center justify-center gap-4 w-full md:w-auto cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#09090D]"
          >
            {/* Horizontal Color Sweep Gradient Overlay */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] origin-left scale-x-0 [transform:scaleX(0)] transition-[transform,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/audit:scale-x-100 group-hover/audit:[transform:scaleX(1)] group-hover/btn:scale-x-100 group-hover/btn:[transform:scaleX(1)] group-focus-within/btn:scale-x-100 group-focus-within/btn:[transform:scaleX(1)] motion-reduce:transition-none"
              style={{
                background: "linear-gradient(90deg, #6324FC 0%, #8B5CF6 100%)",
                transformOrigin: "left",
              }}
            />

            {/* Button Content - Guaranteed Stacking Above Sweep Overlay */}
            <span className="relative z-10 flex items-center justify-center gap-3 select-none pointer-events-none">
              <span>START YOUR FREE AUDIT</span>
              <span aria-hidden="true">⚡</span>
            </span>
          </motion.button>
          {/* Decorative background element for the button area */}
          <div className="absolute inset-0 bg-[#6324FC]/20 blur-[80px] -z-10 rounded-full scale-150 animate-pulse" />
        </div>
      </div>

      {/* Moving background lines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent animate-scan" />
      </div>
    </motion.div>
  );
}

export default function WhyChoose() {
  const { openAuditModal } = useProjectModal();

  return (
    <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] pt-20 md:pt-28 pb-20 md:pb-28 relative overflow-hidden text-neutral-900 dark:text-white">
      {/* Enhanced Background Ambience - GPU Accelerated */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(99,36,252,0.1)_0%,transparent_70%)] -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)] translate-x-1/2 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-20">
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
            HOW WE WORK
            </span>
          </div>

          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-12">
            <div>
              <h2 className="sr-only">
            Working with Injaazh
              </h2>
              <div
                aria-hidden="true"
                className="font-heading text-5xl md:text-7xl leading-[0.88] tracking-tighter text-neutral-900 dark:text-white"
              >
                <span className="mr-3 md:mr-4">THE</span>
                <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                  INJAAZH
                </span>
                <br />
                <span className="stroke-text opacity-95">ADVANTAGE.</span>
              </div>

              <p className="font-sans font-light text-neutral-700 dark:text-white/75 text-sm sm:text-base leading-relaxed mt-6 max-w-xl border-l-2 border-[#6324FC]/60 pl-5 sm:pl-6 py-0.5">
              See how our team approaches real client websites, from a medical equipment catalog to a bilingual moving service.
              </p>

            </div>

            <div className="max-w-xl">
            <Link href="/work?category=clients" className="inline-flex items-center gap-2 rounded-full bg-[#6324FC] px-6 py-4 font-semibold text-white hover:underline">
              Explore client websites ↗
            </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {reasons.map((item, idx) => (
            <FeatureCard key={item.id} item={item} index={idx} />
          ))}

          <AIAuditBanner onOpenModal={openAuditModal} />
        </div>
      </div>
    </section>
  );
}
