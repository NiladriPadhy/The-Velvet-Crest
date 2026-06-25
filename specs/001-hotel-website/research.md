# Phase 0 Research: The Velvet Crest — Premium Hotel Website

**Date**: 2026-06-15 | **Branch**: `001-hotel-website` | **Plan**: [plan.md](./plan.md)

The technology stack is ratified by the constitution (Next.js + TypeScript + Tailwind
CSS + Framer Motion, static export → Vercel), so there are **no open
`NEEDS CLARIFICATION` items**. This document records the best-practice decisions that
turn that mandate into an implementation-ready approach. Each entry follows
**Decision / Rationale / Alternatives considered**.

---

## 1. Rendering & deployment model — Next.js static export

**Decision**: Use **Next.js 15 (App Router)** with `output: 'export'` to produce a fully
static site, deployed to Vercel. Set `images.unoptimized: true` and use `trailingSlash`
defaults; rely on `generateStaticParams` for any dynamic room routes.

**Rationale**: Satisfies Principle III (static-first, no project-owned server) while
keeping first-class SEO via statically rendered HTML (Principle IV). App Router gives the
Metadata API, file-based routing that maps cleanly to the required site structure, and
React Server Components for zero-JS static content where interactivity isn't needed.
Vercel builds and serves the exported output natively.

**Alternatives considered**:
- *Astro* — excellent for static content sites, but the constitution mandates Next.js;
  no justification to deviate.
- *Next.js with SSR/ISR* — introduces a server runtime, violating Principle III.
- *Plain Vite + React SPA* — weaker SEO (client-rendered), more SEO plumbing to hand-roll.

---

## 2. Styling & design system — Tailwind CSS with centralized tokens

**Decision**: Use **Tailwind CSS v4** with a single source of design tokens defined via
the CSS-first `@theme` block in `app/globals.css` (colors, font families, type scale,
spacing, radii, shadows, motion durations). Provide semantic token names (e.g.,
`--color-crest-ink`, `--color-crest-gold`, `--font-display`). If the v4 toolchain causes
friction with the static export pipeline, fall back to **Tailwind v3.4** with an
equivalent `tailwind.config.ts` `theme.extend`.

