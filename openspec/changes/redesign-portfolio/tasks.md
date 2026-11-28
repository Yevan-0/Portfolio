# Tasks

## 1. Setup

- [x] 1.1 Clone https://github.com/Yevan-0/Portfolio into `D:\Projects\Portfolio` without losing `openspec/`, create branch `redesign`; verify `git log` shows history and `openspec list` still shows this change
- [ ] 1.2 Install dependencies, add `.env.local` with `GITHUB_USERNAME` and `GITHUB_TOKEN` (git-ignored, supplied by the owner), read the relevant guides in `node_modules/next/dist/docs/`; verify `npm run dev` serves the current site

## 2. Theme and shell

- [x] 2.1 Define colour and font tokens, remove old fonts and global styles; verify black background, new fonts and AA text contrast in the browser
- [x] 2.2 Build the construction-line SVG components and reveal motion with reduced-motion support; verify links under lines stay clickable and reduced motion shows static content
- [x] 2.3 Build navigation, numbered section wrapper and footer; verify keyboard focus, mobile menu closing on selection, and section links from a non-home route
- [x] 2.4 Build the Hero and remove the loader; verify name and role show on first load and get the owner's approval of the style before continuing
- [x] 2.5 Add the Hero portrait (path and alt text in JSON) with a canvas golden-spiral pixel reveal; verify partial and complete frames, 360 px layout and the reduced-motion static image
- [x] 2.6 Restyle the Hero and header after vadimcarazan.com with the cut-out portrait; verify at 360 and 1440 px
- [ ] 2.7 Add the owner's signature to the Hero as a drawn line, once supplied; verify with reduced motion
- [x] 2.8 Float the portrait pixels on mouse hover and re-form on leave; verify empty area, hover, leave and reduced motion
- [x] 2.9 Add Shopify-style Hero motion (line and name intro, pointer depth, dust, pinned scroll zoom and pixel dissolve); verify desktop, phone, reduced motion and short screens
- [x] 2.10 Open with a Shopify-style loading box: pixels fill the box, disperse, then build the portrait; verify each phase and reduced motion
- [x] 2.11 Fill the Hero backdrop and add the flash-and-rip scroll transition into the next section; verify desktop, phone, scroll back, clicks and reduced motion
- [x] 2.12 Remove the outline from the tear and give it a grainy edge with a starry sky inside; verify desktop and phone
- [x] 2.13 Add floating stars across every page that move with the mouse; verify links stay clickable
- [x] 2.14 Add damiandc.com-style interactions (cursor, progress, active nav, scroll-lit About, terminal stack, sideways projects with demo screenshots, filling timeline); verify desktop, phone, keyboard and reduced motion
- [x] 2.15 Add Shopify-style text and component transitions (masked titles, entrances, drop caps, torn cream chapters, chapter index); verify desktop, phone and reduced motion
- [x] 2.16 Add Lenis smooth scrolling; verify wheel, in-page links, page navigation and reduced motion
- [x] 2.17 Replace the sideways cards with a product-style showcase and a 3D keyboard that breaks apart; verify desktop, phone and reduced motion
- [x] 2.18 Make the keyboard keys spell each featured project name; verify desktop, phone and reduced motion
- [x] 2.19 Make the site work well on phones (short and landscape Hero, timeline, keyboard scene, terminal, touch targets); verify with touch emulation
- [x] 2.20 Optimize for a Moto G4 (throttled CPU and slow 4G): measure before and after, lighten phone effects
- [x] 2.21 Show a pixel box loader until the page has loaded, without locking scroll

## 3. Content and sections

- [x] 3.1 Create the `content/*.json` files and `lib/content.ts` validation, and hide empty sections and their nav links; verify by emptying one list, and that a removed required field fails the build naming file and field
- [x] 3.2 Build About, Experience and Timeline (Panaceata US as current role), and Stack, using owner-approved text; verify no mention of IMI Games as current and no placeholders
- [x] 3.3 Build Résumé with CV download or "CV request" email fallback; verify both states
- [x] 3.4 Build Contact with email, LinkedIn (no tracking parameters) and GitHub; verify each link
- [x] 3.5 Build Photo Gallery from owner photos with captions, dates and alt text; verify lazy loading in the network panel and no GPS metadata in committed files

- [x] 3.6 Move every remaining hard-coded string (headings, nav, buttons, labels, alt text, metadata, not-found text, GitHub fallback) into JSON; verify by searching components for literal copy and by editing one value
- [x] 3.7 Add a 3D camera before the gallery that breaks apart, and use its parts as gallery elements
- [x] 3.8 Build the /lab-yevanda page with the effects and 3D models, linked from the footer

## 4. Projects

- [x] 4.1 Fill `content/projects.json`: featured `torii-game`, Highway Rush, `target-hunter`, `credit-card-fraud-detection`; archive `news-scraper`, `name-gen`, `OOP-Tutorial`, `Recipe-Manager`, with slugs, tags and image paths; verify repo and live links resolve
- [x] 4.2 Build the Selected Work list, archive list and image placeholder; verify all details are visible without hover at 360 px and that moving an entry between lists works through JSON only
- [x] 4.3 Build `/projects/[slug]` with metadata, next and back links and not-found handling, using owner-approved case-study text; verify all slugs build, an unknown slug is not found, and a project without a demo shows no demo link

## 5. GitHub

- [x] 5.1 Harden `lib/github.ts` (status checks, `null` on failure, server-only, hourly revalidation); verify the build succeeds with no token and with an invalid token
- [ ] 5.2 Restyle the GitHub section with profile, graph, top repositories and fallback; verify both states and that the token is absent from client output

## 6. Cleanup and integration

- [x] 6.1 Delete unused old components, images, fonts and `public/projects.json`, document in the README how to edit content and add a project; verify no references remain and `npm run lint` and `npm run build` pass
- [ ] 6.2 Check all pages at 360, 768, 1440 and 1920 px, keyboard-only and reduced motion, with section order matching the spec; record results

## Workflow follow-up

- Deploy a preview, then merge to the main branch with the owner's approval.
- Archive the change.
