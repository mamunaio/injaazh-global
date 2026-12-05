"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface ServiceFaqProps {
  idPrefix: string;
  title: string;
  accent: string;
  description?: string;
  eyebrow?: string;
  items: readonly { q: string; a: string }[];
  defaultOpen?: number;
}

export default function ServiceFaq({
  idPrefix,
  title,
  accent,
  description,
  eyebrow,
  items,
  defaultOpen,
}: ServiceFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen ?? null);

  return (
    <div>
      <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-14">
        {eyebrow && (
          <p className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-3xl leading-[0.95] tracking-tighter uppercase [overflow-wrap:anywhere] sm:text-5xl md:text-7xl">
          {title} <span className="italic text-[#5220C6] dark:text-[#A78BFA]">{accent}</span>
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-3xl font-sans text-base text-neutral-600 dark:text-white/70">
            {description}
          </p>
        )}
      </div>
      <div className="mx-auto max-w-4xl space-y-4 sm:space-y-6">
        {items.map(({ q, a }, index) => {
          const isOpen = openIndex === index;
          const buttonId = `${idPrefix}-btn-${index}`;
          const panelId = `${idPrefix}-panel-${index}`;

          return (
            <div
              key={q}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-[border-color,box-shadow] hover:border-[#6324FC]/45 hover:shadow-md focus-within:border-[#6324FC] motion-reduce:transition-none sm:rounded-3xl dark:border-white/10 dark:bg-[#0D0D14] dark:hover:border-[#A78BFA]/60 dark:focus-within:border-[#00E5FF]"
            >
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((current) => (current === index ? null : index))}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-5 text-left font-heading text-lg text-neutral-900 transition-colors hover:bg-[#6324FC]/[0.08] hover:text-[#5220C6] focus-visible:bg-[#6324FC]/[0.08] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6324FC] motion-reduce:transition-none sm:rounded-3xl sm:p-8 sm:text-xl dark:text-white dark:hover:bg-[#6324FC]/[0.16] dark:hover:text-[#C4B5FD] dark:focus-visible:bg-[#6324FC]/[0.16] dark:focus-visible:outline-[#00E5FF]"
                >
                  <span className="min-w-0 [overflow-wrap:anywhere]">{q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-5 shrink-0 text-[#6324FC] motion-safe:transition-transform motion-safe:duration-300 dark:text-[#A78BFA] ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="px-5 pt-2 pb-5 font-sans text-base leading-relaxed text-neutral-600 sm:px-8 sm:pb-8 dark:text-white/70">
                    {a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
