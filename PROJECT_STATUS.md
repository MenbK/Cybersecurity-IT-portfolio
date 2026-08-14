# Project Status

_Last updated: 2026-08-14_

## Template audit summary

Base: [zer0spin/cybersecurity-portfolio-template](https://github.com/zer0spin/cybersecurity-portfolio-template)
("Blue Team Edition").

- **Framework:** Next.js 15.5 (App Router), React 19, TypeScript 5.5.
- **Styling:** Tailwind CSS 3.4, custom `cyber-*` color tokens, Framer Motion 11 for animation.
- **Content:** MDX blog (`next-mdx-remote` + `gray-matter`) and a near-identical "homelabs"
  MDX system; a plain TS data array for "projects."
- **Security:** nonce-based CSP via `src/middleware.ts` (production-only), `isomorphic-dompurify`
  for JSON-LD sanitization, Sentry hooks (inactive without a DSN).
- **Deployment:** Vercel-oriented (`vercel.json`, `@vercel/analytics`, `@vercel/speed-insights`).

**Everything in the template's content was fabricated for a different, fictional person**:
a fake employment history (TechCorp Security, Global Finance Corp, CyberDefense Solutions,
Enterprise Tech Services) with invented metrics; fake academic history (MIT physics, Caltech,
Stanford, Cambridge) with a fake "career transition from physics" narrative; fake certifications
with placeholder verification links; four fake projects with fake GitHub URLs; three fake blog
posts and three fake homelab writeups (Proxmox/LimaCharlie/Atomic Red Team labs); the template
author's own photo used as the "About" profile image plus a generic hacker-hoodie clipart icon;
and template branding (`zer0spin`, `yourdomain.com`, placeholder social handles) throughout
config and metadata. None of this is usable for Menbere Kibret and all of it is being replaced
or removed — see `PROJECT_CONTEXT.md` for what replaces it and why.

## Architecture summary

Reused as-is: Next.js App Router structure, the `Header`/`FloatingNav` navigation pattern (SOLID
sub-component split), `useNavigation`/`useHeaderNavigation`/`useScrollTracking` hooks, the
security middleware/CSP setup, SEO/schema.org helpers in `src/lib/seo.ts`, and the
data-→-component rendering pattern for list-like content (now used for experience, education,
certifications, and selected work).

Removed: the blog subsystem, the homelabs subsystem (near-duplicate of blog), and the
GitHub-project-showcase framing (no real repos exist) — see `PROJECT_CONTEXT.md`.

## Current milestone

**Milestone 1 — Initial resume-driven rebuild.** Replacing template identity/content with
verified information from `Resume.pdf` and establishing the new visual system described in
`DESIGN_DIRECTION.md`.

## Completed work

- Wrote `PROJECT_CONTEXT.md`, `DESIGN_DIRECTION.md`, this file, and `FUTURE_IMPLEMENTATIONS.md`.
- Built a resume-driven data layer (`src/data/experience.ts`, `education.ts`,
  `certifications.ts`, `skills.ts`, `work.ts`), replacing the fabricated `projects.ts`.
- Replaced `site.config.ts`/`social.config.ts` with verified identity, links, and expertise.
- Removed the blog and homelabs subsystems entirely (routes, components, `lib/blog.ts` /
  `lib/homelabs.ts`, MDX content, `CodeBlock`/`code-highlight.css`, and the
  `next-mdx-remote`/`gray-matter`/`isomorphic-dompurify` dependencies), and the unused
  `ThemeToggle`/`useTheme` dark-only-site dead code.
- Rebuilt the visual system: new graphite/amber token palette, IBM Plex Sans/Mono, hairline
  borders and left-aligned editorial layout in place of neon glow and centered cyberpunk
  sections (`tailwind.config.ts`, `globals.css`, fonts in `layout.tsx`).
- Rewrote Home hero, About, Experience, Education (formerly Formation), Selected Work (formerly
  Projects, at `/work`), Contact, Header, and FloatingNav with resume-sourced content and the
  new design language. Renamed routes `/formation` → `/education`, `/projects` → `/work`.
- Replaced every template image (template author's photo, generic hacker-hoodie clipart, "zer0"
  shield branding, unrelated project screenshots, blog cover images) with code-generated
  `icon.tsx`/`apple-icon.tsx`/`opengraph-image.tsx` (typographic "MK" mark) — no stock or
  invented imagery remains.
- Added a downloadable résumé at `public/resume.pdf`, linked from the hero, Contact, and header.
- Fixed a pre-existing template bug where every page-level section duplicated the `id`/heading
  of its homepage-embedded counterpart with no page-level `<h1>`; standalone routes now pass a
  `standalone` prop so their heading renders as `<h1>`.
- `npm run lint` and `npm run build` both pass cleanly; verified via `npm start` (production
  mode, so the nonce-based CSP middleware is actually active) that every route, the résumé PDF,
  and the generated icon/OG-image endpoints return 200 with correct content types, and that
  rendered HTML contains no leftover template strings, employers, schools, or placeholder text.

## Remaining work

- No headless-browser tooling (Playwright, `chromium-cli`, or a connected Chrome extension) was
  available in this environment, so visual/responsive QA at 1440px/390px was **not** performed
  with an actual screenshot — only HTTP-level content and structure checks. A real browser pass
  (layout, animations, focus states, touch targets) is still needed before this ships.
- `docs/*.md` (architecture, deployment, blog-system, etc.) and the deeper sections of
  `README.md` still reference the original template maintainer/branding and, in
  `docs/BLOG_SYSTEM.md`'s case, a subsystem that no longer exists. Left as-is this milestone
  (internal dev docs, non-blocking) — see `FUTURE_IMPLEMENTATIONS.md`.
- See `FUTURE_IMPLEMENTATIONS.md` for the rest (real blog, production domain, verified
  credential links, light mode, real headshot).

## Known issues

- No verified photo of Menbere exists in the repo; the site uses a typographic monogram instead
  of a photo (see `DESIGN_DIRECTION.md`).
- No production domain exists yet. `siteConfig.urls` uses a placeholder that must be updated
  once a real domain is chosen, before relying on absolute-URL SEO/OG output.
- Light mode is not implemented; the site is dark-only for this milestone.

## Verification requirements

- `npm run lint` and `npm run build` must pass.
- Because `src/middleware.ts` only applies the nonce-based CSP in `NODE_ENV=production`,
  visual/CSP verification must run against `npm run build && npm start`, not `next dev`.
- Browser check at ~1440px and ~390px: navigation, hero, experience, education, selected work,
  contact, animations, console errors, no horizontal overflow.
