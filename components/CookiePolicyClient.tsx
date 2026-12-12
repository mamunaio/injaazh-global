"use client";

import {
  useState,
  useEffect,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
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
  Ban,
  HardDrive,
  SlidersHorizontal,
  Trash2,
  RefreshCw,
  CheckCircle2,
  Cpu,
  Radio,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

// -------------------------------------------------------------
// 1. Live Browser Storage Snapshot Store (SSR-Safe, React 19 Idiomatic)
// -------------------------------------------------------------
interface BrowserStorageSnapshot {
  hydrated: boolean;
  themeValue: string | null;
  projectViewsCount: number;
  cookieCount: number;
  gpcEnabled: boolean;
  dntEnabled: boolean;
}

const SERVER_SNAPSHOT: BrowserStorageSnapshot = {
  hydrated: false,
  themeValue: null,
  projectViewsCount: 0,
  cookieCount: 0,
  gpcEnabled: false,
  dntEnabled: false,
};

let cachedSignature = "";
let cachedClientSnapshot: BrowserStorageSnapshot = SERVER_SNAPSHOT;

function getClientStorageSnapshot(): BrowserStorageSnapshot {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;

  let themeValue: string | null = null;
  let projectViewsCount = 0;
  let cookieCount = 0;

  try {
    themeValue = window.localStorage.getItem("theme");
  } catch {
    themeValue = null;
  }

  try {
    const rawViews = window.localStorage.getItem("injaazh_project_views");
    if (rawViews) {
      const parsed = JSON.parse(rawViews) as Record<string, unknown>;
      if (parsed && typeof parsed === "object") {
        projectViewsCount = Object.keys(parsed).length;
      }
    }
  } catch {
    projectViewsCount = 0;
  }

  try {
    cookieCount = document.cookie
      ? document.cookie
          .split(";")
          .map((c) => c.trim())
          .filter(Boolean).length
      : 0;
  } catch {
    cookieCount = 0;
  }

  const nav = window.navigator as Navigator & {
    globalPrivacyControl?: boolean;
    msDoNotTrack?: string;
  };
  const gpcEnabled = nav.globalPrivacyControl === true;
  const dntRaw =
    nav.doNotTrack ??
    (window as Window & { doNotTrack?: string }).doNotTrack ??
    nav.msDoNotTrack;
  const dntEnabled = dntRaw === "1" || dntRaw === "yes";

  const signature = `${themeValue ?? "null"}|${projectViewsCount}|${cookieCount}|${gpcEnabled}|${dntEnabled}`;
  if (signature === cachedSignature && cachedClientSnapshot.hydrated) {
    return cachedClientSnapshot;
  }

  cachedSignature = signature;
  cachedClientSnapshot = {
    hydrated: true,
    themeValue,
    projectViewsCount,
    cookieCount,
    gpcEnabled,
    dntEnabled,
  };
  return cachedClientSnapshot;
}

function getServerStorageSnapshot(): BrowserStorageSnapshot {
  return SERVER_SNAPSHOT;
}

function subscribeBrowserStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const handleUpdate = () => callback();
  window.addEventListener("storage", handleUpdate);
  window.addEventListener("injaazh-storage-refresh", handleUpdate);

  // Also observe <html> class mutations so FloatingWidget theme toggles refresh live
  const observer = new MutationObserver(() => callback());
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => {
    window.removeEventListener("storage", handleUpdate);
    window.removeEventListener("injaazh-storage-refresh", handleUpdate);
    observer.disconnect();
  };
}

// -------------------------------------------------------------
// 2. At-a-Glance Summary Cards
// -------------------------------------------------------------
const summaryCards = [
  {
    id: "01",
    tag: "ZERO AD-TECH",
    value: "0 Trackers",
    label: "No Ad or Analytics Pixels",
    detail:
      "We do not run Google Analytics, Meta Pixel, LinkedIn Insight Tag, session-replay recorders, or retargeting ads.",
    status: "ZERO PROFILING",
    icon: Ban,
    accent: "#6324FC",
    lightAccent: "#5220C6",
  },
  {
    id: "02",
    tag: "EXACT INVENTORY",
    value: "2 Local Keys",
    label: "Browser-Only localStorage",
    detail:
      "Only two localStorage keys exist (theme & injaazh_project_views) — both stay strictly on your device.",
    status: "1-CLICK CLEARABLE",
    icon: HardDrive,
    accent: "#00E5FF",
    lightAccent: "#087889",
  },
  {
    id: "03",
    tag: "SELF-HOSTED",
    value: "Zero CDN",
    label: "Local Fonts & Zero Embeds",
    detail:
      "All web fonts (DM Sans, Cabin, Pinyon Script) are self-hosted at build time with zero third-party tracking iframes.",
    status: "PRIVACY BY DESIGN",
    icon: Cpu,
    accent: "#00FFA3",
    lightAccent: "#087C59",
  },
  {
    id: "04",
    tag: "BROWSER SIGNALS",
    value: "GPC & DNT",
    label: "Signals Honored by Default",
    detail:
      "Global Privacy Control (GPC) and Do Not Track preferences are respected automatically with zero cross-site sharing.",
    status: "ePRIVACY · CPRA",
    icon: Radio,
    accent: "#F59E0B",
    lightAccent: "#B45309",
  },
];

