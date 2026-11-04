# INJ-BUG-004 — Forensic Audit & Horizontal Overflow Remediation Report

**Project:** Injaazh Global
**Bug ID:** INJ-BUG-004
**Title:** Global Homepage Width Blowout & Horizontal Overflow Across All 13 Planned Viewports
**Severity:** P1 (High)
**Date:** 2026-11-04
**Status:** REMEDIATED LOCALLY, 100% VERIFIED ACROSS ALL 13 VIEWPORTS, PRODUCTION BUILD PASSED (UNCOMMITTED / AWAITING APPROVAL)
**Affected Route:** `/` (`https://injaazh.com/`)

---

## 1. Executive Summary & Defect Overview

During responsive testing of the Injaazh Global homepage, an issue of horizontal page wobbling and lateral viewport blowout was reproduced across **all 13 planned viewport sizes** (from 320px ultra-compact mobile up to 2560px 2K displays).

### Baseline Observed Behavior (Pre-Fix)
- On mobile and tablet viewports (320px–820px), `document.body.scrollWidth` expanded to **viewport width + 160px** (measuring **480px on a 320px iPhone SE**, **535px on a 375px screen**, and **550px on a 390px screen**).
- On desktop viewports (1024px–2560px), `document.body.scrollWidth` expanded to **clientWidth + 160px** (measuring **1585px on a 1440px MacBook**, **2065px on a 1080p monitor**, and **2705px on a 2K monitor**).
- Mobile touch users experienced lateral wobble, accidental diagonal scrolling, and exposed blank background margins on swipe gestures.

### Forensic Root Cause
1. **`components/OurProcess.tsx` (Lines 412, 428–429):** The outer `<section>` container had **`overflow: visible`** (default). An ambient decorative background glow was positioned at `bottom-1/4 -right-40 w-[600px]` (`right: -10rem` / `-160px`). At 320px viewport width, $320 - (-160) = 480\text{px}$. This single unclipped element was the mathematical root cause of the +160px blowout across all viewports.
2. **`components/HeroMarquee.tsx` (Lines 36, 42 & 64):** The rotating marquee rows (`w-[110%] -ml-[5%] rotate-[2deg]` and `-rotate-[2deg]`) projected past viewport edges on every viewport (+9px to +50px right; +25px to +192px left). The parent wrapper used standard Tailwind `overflow-hidden` (`overflow: hidden;`), which in CSS standard defines a scrollable overflow region rather than clipping layout overflow. On touch screens, touch gestures captured sideways movement over this region.

---

## 2. Baseline Reproduction Matrix (Pre-Fix)

Audited on a local production server (`next start -p 3005`) via Chrome DevTools Protocol (CDP) headless automation before remediation:

