# Feature Specification: The Velvet Crest — Premium Hotel Website

**Feature Branch**: `001-hotel-website`

**Created**: 2026-06-15

**Status**: Draft

**Input**: User description: "A static, SEO-optimized, conversion-focused premium hotel marketing website for **The Velvet Crest** (room-service-only model; room types: 2 Bed NON AC, 2 Bed Deluxe AC, 2 Bed Suite AC). The site showcases the hotel, presents room types, lists multiple branches with contact details, and drives visitors to submit a **Book Now / Enquiry** form whose submissions are stored in a Google Sheet via a public Google Apps Script Web App. Inspired by the workflow of hotelgreenpark.com but with an original luxury identity. Static hosting on Vercel; no payment gateway and no live booking engine."

## User Scenarios & Testing *(mandatory)*

The website exists to turn visitors into enquiries. The primary journey: a visitor
arrives on the home page, receives a premium first impression, explores room types
and services, reviews branches, and is guided by prominent calls-to-action toward
submitting a **Book Now / Enquiry** form. Each submission is recorded in a Google
Sheet the hotel owner reviews. The stories below are ordered by importance; each is
an independently shippable slice of value.

### User Story 1 - Submit an enquiry from the home page (Priority: P1) 🎯 MVP

A prospective guest lands on the home page, is convinced by the premium hero and
value proposition, taps a prominent **Book Now / Enquiry** call-to-action, fills in
their details (with phone required), submits, sees a clear success confirmation, and
their enquiry appears as a new row in the hotel's Google Sheet.

**Why this priority**: This is the core business outcome. Without a working enquiry
capture path, the site cannot generate leads and fails its purpose. It is a complete,
demonstrable MVP on its own — even a single-section landing experience that captures
enquiries delivers value.

**Independent Test**: Load the home page, confirm a Book Now / Enquiry CTA is visible
above the fold, open the form, submit a valid enquiry (with phone), confirm a success
state is shown, and verify a new row with the submitted data appears in the connected
Google Sheet.

**Acceptance Scenarios**:

1. **Given** a visitor on the home page, **When** the page loads, **Then** a clearly
   styled **Book Now / Enquiry** call-to-action is visible above the fold on both
   mobile and desktop without scrolling.
2. **Given** the enquiry form is open, **When** the visitor submits with a valid name,
   phone, and message, **Then** a success confirmation is displayed and the form
   inputs are cleared or visibly acknowledged.
3. **Given** a successful submission, **When** the owner opens the Google Sheet,
   **Then** a new row is present containing at least Submitted At, Name, Phone, Email,
   Message, Status, and Notes columns populated from the submission.
4. **Given** the enquiry form is open, **When** the visitor attempts to submit without
   a phone number (or with an invalid one), **Then** submission is blocked and a clear
   inline validation message is shown.
5. **Given** the submission endpoint is unreachable or returns an error, **When** the
   visitor submits, **Then** an error state is displayed, the visitor's typed input is
   preserved, and they can retry.

---

### User Story 2 - Explore room types and enquire for a specific room (Priority: P2)

A guest browses the three room types — **2 Bed NON AC**, **2 Bed Deluxe AC**, and
**2 Bed Suite AC** — each with a premium description, feature highlights, occupancy
details, and imagery. They choose a room and tap its **Book Now** action, which opens
the enquiry form with that room type pre-selected.

**Why this priority**: Room exploration is the heart of a hotel site and the strongest
driver of qualified enquiries. It builds directly on the P1 enquiry capability by
adding room context.

**Independent Test**: Navigate to the Rooms section, confirm all three room types are
presented with their descriptions and feature badges, click **Book Now** on a specific
room, and verify the enquiry form opens with that room type pre-selected.

**Acceptance Scenarios**:

1. **Given** the Rooms section, **When** it renders, **Then** exactly three room types
   (2 Bed NON AC, 2 Bed Deluxe AC, 2 Bed Suite AC) are shown, each with title, short
   premium description, key feature badges, occupancy/bed detail, imagery, and a Book
   Now CTA.
2. **Given** a room card, **When** the visitor selects its **Book Now** action, **Then**
   the enquiry form opens with that room type already selected.
3. **Given** the room content, **When** a visitor reads it, **Then** dining/restaurant
   is not presented as a feature; room comfort and room service are emphasized.

---

### User Story 3 - Browse branches and enquire for a chosen location (Priority: P3)

