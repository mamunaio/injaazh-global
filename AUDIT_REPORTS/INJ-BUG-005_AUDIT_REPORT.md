# INJ-BUG-005 — Forensic Audit & Remediation Report: Broken Founder Route Destination

**Project:** Injaazh Global  
**Bug ID:** INJ-BUG-005  
**Title:** Broken Internal Route `/mh-mamun-hossain` Triggers 404 on Founder Profile  
**Severity:** P1 (High)  
**Date:** 2026-11-09  
**Status:** REMEDIATED LOCALLY, VERIFIED VIA PRODUCTION BUILD & RUNTIME (UNCOMMITTED / AWAITING STAGING & COMMIT APPROVAL)  
**Affected Source File:** `lib/teamData.ts` (Line 104)  
**Affected Page Route:** `/team/md-mamun-hossain` (`https://injaazh.com/team/md-mamun-hossain`)  
**Previous Broken Target:** `/mh-mamun-hossain` (`https://injaazh.com/mh-mamun-hossain`)  
**Remediated Target:** `/team/md-mamun-hossain` (`https://injaazh.com/team/md-mamun-hossain`)  

---

## 1. Executive Summary & Defect Overview

During navigation and functional link auditing of the team profile ecosystem, clicking the Globe (website) icon on the Founder & Chief Architect profile (`/team/md-mamun-hossain`) navigated to a broken destination:
`https://injaazh.com/mh-mamun-hossain`

This URL immediately returned an **HTTP 404 Not Found** response. Furthermore, Next.js App Router prefetch heuristics requested `/mh-mamun-hossain?_rsc=...` when the profile page rendered, generating repeated 404 console errors. In addition, the broken URL was emitted into the `sameAs` array of the Schema.org `Person` JSON-LD graph, broadcasting a dead link to search engine crawlers.

---

## 2. Destination URL Analysis: Before vs. After

| Metric | Baseline Behavior (Pre-Fix) | Remediated Behavior (Post-Fix) |
|---|---|---|
| **URL** | `https://injaazh.com/mh-mamun-hossain` | `https://injaazh.com/team/md-mamun-hossain` |
| **HTTP Status** | **404 Not Found** | **200 OK** |
| **Route Existence** | Non-existent in `app/` | Canonical route generated via `app/team/[slug]/page.tsx` |
| **Content-Type** | `text/html; charset=utf-8` (404 Error Page) | `text/html; charset=utf-8` (Canonical Profile) |
| **Sitemap Index** | Missing from sitemap | Indexed in `app/sitemap.ts` (Line 85) |
| **Schema.org** | Dead URL in `Person.sameAs` | Valid self-canonical entity URL in `Person.sameAs` |
| **Prefetch Telemetry** | 404 prefetch error in console | 0 failed network requests; clean RSC prefetch |

---

## 3. Source Link, Routing Logic & Component Trace

### 3.1 Source Data Definition: `lib/teamData.ts`
The data model for the founder profile defined `slug` as `"md-mamun-hossain"`, but had an inconsistent `website` property typed as `"https://injaazh.com/mh-mamun-hossain"`:

```ts
// lib/teamData.ts (Lines 40-43, 100-106)
export const teamMembers: TeamMember[] = [
  {
    id: "01",
    slug: "md-mamun-hossain",
    name: "Md Mamun Hossain",
    role: "Founder & Chief Architect",
    ...
    socials: {
      linkedin: "https://www.linkedin.com/in/mdmamunhossain-webdev/",
      twitter: "http://x.com/mrmamunx",
      github: "https://github.com/mamunaio",
      website: "https://injaazh.com/mh-mamun-hossain", // <-- CULPRIT DEFECT
      email: "mailto:mamun@injaazh.com",
    },
  },
  ...
];
```

### 3.2 Client Component Rendering: `components/ProfileClient.tsx`
The profile client component iterates through `member.socials` and wraps `member.socials.website` in a Next.js `<Link>` component with a `Globe` icon:

```tsx
// components/ProfileClient.tsx (Lines 114-122)
{member.socials?.website && (
  <Link
    href={member.socials.website}
    target="_blank"
    className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[var(--member-color)] hover:border-[var(--member-color)] transition-all shadow-sm group"
  >
    <Globe className="w-5 h-5 group-hover:scale-110 transition-transform" />
  </Link>
)}
```

Because `member.socials.website` shares the origin domain (`https://injaazh.com`), Next.js router treats it as an internal application route and attempts to prefetch the RSC payload.

### 3.3 Server Component Schema Emitter: `app/team/[slug]/page.tsx`
The server component populates the Schema.org `Person` metadata using `member.socials.website`:

```ts
// app/team/[slug]/page.tsx (Lines 67-73)
sameAs: [
  member.socials?.linkedin,
  member.socials?.twitter,
  member.socials?.website, // <-- Injects broken 404 URL into SEO graph
  member.socials?.github,
].filter(Boolean),
```

---

## 4. Implemented Minimal Remediation

In strict accordance with the approved scope, only a single 1-line update was applied to `lib/teamData.ts`:

