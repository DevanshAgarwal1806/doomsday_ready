# Doomsday Dossier: Build Roadmap

An unofficial, interactive fan guide to *Avengers: Doomsday* (in theaters **Dec 18, 2026**).
**Target: live on Vercel by Dec 17, 2026.** Everything ships in one launch.

Legend: `[ ]` to do · `[~]` in progress · `[x]` done · 🔒 = gate (needs your OK before moving on)

---

## Ground rules (apply to every phase)
- **Official sources only.** Allowed: on screen (films, series, official trailers and clips), official text (marvel.com, Disney+, press releases, official socials), and on-record quotes from the cast and crew (e.g. Kevin Feige), credited by name and linked. **No fan theories, no press interpretation.**
- Every fact carries a source. Badges: **ON SCREEN · OFFICIAL · QUOTED**.
- Library scope: MCU films and Disney+ series, the Fox X-Men films, the Raimi and Webb Spider-Man films, and the Netflix Defenders shows. **Excluded:** animated titles, Agents of S.H.I.E.L.D. and the other ABC/Hulu shows, and the Sony Venom-verse.
- Git commits are authored by **Devansh Agarwal only**, with no Claude attribution lines.
- The TMDB token stays in `.env.local` and is never committed or printed.
- Design must not look like AI slop. Concept: **"The Latverian Dossier"**.

## Strategy (why this order)
1. **Setup first**, so nothing sensitive gets committed.
2. **Design preview next** 🔒. The look is locked before any page code is written, so nothing has to be rebuilt later.
3. **Content research runs while you review the design.** Research is the largest and riskiest job (100+ titles, all checked against official sources), and it doesn't depend on the design, so no time is lost waiting.
4. **Foundation before pages.** Design tokens, layout, spoiler shield and data types are built once and reused everywhere.
5. **Pages in order of importance to Doomsday**, so the most valuable pages are finished first if time gets tight.
6. **QA and source audit**, then **ship**.

---

## Phase 0: Setup
- [x] Move the TMDB token from `api_key.txt` into `.env.local` (`TMDB_READ_TOKEN=`), then delete `api_key.txt` (token tested against the TMDB API: OK)
- [x] `git init` (branch `main`), `.gitignore` (covers `.env*`, `api_key.txt`, `node_modules`, `.next`, `out`)
- [x] Remote `origin` → github.com/DevanshAgarwal1806/doomsday_ready (empty public repo, verified)
- [x] Confirm the commit author is the user's identity only (Devansh Agarwal)

## Phase 1: UI design preview 🔒
- [x] Style tile: colors, type, stamps, buttons, cards, Earth colors
- [x] Home (desktop): hero, countdown, first scroll-story scene
- [x] Library (desktop): poster grid + filters + one expanded card
- [x] Multiverse map (desktop): Earth starfield + one open Earth file
- [x] Doom's Trail (desktop): evidence board
- [x] Watch lists (desktop): four lists, struck-off items, progress ring
- [x] Character page (desktop): Doom profile
- [x] Mobile: Home + Watch lists
- [x] Send the claude.ai link to the user
- [x] Revise based on feedback (waiting on the user). Canvas: https://claude.ai/artifact/QxakGG8in3TMHGZFzF51EH
- [x] 🔒 **User approves the design** (v2: realistic 3D Earths, glass, Doom hero, scroll motion; fan art OK for images)

