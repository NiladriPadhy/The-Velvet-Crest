# Quickstart: The Velvet Crest — Premium Hotel Website

**Date**: 2026-06-15 | **Branch**: `001-hotel-website` | **Plan**: [plan.md](./plan.md)

This quickstart describes how the project is bootstrapped, configured, run, verified, and
deployed. It is the developer-facing companion to the [plan](./plan.md),
[research](./research.md), [data model](./data-model.md), and [contracts](./contracts/).

---

## Prerequisites

- **Node.js 20 LTS** (or newer) and **npm**.
- A Google account (to create the Google Sheet + Apps Script Web App).
- A Vercel account (for deployment).

---

## 1. Scaffold & dependencies

```bash
# From the repository root (the-velvet-crest/)
npx create-next-app@latest . \
  --typescript --eslint --app --tailwind --src-dir=false --import-alias "@/*"

# Core libraries
npm install framer-motion react-hook-form zod @hookform/resolvers lucide-react
```

Configure static export in `next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true }, // required for static export
  trailingSlash: false,
};
export default nextConfig;
```

---

## 2. Design system (do this once)

Define tokens a single time (Tailwind v4 `@theme` in `app/globals.css`, or
`tailwind.config.ts` `theme.extend` on v3.4): brand colors (ink, gold/accent, cream,
muted), fonts (`--font-display` serif, `--font-body` sans via `next/font`), type scale,
spacing, radii, shadows, and motion durations. All components consume these tokens — no
ad-hoc colors or one-off styles (Principle I).

---

## 3. Content configuration (single source of truth)

Populate typed datasets in `data/` per
[contracts/content-data.contract.md](./contracts/content-data.contract.md):

- `data/site.ts` → `siteConfig` (brand, phone, **`enquiryEndpoint`**, `siteUrl`, OG image)
- `data/rooms.ts` → the three rooms (NON AC, Deluxe AC, Suite AC)
- `data/branches.ts` → demo branches (name, phone, address, mapLink)
- `data/amenities.ts`, `data/gallery.ts`, `data/navigation.ts`, `data/testimonials.ts`

> To change a branch, room, contact number, or the enquiry URL later, edit only these
> files (FR-027).

---

## 4. Images (real assets, downloaded locally)

```bash
node scripts/fetch-images.mjs   # downloads royalty-free hospitality images into public/images/**
```

- Organize under `public/images/{hero,rooms,branches,gallery,about,brand}/`.
- Pre-resize/compress; reference same-origin paths with descriptive `alt` (Principle V).
- **Verify every downloaded image is relevant before committing** (no placeholders).

---

## 5. Enquiry backend (Google Apps Script + Sheet)

1. Create a Google Sheet (note its ID from the URL).
2. **Extensions → Apps Script**, paste `apps-script/Code.gs`
   (see [contracts/enquiry-endpoint.md](./contracts/enquiry-endpoint.md) §6), set
   `SHEET_ID`.
3. **Deploy → New deployment → Web app**: *Execute as* **Me**, *Who has access* **Anyone**.
4. Copy the `/exec` URL into `data/site.ts` `enquiryEndpoint` (or set
   `NEXT_PUBLIC_ENQUIRY_ENDPOINT` in `.env.local` / Vercel env).
5. Smoke-test: open the `/exec` URL in a browser → expect `{"ok":true,"service":...}`.

Client transport rules (no preflight, readable JSON + `no-cors` fallback) are fixed in the
[enquiry endpoint contract](./contracts/enquiry-endpoint.md).

---

## 6. Run locally

```bash
npm run dev      # http://localhost:3000
```

Build the static export and preview it:

```bash
npm run build    # emits static site to ./out
npx serve out    # preview the exported static files
```

---

## 7. Verify (manual quality gates — no automated tests)

Run before considering any change done (constitution Development Workflow):

- [ ] `npm run build` produces a clean static export (`./out`), no errors.
- [ ] `npx tsc --noEmit` and `npm run lint` pass.
- [ ] **Enquiry flow**: submit a valid enquiry → success state → new row in the Sheet with
      all columns (Submitted At … Status=New, Notes empty).
- [ ] **Validation**: empty/invalid phone blocks submit with inline message.
- [ ] **Error state**: simulate endpoint failure → error shown, input preserved, retry works.
- [ ] **Pre-selection**: Book Now on a room and Enquire on a branch pre-fill the form.
- [ ] **CTA reach**: Book Now visible above the fold on home at ~360px and ~1280px.
- [ ] **Responsive**: no horizontal overflow at 360 / 768 / 1280; mobile menu works.
- [ ] **A11y**: form fields labeled, keyboard-navigable, visible focus; reduced-motion honored.
- [ ] **SEO**: each page has unique title/description, one `<h1>`, OG tags, valid JSON-LD;
      `sitemap.xml` and `robots.txt` present.
- [ ] **Lighthouse** (mid-tier mobile): ≥ 90 Performance / SEO / Accessibility / Best Practices.
- [ ] **Imagery**: zero placeholders; every image relevant with alt text.

---

## 8. Deploy to Vercel

```bash
vercel           # link project (use a lowercase project name)
vercel --prod    # production deploy
```

- Vercel auto-detects Next.js and serves the static export.
- If using env override, set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` in Vercel project settings
  (it is build-time inlined → redeploy after changing).
- Optional `vercel.json` security headers (X-Content-Type-Options, X-Frame-Options,
  Referrer-Policy).

---

## Configurable items (recap)

| Item | Where | Notes |
|------|-------|-------|
| Enquiry endpoint URL | `data/site.ts` / `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | public, non-secret |
| Branch data | `data/branches.ts` | replace demo details before production |
| Room data | `data/rooms.ts` | three fixed room types |
| Contact number/email | `data/site.ts`, `data/branches.ts` | |
| Images | `public/images/**` | replace demo with real property photos at same paths |
| Brand/SEO defaults | `data/site.ts`, `lib/seo.ts` | title format, OG image, siteUrl |
