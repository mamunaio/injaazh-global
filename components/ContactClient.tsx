"use client";

import { useState, useEffect, useRef, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Mail,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  MessageSquare,
  Building2,
  Globe2,
  Calendar,
  Clock,
  Lock,
  Send,
} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import ServiceFaq from "@/components/services/ServiceFaq";

// -------------------------------------------------------------
// Animated Hero Telemetry Counter
// -------------------------------------------------------------
function AnimatedContactMetric({
  prefix = "",
  target,
  suffix = "",
}: {
  prefix?: string;
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setVal(target));
      return () => cancelAnimationFrame(id);
    }
    const start = performance.now();
    const duration = 1100;
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {Math.round(val)}
      {suffix}
    </span>
  );
}

// -------------------------------------------------------------
// 1. Hero Telemetry Metrics (4 Colored Animated Cards)
// -------------------------------------------------------------
const contactMetrics = [
  {
    id: "01",
    tag: "RESPONSE SLA",
    prefix: "< ",
    target: 6,
    suffix: "h",
    label: "Direct Principal Reply",
    detail:
      "Your brief goes straight to a senior architect or founder — never an automated sales queue.",
    status: "ACTIVE 24/7",
    icon: Clock,
    accent: "#6324FC",
    lightAccent: "#5220C6",
    lightBorderHover: "hover:border-[#6324FC]/45",
  },
  {
    id: "02",
    tag: "KICKOFF SPEED",
    prefix: "",
    target: 48,
    suffix: "h",
    label: "Brief to Scope Call",
    detail:
      "Clear written scope options, realistic timeline ranges, and honest trade-offs inside two business days.",
    status: "ZERO FLUFF",
    icon: Zap,
    accent: "#00E5FF",
    lightAccent: "#087889",
    lightBorderHover: "hover:border-[#00E5FF]/50",
  },
  {
    id: "03",
    tag: "CONFIDENTIALITY",
    prefix: "",
    target: 100,
    suffix: "%",
    label: "Mutual NDA Ready",
    detail:
      "We sign your corporate NDA or provide ours before reviewing repositories, data, or roadmaps.",
    status: "PROTECTED BRIEF",
    icon: Lock,
    accent: "#00FFA3",
    lightAccent: "#087C59",
    lightBorderHover: "hover:border-[#00FFA3]/50",
  },
  {
    id: "04",
    tag: "TIMEZONE OVERLAP",
    prefix: "",
    target: 4,
    suffix: " Zones",
    label: "Global Delivery Coverage",
    detail:
      "Headquartered in Bangladesh with daily overlap across UK, US, UAE, and APAC client timezones.",
    status: "BD HQ · UK · US · UAE",
    icon: Globe2,
    accent: "#F59E0B",
    lightAccent: "#B45309",
    lightBorderHover: "hover:border-[#F59E0B]/50",
  },
];

// -------------------------------------------------------------
// 2. Inquiry Form Definitions
// -------------------------------------------------------------
const inquiryTypes = [
  {
    id: "project",
    label: "New Build",
    icon: Zap,
    hint: "Custom Next.js sites, headless commerce, SaaS apps, or full product redesigns.",
  },
  {
    id: "audit",
    label: "Technical Audit",
    icon: Sparkles,
    hint: "10-day UX audit, Core Web Vitals performance teardown, or Technical SEO audit.",
  },
  {
    id: "partnership",
    label: "Dedicated Squad",
    icon: Building2,
    hint: "Ongoing senior engineering, design system, or growth retainer with your team.",
  },
  {
    id: "general",
    label: "General Inquiry",
    icon: MessageSquare,
    hint: "Media requests, advisory questions, or agency partnerships.",
  },
];

const serviceOptions = [
  "Next.js Architectures",
  "Headless Commerce",
  "Custom Web Apps",
  "UI/UX & Design Systems",
  "Technical SEO & GEO",
  "PPC & Growth Automation",
  "Content & Copywriting",
  "Digital Strategy & BI",
];

const budgetTiers = [
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000+",
  "Audit / Sprint (< $10k)",
  "Flexible / Needs Scope",
];

