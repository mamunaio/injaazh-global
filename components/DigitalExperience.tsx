"use client";

import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code,
  Search,
  TrendingUp,
  PenTool,
  LayoutDashboard,
} from "lucide-react";
import { useProjectModal } from "./ProjectModalContext";

gsap.registerPlugin(ScrollTrigger);

export default function DigitalExperience() {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal, openAuditModal } = useProjectModal();

  // Keep the existing desktop tab and action widths when labels change.
  const tabs = [
    { name: "WEBSITES", icon: Code, service: "Web Dev", width: "md:w-[12.164rem]", actionWidth: "md:min-w-[6.97em]" },
    { name: "SEO", icon: Search, service: null, width: "md:w-[10.486rem]", actionWidth: "md:min-w-[7.93em]" },
    { name: "MARKETING", icon: TrendingUp, service: "Marketing", width: "md:w-[10.128rem]", actionWidth: "md:min-w-[8.145em]" },
    { name: "CONTENT", icon: PenTool, service: "Content", width: "md:w-[10.948rem]", actionWidth: "md:min-w-[8.292em]" },
    { name: "STRATEGY", icon: LayoutDashboard, service: "Strategy", width: "md:w-[10.473rem]", actionWidth: "md:min-w-[8.373em]" },
  ];

  // 3D Tilt Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = [
    {
      badge: "ARCHITECTURE // 01",
      headlineSegments: [
        { text: "WEBSITES", type: "solid" },
        { text: "& ONLINE", type: "purple", basis: "5.65em" },
        { text: "STORES", type: "outline" },
      ],
      desc: "We build websites, stores, and custom applications around the tasks your customers need to complete.",
      tags: [
        "NEXT.JS WEB DEVELOPMENT",
        "ENTERPRISE HEADLESS CMS",
        "CUSTOM WEB APPLICATIONS",
      ],
      steps: ["Plan the page structure", "Build responsive templates", "Test the path to purchase"],

      cta: "GET A QUOTE",
    },
    {
      badge: "SEO DOMINANCE // 02",
      headlineSegments: [
        { text: "LOCAL", type: "solid" },
        { text: "& TECHNICAL", type: "purple" },
        { text: "SEO", type: "solid" },
      ],
      desc: "We review how search engines discover your pages and where customers can find your services.",
      tags: [
        "ENTERPRISE SEO AUDIT",
        "INTERNATIONAL SEO STRATEGY",
        "PROGRAMMATIC SEO",
      ],
      steps: ["Review crawling and indexing", "Map searches to service pages", "Prioritize technical fixes"],

      cta: "START YOUR AUDIT",
    },
    {
      badge: "PERFORMANCE // 03",
      headlineSegments: [
        { text: "ADS", type: "solid" },
        { text: "& LANDING", type: "purple" },
        { text: "PAGES", type: "solid" },
      ],
      desc: "We connect campaigns with landing pages and define how to measure inquiries and sales.",
      tags: [
        "GOOGLE & META ADS (PPC)",
        "GROWTH & FUNNEL STRATEGY",
        "CONVERSION RATE OPTIMIZATION",
      ],
      steps: ["Define the audience", "Match ads to landing pages", "Review lead quality"],

      cta: "GET A QUOTE",
    },
    {
      badge: "CREATIVE // 04",
      headlineSegments: [
        { text: "WEBSITE", type: "solid" },
        { text: "COPY &", type: "purple" },
        { text: "BLOGS", type: "solid" },
      ],
      desc: "We turn product details and customer questions into useful pages, articles, and guides.",
      tags: [
        "B2B CONTENT MARKETING",
        "SEO COPYWRITING",
        "TOPICAL AUTHORITY SILOS",
      ],
      steps: ["Plan topics around buyer questions", "Write and edit page content", "Review links and next steps"],

      cta: "GET A QUOTE",
    },
    {
      badge: "STRATEGIC // 05",
      headlineSegments: [
        { text: "WEBSITE", type: "solid" },
        { text: "STRATEGY", type: "purple", basis: "4.85em" },
      ],
      desc: "We work with your team to prioritize the changes that support your business goals.",
      tags: ["POSITIONING", "UX AUDIT", "SCALE"],
      steps: ["Clarify business goals", "Review the customer journey", "Agree on a practical roadmap"],

      cta: "GET A QUOTE",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-[#060608] transition-colors duration-500 overflow-hidden border-t border-white/[0.03]"
    >
      <h2 className="sr-only">
        Our Premium Digital Services: Web Development, SEO, and Marketing
      </h2>

      {/* High-Tech Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M54 48c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm-30 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm-12 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm30-24c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm-12 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm-12 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm30-24c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm-12 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm-12 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4z\' fill=\'%236324FC\' fill-opacity=\'0.03\' fill-rule=\'evenodd\'/%3E%3C/svg%3E')] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Tab Navigation (Glass Pill Style) */}
        <div className="w-full flex justify-center mb-12 md:mb-24 px-4 md:px-0">
          <div className="relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center w-full md:w-auto isolate">
            {/* Centered square spinning infinitely to produce a perfect 360-degree rotating border */}
            <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
              <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
            </div>

            <div className="relative w-full md:w-auto p-1.5 bg-[#060608]/90 backdrop-blur-xl rounded-full flex items-center justify-between md:justify-center gap-1 md:gap-2 z-10">
              {tabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  onMouseEnter={() => setActiveTab(idx)}
                  className={`relative ${tab.width} py-3 md:py-4 rounded-full font-heading text-[14px] sm:text-sm md: tracking-widest transition-all duration-500 flex items-center justify-center ${activeTab === idx
                    ? "px-4 sm:px-5 md:px-8 !text-white flex-grow md:flex-grow-0"
                    : "px-3 sm:px-4 md:px-8 text-neutral-600 dark:text-white/40 hover:text-neutral-900 dark:hover:text-white/70 flex-shrink-0"
                    }`}
                >
                  {activeTab === idx && (
                    <motion.div
                      layoutId="pill"
                      className="absolute inset-0 bg-[#6324FC] rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center justify-center md:shrink-0 ${activeTab === idx ? "!text-white" : ""}`}
                    style={activeTab === idx ? { color: "#ffffff" } : undefined}
                  >
                    <tab.icon
                      className="w-4 h-4 shrink-0"
                      style={activeTab === idx ? { color: "#ffffff", stroke: "#ffffff" } : undefined}
                    />
                    <span
                      className={`whitespace-nowrap transition-all duration-500 overflow-hidden ${activeTab === idx
                        ? "max-w-[200px] opacity-100 ml-2 md:ml-3"
                        : "max-w-0 opacity-0 ml-0 md:max-w-[200px] md:opacity-100 md:ml-3"
                        }`}
                      style={activeTab === idx ? { color: "#ffffff" } : undefined}
                    >
                      {tab.name}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
            >
              {/* Technical Brief */}
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-[1px] bg-[#6324FC]" />
                  <span className="font-heading  text-[12px] tracking-[0.5em] text-[#6324FC] capitalize ">
                    {content[activeTab].badge}
                  </span>
                </div>

                <h3 className="font-heading text-5xl md:text-7xl leading-[0.85] tracking-tighter text-neutral-900 dark:text-white capitalize flex flex-wrap gap-x-4 gap-y-2">
                  {content[activeTab].headlineSegments.map((seg, idx) => {
                    if (seg.type === "purple") {
                      return (
                        <span
                          key={idx}
                          className="inline-block italic text-[#6324FC]"
                          style={"basis" in seg ? { flexBasis: seg.basis } : undefined}
                        >
                          {seg.text}
                        </span>
                      );
                    } else if (seg.type === "outline") {
                      return (
                        <span
                          key={idx}
                          className="inline-block stroke-text opacity-90"
                        >
                          {seg.text}
                        </span>
                      );
                    } else {
                      return (
                        <span key={idx} className="inline-block text-neutral-900 dark:text-white">
                          {seg.text}
                        </span>
                      );
                    }
                  })}
                </h3>

                <p className="font-sans font-light md:text-xl text-neutral-600 dark:text-white/70 leading-relaxed max-w-xl border-l-2 border-[#6324FC]/40 pl-6 md:pl-8">
                  {content[activeTab].desc}
                </p>

                <div className="flex flex-wrap gap-3">
                  {content[activeTab].tags.map((tag, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 bg-white dark:bg-[#6324FC]/10 border border-black/10 dark:border-[#6324FC]/30 font-heading text-[12px] tracking-widest text-neutral-800 dark:text-white/90 capitalize rounded-full whitespace-nowrap shadow-xs dark:shadow-[0_0_15px_rgba(99,36,252,0.1)]"
                    >
                      {tag}
                    </div>
                  ))}
                </div>

                <motion.button
                  onClick={() => {
                    const { service } = tabs[activeTab];
                    if (service === null) openAuditModal();
                    else openModal(service);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 w-full md:w-auto hover:shadow-[0_0_30px_rgba(99,36,252,0.3)] isolate"
                >
                  {/* Centered square spinning infinitely to produce a perfect 360-degree rotating border */}
                  <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                    <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                  </div>

                  <div className="relative w-full h-full px-8 py-4 md:px-12 md:py-5 rounded-full bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10">
                    {/* Flowing background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                    {/* Bouncing/pulsating dot */}
                    <span className="w-2 h-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)] animate-pulse shrink-0 relative z-10" />

                    <span className={`relative z-10 flex items-center justify-center gap-4 font-heading text-lg tracking-tighter text-primary capitalize text-center ${tabs[activeTab].actionWidth}`}>
                      {content[activeTab].cta}
                    </span>
                  </div>
                </motion.button>
              </div>

              {/* Data Visualization Widget with 3D Tilt */}
              <div className="relative group perspective-[1000px]">
                <div className="absolute -inset-10 bg-gradient-to-r from-[#6324FC]/20 to-[#00E5FF]/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

                <motion.div
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }}
                  className="relative bg-white dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-[2rem] lg:rounded-[3rem] p-8 md:p-14 overflow-hidden shadow-xl dark:shadow-2xl dark:shadow-black transition-colors duration-500 hover:border-[#6324FC]/30 dark:hover:border-white/20"
                >
                  {/* Decorative Ambient Glows inside the card */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#6324FC]/10 blur-[80px] rounded-full -mr-32 -mt-32 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00E5FF]/5 blur-[80px] rounded-full -ml-32 -mb-32 pointer-events-none" />

                  {/* Decorative Scan Line */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6324FC] to-transparent animate-scan opacity-30" />

                  <div className="relative" style={{ transform: "translateZ(30px)" }}>
                    <h3 className="mb-6 font-heading text-3xl tracking-tight">What we work on</h3>
                    <ol className="divide-y divide-black/10 dark:divide-white/10">
                      {content[activeTab].steps.map((step, index) => (
                        <li className="flex items-start gap-5 py-6" key={step}>
                          <span className="font-mono text-[#6324FC] dark:text-[#00E5FF]">0{index + 1}</span>
                          <span className="text-lg font-medium leading-snug">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
