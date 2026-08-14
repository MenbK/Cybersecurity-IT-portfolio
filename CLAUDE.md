# Project

This repository contains a custom cybersecurity portfolio for a specific individual.

The project began from:

https://github.com/zer0spin/cybersecurity-portfolio-template

The template is a technical starting point only.

The finished portfolio must have its own:

- identity
- content
- visual language
- color system
- typography
- layout
- animation system
- messaging
- professional positioning

Do not make the final result look like a lightly modified copy of the original template.

# Primary Source of Truth

The person's resume is the primary source of truth for all professional content.

A copy of the resume exists inside the repository.

Before writing or changing portfolio content:

1. Read the resume.
2. Verify the information against the existing project data.
3. Never invent missing professional information.

Do not fabricate:

- employers
- clients
- job titles
- dates
- certifications
- projects
- achievements
- metrics
- responsibilities
- technologies
- links
- education
- security findings
- project outcomes

When information is unavailable, omit it or represent the uncertainty honestly.

# Project Documentation

The following documents define the project's direction:

- `PROJECT_CONTEXT.md`
- `PROJECT_STATUS.md`
- `DESIGN_DIRECTION.md`
- `FUTURE_IMPLEMENTATIONS.md`

Read the relevant documentation before making substantial architectural or visual changes.

### Documentation hierarchy

`PROJECT_CONTEXT.md`
→ defines the purpose, person, audience, and professional positioning.

`DESIGN_DIRECTION.md`
→ defines the visual system, interaction language, and motion philosophy.

`PROJECT_STATUS.md`
→ defines the current implementation state and active milestone.

`FUTURE_IMPLEMENTATIONS.md`
→ defines the planned roadmap.

When implementation conflicts with documentation, determine whether the documentation is stale before making a change.

Do not silently create contradictory architecture.

# Professional Positioning

The portfolio is not a resume pasted into a website.

The purpose is to transform verified resume information into a compelling professional presentation.

The portfolio should quickly communicate:

- who the person is
- what type of cybersecurity work they perform
- where their strongest expertise lies
- what technologies/tools they use
- what real work they have performed
- what kinds of opportunities they are suited for

The site should feel credible to:

- recruiters
- hiring managers
- technical professionals
- potential clients
- cybersecurity teams

Avoid vague cybersecurity buzzwords without evidence.

Prefer concrete, verifiable descriptions.

# Design Philosophy

The portfolio must have a distinctive visual identity.

Do not blindly preserve the original template's:

- colors
- typography
- animations
- hero composition
- card layouts
- decorative motifs
- copy structure

Reuse underlying technical architecture when useful, but redesign the presentation.

The design should feel:

- intentional
- modern
- polished
- technically credible
- memorable
- readable
- professional

Cybersecurity aesthetics are allowed, but avoid cliché visual noise.

Do not automatically use:

- excessive neon
- fake terminal windows everywhere
- gratuitous glitch effects
- random code rain
- excessive scanlines
- generic hacker imagery

Every visual effect must serve the person's identity or improve comprehension.

# Animation Philosophy

Motion should reinforce hierarchy and interaction.

Preferred animation qualities:

- smooth
- directional
- restrained
- responsive
- purposeful

Useful techniques may include:

- staggered reveals
- directional section entrances
- subtle parallax
- hover transformations
- scroll-based transitions
- masked reveals
- interactive technical motifs

Avoid:

- animating everything
- constant background movement
- distracting glitch effects
- excessive bounce
- motion that interferes with reading
- scroll-jacking
- expensive per-frame calculations when avoidable

Respect `prefers-reduced-motion`.

# Architecture

Prefer reusable, composable components.

Avoid unnecessary duplication.

Before creating a new component:

1. Check whether an existing component already solves the problem.
2. Determine whether the existing component can be extended cleanly.
3. Only create a new component when it improves the architecture.

Avoid hardcoding the same UI separately for each project/section when the data can drive the rendering.

Prefer:

`data → reusable component → visual presentation`

over:

`hardcoded markup → repeated variations`

Do not over-abstract simple components.

# Content Architecture

Portfolio content should remain separated from presentation whenever the repository architecture supports it.

Prefer structured data for:

- projects
- experience
- skills
- certifications
- social links
- contact information
- professional metadata

This makes the portfolio easier to maintain and reduces duplicated content.

# Projects

Only include real projects supported by the resume or verified source material.

For each project, use the strongest relevant information:

- project name
- purpose
- security problem/objective
- technologies
- methodology
- person's role
- result/outcome if verified
- links if verified

Do not invent metrics or outcomes.

When a project lacks sufficient material for a large presentation, keep it concise rather than padding it.

# Images and Assets

Do not invent client or professional imagery.

Do not present stock/template imagery as if it represents the person.

