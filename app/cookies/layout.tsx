import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Architecture Policy | Injaazh Global",
  description:
    "Learn about how Injaazh Global utilizes cookies, telemetry, and persistent local storage to deliver secure, high-performance digital experiences.",
  alternates: {
    canonical: "https://injaazh.com/cookies",
  },
  openGraph: {
    title: "Cookie Architecture Policy | Injaazh Global",
    description:
      "Learn about how Injaazh Global utilizes cookies, telemetry, and persistent local storage to deliver secure, high-performance digital experiences.",
    url: "https://injaazh.com/cookies",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Architecture Policy | Injaazh Global",
    description:
      "Learn about how Injaazh Global utilizes cookies, telemetry, and persistent local storage to deliver secure, high-performance digital experiences.",
  },
};

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
