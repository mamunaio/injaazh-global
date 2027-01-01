"use client";

import { useRef, useState } from "react";
import { containsWebsite } from "@/lib/websiteUrl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  MessageSquare,
  Building2,
  ChevronDown,
  Globe2,
  Calendar,
  MapPin,
  Phone,
} from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import { business, businessAddressLine } from "@/lib/business";

// Inquiry category definitions
const inquiryTypes = [
  { id: "project", label: "New Project", icon: Zap },
  { id: "audit", label: "Website Review", icon: Sparkles },
  { id: "partnership", label: "Partnership", icon: Building2 },
  { id: "general", label: "General Question", icon: MessageSquare },
] as const;

type Inquiry = (typeof inquiryTypes)[number]["id"];

const reviewFocus: Record<string, string> = {
  "moving-companies": "check your service area, call your team, and request a moving quote",
  healthcare: "find your services, contact your office, and request an appointment",
  "painting-contractors": "see your work, check your service area, and request an estimate",
  "real-estate": "find homes, contact an agent, and request a showing",
};

const copy = {
  project: {
    heading: "Let’s talk about", accent: "your project.",
    intro: "Tell us about your website, redesign, SEO, or marketing goals. We’ll email you with next steps.",
    field: "Project details", prompt: "What would you like to build or improve? Include your goals, timeline, and website if you have one.",
    action: "Get Quote", received: "Your project request", confirmation: "We’ll review your project and email you",
  },
  audit: {
    heading: "Get your free", accent: "website review.",
    intro: "Share your website for three practical recommendations on usability, search visibility, and customer inquiries. No purchase required.",
    field: "Your Website URL", prompt: "Paste your website link (example.com). You can also tell us what to check.",
    action: "Free Review", received: "Your review request", confirmation: "We’ll follow up on your review request by email",
  },
  partnership: {
    heading: "Let’s explore", accent: "a partnership.",
    intro: "Tell us about your team and how you’d like to work together. We’ll email you about the next steps.",
    field: "Partnership details", prompt: "What kind of collaboration do you have in mind?",
    action: "Partner Up", received: "Your partnership inquiry", confirmation: "We’ll review your proposal and reply by email",
  },
  general: {
    heading: "How can", accent: "we help?",
    intro: "Ask us about our services, process, or anything else you’d like to know before getting started.",
    field: "Your question", prompt: "What would you like to know?",
    action: "Ask Us", received: "Your question", confirmation: "We’ll reply by email",
  },
};

// Available specialized services
const serviceOptions = [
  "Web Development",
  "UI/UX Design",
  "SEO",
  "Marketing",
  "Content",
  "Strategy",
];

// Budget tiers
const budgetTiers = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
  "Not sure yet",
];

// Office location (shared with the site's structured data)
const office = {
  city: business.address.region,
  address: businessAddressLine,
  phone: business.phone,
  phoneDisplay: business.phoneDisplay,
};

// FAQ items
const faqItems = [
  {
    question: "Do you work with clients outside Bangladesh?",
    answer: "Yes. Almost all of our clients are abroad, in countries such as the United States, the United Kingdom, Canada and Saudi Arabia. We work by email, WhatsApp and video calls.",
  },
  {
    question: "How soon can you start?",
    answer: "We give you a start date in our proposal. It depends on the size of the project and our current schedule.",
  },
  {
    question: "How do you price a project?",
    answer: "Most projects have a fixed price for an agreed scope, paid in milestones. Ongoing SEO and marketing work is billed monthly.",
  },
  {
    question: "Who owns the finished work?",
    answer: "You do. Once the project is paid in full, the code, designs and content we made for you are yours.",
  },
  {
    question: "Will you sign an NDA?",
    answer: "Yes. If you need one, we are happy to sign your NDA before you share private details.",
  },
];

