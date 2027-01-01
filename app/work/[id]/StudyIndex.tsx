"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export function StudyIndex({ chapters }: { chapters: readonly string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const parts = chapters.map((_, i) => document.getElementById("chapter-" + (i + 1)));
    let frame = 0;
    function update() {
      frame = 0;
      const line = Math.max(135, window.innerHeight * 0.35);
      let current = 0;
      parts.forEach((part, i) => {
        if (part && part.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  return (
    <nav aria-label="Case study chapters" className="mt-7 grid gap-x-5 sm:grid-cols-2 lg:mt-10 lg:block">
      {chapters.map((title, i) => (
        <a key={title} href={"#chapter-" + (i + 1)} aria-current={active === i ? "location" : undefined}
          className="group flex min-h-12 items-center gap-4 border-b border-black/10 py-3 text-base normal-case transition-colors hover:text-[#6324FC] focus-visible:outline-2 focus-visible:outline-[#6324FC] aria-[current]:text-[#6324FC] lg:py-4 lg:text-lg dark:border-white/10 dark:hover:text-[#00E5FF] dark:aria-[current]:text-[#00E5FF]">
          <span className="font-mono text-xs tracking-widest">0{i + 1}</span>
          {title}
          <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 opacity-30 group-hover:opacity-100 group-aria-[current]:opacity-100 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </a>
      ))}
    </nav>
  );
}
