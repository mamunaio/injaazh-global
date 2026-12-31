"use client";

import React, { useState, useEffect, useRef } from "react";
import { useDialogFocus } from "./useDialogFocus";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Code, Paintbrush, Search, TrendingUp, PenTool, LayoutDashboard, CheckCircle2 } from "lucide-react";

import { seoAuditServices } from "@/lib/seoAuditServices";

const servicesList = [
  { id: "Web Dev", icon: Code },
  { id: "UI/UX Design", icon: Paintbrush },
  { id: "SEO", icon: Search },
  { id: "Marketing", icon: TrendingUp },
  { id: "Content", icon: PenTool },
  { id: "Strategy", icon: LayoutDashboard },
];

const budgetsList = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
  "Not sure yet"
];

export default function ProjectModal({ isOpen, onClose, defaultService }: { isOpen: boolean, onClose: () => void, defaultService: string }) {
  const onHomepage = usePathname() === "/";
  const [step, setStep] = useState(1);
  const auditService = seoAuditServices.find((service) => service === defaultService);
  const availableServices = auditService ? [{ id: auditService, icon: Search }, ...servicesList] : servicesList;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form Data
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [contact, setContact] = useState({ name: "", email: "" });

  const [previousRequest, setPreviousRequest] = useState({ isOpen: false, defaultService });

  // Keep the draft and update the service selection when its entry point changes.
  if (previousRequest.isOpen !== isOpen || previousRequest.defaultService !== defaultService) {
    setPreviousRequest({ isOpen, defaultService });
    if (isOpen) {
      if (!previousRequest.isOpen) {
        setStep(1);
        setError(null);
        setIsSubmitting(false);
      }
      const retained = selectedServices.filter((service) =>
        !seoAuditServices.some((audit) => audit === service && audit !== defaultService)
      );
      // A second homepage quote button should add to the visitor's draft.
      const initial = onHomepage ? retained : [];
      setSelectedServices(defaultService && !retained.includes(defaultService) ? [...initial, defaultService] : retained);
    }
  }

  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => {
    pending.current?.abort();
    pending.current = null;
  }, [isOpen]);

  const handleSubmit = async () => {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/pipeline", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          services: selectedServices,
          budget,
          details,
          source: "project"
        })
      });

      const data = await response.json();
      if (controller.signal.aborted) return;

      if (response.ok && data.received === true) {
        setStep(5);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      if (controller.signal.aborted) return;
      setError("We could not send your request. Check your connection and try again, or email hello@injaazh.com.");
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setIsSubmitting(false);
      }
    }
  };

  // Keep automatic advance and a rapid manual Next on the same destination.
  const budgetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(budgetTimer.current), [isOpen, step]);

  const selectBudget = (choice: string) => {
    setBudget(choice);
    clearTimeout(budgetTimer.current);
    budgetTimer.current = setTimeout(() => {
      setStep(current => current === 2 ? 3 : current);
    }, 400);
  };

  const handleNext = () => {
    if (step === 4) {
      handleSubmit();
    } else {
      setStep(step + 1);
    }
  };

  const handlePrev = () => setStep(Math.max(step - 1, 1));

  const toggleService = (service: string) => {
    setSelectedServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const { dialogRef, closeButtonRef } = useDialogFocus(isOpen);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 overflow-hidden overscroll-contain"
      >
        {/* Cinematic Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-[12px] overscroll-contain"
          onClick={onClose}
          aria-hidden="true"
          tabIndex={-1}
        />

        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Start a project"
          initial={{ scale: 0.98, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.98, opacity: 0, y: 10 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-white dark:bg-[#08080A] border border-black/10 dark:border-white/10 rounded-[32px] overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.2)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex flex-col h-auto max-h-[90vh] overscroll-contain my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-5 sm:py-6 border-b border-black/5 dark:border-white/[0.05]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-[#6324FC]" />
              <div className="font-heading text-[12px] tracking-[0.25em] uppercase font-semibold text-neutral-500 dark:text-white/40">
                {step < 5 ? `Step ${step} of 4` : "Request received"}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              ref={closeButtonRef}
              aria-label="Close project brief modal"
              className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-neutral-500 hover:text-black dark:text-white/40 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="w-full h-[2px] bg-neutral-200 dark:bg-white/[0.05]">
            <motion.div
              className="h-full bg-[#6324FC]"
              animate={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* Content Area */}
          <div className="flex-1 px-6 sm:px-10 lg:px-16 py-6 sm:py-8 overflow-y-auto overscroll-contain custom-scrollbar">
            <AnimatePresence mode="wait">

              {/* STEP 1: SERVICES */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-8"
                >
                  <div className="space-y-4">
                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl capitalize tracking-tight text-neutral-900 dark:text-white leading-tight">
                      What do you <span className="text-[#6324FC] italic">need</span> help with?
                    </h2>
                    <p className="font-sans text-neutral-600 dark:text-white/50 text-sm sm:text-base">
                      Pick one or more. You can change this later.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {availableServices.map((svc) => {
                      const isSelected = selectedServices.includes(svc.id);
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleService(svc.id)}
                          className={`group relative flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-300 text-left cursor-pointer ${isSelected
                            ? 'bg-[#6324FC]/10 border-[#6324FC] text-[#6324FC] dark:text-white shadow-[0_0_20px_rgba(99,36,252,0.15)]'
                            : 'bg-black/[0.02] dark:bg-white/[0.02] border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/50 hover:border-[#6324FC]/40 hover:text-neutral-900 dark:hover:text-white'
                            }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${isSelected
                            ? 'bg-[#6324FC] text-white'
                            : 'bg-black/5 dark:bg-white/5 text-neutral-600 dark:text-white/40 group-hover:bg-[#6324FC]/10 group-hover:text-[#6324FC]'
                            }`}>
                            <svc.icon className="w-5 h-5" />
                          </div>
                          <span className="font-heading text-sm sm:text-base capitalize tracking-tight font-medium">{svc.id}</span>

                          {isSelected && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 w-5 h-5 bg-[#6324FC] rounded-full flex items-center justify-center shadow-sm">
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                            </motion.div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: BUDGET */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-8"
                >
                  <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl capitalize tracking-tight text-neutral-900 dark:text-white leading-tight">
                    What is your <span className="text-[#6324FC] italic">budget</span>?
                  </h2>
                  <p className="-mt-4 font-sans text-neutral-600 dark:text-white/50 text-sm sm:text-base">
                    A rough range is fine. It helps us suggest the right scope.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {budgetsList.map((b) => (
                      <button
                        key={b}
                        onClick={() => selectBudget(b)}
                        className={`group flex items-center justify-between p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${budget === b
                          ? 'bg-[#6324FC]/10 border-[#6324FC] text-[#6324FC] dark:text-white shadow-[0_0_20px_rgba(99,36,252,0.15)]'
                          : 'bg-black/[0.02] dark:bg-white/[0.02] border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/50 hover:border-[#6324FC]/40 hover:text-neutral-900 dark:hover:text-white'
                          }`}
                      >
                        <span className="font-heading text-lg sm:text-xl capitalize tracking-tight font-medium">{b}</span>
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${budget === b
                          ? 'bg-[#6324FC] border-[#6324FC] text-white'
                          : 'border-black/15 dark:border-white/10 text-neutral-400 dark:text-white/30 group-hover:border-[#6324FC] group-hover:text-[#6324FC]'
                          }`}>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: DETAILS */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-6 sm:gap-8 h-full"
                >
                  <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl capitalize tracking-tight text-neutral-900 dark:text-white leading-tight">
                    Tell us about your <span className="text-[#6324FC] italic">project</span>.
                  </h2>
                  <div className="space-y-2">
                    <label htmlFor="project-vision-details" className="sr-only">
                      Project details
                    </label>
                    <textarea
                      id="project-vision-details"
                      autoFocus
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="What do you want to build or improve? Include your website (if you have one), goals and timeline."
                      className="w-full min-h-[180px] sm:min-h-[220px] bg-black/[0.02] dark:bg-white/[0.02] border border-black/15 dark:border-white/10 rounded-2xl p-6 sm:p-8 font-sans text-neutral-900 dark:text-white focus:outline-none focus:border-[#6324FC] focus:ring-1 focus:ring-[#6324FC] transition-all resize-none placeholder:text-neutral-400 dark:placeholder:text-white/25 text-base leading-relaxed"
                    />
                    <div className="flex justify-between items-center px-1 text-[14px] text-neutral-400 dark:text-white/30">
                      <span>{details.trim().length < 10 ? "At least 10 characters" : "Looks good"}</span>
                      <span>{details.length} characters</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: CONTACT */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-8"
                >
                  <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl capitalize tracking-tight text-neutral-900 dark:text-white leading-tight">
                    How can we <span className="text-[#6324FC] italic">reach</span> you?
                  </h2>

                  {error && (
                    <motion.div
                      role="alert"
                      aria-live="assertive"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-500/10 border border-red-500/20 text-red-500 font-heading text-[14px] py-3 px-6 rounded-xl text-center"
                    >
                      {error}
                    </motion.div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    <div className="space-y-2 sm:space-y-3">
                      <label htmlFor="project-contact-name" className="font-heading text-[12px] tracking-widest uppercase font-semibold text-neutral-500 dark:text-white/40 cursor-pointer">Full Name</label>
                      <input
                        id="project-contact-name"
                        type="text"
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        className="w-full bg-transparent border-b border-black/15 dark:border-white/15 py-3 sm:py-4 font-heading text-xl sm:text-2xl text-neutral-900 dark:text-white focus:outline-none focus:border-[#6324FC] transition-colors placeholder:text-neutral-400 dark:placeholder:text-white/25"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2 sm:space-y-3">
                      <label htmlFor="project-contact-email" className="font-heading text-[12px] tracking-widest uppercase font-semibold text-neutral-500 dark:text-white/40 cursor-pointer">Email Address</label>
                      <input
                        id="project-contact-email"
                        type="email"
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        className="w-full bg-transparent border-b border-black/15 dark:border-white/15 py-3 sm:py-4 font-heading text-xl sm:text-2xl text-neutral-900 dark:text-white focus:outline-none focus:border-[#6324FC] transition-colors placeholder:text-neutral-400 dark:placeholder:text-white/25"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 5: SUCCESS */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center gap-6 sm:gap-8 py-6"
                >
                  <div className="w-20 h-20 bg-[#6324FC] rounded-2xl flex items-center justify-center text-white shadow-[0_0_30px_rgba(99,36,252,0.3)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="font-heading text-4xl sm:text-5xl capitalize tracking-tight text-neutral-900 dark:text-white">
                      Thanks, we got <br /><span className="text-[#6324FC] italic">your request.</span>
                    </h2>
                    <p className="font-sans font-light text-neutral-600 dark:text-white/40 max-w-sm mx-auto text-sm sm:text-base">
                      We will read your brief and reply by email within one business day.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,36,252,0.3)] isolate w-full md:w-auto"
                  >
                    <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                      <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                    </div>

                    <div className="relative w-full h-full px-8 py-3.5 rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                      <span className="relative z-10 flex items-center justify-center gap-4 font-heading text-base sm:text-lg tracking-tight text-neutral-900 dark:text-white capitalize text-center font-medium">
                        Close
                      </span>
                    </div>
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          {step < 5 && (
            <div className="px-6 sm:px-8 py-5 sm:py-6 border-t border-black/5 dark:border-white/[0.05] flex items-center justify-between bg-neutral-50/80 dark:bg-black/20">
              {step > 1 ? (
                <button
                  onClick={handlePrev}
                  disabled={isSubmitting}
                  className="font-heading text-[14px] tracking-wider capitalize text-neutral-500 hover:text-neutral-900 dark:text-white/40 dark:hover:text-white transition-colors cursor-pointer"
                >
                  ← Back
                </button>
              ) : <div />}

              <button
                onClick={handleNext}
                disabled={
                  isSubmitting ||
                  (step === 1 && selectedServices.length === 0) ||
                  (step === 2 && !budget) ||
                  (step === 3 && details.trim().length < 10) ||
                  (step === 4 && (!contact.name.trim() || !contact.email.includes('@') || contact.email.length < 5))
                }
                className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,36,252,0.3)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none isolate"
              >
                <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                  <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                </div>

                <div className="relative w-full h-full px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-white dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                  <span className="relative z-10 flex items-center justify-center gap-3 font-heading text-base sm:text-lg tracking-tight text-neutral-900 dark:text-white capitalize text-center font-medium">
                    {isSubmitting ? "Sending..." : step === 4 ? "Send request" : "Next"}
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-[#6324FC] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#6324FC] group-hover:translate-x-1 transition-transform" />
                    )}
                  </span>
                </div>
              </button>
            </div>
          )}

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}


