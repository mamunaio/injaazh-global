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
  Database,
  Mail,
  Copy,
  Check,
  Printer,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Scale,
  Ban,
  UserCheck,
  Server,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

// -------------------------------------------------------------
// 1. Plain-English "At-a-Glance" Summary Cards
// -------------------------------------------------------------
const summaryCards = [
  {
    id: "01",
    tag: "MINIMAL COLLECTION",
    value: "Only Needed",
    label: "Voluntary Business Data",
    detail:
      "We only collect information you submit through our project briefs, career forms, newsletter, or URL audit tools.",
    status: "NO HIDDEN SCRAPING",
    icon: Database,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "02",
    tag: "ZERO BROKERING",
    value: "Never Sold",
    label: "Zero Data Selling or Sharing",
    detail:
      "Injaazh Global does not sell, rent, or trade your personal information to data brokers or ad networks (CCPA/CPRA).",
    status: "100% B2B PRIVACY",
    icon: Ban,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    tag: "YOUR RIGHTS SLA",
    value: "30 Days",
    label: "Access, Export & Deletion",
    detail:
      "Request a copy, correction, or deletion of your personal data anytime via privacy@injaazh.com or /data-deletion.",
    status: "GDPR · UK · CCPA",
    icon: UserCheck,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "04",
    tag: "TRANSPARENT STACK",
    value: "4 Named",
    label: "Vetted Sub-Processors",
    detail:
      "We disclose the exact infrastructure providers powering our site: cloud hosting, Resend, Google PSI, and Meta.",
    status: "FULL DISCLOSURE",
    icon: Server,
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 2. Structured Data Tables (Grounded in Actual Codebase)
// -------------------------------------------------------------
const collectionTable = [
  {
    source: "Project & Contact Briefs (/contact, Project Modal)",
    data: "Full name, work email, company/website, optional phone or WhatsApp, selected services, estimated budget, and project details.",
    purpose: "Reviewing your inquiry, preparing a project scope or audit proposal, and communicating with your team.",
    basis: "Pre-contractual necessity & Legitimate interests",
  },
  {
    source: "Career Applications (/careers/apply)",
    data: "Full name, email, phone, portfolio/GitHub/LinkedIn URLs, cover message, and uploaded CV/Resume documents.",
    purpose: "Evaluating candidates for open roles and communicating regarding recruitment.",
    basis: "Pre-contractual necessity & Consent",
  },
  {
    source: "Newsletter Subscriptions (/insights, Footer)",
    data: "Email address, explicit opt-in consent status, and referring page source.",
    purpose: "Sending engineering, SEO, and growth insights you explicitly requested.",
    basis: "Explicit consent (withdraw anytime)",
  },
  {
    source: "Website Speed & SEO Analyzer (/api/analyze)",
    data: "Publicly accessible website URL submitted by you (plus email only if you request an emailed report).",
    purpose: "Running automated Core Web Vitals and SEO diagnostics via Google PageSpeed Insights.",
    basis: "User-requested service performance",
  },
  {
    source: "Meta / WhatsApp Business Integrations",
    data: "Messaging metadata, phone number, or webhook payload events when you message our official WhatsApp Business channels or connect supported Injaazh apps.",
    purpose: "Responding to direct client inquiries and operating opted-in messaging workflows.",
    basis: "Consent & Contractual necessity",
  },
  {
    source: "Security, Anti-Spam & Interface Preferences",
    data: "Ephemeral IP addresses in short-lived server memory for rate limiting; local browser preference for light/dark theme.",
    purpose: "Preventing form spam/abuse (max 5 requests per 10 minutes) and remembering your display mode.",
    basis: "Legitimate interests (security & usability)",
  },
];

const subProcessors = [
  {
    provider: "Cloud Hosting & Edge CDN (Vercel / Cloudflare / Hostinger)",
    role: "Website hosting, HTTPS/TLS termination, DDoS protection, and server runtime execution.",
    region: "Global Edge / US / EU",
  },
  {
    provider: "Resend (Resend, Inc.)",
    role: "Transactional email routing for project briefs, contact inquiries, career applications, and newsletter confirmations.",
    region: "United States / EU",
  },
  {
    provider: "Google LLC (PageSpeed Insights API)",
    role: "Live performance and SEO telemetry lookup for public URLs you voluntarily submit to our analyzer tool.",
    region: "Global / United States",
  },
  {
    provider: "Meta Platforms, Inc. (WhatsApp Business / Platform API)",
    role: "Delivery of webhook events and business messaging only when you interact via WhatsApp or authorized Meta integrations.",
    region: "United States / Global",
  },
];

const retentionSchedule = [
  {
    category: "Project Inquiries & Contact Briefs",
    period: "Up to 24 months",
    rationale: "Stored in access-restricted server storage (leads.sqlite) and email records to manage proposals and follow-ups, or deleted earlier upon request.",
  },
  {
    category: "Active Client & Billing Records (MSA)",
    period: "Contract duration + 5–7 years",
    rationale: "Retained to perform our Master Service Agreement and comply with applicable accounting, tax, and commercial recordkeeping laws.",
  },
  {
    category: "Career Applications & Uploaded CVs",
    period: "12 months from submission",
    rationale: "Retained for active hiring review and deleted afterward unless you explicitly opt in to our future talent pool.",
  },
  {
    category: "Newsletter Subscriber Emails",
    period: "Until you unsubscribe",
    rationale: "Removed promptly upon clicking the unsubscribe link or emailing privacy@injaazh.com.",
  },
  {
    category: "Anti-Spam Rate-Limit IP Addresses",
    period: "10 minutes (in-memory only)",
    rationale: "Held ephemerally in volatile server memory to block abusive automated submissions and purged automatically.",
  },
  {
    category: "Public URL Analyzer Lookups",
    period: "Not stored with personal identity",
    rationale: "Processed in real time to return PageSpeed diagnostics without building personal visitor profiles.",
  },
];

// -------------------------------------------------------------
// 3. Table of Contents Metadata (12 Structured Clauses)
// -------------------------------------------------------------
const TOC_ITEMS = [
  { id: "scope-controller", num: "01", title: "Who We Are & Scope" },
  { id: "information-collected", num: "02", title: "Information We Collect" },
  { id: "lawful-bases", num: "03", title: "How We Use Data & Legal Bases" },
  { id: "cookies-storage", num: "04", title: "Cookies & Local Storage" },
  { id: "sub-processors", num: "05", title: "Sub-Processors & Sharing" },
  { id: "international-transfers", num: "06", title: "International Transfers" },
  { id: "data-retention", num: "07", title: "Retention & Deletion Schedule" },
  { id: "security-practices", num: "08", title: "Security & Breach Response" },
  { id: "privacy-rights", num: "09", title: "Your Global Privacy Rights" },
  { id: "meta-whatsapp", num: "10", title: "Meta & WhatsApp Data Deletion" },
  { id: "childrens-privacy", num: "11", title: "Children's Privacy" },
  { id: "updates-contact", num: "12", title: "Policy Updates & Contact" },
] as const;

export default function PrivacyPolicyClient() {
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

  function handleCopyPrivacyEmail() {
    try {
      navigator.clipboard?.writeText("privacy@injaazh.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback gracefully when clipboard permissions are unavailable
    }
  }

  const activeTocItem = TOC_ITEMS.find((t) => t.id === activeId) ?? TOC_ITEMS[0];

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. ARCHITECTURAL LEGAL HERO & 4 AT-A-GLANCE SUMMARY CARDS
            ========================================================= */}
        <section
          aria-labelledby="privacy-hero-title"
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
                  LEGAL &amp; COMPLIANCE {"//"} PRIVACY POLICY
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5" />
                  EFFECTIVE: DECEMBER 12, 2026
                </span>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                DOC ID: INJ-PP-2026-V2
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
              <div className="lg:col-span-7">
                <h1
                  id="privacy-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  PRIVACY{" "}
                  <span className="stroke-text">POLICY</span>
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">.</span>
                </h1>
              </div>

              <div className="lg:col-span-5 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-4">
                  Plain-English transparency on what personal data Injaazh Global collects across{" "}
                  <strong className="font-medium text-neutral-900 dark:text-white">
                    injaazh.com
                  </strong>
                  , why we collect it, which sub-processors handle it, and how you can inspect or delete it anytime.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/55">
                  <span>GDPR &amp; UK GDPR</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>CCPA / CPRA</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>Meta Platform Compliant</span>
                </div>
              </div>
            </div>

            {/* 4 At-a-Glance Summary Cards */}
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
                        "--pp-val-light": card.lightAccent,
                        "--pp-val-dark": card.accent,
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
                            className="w-5 h-5 text-[color:var(--pp-val-light)] dark:text-[color:var(--pp-val-dark)]"
                          />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                          {card.id} {"//"} {card.tag}
                        </span>
                      </div>

                      <div className="font-heading text-2xl sm:text-3xl font-bold tracking-tight mb-1.5 text-[color:var(--pp-val-light)] dark:text-[color:var(--pp-val-dark)]">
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
          aria-label="Privacy Policy Clauses"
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
                      JUMP TO SECTION ({activeTocItem.num} / 12)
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
                      aria-label="Mobile table of contents"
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
                      12 CLAUSES
                    </span>
                  </div>

                  <nav aria-label="Privacy policy sections" className="space-y-1">
                    {TOC_ITEMS.map((item) => {
                      const isActive = item.id === activeId;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={(e) => jumpToSection(e, item.id)}
                          className={`normal-case font-sans group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                            isActive
                              ? "bg-[#6324FC]/10 text-[#5220C6] dark:text-white font-semibold"
                              : "text-neutral-600 dark:text-white/60 hover:text-neutral-900 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#6324FC]"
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

                {/* Legal Utility & Cross-Links Box */}
                <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 shadow-sm space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 font-semibold">
                    RELATED LEGAL DOCUMENTS
                  </div>

                  <div className="space-y-2">
                    {[
                      { label: "Data Deletion Instructions", href: "/data-deletion" },
                      { label: "Cookie Policy", href: "/cookies" },
                      { label: "Terms of Service", href: "/terms" },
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
                      onClick={handleCopyPrivacyEmail}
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
                {/* Executive Commitment Callout */}
                <div className="rounded-3xl border border-[#6324FC]/25 bg-white dark:bg-[#0B0B10] p-6 sm:p-8 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#6324FC]/12 border border-[#6324FC]/25 flex items-center justify-center text-[#5220C6] dark:text-[#A78BFA] shrink-0">
                      <ShieldCheck aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        OUR PRIVACY COMMITMENT
                      </div>
                      <p className="text-sm sm:text-base text-neutral-700 dark:text-white/80 font-light leading-relaxed">
                        Injaazh Global operates as a business-to-business (B2B) digital strategy, design, and engineering studio. We collect only the information genuinely needed to review project inquiries, evaluate job applicants, deliver requested newsletters, and operate our web tools securely. We never sell personal data.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Main Clause Stack */}
                <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 sm:p-10 lg:p-12 shadow-sm divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                  {/* 01. Scope & Data Controller */}
                  <section id="scope-controller" className="scroll-mt-28 pb-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 01 {"//"} CONTROLLER &amp; SCOPE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Who We Are &amp; Scope of This Policy
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        This Privacy Policy explains how{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Injaazh Global
                        </strong>{" "}
                        (&ldquo;Injaazh,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) collects, uses, stores, and protects personal information when you visit{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          https://injaazh.com
                        </strong>
                        , submit a project brief or audit inquiry, apply for an open role, subscribe to our newsletter, use our website analyzer tool, or communicate with us via email or official WhatsApp Business channels.
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Data Controller vs. Data Processor:
                        </strong>{" "}
                        For personal data submitted through our website, recruitment forms, and marketing communications,{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Injaazh Global acts as the Data Controller
                        </strong>
                        . When we design, build, audit, or maintain digital products containing our clients&apos; end-user data under a Master Service Agreement (MSA), we act strictly as a{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Data Processor / Service Provider
                        </strong>{" "}
                        governed by our client&apos;s written instructions and applicable Data Processing Addendum (DPA).
                      </p>
                    </div>
                  </section>

                  {/* 02. Information We Collect */}
                  <section id="information-collected" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 02 {"//"} DATA INVENTORY
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Information We Collect
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      We limit collection strictly to information relevant to our B2B services and website operations. The table below documents every active collection touchpoint across our platform:
                    </p>

                    <div className="space-y-3">
                      {collectionTable.map((row) => (
                        <div
                          key={row.source}
                          className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-heading normal-case text-base font-bold text-neutral-900 dark:text-white">
                              {row.source}
                            </h3>
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                              {row.basis}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                            <strong className="font-semibold text-neutral-900 dark:text-white">
                              Data Collected:
                            </strong>{" "}
                            {row.data}
                          </p>
                          <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/65 leading-relaxed">
                            <strong className="font-semibold text-neutral-800 dark:text-white/90">
                              Purpose:
                            </strong>{" "}
                            {row.purpose}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 03. Lawful Bases */}
                  <section id="lawful-bases" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 03 {"//"} LEGAL BASES (GDPR ART. 6)
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      How We Use Your Data &amp; Lawful Bases
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Under the EU General Data Protection Regulation (GDPR), the UK GDPR, and comparable international frameworks, we process personal information only when a valid legal basis applies:
                      </p>
                      <ul className="space-y-2.5 pl-1">
                        {[
                          {
                            title: "Pre-Contractual & Contractual Necessity (Art. 6(1)(b))",
                            text: "Reviewing project briefs, preparing proposals and NDAs, evaluating job applicants, and delivering contracted services.",
                          },
                          {
                            title: "Explicit Consent (Art. 6(1)(a))",
                            text: "Sending our newsletter, optional marketing updates, or retaining a job candidate's CV for future roles. You may withdraw consent at any time without penalty.",
                          },
                          {
                            title: "Legitimate Interests (Art. 6(1)(f))",
                            text: "Protecting our website and APIs against automated spam and abuse (via short-lived IP rate limiting and honeypot checks), maintaining platform reliability, and responding to business communications.",
                          },
                          {
                            title: "Legal Obligations (Art. 6(1)(c))",
                            text: "Fulfilling mandatory tax, invoicing, regulatory, or lawful disclosure obligations.",
                          },
                        ].map((item) => (
                          <li
                            key={item.title}
                            className="flex items-start gap-3 rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-[#FAF9F6] dark:bg-white/[0.02] p-3.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] shrink-0 mt-2.5" />
                            <span>
                              <strong className="font-semibold text-neutral-900 dark:text-white">
                                {item.title}:
                              </strong>{" "}
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p>
                        We do <strong className="font-semibold text-neutral-900 dark:text-white">not</strong> use personal data submitted through our website to train third-party generative AI models, nor do we engage in solely automated decision-making that produces legal or similarly significant effects.
                      </p>
                    </div>
                  </section>

                  {/* 04. Cookies & Local Storage */}
                  <section id="cookies-storage" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 04 {"//"} BROWSER STORAGE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Cookies &amp; Local Storage
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        We keep browser storage minimal and ad-free — we set zero third-party analytics or advertising cookies. Our site stores only two first-party keys locally in your browser via <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">localStorage</code>: <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">theme</code> (to persist your <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">light</code> / <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">dark</code> / <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">system</code> display preference) and <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">injaazh_project_views</code> (a local-only counter of portfolio case studies viewed on your device). Web fonts (DM Sans, Cabin, and Pinyon Script) are self-hosted via Next.js font optimization rather than calling external third-party font CDNs at runtime.
                      </p>
                      <p>
                        For complete details on cookies, browser controls, and any optional analytics preferences, please review our dedicated{" "}
                        <Link
                          href="/cookies"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4 hover:opacity-80"
                        >
                          Cookie Policy (/cookies)
                        </Link>
                        .
                      </p>
                    </div>
                  </section>

                  {/* 05. Sub-Processors & Sharing */}
                  <section id="sub-processors" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 05 {"//"} THIRD-PARTY PROCESSORS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Sub-Processors &amp; Data Sharing
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      We do <strong className="font-semibold text-neutral-900 dark:text-white">not sell, rent, or broker</strong> your personal information. We share limited data strictly with the vetted infrastructure providers needed to run our site and deliver your requested communications:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-black/[0.08] dark:border-white/[0.09]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#F5F5F0] dark:bg-white/[0.04] border-b border-black/[0.08] dark:border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/60">
                            <th className="py-3.5 px-4 font-semibold">Sub-Processor</th>
                            <th className="py-3.5 px-4 font-semibold">Processing Role</th>
                            <th className="py-3.5 px-4 font-semibold">Region</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                          {subProcessors.map((sp) => (
                            <tr key={sp.provider} className="bg-white dark:bg-transparent">
                              <td className="py-3.5 px-4 font-semibold text-neutral-900 dark:text-white align-top">
                                {sp.provider}
                              </td>
                              <td className="py-3.5 px-4 text-neutral-600 dark:text-white/70 align-top leading-relaxed">
                                {sp.role}
                              </td>
                              <td className="py-3.5 px-4 font-mono text-[11px] text-neutral-500 dark:text-white/55 align-top whitespace-nowrap">
                                {sp.region}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <p className="text-sm text-neutral-600 dark:text-white/65 leading-relaxed">
                      We may also disclose information if strictly required by applicable law, court order, or valid regulatory request, or in connection with a corporate reorganization subject to equivalent confidentiality safeguards.
                    </p>
                  </section>

                  {/* 06. International Data Transfers */}
                  <section id="international-transfers" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 06 {"//"} CROSS-BORDER SAFEGUARDS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      International Data Transfers
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Injaazh Global serves clients across the United States, United Kingdom, European Economic Area (EEA), Canada, Australia, the United Arab Emirates, and Singapore. Because our team and infrastructure providers operate globally, your information may be transferred to and processed in countries outside your jurisdiction of residence.
                      </p>
                      <p>
                        Where personal data originating from the EEA, UK, or Switzerland is transferred to a country without an adequacy decision, we rely on recognized legal transfer mechanisms — including the European Commission&apos;s Standard Contractual Clauses (SCCs), the UK International Data Transfer Addendum (IDTA), and certified frameworks such as the EU–US Data Privacy Framework where applicable — supported by encrypted HTTPS/TLS transit.
                      </p>
                    </div>
                  </section>

                  {/* 07. Data Retention & Deletion Schedule */}
                  <section id="data-retention" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 07 {"//"} RETENTION LIFECYCLE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Data Retention &amp; Deletion Schedule
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      We keep personal data only as long as reasonably necessary for the purpose it was collected, or to meet legal and accounting requirements:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {retentionSchedule.map((item) => (
                        <div
                          key={item.category}
                          className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-4 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-heading normal-case text-sm font-bold text-neutral-900 dark:text-white">
                              {item.category}
                            </span>
                          </div>
                          <div className="font-mono text-xs font-bold text-[#5220C6] dark:text-[#00E5FF]">
                            {item.period}
                          </div>
                          <p className="text-xs text-neutral-600 dark:text-white/65 leading-relaxed">
                            {item.rationale}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 08. Security Measures & Breach Response */}
                  <section id="security-practices" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 08 {"//"} SECURITY CONTROLS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Security Measures &amp; Incident Response
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        We implement practical technical and organizational safeguards appropriate to the sensitivity of B2B business data, including:
                      </p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>End-to-end HTTPS/TLS encryption for all website traffic, form submissions, and API requests.</li>
                        <li>Restricted directory and file permissions (<code className="font-mono text-xs px-1 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">0o700</code>) on server-side lead databases and least-privilege internal access controls.</li>
                        <li>Input validation, HTML sanitization, honeypot checks, and sliding-window rate limiting across public API endpoints.</li>
                        <li>Mutual Non-Disclosure Agreements (NDAs) available prior to exchanging confidential client source code or analytics.</li>
                      </ul>
                      <p>
                        No internet transmission or storage system can be guaranteed 100% immune from risk. In the event of a personal data breach affecting your information, we will investigate promptly and notify affected individuals and applicable supervisory authorities in accordance with legal timelines (including within 72 hours where required under GDPR Article 33).
                      </p>
                    </div>
                  </section>

                  {/* 09. Your Global Privacy Rights */}
                  <section id="privacy-rights" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 09 {"//"} DATA SUBJECT RIGHTS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Your Global Privacy Rights
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Depending on where you live — including the EEA, United Kingdom (UK GDPR), California and other US states (CCPA/CPRA), Canada (PIPEDA), or Australia (Privacy Act 1988) — you have the right to:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          "Access & receive a copy of the personal data we hold about you",
                          "Correct inaccurate or incomplete personal information",
                          "Request permanent deletion (erasure) of your personal data",
                          "Request data portability in a structured, machine-readable format",
                          "Object to or restrict processing based on legitimate interests",
                          "Withdraw consent at any time (including instant newsletter opt-out)",
                        ].map((right) => (
                          <div
                            key={right}
                            className="flex items-start gap-2.5 rounded-xl border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.02] p-3.5 text-xs sm:text-sm"
                          >
                            <Lock
                              aria-hidden="true"
                              className="w-4 h-4 shrink-0 mt-0.5 text-[#6324FC] dark:text-[#A78BFA]"
                            />
                            <span>{right}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl border border-[#00E5FF]/30 bg-[#00E5FF]/[0.06] p-5 space-y-2">
                        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                          CALIFORNIA (CCPA / CPRA) NOTICE — NO SALE OR SHARING
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
                          Injaazh Global does <strong>not</strong> sell your personal information and does <strong>not</strong> share personal information for cross-context behavioral advertising. We will never discriminate against you in pricing, service quality, or access for exercising any privacy right.
                        </p>
                      </div>

                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          How to Exercise Rights &amp; Response Time:
                        </strong>{" "}
                        Email{" "}
                        <a
                          href="mailto:privacy@injaazh.com"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                        >
                          privacy@injaazh.com
                        </a>{" "}
                        (or backup{" "}
                        <a
                          href="mailto:hello@injaazh.com"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                        >
                          hello@injaazh.com
                        </a>
                        ). To protect your account, we may reasonably verify your identity before fulfilling a request. We respond to verified requests within{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          30 calendar days
                        </strong>{" "}
                        free of charge.
                      </p>

                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Supervisory Authorities:
                        </strong>{" "}
                        You also retain the right to lodge a complaint with your local data protection authority, including your EU national Data Protection Authority, the UK Information Commissioner&apos;s Office (ICO), the California Privacy Protection Agency (CPPA), the Office of the Privacy Commissioner of Canada (OPC), or the Office of the Australian Information Commissioner (OAIC).
                      </p>
                    </div>
                  </section>

                  {/* 10. Meta & WhatsApp Platform Data Deletion */}
                  <section id="meta-whatsapp" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 10 {"//"} META PLATFORM COMPLIANCE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Meta &amp; WhatsApp Data Deletion
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        If you have interacted with Injaazh Global via WhatsApp Business or connected a supported Injaazh application using Meta / Facebook Login, you can revoke app permissions directly in your Facebook Settings or request full deletion of associated records from our servers.
                      </p>
                      <p>
                        Step-by-step instructions and manual deletion details are maintained on our dedicated{" "}
                        <Link
                          href="/data-deletion"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4 hover:opacity-80"
                        >
                          Data Deletion Instructions page (/data-deletion)
                        </Link>
                        .
                      </p>
                    </div>
                  </section>

                  {/* 11. Children's Privacy */}
                  <section id="childrens-privacy" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 11 {"//"} AGE LIMITATION
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Children&apos;s Privacy
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      Our website and B2B agency services are intended strictly for business professionals and are not directed to children under the age of 16 (or under 13 in the United States under COPPA). We do not knowingly collect personal information from minors. If you believe a child has submitted personal data to us, please contact{" "}
                      <a
                        href="mailto:privacy@injaazh.com"
                        className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                      >
                        privacy@injaazh.com
                      </a>{" "}
                      and we will promptly delete it.
                    </p>
                  </section>

                  {/* 12. Updates & Privacy Contact */}
                  <section id="updates-contact" className="scroll-mt-28 pt-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 12 {"//"} GOVERNANCE &amp; CONTACT
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Policy Updates &amp; Privacy Contact
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        We may update this Privacy Policy periodically to reflect changes in our services, sub-processors, or legal requirements. When we make material updates, we revise the &ldquo;Effective&rdquo; date and Document ID at the top of this page.
                      </p>
                      <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2 text-xs sm:text-sm">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                          PRIVACY &amp; DATA PROTECTION CONTACT
                        </div>
                        <p>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Controller:
                          </strong>{" "}
                          Injaazh Global
                        </p>
                        <p>
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Primary Privacy Email:
                          </strong>{" "}
                          <a
                            href="mailto:privacy@injaazh.com"
                            className="normal-case font-sans text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                          >
                            privacy@injaazh.com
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

                {/* Bottom Rights Action Card */}
                <CardSpotlight
                  color="#6324FC"
                  elevation="subtle"
                  className="rounded-[2rem] border border-[#6324FC]/30 bg-white dark:bg-[#0B0B10] p-7 sm:p-10 shadow-sm"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20 bg-gradient-to-r from-transparent via-[#6324FC] to-transparent"
                  />

                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="space-y-2.5 max-w-2xl">
                      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        EXERCISE YOUR RIGHTS {"//"} 30-DAY SLA
                      </div>
                      <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                        Need Data Export, Correction, or Deletion?
                      </h3>
                      <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                        Contact our Privacy Lead directly or follow our Meta-compliant deletion guide. Every verified request is handled personally within 30 calendar days.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-black/[0.07] dark:border-white/[0.08]">
                      <a
                        href="mailto:privacy@injaazh.com?subject=Privacy%20Rights%20Request"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                      >
                        <Mail aria-hidden="true" className="w-3.5 h-3.5" />
                        Email Privacy Lead
                      </a>
                      <Link
                        href="/data-deletion"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                      >
                        Data Deletion Guide
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </Link>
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