```diff
// lib/teamData.ts (Line 104)
     socials: {
       linkedin: "https://www.linkedin.com/in/mdmamunhossain-webdev/",
       twitter: "http://x.com/mrmamunx",
       github: "https://github.com/mamunaio",
-      website: "https://injaazh.com/mh-mamun-hossain",
+      website: "https://injaazh.com/team/md-mamun-hossain",
       email: "mailto:mamun@injaazh.com",
     },
```

### Scope Integrity:
- **Zero other files modified:** `components/ProfileClient.tsx`, `app/team/[slug]/page.tsx`, and all other files remain 100% untouched.
- **Zero other social links modified:** LinkedIn, Twitter, GitHub, and email links remain identical.
- **No artificial routes created:** Did not invent or add an unnecessary `/mh-mamun-hossain` route redirect or placeholder.

---

## 5. Post-Remediation Verification & Telemetry

A fresh production build was executed (`npm run build`, Turbopack, 104 static pages generated) and served on `http://localhost:3005`. Automated verification scripts confirmed:

### 5.1 Route & Destination HTTP Status Checks
- `GET http://localhost:3005/team/md-mamun-hossain` $\rightarrow$ **HTTP 200 OK** (Profile page).
- `GET http://localhost:3005/team/md-mamun-hossain` (Globe destination) $\rightarrow$ **HTTP 200 OK** (Valid self-referencing canonical profile).
- `GET http://localhost:3005/mh-mamun-hossain` $\rightarrow$ **HTTP 404 Not Found** (Confirms obsolete broken route was not polluted or fabricated).

### 5.2 HTML DOM & Schema.org Graph Inspection
- **Rendered Globe Anchor Tag:**
  ```html
  <a target="_blank" class="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[var(--member-color)] hover:border-[var(--member-color)] transition-all shadow-sm group" href="https://injaazh.com/team/md-mamun-hossain">
    <svg ... class="lucide lucide-globe ..."></svg>
  </a>
  ```
- **Rendered Person Schema.org JSON-LD:**
  ```json
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Md Mamun Hossain",
    "jobTitle": "Founder & Chief Architect",
    "worksFor": {
      "@type": "Organization",
      "name": "Injaazh",
      "url": "https://injaazh.com"
    },
    "url": "https://injaazh.com/team/md-mamun-hossain",
    "image": "https://injaazh.com/assets/mamun.ceo.webp",
    "sameAs": [
      "https://www.linkedin.com/in/mdmamunhossain-webdev/",
      "http://x.com/mrmamunx",
      "https://injaazh.com/team/md-mamun-hossain",
      "https://github.com/mamunaio"
    ]
  }
  ```
- **Remaining references to `mh-mamun-hossain`:** **0 occurrences** in rendered HTML.

### 5.3 Headless Chrome CDP Network & Console Telemetry
- Total network requests on profile page load: **66 requests**.
- Failed requests (HTTP $\ge$ 400): **0 failed requests** (100% clean prefetch and asset resolution).
- Console errors / warnings: **0 errors**.

### 5.4 Screenshot Evidence
- Baseline defect screenshot: [`AUDIT_REPORTS/screenshots/inj_bug_005_team_profile_1440x900.png`](file:///d:/Github%20Files/injaazh-global/AUDIT_REPORTS/screenshots/inj_bug_005_team_profile_1440x900.png)
- Post-fix verified screenshot: [`AUDIT_REPORTS/screenshots/post_fix_team_profile_1440x900.png`](file:///d:/Github%20Files/injaazh-global/AUDIT_REPORTS/screenshots/post_fix_team_profile_1440x900.png)

---

## 6. Audit of Related Team & Navigation Links

An automated scan of all internal routes and links across the codebase (`scratch/audit_all_links.js`) confirmed:
1. **Other Team Members (`lib/teamData.ts`):** None have a `website` property defined. Zero broken links.
2. **Team Directory (`components/TeamClient.tsx`):** Links to `/team/${member.slug}` $\rightarrow$ correctly routes to `/team/md-mamun-hossain` (HTTP 200).
3. **Homepage Leadership Section (`components/TeamPreview.tsx`):** Social icons use placeholder `href="#"`.
4. **Insights Author References (`lib/insightsData.ts`, L244, L530):** Correctly reference `https://injaazh.com/team/md-mamun-hossain`.
5. **Sitemap (`app/sitemap.ts`, L85):** Generates `https://injaazh.com/team/md-mamun-hossain`.

---

## 7. Build & Quality Assurance Status

- **TypeScript Compilation (`npx tsc --noEmit`):** **PASS** (0 errors).
- **Production Build (`npm run build`):** **PASS** (Compiled in 38.7s, 104 static pages generated).
- **Tracked Files Modified:** Exactly 1 file (`lib/teamData.ts`).
- **Git State:** Unstaged, uncommitted, unpushed, undeployed. `main` branch untouched at baseline `e7c085714c3da30120b2fd86187b5a4e053a592a`.

---

*Report complete and verified. Awaiting authorization to stage and commit.*