| # | Device Category | Device Target | Dimensions (W × H) | `window.innerWidth` | Baseline `body.scrollWidth` | Baseline Overflow | Status | Baseline Screenshot |
|---|---|---|:---:|:---:|:---:|:---:|:---:|---|
| 1 | **Ultra-Compact Mobile** | iPhone SE (1st/2nd Gen) | **320 × 568** | 320px | **480px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_320x568.png` |
| 2 | **Compact Mobile** | iPhone Mini / X / 11 / 12 | **375 × 812** | 375px | **535px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_375x812.png` |
| 3 | **Standard Mobile** | iPhone 12 / 13 / 14 / 15 | **390 × 844** | 390px | **550px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_390x844.png` |
| 4 | **Large Mobile** | iPhone Pro Max / Plus | **430 × 932** | 430px | **590px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_430x932.png` |
| 5 | **Foldable / Small Tablet**| Galaxy Fold / Nexus 7 | **600 × 960** | 600px | **760px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_600x960.png` |
| 6 | **Standard Tablet Portrait**| iPad Mini / 9.7" iPad | **768 × 1024** | 768px | **928px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_768x1024.png` |
| 7 | **Mid-Size Tablet** | iPad Air (10.9") | **820 × 1180** | 820px | **980px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_820x1180.png` |
| 8 | **Pro Tablet Portrait** | iPad Pro 12.9" | **1024 × 1366** | 1024px | **1169px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_1024x1366.png` |
| 9 | **HD Display / Netbook** | HD Laptop Display | **1280 × 720** | 1280px | **1425px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_1280x720.png` |
| 10 | **Standard Laptop** | WXGA Notebook Display | **1366 × 768** | 1366px | **1511px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_1366x768.png` |
| 11 | **MacBook / HiDPI Laptop** | MacBook Pro 15" / Air | **1440 × 900** | 1440px | **1585px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_1440x900.png` |
| 12 | **Full HD Desktop** | 1080p Monitor | **1920 × 1080** | 1920px | **2065px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_1920x1080.png` |
| 13 | **Quad HD / 2K Display** | 1440p WQHD Monitor | **2560 × 1440** | 2560px | **2705px** | **+160px** | **DEFECT** | `inj_bug_004_homepage_2560x1440.png` |

---

## 3. Implemented Controlled Remediation

In strict compliance with user instructions, only the approved minimal changes were applied to the two culprit components:

### 3.1 Modification 1: `components/OurProcess.tsx`
- **Location:** Line 414
- **Diff:**
  ```diff
    return (
      <section
        ref={containerRef}
  -     className="relative w-full bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white"
  +     className="relative w-full bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white overflow-hidden"
      >
  ```
- **Function:** Bounds the unconstrained `-right-40 w-[600px]` ambient glow within the `<section>` bounding box, completely eliminating the 160px lateral blowout.

### 3.2 Modification 2: `components/HeroMarquee.tsx`
- **Location:** Line 36
- **Diff:**
  ```diff
    export default function HeroMarquee() {
      return (
  -     <div className="w-full bg-[#060608] py-24 overflow-hidden relative flex flex-col justify-center items-center space-y-16">
  +     <div className="w-full bg-[#060608] py-24 overflow-hidden [overflow-x:clip] relative flex flex-col justify-center items-center space-y-16">
  ```
- **Function:** Enforces CSS `overflow-x: clip` on the parent marquee container, completely preventing the rotated `w-[110%] -ml-[5%]` banner bands from establishing a scrollable overflow region on mobile touch interfaces.

---

## 4. Post-Fix Empirical Verification Matrix (All 13 Viewports)

A new production build was compiled (`npm run build`, Turbopack, 104 static pages generated) and served (`next start -p 3005`). An automated CDP test suite (`scratch/verify_13_viewports_post_fix.js`) audited every viewport:

| # | Device Category | Viewport Dimensions | `window.innerWidth` | Pre-Fix `scrollWidth` | Post-Fix `scrollWidth` | Post-Fix Overflow | Horizontal Scroll Allowed? | Verification Result | Post-Fix Screenshot |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| 1 | **Ultra-Compact Mobile** | **320 × 568** | 320px | 480px | **320px** | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_320x568.png` |
| 2 | **Compact Mobile** | **375 × 812** | 375px | 535px | **375px** | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_375x812.png` |
| 3 | **Standard Mobile** | **390 × 844** | 390px | 550px | **390px** | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_390x844.png` |
| 4 | **Large Mobile** | **430 × 932** | 430px | 590px | **430px** | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_430x932.png` |
| 5 | **Foldable / Small Tablet**| **600 × 960** | 600px | 760px | **600px** | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_600x960.png` |
| 6 | **Standard Tablet Portrait**| **768 × 1024** | 768px | 928px | **768px** | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_768x1024.png` |
| 7 | **Mid-Size Tablet** | **820 × 1180** | 820px | 980px | **820px** | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_820x1180.png` |
| 8 | **Pro Tablet Portrait** | **1024 × 1366** | 1024px | 1169px | **1009px** (clientWidth) | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_1024x1366.png` |
| 9 | **HD Display / Netbook** | **1280 × 720** | 1280px | 1425px | **1265px** (clientWidth) | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_1280x720.png` |
| 10 | **Standard Laptop** | **1366 × 768** | 1366px | 1511px | **1351px** (clientWidth) | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_1366x768.png` |
| 11 | **MacBook / HiDPI Laptop** | **1440 × 900** | 1440px | 1585px | **1425px** (clientWidth) | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_1440x900.png` |
| 12 | **Full HD Desktop** | **1920 × 1080** | 1920px | 2065px | **1905px** (clientWidth) | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_1920x1080.png` |
| 13 | **Quad HD / 2K Display** | **2560 × 1440** | 2560px | 2705px | **2545px** (clientWidth) | **0px** | `false` (0px) | **PASS** | `post_fix_homepage_2560x1440.png` |

---

## 5. Non-Modification Justification for `app/page.tsx` & `globals.css`

Per user instructions:
- *"Modify `app/page.tsx` only if overflow remains, with evidence."*
  - **Result:** Empirical tests across all 13 viewports proved that with Fixes 1 and 2 in place, `document.body.scrollWidth` strictly equals `window.innerWidth` on all 7 mobile/tablet viewports and strictly equals `clientWidth` on all 6 desktop viewports (zero remaining overflow). Modifying `app/page.tsx` is completely unnecessary.
- *"Do not modify `globals.css` without separate approval."*
  - **Result:** `app/globals.css` remains 100% untouched.

---

## 6. Visual & Functional Non-Regression Verification

1. **`HeroMarquee` Animation Integrity:**
   - Evaluated via live DOM telemetry:
     - `animationName: "marquee"`
     - `animationPlayState: "running"`
     - `animationDuration: "160s"`
   - Text ticker animates smoothly; gradient glow backdrop and band drop shadows (`shadow-[0_0_50px_rgba(99,36,252,0.4)]`) are 100% visually preserved without clipping.
2. **`OurProcess` GSAP Card Stack:**
   - Pinned card stage (`deck-card`, 4 cards) retains exact dimensions, smooth stacking transitions, and full responsive padding.
3. **TypeScript & Production Build Integrity:**
   - `npx tsc --noEmit` $\rightarrow$ **0 compiler errors**.
   - `npm run build` $\rightarrow$ **Compiled in 18.9s, 104 static pages generated**. Zero build errors.

---

## 7. Modified Files & Git Safety Compliance

- **Exact Modified Tracked Files (2 files only):**
  1. `components/HeroMarquee.tsx` (1 line modified: Line 36)
  2. `components/OurProcess.tsx` (1 line modified: Line 414)
- **Git Compliance:**
  - Zero staging (`git add` not run).
  - Zero commits created.
  - Zero push executed.
  - Zero merge executed.
  - Zero deployment executed.
  - `main` branch untouched at baseline `e7c085714c3da30120b2fd86187b5a4e053a592a`.

---

*Report validated against live production build. All 13 post-fix screenshots saved in `AUDIT_REPORTS/screenshots/post_fix_homepage_*.png`. Awaiting approval.*
