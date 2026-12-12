"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function ServicePageAtmosphere() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* Background Grids & Ambient Textures */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Ambient Radial Glows */}
      <motion.div
        animate={reduceMotion ? undefined : {
          scale: [1, 1.08, 1],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-[#6324FC] via-[#00E5FF] to-[#00FFA3] blur-[160px] rounded-full pointer-events-none opacity-20 dark:opacity-25"
      />
      <motion.div
        animate={reduceMotion ? undefined : {
          y: [0, 20, 0],
          x: [0, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[45%] right-[-10%] w-[600px] h-[600px] bg-[#6324FC]/10 blur-[130px] rounded-full pointer-events-none"
      />
    </>
  );
}
