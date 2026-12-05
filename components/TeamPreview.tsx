"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe, Mail, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCardSpotlight } from "./ui/CardSpotlight";

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const teamPreviewData = [
  {
    id: "01",
    name: "Md Mamun Hossain",
    role: "Founder & Chief Architect",
    image: "/assets/mamun-professional-profile.png",
    bio: "Architecting high-scale digital flagships, international technical SEO dominance, and high-velocity engineering squads.",
    specialty: "System Architecture & Growth Strategy",
    badge: "FOUNDER",
    color: "#6324FC",
    slug: "md-mamun-hossain",
    website: "/team/md-mamun-hossain",
    email: "mamun@injaazh.com",
    linkedin: "https://www.linkedin.com/in/mdmamunhossain-webdev/",
  },
  {
    id: "02",
    name: "Imtiaz Ahmed",
    role: "Head of Global Operations",
    image: "/assets/team_imtiaz_real.webp",
    bio: "Driving global operational excellence, client SLA compliance, and cross-timezone project delivery with surgical precision.",
    specialty: "Global Delivery & SLA Enforcement",
    badge: "OPERATIONS",
    color: "#00E5FF",
    slug: "imtiaz-ahmed",
    website: "/team/imtiaz-ahmed",
    email: "imtiaz@injaazh.com",
    linkedin: "https://www.linkedin.com/in/imtiaz-cnits/",
  },
  {
    id: "03",
    name: "Sakib Hasan Ruhin",
    role: "Co-Founder & Tech Lead",
    image: "/assets/team_ruhin_real.webp",
    bio: "Translating complex enterprise requirements into lightning-fast Next.js 15 frontends and frictionless digital experiences.",
    specialty: "Next.js 15 & UI Architecture",
    badge: "TECH LEAD",
    color: "#00FFA3",
    slug: "sakib-hasan-ruhin",
    website: "/team/sakib-hasan-ruhin",
    email: "sakib@injaazh.com",
    linkedin: "https://www.linkedin.com/in/sakibhasanruhin/",
  },
  {
    id: "04",
    name: "Ismail Hossain",
    role: "Senior Backend Architect",
    image: "/assets/team_ismail_real.webp",
    bio: "Engineering resilient cloud microservices, high-concurrency database pipelines, and secure API architectures.",
    specialty: "Cloud Infrastructure & APIs",
    badge: "BACKEND ARCHITECT",
    color: "#FF2D55",
    slug: "ismail-hossain",
    website: "/team/ismail-hossain",
    email: "ismail@injaazh.com",
    linkedin: "https://www.linkedin.com/in/ismail-cnits/",
  },
];

