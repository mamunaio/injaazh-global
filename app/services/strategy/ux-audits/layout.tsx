import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UX Audits, Heuristic Reviews & WCAG 2.2 AA Testing | INJAAZH",
  description:
    "10-day evidence-led UX audits combining heuristic evaluations, session replays, manual WCAG 2.2 AA checks, and Figma fix prototypes.",
};

export default function UxAuditsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
