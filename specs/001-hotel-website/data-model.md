# Phase 1 Data Model: The Velvet Crest — Premium Hotel Website

**Date**: 2026-06-15 | **Branch**: `001-hotel-website` | **Plan**: [plan.md](./plan.md)

This document defines the structured content models that drive the site. All models are
implemented as **typed TypeScript** in `lib/types.ts` and populated in `data/*.ts`
(Principle VI — configuration-driven, single source of truth). The TypeScript shapes
shown here are the authoritative contract for the `data/` modules; the
runtime/transport contract for enquiries lives in [contracts/](./contracts/).

Field legend: **req** = required, **opt** = optional.

---

## 1. Room

Represents one bookable room category. Exactly three instances exist.

| Field | Type | Req/Opt | Notes / Validation |
|-------|------|---------|--------------------|
| `id` | `RoomId` (`'non-ac' \| 'deluxe-ac' \| 'suite-ac'`) | req | Stable key; used for pre-selection deep-links |
| `slug` | `string` | req | URL segment for `rooms/[slug]`; kebab-case, unique |
| `name` | `string` | req | One of: `2 Bed NON AC`, `2 Bed Deluxe AC`, `2 Bed Suite AC` |
| `tier` | `string` | req | Positioning label, e.g. "Comfortable Essentials" |
| `shortDescription` | `string` | req | 1–2 sentence premium summary for cards |
| `longDescription` | `string` | req | Paragraph(s) for room detail/section |
| `features` | `string[]` | req | Feature badges (e.g., "Air Conditioning", "Free Wi-Fi", "Room Service") |
| `occupancy` | `{ guests: number; beds: number }` | req | `guests ≥ 1`, `beds ≥ 1` |
| `pricePositioning` | `string` | opt | Qualitative only (e.g., "Best value") — **no payment/price transactions** |
| `images` | `ImageRef[]` | req | ≥1; first is the primary/card image |
| `ctaLabel` | `string` | opt | Defaults to "Book Now" |
| `featured` | `boolean` | opt | Highlight on home preview |

**Relationships**: A Room is referenced by `EnquirySubmission.roomType` (by `name`).
Room images reference local files under `public/images/rooms/`.

**Content rule**: Descriptions and features MUST emphasize room comfort and room service
and MUST NOT present dining/restaurant as a feature (Principle / spec FR-007, FR-011).

---

## 2. Branch

Represents one hotel location. Multiple instances (demo: ~3).

| Field | Type | Req/Opt | Notes / Validation |
|-------|------|---------|--------------------|
| `id` | `string` | req | Stable kebab-case key; used for pre-selection |
| `name` | `string` | req | Branch display name |
| `phone` | `string` | req | E.164 or local display; rendered as click-to-call `tel:` |
| `whatsapp` | `string` | opt | Optional WhatsApp number |
| `email` | `string` | opt | Branch email |
| `address` | `{ line1: string; line2?: string; city: string; state?: string; postalCode?: string; country: string }` | req | Structured for display + JSON-LD `PostalAddress` |
| `geo` | `{ lat: number; lng: number }` | opt | For JSON-LD `geo` + map embed |
| `mapEmbedUrl` | `string` | opt | Embedded map iframe URL |
| `mapLink` | `string` | req | External map link (fallback satisfies map requirement) |
| `image` | `ImageRef` | opt | Exterior/branch image under `public/images/branches/` |
| `hours` | `string` | opt | e.g., "Front desk: 24×7" |
| `ctaLabel` | `string` | opt | Defaults to "Enquire" |

**Relationships**: Referenced by `EnquirySubmission.preferredBranch` (by `name`). Drives
per-branch `LocalBusiness` JSON-LD.

---

## 3. Amenity (Service)

A stay benefit. Room-service-appropriate only (spec FR-011).

| Field | Type | Req/Opt | Notes |
|-------|------|---------|-------|
| `id` | `string` | req | Stable key |
| `title` | `string` | req | e.g., "Room Service", "Housekeeping", "Free Parking" |
| `description` | `string` | req | Short supporting line |
| `icon` | `string` | req | `lucide-react` icon name |
| `featured` | `boolean` | opt | Show on home preview |

**Content rule**: No restaurant/dining-as-main-offering items.

---

## 4. GalleryImage

A curated visual for the Gallery grid.

| Field | Type | Req/Opt | Notes / Validation |
|-------|------|---------|--------------------|
| `id` | `string` | req | Stable key |
| `src` | `string` | req | Local path under `public/images/gallery/` |
| `alt` | `string` | req | Descriptive, non-empty (SEO + a11y, FR-030) |
| `category` | `GalleryCategory` (`'room' \| 'lobby' \| 'exterior' \| 'reception' \| 'corridor' \| 'experience'`) | req | For optional filtering |
| `width` | `number` | req | Intrinsic px width (prevents CLS) |
| `height` | `number` | req | Intrinsic px height |
| `featured` | `boolean` | opt | Show on home preview |

---

## 5. NavItem

A navigation entry.

| Field | Type | Req/Opt | Notes |
|-------|------|---------|-------|
| `label` | `string` | req | Menu text |
| `href` | `string` | req | Route (e.g., `/rooms`) or hash |
| `isPrimaryCta` | `boolean` | opt | Marks the Book Now/Enquiry CTA |
| `external` | `boolean` | opt | Open in new tab if true |

---

## 6. Testimonial / Trust Item (optional)

| Field | Type | Req/Opt | Notes |
|-------|------|---------|-------|
| `id` | `string` | req | Stable key |
| `quote` | `string` | req | Guest quote (demo content) |
| `author` | `string` | req | Guest name |
| `location` | `string` | opt | City/region |
| `rating` | `number` | opt | 1–5 |

---

## 7. ImageRef (shared)

