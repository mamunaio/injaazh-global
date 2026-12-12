"use client";

import { useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Globe,
  Link2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import {
  careerJobs,
  hiringStages,
  resolveCareerJob,
} from "@/lib/careersData";
import { teamMembers } from "@/lib/teamData";

const OPEN_APPLICATION_ROLE = "Open Application";
const LEGACY_SPECULATIVE_ALIASES = new Set([
  "open application",
  "speculative application",
  "general application",
  "open-application",
  "general",
]);
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".docx"];

const speculativeTracks = [
  { label: "Next.js & Edge Engineering", color: "#6324FC" },
  { label: "Technical SEO & AI GEO", color: "#00E5FF" },
  { label: "UI/UX & Design Systems", color: "#00FFA3" },
  { label: "Performance Marketing & CRO", color: "#F59E0B" },
] as const;

interface CareersApplyClientProps {
  initialRoleSlug?: string;
}

function normalizeInitialRole(
  initialRoleSlug?: string,
  queryRole?: string | null
): string {
  if (initialRoleSlug) {
    const bySlug = resolveCareerJob(initialRoleSlug);
    if (bySlug) return bySlug.title;
  }

  const trimmedQuery = queryRole?.trim();
  if (trimmedQuery) {
    const matched = resolveCareerJob(trimmedQuery);
    if (matched) return matched.title;
    if (LEGACY_SPECULATIVE_ALIASES.has(trimmedQuery.toLowerCase())) {
      return OPEN_APPLICATION_ROLE;
    }
    return trimmedQuery;
  }

  return OPEN_APPLICATION_ROLE;
}

