"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle2, Upload, Send, ShieldCheck, Cpu, AlertCircle, FileText, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, Suspense, useRef } from "react";

function ApplyFormContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "Digital Architect";
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  // Controlled form state to preserve input on failure
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    portfolio: "",
    pitch: "",
    website_shield: "", // Honeypot field
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    if (errorMessage) setErrorMessage(null);
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      return;
    }

    // 5MB client check
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setFileError("File size exceeds 5MB limit. Please upload a smaller document.");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    // Allowed extensions check (Strictly PDF and DOCX)
    const allowed = [".pdf", ".docx"];
    const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
    if (!allowed.includes(ext)) {
      setFileError("Only PDF and DOCX files are accepted.");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const removeSelectedFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFileError(null);

    // Client-side validation
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage("Please enter your full name (minimum 2 characters).");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.portfolio.trim()) {
      setErrorMessage("Please enter your LinkedIn or portfolio URL.");
      return;
    }
    if (formData.pitch.trim().length < 10) {
      setErrorMessage("Please describe why you are the asset we need (minimum 10 characters).");
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("role", role);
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
        throw new Error(resData.error || "Application dispatch failed. Please try again.");
      }

      setIsSubmitted(true);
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
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white selection:bg-[#6324FC] selection:text-white">
      {/* Left Side: Brand/Context */}
      <div className="lg:w-1/2 relative overflow-hidden flex flex-col justify-between p-12 lg:p-20 bg-white dark:bg-[#0A0A0C] border-r border-black/10 dark:border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#6324FC]/10 to-transparent blur-[120px] pointer-events-none" />

        <Link href="/careers" className="relative z-10 flex items-center gap-3 text-neutral-500 dark:text-white/40 hover:text-neutral-900 dark:hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-heading text-[14px] tracking-widest capitalize">Back to Missions</span>
        </Link>

        <div className="relative z-10 space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-[1px] bg-[#6324FC]" />
            <span className="font-heading text-[#6324FC] text-[12px] tracking-[0.5em] capitalize">Active Objective</span>
          </div>
          <h1 className="font-heading text-6xl lg:text-8xl text-neutral-900 dark:text-white tracking-tighter capitalize leading-[0.9]">
            JOIN AS <br />
            <span className="italic text-[#6324FC]">{role}</span>
          </h1>
          <p className="font-sans font-normal dark:font-light text-xl text-neutral-600 dark:text-white/40 max-w-md leading-relaxed">
            You are applying for a mission-critical position at Injaazh Global. We value precision, speed, and absolute technical dominance.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-10 opacity-60 dark:opacity-30">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#6324FC]" />
            <span className="font-heading text-[12px] tracking-widest text-neutral-700 dark:text-white capitalize">Neural Shield Active</span>
          </div>
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-[#00E5FF]" />
            <span className="font-heading text-[12px] tracking-widest text-neutral-700 dark:text-white capitalize">Hiring Engine v4.2</span>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-[#F5F5F0] dark:bg-[#060608]">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-lg space-y-12"
            >
              <div className="space-y-4">
                <h2 className="font-heading text-3xl text-neutral-900 dark:text-white capitalize">Infiltration Profile</h2>
                <div className="h-[1px] w-12 bg-[#6324FC]" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                {/* Honeypot Field */}
                <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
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

                {/* Full Name */}
                <div className="space-y-3">
                  <label htmlFor="apply-name" className="font-heading text-[12px] tracking-widest capitalize text-neutral-600 dark:text-white/40">
                    Full Name <span className="text-[#6324FC]">*</span>
                  </label>
                  <input
                    required
                    id="apply-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-white dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-xl p-5 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/20 focus:outline-none focus:border-[#6324FC] transition-all font-sans"
                    placeholder="E.G. JULIAN VANCE"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-3">
                  <label htmlFor="apply-email" className="font-heading text-[12px] tracking-widest capitalize text-neutral-600 dark:text-white/40">
                    Email Address <span className="text-[#6324FC]">*</span>
                  </label>
                  <input
                    required
                    id="apply-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-white dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-xl p-5 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/20 focus:outline-none focus:border-[#6324FC] transition-all font-sans"
                    placeholder="MISSION@CONTACT.COM"
                  />
                </div>

                {/* LinkedIn / Portfolio URL */}
                <div className="space-y-3">
                  <label htmlFor="apply-portfolio" className="font-heading text-[12px] tracking-widest capitalize text-neutral-600 dark:text-white/40">
                    LinkedIn / Portfolio URL <span className="text-[#6324FC]">*</span>
                  </label>
                  <input
                    required
                    id="apply-portfolio"
                    name="portfolio"
                    type="url"
                    value={formData.portfolio}
                    onChange={handleInputChange}
                    className="w-full bg-white dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-xl p-5 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/20 focus:outline-none focus:border-[#6324FC] transition-all font-sans"
                    placeholder="HTTPS://LINKEDIN.COM/IN/USER"
                  />
                </div>

                {/* Resume / Dossier Upload */}
                <div className="space-y-3">
                  <label htmlFor="apply-resume" className="font-heading text-[12px] tracking-widest capitalize text-neutral-600 dark:text-white/40">
                    Resume / Dossier <span className="text-neutral-500 dark:text-white/20">(Optional, Max 5MB)</span>
                  </label>
                  <div className="relative group">
                    <input
                      id="apply-resume"
                      name="resume"
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    />
                    <div className="w-full bg-white/60 dark:bg-white/[0.02] border border-dashed border-black/15 dark:border-white/10 rounded-xl p-6 flex flex-col items-center gap-3 group-hover:border-[#6324FC]/40 transition-all">
                      {selectedFile ? (
                        <div className="flex items-center justify-between w-full px-4 py-2 bg-neutral-100 dark:bg-white/[0.04] border border-[#6324FC]/30 rounded-lg">
                          <div className="flex items-center gap-3 truncate">
                            <FileText className="w-5 h-5 text-[#6324FC] shrink-0" />
                            <span className="font-sans text-[13px] text-neutral-900 dark:text-white truncate">{selectedFile.name}</span>
                            <span className="font-sans text-[11px] text-neutral-500 dark:text-white/40 shrink-0">
                              ({(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={removeSelectedFile}
                            aria-label="Remove uploaded resume"
                            className="p-1 hover:text-red-500 text-neutral-400 dark:text-white/40 transition-colors z-20 cursor-pointer ml-2"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-neutral-400 dark:text-white/20 group-hover:text-[#6324FC] transition-colors" />
                          <span className="font-sans text-[14px] text-neutral-500 dark:text-white/30">UPLOAD PDF / DOCX (MAX 5MB)</span>
                        </>
                      )}
                    </div>
                  </div>
                  {fileError && (
                    <p className="text-red-400 text-xs font-sans mt-1">{fileError}</p>
                  )}
                </div>

                {/* Pitch */}
                <div className="space-y-3">
                  <label htmlFor="apply-pitch" className="font-heading text-[12px] tracking-widest capitalize text-neutral-600 dark:text-white/40">
                    Why are you the asset we need? <span className="text-[#6324FC]">*</span>
                  </label>
                  <textarea
                    required
                    id="apply-pitch"
                    name="pitch"
                    value={formData.pitch}
                    onChange={handleInputChange}
                    className="w-full bg-white dark:bg-white/[0.03] border border-black/15 dark:border-white/10 rounded-xl p-5 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/20 focus:outline-none focus:border-[#6324FC] transition-all font-sans min-h-[150px] resize-none"
                    placeholder="DESCRIBE YOUR LETHAL EDGE..."
                  />
                </div>

                {/* User-facing Error Alert */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 dark:text-red-400 flex items-start gap-3 text-sm font-sans"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500 dark:text-red-400" />
                    <span className="leading-relaxed">{errorMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full group relative py-6 bg-[#6324FC] rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(99,36,252,0.3)] disabled:opacity-50 cursor-pointer"
                >
                  <div className="absolute inset-0 bg-neutral-900 dark:bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                  <span className="relative z-10 flex items-center justify-center gap-4 font-heading text-xl tracking-widest text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500">
                    {isSubmitting ? "TRANSMITTING..." : "SUBMIT APPLICATION"}
                    {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                  </span>
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8"
            >
              <div className="w-24 h-24 bg-[#6324FC] rounded-3xl flex items-center justify-center text-white mx-auto shadow-[0_0_50px_rgba(99,36,252,0.5)]">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="space-y-4">
                <h2 className="font-heading text-5xl text-neutral-900 dark:text-white capitalize tracking-tighter">Transmission <br /><span className="italic text-[#6324FC]">Received.</span></h2>
                <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/40 text-xl max-w-sm mx-auto leading-relaxed">
                  Your profile has been indexed. Our command center will contact you if your skills match our current objectives.
                </p>
              </div>
              <Link href="/" className="inline-block px-10 py-5 border border-black/15 dark:border-white/10 rounded-full text-neutral-800 dark:text-white font-heading text-[12px] tracking-widest capitalize hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                Return to Surface
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F5F0] dark:bg-[#060608] flex items-center justify-center"><div className="w-10 h-10 border-2 border-[#6324FC] border-t-transparent rounded-full animate-spin" /></div>}>
      <ApplyFormContent />
    </Suspense>
  );
}