A guest reviews the hotel's multiple branches, each showing branch name, phone,
address, and map access, and taps a branch's enquiry call-to-action, which opens the
enquiry form with that branch pre-selected.

**Why this priority**: Multi-branch presentation supports trust and location choice,
and routes location-specific demand into the same enquiry pipeline. It depends on the
enquiry capability (P1) but adds branch context.

**Independent Test**: Open the Branches/Locations section, confirm multiple branches
are listed each with name, phone, address, and map access, click a branch enquiry CTA,
and verify the enquiry form opens with that branch pre-selected.

**Acceptance Scenarios**:

1. **Given** the Branches section, **When** it renders, **Then** multiple branches are
   listed, each showing name, contact number, address, map link or embedded map, and
   an enquiry CTA.
2. **Given** a branch entry, **When** the visitor selects its enquiry CTA, **Then** the
   enquiry form opens with that branch pre-selected as Preferred Branch.
3. **Given** a branch phone number, **When** a visitor on mobile taps it, **Then** it
   initiates a phone call (click-to-call).

---

### User Story 4 - Build trust through About, Services, and Gallery (Priority: P4)

A guest reads the brand story, reviews the room-service-only service list and stay
benefits, and browses a gallery of real hospitality imagery to gain confidence before
enquiring.

**Why this priority**: Trust-building content increases enquiry conversion quality but
is not strictly required to capture a lead, so it ranks below the core enquiry and
room/branch flows.

**Independent Test**: Visit the About, Amenities/Services, and Gallery sections;
confirm the brand story emphasizes premium room stays and the room-service model, the
services list contains stay-relevant benefits (not a restaurant offering), and the
gallery displays relevant high-resolution images with alt text.

**Acceptance Scenarios**:

1. **Given** the About section, **When** it renders, **Then** it communicates a premium,
   trustworthy brand positioning centered on comfortable room stays and room service.
2. **Given** the Amenities/Services section, **When** it renders, **Then** it lists
   room-service-appropriate benefits (e.g., room service, housekeeping, AC/non-AC
   options, family-friendly stays, daily assistance, parking, reception support,
   convenient location) and does not present a restaurant/dining experience as a major
   offering.
3. **Given** the Gallery, **When** it renders, **Then** it displays a curated grid of
   relevant, high-resolution hospitality images, each with descriptive alt text and no
   placeholder/lorem imagery.

---

### User Story 5 - Contact the hotel directly (Priority: P5)

A guest who prefers direct contact opens the Contact Us page to find phone numbers,
addresses, map access, a contact form, and clear trust signals.

**Why this priority**: Provides an alternate conversion path for visitors who want to
call or message directly; valuable but secondary to the guided enquiry flow.

**Independent Test**: Open Contact Us, confirm presence of a contact/enquiry form,
branch contact details (phones, addresses), map access, and trust signals; submit the
contact form and verify it records to the Google Sheet like the enquiry form.

**Acceptance Scenarios**:

1. **Given** the Contact Us page, **When** it renders, **Then** it shows a contact/
   enquiry form, branch phone numbers and addresses, map access, and trust signals.
2. **Given** the contact form, **When** a visitor submits a valid message with phone,
   **Then** it is recorded to the Google Sheet and a success state is shown, consistent
   with the enquiry form behavior.

---

### Edge Cases

- **Missing/invalid phone**: Submission is blocked with a clear inline message; phone is
  the only strictly mandatory field.
- **Endpoint failure / network error**: The form shows an error state, preserves the
  visitor's typed input, and allows retry without data loss.
- **Spam / automated submissions**: A lightweight anti-spam mechanism (e.g., hidden
  honeypot field and/or submission time-trap) suitable for static hosting reduces junk
  rows without requiring a login or paid service.
- **Duplicate rapid submissions**: Repeated clicks on submit do not create duplicate
  rows or leave the UI in an ambiguous state (submit is disabled while sending).
- **JavaScript disabled**: The form requires scripting to submit; when unavailable, the
  page still presents phone numbers and addresses so visitors can reach the hotel.
- **Check-out before check-in**: When both optional dates are provided, the form guides
  the visitor to a valid range rather than recording an impossible stay.
- **Image fails to load**: Descriptive alt text is shown and layout does not break.
- **Branch without an embedded map**: A map link fallback satisfies the map requirement.
- **Very small viewport (~360px)**: All content remains readable and usable with no
  horizontal overflow; navigation collapses into an accessible mobile menu.
