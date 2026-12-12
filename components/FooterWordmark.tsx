import type { PointerEvent } from "react";
import { Pinyon_Script } from "next/font/google";
import styles from "./FooterWordmark.module.css";

const signatureFont = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap" });

function trackPointer(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;

  const mark = event.currentTarget;
  const bounds = mark.getBoundingClientRect();
  mark.style.setProperty("--wordmark-x", `${event.clientX - bounds.left}px`);
  mark.style.setProperty("--wordmark-y", `${event.clientY - bounds.top}px`);
  mark.setAttribute("data-pointer-active", "");
}

function resetPointer(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.removeAttribute("data-pointer-active");
}

export default function FooterWordmark() {
  const words = ["INJAAZH", "GLOBAL"].map((word) => (
    <span key={word} className={styles.word}>
      {Array.from(word, (letter, index) => <span key={index}>{letter}</span>)}
    </span>
  ));

  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 pb-4 pt-5 md:px-12 md:pb-6 md:pt-7">
      <p className="sr-only">Injaazh Global</p>
      <div aria-hidden="true" className={styles.signature}>
        <span className={signatureFont.className}>Injaazh Global</span>
      </div>
      <div
        aria-hidden="true"
        className={`${styles.wordmark} font-heading`}
        onPointerMove={trackPointer}
        onPointerLeave={resetPointer}
        onPointerCancel={resetPointer}
      >
        <p className={`${styles.text} ${styles.resting}`}>{words}</p>
        <p className={`${styles.text} ${styles.highlight}`}>{words}</p>
      </div>
    </div>
  );
}
