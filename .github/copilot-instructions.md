<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan:
`specs/001-hotel-website/plan.md`

Active feature: **001-hotel-website** — The Velvet Crest premium hotel website.
Stack: Next.js 15 (App Router, `output: 'export'`) + TypeScript + Tailwind CSS +
Framer Motion; static export deployed to Vercel. Enquiries POST to a public Google
Apps Script Web App that appends rows to a Google Sheet (no project-owned backend,
no payment gateway, no booking engine). Supporting design docs:
`specs/001-hotel-website/research.md`, `data-model.md`, `contracts/`, `quickstart.md`.
Governed by `.specify/memory/constitution.md` (v1.0.0).
<!-- SPECKIT END -->
