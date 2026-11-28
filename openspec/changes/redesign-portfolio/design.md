# Design

## Context

- Source: https://github.com/Yevan-0/Portfolio. Next.js 16.2.3 App Router, React 19.2.4, Tailwind CSS 4, Framer Motion, TypeScript. One page. `D:\Projects\Portfolio` currently holds only `openspec/`.
- The repo's `AGENTS.md` requires reading `node_modules/next/dist/docs/` before writing code, because this Next.js version has breaking changes.
- Observed defects: `public/projects.json` image paths are wrong and unused (images are picked by array index); `projects.json` is read with a top-level await in `page.tsx`; `lib/github.ts` has no error handling.
- Reference limits: only the loading screens of both reference sites could be viewed. Their structure and text came from fetched HTML. Motion and later-scroll visuals of Shopify Editions are unverified.

## Goals / Non-Goals

**Goals:**
- Static-first pages, server components by default, content editable without touching layout.

**Non-Goals:**
- WebGL, smooth-scroll hijacking, pixel replication of either reference.
- Light theme, internationalisation, analytics.

## Decisions

- **Bring the repo into the existing folder** (clone history into `D:\Projects\Portfolio`, keeping `openspec/`) and work on a `redesign` branch. Alternative: new repo, rejected because it loses history and deployment linkage.
- **Rebuild `app/` rather than restyle.** Existing components are tied to the old theme. `lib/github.ts` is reused and hardened.
- **Routes:** `/` and `/projects/[slug]`, statically generated from project data; unknown slugs return not-found.
- **JSON files in `content/`** (`site.json` for metadata, navigation and UI labels; `profile.json`; `timeline.json`; `stack.json`; `projects.json` with `featured` and `archive` arrays; `photos.json`), imported through one `lib/content.ts` that checks them against TypeScript types and throws with file and field. No new dependency. Alternatives: TypeScript data modules (owner asked for JSON), a schema library (not needed at this size), a CMS (out of scope).
- **Design tokens in Tailwind 4 `@theme`.** Fonts through `next/font/google`: Inter for sans, Instrument Serif italic for accents, JetBrains Mono for labels. Replaces Hanson and Monument Extended.
- **Construction lines as inline SVG** components (lines, circles, golden-ratio squares), `aria-hidden` and `pointer-events: none`, drawn in with Framer Motion. Alternative: background images (not crisp, cannot animate).
- **Client components only for motion and the mobile menu.** Reduced motion handled globally.
- **GitHub data:** server-only fetch with one hour revalidation; each request checks status and returns `null` on failure; the section renders a fallback.
- **Images:** JSON holds paths under `public/` and alt text; render with `next/image` using fixed aspect ratios. Strip EXIF from photos before committing.
- **Content gating:** empty content arrays hide the section and its nav link.

## Risks / Trade-offs

- [Style judged from limited evidence] → Review the hero and one section in the browser before building the rest.
- [Owner content missing: timeline, case studies, CV, photos] → Gating and the email fallback keep the site shippable; draft copy from the repos only for owner approval.
- [`target-hunter` and `credit-card-fraud-detection` have little visual material] → Use the line-art placeholder when no good image exists.
- [Black design with faint lines can look empty] → Rely on type scale and project imagery.
- [Next.js API differences] → Read the bundled docs first.

## Migration Plan

Build on `redesign`, check a preview deployment, then merge to the main branch. Roll back by reverting the merge. Merging and deploying need the owner's approval.

## Open Questions

- Exact internship start date and responsibilities.
- Further changes the owner has in mind, to be folded in with an update to this change.