const globalOffices = [
  {
    city: "Pabna (HQ)",
    country: "Bangladesh",
    address: "Hazi Akbar Ali Super Market, Abdul Hamid Road, Pabna 6600, Bangladesh",
    timeZone: "Asia/Dhaka",
    accent: "#6324FC",
    isHq: true,
  },
  {
    city: "London",
    country: "United Kingdom",
    address: "Client Timezone Desk · UK & EU",
    timeZone: "Europe/London",
    accent: "#6324FC",
    isHq: false,
  },
  {
    city: "New York",
    country: "United States",
    address: "Client Timezone Desk · US & CA",
    timeZone: "America/New_York",
    accent: "#00E5FF",
    isHq: false,
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    address: "Client Timezone Desk · MENA / UAE",
    timeZone: "Asia/Dubai",
    accent: "#00FFA3",
    isHq: false,
  },
  {
    city: "Singapore",
    country: "Singapore",
    address: "Client Timezone Desk · APAC",
    timeZone: "Asia/Singapore",
    accent: "#F59E0B",
    isHq: false,
  },
];

const nextSteps = [
  {
    step: "01",
    title: "Principal Review (< 6h)",
    desc: "A senior lead reads your brief, inspects any URLs you shared, and replies personally.",
  },
  {
    step: "02",
    title: "30-Min Architecture Call",
    desc: "We align on goals, constraints, and technical risks — zero slide-deck sales pitch.",
  },
  {
    step: "03",
    title: "Clear Written Scope",
    desc: "You receive fixed milestones, realistic timelines, and transparent pricing within 48 hours.",
  },
];

// -------------------------------------------------------------
// 3. Candid FAQs (Exact parity with page.tsx FAQPage JSON-LD)
// -------------------------------------------------------------
const CONTACT_FAQS = [
  {
    q: "How fast will I hear back after submitting the contact form?",
    a: "A principal engineer or strategist responds personally within 6 business hours (and always within 24 hours, including across US, UK, UAE, and APAC timezones). There are no automated SDR handoffs.",
  },
  {
    q: "How quickly can we kick off a new project or audit?",
    a: "Discovery and technical scoping start within 48 to 72 hours after aligning on goals and signing an NDA. Sprint 1 or a 10-day audit typically begins inside 5 business days.",
  },
  {
    q: "What if we are not sure about the exact budget or scope yet?",
    a: "Select 'Flexible / Needs Scope' and describe the business problem you want to solve. We will suggest practical options — often starting with a small, fixed-cost audit or architecture blueprint before committing to a full build.",
  },
  {
    q: "Do you sign NDAs before reviewing codebases or internal documents?",
    a: "Yes. We routinely sign mutual NDAs (yours or ours) before accessing repositories, GA4 properties, Figma workspaces, or internal roadmaps.",
  },
  {
    q: "Who retains intellectual property and account ownership?",
    a: "You retain 100% ownership of all source code, Figma design systems, content, ad accounts, and cloud infrastructure from day one — zero agency lock-in.",
  },
] as const;