// -------------------------------------------------------------
// 3. Exact Verified Storage & Infrastructure Inventory Table
// -------------------------------------------------------------
const storageInventory = [
  {
    key: "theme",
    mechanism: "localStorage (First-Party)",
    category: "Strictly Functional",
    purpose:
      "Remembers your selected interface appearance (light, dark, or system) so the page renders without theme flash on reload.",
    duration: "Persistent until cleared",
    basis: "User-requested functionality (ePrivacy Art. 5(3) exemption)",
  },
  {
    key: "injaazh_project_views",
    mechanism: "localStorage (First-Party)",
    category: "Local UI State",
    purpose:
      "Records a browser-local count of portfolio case studies opened on your device for on-page view counters. Never sent to ad networks or tied to personal identity.",
    duration: "Persistent until cleared",
    basis: "Local device state — clearable anytime via Inspector below",
  },
  {
    key: "Edge / CDN Security Tokens (e.g. __cf_bm, cf_clearance)",
    mechanism: "HTTP Cookie (Infrastructure, if active on edge proxy)",
    category: "Strictly Necessary Security",
    purpose:
      "Set solely by upstream cloud/CDN infrastructure (such as Cloudflare, Vercel, or Hostinger edge routing) for DDoS mitigation, bot filtering, and TLS delivery.",
    duration: "Session to 30 minutes (edge-managed)",
    basis: "Strictly necessary for network transmission & security",
  },
];

// -------------------------------------------------------------
// 4. Browser-Level Cookie Controls Reference
// -------------------------------------------------------------
const browserGuides = [
  {
    browser: "Google Chrome",
    path: "Settings → Privacy and security → Third-party cookies / Site settings → View permissions and data stored across sites → Search injaazh.com → Clear.",
  },
  {
    browser: "Apple Safari",
    path: "Settings (or Preferences) → Privacy → Manage Website Data → Search injaazh.com → Remove.",
  },
  {
    browser: "Mozilla Firefox",
    path: "Settings → Privacy & Security → Cookies and Site Data → Manage Data → Search injaazh.com → Remove Selected.",
  },
  {
    browser: "Microsoft Edge",
    path: "Settings → Cookies and site permissions → Manage and delete cookies and site data → See all cookies and site data → Search injaazh.com.",
  },
];

// -------------------------------------------------------------
// 5. Sticky TOC Items (8 Clauses)
// -------------------------------------------------------------
const TOC_ITEMS = [
  { id: "cookie-scope", num: "01", title: "What Are Cookies & Local Storage" },
  { id: "storage-inventory", num: "02", title: "Exact Storage & Cookie Inventory" },
  { id: "live-inspector", num: "03", title: "Live Browser Storage Controls" },
  { id: "zero-trackers", num: "04", title: "What We Do Not Use" },
  { id: "gpc-dnt-cpra", num: "05", title: "GPC, DNT & CCPA/CPRA Notice" },
  { id: "future-consent", num: "06", title: "Future Analytics & Prior Consent" },
  { id: "browser-controls", num: "07", title: "Browser-Level Controls" },
  { id: "updates-contact", num: "08", title: "Policy Updates & Contact" },
] as const;

