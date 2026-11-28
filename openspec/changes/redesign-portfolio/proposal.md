# Proposal

## Why

The current portfolio (https://github.com/Yevan-0/Portfolio) is themed around a game character, with a "Welcome" loader, marquee banners and skill pills. It reads as childish and does not present its owner as a software engineer. It also states an outdated job.

## What Changes

- **BREAKING**: Remove the Omen/Valorant theme, purple palette, "Welcome" loader, marquee banners, technology image slider, skill pills and their image and font assets.
- New visual language modelled on Shopify Editions Winter '26: black background, faint geometric construction lines, sans-serif type mixed with italic serif, restrained scroll motion. No classical paintings, and no Shopify assets, fonts or copy.
- New home page structure modelled on damiandc.com: Hero, About, Experience and Timeline, Stack, Selected Work, GitHub, Résumé, Photo Gallery, Contact, footer. Structure only; no content or code is copied.
- New case-study page for each project.
- Keep the live GitHub section, restyled, and make it fail gracefully.
- Update the current role: Technical Marketing Engineer Intern at Panaceata US, replacing the IMI Games internship.
- Store all displayed text, details and data in editable JSON files, validated at build time. Live GitHub data is the exception.
- Restructure projects from https://github.com/Yevan-0 into featured case studies (`torii-game`, Highway Rush, `target-hunter`, `credit-card-fraud-detection`) and an archive list (`news-scraper`, `name-gen`, `OOP-Tutorial`, `Recipe-Manager`). Face Filter, Web Scraper and `pepper-chat-bot` are not listed.
- Fix broken project image paths.
- Keep Next.js as the framework.

Out of scope: Services, pricing and Privacy pages, a contact form, a CMS, a blog, and a leadership section.

## Capabilities

### New Capabilities

- `site-structure`: home page sections, their order, navigation, footer and profile content.
- `visual-theme`: colours, typography, construction-line decoration, motion, responsiveness and accessibility.
- `project-showcase`: Selected Work list, archive list and per-project case-study pages.
- `content-management`: JSON-driven content and its validation.
- `github-activity`: live GitHub profile, contributions and repositories.
- `resume-and-contact`: résumé access and contact channels.
- `photo-gallery`: photography section.

### Modified Capabilities

None. `openspec/specs/` is empty.

## Impact

- The existing repository is brought into `D:\Projects\Portfolio`, alongside `openspec/`. Almost all of `app/` and `public/` is replaced.
- Dependencies stay: Next.js 16, React 19, Tailwind CSS 4, Framer Motion, TypeScript.
- Environment variables stay: `GITHUB_USERNAME`, `GITHUB_TOKEN`.
- Content needed from the owner: timeline entries, internship details, project case-study text, CV PDF, photographs. More projects will be added later through JSON.
