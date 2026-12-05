export const seoAuditServices = [
  "Technical SEO Audit",
  "Local SEO Audit",
  "Keyword Strategy Audit",
] as const;

export type SeoAuditService = (typeof seoAuditServices)[number];