// -------------------------------------------------------------
// Main Client Component
// -------------------------------------------------------------
export default function ContactClient() {
  const { openModal } = useProjectModal();

  // Form State
  const [inquiryType, setInquiryType] = useState("project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Next.js Architectures",
  ]);
  const [budget, setBudget] = useState("$25,000 – $50,000");
  const [details, setDetails] = useState("");

  // UI State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Live Clocks for Global Offices
  const [timeState, setTimeState] = useState<
    Record<string, { time: string; isOpen: boolean }>
  >({});

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      const updated: Record<string, { time: string; isOpen: boolean }> = {};

      globalOffices.forEach((office) => {
        try {
          const formatter = new Intl.DateTimeFormat("en-US", {
            timeZone: office.timeZone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          });
          const timeString = formatter.format(now);

          const hourFormatter = new Intl.DateTimeFormat("en-US", {
            timeZone: office.timeZone,
            hour: "numeric",
            hour12: false,
          });
          const currentHour = parseInt(hourFormatter.format(now), 10);
          const isOpen = currentHour >= 9 && currentHour < 18;

          updated[office.city] = { time: timeString, isOpen };
        } catch {
          updated[office.city] = { time: "--:--:--", isOpen: false };
        }
      });

      setTimeState(updated);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const activeInquiry =
    inquiryTypes.find((t) => t.id === inquiryType) ?? inquiryTypes[0];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@injaazh.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setErrorMessage("Please provide a valid full name and work email address.");
      return;
    }

    if (details.trim().length < 10) {
      setErrorMessage(
        "Please share at least a brief summary of your goals or timeline (min 10 characters)."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const enrichedDetails = `[Inquiry Type: ${inquiryType.toUpperCase()}] ${
        company ? `[Company: ${company}] ` : ""
      }${phone ? `[Phone: ${phone}] ` : ""}${details}`;

      const res = await fetch("/api/pipeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          services: selectedServices,
          budget,
          details: enrichedDetails,
          source: "contact",
        }),
      });

      const data = await res.json();

      if (!res.ok || data.received !== true) {
        throw new Error(
          data.error || "Failed to send message. Please try again."
        );
      }

      setIsSuccess(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email us directly at hello@injaazh.com";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip">
        {/* =========================================================
            1. CINEMATIC HERO & 4 COLORED ANIMATED TELEMETRY CARDS
            ========================================================= */}
        <section
          aria-labelledby="contact-hero-title"
          className="relative w-full pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[720px] h-[720px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.2)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.12)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <Send aria-hidden="true" className="w-3.5 h-3.5" />
                  CONTACT INJAAZH {"//"} DIRECT PRINCIPAL ACCESS
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  AVG RESPONSE SLA: &lt; 6 HOURS
                </span>
              </div>

              <a
                href="mailto:hello@injaazh.com"
                className="normal-case inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600 dark:text-white/65 hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors"
              >
                <Mail aria-hidden="true" className="w-3.5 h-3.5" />
                hello@injaazh.com
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
              <div className="lg:col-span-8">
                <h1
                  id="contact-hero-title"
                  className="font-heading normal-case text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  START YOUR{" "}
                  <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">NEXT</span>{" "}
                  <span className="stroke-text">BUILD.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:border-l border-black/10 dark:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light leading-relaxed mb-5">
                  Tell us what you are building, fixing, or scaling. You will hear back directly from a senior architect or strategist — never a scripted sales rep.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/55">
                  <span>Fixed Scope</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>Dedicated Squads</span>
                  <span aria-hidden="true" className="text-[#6324FC]">•</span>
                  <span>10-Day Audits</span>
                </div>
              </div>
            </div>

            {/* 4 Colored Animated Telemetry Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {contactMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <CardSpotlight
                    key={metric.id}
                    color={metric.accent}
                    elevation="lift"
                    style={
                      {
                        "--ct-val-light": metric.lightAccent,
                        "--ct-val-dark": metric.accent,
                      } as CSSProperties
                    }
                    className={`rounded-3xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#0B0B10]/90 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.16)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)] ${metric.lightBorderHover}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${metric.accent}, transparent)`,
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: `${metric.accent}18`,
                            border: `1px solid ${metric.accent}35`,
                          }}
                        >
                          <Icon
                            aria-hidden="true"
                            className="w-5 h-5 text-[color:var(--ct-val-light)] dark:text-[color:var(--ct-val-dark)]"
                          />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
                          {metric.id} {"//"} {metric.tag}
                        </span>
                      </div>

                      <div className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-2 text-[color:var(--ct-val-light)] dark:text-[color:var(--ct-val-dark)]">
                        <AnimatedContactMetric
                          prefix={metric.prefix}
                          target={metric.target}
                          suffix={metric.suffix}
                        />
                      </div>

                      <h2 className="font-heading normal-case text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                        {metric.label}
                      </h2>

                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/65 font-light leading-relaxed mb-5">
                        {metric.detail}
                      </p>

                      <div className="pt-3.5 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
                        <span
                          className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse"
                          style={{ backgroundColor: metric.accent }}
                        />
                        <span>{metric.status}</span>
                      </div>
                    </div>
                  </CardSpotlight>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            2. BRIEF CONSOLE (LEFT 7) + DIRECT CHANNELS & HUBS (RIGHT 5)
            ========================================================= */}
        <section
          id="project-brief"
          aria-labelledby="brief-section-heading"
          className="relative w-full py-16 sm:py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-white/60 dark:bg-[#08080C]"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <h2 id="brief-section-heading" className="sr-only">
              Submit a Project Brief or Connect Directly
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* LEFT 7 COLUMNS: 5-STEP PROJECT BRIEF CONSOLE */}
              <div className="lg:col-span-7">
                <CardSpotlight
                  color="#6324FC"
                  elevation="none"
                  showBrackets={false}
                  className="rounded-[2rem] bg-white dark:bg-[#0B0B10] border border-black/10 dark:border-white/10 p-6 sm:p-9 lg:p-11 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.14)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]"
                >
                  {/* Signature Top Accent Bar */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#00FFA3] z-20"
                  />

                  <div className="relative z-10">
                    <AnimatePresence mode="wait">
                      {isSuccess ? (
                        <motion.div
                          key="success-view"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="py-10 sm:py-14 flex flex-col items-center text-center gap-6"
                        >
                          <div className="w-20 h-20 rounded-3xl bg-[#6324FC] flex items-center justify-center shadow-[0_0_40px_rgba(99,36,252,0.4)]">
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-10 h-10"
                              style={{ color: "#ffffff", stroke: "#ffffff" }}
                            />
                          </div>

                          <div className="space-y-3 max-w-md">
                            <span className="font-mono text-xs tracking-[0.26em] uppercase text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                              STATUS {"//"} BRIEF RECEIVED
                            </span>
                            <h3 className="font-heading normal-case text-4xl sm:text-5xl tracking-tight text-neutral-900 dark:text-white">
                              We Have Your{" "}
                              <span className="text-[#6324FC] italic">Brief.</span>
                            </h3>
                            <p className="font-sans font-light text-neutral-600 dark:text-white/75 text-sm sm:text-base leading-relaxed">
                              Thank you,{" "}
                              <strong className="text-neutral-900 dark:text-white font-semibold">
                                {name}
                              </strong>
                              . A principal lead will review your goals and reply to{" "}
                              <strong className="text-neutral-900 dark:text-white font-semibold">
                                {email}
                              </strong>{" "}
                              within 6 business hours.
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 text-xs sm:text-sm text-neutral-600 dark:text-white/70 max-w-sm flex items-center gap-3 text-left">
                            <ShieldCheck
                              aria-hidden="true"
                              className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0"
                            />
                            <span>
                              Your brief is kept strictly confidential under our mutual NDA policy.
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setIsSuccess(false);
                              setDetails("");
                            }}
                            className="normal-case mt-2 px-7 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all cursor-pointer"
                          >
                            Submit Another Brief
                          </button>
                        </motion.div>
                      ) : (
                        <motion.form
                          key="form-view"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onSubmit={handleSubmit}
                          className="space-y-9"
                        >
                          {/* Form Header */}
                          <div className="pb-6 border-b border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-1">
                                PROJECT BRIEF CONSOLE
                              </div>
                              <h3 className="font-heading normal-case text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                                Tell Us What You Are Building
                              </h3>
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-neutral-600 dark:text-white/60">
                              ~2 MIN FORM
                            </span>
                          </div>

                          {/* Step 1: Inquiry Classification */}
                          <div className="space-y-3.5">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs tracking-[0.18em] uppercase font-semibold text-neutral-800 dark:text-white/85 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                                01 {"//"} INQUIRY TYPE
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 dark:text-white/40">
                                SELECT ONE
                              </span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              {inquiryTypes.map((type) => {
                                const Icon = type.icon;
                                const isSelected = inquiryType === type.id;
                                return (
                                  <button
                                    type="button"
                                    key={type.id}
                                    onClick={() => setInquiryType(type.id)}
                                    style={
                                      isSelected ? { color: "#ffffff" } : undefined
                                    }
                                    className={`normal-case font-sans flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-2xl border text-center transition-all duration-300 cursor-pointer touch-manipulation motion-safe:hover:-translate-y-0.5 ${
                                      isSelected
                                        ? "bg-[#6324FC] border-[#6324FC] shadow-[0_10px_24px_-10px_rgba(99,36,252,0.65)]"
                                        : "bg-[#F8F7F4] dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/75 hover:border-[#6324FC]/45 hover:bg-white dark:hover:bg-white/[0.06]"
                                    }`}
                                  >
                                    <Icon
                                      aria-hidden="true"
                                      className="w-5 h-5 mb-2"
                                      style={
                                        isSelected
                                          ? { color: "#ffffff", stroke: "#ffffff" }
                                          : undefined
                                      }
                                    />
                                    <span
                                      className="font-heading text-xs sm:text-sm font-semibold tracking-tight"
                                      style={
                                        isSelected ? { color: "#ffffff" } : undefined
                                      }
                                    >
                                      {type.label}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>

                            <p className="text-xs text-neutral-500 dark:text-white/55 font-light pl-1">
                              {activeInquiry.hint}
                            </p>
                          </div>

                          {/* Step 2: Identity & Contact Details */}
                          <div className="space-y-4">
                            <span className="font-mono text-xs tracking-[0.18em] uppercase font-semibold text-neutral-800 dark:text-white/85 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                              02 {"//"} YOUR DETAILS
                            </span>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                              <div className="space-y-1.5">
                                <label
                                  htmlFor="contact-name"
                                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/60 cursor-pointer"
                                >
                                  Full Name{" "}
                                  <span aria-hidden="true" className="text-[#6324FC]">
                                    *
                                  </span>
                                </label>
                                <input
                                  id="contact-name"
                                  type="text"
                                  required
                                  value={name}
                                  onChange={(e) => {
                                    setName(e.target.value);
                                    if (errorMessage) setErrorMessage(null);
                                  }}
                                  placeholder="Alex Morgan"
                                  aria-invalid={!!errorMessage && !name.trim()}
                                  aria-describedby={
                                    errorMessage ? "contact-form-error" : undefined
                                  }
                                  className="w-full bg-[#FAF9F6] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label
                                  htmlFor="contact-email"
                                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/60 cursor-pointer"
                                >
                                  Work Email{" "}
                                  <span aria-hidden="true" className="text-[#6324FC]">
                                    *
                                  </span>
                                </label>
                                <input
                                  id="contact-email"
                                  type="email"
                                  required
                                  value={email}
                                  onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (errorMessage) setErrorMessage(null);
                                  }}
                                  placeholder="alex@company.com"
                                  aria-invalid={
                                    !!errorMessage &&
                                    (!email.trim() || !email.includes("@"))
                                  }
                                  aria-describedby={
                                    errorMessage ? "contact-form-error" : undefined
                                  }
                                  className="w-full bg-[#FAF9F6] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label
                                  htmlFor="contact-company"
                                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/60 cursor-pointer"
                                >
                                  Company / Website
                                </label>
                                <input
                                  id="contact-company"
                                  type="text"
                                  value={company}
                                  onChange={(e) => setCompany(e.target.value)}
                                  placeholder="Acme Corp (acme.com)"
                                  className="w-full bg-[#FAF9F6] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label
                                  htmlFor="contact-phone"
                                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/60 cursor-pointer"
                                >
                                  WhatsApp / Phone (Optional)
                                </label>
                                <input
                                  id="contact-phone"
                                  type="tel"
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  placeholder="+1 (555) 019-2831"
                                  className="w-full bg-[#FAF9F6] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Step 3: Services Needed */}
                          <div className="space-y-3.5">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs tracking-[0.18em] uppercase font-semibold text-neutral-800 dark:text-white/85 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                                03 {"//"} DISCIPLINES NEEDED
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 dark:text-white/40">
                                MULTI-SELECT
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {serviceOptions.map((svc) => {
                                const isSelected = selectedServices.includes(svc);
                                return (
                                  <button
                                    type="button"
                                    key={svc}
                                    onClick={() => toggleService(svc)}
                                    style={
                                      isSelected ? { color: "#ffffff" } : undefined
                                    }
                                    className={`normal-case font-sans px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer touch-manipulation ${
                                      isSelected
                                        ? "bg-[#6324FC] border-[#6324FC] shadow-[0_8px_18px_-6px_rgba(99,36,252,0.55)]"
                                        : "bg-[#F8F7F4] dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/75 hover:border-[#6324FC]/45 hover:bg-white dark:hover:bg-white/[0.06]"
                                    }`}
                                  >
                                    <span
                                      style={
                                        isSelected ? { color: "#ffffff" } : undefined
                                      }
                                    >
                                      {svc}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Step 4: Budget Range */}
                          <div className="space-y-3.5">
                            <span className="font-mono text-xs tracking-[0.18em] uppercase font-semibold text-neutral-800 dark:text-white/85 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                              04 {"//"} ESTIMATED BUDGET (USD)
                            </span>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                              {budgetTiers.map((tier) => {
                                const isSelected = budget === tier;
                                return (
                                  <button
                                    type="button"
                                    key={tier}
                                    onClick={() => setBudget(tier)}
                                    className={`normal-case font-sans px-3 py-3 rounded-xl border text-center text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer touch-manipulation ${
                                      isSelected
                                        ? "bg-[#6324FC]/10 border-[#6324FC] text-[#5220C6] dark:text-white shadow-[0_6px_16px_-6px_rgba(99,36,252,0.3)]"
                                        : "bg-[#F8F7F4] dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/75 hover:border-[#6324FC]/45 hover:bg-white dark:hover:bg-white/[0.06]"
                                    }`}
                                  >
                                    {tier}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Step 5: Project Scope & Goals */}
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                              <label
                                htmlFor="contact-details"
                                className="font-mono text-xs tracking-[0.18em] uppercase font-semibold text-neutral-800 dark:text-white/85 flex items-center gap-2 cursor-pointer"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                                05 {"//"} PROJECT GOALS &amp; TIMELINE
                              </label>
                              <span className="text-[11px] text-neutral-400 dark:text-white/40 font-mono tabular-nums">
                                {details.length} chars
                              </span>
                            </div>

                            <textarea
                              id="contact-details"
                              rows={4}
                              required
                              value={details}
                              onChange={(e) => {
                                setDetails(e.target.value);
                                if (errorMessage) setErrorMessage(null);
                              }}
                              placeholder="Share your goals, live URL (if applicable), target launch date, and key bottlenecks..."
                              aria-invalid={
                                !!errorMessage && details.trim().length < 10
                              }
                              aria-describedby={
                                errorMessage ? "contact-form-error" : undefined
                              }
                              className="w-full bg-[#FAF9F6] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl p-4 sm:p-5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-2 focus:ring-[#6324FC]/20 transition-all resize-none leading-relaxed"
                            />
                          </div>

                          {/* Validation / Network Error */}
                          {errorMessage && (
                            <motion.div
                              id="contact-form-error"
                              role="alert"
                              aria-live="assertive"
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-400 text-sm font-sans text-center"
                            >
                              {errorMessage}
                            </motion.div>
                          )}

                          {/* Submit Row */}
                          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-5 border-t border-black/[0.08] dark:border-white/[0.08]">
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600 dark:text-white/60">
                              <ShieldCheck
                                aria-hidden="true"
                                className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                              />
                              <span>Confidential · Protected by Mutual NDA</span>
                            </div>

                            {/* Homepage Signature Spinning Conic Submit Button */}
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="group/btn relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-[0_0_28px_rgba(99,36,252,0.35)] disabled:opacity-50 disabled:cursor-not-allowed isolate w-full sm:w-auto"
                            >
                              <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                                <div className="w-[160%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] motion-safe:animate-[spin_6s_linear_infinite] rounded-full" />
                              </div>

                              <div className="relative w-full h-full px-7 py-3.5 rounded-full bg-white dark:bg-[#060608] transition-colors duration-300 flex items-center justify-center gap-3 z-10">
                                <span className="relative z-10 flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] font-semibold text-neutral-900 dark:text-white">
                                  {isSubmitting ? "SENDING BRIEF..." : "SEND PROJECT BRIEF"}
                                  {isSubmitting ? (
                                    <span className="w-4 h-4 border-2 border-[#6324FC] border-t-transparent rounded-full animate-spin" />
                                  ) : (
                                    <ArrowUpRight
                                      aria-hidden="true"
                                      className="w-4 h-4 text-[#6324FC] dark:text-[#00E5FF] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                                    />
                                  )}
                                </span>
                              </div>
                            </button>
                          </div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </CardSpotlight>
              </div>

              {/* RIGHT 5 COLUMNS: DIRECT CHANNELS, NEXT STEPS & LIVE GLOBAL HUBS */}
              <div className="lg:col-span-5 space-y-6">
                {/* 1. Direct Channels Card */}
                <CardSpotlight
                  color="#6324FC"
                  elevation="subtle"
                  className="rounded-3xl bg-white dark:bg-[#0B0B10] border border-black/10 dark:border-white/10 p-6 sm:p-7 shadow-[0_18px_46px_-22px_rgba(15,23,42,0.14)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20 bg-gradient-to-r from-transparent via-[#6324FC] to-transparent"
                  />

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.2em] uppercase font-semibold text-[#5220C6] dark:text-[#A78BFA]">
                        DIRECT CHANNELS
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/45">
                        FAST-TRACK
                      </span>
                    </div>

                    {/* Email Copy Row */}
                    <div className="p-4 rounded-2xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-3 transition-colors hover:border-[#6324FC]/40">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#6324FC]/12 border border-[#6324FC]/25 flex items-center justify-center text-[#5220C6] dark:text-[#A78BFA] shrink-0">
                          <Mail aria-hidden="true" className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-white/45">
                            DIRECT EMAIL
                          </div>
                          <a
                            href="mailto:hello@injaazh.com"
                            className="normal-case font-heading text-base sm:text-lg font-semibold text-neutral-900 dark:text-white hover:text-[#6324FC] dark:hover:text-[#00E5FF] transition-colors truncate block"
                          >
                            hello@injaazh.com
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={
                          copiedEmail
                            ? "Email address copied to clipboard"
                            : "Copy email to clipboard"
                        }
                        title={copiedEmail ? "Copied!" : "Copy email"}
                        className="p-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] hover:border-[#6324FC] hover:text-[#6324FC] text-neutral-600 dark:text-white/70 transition-all cursor-pointer shrink-0"
                      >
                        {copiedEmail ? (
                          <Check
                            aria-hidden="true"
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                          />
                        ) : (
                          <Copy aria-hidden="true" className="w-4 h-4" />
                        )}
                        <span className="sr-only" aria-live="polite">
                          {copiedEmail ? "Email address copied to clipboard" : ""}
                        </span>
                      </button>
                    </div>

                    {/* Guided Wizard Modal Trigger */}
                    <button
                      type="button"
                      onClick={() => openModal()}
                      className="normal-case font-sans w-full p-4 rounded-2xl bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 border border-[#6324FC]/30 hover:border-[#6324FC] flex items-center justify-between gap-3 transition-all duration-300 group/wiz cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#6324FC] flex items-center justify-center shrink-0 shadow-[0_6px_18px_-4px_rgba(99,36,252,0.5)]">
                          <Calendar
                            aria-hidden="true"
                            className="w-5 h-5"
                            style={{ color: "#ffffff", stroke: "#ffffff" }}
                          />
                        </div>
                        <div className="text-left min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                            GUIDED SCOPE WIZARD
                          </div>
                          <div className="font-heading text-sm sm:text-base font-bold text-neutral-900 dark:text-white truncate">
                            Launch Quick Project Modal
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0 text-[#6324FC] dark:text-[#00E5FF] group-hover/wiz:translate-x-0.5 group-hover/wiz:-translate-y-0.5 transition-transform"
                      />
                    </button>
                  </div>
                </CardSpotlight>

                {/* 2. What Happens Next Card */}
                <CardSpotlight
                  color="#00E5FF"
                  elevation="subtle"
                  className="rounded-3xl bg-white dark:bg-[#0B0B10] border border-black/10 dark:border-white/10 p-6 sm:p-7 shadow-[0_18px_46px_-22px_rgba(15,23,42,0.14)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent"
                  />

                  <div className="relative z-10">
                    <div className="font-mono text-xs tracking-[0.2em] uppercase font-semibold text-[#087889] dark:text-[#00E5FF] mb-4">
                      WHAT HAPPENS NEXT
                    </div>
                    <div className="space-y-3">
                      {nextSteps.map((s) => (
                        <div
                          key={s.step}
                          className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.08] transition-all duration-300 hover:border-[#00E5FF]/40 hover:bg-white dark:hover:bg-white/[0.05]"
                        >
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-[#6324FC]/12 text-[#5220C6] dark:text-[#A78BFA] shrink-0 mt-0.5">
                            {s.step}
                          </span>
                          <div>
                            <div className="font-heading normal-case text-sm font-bold text-neutral-900 dark:text-white">
                              {s.title}
                            </div>
                            <p className="text-xs text-neutral-600 dark:text-white/65 font-light leading-relaxed mt-0.5">
                              {s.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardSpotlight>

                {/* 3. Global Command Centers (Live Clocks) */}
                <CardSpotlight
                  color="#00FFA3"
                  elevation="subtle"
                  className="rounded-3xl bg-white dark:bg-[#0B0B10] border border-black/10 dark:border-white/10 p-6 sm:p-7 shadow-[0_18px_46px_-22px_rgba(15,23,42,0.14)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-20 bg-gradient-to-r from-transparent via-[#00FFA3] to-transparent"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase font-semibold text-neutral-800 dark:text-white/85">
                        <Globe2
                          aria-hidden="true"
                          className="w-4 h-4 text-[#6324FC] dark:text-[#00FFA3]"
                        />
                        HQ &amp; CLIENT TIMEZONES
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                        LIVE SYNC
                      </span>
                    </div>

                    {/* Featured Principal Headquarters Card */}
                    {globalOffices
                      .filter((o) => o.isHq)
                      .map((hq) => {
                        const hqClock = timeState[hq.city] || {
                          time: "--:--:--",
                          isOpen: false,
                        };
                        return (
                          <div
                            key={hq.city}
                            className="mb-3.5 p-4 rounded-2xl bg-[#6324FC]/[0.06] dark:bg-[#6324FC]/10 border border-[#6324FC]/30 transition-all duration-300"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <div className="flex items-center gap-2">
                                <span className="font-heading normal-case text-base font-bold text-neutral-900 dark:text-white">
                                  Pabna, Bangladesh
                                </span>
                                <span className="font-mono text-[9px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full bg-[#6324FC]/15 text-[#5220C6] dark:text-[#A78BFA] font-bold">
                                  PRINCIPAL HQ
                                </span>
                              </div>
                              <span
                                className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full border font-semibold ${
                                  hqClock.isOpen
                                    ? "border-emerald-500/30 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10"
                                    : "border-black/10 dark:border-white/15 text-neutral-500 dark:text-white/50 bg-black/[0.03] dark:bg-white/[0.04]"
                                }`}
                              >
                                {hqClock.isOpen ? "Open" : "Async"}
                              </span>
                            </div>

                            <div className="font-mono text-xs text-[#5220C6] dark:text-[#00E5FF] font-semibold tracking-wide tabular-nums mb-1.5">
                              {hqClock.time} (BST · UTC+6)
                            </div>

                            <div className="text-xs text-neutral-700 dark:text-white/75 leading-relaxed">
                              {hq.address}
                            </div>
                          </div>
                        );
                      })}

                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-white/45 mb-2.5">
                      CLIENT TIMEZONE COVERAGE
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {globalOffices
                        .filter((o) => !o.isHq)
                        .map((office) => {
                          const clock = timeState[office.city] || {
                            time: "--:--:--",
                            isOpen: false,
                          };
                          return (
                            <div
                              key={office.city}
                              className="p-3.5 rounded-2xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.08] transition-all duration-300 hover:border-[#6324FC]/40 hover:bg-white dark:hover:bg-white/[0.06] motion-safe:hover:-translate-y-0.5"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span className="font-heading normal-case text-base font-bold text-neutral-900 dark:text-white">
                                  {office.city}
                                </span>
                                <span
                                  className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full border font-semibold ${
                                    clock.isOpen
                                      ? "border-emerald-500/30 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10"
                                      : "border-black/10 dark:border-white/15 text-neutral-500 dark:text-white/50 bg-black/[0.03] dark:bg-white/[0.04]"
                                  }`}
                                >
                                  {clock.isOpen ? "Open" : "Async"}
                                </span>
                              </div>

                              <div className="font-mono text-xs text-[#5220C6] dark:text-[#00E5FF] font-semibold tracking-wide tabular-nums mb-1.5">
                                {clock.time}
                              </div>

                              <div className="text-[11px] text-neutral-500 dark:text-white/55 font-light leading-snug">
                                {office.address}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </CardSpotlight>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. FULL-WIDTH CANDID CONTACT FAQS (UNIFIED ServiceFaq)
            ========================================================= */}
        <section className="relative w-full py-20 md:py-28 border-b border-black/10 dark:border-white/[0.08] bg-[#EEECEA]/70 dark:bg-[#050507]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <ServiceFaq
              idPrefix="contact"
              eyebrow="BEFORE YOU REACH OUT"
              title="Common Questions"
              accent="Answered."
              items={CONTACT_FAQS}
            />
          </div>
        </section>

        {/* =========================================================
            4. FULL-BLEED CINEMATIC EXPLORATION STRIP
            ========================================================= */}
        <section
          aria-labelledby="contact-explore-heading"
          className="relative w-full py-20 md:py-28 overflow-hidden bg-white dark:bg-[#07070B]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.14)_0%,transparent_65%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(99,36,252,0.22)_0%,transparent_65%)]"
          />
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6324FC]/10 border border-[#6324FC]/25 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5220C6] dark:text-[#A78BFA] font-semibold mb-6">
              EXPLORE INJAAZH {"//"} PROOF BEFORE CALLS
            </div>
            <h2
              id="contact-explore-heading"
              className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white mb-5"
            >
              WANT TO SEE OUR{" "}
              <span className="italic text-[#6324FC] dark:text-[#8B5CF6]">WORK FIRST?</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-white/75 font-light max-w-2xl mx-auto leading-relaxed mb-9">
              Browse 44 shipped case studies, inspect all six service pillars, or meet the senior principals behind every engagement.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/work"
                className="normal-case inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#6324FC] hover:bg-[#5218E0] text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                Explore 44 Case Studies
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="normal-case inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Browse All Services
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
              <Link
                href="/agency"
                className="normal-case inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:border-[#6324FC] hover:bg-[#6324FC] hover:!text-white text-neutral-900 dark:text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                About Our Studio
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
