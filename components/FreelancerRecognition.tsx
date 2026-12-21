import Image from "next/image";
import { ArrowUpRight, BadgeCheck } from "lucide-react";

const PROFILE_URL = "https://www.freelancer.com/u/mhmamun360";

// Figures from the Freelancer.com 2026 recap (1 Jan to 30 Nov 2026).
const stats = [
  { value: "17", label: "Projects won" },
  { value: "10", label: "Countries" },
  { value: "20", label: "Milestones paid" },
  { value: "15", label: "Web development projects" },
];

export default function FreelancerRecognition() {
  return (
    <section
      aria-labelledby="freelancer-recognition-heading"
      className="w-full bg-[#F5F5F0] dark:bg-[#060608] py-16 md:py-24 border-t border-black/5 dark:border-white/5 relative overflow-hidden transition-colors duration-500"
    >
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(99,36,252,0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-12 bg-gradient-to-r from-[#6324FC] to-[#00E5FF]" />
            <span className="font-mono text-[14px] md:text-sm tracking-[0.3em] text-[#6324FC] uppercase font-semibold flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
              Verified on Freelancer.com
            </span>
          </div>

          <h2
            id="freelancer-recognition-heading"
            className="font-heading text-4xl md:text-6xl leading-[0.95] tracking-tighter text-neutral-900 dark:text-white mb-6"
          >
            Gold recap 2026:{" "}
            <span className="italic text-[#6324FC]">only 1 in 336</span> freelancers earned it.
          </h2>

          <p className="font-sans font-light text-neutral-600 dark:text-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-10">
            Our founder, Md Mamun, earned Freelancer.com&apos;s Gold recap card for 2026, with web development as the
            top skill. Every figure below comes from the platform itself and can be checked on the public profile.
          </p>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col rounded-2xl bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] px-4 py-5"
              >
                <dt className="order-2 mt-1 font-sans text-[13px] leading-snug text-neutral-500 dark:text-white/50">{stat.label}</dt>
                <dd className="order-1 font-heading text-4xl tracking-tighter text-neutral-900 dark:text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#6324FC]/40 px-6 py-3 font-heading text-sm uppercase tracking-widest text-neutral-900 dark:text-white hover:bg-[#6324FC] hover:text-white hover:border-[#6324FC] transition-colors"
          >
            View the verified profile
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <p className="mt-4 font-mono text-[12px] text-neutral-400 dark:text-white/35">
            Stats from 1 Jan to 30 Nov 2026, as published by Freelancer.com.
          </p>
        </div>

        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block mx-auto w-full max-w-[420px] rounded-[28px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.25)] hover:-translate-y-1 transition-transform duration-500"
        >
          <Image
            src="/assets/freelancer-recap-2026.webp"
            alt="Freelancer.com 2026 Gold recap card for Md Mamun: 17 projects won, 10 countries, top skill web development with 15 projects, 20 milestones paid. Only 1 in 336 freelancers earned this card."
            width={1080}
            height={1350}
            sizes="(max-width: 1024px) 90vw, 420px"
            className="w-full h-auto"
          />
        </a>
      </div>
    </section>
  );
}