## Phase 2: Content research and data (official sources only)
- [x] Title master list: every in-scope title with release date, phase/franchise, type, runtime, Earth, TMDB id
- [x] Short plot + full plot for every title (on-screen events only, in our own words)
- [x] Main characters per title
- [x] Post-credit scenes for every title (on-screen description; payoff only where a later title shows it)
- [x] Earths named on screen + which titles and characters belong to each
- [x] In-universe timeline dates (as shown or stated on screen)
- [x] Essential characters: backstory, powers, home Earth, key appearances, last seen
- [x] Doom's Trail: every Doom appearance verified against official footage or clips
- [x] Doomsday facts: official synopsis, official cast announcements, release info, formats, rating
- [x] Official trailers (YouTube IDs from Marvel's channel) + on-screen-only breakdowns
- [x] Watch lists: verify the Disney+ official 15; build Recommended / Deep Dive / Everything
- [~] Cast and crew quotes (Feige "not a Tony Stark variant": original source not found yet, so left out) (Feige, the Russos, the cast): original source verified for each
- [x] Doom primer: comics history (from official Marvel comics info)

## Phase 3: Foundation
- [x] Scaffold Next.js (App Router, TypeScript, Tailwind, static export)
- [x] Design tokens, fonts, textures from the approved design
- [x] Layout: nav, footer, unofficial-fan-site disclaimer, TMDB attribution
- [x] Typed data models + **source check** (the build fails if any record has no source)
- [x] TMDB fetch script (posters, backdrops, headshots), using the token from `.env.local`
- [x] Spoiler shield ("How far have you watched?")
- [x] Global search (Ctrl+K)
- [x] Smooth scroll + motion setup (Lenis, GSAP, Motion), with reduced-motion support

## Phase 4: Pages (in order of importance)
- [x] Home: hero, live countdown, "How we got here" scroll story
- [x] Watch lists: four nested lists, strike-off checklist, progress, share link
- [x] Doom's Trail: evidence board + Doom's Collection + Doom primer
- [x] Library: grid, filters, sorting, expandable plots
- [x] Title pages: full plot, characters, Earth, timeline spot, post-credit scenes
- [x] Characters: index + profile pages + relationship web
- [x] Multiverse map
- [x] Timeline (in-universe / release-order toggle)
- [x] Post-credit scenes database
- [x] Trailers
- [x] Release info + FAQ
- [x] About / Sources / Credits

## Phase 5: Polish
- [x] Motion pass (scroll story, card tilt, strike-through, stamps)
- [~] Mobile pass (home, watch lists, title pages, Doom checked)
- [ ] Accessibility (contrast, keyboard, focus, reduced motion)
- [ ] Performance (image sizes, lazy loading, bundle size)
- [ ] SEO: metadata, Open Graph images, favicon, sitemap

## Phase 6: QA
- [x] `npm run build` passes (types, lint, source check)
- [ ] Click through every page in the browser at desktop and mobile widths
- [ ] Final source audit of every Doomsday-related claim
- [x] Spoiler shield and watch-progress saving work

## Phase 7: Ship
- [ ] Get the GitHub repo URL from the user, add it as `origin`, push (the user signs in to GitHub in the browser on the first push)
- [ ] Import the repo into Vercel and add `TMDB_READ_TOKEN` as an environment variable
- [ ] Check the live `*.vercel.app` URL end to end
- [ ] Hand over the link 🎉

## Deferred (can only happen after Dec 18)
- [ ] Doomsday's own post-credit scenes and "what it means" (spoiler-gated)

---

## Progress log
| Date | Update |
|---|---|
| 2026-12-14 | Roadmap created. Plan approved. |
| 2026-12-14 | Git initialized, remote added, secrets gitignored. Any installs go in a conda env. |
| 2026-12-14 | Phase 0 done. Phase 1: design canvas with 9 frames sent for review. |
| 2026-12-14 | Design v2 direction approved ("go ahead"); user inspiration images applied (portal ring, floating stats, vertical text, horizon arc). |
| 2026-12-14 | Phase 3 foundation + Home page built: R3F realistic Earths, Doom hero, countdown, scroll story, watch-list cards, Doom's latest, official facts. TMDB data for all 80 titles. Doom's Trail researched (8 on-screen cases; disputed details left out). |
| 2026-12-14 | All pages built (120 static pages). Source-check build gate added. Lint clean. Watch progress, spoiler shield and search tested in a real browser. 2026 titles without verifiable plots use official synopses only. |
| 2026-12-14 | Added "Per recaps" plots for 5 titles from 2026 (Brand New Day, VisionQuest, Wonder Man, Daredevil: Born Again S2, Punisher special). Only points that 2+ published recaps agree on, with every recap linked. Shown separately from on-screen and official facts. The build fails if a recap has fewer than 2 linked sources. |
| 2026-12-14 | Spacing pass: every page now uses the same width and side padding as the headers, and the nav lines up with the content. Search redesigned (grouped results, keyboard hints, actor matches), and the page no longer scrolls behind search or title pop-ups. Shuri added. |
| 2026-12-14 | Fox X-Men films merged into Earth-10005: Deadpool & Wolverine names it on screen as the universe whose anchor, Logan, died. Gambit is marked as from the Void (TVA). Nav bar padding evened out. Scrollbars styled in the site colors. |
| 2026-12-15 | Phone/tablet menu is now a side drawer. Story order fixed: each universe runs on its own clock (timeline lanes each start from their own beginning, and the watch list groups by universe). Deadpool & Wolverine placed after Logan. |
| 2026-12-15 | Long reads: every film page now has a "Read the full plot" section and every series an episode-by-episode guide (79 titles), and 13 character pages have a full biography, all from Wikipedia with per-section CC BY-SA credit and revision links. Multiverse: a "tap any universe" prompt, and a one-to-two paragraph on-screen write-up for each universe. Home page: new section linking to the Multiverse and Characters pages. |
| 2026-12-15 | Vercel Web Analytics added (cookieless visit counts); About page says so. |
| 2026-12-15 | New page /new-here, "The story so far": everything before Doomsday in 12 illustrated chapters (tap-through Infinity Stones, the Snap fading half the faces, Civil War sides, the shield handover, the timeline branching, the three Spider-Men, the new teams, Earth-828/10005, Doom's case list). Linked from a new home section, the hero, and search. On-screen events only.
| 2026-12-15 | Hero buttons regrouped, with a highlighted "New to Marvel?" card; "New here?" added to the nav (highlighted) and side menu. On desktop the spoiler toggle is icon-only so everything fits. |
| 2026-12-15 | Search & sharing setup: sitemap.xml (119 pages), robots.txt, canonical links on every page, a share-preview image for the site, and film backdrops as previews for title pages. Next: verify the site in Google Search Console and submit the sitemap. |
| 2026-12-15 | Hover preloading: confirmed working on the live site (Linux build). Added a post-build step that fixes a Windows-only Next.js file-naming bug, so local builds match. |
| 2026-12-16 | Home loading screen: on a fresh visit it covers the hero while Doom and the Earth textures load (real progress, 7s cap), then lifts away and the intro plays. Arriving from another page, Doom and the Earths fade in instead. "No time for 80 titles?" expanded (quick facts, what you'll learn, all 12 chapters with posters) on official Doomsday art. |
| 2026-12-17 | Newcomer section made compact (fits one screen on desktop; swipeable poster row on phones), gap added above it, portrait Doomsday poster as the phone background. |
| 2026-12-18 | Release day. Doomsday added as a title (Library, Timeline, search, Everything list; TMDB + Wikipedia plot). New /doomsday spoiler file: spoiler-free post-credits answer (Disney via IGN + 2+ recaps), then, behind a gate, how it ends, who dies, worlds lost, Doom's collection, credits scenes and the full Wikipedia plot. Ticking Doomsday as watched unlocks spoiler notes on character pages, the multiverse map, Doom's Trail (case 09), the primer finale. Hero/countdown/release FAQ switched to 'now in theaters'; watch lists end with a Doomsday finish line; Secret Wars date (Dec 17, 2027) added. Refresh the plot with: npx tsx scripts/fetch-wiki.ts titles avengers-doomsday |
| 2026-12-18 | /doomsday becomes the theory hub (user decision: fan theories allowed on this page only, each stamped THEORY and credited with a link). Added: "Doom wins" verdict with counts; an interactive Collapse stepper (play/step through each world lost); a 39-card flip-card Roll call with filters (Wikipedia + TIME); a Theory board with 30 attributed theories in 7 topics (the other Stark, Doom's face, Red Hulks, Thor and the fallen, Maguire's world, Ant-Man/Quantum Realm, Secret Wars) and "buy it / doubt it" verdicts saved to a local scorecard; credits scenes link to their theories; a "Details people spotted" strip; jump chips. Footer and About now say theories appear only on the spoiler file. Data: data/theories.ts, data/rollcall.ts |
| 2026-12-18 | /doomsday redesign after feedback ("looks AI generated", "looks trash"): the ending is now the official throne still with "Doom wins." over it and the five beats as a labelled editorial list (stat boxes removed). The planet stepper is replaced by "Worlds lost": one obituary-style entry per world (cause, who did it, who was there), which cracks, darkens, is struck through and stamped LOST as it scrolls in; ends on Doom's green world, stamped CLAIMED. |