function LeadershipCard({
  member,
  idx,
}: {
  member: (typeof teamPreviewData)[0];
  idx: number;
}) {
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets, AmbientGlow } =
    useCardSpotlight(member.color);

  return (
    <motion.div
      tabIndex={0}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: idx * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className="group relative aspect-[3/4.2] rounded-[2.5rem] border border-black/10 dark:border-white/[0.08] transition-all duration-500 overflow-hidden backdrop-blur-xl bg-white dark:bg-[#0A0A0E] shadow-xl dark:shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC]"
      style={hoverStyle}
    >
      <SpotlightOverlay />
      <AmbientGlow />
      <CornerBrackets />

      {/* Member Image with Smooth Grayscale to Color Reveal */}
      <div className="absolute inset-0 grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Rich Cinematic Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-[#060608] dark:via-[#060608]/50 dark:to-transparent opacity-95 group-hover:opacity-90 transition-opacity duration-700" />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(circle at top right, ${member.color}, transparent 60%)`,
        }}
      />

      {/* Top Bar with Member ID and Badge */}
      <div className="absolute top-6 inset-x-6 flex items-center justify-between z-10">
        <span className="font-mono text-[14px] font-semibold text-neutral-700 dark:text-white/50 bg-white/80 dark:bg-[#060608]/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-black/10 dark:border-white/[0.08]">
          {"//"} {member.id}
        </span>
        <span
          className="px-2.5 py-1 rounded-full text-[12px] font-mono font-bold uppercase tracking-wider backdrop-blur-md border"
          style={{
            backgroundColor: `${member.color}15`,
            borderColor: `${member.color}35`,
            color: member.color,
          }}
        >
          {member.badge}
        </span>
      </div>

      {/* Profile Details Container */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col z-10">
        <div
          className="w-8 h-[2px] mb-4 group-hover:w-16 transition-all duration-500 ease-out"
          style={{ backgroundColor: member.color }}
        />

        {/* Role Pill */}
        <div
          className="inline-flex w-fit px-3 py-1 rounded-full text-[12px] font-mono font-semibold tracking-wider uppercase mb-3 border backdrop-blur-md"
          style={{
            backgroundColor: `${member.color}15`,
            borderColor: `${member.color}30`,
            color: member.color,
          }}
        >
          {member.role}
        </div>

        {/* Member Name */}
        <h3 className="font-heading text-2xl sm:text-3xl tracking-tight text-neutral-900 dark:text-white mb-1 leading-tight group-hover:text-[#6324FC] dark:group-hover:text-white transition-colors">
          {member.name.split(" ")[0]} <br />
          <span className="opacity-80 group-hover:opacity-100 transition-opacity">
            {member.name.split(" ").slice(1).join(" ")}
          </span>
        </h3>

        {/* Specialty Pill */}
        <div className="font-mono text-[12px] text-neutral-500 dark:text-white/50 mb-2 truncate">
          {member.specialty}
        </div>

        {/* Expandable Bio & Social Links Drawer */}
        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
          <div className="overflow-hidden">
            <p className="font-sans font-light text-[14px] text-neutral-700 dark:text-white/70 leading-relaxed pt-2 pb-4">
              {member.bio}
            </p>
            <div className="flex items-center gap-2.5 border-t border-black/10 dark:border-white/[0.08] pt-3">
              <Link
                href={member.website}
                className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-neutral-600 dark:text-white/60 hover:text-white hover:border-[#6324FC] hover:bg-[#6324FC] dark:hover:bg-[#6324FC]/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC]"
                aria-label={`View ${member.name}'s profile`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-neutral-600 dark:text-white/60 hover:text-white hover:border-[#00E5FF] hover:bg-[#00E5FF] dark:hover:bg-[#00E5FF]/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                aria-label={`${member.name} on LinkedIn`}
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${member.email}`}
                className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-neutral-600 dark:text-white/60 hover:text-white hover:border-[#00FFA3] hover:bg-[#00FFA3] dark:hover:bg-[#00FFA3]/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FFA3]"
                aria-label={`Email ${member.name} (${member.email})`}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TeamPreview() {
  return (
    <section className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-20 md:py-28 border-t border-black/5 dark:border-white/5 relative overflow-hidden text-neutral-900 dark:text-white">
      {/* Background Ambient Glows - GPU Accelerated */}
      <div className="absolute top-1/3 left-1/4 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(99,36,252,0.12)_0%,transparent_70%)] -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)] translate-x-1/2 pointer-events-none" />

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
              THE COLLECTIVE // LEADERSHIP & ARCHITECTURE
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-16">
            {/* Signature Triad Heading */}
            <div className="max-w-2xl">
              <h2 className="sr-only">
                The Minds Behind Injaazh: Leadership, Web Architects, and Technical SEO Engineers
              </h2>
              <div
                aria-hidden="true"
                className="font-heading text-5xl md:text-7xl leading-[0.88] tracking-tighter text-neutral-900 dark:text-white"
              >
                <span className="mr-3 md:mr-4">THE MINDS</span>
                <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                  BEHIND
                </span>
                <br />
                <span className="stroke-text opacity-95">INJAAZH.</span>
              </div>

              {/* Executive Capability Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mt-6 pt-5 border-t border-black/10 dark:border-white/[0.06]">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-[12px] font-mono text-neutral-700 dark:text-white/70 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                  FOUNDER-LED ARCHITECTURE
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-[12px] font-mono text-neutral-700 dark:text-white/70 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
                  CROSS-TIMEZONE SQUAD
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-[12px] font-mono text-neutral-700 dark:text-white/70 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00FFA3]" />
                  100% IN-HOUSE TALENT
                </div>
              </div>
            </div>

            {/* Editorial Authority Copy */}
            <div className="max-w-lg">
              <p className="font-sans font-light text-neutral-700 dark:text-white/75 text-sm sm:text-base leading-relaxed border-l-2 border-[#6324FC]/60 pl-5 sm:pl-6 py-0.5 mb-4">
                A specialized collective of enterprise software architects, technical SEO scientists, and digital growth engineers — operating with surgical precision to outperform legacy agencies ten times our size.
              </p>
              <div className="flex items-center gap-2 text-[14px] font-mono text-neutral-500 dark:text-white/40 pl-5 sm:pl-6">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>DIRECT ACCESS TO PRINCIPAL ARCHITECTS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16 md:mb-20">
          {teamPreviewData.map((member, idx) => (
            <LeadershipCard key={member.id} member={member} idx={idx} />
          ))}
        </div>

        {/* Global CTA */}
        <div className="flex justify-center">
          <Link href="/team" className="group block w-full md:w-auto relative">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 w-full hover:shadow-[0_0_35px_rgba(99,36,252,0.35)] isolate"
            >
              {/* Infinite 360-degree rotating conic gradient */}
              <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
              </div>

              <div className="relative w-full h-full px-8 py-4 md:px-12 md:py-5 rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                <span className="w-2 h-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)] animate-pulse shrink-0 relative z-10" />

                <span className="relative z-10 flex items-center justify-center gap-4 font-heading md:text-lg tracking-[0.2em] text-neutral-900 dark:text-white uppercase text-center font-bold">
                  MEET THE ENTIRE SQUAD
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
