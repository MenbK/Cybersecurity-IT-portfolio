# Future Implementations

Ordered roughly by dependency/priority. Not a speculative wishlist — each item below is either
blocked on information the current repository doesn't have, or is a deliberate scope cut from
this milestone.

## 1. Real blog / technical writing

The template's MDX blog system was removed because its content (Proxmox ransomware labs,
LimaCharlie telemetry pipelines, etc.) was invented for a different person. The MDX
infrastructure pattern (`next-mdx-remote` + `gray-matter`, syntax highlighting, reading time) is
a reasonable foundation to reintroduce **once there is real writing to publish** — e.g. a
writeup of an actual SIEM-Slack integration built at Interface Technologies, or notes from the
Darktrace/MITRE ATT&CK work. Do not re-add the blog route until there's at least one real post.

## 2. Production domain

`siteConfig.urls.base`/`canonical` currently hold a placeholder. Once a real domain is chosen and
the site is deployed, update:
- `src/config/site.config.ts` (`urls.base`, `urls.canonical`)
- `src/app/layout.tsx` (`metadataBase`)
- Regenerate/verify the OG image and JSON-LD output against the real domain.

## 3. Verified certification links

`Formation`/certifications data intentionally has no `verificationLink`/`credentialId` fields —
the template's were placeholder URLs. If Menbere has real EC-Council/Microsoft/Darktrace
credential IDs or public verification URLs, add them to `src/data/certifications.ts`.

## 4. Light mode

The template was dark-only and this milestone keeps it that way. A light theme is a reasonable
follow-up but needs its own contrast-checked token set under `DESIGN_DIRECTION.md`'s palette,
not just an inverted background.

## 5. Real profile photo

If a professional headshot becomes available, replace the typographic "MK" monogram in
`src/app/about/page.tsx` with a real `next/image` treatment, matching the border/frame language
already established for the monogram tile.

## 6. Consulting / RFx angle

The resume mentions RFP/RFQ/RFI development and successful contract acquisition. If more detail
becomes available (without inventing client names or dollar figures), a short "Consulting &
Delivery" note could be added near Selected Work — deliberately left out now because the resume
only supports one general sentence, not enough for a standalone section.

## 7. Dev-docs cleanup

`docs/*.md` (`ARCHITECTURE.md`, `DEPLOYMENT.md`, `BLOG_SYSTEM.md`, `CONTRIBUTING.md`, etc.) and
parts of `README.md` still describe the original template maintainer/branding, and
`docs/BLOG_SYSTEM.md` documents a subsystem removed in this milestone. Non-blocking (internal
dev docs, not portfolio-facing), but should get a pass: update or remove stale sections,
delete `BLOG_SYSTEM.md` outright unless a real blog comes back (see item 1).

## 8. Browser-based visual QA

This milestone's verification was HTTP-level only (curl against `npm run build && npm start`:
route status codes, rendered HTML content, heading structure) — no headless-browser tooling was
available in the implementation environment, so no actual screenshots were taken. Before
treating this milestone as fully shipped, run a real browser pass at ~1440px and ~390px:
navigation (desktop floating nav + mobile drawer), hover/focus states, scroll-reveal animations,
`prefers-reduced-motion` behavior, and touch target sizing.

## 9. Testimonials / recommendations

Not included — no verified LinkedIn recommendations or reference quotes were provided. Add only
with the actual person's permission and exact wording.
