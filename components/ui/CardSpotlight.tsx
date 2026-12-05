"use client";

import React, { useState, useMemo } from "react";
import { motion, useMotionValue, useTransform, useReducedMotion } from "framer-motion";

/**
 * Robust hex to RGBA converter supporting 3-char, 6-char, and 8-char hex strings.
 * Falls back gracefully to the original string if parsing fails.
 */
export function hexToRgba(hex: string, alpha: number): string {
  if (!hex || typeof hex !== "string") return `rgba(99, 36, 252, ${alpha})`;
  const clean = hex.trim().replace(/^#/, "");

  let r = 99,
    g = 36,
    b = 252;

  if (clean.length === 3) {
    r = parseInt(clean[0] + clean[0], 16);
    g = parseInt(clean[1] + clean[1], 16);
    b = parseInt(clean[2] + clean[2], 16);
  } else if (clean.length >= 6) {
    const num = parseInt(clean.substring(0, 6), 16);
    if (!isNaN(num)) {
      r = (num >> 16) & 255;
      g = (num >> 8) & 255;
      b = num & 255;
    }
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export interface CardSpotlightProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  color?: string;
  showBrackets?: boolean;
  showAmbientGlow?: boolean;
  elevation?: "none" | "subtle" | "lift";
  className?: string;
}

/**
 * Pattern 1: Standalone Container Component (Archetype A)
 * Wraps children with cursor tracking, radial spotlight cone, corner L-brackets,
 * and dynamic border/shadow bloom. Zero React re-renders during mousemove.
 */
export const CardSpotlight = React.forwardRef<HTMLDivElement, CardSpotlightProps>(
  function CardSpotlight(
    {
      children,
      color = "#6324FC",
      showBrackets = true,
      showAmbientGlow = true,
      elevation = "none",
      className = "",
      style,
      onMouseMove: propMouseMove,
      onMouseEnter: propMouseEnter,
      onMouseLeave: propMouseLeave,
      ...restProps
    },
    ref
  ) {
    const [isHovered, setIsHovered] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    const mouseX = useMotionValue(-1000);
    const mouseY = useMotionValue(-1000);

    const colorRgba = useMemo(() => hexToRgba(color, 0.18), [color]);
    const colorBorder = useMemo(() => hexToRgba(color, 0.5), [color]);
    const colorShadow = useMemo(() => hexToRgba(color, 0.22), [color]);

    const spotlightBg = useTransform(
      [mouseX, mouseY],
      ([x, y]) => `radial-gradient(350px at ${x}px ${y}px, ${colorRgba}, transparent 70%)`
    );

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
      if (prefersReducedMotion) {
        const { width, height } = e.currentTarget.getBoundingClientRect();
        mouseX.set(Math.round(width / 2));
        mouseY.set(Math.round(height / 2));
      } else {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(Math.round(e.clientX - left));
        mouseY.set(Math.round(e.clientY - top));
      }
      propMouseMove?.(e);
    }

    function handleMouseEnter(e: React.MouseEvent<HTMLDivElement>) {
      setIsHovered(true);
      if (prefersReducedMotion) {
        const { width, height } = e.currentTarget.getBoundingClientRect();
        mouseX.set(Math.round(width / 2));
        mouseY.set(Math.round(height / 2));
      }
      propMouseEnter?.(e);
    }

    function handleMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
      setIsHovered(false);
      mouseX.set(-1000);
      mouseY.set(-1000);
      propMouseLeave?.(e);
    }

    const elevationClass =
      elevation === "lift"
        ? "transition-all duration-500 hover:-translate-y-2 motion-reduce:hover:translate-y-0"
        : elevation === "subtle"
        ? "transition-all duration-500 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0"
        : "transition-all duration-500";

    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`group relative overflow-hidden ${elevationClass} ${className}`}
        style={{
          ...style,
          borderColor: isHovered ? colorBorder : undefined,
          boxShadow: isHovered ? `0 20px 50px ${colorShadow}` : undefined,
          transform:
            isHovered && !prefersReducedMotion
              ? elevation === "lift"
                ? "translateY(-8px)"
                : elevation === "subtle"
                ? "translateY(-6px)"
                : undefined
              : undefined,
        }}
        {...restProps}
      >
        {/* Dynamic Cursor-Following Radial Spotlight Cone */}
        <motion.div
          className="pointer-events-none absolute m-0! -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 motion-reduce:transition-none"
          style={{ background: spotlightBg }}
        />

        {/* Top-Right Soft Ambient Glow */}
        {showAmbientGlow && (
          <div
            className="pointer-events-none absolute m-0! top-0 right-0 w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 motion-reduce:transition-none"
            style={{
              background: `radial-gradient(circle, ${hexToRgba(color, 0.2)} 0%, transparent 70%)`,
            }}
          />
        )}

        {/* Architectural Corner L-Brackets */}
        {showBrackets && (
          <>
            <div
              className="pointer-events-none absolute m-0! top-0 right-0 w-3 h-3 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 motion-reduce:transition-none"
              style={{ borderColor: color }}
            />
            <div
              className="pointer-events-none absolute m-0! bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 motion-reduce:transition-none"
              style={{ borderColor: color }}
            />
          </>
        )}

        {children}
      </div>
    );
  }
);

