import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Transformation & Legacy Modernization | INJAAZH",
  description:
    "Phased legacy modernization, cloud-native architecture, and API workflow automation engineered for zero-downtime cutovers.",
};

export default function DigitalTransformationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
