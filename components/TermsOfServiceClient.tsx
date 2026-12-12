"use client";

import { useState, useEffect, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  FileText,
  Lock,
  Globe2,
  Mail,
  Copy,
  Check,
  Printer,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Scale,
  Briefcase,
  Code2,
  CreditCard,
  AlertTriangle,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

// -------------------------------------------------------------
// 1. At-a-Glance Commercial Summary Cards
// -------------------------------------------------------------
const summaryCards = [
  {
    id: "01",
    tag: "IP OWNERSHIP",
    value: "100% Yours",
    label: "Full Deliverable Assignment",
    detail:
      "Upon cleared final payment, bespoke source code and custom design deliverables are assigned exclusively to you.",
    status: "CLEAR IP BOUNDARIES",
    icon: Code2,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "02",
    tag: "POST-LAUNCH SLA",
    value: "30 Days",
    label: "Defect Remediation Warranty",
    detail:
      "Critical P1/P2 bugs deviating from your signed Statement of Work are fixed at zero additional cost post-launch.",
    status: "QUALITY GUARANTEED",
    icon: ShieldCheck,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    tag: "BILLING STANDARD",
    value: "50 / 25 / 25",
    label: "Milestone Schedule · Net-15",
    detail:
      "Transparent fixed-scope milestones (kickoff, UAT, production launch) or monthly-in-advance retainers per SOW.",
    status: "CUSTOMIZABLE PER SOW",
    icon: CreditCard,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "04",
    tag: "CONFIDENTIALITY",
    value: "Mutual NDA",
    label: "Enterprise Trade-Secret Shield",
    detail:
      "Strict confidentiality protects your architecture, data, and roadmap — with signed NDAs available pre-discovery.",
    status: "ENGLAND & WALES LAW",
    icon: Lock,
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 2. Payment Schedules & Commercial Milestones Table
// -------------------------------------------------------------
const paymentSchedules = [
  {
    model: "Fixed-Scope Builds & Flagship Launches",
    structure: "50% Kickoff Deposit · 25% UAT Delivery · 25% Production Launch",
    terms: "Net-15 from invoice date (or prior to production repo transfer)",
  },
  {
    model: "Dedicated Senior Pods & Growth Retainers",
    structure: "100% Monthly in Advance prior to sprint allocation",
    terms: "Net-15 (30 days' written notice to modify or cancel)",
  },
  {
    model: "Fixed Audits (Technical SEO, UX & BI Blueprints)",
    structure: "100% Upfront (or 50% / 50% for multi-week enterprise audits)",
    terms: "Net-15 · Deliverable released upon cleared milestone payment",
  },
];

// -------------------------------------------------------------
// 3. 4-Card Intellectual Property Breakdown
// -------------------------------------------------------------
const ipBreakdown = [
  {
    tag: "ASSIGNED TO CLIENT",
    title: "Bespoke Deliverables",
    detail:
      "All custom source code, brand systems, UI components, and copy created specifically for your SOW are assigned to Client upon receipt of 100% cleared payment.",
    lightAccent: "#087C59",
    darkAccent: "#00FFA3",
  },
  {
    tag: "RETAINED + LICENSED",
    title: "Injaazh Background IP",
    detail:
      "Pre-existing internal boilerplates, audit scripts, and engineering utilities remain Injaazh Global property, with a perpetual, royalty-free license for Client to run them inside the deliverable.",
    lightAccent: "#5220C6",
    darkAccent: "#A78BFA",
  },
  {
    tag: "STANDARD LICENSES",
    title: "Open-Source Software (OSS)",
    detail:
      "Modern stacks (such as Next.js, React, Tailwind CSS, and PostgreSQL) remain governed by their respective permissive open-source licenses (e.g., MIT, Apache 2.0).",
    lightAccent: "#087889",
    darkAccent: "#00E5FF",
  },
  {
    tag: "MUTUAL PROTECTION",
    title: "Client Assets & Portfolio Rights",
    detail:
      "Client warrants full rights to all logos, fonts, copy, and data supplied to us. Unless restricted by NDA, Injaazh may display completed work in our portfolio (/work) unless Client opts out in writing.",
    lightAccent: "#B45309",
    darkAccent: "#FBBF24",
  },
];

// -------------------------------------------------------------
// 4. Table of Contents Metadata (14 Structured Clauses)
// -------------------------------------------------------------
const TOC_ITEMS = [
  { id: "scope-precedence", num: "01", title: "Scope & Order of Precedence" },
  { id: "website-tools", num: "02", title: "Website Use & Free Tools" },
  { id: "sow-changes", num: "03", title: "Statements of Work & Changes" },
  { id: "client-responsibilities", num: "04", title: "Client Responsibilities & Delays" },
  { id: "fees-billing", num: "05", title: "Fees, Milestones & Late Interest" },
  { id: "ip-ownership", num: "06", title: "Intellectual Property Rights" },
  { id: "confidentiality-nda", num: "07", title: "Confidentiality & Data Protection" },
  { id: "warranties-sla", num: "08", title: "30-Day Warranty & Exclusions" },
  { id: "third-party-seo", num: "09", title: "Third-Party, SEO & Ads Disclaimer" },
  { id: "termination", num: "10", title: "Term, Termination & Wind-Down" },
  { id: "non-solicitation", num: "11", title: "Non-Solicitation of Personnel" },
  { id: "indemnity-liability", num: "12", title: "Indemnification & Liability Cap" },
  { id: "governing-law", num: "13", title: "Governing Law & Disputes" },
  { id: "updates-contact", num: "14", title: "Updates & Legal Contact" },
] as const;

export default function TermsOfServiceClient() {
  const [activeId, setActiveId] = useState<string>(TOC_ITEMS[0].id);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Scroll-spy for Desktop Sticky TOC
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-18% 0px -72% 0px" }
    );

    TOC_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function jumpToSection(e: MouseEvent<HTMLAnchorElement>, id: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
    setMobileTocOpen(false);
  }

  function handleCopyLegalEmail() {
    try {
      navigator.clipboard?.writeText("legal@injaazh.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Ignore clipboard permission errors gracefully
    }
  }

  const activeTocItem = TOC_ITEMS.find((t) => t.id === activeId) ?? TOC_ITEMS[0];

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. ARCHITECTURAL LEGAL HERO & 4 COMMERCIAL SUMMARY CARDS
            ========================================================= */}
        <section
          aria-labelledby="terms-hero-title"
          className="relative w-full pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-20 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[680px] h-[680px] bg-[radial-gradient(circle,rgba(99,36,252,0.13)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.18)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(0,229,255,0.1)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Scale aria-hidden="true" className="w-3.5 h-3.5" />
                  LEGAL &amp; COMPLIANCE {"//"} TERMS OF SERVICE
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5" />
                  EFFECTIVE: DECEMBER 12, 2026
                </span>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                DOC ID: INJ-TOS-2026-V2
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
              <div className="lg:col-span-7">
                <h1
                  id="terms-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  TERMS OF{" "}
                  <span className="stroke-text">SERVICE</span>
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">.</span>
                </h1>
              </div>

              <div className="lg:col-span-5 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-4">
                  Clear commercial rules governing your use of{" "}
                  <strong className="font-medium text-neutral-900 dark:text-white">
                    injaazh.com
                  </strong>{" "}
                  and B2B engineering, design, SEO, and strategy engagements with{" "}
                  <strong className="font-medium text-neutral-900 dark:text-white">
                    Injaazh Global
                  </strong>
                  .
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/55">
                  <span>Website Use</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>B2B Agency MSA Baseline</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>England &amp; Wales Law</span>
                </div>
              </div>
            </div>

            {/* 4 At-a-Glance Commercial Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {summaryCards.map((card) => {
                const Icon = card.icon;
                return (
                  <CardSpotlight
                    key={card.id}
                    color={card.accent}
                    elevation="lift"
                    style={
                      {
                        "--tos-val-light": card.lightAccent,
                        "--tos-val-dark": card.accent,
                      } as CSSProperties
                    }
                    className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#0B0B10]/90 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.16)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)`,
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: `${card.accent}18`,
                            border: `1px solid ${card.accent}35`,
                          }}
                        >
                          <Icon
                            aria-hidden="true"
                            className="w-5 h-5 text-[color:var(--tos-val-light)] dark:text-[color:var(--tos-val-dark)]"
                          />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                          {card.id} {"//"} {card.tag}
                        </span>
                      </div>

                      <div className="font-heading text-2xl sm:text-3xl font-bold tracking-tight mb-1.5 text-[color:var(--tos-val-light)] dark:text-[color:var(--tos-val-dark)]">
                        {card.value}
                      </div>

                      <h2 className="font-heading normal-case text-base font-bold text-neutral-900 dark:text-white mb-2">
                        {card.label}
                      </h2>

                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/65 font-light leading-relaxed mb-4">
                        {card.detail}
                      </p>

                      <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: card.accent }}
                        />
                        <span>{card.status}</span>
                      </div>
                    </div>
                  </CardSpotlight>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            2. TWO-COLUMN EDITORIAL LEGAL READER
            ========================================================= */}
        <section
          aria-label="Terms of Service Clauses"
          className="relative w-full py-14 sm:py-20 md:py-24 bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            {/* Mobile & Tablet (< lg): Collapsible Jump-to-Section Bar */}
            <div className="lg:hidden mb-8 print:hidden">
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] shadow-sm overflow-hidden">
                <button
                  type="button"
                  aria-expanded={mobileTocOpen}
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  className="normal-case font-sans w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer touch-manipulation"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      JUMP TO SECTION ({activeTocItem.num} / 14)
                    </div>
                    <div className="font-heading text-base font-bold text-neutral-900 dark:text-white truncate mt-0.5">
                      {activeTocItem.title}
                    </div>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 shrink-0 text-neutral-500 dark:text-white/60 transition-transform duration-300 ${
                      mobileTocOpen ? "rotate-180 text-[#6324FC]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileTocOpen && (
                    <motion.nav
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      aria-label="Mobile terms navigation"
                      className="overflow-hidden border-t border-black/[0.08] dark:border-white/[0.08]"
                    >
                      <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {TOC_ITEMS.map((item) => {
                          const isActive = item.id === activeId;
                          return (
                            <a
                              key={item.id}
                              href={`#${item.id}`}
                              onClick={(e) => jumpToSection(e, item.id)}
                              className={`normal-case font-sans px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-colors ${
                                isActive
                                  ? "bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA] font-semibold"
                                  : "text-neutral-700 dark:text-white/70 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                              }`}
                            >
                              <span className="font-mono text-[10px] opacity-60">
                                {item.num}
                              </span>
                              <span className="truncate">{item.title}</span>
                            </a>
                          );
                        })}
                      </div>
                    </motion.nav>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* LEFT 4 COLUMNS (Desktop): Sticky TOC & Legal Tools */}
              <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 space-y-5 print:hidden">
                <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/[0.07] dark:border-white/[0.07]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      TABLE OF CONTENTS
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400 dark:text-white/40">
                      14 CLAUSES
                    </span>
                  </div>

                  <nav
                    aria-label="Terms of service sections"
                    className="space-y-0.5 max-h-[52vh] overflow-y-auto pr-1"
                  >
                    {TOC_ITEMS.map((item) => {
                      const isActive = item.id === activeId;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={(e) => jumpToSection(e, item.id)}
                          className={`normal-case font-sans group relative flex items-center gap-3 px-3.5 py-2 rounded-xl text-[13px] transition-all duration-200 ${
                            isActive
                              ? "bg-[#6324FC]/10 text-[#5220C6] dark:text-white font-semibold"
                              : "text-neutral-600 dark:text-white/60 hover:text-neutral-900 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-[#6324FC]"
                            />
                          )}
                          <span
                            className={`font-mono text-[11px] shrink-0 ${
                              isActive
                                ? "text-[#6324FC] dark:text-[#00E5FF] font-bold"
                                : "text-neutral-400 dark:text-white/35"
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="truncate">{item.title}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>

                {/* Related Legal Documents & Utilities */}
                <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 shadow-sm space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 font-semibold">
                    RELATED LEGAL DOCUMENTS
                  </div>

                  <div className="space-y-2">
                    {[
                      { label: "Privacy Policy", href: "/privacy-policy" },
                      { label: "Data Deletion Instructions", href: "/data-deletion" },
                      { label: "Cookie Policy", href: "/cookies" },
                    ].map((doc) => (
                      <Link
                        key={doc.href}
                        href={doc.href}
                        className="normal-case font-sans flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.02] text-sm text-neutral-700 dark:text-white/80 hover:border-[#6324FC]/45 hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <FileText aria-hidden="true" className="w-3.5 h-3.5 opacity-60" />
                          {doc.label}
                        </span>
                        <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-black/[0.07] dark:border-white/[0.07] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="normal-case font-mono flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] hover:border-[#6324FC]/45 text-[11px] uppercase tracking-[0.14em] font-semibold text-neutral-700 dark:text-white/80 transition-colors cursor-pointer"
                    >
                      <Printer aria-hidden="true" className="w-3.5 h-3.5" />
                      Print / PDF
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyLegalEmail}
                      className="normal-case font-mono flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-[#F8F7F4] dark:bg-white/[0.03] hover:border-[#6324FC]/45 text-[11px] uppercase tracking-[0.14em] font-semibold text-neutral-700 dark:text-white/80 transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="w-3.5 h-3.5" />
                          Copy Email
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </aside>

              {/* RIGHT 8 COLUMNS: READABLE LEGAL DOCUMENT CANVAS */}
              <article className="lg:col-span-8 space-y-8">
                {/* Executive Commercial Callout */}
                <div className="rounded-3xl border border-[#6324FC]/25 bg-white dark:bg-[#0B0B10] p-6 sm:p-8 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#6324FC]/12 border border-[#6324FC]/25 flex items-center justify-center text-[#5220C6] dark:text-[#A78BFA] shrink-0">
                      <Briefcase aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        HOW THESE TERMS APPLY
                      </div>
                      <p className="text-sm sm:text-base text-neutral-700 dark:text-white/80 font-light leading-relaxed">
                        Sections 01–02 govern every visitor accessing{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          injaazh.com
                        </strong>{" "}
                        and our free diagnostic tools. Sections 03–14 form our standard B2B Master Service Terms for agency engagements — where a client executes a bespoke Master Service Agreement (MSA) or Statement of Work (SOW), that signed contract takes precedence over any conflicting term here.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Main 14-Clause Document Stack */}
                <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 sm:p-10 lg:p-12 shadow-sm divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                  {/* 01. Scope & Order of Precedence */}
                  <section id="scope-precedence" className="scroll-mt-28 pb-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 01 {"//"} AGREEMENT &amp; PRECEDENCE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Acceptance, Scope &amp; Order of Precedence
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Injaazh Global
                        </strong>{" "}
                        (&ldquo;Injaazh,&rdquo; &ldquo;Agency,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) and you, or the business entity you represent (&ldquo;Client,&rdquo; &ldquo;Visitor,&rdquo; or &ldquo;you&rdquo;). By accessing{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          https://injaazh.com
                        </strong>
                        , submitting a project inquiry, approving a proposal, or paying a deposit, you agree to these Terms and represent that you are at least 18 years old and authorized to bind your organization.
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Order of Precedence:
                        </strong>{" "}
                        For commercial projects, our relationship is governed in descending priority by: (1) a mutually executed Master Service Agreement (MSA) or custom Data Processing Addendum (DPA); (2) the applicable executed Statement of Work (SOW) or proposal; and (3) these online Terms of Service.
                      </p>
                    </div>
                  </section>

                  {/* 02. Website Acceptable Use & Free Diagnostic Tools */}
                  <section id="website-tools" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 02 {"//"} WEBSITE &amp; DIAGNOSTIC TOOLS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Website Acceptable Use &amp; Free Tools Disclaimer
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        All editorial articles, case studies, interactive interfaces, trademarks, and source code published on{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          injaazh.com
                        </strong>{" "}
                        are owned by or licensed to Injaazh Global. You may browse and link to our pages for legitimate business evaluation, but you agree not to:
                      </p>
                      <ul className="list-disc pl-5 space-y-1.5">
                        <li>Scrape, mirror, or republish our portfolio imagery, copy, or design systems without written consent;</li>
                        <li>Bypass rate limits, probe vulnerabilities, or flood public endpoints (<code className="font-mono text-xs">/api/pipeline</code>, <code className="font-mono text-xs">/api/careers</code>, <code className="font-mono text-xs">/api/analyze</code>, <code className="font-mono text-xs">/api/newsletter</code>, <code className="font-mono text-xs">/api/data-deletion</code>) with automated spam or malicious payloads; or</li>
                        <li>Submit third-party URLs or personal data you are not authorized to share.</li>
                      </ul>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Informational &ldquo;AS-IS&rdquo; Tools Disclaimer:
                        </strong>{" "}
                        Any free website speed/SEO audit results (<code className="font-mono text-xs">/api/analyze</code>), ROI estimators, or interactive Benchmark Studios displayed on this site are provided &ldquo;AS-IS&rdquo; for general illustration only. They rely on third-party APIs (such as Google PageSpeed Insights) and modeled benchmarks and do not constitute binding performance guarantees or professional legal/financial advice.
                      </p>
                    </div>
                  </section>

                  {/* 03. Engagements, SOWs & Change Requests */}
                  <section id="sow-changes" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 03 {"//"} COMMERCIAL SCOPE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Engagements, Statements of Work &amp; Change Orders
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Every paid engineering, UI/UX design, SEO, content, marketing, or strategy project is defined in a written Statement of Work (SOW) or accepted proposal specifying deliverables, technical stack, milestones, timeline assumptions, and fees. We perform all services with reasonable skill, care, and industry-standard engineering practices.
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Change Requests (Scope Creep Control):
                        </strong>{" "}
                        Requests for additional features, extra revision rounds, new integrations, or architectural changes outside the agreed SOW require a written Change Request detailing adjusted fees and delivery dates before work begins.
                      </p>
                    </div>
                  </section>

                  {/* 04. Client Responsibilities & Schedule Adjustments */}
                  <section id="client-responsibilities" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 04 {"//"} COOPERATION &amp; UAT
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Client Responsibilities, Approvals &amp; Delays
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Timely project delivery depends on active partnership. Client agrees to designate a primary decision-maker and provide required brand assets, copy, third-party API credentials, hosting access, and milestone feedback promptly.
                      </p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            UAT &amp; Acceptance Window:
                          </strong>{" "}
                          Unless otherwise stated in the SOW, Client has five (5) business days to review delivered staging milestones and report spec deviations in writing; otherwise, the milestone is deemed accepted so sprints can proceed.
                        </li>
                        <li>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Client-Caused Delays:
                          </strong>{" "}
                          If a project stalls for more than ten (10) business days due to delayed Client inputs or approvals, delivery dates adjust proportionally, and Injaazh Global may reallocate team capacity or invoice completed work-to-date.
                        </li>
                      </ul>
                    </div>
                  </section>

                  {/* 05. Fees, Payment Milestones & Late Payments */}
                  <section id="fees-billing" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 05 {"//"} FINANCIAL TERMS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Fees, Payment Milestones &amp; Late Payments
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      Unless superseded by a signed SOW, standard billing schedules operate in USD, GBP, or AUD (exclusive of applicable VAT, sales tax, or bank transfer charges):
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-black/[0.08] dark:border-white/[0.09]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#F5F5F0] dark:bg-white/[0.04] border-b border-black/[0.08] dark:border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/60">
                            <th className="py-3.5 px-4 font-semibold">Engagement Model</th>
                            <th className="py-3.5 px-4 font-semibold">Default Schedule</th>
                            <th className="py-3.5 px-4 font-semibold">Payment Terms</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                          {paymentSchedules.map((row) => (
                            <tr key={row.model} className="bg-white dark:bg-transparent">
                              <td className="py-3.5 px-4 font-semibold text-neutral-900 dark:text-white align-top">
                                {row.model}
                              </td>
                              <td className="py-3.5 px-4 text-neutral-700 dark:text-white/75 align-top leading-relaxed">
                                {row.structure}
                              </td>
                              <td className="py-3.5 px-4 text-neutral-500 dark:text-white/60 align-top leading-relaxed">
                                {row.terms}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <strong className="font-semibold text-neutral-900 dark:text-white">
                        Overdue Invoices &amp; Suspension:
                      </strong>{" "}
                      Undisputed invoices overdue past Net-15 may accrue interest at 1.5% per month (or the maximum statutory rate permitted under the Late Payment of Commercial Debts (Interest) Act 1998, where applicable). Following seven (7) calendar days&apos; written overdue notice, Injaazh Global may pause active sprints, withhold staging access, or defer final repository transfer until cleared payment is received. Third-party cloud hosting, domains, stock licenses, and ad-media budgets are billed directly to Client&apos;s accounts unless expressly bundled in the SOW.
                    </p>
                  </section>

                  {/* 06. Intellectual Property Ownership */}
                  <section id="ip-ownership" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 06 {"//"} INTELLECTUAL PROPERTY
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Intellectual Property Ownership, Open Source &amp; Portfolio Rights
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {ipBreakdown.map((item) => (
                        <div
                          key={item.title}
                          style={
                            {
                              "--ip-light": item.lightAccent,
                              "--ip-dark": item.darkAccent,
                            } as CSSProperties
                          }
                          className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] font-semibold text-[color:var(--ip-light)] dark:text-[color:var(--ip-dark)]">
                            {item.tag}
                          </div>
                          <h3 className="font-heading normal-case text-base font-bold text-neutral-900 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/70 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 07. Confidentiality & Data Protection */}
                  <section id="confidentiality-nda" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 07 {"//"} NDA &amp; PRIVACY
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Confidentiality, Mutual NDA &amp; Data Protection
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Each party agrees to hold the other party&apos;s non-public technical, financial, product, and business information (&ldquo;Confidential Information&rdquo;) in strict confidence using at least reasonable care, and to use it solely to evaluate or perform the engagement. This obligation survives for three (3) years after termination (and indefinitely for statutory trade secrets), excluding information that becomes public without breach, was lawfully known beforehand, or is required by law to be disclosed.
                      </p>
                      <p>
                        Personal data collected on our website is governed by our{" "}
                        <Link
                          href="/privacy-policy"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4 hover:opacity-80"
                        >
                          Privacy Policy
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/cookies"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4 hover:opacity-80"
                        >
                          Cookie Policy
                        </Link>
                        . Where Injaazh Global processes end-user personal data on a Client&apos;s behalf, the parties will execute a compliant Data Processing Addendum (DPA) under GDPR / UK GDPR.
                      </p>
                    </div>
                  </section>

                  {/* 08. 30-Day Post-Deployment Warranty & Exclusions */}
                  <section id="warranties-sla" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 08 {"//"} DEFECT WARRANTY
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      30-Day Post-Deployment Warranty &amp; Exclusions
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Custom web applications and websites built under a fixed-scope SOW include a{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          thirty (30) calendar day Post-Deployment Warranty
                        </strong>{" "}
                        starting on production launch (or UAT acceptance if launch is delayed by Client). During this window, Injaazh Global will remediate reproducible P1/P2 defects that materially fail to conform to the signed SOW at no extra charge.
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Exclusions:
                        </strong>{" "}
                        This warranty does not cover issues resulting from (a) code or CMS modifications made by Client or third parties without our approval; (b) third-party SaaS, browser, plugin, or API deprecations/outages; (c) hosting or DNS misconfigurations managed outside Injaazh; or (d) new feature requests. Ongoing SLA maintenance and upgrades are available via a separate Retainer Agreement. Except as expressly stated herein, all implied warranties (including merchantability or fitness for a particular purpose) are excluded to the fullest extent permitted by law.
                      </p>
                    </div>
                  </section>

                  {/* 09. Third-Party Platforms, SEO & Advertising Disclaimers */}
                  <section id="third-party-seo" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 09 {"//"} EXTERNAL PLATFORMS &amp; GROWTH
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Third-Party Platforms, SEO &amp; Advertising Disclaimers
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Our deliverables frequently integrate with third-party platforms we do not own or control — including Google Search, Google Ads, Meta/WhatsApp Business, Shopify, Vercel, Cloudflare, Stripe, BigQuery, and third-party APIs. Client acknowledges that:
                      </p>
                      <ul className="list-disc pl-5 space-y-1.5">
                        <li>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            No Guaranteed Rankings or ROAS:
                          </strong>{" "}
                          While we apply evidence-backed Technical SEO, CRO, and paid acquisition methods, search engine algorithms, ad auction pricing, and platform policies change independently of Injaazh Global; we cannot guarantee specific rankings, organic traffic volumes, or advertising returns.
                        </li>
                        <li>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Third-Party Accounts &amp; Compliance:
                          </strong>{" "}
                          Client remains responsible for complying with third-party platform terms, maintaining active billing methods on ad/cloud accounts, and any platform-level account suspensions or outages.
                        </li>
                      </ul>
                    </div>
                  </section>

                  {/* 10. Term, Termination & Wind-Down */}
                  <section id="termination" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 10 {"//"} EXIT &amp; WIND-DOWN
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Term, Termination &amp; Handover
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <ul className="list-disc pl-5 space-y-2">
                        <li>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Monthly Retainers:
                          </strong>{" "}
                          Either party may terminate an ongoing retainer by giving at least thirty (30) calendar days&apos; written notice prior to the next billing cycle.
                        </li>
                        <li>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Fixed-Scope Convenience Termination:
                          </strong>{" "}
                          Client may cancel an active SOW upon written notice, subject to payment for all completed milestones, prorated work-in-progress performed through the termination date, and any non-cancellable third-party commitments approved by Client. Kickoff deposits covering reserved engineering capacity are non-refundable once sprint work commences.
                        </li>
                        <li>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Termination for Cause:
                          </strong>{" "}
                          Either party may terminate immediately if the other commits a material breach that remains uncured fourteen (14) calendar days after written notice (or enters insolvency). Upon receipt of all undisputed fees owed, Injaazh Global will cleanly hand over all paid-for deliverables and repositories.
                        </li>
                      </ul>
                    </div>
                  </section>

                  {/* 11. Non-Solicitation */}
                  <section id="non-solicitation" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 11 {"//"} TEAM PROTECTION
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Non-Solicitation of Agency Personnel
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      During any active engagement and for twelve (12) months following its completion, Client agrees not to directly solicit, recruit, or hire as an employee or independent contractor any Injaazh Global engineer, designer, strategist, or specialist who materially worked on Client&apos;s project without our prior written consent (which may be subject to an agreed conversion fee). This clause does not prohibit good-faith general public job advertisements not specifically targeted at Injaazh personnel.
                    </p>
                  </section>

                  {/* 12. Mutual Indemnification & Limitation of Liability */}
                  <section id="indemnity-liability" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 12 {"//"} RISK ALLOCATION
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Mutual Indemnification &amp; Limitation of Liability
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          12.1 Mutual Indemnification:
                        </strong>{" "}
                        Injaazh Global shall indemnify Client against finally awarded third-party damages arising from a claim that original bespoke deliverables authored by Injaazh directly infringe a third party&apos;s copyright or trade secret (excluding open-source components or Client-directed specifications). Conversely, Client shall indemnify Injaazh Global against third-party claims arising from (a) Client-supplied materials, trademarks, datasets, or product claims; (b) Client&apos;s regulatory non-compliance in its industry; or (c) unauthorized modifications to our deliverables.
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          12.2 Exclusion of Indirect Damages &amp; Liability Cap:
                        </strong>{" "}
                        Subject to Section 12.3, neither party shall be liable for indirect, special, incidental, or consequential losses — including loss of profits, lost revenue, loss of goodwill, business interruption, or search-ranking fluctuations. To the fullest extent permitted by law, Injaazh Global&apos;s total aggregate liability arising under or in connection with any SOW or these Terms (whether in contract, tort including negligence, or statutory duty) shall not exceed the{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          total fees actually paid by Client under the applicable SOW during the six (6) months
                        </strong>{" "}
                        immediately preceding the event giving rise to the claim (or £500 GBP for unpaid website visitors).
                      </p>

                      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-5 flex items-start gap-3.5">
                        <AlertTriangle
                          aria-hidden="true"
                          className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                        />
                        <div className="space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 font-semibold">
                            12.3 MANDATORY STATUTORY CARVE-OUTS
                          </div>
                          <p>
                            Nothing in these Terms limits or excludes either party&apos;s liability for (a) death or personal injury caused by negligence; (b) fraud or fraudulent misrepresentation; (c) Client&apos;s undisputed payment obligations; or (d) any other liability that cannot lawfully be limited or excluded under the laws of England and Wales.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 13. Governing Law, Disputes & General Provisions */}
                  <section id="governing-law" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 13 {"//"} JURISDICTION &amp; BOILERPLATE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Governing Law, Dispute Resolution &amp; General Provisions
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Governing Law &amp; Venue:
                        </strong>{" "}
                        Unless an executed MSA or SOW expressly designates another jurisdiction, these Terms and any non-contractual obligations arising out of them are governed by the{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          laws of England and Wales
                        </strong>
                        , and the parties submit to the exclusive jurisdiction of the Courts of England and Wales (London).
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Good-Faith Resolution &amp; Arbitration Option:
                        </strong>{" "}
                        Before initiating formal proceedings, senior representatives of both parties agree to negotiate in good faith for at least fourteen (14) calendar days following written notice of a dispute. For cross-border commercial disputes exceeding £50,000 GBP, either party may propose resolution by binding arbitration administered in London under the Rules of the London Court of International Arbitration (LCIA) by mutual written agreement (without restricting either party from seeking urgent injunctive relief for IP or confidentiality breaches).
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          General Terms:
                        </strong>{" "}
                        Injaazh Global acts solely as an independent contractor (no employment, agency, or joint venture is created). Neither party is liable for delays caused by Force Majeure events beyond reasonable control (including major cloud/telecom outages, war, or natural disasters). If any clause is held unenforceable, the remaining provisions remain in full force, and a delay in enforcing any right does not constitute a waiver.
                      </p>
                    </div>
                  </section>

                  {/* 14. Updates & Corporate Legal Contact */}
                  <section id="updates-contact" className="scroll-mt-28 pt-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 14 {"//"} GOVERNANCE &amp; CONTACT
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Changes to These Terms &amp; Legal Contact
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        We may revise these online Terms periodically to reflect evolving services or legal standards by updating the Effective Date and Document ID above. Material changes will not retroactively alter terms in an already-executed SOW without mutual written amendment.
                      </p>

                      <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2 text-xs sm:text-sm">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                          CORPORATE LEGAL &amp; CONTRACT DESK
                        </div>
                        <p>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Entity:
                          </strong>{" "}
                          Injaazh Global
                        </p>
                        <p>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Legal &amp; MSA Inquiries:
                          </strong>{" "}
                          <a
                            href="mailto:legal@injaazh.com"
                            className="normal-case font-sans text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                          >
                            legal@injaazh.com
                          </a>
                        </p>
                        <p>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            General / Backup Contact:
                          </strong>{" "}
                          <a
                            href="mailto:hello@injaazh.com"
                            className="normal-case font-sans text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                          >
                            hello@injaazh.com
                          </a>
                        </p>
                        <p>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Privacy &amp; Data Deletion:
                          </strong>{" "}
                          <a
                            href="mailto:privacy@injaazh.com"
                            className="normal-case font-sans text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                          >
                            privacy@injaazh.com
                          </a>
                        </p>
                        <p className="flex items-start gap-1.5 text-neutral-700 dark:text-white/75">
                          <Globe2 aria-hidden="true" className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#5220C6] dark:text-[#A78BFA]" />
                          <span>
                            <strong className="font-semibold text-neutral-900 dark:text-white">
                              Principal Office:
                            </strong>{" "}
                            Hazi Akbar Ali Super Market, Abdul Hamid Road, Pabna 6600, Bangladesh
                          </span>
                        </p>
                        <p className="text-neutral-500 dark:text-white/55 text-xs">
                          Global Client Coverage: Remote-first engineering &amp; strategy serving clients across the UK, US, EU, Canada, Australia &amp; UAE.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Bottom Action Card (Balanced Vertical Stack) */}
                <CardSpotlight
                  color="#6324FC"
                  elevation="subtle"
                  className="rounded-[2rem] border border-[#6324FC]/30 bg-white dark:bg-[#0B0B10] p-7 sm:p-10 shadow-sm print:hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20 bg-gradient-to-r from-transparent via-[#6324FC] to-transparent"
                  />

                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="space-y-2.5 max-w-2xl">
                      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        ENTERPRISE PROCUREMENT {"//"} CUSTOM AGREEMENTS
                      </div>
                      <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                        Need a Custom MSA, SOW, or Mutual NDA?
                      </h3>
                      <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                        Working with enterprise procurement or security teams? We happily review client paper, execute mutual NDAs before technical discovery, and tailor SLA terms inside your SOW.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-black/[0.07] dark:border-white/[0.08]">
                      <Link
                        href="/contact"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                      >
                        Request MSA / NDA
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/privacy-policy"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                      >
                        Privacy Policy
                      </Link>
                      <a
                        href="mailto:legal@injaazh.com?subject=MSA%20%2F%20Legal%20Inquiry%20%E2%80%94%20Injaazh%20Global"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                      >
                        <Mail aria-hidden="true" className="w-3.5 h-3.5" />
                        Email Legal Desk
                      </a>
                    </div>
                  </div>
                </CardSpotlight>
              </article>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