/**
 * Pattern 2: Custom React Hook (Archetype B)
 * For complex card components with existing ref bindings, GSAP ScrollTrigger pinning,
 * Swiper slide containers, or CSS grid expandable drawers.
 */
export function useCardSpotlight(
  color = "#6324FC",
  options?: { elevation?: "none" | "subtle" | "lift" }
) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const colorRgba = useMemo(() => hexToRgba(color, 0.18), [color]);
  const colorBorder = useMemo(() => hexToRgba(color, 0.5), [color]);
  const colorShadow = useMemo(() => hexToRgba(color, 0.22), [color]);

  const spotlightBg = useTransform(
    [mouseX, mouseY],
    ([x, y]) => `radial-gradient(350px at ${x}px ${y}px, ${colorRgba}, transparent 70%)`
  );

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) {
      const { width, height } = e.currentTarget.getBoundingClientRect();
      mouseX.set(Math.round(width / 2));
      mouseY.set(Math.round(height / 2));
    } else {
      const { left, top } = e.currentTarget.getBoundingClientRect();
      mouseX.set(Math.round(e.clientX - left));
      mouseY.set(Math.round(e.clientY - top));
    }
  }

  function onMouseEnter(e?: React.MouseEvent<HTMLElement>) {
    setIsHovered(true);
    if (prefersReducedMotion && e?.currentTarget) {
      const { width, height } = e.currentTarget.getBoundingClientRect();
      mouseX.set(Math.round(width / 2));
      mouseY.set(Math.round(height / 2));
    }
  }

  function onMouseLeave() {
    setIsHovered(false);
    mouseX.set(-1000);
    mouseY.set(-1000);
  }

  const elevationTransform =
    options?.elevation === "lift"
      ? "translateY(-8px)"
      : options?.elevation === "subtle"
      ? "translateY(-6px)"
      : undefined;

  return {
    isHovered,
    colorRgba,
    colorBorder,
    colorShadow,
    handlers: {
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
    },
    hoverStyle: {
      borderColor: isHovered ? colorBorder : undefined,
      boxShadow: isHovered ? `0 20px 50px ${colorShadow}` : undefined,
      transform: isHovered && !prefersReducedMotion ? elevationTransform : undefined,
    },
    SpotlightOverlay: ({ className = "" }: { className?: string }) => (
      <motion.div
        className={`pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 motion-reduce:transition-none ${className}`}
        style={{ background: spotlightBg }}
      />
    ),
    AmbientGlow: ({ className = "" }: { className?: string }) => (
      <div
        className={`pointer-events-none absolute top-0 right-0 w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 motion-reduce:transition-none ${className}`}
        style={{
          background: `radial-gradient(circle, ${hexToRgba(color, 0.2)} 0%, transparent 70%)`,
        }}
      />
    ),
    CornerBrackets: ({ className = "" }: { className?: string }) => (
      <>
        <div
          className={`pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 motion-reduce:transition-none ${className}`}
          style={{ borderColor: color }}
        />
        <div
          className={`pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 motion-reduce:transition-none ${className}`}
          style={{ borderColor: color }}
        />
      </>
    ),
  };
}
