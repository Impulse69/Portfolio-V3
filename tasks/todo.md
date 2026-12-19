# Founder portfolio rebuild

## Search Console fix and name-search consolidation — December 19, 2026
- [x] Read Search Console email (19 Dec): ProfilePage "Invalid datetime value for dateModified" on isaacasamoah.com.
- [x] Use a full ISO 8601 date-time with time zone (`profileUpdatedAt`) for ProfilePage `dateModified` and the homepage sitemap `lastmod`.
- [x] Add `netlify.toml` so asamoahisaac.netlify.app (ranking but returning 404) 301-redirects every path to isaacasamoah.com; it publishes only the Search Console verification file so that stays reachable.
- [x] Build a clean release (HEAD plus these fixes, without uncommitted design work): lint, TypeScript and build passed; JSON-LD parses; zip `isaacasamoah-pages-seo-20261219.zip` matches the previous upload's 196 files.
- [x] IJW Labs founder page: link and `sameAs` now point to isaacasamoah.com (main checkout, uncommitted; release must exclude unrelated work in the same files).
- [ ] With approval: commit/push, deploy Netlify redirect, upload zip to Cloudflare Pages, release IJW Labs link fix, update GitHub profile website and repo homepage.
- [ ] User: Search Console request indexing + sitemap, Change of Address from the Netlify property, LinkedIn website link, Cloudflare www record and redirect.

Findings: the old Netlify address was the only portfolio URL in the top five for "isaac asamoah" and had started returning 404, so its signals were being lost rather than passed on. The IJW Labs founder page (ranked fourth and cited by the AI Overview) still linked to that dead address. www.isaacasamoah.com has no DNS record. Rankings for a shared name cannot be guaranteed; these changes consolidate every existing signal onto one domain.

## Complete selected-work grid — October 27, 2026
- [x] Verify Casa Moderna, Nonna Lodge public website and D Alimachi; capture authentic previews.
- [x] Add the three websites as projects 04–06 with accurate descriptions, links and case studies.
- [x] Verify six-card desktop/mobile layouts and project routes, then publish and check production.

Plan: keep the existing three flagship projects and complete a second row with Casa Moderna, Nonna Lodge website and D Alimachi. Distinguish the Nonna website from its desktop software. Reuse the existing image-led card design and preserve full website screenshots without clipping.

Verified destinations: Casa Moderna is https://casamodernagroup.com/ (singular group), confirmed by source repository and live site. User-supplied plural domain did not resolve. Nonna Lodge’s public website is https://nonna-lodge-site.vercel.app/, confirmed live and by IJW Labs’ work page; no Nonna site was present among 23 sites returned by the connected Netlify account. D Alimachi is https://dalimachi.com/, with its current public booking/tracking experience powered by Skuldrop. Stack descriptions checked against Casa Moderna README and local Nonna/Skuldrop package manifests.

Review: Added projects 04–06, three optimized authentic WebP screenshots (195 KB combined), dedicated case-study routes, updated FAQ and sitemap. Removed the duplicate Skuldrop exploration entry. Scoped the Eastern Premier image overlay to its own card so it cannot appear on new projects. Lint, TypeScript and production build passed; all six previews loaded and the new screenshots use contain framing. Desktop is a three-column, two-row grid; narrow mobile stacks without horizontal overflow. Verified Casa modal opening/closing, six sitemap routes and 200 responses for all three new case studies. Published commit 485bb84 as Netlify deploy 6ae0d89063a3f2dbca9ca12f; exact published commit confirmed through Netlify API and new cards/routes verified live. Proof: tasks/project-grid-complete-live.png.

## AWS re/Start Graduate badge — October 26, 2026
- [x] Find AWS email and verify the public badge belongs to Isaac Asamoah.
- [x] Add official re/Start artwork beside Cloud Practitioner with direct verification and accurate credential metadata.
- [x] Build, verify responsive presentation and publish the update.

Review: AWS email dated 26 October 2026 identified the re/Start Graduate badge; public Credly page verified Isaac Asamoah, AWS issuer and issue date. Added official artwork and two equal AWS cards, preserving Cloud Practitioner details. Programme completion is labelled accurately, without inventing an expiry. Lint, TypeScript and production build passed. Desktop cards sit alongside each other; mobile stacks without horizontal overflow. Published commit 2023f7d and verified both live images, public verification URL and ten structured credentials. Netlify CLI status lookup timed out; browser confirmed the new production content directly. No LinkedIn changes. Proof: tasks/aws-badges-live.png.