- **Reduced-motion preference**: Animations are softened or disabled while content
  remains fully available.
- **Long message text**: The message field handles long input gracefully and stores it
  intact.

## Requirements *(mandatory)*

### Functional Requirements

**Site structure & navigation**

- **FR-001**: The site MUST provide the following pages/sections: Home, About, Rooms,
  Amenities/Services, Gallery, Branches/Locations, Contact Us, and Book Now/Enquiry.
- **FR-002**: A global navigation MUST appear on every page with links to all primary
  sections and a visually prominent **Book Now / Enquiry** action.
- **FR-003**: A **Book Now / Enquiry** call-to-action MUST be reachable above the fold on
  the home page and persistently accessible from every page (e.g., via global navigation
  and/or a floating action on mobile).
- **FR-004**: Navigation MUST be responsive, collapsing into an accessible mobile menu,
  and MUST be operable by keyboard.

**Home page**

- **FR-005**: The home page MUST open with a cinematic hero containing full-width
  imagery, a brand headline, a supporting subheading, and a primary Book Now CTA.
- **FR-006**: The home page MUST summarize the value proposition and preview the room
  types, the room-service-focused benefits, the branches, trust signals, and a closing
  enquiry call-to-action.

**About**

- **FR-007**: The About section MUST present the brand story and positioning, emphasizing
  comfortable premium room stays and the room-service model, and MUST NOT present a
  restaurant/dining experience as a major offering.

**Rooms**

- **FR-008**: The Rooms section MUST present exactly these three room types: **2 Bed NON
  AC**, **2 Bed Deluxe AC**, and **2 Bed Suite AC**.
- **FR-009**: Each room type MUST display a title, a short premium description, key
  feature badges, occupancy/bed details, representative imagery, and a Book Now CTA.
- **FR-010**: Selecting **Book Now** on a room MUST open the enquiry experience with that
  room type pre-selected.

**Amenities / Services**

- **FR-011**: The Amenities/Services section MUST present room-service-appropriate
  benefits (such as room service, housekeeping, comfortable AC/non-AC rooms,
  family-friendly stays, daily assistance, parking, reception/front-desk support, and
  convenient location) and MUST NOT emphasize restaurant/dining as a major feature.

**Gallery**

- **FR-012**: The Gallery section MUST present a curated grid of real, relevant,
  high-resolution hospitality images (e.g., rooms, lobby, exterior, reception, corridors,
  stay experience), each with descriptive alt text.

**Branches / Locations**

- **FR-013**: The Branches/Locations section MUST list multiple branches; each branch
  MUST show branch name, contact number, address, a map link or embedded map, and an
  enquiry CTA.
- **FR-014**: Selecting a branch's enquiry CTA MUST open the enquiry experience with that
  branch pre-selected as the Preferred Branch.

**Contact Us**

- **FR-015**: The Contact Us page MUST provide a contact/enquiry form, branch contact
  details (phone numbers and addresses), map access, and clear business trust signals.

**Enquiry / Book Now form**

- **FR-016**: The enquiry form MUST include the fields: Name, Phone, Email, Room Type,
  Preferred Branch, Check-in, Check-out, Guests, and Message.
- **FR-017**: Phone MUST be mandatory; the form MUST prevent submission when phone is
  empty or invalid.
- **FR-018**: The form MUST validate inputs and display inline validation feedback for
  invalid or missing required values.
- **FR-019**: The Room Type selector MUST offer the three defined room types, and the
  Preferred Branch selector MUST offer the configured branches.
- **FR-020**: On submit, the form MUST transmit the submission to a configured public
  Google Apps Script Web App endpoint, which MUST append the submission as a row to the
  hotel's Google Sheet.
- **FR-021**: The form MUST present distinct success and error states; on error the
  visitor's input MUST be preserved and a retry MUST be possible.
- **FR-022**: The form MUST include a lightweight anti-spam mechanism suitable for static
  hosting (e.g., a hidden honeypot field and/or a submission time-trap) that requires no
  login or paid service.
- **FR-023**: Submission MUST be acknowledged in the UI quickly, and repeated submit
  actions while a submission is in progress MUST NOT create duplicate records.
- **FR-024**: When the enquiry form is opened from a room card, a branch card, or a
  generic Book Now action, it MUST pre-fill the corresponding Room Type and/or Preferred
  Branch context where applicable.

**Enquiry storage & administration**