export default function CookiePolicyClient() {
  const [activeId, setActiveId] = useState<string>(TOC_ITEMS[0].id);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const snapshot = useSyncExternalStore(
    subscribeBrowserStorage,
    getClientStorageSnapshot,
    getServerStorageSnapshot
  );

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

  function showTransientNotice(message: string) {
    setActionNotice(message);
    window.dispatchEvent(new Event("injaazh-storage-refresh"));
    setTimeout(() => {
      setActionNotice((current) => (current === message ? null : current));
    }, 3500);
  }

  function handleClearProjectViews() {
    try {
      window.localStorage.removeItem("injaazh_project_views");
      showTransientNotice("Cleared local key 'injaazh_project_views' from this browser.");
    } catch {
      showTransientNotice("Browser storage is restricted in your current privacy mode.");
    }
  }

  function handleResetTheme() {
    try {
      window.localStorage.removeItem("theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", prefersDark);
      showTransientNotice("Removed 'theme' key and reverted display mode to OS system preference.");
    } catch {
      showTransientNotice("Browser storage is restricted in your current privacy mode.");
    }
  }

  function handlePurgeAllLocal() {
    try {
      window.localStorage.removeItem("injaazh_project_views");
      window.localStorage.removeItem("theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", prefersDark);
      showTransientNotice("Purged all first-party Injaazh localStorage keys from this browser.");
    } catch {
      showTransientNotice("Browser storage is restricted in your current privacy mode.");
    }
  }

  function handleRefreshScan() {
    cachedSignature = "";
    window.dispatchEvent(new Event("injaazh-storage-refresh"));
    showTransientNotice("Live browser storage scan refreshed.");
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

  const activeTocItem = TOC_ITEMS.find((t) => t.id === activeId) ?? TOC_ITEMS[0];

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. ARCHITECTURAL LEGAL HERO & 4 AT-A-GLANCE CARDS
            ========================================================= */}
        <section
          aria-labelledby="cookies-hero-title"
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
                  LEGAL &amp; COMPLIANCE {"//"} COOKIE POLICY
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5" />
                  EFFECTIVE: DECEMBER 12, 2026
                </span>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">
                DOC ID: INJ-CK-2026-V2
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
              <div className="lg:col-span-7">
                <h1
                  id="cookies-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  COOKIE{" "}
                  <span className="stroke-text">POLICY</span>
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">.</span>
                </h1>
              </div>

              <div className="lg:col-span-5 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-4">
                  An exact, audited inventory of every browser storage key and infrastructure token used on{" "}
                  <strong className="font-medium text-neutral-900 dark:text-white">
                    injaazh.com
                  </strong>{" "}
                  — with zero ad trackers and live 1-click controls below.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/55">
                  <span>EU ePrivacy Directive</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>UK PECR</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>CCPA / CPRA</span>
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
                        "--ck-val-light": card.lightAccent,
                        "--ck-val-dark": card.accent,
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
                            className="w-5 h-5 text-[color:var(--ck-val-light)] dark:text-[color:var(--ck-val-dark)]"
                          />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                          {card.id} {"//"} {card.tag}
                        </span>
                      </div>

                      <div className="font-heading text-2xl sm:text-3xl font-bold tracking-tight mb-1.5 text-[color:var(--ck-val-light)] dark:text-[color:var(--ck-val-dark)]">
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
            2. TWO-COLUMN EDITORIAL & LIVE STORAGE TRUST CENTER
            ========================================================= */}
        <section
          aria-label="Cookie Policy and Browser Storage Controls"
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
                      aria-label="Mobile cookie policy navigation"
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
                      08 SECTIONS
                    </span>
                  </div>

                  <nav aria-label="Cookie policy sections" className="space-y-1">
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
                      { label: "Data Deletion Instructions", href: "/data-deletion" },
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

              {/* RIGHT 8 COLUMNS: DOCUMENT CANVAS & LIVE INSPECTOR */}
              <article className="lg:col-span-8 space-y-8">
                {/* Privacy-First Commitment Callout */}
                <div className="rounded-3xl border border-[#6324FC]/25 bg-white dark:bg-[#0B0B10] p-6 sm:p-8 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#6324FC]/12 border border-[#6324FC]/25 flex items-center justify-center text-[#5220C6] dark:text-[#A78BFA] shrink-0">
                      <ShieldCheck aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                        MINIMAL FOOTPRINT BY DESIGN
                      </div>
                      <p className="text-sm sm:text-base text-neutral-700 dark:text-white/80 font-light leading-relaxed">
                        Unlike typical agency websites loaded with ad-retargeting pixels and behavioral trackers,{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          injaazh.com sets zero first-party advertising or analytics cookies
                        </strong>
                        . We only use two small client-side <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">localStorage</code> keys — which you can inspect and purge directly in Section 03 below.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Main Document Stack */}
                <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B10] p-6 sm:p-10 lg:p-12 shadow-sm divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                  {/* 01. Scope & Definitions */}
                  <section id="cookie-scope" className="scroll-mt-28 pb-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 01 {"//"} DEFINITIONS &amp; SCOPE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      What Are Cookies &amp; Local Storage?
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        This Cookie Policy explains how{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Injaazh Global
                        </strong>{" "}
                        (&ldquo;Injaazh,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) uses browser storage technologies when you visit{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          https://injaazh.com
                        </strong>
                        . It should be read alongside our{" "}
                        <Link
                          href="/privacy-policy"
                          className="normal-case font-sans font-medium text-[#5220C6] dark:text-[#00E5FF] underline underline-offset-4 hover:opacity-80"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>
                      <p>
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          HTTP Cookies vs. Browser localStorage:
                        </strong>{" "}
                        Cookies are small text files sent between your browser and a web server on each HTTP request. Browser <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">localStorage</code> saves small preference key-value pairs strictly inside your own device without transmitting them in HTTP headers. Because European (ePrivacy Directive Art. 5(3)) and UK (PECR) privacy laws regulate both cookies and local storage equally, we disclose every storage mechanism transparently below.
                      </p>
                    </div>
                  </section>

                  {/* 02. Exact Storage & Cookie Inventory */}
                  <section id="storage-inventory" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 02 {"//"} VERIFIED AUDIT TABLE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Exact Storage &amp; Cookie Inventory
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      The table below lists every active client-side storage key in our codebase as well as strictly necessary edge-security cookies that our hosting provider may set during transport:
                    </p>

                    <div className="space-y-3.5">
                      {storageInventory.map((item) => (
                        <div
                          key={item.key}
                          className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="font-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg bg-[#6324FC]/10 text-[#5220C6] dark:text-[#00E5FF]">
                              {item.key}
                            </code>
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-[#0B0B10] text-neutral-700 dark:text-white/80 font-semibold">
                              {item.category}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600 dark:text-white/65">
                            <div>
                              <strong className="font-semibold text-neutral-900 dark:text-white">
                                Mechanism:
                              </strong>{" "}
                              {item.mechanism}
                            </div>
                            <div>
                              <strong className="font-semibold text-neutral-900 dark:text-white">
                                Duration:
                              </strong>{" "}
                              {item.duration}
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-neutral-700 dark:text-white/75 leading-relaxed">
                            <strong className="font-semibold text-neutral-900 dark:text-white">
                              Purpose:
                            </strong>{" "}
                            {item.purpose}
                          </p>
                          <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.06] text-[11px] font-mono text-neutral-500 dark:text-white/50">
                            LEGAL BASIS: {item.basis}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 03. Live Browser Storage Inspector & 1-Click Controls */}
                  <section id="live-inspector" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 03 {"//"} INTERACTIVE CONTROL PANEL
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Live Browser Storage Inspector &amp; Controls
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      Inspect what is currently stored in your browser for{" "}
                      <strong className="font-semibold text-neutral-900 dark:text-white">
                        injaazh.com
                      </strong>{" "}
                      right now and clear any local key with one click — executed strictly on your device:
                    </p>

                    <div className="rounded-3xl border border-[#6324FC]/25 bg-[#FAF9F6] dark:bg-white/[0.025] p-5 sm:p-7 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]">
                        <div className="flex items-center gap-2.5">
                          <SlidersHorizontal
                            aria-hidden="true"
                            className="w-4 h-4 text-[#6324FC] dark:text-[#00E5FF]"
                          />
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-neutral-900 dark:text-white">
                            LIVE BROWSER TELEMETRY READOUT
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleRefreshScan}
                          className="normal-case font-mono inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-[#0B0B10] hover:border-[#6324FC] text-[10px] uppercase tracking-[0.14em] font-semibold text-neutral-700 dark:text-white/80 cursor-pointer transition-colors"
                        >
                          <RefreshCw aria-hidden="true" className="w-3 h-3" />
                          Refresh Scan
                        </button>
                      </div>

                      {/* 4 Live Readout Tiles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#0B0B10] p-4 space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/45">
                            LOCALSTORAGE // theme
                          </div>
                          <div className="font-mono text-sm font-bold text-[#5220C6] dark:text-[#00E5FF]">
                            {!snapshot.hydrated
                              ? "Checking..."
                              : snapshot.themeValue
                                ? `"${snapshot.themeValue}"`
                                : "Not set (OS Default)"}
                          </div>
                          <p className="text-[11px] text-neutral-500 dark:text-white/55">
                            Controls Light / Dark / System mode
                          </p>
                        </div>

                        <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#0B0B10] p-4 space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/45">
                            LOCALSTORAGE // injaazh_project_views
                          </div>
                          <div className="font-mono text-sm font-bold text-[#5220C6] dark:text-[#00E5FF]">
                            {!snapshot.hydrated
                              ? "Checking..."
                              : snapshot.projectViewsCount > 0
                                ? `${snapshot.projectViewsCount} case ${snapshot.projectViewsCount === 1 ? "study" : "studies"} logged`
                                : "Empty (0 entries)"}
                          </div>
                          <p className="text-[11px] text-neutral-500 dark:text-white/55">
                            Local-only portfolio view counter
                          </p>
                        </div>

                        <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#0B0B10] p-4 space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/45">
                            SCRIPT-ACCESSIBLE COOKIES
                          </div>
                          <div className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                            {!snapshot.hydrated
                              ? "Checking..."
                              : `${snapshot.cookieCount} ${snapshot.cookieCount === 1 ? "cookie" : "cookies"}`}
                          </div>
                          <p className="text-[11px] text-neutral-500 dark:text-white/55">
                            First-party JS cookies set by our app: 0
                          </p>
                        </div>

                        <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#0B0B10] p-4 space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/45">
                            PRIVACY SIGNALS (GPC / DNT)
                          </div>
                          <div className="font-mono text-sm font-bold text-neutral-900 dark:text-white">
                            {!snapshot.hydrated
                              ? "Checking..."
                              : `GPC: ${snapshot.gpcEnabled ? "Active" : "Off"} · DNT: ${snapshot.dntEnabled ? "On" : "Off"}`}
                          </div>
                          <p className="text-[11px] text-neutral-500 dark:text-white/55">
                            Zero tracking &amp; zero selling active for all visitors
                          </p>
                        </div>
                      </div>

                      {/* 1-Click Action Buttons */}
                      <div className="flex flex-wrap gap-2.5 pt-1 print:hidden">
                        <button
                          type="button"
                          onClick={handleClearProjectViews}
                          className="normal-case font-mono inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#0B0B10] hover:border-[#6324FC] text-[11px] uppercase tracking-[0.14em] font-semibold text-neutral-800 dark:text-white cursor-pointer transition-colors"
                        >
                          <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                          Clear Project Views
                        </button>
                        <button
                          type="button"
                          onClick={handleResetTheme}
                          className="normal-case font-mono inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#0B0B10] hover:border-[#6324FC] text-[11px] uppercase tracking-[0.14em] font-semibold text-neutral-800 dark:text-white cursor-pointer transition-colors"
                        >
                          <RefreshCw aria-hidden="true" className="w-3.5 h-3.5" />
                          Reset Theme to System
                        </button>
                        <button
                          type="button"
                          onClick={handlePurgeAllLocal}
                          className="normal-case font-mono inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white text-[11px] uppercase tracking-[0.14em] font-semibold cursor-pointer transition-colors"
                        >
                          <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                          Purge All Local Keys
                        </button>
                      </div>

                      {actionNotice && (
                        <div
                          role="status"
                          aria-live="polite"
                          className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.08] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300"
                        >
                          <CheckCircle2 aria-hidden="true" className="w-4 h-4 shrink-0" />
                          <span>{actionNotice}</span>
                        </div>
                      )}
                    </div>
                  </section>

                  {/* 04. What We Do NOT Use */}
                  <section id="zero-trackers" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 04 {"//"} ZERO AD-TECH DISCLOSURE
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Technologies We Do Not Deploy
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        To remove any ambiguity for enterprise compliance reviews,{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          injaazh.com currently does NOT deploy
                        </strong>{" "}
                        any of the following:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          "Google Analytics (GA4), PostHog, or third-party behavioral analytics scripts",
                          "Meta Pixel, LinkedIn Insight Tag, Google Ads, or cross-site retargeting cookies",
                          "Session-replay, keystroke, or heatmap recording scripts (e.g. Hotjar, Clarity)",
                          "External third-party font CDN requests (DM Sans, Cabin & Pinyon Script are self-hosted via Next.js)",
                          "Third-party marketing iframes, ad-network beacons, or social-share tracking widgets",
                          "First-party user login or JWT tracking cookies on our public marketing site",
                        ].map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-white/[0.02] p-3.5 text-xs sm:text-sm"
                          >
                            <Ban
                              aria-hidden="true"
                              className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                            />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* 05. GPC, DNT & CCPA/CPRA */}
                  <section id="gpc-dnt-cpra" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 05 {"//"} OPT-OUT SIGNALS &amp; CPRA
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Global Privacy Control (GPC), DNT &amp; California CPRA
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        Many privacy-focused browsers (including Brave, Firefox, DuckDuckGo, and browsers with privacy extensions) transmit{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Global Privacy Control (GPC)
                        </strong>{" "}
                        or{" "}
                        <strong className="font-semibold text-neutral-900 dark:text-white">
                          Do Not Track (DNT)
                        </strong>{" "}
                        signals to indicate you opt out of data selling and cross-context behavioral advertising.
                      </p>
                      <div className="rounded-2xl border border-[#00E5FF]/30 bg-[#00E5FF]/[0.06] p-5 space-y-2">
                        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#087889] dark:text-[#00E5FF] font-semibold">
                          AUTOMATIC UNIVERSAL OPT-OUT COMPLIANCE
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
                          Because Injaazh Global does <strong>not sell</strong> personal information and does <strong>not share</strong> browser data for cross-context behavioral advertising under the California Consumer Privacy Act (CCPA/CPRA), every visitor — whether transmitting a GPC/DNT signal or not — automatically receives our zero-tracking, zero-sharing baseline.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* 06. Future Analytics & Prior Consent Commitment */}
                  <section id="future-consent" className="scroll-mt-28 py-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 06 {"//"} PRIOR-CONSENT SAFEGUARD
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Future Analytics &amp; Prior-Consent Commitment
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        If Injaazh Global ever elects to introduce optional performance analytics or non-essential cookies in the future, we commit to:
                      </p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Updating Section 02 of this Cookie Policy and the Effective Date prior to deployment;</li>
                        <li>Deploying a verifiable, default-off Consent Management mechanism for visitors in the EEA, United Kingdom, and other opt-in jurisdictions in compliance with the EU ePrivacy Directive, GDPR, and UK PECR; and</li>
                        <li>Automatically honoring Global Privacy Control (GPC) opt-out signals for any optional marketing or analytics tools.</li>
                      </ul>
                    </div>
                  </section>

                  {/* 07. Browser-Level Cookie Controls */}
                  <section id="browser-controls" className="scroll-mt-28 py-10 space-y-5">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 07 {"//"} BROWSER SETTINGS
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Managing Cookies &amp; Storage in Your Browser
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      In addition to the 1-click Local Storage Inspector above, you can block or remove all cookies (including server-managed <code className="font-mono text-xs px-1 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08]">HttpOnly</code> security cookies) directly through your browser settings:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {browserGuides.map((guide) => (
                        <div
                          key={guide.browser}
                          className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-4 space-y-1.5"
                        >
                          <div className="font-heading normal-case text-sm font-bold text-neutral-900 dark:text-white">
                            {guide.browser}
                          </div>
                          <p className="text-xs text-neutral-600 dark:text-white/65 leading-relaxed">
                            {guide.path}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 08. Policy Updates & Privacy Contact */}
                  <section id="updates-contact" className="scroll-mt-28 pt-10 space-y-4">
                    <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                      SECTION 08 {"//"} GOVERNANCE &amp; CONTACT
                    </div>
                    <h2 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Policy Updates &amp; Privacy Contact
                    </h2>
                    <div className="space-y-4 text-sm sm:text-[15.5px] text-neutral-700 dark:text-white/75 leading-[1.78] font-normal dark:font-light">
                      <p>
                        We review this Cookie Policy whenever our technical stack or regulatory requirements change. Any updates are reflected immediately by revising the Effective Date and Document ID at the top of this page.
                      </p>

                      <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#FAF9F6] dark:bg-white/[0.025] p-5 space-y-2 text-xs sm:text-sm">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                          PRIVACY &amp; COMPLIANCE CONTACT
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
                        FULL PRIVACY SUITE {"//"} TRANSPARENCY
                      </div>
                      <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                        Need to Inspect or Delete Server-Side Records?
                      </h3>
                      <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-white/70 font-light leading-relaxed">
                        Review our complete Privacy Policy or submit a verified Data Deletion Request to erase leads, CVs, or Meta/WhatsApp records within 30 calendar days.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-black/[0.07] dark:border-white/[0.08]">
                      <Link
                        href="/data-deletion"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                      >
                        <Database aria-hidden="true" className="w-3.5 h-3.5" />
                        Data Deletion Portal
                      </Link>
                      <Link
                        href="/privacy-policy"
                        className="normal-case inline-flex items-center gap-2 px-5 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                      >
                        Privacy Policy
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href="mailto:privacy@injaazh.com?subject=Cookie%20Policy%20Inquiry"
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
