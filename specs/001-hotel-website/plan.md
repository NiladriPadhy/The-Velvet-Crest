# Implementation Plan: The Velvet Crest — Premium Hotel Website

**Branch**: `001-hotel-website` | **Date**: 2026-06-15 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-hotel-website/spec.md`

## Summary

Build a static, SEO-optimized, conversion-focused luxury hotel marketing website for
**The Velvet Crest** that showcases the brand, presents three room types (2 Bed NON
AC, 2 Bed Deluxe AC, 2 Bed Suite AC), lists multiple branches, and drives every
visitor toward submitting a **Book Now / Enquiry** form. Enquiries are transmitted
from the static Vercel-hosted site to a public Google Apps Script Web App that appends
each submission as a row to a Google Sheet the owner manages — the only sanctioned
server-side dependency.

**Technical approach**: A single Next.js 15 (App Router) project in TypeScript,
configured for **fully static export** (`output: 'export'`) and deployed to Vercel.
Styling and the design system use Tailwind CSS (design tokens defined once); premium
motion uses Framer Motion with `prefers-reduced-motion` support; forms use
react-hook-form + Zod. All business-variable content (rooms, branches, amenities,
gallery, navigation, contact details, and the enquiry endpoint URL) lives in typed
`data/` modules so the owner edits one place. Real, high-resolution hospitality images
are downloaded locally into `public/images/` via a repeatable script and referenced
same-origin. SEO is delivered through the Next.js Metadata API, JSON-LD
(Hotel/LodgingBusiness + per-branch LocalBusiness), `sitemap.ts`, and `robots.ts`.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20 LTS (build/tooling). React 19.

**Primary Dependencies**: Next.js 15 (App Router, `output: 'export'`); React 19;
Tailwind CSS v4 (design tokens via CSS-first `@theme`; fallback to v3.4 if toolchain
issues arise — see research.md); Framer Motion (`framer-motion`/`motion` 11+);
react-hook-form + Zod + `@hookform/resolvers`; `lucide-react` (icons); `next/font`
(self-hosted Google fonts: a serif display face + a clean sans body face).

**Storage**: No project-owned database or server. Site content is static, sourced from
typed `data/*.ts` modules. Enquiry submissions are POSTed to a public Google Apps
Script Web App which appends rows to a Google Sheet (owner-managed). Demo images are
stored locally under `public/images/`.

**Testing**: No automated test suites (per constitution — manual verification model).
Quality gates enforced via `next build` (must produce a clean static export),
`next lint`/ESLint, TypeScript `tsc --noEmit`, and manual + Lighthouse verification of
responsiveness, accessibility, SEO, and the enquiry flow across breakpoints.

**Target Platform**: Static HTML/CSS/JS hosted on Vercel; modern evergreen browsers,
mobile-first (≈360px → ≈1280px+). Click-to-call on mobile for branch phone numbers.

**Project Type**: Single static web application (Next.js App Router). No separate
backend or mobile targets.

**Performance Goals**: Lighthouse ≥ 90 in Performance, SEO, Accessibility, and Best
Practices on a mid-tier mobile profile (SC-007); LCP < 2.5s, CLS < 0.1; hero media must
not block interactivity; animations respect `prefers-reduced-motion`.

**Constraints**: Fully static export only — no project-owned server runtime, no
database, no payment gateway, no live booking engine. `images.unoptimized: true`
(required by static export; images pre-sized/compressed at build-prep time). Single
configurable enquiry endpoint URL. Phone is the only mandatory enquiry field.
Lightweight anti-spam (honeypot + submit time-trap), no login/paid service. Real,
relevant, locally-stored imagery only — zero placeholders in the delivered site.

**Scale/Scope**: ~8 primary routes (Home, About, Rooms, Amenities, Gallery, Branches,
Contact, Enquiry) plus optional per-room detail routes; 3 room types; ~3 demo branches;
~9 amenities; ~12 gallery images; ~3 testimonials; ~13–16 reusable components; one
enquiry form reused as a route and a modal.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution v1.0.0. Each principle is mapped to a concrete design decision and gate.

| # | Principle | How the plan satisfies it | Gate |
|---|-----------|---------------------------|------|
| I | Brand-First Visual Excellence | Design tokens (color/type/spacing/motion) defined once in Tailwind theme + `lib/motion.ts`; reusable component library; no ad-hoc styling | PASS |
| II | Conversion-Focused User Journeys | Persistent navbar CTA + mobile FloatingBookNow; Book Now on every room and branch; `EnquiryForm` requires phone and exposes validation/success/error states; deep-link pre-selects room/branch | PASS |
| III | Static-First, Vercel-Native | `next.config.mjs` `output: 'export'`; no server/runtime/DB; enquiry via public Apps Script only; no payment/booking-engine deps | PASS |
| IV | SEO & Performance First-Class | Per-page Metadata API (title/description/OG); JSON-LD Hotel + per-branch LocalBusiness; `sitemap.ts`/`robots.ts`; semantic single-`h1` per page; local optimized images with alt text | PASS |
| V | Authentic High-Res Assets | `scripts/fetch-images.mjs` downloads royalty-free hospitality images into organized `public/images/**`; verified relevant; no placeholders | PASS |
| VI | Config-Driven Content & Reuse | All variable content in typed `data/*.ts`; enquiry endpoint in `data/site.ts` (single source); composable components | PASS |
| VII | Responsive & Accessible by Default | Tailwind mobile-first responsive; labeled keyboard-accessible fields with visible focus; reduced-motion handling; manual cross-breakpoint QA | PASS |

**Technology Stack & Integration Constraints**: Stack matches the sanctioned
Next.js + TypeScript + Tailwind + Framer Motion exactly — no deviation requiring
justification. Hard constraints (static-only, no payment, no booking engine, Apps
Script→Sheet enquiry with the mandated columns, single configurable endpoint, no client
secrets, required site structure, room-service-only) are all reflected above and in the
Project Structure.

**Result**: PASS — no violations. Complexity Tracking is intentionally empty.

## Project Structure

### Documentation (this feature)

```text
specs/001-hotel-website/
├── plan.md              # This file (/speckit.plan command output)
├── spec.md              # Feature specification (/speckit.specify)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   ├── enquiry-endpoint.md   # Apps Script Web App request/response contract
│   ├── enquiry-payload.schema.json  # JSON Schema for the POST payload
│   └── content-data.contract.md     # TypeScript data-module shapes (rooms/branches/etc.)
└── checklists/
    └── requirements.md  # Spec quality checklist (/speckit.specify)
```

### Source Code (repository root)

```text
the-velvet-crest/                 # repository root
├── app/                          # Next.js App Router routes (static-exported)
│   ├── layout.tsx                # Root layout: fonts, Navbar, Footer, global JSON-LD
│   ├── page.tsx                  # Home (hero + all section previews)
│   ├── globals.css               # Tailwind entry + design tokens (@theme)
│   ├── sitemap.ts                # Static sitemap
│   ├── robots.ts                 # robots directives
│   ├── not-found.tsx             # Branded 404
│   ├── about/page.tsx
│   ├── rooms/page.tsx            # All three room types
│   ├── rooms/[slug]/page.tsx     # Optional room detail (generateStaticParams)
│   ├── amenities/page.tsx
│   ├── gallery/page.tsx
│   ├── branches/page.tsx
│   ├── contact/page.tsx
│   └── enquiry/page.tsx          # Book Now / Enquiry route (also reachable as modal)
├── components/
│   ├── layout/                   # Navbar, Footer, FloatingBookNow, Container, Section
│   ├── ui/                       # Button, SectionHeading, Badge, Card, Input, Select, Textarea, Field
│   ├── sections/                 # Hero, RoomShowcase, AmenitiesGrid, BranchList, GalleryGrid, CTAStrip, AboutIntro, Testimonials
│   ├── rooms/                    # RoomCard
│   ├── branches/                 # BranchCard, MapBlock
│   ├── gallery/                  # GalleryItem, Lightbox
│   ├── enquiry/                  # EnquiryForm, EnquiryModal, FormField, SubmitFeedback
│   └── seo/                      # JsonLd
├── data/                         # Configuration-driven content (single source of truth)
│   ├── site.ts                   # SiteConfig: brand, phone, enquiry endpoint URL, OG image, socials
│   ├── rooms.ts                  # Room[]
│   ├── branches.ts               # Branch[]
│   ├── amenities.ts              # Amenity[]
│   ├── gallery.ts                # GalleryImage[]
│   ├── navigation.ts             # NavItem[]
│   └── testimonials.ts           # Testimonial[]
├── lib/
│   ├── types.ts                  # Shared TS types for all data models
│   ├── enquiry.ts                # submitEnquiry(): POST to Apps Script (CORS-safe)
│   ├── validation.ts             # Zod enquiry schema (phone mandatory)
│   ├── seo.ts                    # Metadata builders + JSON-LD generators
│   └── motion.ts                 # Shared Framer Motion variants (reduced-motion aware)
├── public/
│   ├── images/                   # Real downloaded hospitality imagery
│   │   ├── hero/  rooms/  branches/  gallery/  about/  brand/
│   └── favicon.ico
├── scripts/
│   └── fetch-images.mjs          # Downloads royalty-free demo images into public/images/**
├── apps-script/
│   └── Code.gs                   # Google Apps Script: doPost → append row to Sheet
├── .env.example                  # NEXT_PUBLIC_ENQUIRY_ENDPOINT (optional override)
├── next.config.mjs               # output: 'export', images.unoptimized: true
├── tailwind.config.ts            # (v3 path) design tokens; or @theme in globals.css (v4)
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── vercel.json                   # Optional security headers / caching
```

**Structure Decision**: Single Next.js App Router project at the repository root
(static-exported), not a multi-package or frontend/backend split — there is no
project-owned backend (Principle III). Routes map 1:1 to the required site structure
for crawlable, SEO-friendly multipage delivery (Principle IV); the home page composes
section previews. Reusable UI lives in `components/`, all variable content in typed
`data/` modules (Principle VI), shared logic in `lib/`, and the lone server-side piece
(the enquiry sink) is the standalone `apps-script/Code.gs` deployed separately by the
owner. This layout directly realizes the configurability, reuse, and static-delivery
principles.

## Complexity Tracking

> No constitution violations — this section is intentionally empty.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| _(none)_  | —          | —                                    |