export default function ContactClient({ initialType, industry }: { industry?: string; initialType: "project" | "audit" }) {
  const { openModal } = useProjectModal();

  // Form State
  const [inquiryType, setInquiryType] = useState<Inquiry>(initialType);
  const reviewing = inquiryType === "audit";
  const sending = useRef(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState("Not sure yet");
  const [drafts, setDrafts] = useState<Partial<Record<Inquiry, string>>>({});
  const details = drafts[inquiryType] ?? "";
  const text = copy[inquiryType];
  const focus = reviewing && industry ? reviewFocus[industry] : undefined;
  const invalidEmail = !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email.trim());
  const tooShort = !reviewing && details.trim().length < 10;

  // UI State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Copy email utility
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@injaazh.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Toggle service selection
  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending.current) return;
    setErrorMessage(null);

    const flag = (field: string, message: string) => {
      setErrorMessage(message);
      const input = document.getElementById("contact-" + field) as HTMLInputElement | HTMLTextAreaElement;
      input.focus();
      input.setCustomValidity(message);
      input.reportValidity();
      input.setCustomValidity("");
    };
    if (!name.trim() || invalidEmail) {
      if (!name.trim()) flag("name", "Please enter your name.");
      else flag("email", "Enter a valid email address, such as you@example.com.");
      return;
    }

    if (reviewing && !containsWebsite(details)) {
      flag("details", "Please include your website link, such as example.com.");
      return;
    }

    if (tooShort) {
      flag("details", "Please enter at least 10 characters for " + text.field.toLowerCase() + ".");
      return;
    }

    sending.current = true;
    setIsSubmitting(true);

    try {
      const enrichedDetails = `[Inquiry Type: ${inquiryType.toUpperCase()}] ${company ? `[Company: ${company}] ` : ""}${phone ? `[Phone: ${phone}] ` : ""}${details}`;

      const res = await fetch("/api/pipeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          services: reviewing ? [] : selectedServices,
          budget: reviewing ? "" : budget,
          details: enrichedDetails,
          source: "contact",
          industry,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || data?.received !== true) {
        setErrorMessage(data?.error || "We couldn’t save your message. Please try again.");
        return;
      }

      setIsSuccess(true);
    } catch {
      setErrorMessage("We couldn’t confirm your message. Check your connection and try again.");
    } finally {
      sending.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <main className="w-full min-h-screen bg-background text-primary selection:bg-[#6324FC] selection:text-white pt-28 sm:pt-32 pb-24 font-sans relative overflow-x-hidden">

      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#6324FC]/10 dark:bg-[#6324FC]/15 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[800px] -left-40 w-[500px] h-[500px] bg-[#00E5FF]/5 dark:bg-[#00E5FF]/10 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* ========================================================
            HERO HEADER
            ======================================================== */}
        <section className="mb-16 lg:mb-24">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] backdrop-blur-md text-[12px] font-heading uppercase tracking-[0.25em] text-[#6324FC] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#6324FC] animate-pulse" />
              Contact
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 text-[12px] font-heading uppercase tracking-[0.2em] text-green-600 dark:text-green-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              We reply within one business day
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-heading text-5xl md:text-7xl  tracking-tighter leading-[0.9] capitalize">
                {text.heading} <br />
                <span className="text-[#6324FC] italic">{text.accent}</span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="font-sans font-light text-base sm:text-lg text-primary/70 leading-relaxed max-w-md">
                {focus ? `Get three free recommendations to help visitors ${focus}. No purchase required.` : text.intro}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================
            MAIN WORKSPACE GRID: FORM (LEFT) + COMMAND CENTER (RIGHT)
            ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ----------------------------------------------------
              LEFT COLUMN: INTERACTIVE FORM & PIPELINE
              ---------------------------------------------------- */}
          <div className="lg:col-span-7 bg-white dark:bg-[#08080A] border border-black/10 dark:border-white/10 rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.06)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative overflow-hidden">

            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#6324FC]" />

            <AnimatePresence mode="wait">
              {isSuccess ? (
                /* ---------------- SUCCESS VIEW ---------------- */
                <motion.div
                  key="success-view"
                  role="status"
                  tabIndex={-1}
                  ref={(node) => { node?.focus(); }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 sm:py-16 flex flex-col items-center text-center gap-6"
                >
                  <div className="w-20 h-20 rounded-3xl bg-[#6324FC] flex items-center justify-center text-white shadow-[0_0_40px_rgba(99,36,252,0.4)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-3 max-w-md">
                    <span className="font-heading text-[14px] tracking-[0.3em] uppercase text-[#6324FC] font-semibold">
                      Message received
                    </span>
                    <h2 className="font-heading text-4xl sm:text-5xl tracking-tight capitalize">
                      {text.received} <br />
                      <span className="text-[#6324FC] italic">is in.</span>
                    </h2>
                    <p className="font-sans font-light text-primary/70 text-sm sm:text-base leading-relaxed">
                      Thank you, <strong className="text-primary font-medium">{name}</strong>. {text.confirmation} at <strong className="text-primary font-medium">{email}</strong> within one business day.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 text-[14px] text-primary/60 max-w-sm flex items-center gap-3 text-left">
                    <ShieldCheck className="w-5 h-5 text-green-500 shrink-0" />
                    <span>We only use your details to reply to you.</span>
                  </div>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setDrafts({});
                      setName("");
                      setEmail("");
                      setCompany("");
                      setPhone("");
                      setSelectedServices([]);
                      setBudget("Not sure yet");
                      setInquiryType(initialType);
                      setErrorMessage(null);
                    }}
                    className="mt-4 px-8 py-3.5 rounded-full border border-black/15 dark:border-white/15 font-heading text-[14px] uppercase tracking-widest hover:border-[#6324FC] hover:text-[#6324FC] transition-all cursor-pointer font-medium"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                /* ---------------- FORM VIEW ---------------- */
                <motion.form
                  key="form-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  aria-busy={isSubmitting}
                  className="space-y-10"
                >
                  {/* Step 1: Select Inquiry Type */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="font-heading text-[14px] tracking-widest uppercase font-semibold text-primary/80 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                        01. What is this about?
                      </label>
                      <span className="text-xs text-primary/40">Select one</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {inquiryTypes.map((type) => {
                        const Icon = type.icon;
                        const isSelected = inquiryType === type.id;
                        return (
                          <button
                            type="button"
                            key={type.id}
                            disabled={isSubmitting}
                            aria-pressed={isSelected}
                    onClick={() => {
                      setInquiryType(type.id);
                      setErrorMessage(null);
                    }}
                            className={`flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-2xl border text-center transition-all duration-300 cursor-pointer ${isSelected
                              ? "bg-[#6324FC]/10 border-[#6324FC] text-[#6324FC] dark:text-white shadow-[0_0_20px_rgba(99,36,252,0.15)]"
                              : "bg-black/[0.02] dark:bg-white/[0.02] border-black/10 dark:border-white/10 text-primary/70 hover:border-[#6324FC]/40 hover:text-primary"
                              }`}
                          >
                            <Icon className="w-5 h-5 mb-2" />
                            <span className="font-heading text-[14px] capitalize tracking-tight font-medium">
                              {type.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Contact Details */}
                  <div className="space-y-4">
                    <label className="font-heading text-[14px] tracking-widest uppercase font-semibold text-primary/80 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                      02. Your details
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="contact-name" className="text-[11px] font-heading uppercase tracking-wider text-primary/60 cursor-pointer">
                          Full Name <span aria-hidden="true" className="text-[#6324FC]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="contact-name"
                            name="name"
                            autoComplete="name"
                            maxLength={120}
                            readOnly={isSubmitting}
                            type="text"
                            required
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errorMessage) setErrorMessage(null);
                            }}
                            placeholder="Your name"
                            aria-invalid={!!errorMessage && !name.trim()}
                            aria-describedby={errorMessage ? "contact-form-error" : undefined}
                            className="w-full bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-primary placeholder:text-primary/30 focus:outline-none focus:border-[#6324FC] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="contact-email" className="text-[11px] font-heading uppercase tracking-wider text-primary/60 cursor-pointer">
                          Email Address <span aria-hidden="true" className="text-[#6324FC]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="contact-email"
                            name="email"
                            autoComplete="email"
                            maxLength={254}
                            readOnly={isSubmitting}
                            type="email"
                            required
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errorMessage) setErrorMessage(null);
                            }}
                            placeholder="you@company.com"
                            aria-invalid={!!errorMessage && invalidEmail}
                            aria-describedby={errorMessage ? "contact-form-error" : undefined}
                            className="w-full bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-primary placeholder:text-primary/30 focus:outline-none focus:border-[#6324FC] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="contact-company" className="text-[11px] font-heading uppercase tracking-wider text-primary/60 cursor-pointer">
                          Company Name (optional)
                        </label>
                        <input
                          id="contact-company"
                        name="company"
                        autoComplete="organization"
                        maxLength={120}
                        readOnly={isSubmitting}
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company name"
                          className="w-full bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-primary placeholder:text-primary/30 focus:outline-none focus:border-[#6324FC] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="contact-phone" className="text-[11px] font-heading uppercase tracking-wider text-primary/60 cursor-pointer">
                          Phone Number (optional)
                        </label>
                        <input
                          id="contact-phone"
                        name="phone"
                        autoComplete="tel"
                        maxLength={40}
                        readOnly={isSubmitting}
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (202) 555-0147"
                          className="w-full bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 font-sans text-sm text-primary placeholder:text-primary/30 focus:outline-none focus:border-[#6324FC] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {!reviewing && (
                    <>
                      {/* Step 3: Required Engineering Services */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="font-heading text-[14px] tracking-widest uppercase font-semibold text-primary/80 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                            03. Services you need
                          </label>
                          <span className="text-xs text-primary/40">Select all that apply</span>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {serviceOptions.map((svc) => {
                            const isSelected = selectedServices.includes(svc);
                            return (
                              <button
                                type="button"
                                key={svc}
                                aria-pressed={isSelected}
                                disabled={isSubmitting}
                                onClick={() => toggleService(svc)}
                                className={`px-4 py-2.5 rounded-xl border font-heading text-[14px] tracking-tight transition-all duration-300 cursor-pointer ${isSelected
                                  ? "bg-[#6324FC] border-[#6324FC] text-white shadow-[0_0_15px_rgba(99,36,252,0.3)]"
                                  : "bg-black/[0.02] dark:bg-white/[0.02] border-black/10 dark:border-white/10 text-primary/70 hover:border-[#6324FC]/50 hover:text-primary"
                                  }`}
                              >
                                {svc}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Step 4: Strategic Investment Range */}
                      <div className="space-y-4">
                        <label className="font-heading text-[14px] tracking-widest uppercase font-semibold text-primary/80 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                          04. Estimated Budget (USD)
                        </label>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {budgetTiers.map((tier) => {
                            const isSelected = budget === tier;
                            return (
                              <button
                                type="button"
                                key={tier}
                                aria-pressed={isSelected}
                                disabled={isSubmitting}
                                onClick={() => setBudget(tier)}
                                className={`p-3 rounded-xl border text-center font-heading text-[14px] tracking-tight transition-all duration-300 cursor-pointer ${isSelected
                                  ? "bg-[#6324FC]/10 border-[#6324FC] text-[#6324FC] dark:text-white font-medium shadow-[0_0_15px_rgba(99,36,252,0.15)]"
                                  : "bg-black/[0.02] dark:bg-white/[0.02] border-black/10 dark:border-white/10 text-primary/70 hover:border-[#6324FC]/40 hover:text-primary"
                                  }`}
                              >
                                {tier}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Step 5: Vision & Scope Details */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="contact-details" className="font-heading text-[14px] tracking-widest uppercase font-semibold text-primary/80 flex items-center gap-2 cursor-pointer">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                        {reviewing ? "03" : "05"}. {text.field} *
                      </label>
                      <span className="text-xs text-primary/40 font-mono">
                        {details.length}/7500
                      </span>
                    </div>

                    <textarea
                      id="contact-details"
                      name="details"
                      maxLength={7500}
                      readOnly={isSubmitting}
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => {
                        setDrafts({ ...drafts, [inquiryType]: e.target.value });
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder={text.prompt}
                      aria-invalid={!!errorMessage && (reviewing ? !containsWebsite(details) : tooShort)}
                      aria-describedby={errorMessage ? "contact-form-error" : undefined}
                      className="w-full bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-2xl p-4 sm:p-5 font-sans text-sm text-primary placeholder:text-primary/30 focus:outline-none focus:border-[#6324FC] focus:ring-1 focus:ring-[#6324FC] transition-all resize-none leading-relaxed"
                    />
                  </div>

                  {/* Error Notification */}
                  {errorMessage && (
                    <motion.div
                      id="contact-form-error"
                      role="alert"
                      aria-live="assertive"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-[14px] font-heading tracking-wide text-center"
                    >
                      {errorMessage}
                    </motion.div>
                  )}

                  {/* Submission Controls */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-black/5 dark:border-white/5">
                    <div className="flex items-center gap-2 text-[14px] text-primary/50">
                      <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
                      <span>{reviewing ? "Free review. No obligation." : "Your details stay private."}</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,36,252,0.4)] disabled:opacity-50 disabled:cursor-not-allowed isolate w-full sm:w-auto"
                    >
                      {/* Spinning Border */}
                      <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                        <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                      </div>

                      {/* Offset the longer label inside the original button footprint. */}
                      <div className={`relative w-full h-full ${reviewing && !isSubmitting ? "px-[1.453125rem]" : "px-8"} py-4 rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                        <span className="relative z-10 flex items-center justify-center gap-3 font-heading text-sm tracking-[0.15em] text-primary uppercase text-center font-medium">
                          {isSubmitting ? "Sending..." : text.action}
                          {isSubmitting ? (
                            <div className="w-4 h-4 border-2 border-[#6324FC] border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4 text-[#6324FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          )}
                        </span>
                      </div>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* ----------------------------------------------------
              RIGHT COLUMN: COMMAND CENTERS & DIRECT CHANNELS
              ---------------------------------------------------- */}
          <div className="lg:col-span-5 space-y-8">

            {/* Direct VIP Contact Card */}
            <div className="bg-white dark:bg-[#08080A] border border-black/10 dark:border-white/10 rounded-[32px] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
              <div className="flex items-center justify-between mb-6">
                <span className="font-heading text-[14px] tracking-widest uppercase font-semibold text-[#6324FC]">
                  Reach us directly
                </span>
              </div>

              <div className="space-y-4">
                {/* Email Copy Card */}
                <div className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#6324FC]/10 flex items-center justify-center text-[#6324FC] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-heading uppercase tracking-wider text-primary/40">Email</div>
                      <a
                        href="mailto:hello@injaazh.com"
                        className="font-heading text-base sm:text-lg text-primary hover:text-[#6324FC] transition-colors truncate block normal-case"
                      >
                        hello@injaazh.com
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copiedEmail ? "Email address copied to clipboard" : "Copy email to clipboard"}
                    title={copiedEmail ? "Copied!" : "Copy email to clipboard"}
                    className="p-2.5 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-[#6324FC] text-primary/60 transition-all cursor-pointer shrink-0"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-green-500" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                    <span className="sr-only" aria-live="polite">
                      {copiedEmail ? "Email address copied to clipboard" : ""}
                    </span>
                  </button>
                </div>

                {/* Instant Modal Trigger Button */}
                <button
                  onClick={() => openModal()}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 border border-[#6324FC]/30 hover:border-[#6324FC] flex items-center justify-between transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6324FC] flex items-center justify-center text-white shrink-0 shadow-[0_0_15px_rgba(99,36,252,0.4)]">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] font-heading uppercase tracking-wider text-[#6324FC] font-semibold">Quick form</div>
                      <div className="font-heading text-sm text-primary font-medium">Start a project in 4 steps</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#6324FC] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Office */}
            <div className="bg-white dark:bg-[#08080A] border border-black/10 dark:border-white/10 rounded-[32px] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-2 mb-6 font-heading text-[14px] tracking-widest uppercase font-semibold text-primary/80">
                <Globe2 className="w-4 h-4 text-[#6324FC]" aria-hidden="true" />
                Our Office
              </div>

              <div className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5">
                <div className="font-heading text-base font-medium text-primary mb-2">{office.city}</div>

                <address className="not-italic text-xs text-primary/60 font-light leading-snug flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 mt-px shrink-0 text-[#6324FC]" aria-hidden="true" />
                  {office.address}
                </address>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                  <a
                    href={`tel:${office.phone}`}
                    className="inline-flex items-center gap-1.5 text-primary/70 hover:text-[#6324FC] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    {office.phoneDisplay}
                  </a>
                  <a
                    href={business.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary/70 hover:text-[#6324FC] transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    Get directions
                  </a>
                </div>
              </div>

              <p className="mt-4 text-[14px] text-primary/60 font-light leading-relaxed">
                We work with clients around the world by email, WhatsApp and video call.
              </p>
            </div>

            {/* Interactive FAQ Card */}
            <div className="bg-white dark:bg-[#08080A] border border-black/10 dark:border-white/10 rounded-[32px] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
              <h2 className="font-heading text-[14px] tracking-widest uppercase font-semibold text-primary/80 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                Common questions
              </h2>

              <div className="space-y-3">
                {faqItems.map((item, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-black/5 dark:border-white/5 rounded-2xl overflow-hidden transition-all bg-black/[0.01] dark:bg-white/[0.01]"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left gap-4 cursor-pointer hover:text-[#6324FC] transition-colors"
                      >
                        <span className="font-heading text-[14px] font-medium tracking-tight">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-primary/40 transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180 text-[#6324FC]" : ""
                            }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 pt-1 text-[14px] text-primary/60 font-light leading-relaxed border-t border-black/5 dark:border-white/5">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
