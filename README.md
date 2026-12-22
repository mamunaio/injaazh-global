# INJAAZH GLOBAL — ACHIEVING MORE.
### // ELITE DIGITAL ARCHITECTURE & GLOBAL GROWTH STRATEGISTS

![Injaazh Global Banner](public/assets/logo.webp)

## 0x01. VISION
**INJAAZH GLOBAL** is a state-of-the-art digital agency dedicated to orchestrating high-end ecosystems for global enterprises. We don't just build websites; we build digital legacies characterized by surgical precision, brutalist luxury, and cinematic engagement.

---

## 0x02. THE STACK (MODERN CORE)
Our architecture is built on the absolute edge of modern web technology:

*   **FRAMEWORK:** [Next.js 16](https://nextjs.org/) (App Router)
*   **STYLING:** [Tailwind CSS](https://tailwindcss.com/) (Custom Design Tokens)
*   **ANIMATION:** [Framer Motion](https://www.framer.com/motion/) (Kinetic & Physics-based)
*   **ICONS:** [Lucide React](https://lucide.dev/) (Surgical Minimalist Set)
*   **ARCHITECTURE:** App Router (Flat Root Structure)

---

## 0x03. KEY EXPERIENCES
### ◈ THE EDITORIAL FLAGSHIP (Insights)
A cinematic, magazine-style blog experience designed for conversion. Featuring glass-morphism cards, immersive typography, and editorial layouts that demand attention.

### ◈ THE COLLECTIVE (Team)
An elite showcase of global talent. Featuring high-end hover interactions, role-based branding, and an Apple-style bento grid reflecting our internal culture.

### ◈ SURGICAL UX/UI
Every pixel is intentional. Our design language combines bold brutalism with luxury aesthetics to create a unique digital identity that stands out in the global market.

---

## 0x04. QUICK START (DEVELOPMENT)

Ensure you have [Node.js](https://nodejs.org/) 22.13 or newer installed (Node.js 24 recommended). The inquiry pipeline uses the built-in `node:sqlite` module.

```bash
# 1. Clone the legacy
git clone https://github.com/mamunaio/injaazh-global.git

# 2. Enter the machine
cd injaazh-global

# 3. Install dependencies
npm install

# 4. Fire up the engine
npm run dev
```

The engine will be live at `http://localhost:3000`.

---

## 0x05. PROJECT STRUCTURE
We have moved away from the redundant `src` directory for a direct, high-performance root-level structure:

```text
├── app/          # Kinetic layouts & server-side routes
├── components/   # Surgical UI components
├── public/       # Cinematic assets & branding
├── lib/          # Utilities & logic
├── tsconfig.json # TypeScript architecture
└── package.json  # Engine configuration
```

---

## 0x06. JOIN THE SQUAD
We are always looking for digital architects, growth hackers, and visionary designers.

**[LET'S TALK // INJAAZH.COM](https://injaazh.com/contact)**

---

<p align="center">
  <br>
  <strong>© 2026 INJAAZH GLOBAL. ALL RIGHTS RESERVED.</strong><br>
  <em>Designed for the Future. Built for Legacies.</em>
</p>

## Inquiry delivery

Contact and Project Inquiry save submissions before confirming receipt. For production, use Node.js 24 and set the following variables on a Next.js server with a persistent, private disk.

- `PIPELINE_DB_PATH` is the absolute path to the SQLite database. Keep it outside the app's public files. Run the app and retry endpoint against the same disk on a single host.
- `RESEND_API_KEY`, `PIPELINE_FROM_EMAIL`, and `ADMIN_EMAIL` configure delivery. Set the sender to an address on a verified Resend domain and the recipient to the monitored agency inbox.
- `PIPELINE_RETRY_SECRET` authenticates the retry endpoint. Schedule a POST to `/api/pipeline/retry` every minute with `Authorization: Bearer <PIPELINE_RETRY_SECRET>`.

Retries are due after 1, 5, 15, and 60 minutes. Leads that exhaust retries or exceed the retry window remain in the database with status `failed` for follow-up. Monitor the scheduler and failed rows. A status of `accepted` records acceptance by Resend. Verify inbox receipt separately when deploying.

Identical normalized submissions within 10 minutes reuse the confirmation without creating another lead. Include this database in the deployment's private backup and retention policy.

## Webhooks and form protection

- The WhatsApp webhook (`/api/webhook/whatsapp`) needs `WHATSAPP_VERIFY_TOKEN` for Meta's subscription check and `WHATSAPP_APP_SECRET` to verify the `X-Hub-Signature-256` header on every event. Without the app secret it refuses all events.
- The audit report email (`POST /api/analyze`) is limited per visitor IP and per recipient address. `AUDIT_FROM_EMAIL` optionally overrides its sender.
- `RESEND_FROM_EMAIL` is the sender for the newsletter, careers and audit report emails. It must be an address on a domain verified in Resend. Without it the newsletter and careers forms return 503, and the audit report email is skipped.
- Form endpoints use in-memory rate limits (`lib/rateLimit.ts`). They apply per server process, so a deployment with several instances needs a shared store such as Redis.
