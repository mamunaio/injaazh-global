"use client";

import { ArrowRight } from "lucide-react";
import { useProjectModal } from "@/components/ProjectModalContext";
import type { SeoAuditService } from "@/lib/seoAuditServices";

export default function SeoAuditButton({ service }: { service: SeoAuditService }) {
  const { openModal } = useProjectModal();

  return (
    <button
      type="button"
      onClick={() => openModal(service)}
      className="group inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 text-center font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
    >
      Request a {service}
      <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
    </button>
  );
}