export default function CareersApplyClient({
  initialRoleSlug,
}: CareersApplyClientProps) {
  const searchParams = useSearchParams();
  const initialRole = normalizeInitialRole(
    initialRoleSlug,
    initialRoleSlug ? null : searchParams.get("role")
  );

  const [prevInitialRole, setPrevInitialRole] = useState(initialRole);
  const [selectedRole, setSelectedRole] = useState(initialRole);
  if (prevInitialRole !== initialRole) {
    setPrevInitialRole(initialRole);
    setSelectedRole(initialRole);
  }
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Controlled form state so candidate inputs are preserved across errors
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    portfolio: "",
    pitch: "",
    website_shield: "", // Honeypot field
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Match selected role against known open jobs for contextual sidebar details
  const matchedJob = useMemo(
    () => resolveCareerJob(selectedRole) ?? null,
    [selectedRole]
  );

  // Build role selector options (all open jobs + Open Application + any custom URL role)
  const roleOptions = useMemo(() => {
    const standard = [
      ...careerJobs.map((job) => job.title),
      OPEN_APPLICATION_ROLE,
    ];
    if (
      initialRole &&
      !standard.some((r) => r.toLowerCase() === initialRole.toLowerCase())
    ) {
      return [initialRole, ...standard];
    }
    return standard;
  }, [initialRole]);

  const isSpeculative =
    LEGACY_SPECULATIVE_ALIASES.has(selectedRole.trim().toLowerCase());

  const handleRoleSelect = (option: string) => {
    setSelectedRole(option);
    if (errorMessage) setErrorMessage(null);

    // Keep browser URL cleanly synced to the dynamic route without losing form state
    if (typeof window !== "undefined") {
      const targetJob = resolveCareerJob(option);
      const nextPath = targetJob
        ? `/careers/apply/${targetJob.id}`
        : "/careers/apply";
      if (window.location.pathname !== nextPath || window.location.search !== "") {
        window.history.replaceState(null, "", nextPath);
      }
    }
  };

  const activeAccent = matchedJob?.accentColor ?? "#6324FC";
  const activeLightAccent = matchedJob?.lightAccentColor ?? "#5220C6";

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const validateAndSetFile = (file: File | undefined) => {
    setFileError(null);
    if (errorMessage) setErrorMessage(null);

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setFileError(
        "File size exceeds 5MB limit. Please upload a smaller document."
      );
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const dotIdx = file.name.lastIndexOf(".");
    const ext = dotIdx !== -1 ? file.name.substring(dotIdx).toLowerCase() : "";
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError("Only PDF and DOCX files are accepted.");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0]);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    validateAndSetFile(e.dataTransfer.files?.[0]);
  };

  const removeSelectedFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("careers@injaazh.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFileError(null);

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage("Please enter your full name (minimum 2 characters).");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.portfolio.trim()) {
      setErrorMessage("Please enter your LinkedIn, GitHub, or portfolio URL.");
      return;
    }
    if (formData.pitch.trim().length < 10) {
      setErrorMessage(
        "Please share a short pitch about your work and impact (minimum 10 characters)."
      );
      return;
    }
    if (formData.pitch.trim().length > 3000) {
      setErrorMessage("Please keep your pitch within 3,000 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("role", selectedRole.trim() || OPEN_APPLICATION_ROLE);
      data.append("portfolio", formData.portfolio.trim());
      data.append("pitch", formData.pitch.trim());
      data.append("website_shield", formData.website_shield);

      if (selectedFile) {
        data.append("resume", selectedFile);
      }

      const res = await fetch("/api/careers", {
        method: "POST",
        body: data,
      });

      const resData = await res.json().catch(() => ({}));

      if (!res.ok || resData.error) {
        throw new Error(
          resData.error || "Application dispatch failed. Please try again."
        );
      }

      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Connection failed. Please verify your internet and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single wrapper isolates light-mode globals.css homepage nth-child rules */}
      <div className="relative overflow-x-clip pt-28 sm:pt-32 md:pt-36 pb-20 md:pb-28">
        {/* Background Architectural Grid + Ambient Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_0%,#000_60%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.22)_0%,transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[520px] left-[-12%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.09)_0%,transparent_68%)]"
        />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          {/* ============================================================
              1. TOP NAVIGATION & HERO HEADER
              ============================================================ */}
          <section aria-labelledby="apply-hero-heading" className="mb-12 lg:mb-16">
            {/* Back Link + Status Pills */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <Link
                href="/careers"
                className="group inline-flex min-h-11 items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-xs sm:text-[13px] uppercase tracking-[0.18em] text-neutral-700 dark:text-white/75 hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
                />
                <span>Back to Careers</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5220C6] dark:text-[#A78BFA] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] motion-safe:animate-pulse" />
                  {isSpeculative ? "OPEN APPLICATION" : "ACTIVE ROLE APPLICATION"}
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Response Target: &lt; 72 Hours
                </span>
              </div>
            </div>

            {/* Dual-Column Signature Triad Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-black/10 dark:border-white/[0.08]">
              <div className="lg:col-span-8">
                <h1
                  id="apply-hero-heading"
                  className="font-heading normal-case text-4xl sm:text-6xl md:text-7xl leading-[0.9] tracking-tighter text-neutral-900 dark:text-white"
                >
                  {isSpeculative ? (
                    <>
                      <span className="uppercase">PITCH YOUR</span>
                      <br />
                      <span className="italic uppercase text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)] mr-4">
                        OPEN
                      </span>
                      <span className="stroke-text uppercase opacity-95">
                        MISSION.
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="uppercase block mb-1">APPLY FOR</span>
                      <span className="italic text-[#6324FC] drop-shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                        {selectedRole}
                      </span>
                    </>
                  )}
                </h1>
              </div>

              <div className="lg:col-span-4 lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-7 space-y-3">
                <p className="font-sans font-normal dark:font-light text-sm sm:text-base text-neutral-700 dark:text-white/75 leading-relaxed">
                  {matchedJob
                    ? matchedJob.summary
                    : "Don't see your exact title listed? Send us your strongest shipped work, GitHub, or case studies — our principals review every dossier directly."}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Globe aria-hidden="true" className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#00E5FF]" />
                    {matchedJob ? matchedJob.location : "100% Remote Worldwide"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]" />
                    100% Confidential
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              2. MAIN WORKSPACE: APPLICATION FORM (LEFT) + CONTEXT (RIGHT)
              ============================================================ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT COLUMN: INTERACTIVE APPLICATION CARD */}
            <div className="lg:col-span-7 bg-white dark:bg-[#08080B] border border-black/10 dark:border-white/10 rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.06)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.75)] relative overflow-hidden">
              {/* Top Gradient Accent Bar (Consistent with /contact) */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#6324FC]"
              />

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  /* ---------------- SUCCESS VIEW ---------------- */
                  <motion.div
                    key="apply-success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 sm:py-16 flex flex-col items-center text-center gap-6"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-[#6324FC] flex items-center justify-center text-white shadow-[0_0_40px_rgba(99,36,252,0.45)]">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div className="space-y-3 max-w-md">
                      <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#5220C6] dark:text-[#A78BFA] font-semibold block">
                        STATUS // APPLICATION RECEIVED
                      </span>
                      <h2 className="font-heading text-4xl sm:text-5xl tracking-tight uppercase text-neutral-900 dark:text-white leading-[0.95]">
                        Application{" "}
                        <span className="italic text-[#6324FC]">Confirmed.</span>
                      </h2>
                      <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/70 text-sm sm:text-base leading-relaxed">
                        Thank you,{" "}
                        <strong className="text-neutral-900 dark:text-white font-semibold">
                          {formData.name}
                        </strong>
                        . Your dossier for{" "}
                        <strong className="text-neutral-900 dark:text-white font-semibold">
                          {selectedRole}
                        </strong>{" "}
                        has been delivered to our hiring principals. Expect a direct
                        response at{" "}
                        <strong className="text-neutral-900 dark:text-white font-semibold">
                          {formData.email}
                        </strong>{" "}
                        within 72 business hours.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F5F5F0] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 text-xs sm:text-sm text-neutral-700 dark:text-white/65 max-w-md flex items-center gap-3 text-left">
                      <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>
                        Your portfolio and resume are reviewed confidentially by our
                        leadership team and never shared with third parties.
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <Link
                        href="/careers"
                        className="inline-flex min-h-11 items-center gap-2 px-6 py-3 rounded-full bg-[#6324FC] hover:bg-[#521bd6] text-white font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-wider transition-colors"
                      >
                        <span>Explore All Roles</span>
                        <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/team"
                        className="inline-flex min-h-11 items-center gap-2 px-6 py-3 rounded-full border border-black/15 dark:border-white/15 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-neutral-800 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] transition-colors"
                      >
                        <span>Meet The Squad</span>
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  /* ---------------- FORM VIEW ---------------- */
                  <motion.form
                    key="apply-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-9"
                    noValidate
                  >
                    {/* Honeypot Field (Spam Shield) */}
                    <div
                      className="hidden"
                      aria-hidden="true"
                      style={{ display: "none" }}
                    >
                      <label htmlFor="website_shield">Do not fill this field</label>
                      <input
                        type="text"
                        id="website_shield"
                        name="website_shield"
                        value={formData.website_shield}
                        onChange={handleInputChange}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {/* Step 01: Target Role Selection */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-heading text-sm tracking-[0.18em] uppercase font-semibold text-neutral-900 dark:text-white/90 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                          01. Target Role / Track
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-white/45">
                          Switch anytime
                        </span>
                      </div>

                      <div
                        role="group"
                        aria-label="Select target role"
                        className="flex flex-wrap gap-2"
                      >
                        {roleOptions.map((option) => {
                          const isActive =
                            selectedRole.toLowerCase() === option.toLowerCase();
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => handleRoleSelect(option)}
                              className={`normal-case min-h-11 px-4 py-2 rounded-xl border font-heading text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                                isActive
                                  ? "bg-[#6324FC] border-[#6324FC] text-white shadow-[0_0_20px_rgba(99,36,252,0.3)]"
                                  : "bg-[#F5F5F0] dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/75 hover:border-[#6324FC]/50 hover:text-neutral-900 dark:hover:text-white"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 02: Candidate Identity */}
                    <div className="space-y-4">
                      <span className="font-heading text-sm tracking-[0.18em] uppercase font-semibold text-neutral-900 dark:text-white/90 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                        02. Candidate Identity &amp; Links
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label
                            htmlFor="apply-name"
                            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/55 font-semibold cursor-pointer"
                          >
                            Full Name{" "}
                            <span aria-hidden="true" className="text-[#6324FC]">
                              *
                            </span>
                          </label>
                          <input
                            required
                            id="apply-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            aria-invalid={
                              !!errorMessage && formData.name.trim().length < 2
                            }
                            aria-describedby={
                              errorMessage ? "apply-form-error" : undefined
                            }
                            placeholder="e.g. Julian Vance"
                            className="w-full min-h-12 bg-[#F5F5F0]/80 dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-1 focus:ring-[#6324FC] transition-all"
                          />
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="apply-email"
                            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/55 font-semibold cursor-pointer"
                          >
                            Email Address{" "}
                            <span aria-hidden="true" className="text-[#6324FC]">
                              *
                            </span>
                          </label>
                          <input
                            required
                            id="apply-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            aria-invalid={
                              !!errorMessage &&
                              (!formData.email.trim() ||
                                !formData.email.includes("@"))
                            }
                            aria-describedby={
                              errorMessage ? "apply-form-error" : undefined
                            }
                            placeholder="you@domain.com"
                            className="w-full min-h-12 bg-[#F5F5F0]/80 dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-1 focus:ring-[#6324FC] transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="apply-portfolio"
                          className="block font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600 dark:text-white/55 font-semibold cursor-pointer"
                        >
                          LinkedIn / GitHub / Portfolio URL{" "}
                          <span aria-hidden="true" className="text-[#6324FC]">
                            *
                          </span>
                        </label>
                        <div className="relative">
                          <Link2
                            aria-hidden="true"
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/35"
                          />
                          <input
                            required
                            id="apply-portfolio"
                            name="portfolio"
                            type="url"
                            value={formData.portfolio}
                            onChange={handleInputChange}
                            aria-invalid={
                              !!errorMessage && !formData.portfolio.trim()
                            }
                            aria-describedby={
                              errorMessage ? "apply-form-error" : undefined
                            }
                            placeholder="https://github.com/username or https://linkedin.com/in/username"
                            className="w-full min-h-12 bg-[#F5F5F0]/80 dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-xl pl-11 pr-4 py-3.5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-1 focus:ring-[#6324FC] transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Step 03: Resume / CV Upload */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="apply-resume"
                          className="font-heading text-sm tracking-[0.18em] uppercase font-semibold text-neutral-900 dark:text-white/90 flex items-center gap-2 cursor-pointer"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                          03. Resume / CV Dossier
                        </label>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-white/45">
                          Optional · PDF / DOCX · Max 5MB
                        </span>
                      </div>

                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDraggingFile(true);
                        }}
                        onDragLeave={() => setIsDraggingFile(false)}
                        onDrop={handleDrop}
                        className="relative group"
                      >
                        <input
                          id="apply-resume"
                          name="resume"
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <div
                          className={`w-full rounded-2xl border border-dashed p-6 transition-all duration-300 flex flex-col items-center justify-center gap-2.5 text-center ${
                            isDraggingFile
                              ? "border-[#6324FC] bg-[#6324FC]/10"
                              : selectedFile
                              ? "border-[#6324FC]/45 bg-[#6324FC]/[0.04] dark:bg-[#6324FC]/[0.08]"
                              : "border-black/20 dark:border-white/15 bg-[#F5F5F0]/60 dark:bg-white/[0.02] group-hover:border-[#6324FC]/60"
                          }`}
                        >
                          {selectedFile ? (
                            <div className="flex items-center justify-between w-full px-3.5 py-2.5 bg-white dark:bg-[#0D0D14] border border-[#6324FC]/30 rounded-xl shadow-xs">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-lg bg-[#6324FC]/10 border border-[#6324FC]/25 flex items-center justify-center shrink-0">
                                  <FileText className="w-4 h-4 text-[#6324FC] dark:text-[#A78BFA]" />
                                </div>
                                <div className="min-w-0 text-left">
                                  <div className="font-sans text-sm font-medium text-neutral-900 dark:text-white truncate">
                                    {selectedFile.name}
                                  </div>
                                  <div className="font-mono text-[11px] text-neutral-500 dark:text-white/50">
                                    {(selectedFile.size / (1024 * 1024)).toFixed(2)}{" "}
                                    MB · Ready to attach
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={removeSelectedFile}
                                aria-label="Remove uploaded resume"
                                className="relative z-20 ml-2 w-9 h-9 rounded-full flex items-center justify-center text-neutral-500 dark:text-white/55 hover:bg-red-500/10 hover:text-red-500 transition-colors cursor-pointer shrink-0"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <>
                              <div className="w-11 h-11 rounded-2xl bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10 flex items-center justify-center text-neutral-500 dark:text-white/45 group-hover:text-[#6324FC] group-hover:border-[#6324FC]/40 transition-colors">
                                <Upload className="w-5 h-5" />
                              </div>
                              <div className="font-sans text-sm text-neutral-700 dark:text-white/75 font-medium">
                                Drop your resume here, or{" "}
                                <span className="text-[#6324FC] dark:text-[#A78BFA] underline underline-offset-4">
                                  browse files
                                </span>
                              </div>
                              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-white/40">
                                PDF or DOCX only · Up to 5MB
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {fileError && (
                        <p
                          role="alert"
                          className="text-red-600 dark:text-red-400 text-xs font-sans flex items-center gap-1.5 mt-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fileError}</span>
                        </p>
                      )}
                    </div>

                    {/* Step 04: Cover Pitch */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="apply-pitch"
                          className="font-heading text-sm tracking-[0.18em] uppercase font-semibold text-neutral-900 dark:text-white/90 flex items-center gap-2 cursor-pointer"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                          04. Your Pitch &amp; Shipped Impact{" "}
                          <span aria-hidden="true" className="text-[#6324FC]">
                            *
                          </span>
                        </label>
                        <span className="font-mono text-xs text-neutral-500 dark:text-white/45 tabular-nums">
                          {formData.pitch.length} / 3,000
                        </span>
                      </div>

                      <textarea
                        required
                        id="apply-pitch"
                        name="pitch"
                        rows={5}
                        maxLength={3000}
                        value={formData.pitch}
                        onChange={handleInputChange}
                        aria-invalid={
                          !!errorMessage && formData.pitch.trim().length < 10
                        }
                        aria-describedby={
                          errorMessage ? "apply-form-error" : undefined
                        }
                        placeholder={
                          isSpeculative
                            ? "Tell us your core discipline, share 1–2 links to your proudest shipped projects or results, and describe the role you'd love to own at Injaazh..."
                            : `Tell us why you're a strong match for ${selectedRole} — highlight relevant shipped architectures, metrics, or live URLs...`
                        }
                        className="w-full bg-[#F5F5F0]/80 dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-2xl p-4 sm:p-5 font-sans text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] focus:ring-1 focus:ring-[#6324FC] transition-all min-h-[150px] resize-y leading-relaxed"
                      />
                    </div>

                    {/* Accessible Error Alert */}
                    {errorMessage && (
                      <motion.div
                        id="apply-form-error"
                        role="alert"
                        aria-live="assertive"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 flex items-start gap-3 text-sm font-sans"
                      >
                        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{errorMessage}</span>
                      </motion.div>
                    )}

                    {/* Submit Footer (Matches /contact conic-gradient CTA) */}
                    <div className="pt-6 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-5">
                      <div className="flex items-center gap-2 text-xs sm:text-[13px] text-neutral-600 dark:text-white/55">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>Direct principal review · Strict confidentiality</span>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,36,252,0.4)] disabled:opacity-50 disabled:cursor-not-allowed isolate w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full"
                        >
                          <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] motion-safe:animate-[spin_6s_linear_infinite] rounded-full" />
                        </div>

                        <div className="relative w-full h-full px-8 py-4 rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10">
                          <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                          <span className="relative z-10 flex items-center justify-center gap-3 font-heading text-sm tracking-[0.15em] text-neutral-900 dark:text-white uppercase font-semibold">
                            {isSubmitting
                              ? "Submitting Application..."
                              : "Submit Application"}
                            {isSubmitting ? (
                              <span className="w-4 h-4 border-2 border-[#6324FC] border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <Send
                                aria-hidden="true"
                                className="w-4 h-4 text-[#6324FC] dark:text-[#00E5FF] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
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

            {/* RIGHT COLUMN: ROLE CONTEXT & HIRING COMMAND SIDEBAR */}
            <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              {/* Card 1: Dynamic Role Brief or Speculative Guide */}
              <CardSpotlight
                color={activeAccent}
                elevation="subtle"
                className="rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/10 p-6 sm:p-8 shadow-md dark:shadow-2xl"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-black/10 dark:border-white/[0.08]">
                    <span
                      className="font-mono text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-2 text-[color:var(--brief-light)] dark:text-[color:var(--brief-dark)]"
                      style={
                        {
                          "--brief-light": activeLightAccent,
                          "--brief-dark": activeAccent,
                        } as CSSProperties
                      }
                    >
                      {matchedJob ? (
                        <Briefcase aria-hidden="true" className="w-4 h-4" />
                      ) : (
                        <Sparkles aria-hidden="true" className="w-4 h-4" />
                      )}
                      {matchedJob ? "Role Snapshot" : "Speculative Briefing"}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55">
                      {matchedJob ? `// ${matchedJob.number}` : "OPEN TRACK"}
                    </span>
                  </div>

                  {matchedJob ? (
                    <div className="space-y-5">
                      <div>
                        <h2 className="font-heading normal-case text-2xl text-neutral-900 dark:text-white mb-2">
                          {matchedJob.title}
                        </h2>
                        <div className="flex flex-wrap gap-2 text-xs font-mono text-neutral-600 dark:text-white/60">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.08]">
                            {matchedJob.type}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.08]">
                            <MapPin aria-hidden="true" className="w-3 h-3 text-[#6324FC] dark:text-[#A78BFA]" />
                            {matchedJob.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.08]">
                            <Clock aria-hidden="true" className="w-3 h-3 text-[#6324FC] dark:text-[#A78BFA]" />
                            {matchedJob.timezone}
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-white/45 mb-2">
                          Core Stack &amp; Focus
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {matchedJob.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-[11px] text-neutral-700 dark:text-white/75"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-black/5 dark:border-white/[0.06] space-y-2">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-white/45">
                          Key Requirements
                        </div>
                        {matchedJob.requirements.map((req) => (
                          <div
                            key={req}
                            className="flex items-start gap-2 font-sans text-xs sm:text-[13px] text-neutral-700 dark:text-white/75 leading-snug"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[color:var(--req-light)] dark:text-[color:var(--req-dark)]"
                              style={
                                {
                                  "--req-light": matchedJob.lightAccentColor,
                                  "--req-dark": matchedJob.accentColor,
                                } as CSSProperties
                              }
                            />
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <p className="font-sans text-sm text-neutral-600 dark:text-white/70 leading-relaxed">
                        We continuously build missions around rare builders across
                        our core disciplines. Strong speculative applications link
                        directly to live production work, repositories, or case
                        metrics.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {speculativeTracks.map((track) => (
                          <div
                            key={track.label}
                            className="flex items-center gap-2 p-3 rounded-xl bg-[#F5F5F0] dark:bg-white/[0.03] border border-black/5 dark:border-white/[0.07] font-mono text-[11px] text-neutral-800 dark:text-white/80"
                          >
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: track.color }}
                            />
                            <span className="leading-tight">{track.label}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-black/5 dark:border-white/[0.06] space-y-2">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-white/45">
                          What Stands Out
                        </div>
                        {[
                          "Live shipped URLs, GitHub repos, or measurable growth case studies",
                          "Clear explanation of your technical edge and preferred work rhythm",
                          "No formal cover letter fluff — concise proof of craft wins",
                        ].map((tip) => (
                          <div
                            key={tip}
                            className="flex items-start gap-2 font-sans text-xs sm:text-[13px] text-neutral-700 dark:text-white/75 leading-snug"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#5220C6] dark:text-[#A78BFA]"
                            />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardSpotlight>

              {/* Card 2: What Happens Next (4-Stage Timeline synced with /careers) */}
              <CardSpotlight
                color="#00E5FF"
                elevation="subtle"
                className="rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/10 p-6 sm:p-8 shadow-md dark:shadow-2xl"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <h2 className="font-heading text-sm uppercase tracking-[0.18em] font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
                      What Happens Next
                    </h2>
                    <span className="font-mono text-[11px] text-neutral-500 dark:text-white/45 uppercase">
                      4 Stages
                    </span>
                  </div>

                  <ol className="space-y-4">
                    {hiringStages.map((stage) => (
                      <li
                        key={stage.phase}
                        className="flex items-start gap-3.5 pb-4 last:pb-0 border-b last:border-b-0 border-black/5 dark:border-white/[0.06]"
                      >
                        <span
                          className="font-mono text-[11px] font-bold px-2 py-1 rounded-lg shrink-0 mt-0.5 text-[color:var(--step-light)] dark:text-[color:var(--step-dark)]"
                          style={
                            {
                              backgroundColor: `${stage.accentColor}15`,
                              border: `1px solid ${stage.accentColor}30`,
                              "--step-light": stage.lightAccentColor,
                              "--step-dark": stage.accentColor,
                            } as CSSProperties
                          }
                        >
                          {stage.phase.replace("STEP ", "")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                            <span className="font-heading normal-case text-sm font-semibold text-neutral-900 dark:text-white">
                              {stage.title}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-white/45">
                              {stage.duration}
                            </span>
                          </div>
                          <p className="font-sans text-xs text-neutral-600 dark:text-white/60 leading-relaxed">
                            {stage.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </CardSpotlight>

              {/* Card 3: Direct Talent Desk & Leadership Avatars */}
              <CardSpotlight
                color="#00FFA3"
                elevation="subtle"
                className="rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/10 p-6 sm:p-8 shadow-md dark:shadow-2xl"
              >
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm uppercase tracking-[0.18em] font-semibold text-[#087C59] dark:text-[#00FFA3]">
                      Direct Talent Desk
                    </span>
                    <span className="font-mono text-[11px] text-neutral-500 dark:text-white/45">
                      Principal Reviewed
                    </span>
                  </div>

                  {/* Copyable Email Card (Matches /contact) */}
                  <div className="p-3.5 rounded-2xl bg-[#F5F5F0] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#6324FC]/10 border border-[#6324FC]/25 flex items-center justify-center text-[#6324FC] dark:text-[#A78BFA] shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-white/45">
                          Hiring Inquiries
                        </div>
                        <a
                          href="mailto:careers@injaazh.com"
                          className="normal-case font-heading text-sm sm:text-base font-medium text-neutral-900 dark:text-white hover:text-[#6324FC] dark:hover:text-[#A78BFA] transition-colors truncate block"
                        >
                          careers@injaazh.com
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        copiedEmail
                          ? "Hiring email copied to clipboard"
                          : "Copy hiring email to clipboard"
                      }
                      title={copiedEmail ? "Copied!" : "Copy email"}
                      className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D14] flex items-center justify-center text-neutral-600 dark:text-white/65 hover:border-[#6324FC] hover:text-[#6324FC] transition-colors cursor-pointer shrink-0"
                    >
                      {copiedEmail ? (
                        <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span className="sr-only" aria-live="polite">
                        {copiedEmail ? "Hiring email copied to clipboard" : ""}
                      </span>
                    </button>
                  </div>

                  {/* Meet the Reviewers / Squad Strip */}
                  <div className="pt-4 border-t border-black/5 dark:border-white/[0.06] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex -space-x-2.5 shrink-0">
                        {teamMembers.slice(0, 4).map((member) => {
                          const src =
                            member.slug === "md-mamun-hossain"
                              ? "/assets/mamun-hossain-agency-headshot.webp"
                              : member.image;
                          return (
                            <div
                              key={member.id}
                              className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-white dark:ring-[#0A0A0F] bg-neutral-200 dark:bg-[#151520]"
                            >
                              <Image
                                src={src}
                                alt={member.name}
                                fill
                                sizes="36px"
                                className="object-cover object-top"
                              />
                            </div>
                          );
                        })}
                      </div>
                      <span className="font-sans text-xs text-neutral-600 dark:text-white/60 leading-snug">
                        Reviewed directly by our founders &amp; tech leads
                      </span>
                    </div>

                    <Link
                      href="/team"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider font-semibold text-[#5220C6] dark:text-[#A78BFA] hover:underline shrink-0"
                    >
                      <span>Squad</span>
                      <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </CardSpotlight>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