Plan: retain the dark AWS treatment as two equal desktop cards, stacked on mobile. Distinguish programme graduation from exam certification. Publish only the public verification URL; keep the email acceptance link private. No LinkedIn changes.

## AWS certification feature — October 15, 2026
- [x] Verify the official badge and supplied PDF; keep private exam identifiers off the public site.
- [x] Add a prominent AWS certification feature with official artwork and verification.
- [x] Verify responsive layout, build and production release.

Review: Verified official Credly recipient, issuer, issue date (14 October 2026) and expiry (14 October 2029). Added original official badge artwork, prominent dark/gold feature and direct verification links; extended Person credentials with AWS certification metadata. Kept the supplied exam-results PDF and private identifiers out of public assets. Lint, TypeScript and production build passed. Desktop and mobile layouts had no horizontal overflow, and the official badge loaded. Production commit ad07851 published as Netlify deploy 6ad0588a0c0ae8cfa3d69e7f; verified live feature and structured data. No LinkedIn activity. Screenshot: tasks/aws-certification-live.png.

Design: a full-width ink panel ahead of Google programmes, large official badge, editorial certification title and clear issue/expiry metadata. Use Credly directly rather than its embedded widget to retain accessible, consistent styling. The supplied PDF is an exam score report containing private candidate identifiers; do not publish it.

## Credentials section — October 12, 2026
- [x] Inspect all eight certificates; confirm titles, dates, issuers and public-safe identity.
- [x] Add a refined credentials section with two featured programmes and supporting course certificates.
- [x] Add accessible certificate links and matching credential structured data.
- [x] Build, check desktop/mobile layout, publish and verify production.

Review: Added two featured Google programme credentials and an expandable list of six course certificates, with unchanged original PDFs, readable previews and programme verification links. Checked all eight source documents for accurate titles, dates and public identity. Lint and production build passed. Desktop, tablet and mobile checks confirmed responsive cards and navigation without horizontal overflow; live previews loaded and the course disclosure exposed six entries. Production commit de3db0c published as Netlify deploy 6acd53fcb92cb9da4c1322b1. Live homepage and all eight PDFs returned 200; structured data contains eight credentials and the public name has no suffix. Preview: tasks/credentials-live.png.

## Skuldrop preview correction — October 7, 2026
- [x] Fit the full interface screenshot inside the company card without clipping its edges.
- [x] Build and publish the scoped fix from clean source.
- [x] Verify the live homepage and work gallery on desktop and mobile.

Review: The 16:9 screenshot was being center-cropped in a 4:3 photo card. Added a per-project contain fit and reserved space for the link strip; full navigation and hero text are now visible. Production build and prerender passed. Published company commit 2b2d5ff as deploy 6ac6768eac3378541696e362. Verified loaded preview, contain fit and no horizontal page overflow at narrow and desktop layouts; homepage uses the same corrected component. Live proof: tasks/skuldrop-framing-fixed-live.png.

## Brief
Rebuild the portfolio around Isaac Asamoah, Founder & CEO of IJW Labs. Use an editorial, premium visual identity: ivory paper, deep ink, olive accents, expressive serif typography, authentic portrait photography, and thoughtful two-dimensional motion. Remove the WebGL/3D experience and loading gate. Keep the existing Next.js platform and canonical URL. Production publication approved October 1, 2026, after local review.

## Plan
### LinkedIn identity alignment
- [x] Inspect LinkedIn and current company facts.
- [x] Align headline, About, founder experience, portrait and website links.
- [x] Add the verified LinkedIn URL to portfolio links and structured data.
- [x] Verify saved public profile and deployed website links.

LinkedIn alignment: Isaac Asamoah name already correct; saved founder-first headline, Software Development industry, grounded About section, Founder & CEO at IJW Labs from September 2026 (earliest Netlify production launch September 23, 2026 per user direction), and Portfolio/Company contact website links. Existing portrait matches portfolio. Added verified public profile to portfolio visible footer and Person sameAs, and aligned company founder source/meta/schema/link. Preserve existing education and ODG experience. No network announcement posted.

