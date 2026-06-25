---
description: "Task list for The Velvet Crest premium hotel website implementation"
---

# Tasks: The Velvet Crest — Premium Hotel Website

**Input**: Design documents from `/specs/001-hotel-website/`

**Prerequisites**: [plan.md](./plan.md) (required), [spec.md](./spec.md) (user stories),
[research.md](./research.md), [data-model.md](./data-model.md),
[contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: NOT included. Per the project constitution (v1.0.0), this project does not use
automated test suites; quality is enforced through manual verification gates. Each user
story therefore ends with a manual verification task instead of automated tests.

**Organization**: Tasks are grouped by user story so each story is independently
implementable and verifiable as an incremental, deployable slice.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story the task belongs to (US1–US5); omitted for Setup,
  Foundational, and Polish phases
- Every task includes an exact file path

## Path Conventions

Single static Next.js App Router project at the repository root (per
[plan.md](./plan.md) → Project Structure): `app/`, `components/`, `data/`, `lib/`,
`public/`, `scripts/`, `apps-script/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Next.js static-export project and the toolchain.

- [X] T001 Scaffold the Next.js 15 + TypeScript + Tailwind + ESLint app at the repository root using `create-next-app` (App Router, import alias `@/*`); confirm `app/`, `package.json`, `tsconfig.json` are created
- [X] T002 Install runtime dependencies (`framer-motion`, `react-hook-form`, `zod`, `@hookform/resolvers`, `lucide-react`) and record them in `package.json`
- [X] T003 Configure static export in `next.config.mjs` (`output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: false`)
- [X] T004 [P] Define the design-system tokens (brand colors, type scale, spacing, radii, shadows, motion durations) once in `app/globals.css` (Tailwind `@theme`, or `tailwind.config.ts` on v3.4)
- [X] T005 [P] Configure self-hosted fonts (serif display + sans body) via `next/font` in `app/fonts.ts`, exposing `--font-display` and `--font-body`
- [X] T006 [P] Create the local image downloader `scripts/fetch-images.mjs` (server-side fetch into `public/images/**`, skip-existing, throttled)
- [X] T007 [P] Create `.env.example` documenting `NEXT_PUBLIC_ENQUIRY_ENDPOINT`

**Checkpoint**: Project builds and runs an empty shell with design tokens and fonts wired.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, configuration, UI primitives, and the app shell that every
user story depends on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T008 [P] Define all shared TypeScript types (Room, Branch, Amenity, GalleryImage, NavItem, Testimonial, EnquirySubmission, SiteConfig, ImageRef) in `lib/types.ts` per [data-model.md](./data-model.md)
- [X] T009 [P] Create the global site configuration (brand, phone, `enquiryEndpoint`, `siteUrl`, default OG image, socials) in `data/site.ts`
- [X] T010 [P] Create the navigation dataset (with one `isPrimaryCta` Book Now item) in `data/navigation.ts`
- [X] T011 [P] Create shared, reduced-motion-aware Framer Motion variants (fadeInUp, staggerContainer, hoverLift) in `lib/motion.ts`
- [X] T012 [P] Create SEO helpers (`buildMetadata`, `hotelJsonLd`, `branchJsonLd`) in `lib/seo.ts`
- [X] T013 [P] Implement layout primitives `Container` and `Section` in `components/layout/Container.tsx` and `components/layout/Section.tsx`
- [X] T014 [P] Implement the `Button` primitive (primary/secondary/ghost variants, `as` link/button) in `components/ui/Button.tsx`
- [X] T015 [P] Implement `SectionHeading`, `Badge`, and `Card` primitives in `components/ui/`
- [X] T016 [P] Implement accessible form primitives `Field`, `Input`, `Select`, `Textarea` (label + error wiring, visible focus) in `components/ui/`
- [X] T017 [P] Implement the `JsonLd` injector component in `components/seo/JsonLd.tsx`
- [X] T018 Implement the responsive `Navbar` (sticky, accessible mobile menu, primary CTA slot) in `components/layout/Navbar.tsx` (uses `data/navigation.ts`, `Button`)
- [X] T019 Implement the `Footer` (contact summary, socials, nav) in `components/layout/Footer.tsx` (uses `data/site.ts`, `data/navigation.ts`)
- [X] T020 Implement the mobile-visible `FloatingBookNow` CTA in `components/layout/FloatingBookNow.tsx`
- [X] T021 Implement the root layout in `app/layout.tsx` (fonts, `Navbar`, `Footer`, `FloatingBookNow`, site-level JSON-LD, base metadata) — depends on T012, T017, T018, T019, T020
- [X] T022 [P] Implement the branded 404 page in `app/not-found.tsx`

**Checkpoint**: App shell (nav + footer + global CTA + SEO scaffolding) renders on every
route; user story implementation can now begin.

---

## Phase 3: User Story 1 - Submit an enquiry from the home page (Priority: P1) 🎯 MVP

**Goal**: A visitor lands on the home page, taps a prominent above-the-fold Book Now /
Enquiry CTA, submits a valid enquiry (phone required), sees a success state, and the
submission appears as a row in the Google Sheet.

**Independent Test** (manual): Load `/`, confirm a Book Now CTA above the fold at ~360px
and ~1280px; open the form; submit with valid name/phone/message → success state shown
and a new row appears in the connected Sheet; submitting with empty/invalid phone is
blocked with an inline message; an endpoint failure shows an error while preserving input.

- [X] T023 [P] [US1] Create the Zod enquiry schema (phone mandatory, email format when present, `checkOut ≥ checkIn`, guests range, honeypot empty) in `lib/validation.ts` per [contracts/enquiry-payload.schema.json](./contracts/enquiry-payload.schema.json)
- [X] T024 [P] [US1] Implement the Apps Script backend (`doPost` → append 13-column row, `doGet` health check, honeypot + time-trap, default `Status=New`) in `apps-script/Code.gs` per [contracts/enquiry-endpoint.md](./contracts/enquiry-endpoint.md)
- [X] T025 [US1] Implement `submitEnquiry()` transport (simple-request POST, readable JSON + `no-cors` fallback, in-flight de-dupe) in `lib/enquiry.ts` — depends on T008, T009
- [X] T026 [P] [US1] Implement the `SubmitFeedback` component (idle/submitting/success/error states) in `components/enquiry/SubmitFeedback.tsx`
- [X] T027 [US1] Implement the `EnquiryForm` (all fields, accessible validation, honeypot + `_renderedAt`, `defaultRoomType`/`defaultBranch`/`sourcePage` props) in `components/enquiry/EnquiryForm.tsx` — depends on T016, T023, T025, T026
- [X] T028 [US1] Implement the `EnquiryModal` wrapper (focus trap, ESC/overlay close) in `components/enquiry/EnquiryModal.tsx` — depends on T027
- [X] T029 [US1] Implement the enquiry route (reads `room`/`branch` deep-link params, renders `EnquiryForm`) in `app/enquiry/page.tsx` — depends on T027
- [X] T030 [P] [US1] Implement the `Hero` section (cinematic image, headline, subheading, primary CTA) in `components/sections/Hero.tsx`
- [X] T031 [P] [US1] Implement the `CTAStrip` section (closing enquiry call-to-action) in `components/sections/CTAStrip.tsx`
- [X] T032 [US1] Implement the home page with `Hero` (above-the-fold Book Now) and `CTAStrip` in `app/page.tsx` — depends on T030, T031
- [X] T033 [US1] Wire the `Navbar` CTA and `FloatingBookNow` to open the `EnquiryModal` in `components/layout/Navbar.tsx` and `components/layout/FloatingBookNow.tsx` — depends on T028
- [X] T034 [US1] Add home-page metadata and site `Hotel`/`LodgingBusiness` JSON-LD in `app/page.tsx` — depends on T012, T017
- [X] T035 [US1] Download hero imagery into `public/images/hero/` via `scripts/fetch-images.mjs` and reference it (descriptive `alt`) in `components/sections/Hero.tsx`
- [X] T036 [US1] Manual verification of US1 per the Independent Test above (submission → Sheet row, validation, error state, above-fold CTA at 360/1280)

**Checkpoint**: MVP — the home page captures enquiries end-to-end into the Google Sheet.

---

## Phase 4: User Story 2 - Explore room types and enquire for a specific room (Priority: P2)

**Goal**: A guest browses the three room types (2 Bed NON AC, 2 Bed Deluxe AC, 2 Bed
Suite AC) with premium descriptions, feature badges, occupancy, and imagery, and taps a
room's Book Now to open the enquiry form with that room pre-selected.

**Independent Test** (manual): Open `/rooms`; confirm exactly three room types render with
title, description, badges, occupancy, image, and Book Now; click a room's Book Now → the
enquiry form opens with that room pre-selected; confirm no dining/restaurant emphasis.

- [X] T037 [P] [US2] Create the rooms dataset (exactly 3 rooms: non-ac, deluxe-ac, suite-ac; unique slugs, features, occupancy) in `data/rooms.ts` per [data-model.md](./data-model.md)
- [X] T038 [US2] Download room imagery into `public/images/rooms/` via `scripts/fetch-images.mjs` and wire paths into `data/rooms.ts`
- [X] T039 [P] [US2] Implement `RoomCard` (badges, occupancy, `onBookNow(room)`) in `components/rooms/RoomCard.tsx`
- [X] T040 [US2] Implement the `RoomShowcase` section (renders all rooms) in `components/sections/RoomShowcase.tsx` — depends on T039
- [X] T041 [US2] Implement the rooms page in `app/rooms/page.tsx` — depends on T037, T040
- [X] T042 [US2] Implement the optional room detail page with `generateStaticParams` in `app/rooms/[slug]/page.tsx` — depends on T037
- [X] T043 [US2] Wire `RoomCard` Book Now to open `EnquiryModal` with `defaultRoomType` pre-selected in `components/rooms/RoomCard.tsx` — depends on T028, T039
- [X] T044 [US2] Add the `RoomShowcase` preview to the home page in `app/page.tsx` — depends on T040
- [X] T045 [P] [US2] Add rooms and room-detail metadata (per-room title/description) in `app/rooms/page.tsx` and `app/rooms/[slug]/page.tsx`
- [X] T046 [US2] Manual verification of US2 per the Independent Test above (3 rooms, pre-selection, room-service framing)

**Checkpoint**: Rooms are explorable and route qualified, room-specific enquiries.

---

## Phase 5: User Story 3 - Browse branches and enquire for a chosen location (Priority: P3)

**Goal**: A guest reviews multiple branches (name, phone, address, map) and taps a
branch's enquiry CTA to open the form with that branch pre-selected.

**Independent Test** (manual): Open `/branches`; confirm multiple branches render with
name, phone, address, map link/embed, and an enquiry CTA; tapping a branch CTA opens the
form with that branch pre-selected; on mobile, tapping a phone number initiates a call.

- [X] T047 [P] [US3] Create the branches dataset (~3 demo branches with phone, structured address, mapLink, optional geo/embed) in `data/branches.ts` per [data-model.md](./data-model.md)
- [X] T048 [US3] Download branch/exterior imagery into `public/images/branches/` via `scripts/fetch-images.mjs` and wire paths into `data/branches.ts`
- [X] T049 [P] [US3] Implement the `MapBlock` component (embedded map or map-link fallback) in `components/branches/MapBlock.tsx`
- [X] T050 [US3] Implement `BranchCard` (`tel:` click-to-call, address, `onEnquire(branch)`) in `components/branches/BranchCard.tsx`
- [X] T051 [US3] Implement the `BranchList` section in `components/sections/BranchList.tsx` — depends on T050
- [X] T052 [US3] Implement the branches page in `app/branches/page.tsx` — depends on T047, T051
- [X] T053 [US3] Wire `BranchCard` enquiry CTA to open `EnquiryModal` with `defaultBranch` pre-selected in `components/branches/BranchCard.tsx` — depends on T028, T050
- [X] T054 [US3] Add per-branch `LocalBusiness` JSON-LD to `app/branches/page.tsx` — depends on T012, T017, T047
- [X] T055 [US3] Add the `BranchList` preview to the home page in `app/page.tsx` — depends on T051
- [X] T056 [P] [US3] Add branches metadata in `app/branches/page.tsx`
- [X] T057 [US3] Manual verification of US3 per the Independent Test above (branches, map, click-to-call, pre-selection)

**Checkpoint**: Branch browsing routes location-specific enquiries with local SEO data.

---

## Phase 6: User Story 4 - Build trust through About, Services, and Gallery (Priority: P4)

**Goal**: A guest reads the brand story, reviews room-service-appropriate benefits, and
browses a gallery of real hospitality imagery to build confidence before enquiring.

**Independent Test** (manual): Visit `/about`, `/amenities`, `/gallery`; confirm the About
copy centers on premium room stays and room service, the services list contains
stay-relevant benefits (no restaurant-as-main-offering), and the gallery shows relevant
high-resolution images each with descriptive alt text and zero placeholders.

- [X] T058 [P] [US4] Create the amenities dataset (room-service-appropriate benefits with lucide icons) in `data/amenities.ts`
- [X] T059 [P] [US4] Create the gallery dataset (src, alt, category, intrinsic width/height) in `data/gallery.ts`
- [X] T060 [P] [US4] Create the testimonials dataset in `data/testimonials.ts`
- [X] T061 [US4] Download about and gallery imagery into `public/images/about/` and `public/images/gallery/` via `scripts/fetch-images.mjs` and wire paths into `data/gallery.ts`
- [X] T062 [P] [US4] Implement the `AmenitiesGrid` section in `components/sections/AmenitiesGrid.tsx`
- [X] T063 [P] [US4] Implement the `AboutIntro` section in `components/sections/AboutIntro.tsx`
- [X] T064 [P] [US4] Implement the `Testimonials` section in `components/sections/Testimonials.tsx`
- [X] T065 [US4] Implement `GalleryItem` and `Lightbox` in `components/gallery/GalleryItem.tsx` and `components/gallery/Lightbox.tsx` — depends on T059
- [X] T066 [US4] Implement the `GalleryGrid` section in `components/sections/GalleryGrid.tsx` — depends on T065
- [X] T067 [US4] Implement the about page in `app/about/page.tsx` — depends on T063
- [X] T068 [US4] Implement the amenities page in `app/amenities/page.tsx` — depends on T058, T062
- [X] T069 [US4] Implement the gallery page in `app/gallery/page.tsx` — depends on T059, T066
- [X] T070 [US4] Add About, Amenities, Gallery, and Testimonials previews to the home page in `app/page.tsx` — depends on T062, T063, T064, T066
- [X] T071 [P] [US4] Add about/amenities/gallery metadata in their respective `app/*/page.tsx` files
- [X] T072 [US4] Manual verification of US4 per the Independent Test above (room-service framing, alt text, no placeholders)

**Checkpoint**: Trust content is live and reinforces the enquiry conversion path.

---

## Phase 7: User Story 5 - Contact the hotel directly (Priority: P5)

**Goal**: A guest who prefers direct contact finds phone numbers, addresses, map access, a
contact form, and trust signals on the Contact page; the form records to the Sheet like
the enquiry form.

**Independent Test** (manual): Open `/contact`; confirm a contact/enquiry form, branch
phones and addresses, map access, and trust signals are present; submit a valid message
with phone → success state and a new row in the Sheet.

- [X] T073 [US5] Implement the contact page (reuse `EnquiryForm`, render branch contact details, `MapBlock`, and trust signals) in `app/contact/page.tsx` — depends on T027, T047, T049
- [X] T074 [US5] Add contact-page metadata and `LocalBusiness`/`Organization` JSON-LD in `app/contact/page.tsx` — depends on T012, T017
- [X] T075 [US5] Manual verification of US5 per the Independent Test above (form → Sheet, branch details, map, trust signals)

**Checkpoint**: All five user stories are independently functional.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Site-wide SEO, performance, accessibility, responsiveness, and
deploy-readiness across all stories.

- [X] T076 [P] Implement the static sitemap in `app/sitemap.ts` covering all routes
- [X] T077 [P] Implement crawl directives in `app/robots.ts`
- [X] T078 [P] Add optional security headers (X-Content-Type-Options, X-Frame-Options, Referrer-Policy) in `vercel.json`
- [X] T079 Optimize and responsively size all images under `public/images/**` (compression, appropriate widths) to protect Core Web Vitals
- [X] T080 Accessibility pass across all pages (keyboard navigation, labels, visible focus, `prefers-reduced-motion`) in `app/**` and `components/**`
- [X] T081 Responsive QA at 360 / 768 / 1280 (no horizontal overflow, working mobile menu) across all pages in `app/**`
- [X] T082 SEO validation across all pages (unique title/description, single `<h1>`, OG tags, valid JSON-LD) in `app/**`
- [X] T083 Run Lighthouse (mid-tier mobile) and ensure ≥ 90 in Performance, SEO, Accessibility, and Best Practices
- [X] T084 Run the static export build (`npm run build` → `./out`), preview with `npx serve out`, and fix any export errors
- [X] T085 Execute the [quickstart.md](./quickstart.md) verification checklist end-to-end
- [X] T086 Verify Vercel deploy-readiness (env `NEXT_PUBLIC_ENQUIRY_ENDPOINT`, `images.unoptimized`, static output) and document the deploy steps

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Setup — **BLOCKS all user stories**.
- **User Stories (Phases 3–7)**: All depend on Foundational. US1 is the MVP. US2–US5 each
  depend on the shared `EnquiryModal` from US1 (T028) for their pre-selection wiring, but
  their content/pages are otherwise independent and independently verifiable.
- **Polish (Phase 8)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **US1 (P1)**: Foundational only. Delivers the enquiry pipeline (form, transport, Apps
  Script, modal) reused by later stories.
- **US2 (P2)**: Foundational + the `EnquiryModal` (T028) for room pre-selection.
- **US3 (P3)**: Foundational + the `EnquiryModal` (T028) for branch pre-selection.
- **US4 (P4)**: Foundational only (trust content; no enquiry wiring required).
- **US5 (P5)**: Foundational + `EnquiryForm` (T027) and branch data (T047) from US3.

### Within Each User Story

- Data and standalone components (marked [P]) first → composed sections → pages →
  cross-wiring (modal pre-selection, home previews) → metadata/JSON-LD → manual
  verification last.

### Parallel Opportunities

- All Setup tasks marked [P] (T004–T007) can run together after T001–T003.
- All Foundational [P] tasks (T008–T017, T022) can run together; T018–T021 follow once
  their inputs exist.
- Once Foundational completes, **US4 can be built in parallel with US1** (it needs no
  enquiry wiring). US2, US3, and US5 need T028/T027 from US1 first, then can proceed in
  parallel with each other.
- Within a story, [P]-marked data and component tasks touch different files and can run
  together.

---

## Parallel Example: User Story 1

```text
# After Foundational, launch the independent US1 building blocks together:
Task: T023 Create Zod enquiry schema in lib/validation.ts
Task: T024 Implement Apps Script backend in apps-script/Code.gs
Task: T026 Implement SubmitFeedback in components/enquiry/SubmitFeedback.tsx
Task: T030 Implement Hero section in components/sections/Hero.tsx
Task: T031 Implement CTAStrip section in components/sections/CTAStrip.tsx

# Then converge: T025 (transport) → T027 (EnquiryForm) → T028 (EnquiryModal)
# → T029/T032 (routes) → T033/T034/T035 (wiring, SEO, images) → T036 (verify).
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational — blocks everything).
2. Complete Phase 3 (US1).
3. **STOP and VALIDATE** with T036: submit an enquiry and confirm the Sheet row, validation,
   and error handling.
4. Deploy the MVP — a premium home page that captures enquiries.

### Incremental Delivery

1. Setup + Foundational → app shell ready.
2. US1 → enquiry capture → deploy (MVP).
3. US2 → rooms + room-specific enquiry → deploy.
4. US3 → branches + location enquiry → deploy.
5. US4 → About/Services/Gallery trust content → deploy.
6. US5 → Contact page → deploy.
7. Polish → SEO/perf/a11y/responsive QA → final deploy.

### Parallel Team Strategy

1. Build Setup + Foundational together.
2. After Foundational: Developer A takes US1 (the enquiry pipeline) while Developer B
   starts US4 (independent trust content).
3. Once US1's `EnquiryModal` (T028) lands, Developers can pick up US2, US3, and US5 in
   parallel.
4. Reconvene for Phase 8 polish.

---

## Summary

- **Total tasks**: 86 (T001–T086)
- **Setup**: 7 · **Foundational**: 15 · **US1 (P1, MVP)**: 14 · **US2 (P2)**: 10 ·
  **US3 (P3)**: 11 · **US4 (P4)**: 15 · **US5 (P5)**: 3 · **Polish**: 11
- **Suggested MVP scope**: Phases 1–3 (Setup + Foundational + US1).
- **Tests**: none (manual verification per constitution) — each story ends with a manual
  verification task (T036, T046, T057, T072, T075) plus the Phase 8 QA gates.
