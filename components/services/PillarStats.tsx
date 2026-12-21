"use client";

import { useMemo, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Briefcase, CalendarCheck, Globe2, Users } from "lucide-react";
import Counter from "@/components/Counter";

/**
 * The same four verified figures on every service page.
 * Update them here when the numbers change.
 */
export const pillarStats = [
  {
    value: "100+",
    label: "Clients served",
    desc: "Businesses we have worked with since 2023, mostly in the US, UK, Canada and Australia.",
    badge: "Clients",
    icon: Users,
    color: "#6324FC",
  },
  {
    value: "50+",
    label: "Projects in 2026",
    desc: "Websites, web apps and SEO projects delivered for clients in 2026.",
    badge: "Projects",
    icon: Briefcase,
    color: "#00E5FF",
  },
  {
    value: "10+",
    label: "Countries",
    desc: "Clients across North America, Europe, the Middle East and Australia.",
    badge: "Reach",
    icon: Globe2,
    color: "#00A86B",
  },
  {
    value: "2023",
    label: "Founded",
    desc: "A focused team that has been building websites and SEO for clients since 2023.",
    badge: "Since",
    icon: CalendarCheck,
    color: "#FF2D55",
  },
];

function hexToRgba(hex: string, alpha: number) {
  const c = hex.replace("#", "");
  const num = parseInt(c, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function MetricSpotlightCard({
  stat,
  idx,
}: {
  stat: {
    value: string;
    label: string;
    desc: string;
    badge: string;
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    color: string;
  };
  idx: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const Icon = stat.icon;

  const colorRgba = useMemo(() => hexToRgba(stat.color, 0.18), [stat.color]);
  const colorBorder = useMemo(() => hexToRgba(stat.color, 0.6), [stat.color]);
  const colorShadow = useMemo(() => hexToRgba(stat.color, 0.22), [stat.color]);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="group relative rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#0c0c12] border border-black/10 dark:border-white/10 transition-all duration-500 motion-safe:hover:-translate-y-2 flex flex-col justify-between overflow-hidden cursor-default shadow-sm"
      style={{
        borderColor: isHovered ? colorBorder : undefined,
        boxShadow: isHovered ? `0 20px 50px ${colorShadow}` : undefined,
      }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) =>
              `radial-gradient(350px circle at ${x}px ${y}px, ${colorRgba}, transparent 70%)`
          ),
        }}
      />

      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${hexToRgba(stat.color, 0.2)} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-20 flex items-center justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-6 shadow-sm"
          style={{
            backgroundColor: isHovered ? stat.color : `${stat.color}15`,
            border: `1px solid ${isHovered ? stat.color : `${stat.color}30`}`,
            boxShadow: isHovered ? `0 0 15px ${hexToRgba(stat.color, 0.4)}` : undefined,
          }}
        >
          <Icon
            className="w-5 h-5 transition-colors duration-500"
            style={{ color: isHovered ? "#ffffff" : stat.color }}
          />
        </div>
        <span
          className="font-heading text-[12px] tracking-widest px-2.5 py-1 rounded-full border uppercase transition-colors duration-300"
          style={{
            backgroundColor: isHovered ? `${stat.color}20` : "transparent",
            borderColor: isHovered ? stat.color : "rgba(128,128,128,0.2)",
            color: isHovered ? stat.color : "inherit",
          }}
        >
          {stat.badge}
        </span>
      </div>

      <div className="relative z-20 mb-2">
        <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-baseline gap-1">
          <Counter value={stat.value} />
        </div>
        <div
          className="font-heading text-[14px] tracking-wider uppercase mt-1 transition-colors duration-300"
          style={{ color: isHovered ? stat.color : undefined }}
        >
          {stat.label}
        </div>
      </div>

      <p className="relative z-20 text-[14px] text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans mt-2 border-t border-black/5 dark:border-white/5 pt-3">
        {stat.desc}
      </p>

      {/* Decorative corner border accents */}
      <div
        className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderColor: stat.color }}
      />
      <div
        className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderColor: stat.color }}
      />
    </motion.div>
  );
}

export default function PillarStats() {
  return (
    <section className="relative w-full overflow-hidden border-b border-black/10 py-16 md:py-20 dark:border-white/10">
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillarStats.map((stat, i) => (
            <MetricSpotlightCard key={stat.label} stat={stat} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