Before adding an image:

- determine where it came from
- determine whether it is appropriate for the portfolio
- use accurate alt text
- avoid unnecessary asset weight

Do not leave original template assets in places where they appear to represent the new person.

Search for stale template assets and content during cleanup.

# SEO

Metadata must describe the actual person and portfolio.

Do not leave:

- template names
- template descriptions
- template social links
- placeholder metadata
- placeholder Open Graph content

When implementing SEO:

- use real project/page titles
- use accurate descriptions
- use absolute URLs once a production domain exists
- use real social metadata where available
- avoid fabricated claims

# Accessibility

Accessibility is part of implementation, not a final optional polish step.

Ensure:

- semantic HTML
- keyboard accessibility
- visible focus states
- accessible link/button names
- useful alt text
- sufficient contrast
- reduced-motion support
- logical heading hierarchy
- no nested interactive controls
- touch targets are usable on mobile

Do not sacrifice basic accessibility for visual effects.

# Responsive Design

Desktop and mobile are both first-class experiences.

Do not simply shrink desktop layouts.

At minimum verify approximately:

- 1440px desktop
- 390px mobile

Check:

- navigation
- hero
- text wrapping
- cards
- project sections
- skills
- experience
- contact
- interactive components
- animations
- horizontal overflow

Avoid accidental horizontal scrolling.

# Performance

Keep the portfolio lightweight and responsive.

Prefer:

- optimized images
- optimized video
- lazy loading where appropriate
- transform/opacity-based animation
- viewport-gated media
- minimal dependencies

Avoid:

- huge unoptimized assets
- unnecessary packages
- repeated expensive DOM work
- continuous scroll event handlers where IntersectionObserver or ScrollTrigger is more appropriate
- unnecessary animation layers

Check build output when adding large assets.

# Verification

After meaningful implementation work:

Run the appropriate project validation commands, such as:

`npm run lint`

`npm run build`

Also perform browser verification when visual changes are involved.

Use Playwright/Chromium or available browser tooling if possible.

Do not claim visual verification without actually rendering the page.

Check:

- console errors
- broken assets
- layout
- responsive behavior
- animations
- interactions
- accessibility basics

# Git Workflow

Use focused local commits for meaningful milestones.

Example commit style:

- `chore: prepare portfolio template`
- `feat: establish cybersecurity portfolio design`
- `feat: add resume-driven experience`
- `feat: build project showcase`
- `feat: add motion system`
- `fix: refine mobile layout`

Before committing:

- inspect `git diff`
- ensure unrelated changes are excluded
- run validation where appropriate

## CRITICAL

Do NOT push.

Do not run:

`git push`

Do not configure or assume the future owner's SSH credentials.

Do not change the GitHub remote to an account that has not been provided.

Local commits are allowed.

Remote publication requires explicit user instruction after the correct GitHub account and SSH setup are available.

# Scope Discipline

Do not make unrelated changes while implementing a milestone.

Do not use a requested feature as justification to:

- rewrite the entire architecture
- replace the framework
- introduce unnecessary dependencies
- redesign unrelated sections
- rewrite project documentation without reason
- change deployment settings without being asked

If a nearby issue is discovered:

1. Determine whether it blocks the current task.
2. Fix it only if it is necessary.
3. Otherwise document it for a later milestone.

# Decision Making

Use best judgment for routine implementation decisions.

Do not repeatedly ask for approval when:

- the resume provides enough information
- the design documentation provides enough direction
- the architecture is already clear
- the change is low risk and reversible

Ask only when the missing information materially affects correctness.

Never fill missing facts by guessing.

# Working Process

For substantial milestones, follow:

1. Inspect current implementation.
2. Read relevant documentation.
3. Read relevant resume/source material.
4. Determine dependencies.
5. Implement the smallest clean solution.
6. Verify locally.
7. Perform browser/visual QA when needed.
8. Review the diff.
9. Create a focused local commit when appropriate.
10. STOP before pushing.

Do not skip verification simply because the code compiles.

# New-Session Rule

At the beginning of a new Claude Code session:

1. Read this file.
2. Read `PROJECT_STATUS.md`.
3. Read the relevant project documentation.
4. Inspect the current repository state.
5. Determine what milestone is actually in progress.

Do not assume that previous chat context is accurate.

Verify the repository itself.

# Final Quality Standard

The finished site should feel like a real cybersecurity professional's portfolio, not a modified template.

It should be:

- credible
- visually distinctive
- technically polished
- information-dense without being cluttered
- easy for recruiters to scan
- memorable enough to stand out
- faithful to the person's actual experience

When forced to choose between adding more visual effects and improving clarity, choose clarity.

When forced to choose between inventing a stronger claim and accurately representing the person, choose accuracy.
