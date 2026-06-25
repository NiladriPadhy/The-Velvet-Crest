<!--
SYNC IMPACT REPORT
==================
Version change: (unversioned template) → 1.0.0
Ratification: Initial adoption of the project constitution.

Modified principles: N/A (first ratification — all template placeholders replaced).
Added principles:
  - I. Brand-First Visual Excellence
  - II. Conversion-Focused User Journeys
  - III. Static-First, Vercel-Native Architecture
  - IV. SEO & Performance as First-Class Requirements
  - V. Authentic, High-Resolution Visual Assets
  - VI. Configuration-Driven Content & Component Reuse
  - VII. Responsive & Accessible by Default
Added sections:
  - Technology Stack & Integration Constraints
  - Development Workflow & Quality Gates
Removed sections: None.

Templates requiring updates:
  - .specify/templates/plan-template.md ✅ aligned (Constitution Check gate is
    derived dynamically from this file; no hard-coded principles to change)
  - .specify/templates/spec-template.md ✅ aligned (acceptance scenarios map to
    manual/visual QA, consistent with the no-automated-test stance)
  - .specify/templates/tasks-template.md ✅ aligned (test tasks already OPTIONAL,
    consistent with Principle VII's manual verification approach)
  - .specify/templates/checklist-template.md ✅ aligned (no changes required)
  - .specify/templates/commands/*.md ✅ no agent-specific names requiring change

Follow-up TODOs: None. All placeholders resolved; RATIFICATION_DATE set to the
date of initial adoption.
-->

# The Velvet Crest Constitution

The Velvet Crest is a static, SEO-optimized, conversion-focused luxury hotel
marketing website. It showcases the brand, presents room types, lists branches,
and channels visitors toward a single primary outcome: submitting an enquiry via
the **Book Now / Enquiry** experience. This constitution defines the
non-negotiable principles that govern how the site is designed, built, and
maintained.

## Core Principles

### I. Brand-First Visual Excellence

Every visual and interaction decision MUST reinforce The Velvet Crest identity:
luxurious, sleek, modern, trustworthy, and elegant. The site MUST present a
cohesive premium hospitality aesthetic — cinematic imagery, sophisticated
typography, tasteful animation, and clean composition — across all pages and
breakpoints. Animations MUST be subtle and purposeful; they MUST NOT distract
from content or harm performance. A consistent design system (color, type scale,
spacing, motion) MUST be defined once and reused; ad-hoc one-off styling that
diverges from the system is prohibited.

**Rationale**: The site is a luxury brand's primary storefront. Visual
inconsistency or anything that reads as "cheap" or generic directly erodes the
trust that drives enquiries.

### II. Conversion-Focused User Journeys

The site exists to generate customer enquiries. A prominent **Book Now / Enquiry**
call-to-action MUST be reachable above the fold on the home page and persistently
accessible from global navigation on every page. Every room type MUST expose a
Book Now CTA. Each branch MUST expose an enquiry CTA. The path from any page to a
submitted enquiry MUST be short and obvious. The enquiry form MUST require a phone
number as mandatory and MUST provide explicit validation, success, and error
states. Content and layout decisions MUST favor the user's path to enquiry over
decorative complexity when the two conflict.

**Rationale**: A beautiful site that does not convert fails its purpose. Every
screen should move the visitor closer to making contact.

### III. Static-First, Vercel-Native Architecture

The site MUST be a fully static, statically exportable application deployable to
Vercel with no server runtime owned by this project. There MUST be NO payment
gateway and NO online booking-engine integration. Dynamic behavior that cannot be
served statically is out of scope. The enquiry workflow MUST be implemented by
posting form data from the static site to a public Google Apps Script Web App,
which appends each submission to a Google Sheet; this is the only sanctioned
server-side dependency. New third-party or backend dependencies MUST be justified
against this principle before adoption.

**Rationale**: Static + Vercel keeps the project cheap, fast, secure, and simple
to operate, while Google Sheets gives the owner a zero-infrastructure way to
review and manage enquiries.

### IV. SEO & Performance as First-Class Requirements

SEO and performance are requirements, not enhancements. Every page MUST use
semantic HTML with a correct single-`h1` heading hierarchy, page-specific
title/meta description, Open Graph metadata, and descriptive alt text on every
meaningful image. Local-business / hotel structured data (JSON-LD) MUST be present
where appropriate, including branch/location information. Content MUST be
crawlable (server-rendered/static HTML, not hidden behind client-only rendering).
Images MUST be optimized and sized responsibly to protect Core Web Vitals; large
hero media MUST NOT block the page from becoming interactive.

**Rationale**: A marketing site that cannot be found or that loads slowly cannot
generate enquiries; discoverability and speed are core to the business outcome.

### V. Authentic, High-Resolution Visual Assets

The site MUST use real, relevant, high-resolution hospitality imagery — rooms,
lobby, exterior, reception, corridors, and stay-experience visuals. Placeholder,
lorem-style, or visibly irrelevant images are PROHIBITED in the delivered site.
Images MUST be downloaded into the project and referenced from local, same-origin
paths, organized in a clean, predictable asset structure that supports easy future
replacement. Each image MUST be verified as visually relevant before use.

**Rationale**: Authentic, premium imagery is the single strongest signal of
quality for a hotel brand; placeholders or mismatched stock undermine credibility
instantly.

### VI. Configuration-Driven Content & Component Reuse

Business-variable content — branch details (name, phone, address, map, CTA), room
types (title, description, features, occupancy, CTA), and the Google Apps Script
endpoint URL — MUST live in clearly separated, editable data/configuration, not be
hard-coded throughout markup. UI MUST be built from reusable, composable
components so that adding a branch or room, or updating the Apps Script URL,
requires editing data in one place rather than touching many files.

**Rationale**: The owner must be able to evolve branches, rooms, and the enquiry
endpoint over time without a developer reworking the layout; a clean data model
makes the demo production-credible and maintainable.

### VII. Responsive & Accessible by Default

Every page and component MUST be fully responsive and verified across mobile,
tablet, and desktop. The experience MUST remain elegant and usable at small
viewport sizes, not merely "not broken." Interactive elements — especially the
enquiry and contact forms — MUST be keyboard-accessible, use proper labels, and
communicate validation, success, and error states clearly. The enquiry form MUST
include an anti-spam-friendly structure appropriate for static hosting. Because
this project does NOT use automated test suites, responsiveness, accessibility,
and form behavior MUST be verified manually before any change is considered done.

**Rationale**: A large share of visitors arrive on mobile; an inaccessible or
broken small-screen experience loses exactly the enquiries the site is built to
capture.

## Technology Stack & Integration Constraints

The sanctioned stack is **Next.js + TypeScript + Tailwind CSS + Framer Motion**,
configured for static export and Vercel deployment. Any deviation from this stack
MUST be justified in writing as clearly superior for a luxury marketing site and
recorded in the plan before adoption.

Hard constraints:

- Static output only; no project-owned server runtime, no database.
- No payment gateway and no live booking-engine integration.
- Enquiries MUST be transmitted to a public Google Apps Script Web App that
  appends to a Google Sheet. The sheet MUST capture at minimum: Submitted At,
  Name, Phone, Email, Message, Status, Notes; and SHOULD also capture Selected
  Room Type, Preferred Branch, Check-in, Check-out, and Guests.
- The Apps Script Web App URL MUST be configurable in one place and MUST NOT be
  scattered across components.
- Secrets MUST NOT be embedded in the client; the enquiry endpoint is a public
  Apps Script URL by design and MUST be treated as public.
- Required site structure MUST cover: Home, About, Rooms, Amenities/Services,
  Gallery, Branches/Locations, Contact Us, and Book Now/Enquiry. Room inventory
  MUST clearly present **2 Bed NON AC**, **2 Bed Deluxe AC**, and **2 Bed Suite
  AC**. Dining/restaurant MUST NOT be presented as a major offering; the service
  model is **room service only**.

## Development Workflow & Quality Gates

This project intentionally does NOT mandate automated test suites; quality is
enforced through disciplined manual verification and review. Before any change is
considered complete, the author MUST verify:

1. **Brand & visual consistency** — the change adheres to the shared design system
   and reads as premium (Principle I).
2. **Conversion integrity** — Book Now / Enquiry CTAs remain prominent and
   functional; the enquiry form still validates input, requires phone, and shows
   success and error states (Principles II, VII).
3. **Static & deploy safety** — the site still builds as a static export and
   remains Vercel-deployable with no prohibited dependencies (Principle III).
4. **SEO & performance** — metadata, headings, alt text, and structured data are
   intact; images remain optimized (Principle IV).
5. **Responsiveness & accessibility** — verified at mobile, tablet, and desktop
   widths, including keyboard access for forms (Principle VII).
6. **Asset authenticity** — any new imagery is real, relevant, high-resolution,
   locally stored, and organized (Principle V).
7. **Configurability** — new branch/room/endpoint data lives in configuration, not
   hard-coded markup (Principle VI).

Changes that cannot satisfy the applicable gates MUST NOT be merged until they do.

## Governance

This constitution supersedes ad-hoc preferences and conventions for The Velvet
Crest website. When guidance conflicts, the principle stated here prevails.

- **Amendments**: Any change to a principle, constraint, or gate MUST be made by
  editing this file, accompanied by an updated Sync Impact Report and a version
  bump per the policy below. Dependent templates and guidance MUST be reviewed for
  alignment in the same change.
- **Versioning policy**: Semantic versioning applies to this document.
  - **MAJOR**: Backward-incompatible governance changes — removing or redefining a
    principle, or relaxing a hard constraint (e.g., introducing a backend or
    payment gateway).
  - **MINOR**: Adding a new principle or section, or materially expanding guidance.
  - **PATCH**: Clarifications, wording, and non-semantic refinements.
- **Compliance review**: Every change to the site MUST be checked against the
  Development Workflow & Quality Gates above. Reviewers MUST confirm the change
  does not violate the static-only, no-payment, no-booking-engine constraints and
  preserves brand, SEO, responsiveness, and the enquiry workflow.
- **Runtime guidance**: Project-specific build, structure, and command details are
  maintained in the repository's agent/runtime guidance (e.g.,
  `.github/copilot-instructions.md` and the current plan); those documents MUST
  defer to this constitution where they overlap.

**Version**: 1.0.0 | **Ratified**: 2026-06-15 | **Last Amended**: 2026-06-15