**Rationale**: Centralized tokens directly implement Principle I ("design system defined
once and reused; ad-hoc one-off styling prohibited"). Utility classes keep components
consistent and responsive (Principle VII). Tailwind ships only used CSS, helping
performance (Principle IV).

**Alternatives considered**:
- *CSS Modules / vanilla-extract* — more boilerplate, weaker shared-token ergonomics.
- *Styled-components / Emotion* — runtime CSS-in-JS adds JS weight and SSR/export
  complexity; conflicts with performance goals.

---

## 3. Animation — Framer Motion, reduced-motion aware

**Decision**: Use **Framer Motion** (`framer-motion`) with a shared variants module
(`lib/motion.ts`) exposing reusable patterns: hero entrance (staggered fade/slide),
`whileInView` section reveals (once, small offset), card/image hover lifts, and CTA
emphasis. Wrap reveal logic so it honors `prefers-reduced-motion` (via
`useReducedMotion()`), degrading to instant/opacity-only.

**Rationale**: Principle I requires tasteful, purposeful motion that never harms
performance; Principle VII requires reduced-motion support. Centralizing variants keeps
motion consistent and avoids per-component drift.

**Alternatives considered**:
- *CSS-only animations* — adequate for simple reveals but harder to coordinate
  staggered/orchestrated sequences cleanly; constitution already sanctions Framer Motion.
- *GSAP* — powerful but heavier and unneeded for this scope; not in the sanctioned stack.

**Known preview caveat (from prior experience)**: `whileInView`/`animate` can appear
"stuck at opacity:0" inside embedded/automation browsers that report
`document.visibilityState === "hidden"`. This is a preview artifact, not a code bug — do
not "fix" it by removing animations; verify in a real visible tab.

---

## 4. Enquiry submission transport — Google Apps Script + CORS strategy

**Decision**: Submit enquiries with `fetch(endpoint, { method: 'POST', body:
JSON.stringify(payload) })` **without setting a custom `Content-Type` header**, so the
request defaults to `text/plain;charset=UTF-8` and qualifies as a CORS **"simple
request"** (no preflight `OPTIONS`). The Apps Script `doPost(e)` reads
`e.postData.contents` and `JSON.parse`s it. The Web App is deployed with "Execute as: Me"
and "Who has access: Anyone", and returns JSON via `ContentService`. Because Apps Script
serves the response from `script.googleusercontent.com` with permissive CORS, the browser
can read the JSON result, enabling a true success/error state. Provide a **`no-cors`
fallback** path: if the readable response approach fails in a given environment, resend
with `mode: 'no-cors'` and treat a resolved fetch (opaque response) as optimistic success.

**Rationale**: Avoiding a custom `Content-Type` is the reliable way to dodge the CORS
preflight that Apps Script cannot answer with proper headers. Reading the response lets
the form show genuine success vs. error (Principle II, FR-021). The fallback guarantees
the form still works even where response reading is blocked.

**Alternatives considered**:
- *POST with `Content-Type: application/json`* — triggers a preflight `OPTIONS` that Apps
  Script does not handle, causing failures; rejected.
- *`URLSearchParams` / `application/x-www-form-urlencoded`* — also simple-request safe and
  read via `e.parameter`, but nested/optional fields and future extensibility are cleaner
  as a single JSON blob in `e.postData.contents`.
- *Third-party form backends (Formspree, Web3Forms)* — extra dependency/cost and not the
  constitution-mandated Apps Script→Sheet workflow; rejected.

---

## 5. Apps Script → Google Sheet persistence

**Decision**: A standalone `apps-script/Code.gs` implements `doPost(e)`: parse JSON,
read/lazily create the header row, map fields to columns, append a row with a
server-generated `Submitted At` (ISO timestamp), default `Status = "New"` and empty
`Notes`, then return `{ ok: true }` (or `{ ok: false, error }`). Columns (in order):
**Submitted At, Name, Phone, Email, Room Type, Preferred Branch, Check-in, Check-out,
Guests, Message, Source Page, Status, Notes**. A `doGet` returns a small health JSON for
manual verification. The Sheet ID/tab name are constants at the top of the script for easy
configuration.

**Rationale**: Meets the mandated minimum columns plus the recommended extras (FR-025) and
keeps administration entirely in Sheets (FR-026). Server-side timestamp and Status default
make the owner's triage workflow immediate.

**Alternatives considered**:
- *Client-supplied timestamp* — unreliable (client clock/timezone); server time chosen.
- *Multiple sheets per branch* — unnecessary complexity for the demo; a single sheet with a
  Preferred Branch column suffices and is filterable.

---

## 6. Form handling & validation — react-hook-form + Zod

**Decision**: Use **react-hook-form** with a **Zod** schema (`lib/validation.ts`) resolved
via `@hookform/resolvers`. Phone is required and validated against a permissive
international pattern; Email is optional but format-checked when present; Check-out must be
≥ Check-in when both are supplied; Guests is a bounded positive integer. The schema is the
single source for both client validation and the typed payload shape.

**Rationale**: Declarative validation with inline error messaging satisfies FR-017/FR-018
and Principle VII (accessible, clear validation states). Sharing the Zod-inferred type with
the submit function prevents drift between UI and payload (Principle VI).

**Alternatives considered**:
- *Native HTML5 validation only* — insufficient for cross-field rules (date range) and
  consistent styled messaging.
- *Formik* — heavier, less ergonomic with modern TS inference than react-hook-form + Zod.

---

## 7. Anti-spam for a static form

**Decision**: Combine a **hidden honeypot field** (e.g., `company`/`website`, visually
hidden and `aria-hidden`, must remain empty) with a **submission time-trap** (record mount
time; reject/flag submissions faster than ~2–3 seconds). Both are evaluated client-side and
re-checked in Apps Script, which silently drops or flags suspected spam.

**Rationale**: Meets FR-022 (lightweight, login-free, no paid service, static-friendly).
Two cheap heuristics catch most naive bots without harming real users or accessibility.

**Alternatives considered**:
- *reCAPTCHA / hCaptcha* — adds third-party script weight, privacy concerns, and friction;
  kept as an optional future enhancement only.
- *Rate limiting* — not feasible without a server; the time-trap is the static-friendly
  approximation.

---

## 8. SEO implementation

**Decision**: Use the Next.js **Metadata API** (`export const metadata` / `generateMetadata`)
for per-page title, description, canonical, and Open Graph/Twitter tags, driven by helpers in
`lib/seo.ts`. Inject **JSON-LD** via a small `JsonLd` component: a site-level `Hotel`/
`LodgingBusiness` graph (name, logo, image, room types as `makesOffer`/`containsPlace`) and
per-branch `LocalBusiness`/`LodgingBusiness` with `address`, `telephone`, and `geo` where
available. Add `app/sitemap.ts` and `app/robots.ts`. Enforce a single `<h1>` per page and
descriptive `alt` on every meaningful image.

**Rationale**: Directly implements Principle IV and FR-028–FR-031; statically rendered tags
are fully crawlable. Centralizing in `lib/seo.ts` keeps metadata consistent and editable.

**Alternatives considered**:
- *next-seo* library — redundant with the App Router Metadata API; avoids an extra dep.
- *Hand-written `<head>` tags* — error-prone and inconsistent vs. the typed Metadata API.

---

## 9. Imagery — sourcing, optimization, and static export

**Decision**: Download **real, royalty-free** hospitality images (rooms, lobby, exterior,
reception, corridors, stay experience) into `public/images/**` via a repeatable
`scripts/fetch-images.mjs` (server-side fetch avoids browser ORB/CORS). Curate by relevance,
pre-resize to responsive widths, and compress (target WebP/optimized JPEG). Reference
same-origin paths through `next/image` with explicit `width`/`height` (or `fill` + sized
container) and meaningful `alt`. Because static export disables the Image Optimization API,
set `images.unoptimized: true` and ship appropriately sized assets.

**Rationale**: Implements Principle V (authentic, local, organized, replaceable) and protects
Core Web Vitals (Principle IV). Prior experience confirms same-origin local images avoid the
ORB blocking seen with hotlinked CDNs in previews and keep LCP fast.

**Sourcing notes (from prior experience)**:
- Prefer license-clean sources (e.g., Wikimedia Commons via search API + `Special:FilePath`,
  Unsplash direct image URLs) downloaded with a normal browser User-Agent; throttle to avoid
  429s and skip-existing on re-run.
- Always eyeball downloaded candidates before committing — search results can resolve to
  unexpected images. No placeholders in the final set.

**Alternatives considered**:
- *Hotlinking CDN images at runtime* — violates Principle V, risks ORB blocking and broken
  images, and hurts performance/control.
- *Keeping Next Image Optimization* — unavailable in static export; pre-optimization chosen.

---

## 10. Typography & fonts

**Decision**: Pair a **serif display** face (e.g., Cormorant Garamond / Playfair Display) for
headlines with a **clean sans** (e.g., Inter) for body, self-hosted via `next/font/google`
(no layout shift, no external request at runtime). Expose both as design tokens
(`--font-display`, `--font-body`).

**Rationale**: A refined serif/sans pairing communicates the luxury, elegant tone (Principle
I). `next/font` self-hosting preserves performance and works with static export.

**Alternatives considered**:
- *Single sans for everything* — less distinctive/premium.
- *Runtime `<link>` to Google Fonts* — extra network round-trip and potential CLS.

---

## 11. Configuration & maintainability

**Decision**: Centralize all variable content in typed `data/*.ts` modules and a single
`data/site.ts` holding brand info and the **enquiry endpoint URL** (overridable via
`NEXT_PUBLIC_ENQUIRY_ENDPOINT` for environment flexibility, with a documented default
constant). Shared types live in `lib/types.ts`.

**Rationale**: Implements Principle VI and FR-027 — the owner edits one place to change a
branch, room, contact number, or the Apps Script URL. `NEXT_PUBLIC_` exposure is acceptable
because the endpoint is public by design (constitution: enquiry URL is non-secret).

**Alternatives considered**:
- *A CMS (Sanity/Contentful)* — adds a service dependency against the static-first goal.
- *Markdown/MDX content* — heavier than needed for small structured datasets; typed TS gives
  better safety and editor support.

---

## Summary of resolved decisions

| Topic | Decision |
|-------|----------|
| Rendering | Next.js 15 App Router, `output: 'export'`, Vercel |
| Styling | Tailwind v4 tokens (v3.4 fallback), centralized design system |
| Motion | Framer Motion shared variants, reduced-motion aware |
| Enquiry transport | `fetch` POST as text/plain simple request; readable JSON + `no-cors` fallback |
| Persistence | Apps Script `doPost` → append row to Google Sheet (13 columns) |
| Forms | react-hook-form + Zod; phone mandatory; cross-field date rule |
| Anti-spam | Honeypot + submit time-trap (client + Apps Script re-check) |
| SEO | Metadata API + JSON-LD (Hotel + per-branch LocalBusiness) + sitemap/robots |
| Images | Local royalty-free assets via fetch script; `images.unoptimized` |
| Fonts | Serif display + sans body via `next/font` |
| Config | Typed `data/*.ts`; single enquiry endpoint in `data/site.ts` |

**No unresolved unknowns remain.** Proceed to Phase 1 design.