Verified October 2, 2026: LinkedIn reload preserves founder headline, IJW Labs primary organization, About, founder role dates and contact website links. Uploaded and saved matching custom banner after user enabled extension local-file uploads. Both live website pages return 200 with the LinkedIn URL, founder title and no public name suffix. Portfolio release `8a61fa8`; company release from clean selected commit `ab17a30`, Netlify deploy `6abfbb0ab51e1ef0b9a31154`. Unrelated company worktree edits preserved. Profile screenshot saved locally as `tasks/linkedin-aligned.jpg`.

### Eastern Premier replacement
- [x] Verify Eastern Premier source and replace the Freden card, case study and answer text.
- [x] Verify build, image and route; publish the replacement and confirm production.

Eastern Premier source and live concept verified; replaced shared project data, preview asset/overlay, visible answers and generated route/sitemap. Stack is HTML, CSS, JavaScript and Netlify; booking form identified as a demonstration. Lint, production build/TypeScript and diff checks passed. Production publication follows the existing release authorization.

### Image-led project cards
- [x] Find authentic project preview assets; use clearly identified concepts where needed.
- [x] Replace graphic panels with landscape image cards and restrained hover treatment.
- [x] Verify responsive layout, image loading, case-study interactions and build.

Direction: use large visual previews with softly rounded corners, no live-demo footer strip, and retain the approved project facts and crawlable links.

Validation: generated ODG and Nonna interface concepts plus the existing Freden website concept terrace asset, compressed to WebP. Replaced tall artwork with 16:10 image links, concept labels and subtle hover scaling. Lint, production build/TypeScript and whitespace checks passed. Browser confirms all images load, narrow layout has no overflow, and Nonna dialog opens/closes correctly. Production release follows the user's existing publication authorization.

- [x] Inspect repository, assets, professional references, and the official IJW Labs website.
- [x] Check in with the design direction before implementation.
- [x] Build new responsive navigation, founder introduction, work, studio, approach, and contact sections.
- [x] Write grounded project stories with accessible, working interactions.
- [x] Replace creative-developer metadata, structured data, and social preview artwork with founder positioning.
- [x] Remove obsolete 3D components and dependencies.
- [x] Verify lint, TypeScript, production build, rendered metadata, desktop and mobile behavior.
- [x] Open local preview for user review and document results.

## Review
### SEO, AEO and approved production release
- [x] Audit production site identity, hosting configuration and current official search guidance.
- [x] Add crawlable, server-rendered project case studies with unique metadata and internal links.
- [x] Improve identity metadata, structured data and visible factual answers.
- [x] Verify lint, types, production build, crawlability, routes and browser behavior.
- [x] Commit/push under the user's Git identity and deploy to the existing production site.
- [x] Verify deployed revision, live routes, metadata, sitemap, robots, images and contact.

User explicitly authorized production publication after local design and content review. Earlier no-deploy boundary is superseded by this request.

Release validation: ESLint, production build and TypeScript passed; diff whitespace check passed. All four pages contain one H1, valid JSON-LD and their canonical URLs, without public name suffixes or noindex. Homepage includes server-rendered answers and three case-study links. Sitemap lists four pages; robots permits crawling. Local case-study navigation, verified Nonna stack, layout without overflow, social image and invalid-slug 404 passed. Existing Netlify site is connected to this repository and branch. Previous published deploy: `6a6a8eb5d4354300083ed480`, commit `96199689f8d6e994d6d6c4fbe347914525f8ebcb`.

Production proof: pushed release `af1bde5ffceb557396ccb38dcdfd093fafe110d4`, attributed to Isaac Asamoah through his GitHub noreply identity. Netlify deploy `6abe425f74e8bf0008bd0c7f` reached ready in production and became the site's published deploy at `https://asamoahisaac.netlify.app`. Live HTTP checks passed for all four content pages, sitemap, robots, social image, icon and founder portrait; invalid case study returns 404. Browser confirms founder identity, crawlable links, visible answers, loaded portraits, company email links and no horizontal overflow or console errors. Google guidance confirms normal SEO foundations apply to AI search; recrawling and resulting descriptions remain search-engine controlled.

### Replace highlighted explorations
- [x] Verify two replacement projects and public links.
- [x] Replace Presscraft & Logistics and UniHostel Booking.
- [x] Verify build and rendered exploration links locally; no deployment.

Validation: lint and production build (including TypeScript) passed. Browser-rendered exploration labels and hrefs match both replacements, and the two middle projects remain. Local preview refreshed. Nothing pushed or deployed.