| Field | Type | Req/Opt | Notes |
|-------|------|---------|-------|
| `src` | `string` | req | Local same-origin path under `public/images/**` |
| `alt` | `string` | req | Descriptive alt text |
| `width` | `number` | opt | Intrinsic width (recommended) |
| `height` | `number` | opt | Intrinsic height (recommended) |

---

## 8. EnquirySubmission

The captured lead. Produced by the form; transmitted to Apps Script; stored in the Sheet.
This is the **client-side** shape (the wire payload and Sheet columns are defined in
[contracts/enquiry-endpoint.md](./contracts/enquiry-endpoint.md)).

| Field | Type | Req/Opt | Validation |
|-------|------|---------|------------|
| `name` | `string` | opt* | Recommended; trimmed |
| `phone` | `string` | **req** | **Mandatory** (FR-017); permissive intl pattern, 7–15 digits |
| `email` | `string` | opt | RFC-ish email format when present |
| `roomType` | `string` | opt | One of the three Room `name`s; pre-selectable |
| `preferredBranch` | `string` | opt | One of the Branch `name`s; pre-selectable |
| `checkIn` | `string` (ISO date) | opt | `YYYY-MM-DD` |
| `checkOut` | `string` (ISO date) | opt | `YYYY-MM-DD`; MUST be ≥ `checkIn` when both present |
| `guests` | `number` | opt | Integer ≥ 1 (and ≤ a sane max, e.g. 20) |
| `message` | `string` | opt | Free text; long input preserved |
| `sourcePage` | `string` | opt (auto) | Set by client (e.g., `/rooms`) for the Sheet |
| `company` (honeypot) | `string` | opt (must be empty) | Anti-spam; non-empty ⇒ reject/flag |
| `_renderedAt` | `number` | opt (auto) | Mount timestamp for submit time-trap |

\* Only `phone` is strictly mandatory per the constitution/spec; `name` and `message`
are strongly recommended in the UI but not blocking.

**State transitions (lead lifecycle, managed in Google Sheets by the owner)**:

```text
New ──► Contacted ──► Confirmed ──► Closed
  └──────────────► Spam (auto-flagged or manual)
```

`Status` defaults to `New` (set by Apps Script). `Notes` starts empty. The owner edits
`Status`/`Notes` directly in the Sheet (FR-026); the website never reads them back.

---

## 9. SeoMetadata (per page)

Built by `lib/seo.ts`; not stored as data files but defined as a model for consistency.

| Field | Type | Req/Opt | Notes |
|-------|------|---------|-------|
| `title` | `string` | req | Page-specific; composed as `"<Page> — The Velvet Crest"` |
| `description` | `string` | req | ≤ ~160 chars |
| `canonical` | `string` | opt | Absolute URL |
| `ogImage` | `string` | opt | Defaults to `SiteConfig.defaultOgImage` |
| `ogType` | `string` | opt | `website` (default) |
| `structuredData` | `object` | opt | JSON-LD node(s) for the page |

---

## 10. SiteConfig (global, single source)

`data/site.ts` — the one place to edit brand-wide values and the enquiry endpoint.

| Field | Type | Req/Opt | Notes |
|-------|------|---------|-------|
| `brandName` | `string` | req | "The Velvet Crest" |
| `tagline` | `string` | req | Hero/brand tagline |
| `primaryPhone` | `string` | req | Global contact number |
| `email` | `string` | opt | Global contact email |
| `enquiryEndpoint` | `string` | req | Apps Script Web App URL (overridable via `NEXT_PUBLIC_ENQUIRY_ENDPOINT`) |
| `siteUrl` | `string` | req | Canonical base URL (for metadata/sitemap) |
| `defaultOgImage` | `string` | req | Local OG image path |
| `socials` | `{ label: string; href: string; icon: string }[]` | opt | Footer social links |

---

## Reference TypeScript (authoritative shapes for `lib/types.ts`)

```ts
export type RoomId = 'non-ac' | 'deluxe-ac' | 'suite-ac';

export interface ImageRef {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Room {
  id: RoomId;
  slug: string;
  name: '2 Bed NON AC' | '2 Bed Deluxe AC' | '2 Bed Suite AC';
  tier: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  occupancy: { guests: number; beds: number };
  pricePositioning?: string;
  images: ImageRef[];
  ctaLabel?: string;
  featured?: boolean;
}

export interface Branch {
  id: string;
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode?: string;
    country: string;
  };
  geo?: { lat: number; lng: number };
  mapEmbedUrl?: string;
  mapLink: string;
  image?: ImageRef;
  hours?: string;
  ctaLabel?: string;
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
  featured?: boolean;
}

export type GalleryCategory =
  | 'room' | 'lobby' | 'exterior' | 'reception' | 'corridor' | 'experience';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  isPrimaryCta?: boolean;
  external?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location?: string;
  rating?: number;
}

export interface EnquirySubmission {
  name?: string;
  phone: string; // mandatory
  email?: string;
  roomType?: string;
  preferredBranch?: string;
  checkIn?: string;  // YYYY-MM-DD
  checkOut?: string; // YYYY-MM-DD
  guests?: number;
  message?: string;
  sourcePage?: string;
  company?: string;   // honeypot — must be empty
  _renderedAt?: number; // time-trap
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  primaryPhone: string;
  email?: string;
  enquiryEndpoint: string;
  siteUrl: string;
  defaultOgImage: string;
  socials?: { label: string; href: string; icon: string }[];
}
```

**Validation ownership**: The Zod schema in `lib/validation.ts` mirrors
`EnquirySubmission` and enforces the rules above (phone mandatory; email format when
present; `checkOut ≥ checkIn`; guests integer range; honeypot empty). The Zod-inferred
type is the single source for the submit payload to prevent UI/transport drift.
