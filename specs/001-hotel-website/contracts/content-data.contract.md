# Contract: Content Data Modules & Component Interfaces

**Status**: Design contract for Phase 1 | **Plan**: [../plan.md](../plan.md)

Because the site is static and configuration-driven (constitution Principle VI), the
project's primary internal "interfaces" are (a) the typed `data/*.ts` content modules and
(b) the reusable component prop contracts. This document fixes those interfaces so the
implementation and any future content edits stay consistent. Types reference
[../data-model.md](../data-model.md).

---

## 1. Data module exports (`data/`)

Each module exports a typed, immutable dataset. These are the **single source of truth**;
no component may hard-code business content (FR-027).

| Module | Export | Type | Notes |
|--------|--------|------|-------|
| `data/site.ts` | `siteConfig` | `SiteConfig` | Brand, phone, `enquiryEndpoint`, `siteUrl`, OG image, socials |
| `data/rooms.ts` | `rooms` | `Room[]` | Exactly 3 entries (non-ac, deluxe-ac, suite-ac) |
| `data/branches.ts` | `branches` | `Branch[]` | ≥ 2 (demo: 3); each with phone/address/mapLink |
| `data/amenities.ts` | `amenities` | `Amenity[]` | Room-service-appropriate only |
| `data/gallery.ts` | `gallery` | `GalleryImage[]` | Each with non-empty `alt`, intrinsic w/h |
| `data/navigation.ts` | `mainNav` | `NavItem[]` | Includes the primary Book Now CTA item |
| `data/testimonials.ts` | `testimonials` | `Testimonial[]` | Optional trust content |

**Invariants** (must hold for a valid build):

- `rooms` contains exactly the three required `name`s; each `slug` is unique.
- Every `Room.images[0]`, `Branch.image`, and `GalleryImage.src` resolves to an existing
  file under `public/images/**` (no missing/placeholder assets — FR-032, Principle V).
- Every image-bearing record has non-empty `alt` text (FR-030).
- `siteConfig.enquiryEndpoint` is defined in exactly one place.
- `mainNav` has exactly one item with `isPrimaryCta: true`.

---

## 2. Library interfaces (`lib/`)

### `lib/enquiry.ts`

```ts
type EnquiryResult = { ok: true } | { ok: false; error: string };
export function submitEnquiry(payload: EnquirySubmission): Promise<EnquiryResult>;
```

Behavior fixed by [enquiry-endpoint.md](./enquiry-endpoint.md) §4 (simple-request POST,
readable JSON, `no-cors` fallback, in-flight de-dupe).

### `lib/validation.ts`

```ts
export const enquirySchema: ZodType<EnquirySubmission>; // phone required; checkOut >= checkIn; honeypot empty
export type EnquiryInput = z.infer<typeof enquirySchema>;
```

### `lib/seo.ts`

```ts
export function buildMetadata(input: Partial<SeoMetadata> & { title: string; description: string }): Metadata;
export function hotelJsonLd(): object;          // site-level Hotel/LodgingBusiness
export function branchJsonLd(branch: Branch): object; // per-branch LocalBusiness
```

### `lib/motion.ts`

```ts
export const fadeInUp, staggerContainer, hoverLift /* etc. */: Variants;
// All reveal helpers must respect prefers-reduced-motion at call sites.
```

---

## 3. Reusable component inventory & prop contracts

Components are presentational and receive data via props (no fetching). Required set
(Principle I/VI — reuse + consistency):

### Layout

| Component | Key props | Responsibility |
|-----------|-----------|----------------|
| `Navbar` | `nav: NavItem[]` | Sticky responsive nav; collapses to accessible mobile menu; renders primary CTA |
| `Footer` | `site: SiteConfig; nav: NavItem[]` | Contact summary, socials, legal, nav |
| `FloatingBookNow` | `onOpen?: () => void` | Mobile-visible persistent enquiry CTA |
| `Container` | `children` | Max-width content wrapper |
| `Section` | `id?, className?, children` | Vertical rhythm + scroll-reveal wrapper |

### UI primitives

| Component | Key props |
|-----------|-----------|
| `Button` | `variant: 'primary' \| 'secondary' \| 'ghost'; size?; as?: 'a' \| 'button'; href?` |
| `SectionHeading` | `eyebrow?: string; title: string; description?: string; align?` |
| `Badge` | `children` (feature badge) |
| `Card` | `children; interactive?: boolean` |
| `Field` | `label; htmlFor; error?; required?; children` (a11y label + error wiring) |
| `Input` / `Select` / `Textarea` | standard form props + `error?` |

### Sections & domain components

| Component | Key props | Maps to FR |
|-----------|-----------|-----------|
| `Hero` | `title; subtitle; image: ImageRef; primaryCta` | FR-005 |
| `RoomShowcase` | `rooms: Room[]` | FR-008/009 |
| `RoomCard` | `room: Room; onBookNow(room)` | FR-009/010 |
| `AmenitiesGrid` | `amenities: Amenity[]` | FR-011 |
| `GalleryGrid` | `images: GalleryImage[]` | FR-012 |
| `GalleryItem` / `Lightbox` | `image: GalleryImage` / `images, index` | FR-012 |
| `BranchList` | `branches: Branch[]` | FR-013 |
| `BranchCard` | `branch: Branch; onEnquire(branch)` | FR-013/014 |
| `MapBlock` | `branch: Branch` | FR-013 |
| `CTAStrip` | `heading; ctaLabel; onClick` | FR-003 |
| `AboutIntro` | `content` | FR-007 |
| `Testimonials` | `items: Testimonial[]` | trust |
| `EnquiryForm` | `defaultRoomType?; defaultBranch?; sourcePage?; onSuccess?` | FR-016–024 |
| `EnquiryModal` | `open; onClose; ...EnquiryForm props` | FR-024 |
| `SubmitFeedback` | `state: 'idle' \| 'submitting' \| 'success' \| 'error'; error?` | FR-021 |
| `JsonLd` | `data: object` | FR-029 |

**Pre-selection contract**: `RoomCard.onBookNow` and `BranchCard.onEnquire` open the
enquiry experience (modal or `/enquiry`) with `defaultRoomType` / `defaultBranch`
populated (FR-024).

---

## 4. Route contract (`app/`)

| Route | Page | Required content (FR) |
|-------|------|-----------------------|
| `/` | Home | Hero + previews of rooms, amenities, branches, gallery, testimonials, closing CTA (FR-005/006) |
| `/about` | About | Brand story; room-service framing (FR-007) |
| `/rooms` | Rooms | All 3 room types with badges + Book Now (FR-008/009/010) |
| `/rooms/[slug]` | Room detail (optional) | `generateStaticParams` from `rooms` |
| `/amenities` | Amenities | Service list (FR-011) |
| `/gallery` | Gallery | Image grid (FR-012) |
| `/branches` | Branches | All branches with map + enquiry CTA (FR-013/014) |
| `/contact` | Contact | Form + branch details + map + trust (FR-015) |
| `/enquiry` | Enquiry | Full enquiry form, deep-link params for room/branch (FR-016–024) |
| `sitemap.ts` / `robots.ts` | — | Crawl guidance (FR-031) |
| `not-found.tsx` | 404 | Branded fallback |

Every route exports page-specific `metadata` and renders a single `<h1>` (FR-028).