- **FR-025**: The Google Sheet MUST capture at least: Submitted At, Name, Phone, Email,
  Message, Status, and Notes; and SHOULD also capture Room Type, Preferred Branch,
  Check-in, Check-out, Guests, and Source Page.
- **FR-026**: The hotel owner MUST be able to review and manage enquiries directly in the
  Google Sheet, including editing Status and Notes per row, with no in-site admin UI
  required.

**Configurability**

- **FR-027**: Room data, branch data, amenities, gallery items, navigation, contact
  numbers, addresses, and the enquiry endpoint URL MUST each be editable from a single,
  clearly separated data/configuration location rather than being hard-coded across many
  files.

**SEO**

- **FR-028**: Every page MUST have a page-specific title and meta description, Open Graph
  metadata, and a single correct top-level heading with a proper heading hierarchy.
- **FR-029**: The site MUST include local-business/hotel structured data (JSON-LD),
  including branch/location information where appropriate.
- **FR-030**: Every meaningful image MUST have descriptive alt text.
- **FR-031**: The site MUST expose crawlable static HTML content and MUST include sitemap
  and robots guidance.

**Imagery**

- **FR-032**: The site MUST use real, relevant, high-resolution images downloaded into
  the project (no placeholder or lorem imagery in the delivered site), organized in a
  clean, predictable structure that supports easy future replacement.

**Animation & experience**

- **FR-033**: The site MUST use tasteful, subtle animations (such as hero entry, scroll
  reveal of sections, image and card hover states, and CTA emphasis) that do not harm
  performance and that respect a reduced-motion preference.

**Responsiveness & accessibility**

- **FR-034**: All pages MUST be fully responsive across mobile, tablet, and desktop and
  MUST remain elegant and usable at small viewports with no horizontal overflow.
- **FR-035**: Interactive elements — especially the enquiry and contact forms — MUST be
  keyboard accessible, use proper labels, and present visible focus states.

**Static delivery & deployment**

- **FR-036**: The site MUST build as a static export deployable to Vercel with no
  project-owned server runtime, no payment gateway, and no live booking-engine
  integration.

### Room Inventory & Positioning *(content direction)*

| Room Type | Positioning | Primary Guest Appeal | Representative Features |
|-----------|-------------|----------------------|--------------------------|
| 2 Bed NON AC | Comfortable Essentials — accessible value | Budget-conscious travelers, families, short stays | Two beds, well-ventilated non-AC room, free Wi-Fi, daily housekeeping, attached bathroom, room service |
| 2 Bed Deluxe AC | The Signature Comfort — best-value premium | Business travelers, couples, families | Two beds, air conditioning, premium bedding, free Wi-Fi, flat-screen TV, work desk, room service, housekeeping |
| 2 Bed Suite AC | The Crest Suite — top-tier indulgence | Special occasions, longer stays, guests wanting luxury | Spacious suite, air conditioning, separate sitting area, upgraded amenities, premium toiletries, priority room service, best outlook |

### Key Entities *(include if feature involves data)*

- **Room**: A bookable room category. Attributes: identifier, name (one of the three
  defined types), URL slug, short premium description, longer description, feature badges,
  occupancy (guests and beds), positioning/tier label, representative images, and CTA
  label.
- **Branch**: A hotel location. Attributes: identifier, name, contact phone, address
  lines/city, map reference (embedded map or external link, optionally coordinates),
  optional hours, representative image(s), and enquiry CTA label.
- **Amenity / Service**: A stay benefit. Attributes: identifier, title, short description,
  and icon reference; scoped to room-service-appropriate benefits.
- **Gallery Image**: A curated visual. Attributes: identifier, image source, descriptive
  alt text, category (e.g., room, lobby, exterior, reception, corridor, experience), and
  intrinsic dimensions for layout.
- **Navigation Item**: A menu entry. Attributes: label, target section/route, and whether
  it is the primary call-to-action.
- **Testimonial / Trust Item** *(optional)*: A trust signal. Attributes: identifier,
  quote, author name, location, and optional rating.
- **Enquiry Submission**: A captured lead. Attributes: Submitted At, Name, Phone, Email,
  Room Type, Preferred Branch, Check-in, Check-out, Guests, Message, Source Page, Status,
  and Notes. (A honeypot/anti-spam field is collected for filtering but is not stored as a
  meaningful lead attribute.)
