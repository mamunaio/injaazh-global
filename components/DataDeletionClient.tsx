"use client";

import {
  useState,
  useEffect,
  type CSSProperties,
  type FormEvent,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  FileText,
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
  Trash2,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Smartphone,
  SlidersHorizontal,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

// -------------------------------------------------------------
// 1. At-a-Glance SLA Summary Cards
// -------------------------------------------------------------
const summaryCards = [
  {
    id: "01",
    tag: "ACKNOWLEDGEMENT",
    value: "≤ 5 Days",
    label: "Identity Verification SLA",
    detail:
      "We acknowledge requests and initiate identity verification within 5 business days (exceeding CCPA 10-day rules).",
    status: "VERIFIED SECURITY",
    icon: UserCheck,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "02",
    tag: "ERASURE DEADLINE",
    value: "≤ 30 Days",
    label: "Permanent Active Removal",
    detail:
      "Verified records are purged from active systems within 30 calendar days under GDPR Art. 12(3) & UK GDPR.",
    status: "GDPR · UK · CCPA",
    icon: Clock,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    tag: "ZERO FRICTION",
    value: "100% Free",
    label: "No Fee or Retaliation",
    detail:
      "Exercising your right to deletion is always free of charge and never affects service quality or pricing.",
    status: "NON-DISCRIMINATION",
    icon: ShieldCheck,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "04",
    tag: "FULL COVERAGE",
    value: "5 Systems",
    label: "Meta, WhatsApp & Web",
    detail:
      "Covers Injaazh ERP (Facebook Login), WhatsApp Business, project leads, career CVs, and newsletter lists.",
    status: "META COMPLIANT",
    icon: Database,
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 2. Selectable Data Scope Categories for Live Form
// -------------------------------------------------------------
const DELETION_CATEGORIES = [
  {
    id: "all-records",
    title: "All Personal Data Held by Injaazh Global",
    subtitle: "Full erasure across Meta/Facebook, WhatsApp, website leads, CVs & newsletter",
  },
  {
    id: "meta-facebook",
    title: "Meta / Facebook Login (Injaazh ERP)",
    subtitle: "Facebook Login tokens, profile identifiers, and app activity records",
  },
  {
    id: "whatsapp-business",
    title: "WhatsApp Business & Webhook Data",
    subtitle: "Phone number, messaging threads, and webhook metadata",
  },
  {
    id: "project-inquiries",
    title: "Contact Forms & Project Briefs",
    subtitle: "Lead records stored in leads.sqlite and email proposal threads",
  },
  {
    id: "careers-cv",
    title: "Career Applications & Uploaded CVs",
    subtitle: "Candidate resumes, portfolio links, and recruitment correspondence",
  },
  {
    id: "newsletter",
    title: "Newsletter Subscription",
    subtitle: "Email address, consent timestamp, and mailing list entry",
  },
] as const;

// -------------------------------------------------------------
// 3. Facebook / Meta Settings Steps
// -------------------------------------------------------------
const FACEBOOK_STEPS = [
  {
    step: "01",
    title: "Open Settings & Privacy",
    detail: "Sign into your Facebook account, click your profile picture in the top-right corner, and choose Settings & Privacy.",
  },
  {
    step: "02",
    title: "Navigate to Settings",
    detail: "Select Settings from the menu (or open Meta Accounts Center depending on your current Facebook interface).",
  },
  {
    step: "03",
    title: "Open Apps and Websites",
    detail: "In the left navigation panel, click Security and Login (or Your Activity) → Apps and Websites.",
  },
  {
    step: "04",
    title: "Locate Injaazh ERP / Injaazh Global",
    detail: "Find \"Injaazh ERP\" or \"Injaazh Global\" in your list of connected apps and click View and Edit or Remove.",
  },
  {
    step: "05",
    title: "Confirm Removal & Request Server Purge",
    detail: "Click Remove to revoke Facebook permissions immediately, then submit Path 2 or Path 3 below to purge stored server records.",
  },
];

// -------------------------------------------------------------
// 4. 4-Step Verification & Erasure Timeline
// -------------------------------------------------------------
const ERASURE_TIMELINE = [
  {
    num: "01",
    tag: "INSTANT",
    title: "Request Logged & Ticket Issued",
    detail:
      "Submitting the form below generates a unique DEL-YYYYMMDD-XXXXXX reference ID immediately. Emailed requests receive a manual ticket confirmation.",
  },
  {
    num: "02",
    tag: "≤ 5 BUSINESS DAYS",
    title: "Identity Verification Check",
    detail:
      "To protect you from unauthorized third-party deletion, our Privacy Lead verifies control of the email address, phone number, or account ID on file.",
  },
  {
    num: "03",
    tag: "ACTIVE SYSTEMS",
    title: "Database Purge & Processor Notice",
    detail:
      "Once verified, we erase matching records across active storage (leads.sqlite, recruitment mailboxes, newsletter lists, and Meta/WhatsApp records) and notify relevant sub-processors.",
  },
  {
    num: "04",
    tag: "≤ 30 CALENDAR DAYS",
    title: "Written Erasure Confirmation",
    detail:
      "You receive a final written confirmation referencing your Ticket ID detailing what was erased and noting any narrow statutory retention exceptions (if applicable).",
  },
];

// -------------------------------------------------------------
// 5. Sticky TOC Items (8 Clauses)
// -------------------------------------------------------------
const TOC_ITEMS = [
  { id: "scope-apps", num: "01", title: "Scope & Covered Platforms" },
  { id: "meta-revocation", num: "02", title: "Path 1: Meta & WhatsApp Settings" },
  { id: "interactive-form", num: "03", title: "Path 2: Submit Deletion Form" },
  { id: "direct-email", num: "04", title: "Path 3: Direct Privacy Email" },
  { id: "deleted-vs-retained", num: "05", title: "What Is Deleted vs. Retained" },
  { id: "erasure-timeline", num: "06", title: "Verification & SLA Timeline" },
  { id: "browser-storage", num: "07", title: "Local Browser Controls" },
  { id: "contact-escalation", num: "08", title: "Contact & Escalation Rights" },
] as const;

interface SubmissionSuccess {
  referenceId: string;
  submittedAt: string;
  estimatedVerificationDays: number;
  maxCompletionDays: number;
  receiptEmailSent: boolean;
}

export default function DataDeletionClient() {
  const [activeId, setActiveId] = useState<string>(TOC_ITEMS[0].id);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  // Interactive Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [accountIdentifier, setAccountIdentifier] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["all-records"]);
  const [notes, setNotes] = useState("");
  const [confirmAuthority, setConfirmAuthority] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successReceipt, setSuccessReceipt] = useState<SubmissionSuccess | null>(null);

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
      // Ignore clipboard permission errors gracefully
    }
  }

  function handleCopyEmailTemplate() {
    const template = `Subject: Data Deletion Request — Injaazh Global / Injaazh ERP

Hello Injaazh Privacy Team,

I am requesting permanent deletion of my personal data held by Injaazh Global under GDPR / UK GDPR / CCPA / Meta Platform Policies.

- Full Name: [Your Full Name]
- Email Address Used: [Your Email Address]
- Phone / WhatsApp / Facebook App ID (if applicable): [Optional]
- Systems to Delete: [All Records / Injaazh ERP (Facebook Login) / WhatsApp / Contact Leads / Career CV / Newsletter]

Please confirm receipt of this request and send written confirmation once erasure is complete.

Thank you.`;
    try {
      navigator.clipboard?.writeText(template);
      setCopiedTemplate(true);
      setTimeout(() => setCopiedTemplate(false), 2500);
    } catch {
      // Ignore clipboard permission errors gracefully
    }
  }

  function handleCopyReference(refId: string) {
    try {
      navigator.clipboard?.writeText(refId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      // Ignore clipboard permission errors gracefully
    }
  }

  function toggleCategory(id: string) {
    setErrorMessage(null);
    if (id === "all-records") {
      setSelectedCategories(["all-records"]);
      return;
    }

    setSelectedCategories((prev) => {
      const withoutAll = prev.filter((item) => item !== "all-records");
      if (withoutAll.includes(id)) {
        const next = withoutAll.filter((item) => item !== id);
        return next.length === 0 ? ["all-records"] : next;
      }
      return [...withoutAll, id];
    });
  }

  function buildFallbackMailto(): string {
    const scopeLabels = selectedCategories
      .map((id) => DELETION_CATEGORIES.find((c) => c.id === id)?.title ?? id)
      .join(", ");

    const subject = encodeURIComponent(
      `Data Deletion Request — ${fullName.trim() || "Injaazh User"}`
    );
    const bodyText = [
      "Hello Injaazh Global Privacy Lead,",
      "",
      "Please permanently delete my personal data from your active systems:",
      `Full Name: ${fullName.trim() || "[Enter Name]"}`,
      `Email Address: ${email.trim() || "[Enter Email]"}`,
      `WhatsApp / Meta / App ID: ${accountIdentifier.trim() || "N/A"}`,
      `Scope Requested: ${scopeLabels}`,
      notes.trim() ? `Additional Notes: ${notes.trim()}` : "",
      "",
      "I confirm that I am the data subject (or authorized agent) and request written deletion confirmation within 30 calendar days.",
    ]
      .filter(Boolean)
      .join("\n");

    return `mailto:privacy@injaazh.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (fullName.trim().length < 2) {
      setErrorMessage("Please enter your full name so we can locate and verify your records.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Please enter a valid email address associated with your records.");
      return;
    }

    if (selectedCategories.length === 0) {
      setErrorMessage("Please choose at least one data category to erase.");
      return;
    }

    if (!confirmAuthority) {
      setErrorMessage("Please check the verification confirmation box before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/data-deletion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          accountIdentifier: accountIdentifier.trim(),
          categories: selectedCategories,
          notes: notes.trim(),
          confirmAuthority,
          website_shield: honeypot,
        }),
      });

      const data = (await res.json()) as Partial<SubmissionSuccess> & { error?: string };

      if (!res.ok || !data.referenceId) {
        setErrorMessage(
          data.error ||
            "We could not submit your request automatically. Please use the direct email button below."
        );
        return;
      }

      setSuccessReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt ?? new Date().toISOString(),
        estimatedVerificationDays: data.estimatedVerificationDays ?? 5,
        maxCompletionDays: data.maxCompletionDays ?? 30,
        receiptEmailSent: Boolean(data.receiptEmailSent),
      });
    } catch {
      setErrorMessage(
        "Network error while submitting your request. Please retry or use the pre-filled email button below."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSuccessReceipt(null);
    setErrorMessage(null);
    setFullName("");
    setEmail("");
    setAccountIdentifier("");
    setSelectedCategories(["all-records"]);
    setNotes("");
    setConfirmAuthority(false);
  }

  const activeTocItem = TOC_ITEMS.find((t) => t.id === activeId) ?? TOC_ITEMS[0];

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. ARCHITECTURAL LEGAL HERO & 4 SLA SUMMARY CARDS
            ========================================================= */}
        <section
          aria-labelledby="deletion-hero-title"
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
                  LEGAL &amp; COMPLIANCE {"//"} DATA DELETION
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5" />
                  EFFECTIVE: DECEMBER 12, 2026
                </span>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                DOC ID: INJ-DD-2026-V2
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
              <div className="lg:col-span-7">
                <h1
                  id="deletion-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] leading-[0.92] tracking-tighter text-neutral-900 dark:text-white"
                >
                  DATA DELETION{" "}
                  <span className="stroke-text">INSTRUCTIONS</span>
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">.</span>
                </h1>
              </div>

              <div className="lg:col-span-5 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-4">
                  How to revoke connected permissions and request permanent deletion of your personal data from{" "}
                  <strong className="font-medium text-neutral-900 dark:text-white">
                    Injaazh ERP
                  </strong>
                  ,{" "}
                  <strong className="font-medium text-neutral-900 dark:text-white">
                    Injaazh Global
                  </strong>
                  , WhatsApp Business, and{" "}
                  <strong className="font-medium text-neutral-900 dark:text-white">
                    injaazh.com
                  </strong>
                  .
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/55">
                  <span>Meta Platform Terms</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>GDPR Art. 17</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>CCPA / CPRA</span>
                </div>
              </div>
            </div>

            {/* 4 At-a-Glance SLA Summary Cards */}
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
                        "--dd-val-light": card.lightAccent,
                        "--dd-val-dark": card.accent,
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
                            className="w-5 h-5 text-[color:var(--dd-val-light)] dark:text-[color:var(--dd-val-dark)]"
                          />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                          {card.id} {"//"} {card.tag}
                        </span>
                      </div>

                      <div className="font-heading text-2xl sm:text-3xl font-bold tracking-tight mb-1.5 text-[color:var(--dd-val-light)] dark:text-[color:var(--dd-val-dark)]">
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
            2. TWO-COLUMN EDITORIAL & ACTIONABLE TRUST CENTER
            ========================================================= */}
        <section
          aria-label="Data Deletion Instructions and Request Portal"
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
                      JUMP TO SECTION ({activeTocItem.num} / 08)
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
                      aria-label="Mobile deletion guide navigation"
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
              {/* LEFT 4 COLUMNS (Desktop): Sticky TOC & Utility Controls */}
              <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 space-y-5 print:hidden">
                <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/[0.07] dark:border-white/[0.07]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      DELETION GUIDE
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400 dark:text-white/40">
                      08 SECTIONS
                    </span>
                  </div>

                  <nav aria-label="Data deletion sections" className="space-y-1">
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

                {/* Related Legal Documents & Utilities */}
                <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 shadow-sm space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50 font-semibold">
                    RELATED LEGAL DOCUMENTS
                  </div>

                  <div className="space-y-2">
                    {[
                      { label: "Privacy Policy", href: "/privacy-policy" },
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

              {/* RIGHT 8 COLUMNS: STRUCTURED LEGAL GUIDE & INTERACTIVE FORM */}
              <article className="lg:col-span-8 space-y-8">
                {/* Executive Controller Notice */}
                <div className="rounded-3xl border border-[#6324FC]/25 bg-white dark:bg-[#0B0B10] p-6 sm:p-8 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#6324FC]/12 border border-[#6324FC]/25 flex items-center justify-center text-[#5220C6] dark:text-[#A78BFA] shrink-0">
                      <Trash2 aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        YOUR RIGHT TO ERASURE
                      </div>
                      <p className="text-sm sm:text-base text-neutral-700 dark:text-white/80 font-light leading-relaxed">
                        You may request permanent deletion of personal information held by{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Injaazh Global
                        </strong>{" "}
                        at any time at no cost. Follow the Meta revocation steps below, submit the live deletion form for an instant tracking ticket, or email{" "}
                        <a
                          href="mailto:privacy@injaazh.com"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                        >
                          privacy@injaazh.com
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>

                {/* Main Document Stack */}
                <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 sm:p-10 lg:p-12 shadow-sm divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                  {/* 01. Scope & Covered Platforms */}
                  <section id="scope-apps" className="scroll-mt-28 pb-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 01 {"//"} COVERAGE &amp; APPLICABILITY
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Scope &amp; Covered Applications
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        This page serves as the official Data Deletion Instructions portal for{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Injaazh Global
                        </strong>{" "}
                        and its connected software applications, including{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Injaazh ERP
                        </strong>{" "}
                        (Facebook Login / Meta Platform integrations), our official{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          WhatsApp Business
                        </strong>{" "}
                        messaging channels, and all interactive forms on{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          https://injaazh.com
                        </strong>{" "}
                        (contact/project briefs, job applications, and newsletter subscriptions).
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          End-Users of Client Products:
                        </strong>{" "}
                        Where Injaazh Global built or maintains a website or application for one of our enterprise clients under a Master Service Agreement (MSA), that client is the Data Controller. Please submit deletion requests directly to that client first, and we will assist them promptly as their Data Processor.
                      </p>
                    </div>
                  </section>

                  {/* 02. Path 1: Meta, Facebook & WhatsApp Revocation */}
                  <section id="meta-revocation" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 02 {"//"} PATH 1 — SELF-SERVICE REVOCATION
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Remove Access via Meta / Facebook &amp; WhatsApp
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      If you signed into <strong className="font-semibold text-neutral-900 dark:text-white">Injaazh ERP</strong> or another connected Injaazh Global application using Facebook Login, you can immediately disconnect the app inside your Facebook account:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {FACEBOOK_STEPS.map((item) => (
                        <div
                          key={item.step}
                          className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-4 space-y-1.5"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#6324FC]/12 text-[#5220C6] dark:text-[#A78BFA]">
                              STEP {item.step}
                            </span>
                            <h3 className="font-heading normal-case text-sm font-bold text-neutral-900 dark:text-white">
                              {item.title}
                            </h3>
                          </div>
                          <p className="text-xs text-neutral-600 dark:text-white/65 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* WhatsApp Business Opt-out Box */}
                    <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
                        <Smartphone aria-hidden="true" className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-heading normal-case text-sm font-bold text-neutral-900 dark:text-white">
                          WhatsApp Business Channels
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/70 leading-relaxed">
                          To stop receiving WhatsApp Business messages immediately, reply <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">STOP</code> in the thread or block/archive the chat in WhatsApp. To erase message metadata from our servers, also submit Path 2 or Path 3 below with your phone number.
                        </p>
                      </div>
                    </div>

                    {/* Critical Legal Clarification */}
                    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] p-5 flex items-start gap-3.5">
                      <ShieldAlert
                        aria-hidden="true"
                        className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                      />
                      <div className="space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 font-semibold">
                          IMPORTANT DISTINCTION
                        </div>
                        <p>
                          Removing an app inside Facebook Settings immediately revokes future OAuth tokens and halts new data sharing from Meta. To ensure{" "}
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            previously stored server-side records
                          </strong>{" "}
                          are permanently erased from Injaazh Global databases and receive a written confirmation ID, please also complete <strong>Path 2</strong> or <strong>Path 3</strong> below.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* 03. Path 2: Live Interactive Deletion Request Form */}
                  <section id="interactive-form" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 03 {"//"} PATH 2 — ONLINE ERASURE PORTAL
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Submit a Verified Data Deletion Request
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      Select the systems you want erased and submit the form below. You will receive an immediate tracking ticket ID (<code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">DEL-YYYYMMDD-XXXXXX</code>) dispatched directly to our Privacy Lead.
                    </p>

                    {successReceipt ? (
                      <div className="rounded-3xl border border-emerald-500/35 bg-emerald-500/[0.06] p-6 sm:p-8 space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                            <CheckCircle2 aria-hidden="true" className="w-6 h-6" />
                          </div>
                          <div className="space-y-1.5">
                            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400 font-semibold">
                              REQUEST LOGGED {"//"} ACTION INITIATED
                            </div>
                            <h3 className="font-heading normal-case text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                              Your Data Deletion Ticket Is Active
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                              {successReceipt.receiptEmailSent
                                ? "We have dispatched your ticket to our Privacy Lead and sent a confirmation copy to your email address."
                                : "We have dispatched your ticket directly to our Privacy Lead. Please save your Tracking Reference ID below for your records."}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                              TRACKING REFERENCE ID
                            </div>
                            <div className="font-mono text-xl sm:text-2xl font-bold text-[#5220C6] dark:text-[#00E5FF] tracking-tight mt-0.5">
                              {successReceipt.referenceId}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyReference(successReceipt.referenceId)}
                            className="normal-case font-mono inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#F8F7F4] dark:bg-white/[0.04] hover:border-[#6324FC] text-xs uppercase tracking-[0.14em] font-semibold text-neutral-800 dark:text-white cursor-pointer transition-colors"
                          >
                            {copiedRef ? (
                              <>
                                <Check aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600" />
                                Copied ID
                              </>
                            ) : (
                              <>
                                <Copy aria-hidden="true" className="w-3.5 h-3.5" />
                                Copy Reference ID
                              </>
                            )}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="rounded-xl border border-black/[0.07] dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] p-3.5">
                            <span className="font-mono uppercase tracking-[0.14em] text-neutral-500 dark:text-white/45 block mb-1">
                              IDENTITY VERIFICATION
                            </span>
                            <span className="font-semibold text-neutral-900 dark:text-white">
                              Within {successReceipt.estimatedVerificationDays} business days
                            </span>
                          </div>
                          <div className="rounded-xl border border-black/[0.07] dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] p-3.5">
                            <span className="font-mono uppercase tracking-[0.14em] text-neutral-500 dark:text-white/45 block mb-1">
                              FINAL ERASURE CONFIRMATION
                            </span>
                            <span className="font-semibold text-neutral-900 dark:text-white">
                              Within {successReceipt.maxCompletionDays} calendar days
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={resetForm}
                            className="normal-case font-mono inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-white/[0.03] hover:border-[#6324FC] text-xs uppercase tracking-[0.14em] font-semibold text-neutral-800 dark:text-white cursor-pointer transition-colors"
                          >
                            Submit Another Request
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="rounded-3xl border border-black/[0.09] dark:border-white/[0.1] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 sm:p-7 space-y-6"
                      >
                        {/* Honeypot Field (Anti-Spam) */}
                        <div className="hidden" aria-hidden="true">
                          <label htmlFor="dd-website-shield">Leave blank</label>
                          <input
                            id="dd-website-shield"
                            name="website_shield"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                          />
                        </div>

                        {/* Data Category Selector */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-700 dark:text-white/75 font-semibold">
                              1. SELECT DATA TO DELETE *
                            </span>
                            <span className="font-mono text-[10px] text-neutral-500 dark:text-white/45">
                              {selectedCategories.length} SELECTED
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {DELETION_CATEGORIES.map((cat) => {
                              const checked = selectedCategories.includes(cat.id);
                              return (
                                <button
                                  key={cat.id}
                                  type="button"
                                  role="checkbox"
                                  aria-checked={checked}
                                  onClick={() => toggleCategory(cat.id)}
                                  className={`normal-case font-sans text-left rounded-2xl border p-3.5 transition-all cursor-pointer touch-manipulation ${
                                    checked
                                      ? "border-[#6324FC] bg-[#6324FC]/[0.08] dark:bg-[#6324FC]/15 shadow-sm"
                                      : "border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] hover:border-[#6324FC]/45"
                                  }`}
                                >
                                  <div className="flex items-start gap-3">
                                    <span
                                      aria-hidden="true"
                                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                        checked
                                          ? "bg-[#6324FC] border-[#6324FC]"
                                          : "border-black/25 dark:border-white/25 bg-transparent"
                                      }`}
                                    >
                                      {checked && (
                                        <Check
                                          className="w-3 h-3"
                                          style={{ color: "#ffffff", stroke: "#ffffff" }}
                                        />
                                      )}
                                    </span>
                                    <div className="min-w-0">
                                      <div className="font-heading normal-case text-xs sm:text-sm font-bold text-neutral-900 dark:text-white leading-snug">
                                        {cat.title}
                                      </div>
                                      <div className="text-[11px] text-neutral-500 dark:text-white/55 leading-relaxed mt-0.5">
                                        {cat.subtitle}
                                      </div>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Contact Identity Fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="dd-full-name"
                              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-700 dark:text-white/75 font-semibold"
                            >
                              2. FULL NAME *
                            </label>
                            <input
                              id="dd-full-name"
                              type="text"
                              required
                              maxLength={120}
                              placeholder="e.g. Alex Morgan"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0B0B10] px-4 py-3 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="dd-email"
                              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-700 dark:text-white/75 font-semibold"
                            >
                              3. EMAIL ASSOCIATED WITH DATA *
                            </label>
                            <input
                              id="dd-email"
                              type="email"
                              required
                              maxLength={254}
                              placeholder="name@company.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0B0B10] px-4 py-3 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="dd-identifier"
                            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-700 dark:text-white/75 font-semibold"
                          >
                            4. WHATSAPP NUMBER, FACEBOOK APP ID, OR COMPANY DOMAIN (OPTIONAL)
                          </label>
                          <input
                            id="dd-identifier"
                            type="text"
                            maxLength={200}
                            placeholder="e.g. +44 7700 900077, Meta App-Scoped User ID, or company.com"
                            value={accountIdentifier}
                            onChange={(e) => setAccountIdentifier(e.target.value)}
                            className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0B0B10] px-4 py-3 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="dd-notes"
                            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-700 dark:text-white/75 font-semibold"
                          >
                            5. ADDITIONAL DETAILS (OPTIONAL)
                          </label>
                          <textarea
                            id="dd-notes"
                            rows={3}
                            maxLength={1500}
                            placeholder="Any extra context to help us locate your records faster (e.g. approximate date of inquiry or role applied for)."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0B0B10] px-4 py-3 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all resize-y"
                          />
                        </div>

                        {/* Authority Confirmation Checkbox */}
                        <label className="flex items-start gap-3 rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#0B0B10] p-4 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={confirmAuthority}
                            onChange={(e) => setConfirmAuthority(e.target.checked)}
                            className="mt-1 w-4 h-4 rounded accent-[#6324FC] shrink-0 cursor-pointer"
                          />
                          <span className="text-xs sm:text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                            I confirm that I am the data subject (or an authorized agent acting on their behalf) requesting permanent deletion of the personal data indicated above, and I understand Injaazh Global may verify my identity before completing erasure.
                          </span>
                        </label>

                        {/* Error Banner + Fallback Mailto */}
                        {errorMessage && (
                          <div
                            role="alert"
                            className="rounded-2xl border border-rose-500/35 bg-rose-500/[0.08] p-4 space-y-3"
                          >
                            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-rose-800 dark:text-rose-300">
                              <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{errorMessage}</span>
                            </div>
                            <a
                              href={buildFallbackMailto()}
                              className="normal-case font-mono inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/10 border border-rose-500/30 text-[11px] uppercase tracking-[0.14em] font-semibold text-neutral-900 dark:text-white hover:border-[#6324FC] transition-colors"
                            >
                              <Mail aria-hidden="true" className="w-3.5 h-3.5" />
                              Open Pre-Filled Email to privacy@injaazh.com
                            </a>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <button
                            type="submit"
                            disabled={submitting}
                            className="normal-case inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] disabled:opacity-60 text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer shadow-sm"
                          >
                            {submitting ? (
                              <>
                                <Loader2 aria-hidden="true" className="w-4 h-4 animate-spin" />
                                Submitting Request...
                              </>
                            ) : (
                              <>
                                <Send aria-hidden="true" className="w-3.5 h-3.5" />
                                Submit Data Deletion Request
                              </>
                            )}
                          </button>

                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/45">
                            RATE LIMITED · ENCRYPTED HTTPS/TLS
                          </span>
                        </div>
                      </form>
                    )}
                  </section>

                  {/* 04. Path 3: Direct Email Request */}
                  <section id="direct-email" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 04 {"//"} PATH 3 — DIRECT PRIVACY DESK
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Manual Request via Privacy Email
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      Prefer to write directly from your own inbox? Send an email to our Privacy Lead using the address registered with your account so we can verify ownership immediately:
                    </p>

                    <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 sm:p-6 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                            PRIMARY PRIVACY DESK
                          </div>
                          <a
                            href="mailto:privacy@injaazh.com?subject=Data%20Deletion%20Request%20%E2%80%94%20Injaazh%20Global"
                            className="normal-case font-heading text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors inline-flex items-center gap-2 mt-0.5"
                          >
                            privacy@injaazh.com
                            <ArrowUpRight aria-hidden="true" className="w-5 h-5" />
                          </a>
                          <div className="text-xs text-neutral-500 dark:text-white/55 mt-1">
                            Backup address:{" "}
                            <a
                              href="mailto:hello@injaazh.com?subject=Data%20Deletion%20Request"
                              className="normal-case font-sans text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4"
                            >
                              hello@injaazh.com
                            </a>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyEmailTemplate}
                          className="normal-case font-mono inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#0B0B10] hover:border-[#6324FC] text-[11px] uppercase tracking-[0.14em] font-semibold text-neutral-800 dark:text-white cursor-pointer transition-colors"
                        >
                          {copiedTemplate ? (
                            <>
                              <Check aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600" />
                              Template Copied
                            </>
                          ) : (
                            <>
                              <Copy aria-hidden="true" className="w-3.5 h-3.5" />
                              Copy Request Template
                            </>
                          )}
                        </button>
                      </div>

                      <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.07] text-xs sm:text-sm text-neutral-600 dark:text-white/70 space-y-1.5">
                        <div className="font-semibold text-neutral-900 dark:text-white">
                          Please include in your email:
                        </div>
                        <ul className="list-disc pl-5 space-y-1">
                          <li>Your full name and the exact email address (or WhatsApp phone number) associated with your data.</li>
                          <li>Which platform(s) you used (Injaazh ERP / Facebook Login, WhatsApp Business, Website Contact Form, Careers, or Newsletter).</li>
                          <li>Your Facebook App-Scoped User ID (optional, if requesting Meta app data deletion).</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* 05. What Gets Deleted vs. Legally Retained */}
                  <section id="deleted-vs-retained" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 05 {"//"} ERASURE SCOPE &amp; STATUTORY EXCEPTIONS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      What Gets Deleted vs. Legal Retention Exceptions
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      We believe in transparent, accurate commitments rather than blanket promises. Under{" "}
                      <strong className="font-semibold text-neutral-900 dark:text-white">
                        GDPR Article 17(3)
                      </strong>{" "}
                      and{" "}
                      <strong className="font-semibold text-neutral-900 dark:text-white">
                        CCPA/CPRA §1798.105(d)
                      </strong>
                      , certain records must be retained where strictly mandated by law:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Permanently Erased */}
                      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.05] p-5 space-y-3">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400 font-semibold">
                          <CheckCircle2 aria-hidden="true" className="w-4 h-4" />
                          PERMANENTLY ERASED (≤ 30 DAYS)
                        </div>
                        <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                            <span>
                              <strong>Meta / Injaazh ERP Data:</strong> Connected profile identifiers, app session records, and OAuth tokens.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                            <span>
                              <strong>WhatsApp Business Records:</strong> Stored phone identifiers and conversation threads on our channels.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                            <span>
                              <strong>Contact &amp; Project Leads:</strong> Entries in our server database (<code className="font-mono text-[11px]">leads.sqlite</code>) and inquiry threads.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                            <span>
                              <strong>Careers &amp; Newsletter:</strong> Candidate CVs/resumes, portfolio links, and marketing subscriber lists.
                            </span>
                          </li>
                        </ul>
                      </div>

                      {/* Narrow Statutory Exceptions */}
                      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] p-5 space-y-3">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 font-semibold">
                          <ShieldAlert aria-hidden="true" className="w-4 h-4" />
                          NARROW LEGAL &amp; TECHNICAL EXCEPTIONS
                        </div>
                        <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                            <span>
                              <strong>Tax &amp; Contractual Records:</strong> Signed MSAs, SOWs, and invoices retained for mandatory accounting/tax periods (typically 5–7 years).
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                            <span>
                              <strong>Compliance &amp; Suppression Log:</strong> Minimal audit proof of your deletion request (ticket ID &amp; date) so we verify SLA compliance and prevent accidental re-contact.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                            <span>
                              <strong>Security &amp; Legal Defense:</strong> Records strictly required to prevent fraud or establish/defend legal claims.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                            <span>
                              <strong>Rolling Encrypted Backups:</strong> Immutable disaster-recovery snapshots cannot be edited mid-cycle; erased data is excluded from active systems and expires automatically as backups roll over.
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* 06. Verification & Erasure Timeline */}
                  <section id="erasure-timeline" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 06 {"//"} FULFILLMENT WORKFLOW
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Verification &amp; Erasure Timeline
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {ERASURE_TIMELINE.map((stage) => (
                        <div
                          key={stage.num}
                          className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-[#5220C6] dark:text-[#00E5FF]">
                              STAGE {stage.num}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#6324FC]/10 text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                              {stage.tag}
                            </span>
                          </div>
                          <h3 className="font-heading normal-case text-base font-bold text-neutral-900 dark:text-white">
                            {stage.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/65 leading-relaxed">
                            {stage.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 07. Local Browser Storage Controls */}
                  <section id="browser-storage" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 07 {"//"} CLIENT-SIDE STORAGE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Clearing Local Browser Preferences
                    </h2>
                    <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-[#6324FC]/10 border border-[#6324FC]/25 flex items-center justify-center text-[#5220C6] dark:text-[#A78BFA] shrink-0 mt-0.5">
                        <SlidersHorizontal aria-hidden="true" className="w-4 h-4" />
                      </div>
                      <div className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                        <p>
                          Our website stores two small preference keys locally inside your browser&apos;s <code className="font-mono text-xs px-1 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">localStorage</code>: <code className="font-mono text-xs px-1 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">theme</code> (your display mode) and <code className="font-mono text-xs px-1 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">injaazh_project_views</code> (local portfolio view counter). Because this data never leaves your device, you can clear it in one click using the live inspector on our{" "}
                          <Link
                            href="/cookies#live-inspector"
                            className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4 hover:opacity-80"
                          >
                            Cookie Policy page
                          </Link>{" "}
                          or via your browser&apos;s{" "}
                          <strong className="font-semibold text-neutral-900 dark:text-white">
                            Site Settings → Clear Site Data / Cookies
                          </strong>{" "}
                          for <code className="font-mono text-xs">injaazh.com</code>.
                        </p>
                        <p>
                          For full details, see our{" "}
                          <Link
                            href="/cookies"
                            className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4 hover:opacity-80"
                          >
                            Cookie Policy (/cookies)
                          </Link>
                          .
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* 08. Contact & Escalation Rights */}
                  <section id="contact-escalation" className="scroll-mt-28 pt-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 08 {"//"} GOVERNANCE &amp; SUPERVISORY AUTHORITIES
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Privacy Contact &amp; Escalation Rights
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        If you have questions about an active deletion ticket, or wish to follow up on a completed request, contact our Data Protection Lead directly. You also retain the right to lodge a complaint with your national supervisory authority (such as your EU DPA, the UK ICO, the California CPPA, Canada&apos;s OPC, or Australia&apos;s OAIC) if you believe your erasure rights have not been properly honored.
                      </p>

                      <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2 text-xs sm:text-sm">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                          DATA CONTROLLER CONTACT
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
                            Backup Contact:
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

                {/* Bottom Action Card */}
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
                        FULL TRANSPARENCY {"//"} LEGAL SUITE
                      </div>
                      <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                        Want to Review How We Protect Your Data?
                      </h3>
                      <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                        Read our full Privacy Policy covering every sub-processor, retention window, and cross-border safeguard — or contact our Privacy Lead directly.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-black/[0.07] dark:border-white/[0.08]">
                      <Link
                        href="/privacy-policy"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                      >
                        Privacy Policy
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href="mailto:privacy@injaazh.com?subject=Data%20Deletion%20Question"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                      >
                        <Mail aria-hidden="true" className="w-3.5 h-3.5" />
                        Email Privacy Lead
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