Replacements: ScoutingReport Africa (football scouting platform), verified through its source canonical and live `https://scoutingreportafrica.com` homepage; RentFlow (desktop rental software, source code), verified through the local README and accessible public `https://github.com/Impulse69/Rentflow-app` repository. Portfolio Builder and ExpenseTracker retained.

### Nonna Lodge correction
- [x] Verify the application stack and hospitality workflows from implementation evidence.
- [x] Correct the project story and artwork labels.
- [x] Rebuild and verify the local case study without deployment.

Validation: lint, production build (including TypeScript) and diff checks passed. The local browser's Nonna Lodge dialog shows hospitality management, the verified stack and actual hotel modules; rental, cashbook, Prisma and SMS provider references are absent from the portfolio source. Local preview remains open on the corrected dialog. Nothing pushed or deployed.

Implementation evidence: `C:/Users/User/Hotel-gig/docs/superpowers/specs/2026-07-12-electron-rebuild-design.md` identifies the Nonna Lodge PMS rebuild. `app/package.json`, `app/src/main/index.ts`, `app/src/main/server/index.ts`, `app/src/main/server/db/index.ts`, `app/src/main/server/db/schema.ts` and `app/src/main/print.ts` verify Electron, React, TypeScript, Tailwind CSS, Fastify, Drizzle ORM, SQLite, LAN workstations, hospitality workflows and print/PDF output. Removed unsupported Prisma, SMS provider, cashbook and Python/Flet replacement claims. Root Python files are the earlier implementation; Rentflow is a separate event-rental product.

Completed October 1, 2026. Local production preview: http://localhost:3000.

- New founder-first editorial page: portrait hero, selected client projects with native dialogs, IJW Labs feature, biography, approach accordion, and email/contact links.
- Founder role verified against IJW Labs' live company and founder pages. Project details come from previously supplied professional references; they were not independently reconfirmed with clients during this rebuild.
- Founder title, descriptions, canonical URL, generated social image, Google verification, and linked Person/Organization/ProfilePage schema verified in server-rendered HTML.
- Social image, SVG icon, sitemap and robots routes return HTTP 200. No missing images or canvas elements found in rendered browser checks.
- `npm.cmd run lint`, `npx.cmd tsc --noEmit`, `npm.cmd run build` and `git diff --check` passed.
- Browser verified: desktop visual layout; narrow mobile layout with no horizontal overflow; mobile menu click, keyboard Tab order, Escape and focus restoration; ODG case-study dialog opening, initial focus, Escape close, scroll unlock and focus restoration; exclusive approach accordion; copy-email success feedback. No browser error/warning logs found in inspected preview.
- Replaced old 3D components and removed 62 obsolete dependency packages. Unused legacy public frame assets remain on disk but are not referenced or requested by the rebuilt site. Automatic approval review blocked recursive removal of that unused directory; no further removal was attempted.
- Review found a critical advisory in the pre-existing Next.js 16.1.4 dependency. Upgraded Next.js and matching eslint-config-next to pinned 16.3.8 and revalidated. npm audit now reports no critical issue and no flagged Next.js dependency. Nine other dependency advisories remain (one low, two moderate, six high); broad dependency remediation was outside this redesign.
- No commit, push, deployment, external contact message, or form submission. Search and AI Overview changes require a later approved deployment and recrawl; local edits do not change the live site or guarantee search wording.
# Skuldrop portfolio addition — October 7, 2026

- [x] Verify the deployed address and product description against current source.
- [x] Add Skuldrop to the personal portfolio and IJW Labs project gallery.
- [x] Build both sites and verify the new links and preview.
- [x] Publish only the intended changes and check both live portfolios.

Review: Verified current Skuldrop source and the live D Alimachi tenant website. Added the personal portfolio link and a featured IJW Labs gallery card with a real screenshot and 480/960/1400 WebP variants. Personal lint and Next.js production build passed; company Vite build and nine-page prerender passed. Published personal commit c08ae1b (Netlify deploy 6ac66e393f38a6000886ed07) and company commit 9620343 (deploy 6ac66e5949e960c9bf1a75d5). Browser checks confirmed both live links and the loaded company image. Unrelated company VoiceWidget, webhook and task changes were excluded through a clean release worktree. Screenshots: tasks/skuldrop-personal-live.png and tasks/skuldrop-company-live.png.