- **SEO Metadata**: Per-page descriptors. Attributes: title, meta description, Open Graph
  image and content, canonical reference, and structured-data type (hotel/lodging
  business).
- **Site Configuration**: Global settings. Attributes: brand name, tagline, primary
  contact phone, enquiry endpoint URL, default social/Open Graph image, and social links.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can locate and open the Book Now / Enquiry form from
  the home page in a single click/tap, with the CTA visible above the fold on both a
  standard mobile (~360px) and desktop (~1280px) viewport.
- **SC-002**: A visitor can complete and submit a valid enquiry in under 90 seconds, and
  the submission appears as a new row in the hotel's Google Sheet within a few seconds.
- **SC-003**: 100% of submitted enquiries that pass validation are recorded in the Google
  Sheet with all provided fields and no silent data loss; failed submissions display an
  error and preserve the visitor's input.
- **SC-004**: In 100% of attempts where Phone is empty or invalid, the form blocks
  submission and shows a clear inline validation message.
- **SC-005**: All three room types are visible, and each exposes a working Book Now path
  that pre-selects that room in the enquiry form.
- **SC-006**: Every primary page presents a unique title and meta description and a single
  top-level heading, and the site's structured data validates without errors in a standard
  structured-data validator.
- **SC-007**: A representative page scores at least 90/100 in each category (performance,
  SEO, accessibility, best practices) on a standard automated web-quality audit using a
  mid-tier mobile profile.
- **SC-008**: All pages render correctly and remain usable at mobile (~360px), tablet
  (~768px), and desktop (~1280px) widths with no horizontal overflow or broken layout.
- **SC-009**: The delivered site contains zero placeholder/lorem images; every displayed
  image is relevant hospitality imagery with descriptive alt text.
- **SC-010**: The owner can add or edit a branch or room, or change the enquiry endpoint
  URL, by editing a single data/configuration location, with the change reflected
  consistently across the site.
- **SC-011**: The site deploys to Vercel as a static site with no server runtime and no
  build errors.

## Assumptions

- **Technology stack (ratified)**: The site is built with Next.js, TypeScript, Tailwind
  CSS, and Framer Motion, configured for static export to Vercel, as mandated by the
  project constitution. This decision is treated as settled and is not re-evaluated here.
- **Architecture**: A multipage architecture is used (each primary section is a crawlable
  route) with the home page summarizing all sections, chosen for SEO and clarity. The
  enquiry experience may be a dedicated route and/or a modal reachable from every Book Now
  CTA.
- **Demo branch data**: A small set of branches (assumed three) is presented using
  realistic but clearly placeholder location, phone, and address details, all marked as
  configurable and intended for replacement before production.
- **Enquiry endpoint**: The public Google Apps Script Web App URL is provided/configured
  by the owner; until configured, a single editable configuration value holds a
  placeholder. The endpoint is public by design and is treated as non-secret.
- **Enquiry administration**: The Google Sheet is owned and managed by the hotel; lead
  review and status management happen in Sheets, with no in-site admin interface.
- **Contact details**: Contact numbers, addresses, and email are demo/configurable values.
- **Imagery**: Demo images are sourced from license-appropriate, royalty-free hospitality
  sources and downloaded locally; the owner may later replace them with real property
  photography at the documented image locations.
- **Trust content**: Testimonials/trust items, if included, use representative demo
  content that is clearly replaceable.
- **Anti-spam**: A lightweight honeypot and/or time-trap is sufficient for the demo; a
  CAPTCHA or third-party spam service is an optional future enhancement and is not assumed.
- **Map representation**: Either an embedded map or an external map link per branch
  satisfies the map requirement.
- **Detailed design & build blueprint**: The concrete design-system tokens (exact color
  values, type scale, spacing), component inventory and APIs, folder structure, and the
  Apps Script implementation and payload contract are produced in the planning phase
  (`/speckit.plan`); this specification defines the requirements that drive them.

## Dependencies

- **Google Apps Script Web App + Google Sheet** (external, owner-managed) for enquiry
  storage and administration.
- **Vercel** for static hosting and deployment.
- **Royalty-free hospitality image sources** for downloadable demo assets.

## Out of Scope

- Payment processing or any payment gateway.
- Real-time room availability or an online booking engine.
- User accounts, authentication, or a customer login area.
- A restaurant/dining module presented as a major offering (service model is room
  service only).
- Multi-language localization, a blog/CMS, and any project-owned backend server or
  database.
