"use client";

import ServiceAuditCta from "./ServiceAuditCta";
import { useProjectModal } from "@/components/ProjectModalContext";
import type { SeoAuditService } from "@/lib/seoAuditServices";

export default function SeoAuditButton({ service }: { service: SeoAuditService }) {
  const { openModal } = useProjectModal();

  return <ServiceAuditCta onClick={() => openModal(service)}>Request a {service}</ServiceAuditCta>;
}
