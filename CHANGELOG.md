# Changelog

All notable **technical** changes to [Notes](https://notes.antoniwan.online) are documented here (site, product, and engineering). Published notes and copy edits live in git, not in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [SemVer](https://semver.org/).

When bumping `package.json` version, run `pnpm changelog:since` (or follow the project skill) and prepend a new section.

[6.13.2] through [6.21.0] is one ChatGPT Codex and Astra batch at full power, Max setting. Months of site work, shipped in days.

## [7.21.0] — 2026-12-27

### Added

- The Field Guide cover wears a kraft paper tag on its elastic band, "beta · still writing" ("sigo escribiendo" in Spanish), while the guide is still being written. It's drawn into the cover SVG; screen readers get a hidden "Beta" line under the title instead. The tag text lives in `FIELD_GUIDE_COPY.tag`; remove it there (and the prop) when the guide leaves beta.

## [7.20.2] — 2026-12-26

### Fixed

- Structured data names the author Antonio Rodríguez Martínez, with accents, as antoniwan.online and the other sites do for the same `@id`. The plain spelling is an alternate name; pages, feeds and the footer are unchanged.

## [7.20.1] — 2026-12-26

### Changed

- Home's two lead highlights are back to the constrained 16:10 cards with a 3-line description; the tall 4:5 and 1:1 crops from 7.20.0 are gone, and the dead overrides behind them removed. `docs/design-system.md` now records the choice.

## [7.20.0] — 2026-12-25

The approved mocks from the interface smoothing pass (design canvas, 2026-12-23), built. No post text changed.

### Changed

- Home: the two lead highlights finally show as designed (a tall 4:5 card and a square one, with their full descriptions). A specificity tie with PostCard had hidden that layout since it was written.
- Tag pages are subject pages like category pages: "← Every topic", an italic subtitle, one plain count line, a Writings heading over the shared 1–2–3 column grid on `--grid-gap`, and Related topics as its own section. No boxes, no fake controls.
- Series pages list parts as rows (image beside the words) instead of full-width posters, with room above the footer and a sans "Part" label.
- The 404 page has ways back in: a search field (to Browse), links to Browse, Archive, Field Guide and Home, the archive quote as a plain pull-quote (no marigold box), and a line for Spanish readers.
- Phone and tablet search opens as a full sheet with Cancel and a "See all results in Browse" row, instead of a panel floating over the article.
- Field Guide entries: body text in Source Serif at one size for paragraphs and lists; on phones and tablets the topic's other entries sit as an italic line under the byline; the date no longer breaks.
- Back to top is quiet: page-colored, a hairline, a purple arrow, 44px.

### Fixed

- Archive's side-by-side cards now get their intended 4-line description and alignment (same specificity tie).
- `astro check` crashed after the Astro 7.5 bump (#132) because a beta `@emnapi/runtime` paired with an older `@emnapi/core`; a scoped pnpm override restores it.

## [7.19.0] — 2026-12-23

Interface smoothing pass (four parallel audits: site chrome, post reading, home and listings, Field Guide). Bug and rule fixes only; the bigger visual proposals wait for mocks. No post text changed.

### Fixed

- Review score cards were about 100px too tall: an unlayered prose rule beat their type sizes and paragraph margins leaked in. `.post-prose` paragraphs now skip `.not-prose` blocks, and the verdict uses the aside token for its width.
- Focus is drawn once: a keyboard-only outline. Mouse clicks no longer leave a purple box on links, and cards, search results and the logo no longer show two rings.
- Tag chips and counts on tag pages now pass 4.5:1 in light mode (island and becoming inks darkened, count opacity removed).
- Card images on Home and tag pages were 400px files stretched into cards up to 750px wide; the card `sizes` hint now asks for the right file.
- Search: the field is 16px so iPhones stop zooming on focus, and result badges use neutral tokens instead of Tailwind orange, blue and grey.
- Field Guide: an entry no longer lists itself under "Also on …"; the horizontal rule above the topic list on smaller screens is gone; the search box loses its blue plugin ring and its placeholder passes contrast in dark mode; the eyebrow diamond is gold, not marigold.
- Lantern no longer dims the whole poem when the pointer rests between stanzas.

### Changed

- Links inside posts get a faint 1px purple underline, so they no longer rely on color alone.
- Post descriptions under the title are Fraunces italic, as the design system says.
- Code blocks use `github-dark-default`, whose comments pass contrast.

## [7.18.0] — 2026-12-12

Second search review (four parallel audits of the built site, the live site, structured data, and the Spanish side). Code only; no post text changed.

### Fixed

- Meta descriptions that were too long got cut mid-sentence ("…a third of the way in, the"), lost their punctuation, and sometimes kept double spaces; 27 posts were affected. They now keep whole sentences, or cut at a word with "…", and never pass 160 characters.
- Links to Notes pages written with a trailing slash (`/p/good-sheep/`) now point at the canonical slashless URL, in pages and in the feeds, instead of a redirect.
- The 404 page no longer declares a canonical URL.
- The Spanish feed's channel link points at `/es`, not the English home page.
- Tag pages' breadcrumb JSON-LD points at `/browse` instead of a `#topics` fragment.

### Changed

- Every page with a generated social card says its size (`og:image:width` 1200, `og:image:height` 630, `og:image:type`), so link previews can render before downloading it. Twitter tags use `name=`.
- The site-wide `WebSite` JSON-LD says it publishes in `en-US` and `es-PR` (it said `en-US` on Spanish pages too).
- Collection pages give each listed post one `articleSection` (its main category), the same as the post page.
- Series pages follow the tag rule: fewer than three parts and the page stays up for readers but is `noindex` and out of the sitemap (all three current series have two parts). Series pages and `/es` now carry a sitemap `lastmod`.
- Sitemap `xhtml:link` alternates include `x-default` (the English page), matching each page head.
- `/series` redirects to `/browse` instead of 404ing. `robots.txt` disallows `/api/`.

## [7.17.7] — 2026-12-12

### Changed

- Field Guide entries are `noindex, follow` and leave the sitemap, which goes from about 775 addresses to about 190, led by the essays. Google had stopped indexing most of the site after 586 short entries arrived at once. The cover and the three shelves stay indexable in both languages and still link to every entry. One switch, `FIELD_GUIDE_ENTRIES_INDEXABLE` in `src/data/fieldGuide.ts`, brings them back.

## [7.17.6] — 2026-12-12

### Fixed

- The Markdown copy of each post (`/p/<slug>.md`, made for AI agents) now answers with `X-Robots-Tag: noindex`. Google was crawling those copies as duplicates of the essays, and Search Console counted them under "Crawled - currently not indexed". Agents still read them; search engines keep only the page.

## [7.17.5] — 2026-12-08

Framework and dependency update. `pnpm audit` goes from 41 advisories (1 critical, 25 high) to none.

### Changed

- Astro 7.4.4 → 7.4.14, which fixes an XSS advisory in dynamic tag names and an image-endpoint file-read advisory. `@astrojs/mdx` 8.1.6, `@astrojs/markdown-remark` 7.3.10, `@astrojs/rss` 4.0.20, `@astrojs/sitemap` 3.7.7.
- `@astrojs/vercel` 11 → 12. Its only breaking changes are about Node 20 and Node 26; this site builds on Node 22, so functions stay on `nodejs22.x`.
- Tailwind 4.3.5, sharp 0.35.6, `@vercel/speed-insights` 2.1.1, js-yaml 5.5.1.
- Dev tools: Stylelint 18, ESLint 10.16, Prettier 3.10, Vitest 5.1, Playwright 1.65.2, and patch updates to the rest. TypeScript stays on 6: `@astrojs/check` and `@typescript-eslint` don't support 7 yet.
- Node 22.23.5 in `.nvmrc` (latest 22.x).
- `vite.css.devSourcemap` becomes `vite.dev.sourcemap.css`, which silences a Vite 8.4 deprecation warning on every build.

### Security

- Scoped `pnpm` overrides for transitive advisories the parents haven't picked up yet: `cross-spawn` ≥7.1.1, `zod` ≥4.6.6, `fast-uri` ≥3.1.9, and `tar` 8 under `@mapbox/node-pre-gyp`. Each is explained in `pnpm-workspace.yaml`.

## [7.17.4] — 2026-11-15

### Added

- Stats now receives the site's uncaught script errors (`data-errors="true"`), shown in its Errors tab (Umami 3.5.0). Umami strips emails, tokens, and query strings from each report, and `statsBeforeSend` still drops `?q=`.

## [7.17.3] — 2026-11-11

### Added

- The home page answers a request for Markdown (`Accept: text/markdown`) with the site's `llms.txt` as `text/markdown`, and both versions of the home page carry `Vary: Accept`. Browsers still get the HTML page.
- Agents that ask for Markdown (`Accept: text/markdown`) at an address with no page now get a short Markdown 404 that links to `/llms.txt`, the sitemap, and the home page. The status stays 404, and browsers get the same HTML 404 page as before. The page is a small on-demand endpoint (`src/pages/agent-404.md.ts`) that `vercel.json` reaches only after the static files miss.

## [7.17.2] — 2026-10-30

A tag URL never 404s, and titles fit search results.

### Fixed

- Every tag that has ever had a page is listed in `src/data/tagPageHistory.ts` (gathered from the full git history). When no post carries one any more, it redirects to its successor in `RETIRED_TAG_REDIRECTS`, or else to the topic index, `/browse#topics`. About 185 old tag URLs that returned 404 now land there. Tests fail if a built tag is missing from the history or a retired tag points at a missing page.
- Stripped tags and aliases whose canonical tag has no page also go to the topic index instead of plain `/browse`.
- The suffix ` · Notes` drops when it would push a title past 60 characters, so long post titles show in full in search results. Post titles are unchanged.
- A tag named like a category ("Arts and attempts") is titled "Topic: Arts and attempts", so it no longer shares its title with the category page.

## [7.17.1] — 2026-10-30

SEO follow-up to the retag and the Spanish pass.

### Fixed

- Five tag pages the retag emptied (`crimson-desert`, `dispatch`, `diaspora`, `discipline`, `psychology`) now redirect to where their posts went instead of returning 404. The redirect steps aside if the tag gets a page again.
- Spanish posts name their category in Spanish in JSON-LD (`articleSection`, `about`), matching the Spanish breadcrumb.
- Posts set `article:section` to their category instead of the generic "Notes".

## [7.17.0] — 2026-10-30

Spanish pages get Spanish chrome, so a reader in Spanish never has to switch languages to find their way around.

### Changed

- Header, menus, search, footer, the theme and back-to-top buttons, and the skip link read in Spanish on Spanish pages (`src/data/siteStrings.ts`). The links keep their English destinations unless a Spanish one exists: the Field Guide goes to the Guía de campo, and RSS goes to the Spanish feed.
- Tag chips on Spanish posts show Spanish labels (`#paternidad`, `#crianza`), from `src/data/tagLabelsEs.ts`. Slugs and `/tag` URLs stay English, and a test makes sure every tag on a Spanish post has a label. `limits` reads `limitaciones` so it never looks like `boundaries` (`límites`).
- Post cards say Leído / No leído when the card is in Spanish.

## [7.16.0] — 2026-10-30

The Spanish side reads as Spanish: next reads, category names, and titles.

### Changed

- "Seguir leyendo" on Spanish pages recommends Spanish writing first. A twin is offered in its Spanish version, Spanish writing gets a bonus worth one shared tag, and English fills the rest. The Spanish-only parenting guides can now show up as next reads. English pages are unchanged.
- The note under "Seguir leyendo" says whether some or all of the next reads are in English, and every post card declares its own `lang`.
- Category names show in Spanish on Spanish posts (`nameEs` in `src/data/categories.ts`). The category pages stay English.
- Spanish titles use Spanish sentence case instead of English Title Case, and the English description on the curiosity guide is now in Spanish.
- Tags on the Spanish-only parenting guides, from the Puerto Rican reader persona: `boundaries` and `child-development` on the curiosity guide, and `sexuality` on the digital-safety twins.

## [7.15.0] — 2026-10-30

Tags on the most-read posts, so the three next reads at the end of a post point somewhere useful.

### Added

- Preferred tags `self-control`, `inner-peace`, `religion`, `atheism`, `capitalism`, `colonialism`, `violence`, `masculinity`, `work`, and `gaming`, each with a Maslow bucket, a chip family, and a one-line description. `self-control` replaces the unused `self-mastery`.
- Aliases: `self-mastery`, `serenity`, `routine`, `git`, `remote-work`, `god`, `faith`, `war`, and Spanish forms (`colonialismo`, `economia`, `capitalismo`, `poder`, `violencia`, `ateismo`, `masculinidad`, `paternidad`, `familia`, `ninos`, `cocina`, `comida`, `trabajo`, `autocontrol`, `paz-interior`).

### Changed

- Retagged the 32 Highlights and most-linked posts (and their Spanish twins) plus 13 posts that should be reachable from them, from a five-persona reading. Removed catch-all `culture`, `technology`, and personal-sense `power` where they only added noise, and one-off `crimson-desert`, `dispatch`, `diaspora`, and `psychology` tags.
- A comment in the alias map explains why `límites` maps to `boundaries` while English `limits` stays separate.

## [7.14.1] — 2026-10-30

The commit hook now catches what CI would, and CSS gets the same correctness checks as the scripts.

### Added

- Stylelint (`pnpm run lint:css`), correctness rules only: unknown properties, units, and selectors, duplicates, invalid hex colors. It reads `src/styles` and the `<style>` blocks in `.astro` files, and runs in CI after ESLint.
- `.editorconfig`, matching Prettier, for editors that don't format on save.

### Changed

- The pre-commit hook runs ESLint and Stylelint with `--fix` on staged files before Prettier, so a lint error stops the commit instead of the CI run.

### Fixed

- The Field Guide letter rail on phones set `top` twice; the first value was dead and is gone.

## [7.14.0] — 2026-10-29

Every call to action is counted, so the ones nobody uses can go.

### Added

- Each call to action (RSS and JSON links, Follow via RSS, Browse all writings, the series links, Leave a note, the comment email, the share buttons, the theme switch, Back to top, Contents, the language switch, image zoom) sends a `cta` event with a `label`. One that leaves the site carries `to` and `url` instead of a second `outbound` event.
- Posts send `read-end` once when the reader reaches the end of the text.

## [7.13.0] — 2026-10-29

Notes joins Stats, the self-hosted Umami that antoniwan.online already uses.

### Added

- `Stats.astro` loads Umami next to Vercel Analytics when the build has `PUBLIC_UMAMI_HOST` and `PUBLIC_UMAMI_WEBSITE_ID`: no cookies, no stored IPs, Do Not Track respected, previews not counted, and a reader's `?q=` search removed before sending. Clicks to other sites are recorded as an `outbound` event. See `docs/analytics.md`.

## [7.12.2] — 2026-10-28

Everything open merged, then one pass to make the docs agree with the site.

### Changed

- The Field Guide has its tagline ("A pocket dictionary for modern life. Short, plain, no essay required." / "Un diccionario de bolsillo para la vida moderna. Corto, sencillo, sin ensayos.") and new subtitles for eleven values, EN and ES (#96).
- Astro 7.4.2, `@astrojs/mdx` 8.1.1, `@astrojs/markdown-remark` 7.3.4, `@astrojs/check` 0.9.12, and `actions/cache` v6 (Dependabot #71, #72). Astro 7.4.2 needs Node 22.23.4, so `.nvmrc` moves there.

### Docs

- New `docs/design-system.md`: colors (purple chrome, gold only in the Field Guide), type, widths and figures, poem effects, titles, contrast, locale.
- New `CLAUDE.md` with the rules an agent must not break, pointing at the design system.
- README: one "Moved off Notes" paragraph instead of four dated notes, Highlights and poems described, the stale Letterboxd variable gone, docs split into current guides and dated reports.

## [7.12.1] — 2026-10-28

A pass over the live site after the Field Guide shipped.

### Fixed

- Nine Field Guide links went to pages that do not exist. Three concepts (and their Spanish twins) linked Integrity as a concept; it is a value. Three English concepts linked Kaioken and Nam-myoho-renge-kyo, which had only Spanish entries; both now have English twins (`the-kaioken`, `nam-myoho-renge-kyo-chant`).
- 87 links to posts from entries and posts ended in a slash, which cost every click a redirect.
- Entries described themselves as blog posts with no date, so no structured data came out at all. Each entry is now a `DefinedTerm` in its shelf, with breadcrumbs, and its `article:section` says Field Guide.
- The sitemap now dates every entry, shelf, and the guide's front page by `revised`, and pairs EN/ES twins, the way it already did for posts.
- Header search finds Field Guide entries, in both languages, labeled by shelf.
- On a phone held sideways, the A–Z rail on the Concepts shelf lost letters off both ends; it now fits the screen and scrolls. Its letters are 24px tall, and a letter jumps straight to its group instead of scrolling smoothly for two seconds.
- Shelf headings read "Concepts250" to screen readers; the count now reads as "250 entries".
- `/llms.txt` lists the Field Guide.
- On Spanish pages, the header, menu, and footer link to the Spanish Guía de campo under its Spanish name, and the Spanish home (`/es`) links to it next to its feed.
- Spanish is Puerto Rican Spanish everywhere: Spanish posts said `es_ES` in Open Graph and plain `es` in JSON-LD; they now say `es_PR` and `es-PR`, like the Field Guide, the Spanish feed, and dates already did.
- The orange "Becoming" tag chip (seen on the 404 page) had 4.29:1 contrast on white; its ink is darker now, 5.05:1.

### Added

- `src/utils/fieldGuideLinks.test.ts`: every link into the Field Guide, from an entry or a post, must land on a built page or a redirect, and links to posts carry no trailing slash.

### Docs

- README, `docs/field-guide.md`, roadmap, multilingual setup, frontmatter spec, Cookbook cutover, and the technical audit describe the Field Guide and no longer mention the retired service worker, Letterboxd, or brain-science code.

## [7.12.0] — 2026-10-28

Shorter page titles, and no full name in shared links.

### Changed

- Tab titles end in "· Notes" instead of "| Notes by Antonio Rodriguez Martinez". Field Guide pages end in "· Field Guide" (or "· Guía de campo"). Guide entries over 60 characters drop from 530 of 576 to 3, posts from 77 of 102 to 21.
- Share previews (`og:title`, `twitter:title`) use the bare page title, since every app already shows the domain or "Notes" beside it. Shelves keep "· Field Guide" so a shared "Concepts" still makes sense.
- The home page is "Notes by antoniwan". About is "About · Notes" in the tab and "About Antonio" in shares; the full name stays on the page and in the Person structured data.
- The native share button sends the share title instead of `document.title`.

## [7.11.0] — 2026-10-28

The Field Guide: a second kind of writing on Notes. Notes are for Antonio; the Field Guide is for the reader. Short entries that explain one thing each, revised in place instead of dated.

### Added

- `/field-guide` with three shelves: Concepts (an A–Z dictionary with a thumb index), Values, and Beliefs (grouped by topic, "On dignity"), and a search on each shelf. On wide screens the front page shows a worn black notebook with gold lettering ("Modern Life" / "Vida moderna"). Inside the guide the accent is gold (`--color-gold`, darker in light mode); the site header and footer stay purple.
- Three content collections, `src/content/concepts`, `values`, and `beliefs`, one hand-written file per language. Entries carry `summary`, `revised` (shown as "Revised"), an optional `origin` for concepts named by someone else, and `topic` for beliefs.
- Spanish twins at `/es/guia-de-campo`, paired by `translationGroup`, with hreflang alternates and the same language toggle posts use.
- 250 concepts, 20 values, and 17 beliefs, in English and Spanish. Entries that said almost the same thing were merged, and their old URLs 301 to the entry that absorbed them (`PAGE_REDIRECTS`): Honor the flame into Honesty, Say-do coherence into Integrity, three happiness entries into Happiness, and others.
- Entries link back to the posts they come from, and 23 posts link to entries.
- Field Guide in the header, the mobile menu, and the footer's reading links. It stays current on every entry, in both languages.

## [7.10.2] — 2026-10-26

Reading time counts only what a reader reads.

### Fixed

- Reading time no longer counts collapsed `<details>` blocks, MDX imports, or components. _Thou Shalt Not Kill*_ showed 44 min because its photo credits (hundreds of names, licenses, and links) were counted; it now shows 7 min. Posts with a collapsed list, like _Front Row to the End of the World_, drop a little too. Both the post page and the post cards use the new rule.

## [7.10.1] — 2026-10-26

`/llms.txt` points agents to the recipes' new home.

### Changed

- `/llms.txt` lists the Cookbook's own `llms.txt`, since the recipes moved there, and links antoniwan.online's `llms.txt` as Antonio's own site rather than a link page.

### Fixed

- CI's token lint failed on `main` since 7.10.0: the full-size rotator view set `max-width: 100vw`. It now sets `max-width: none`, which the lint allows and which looks the same, since the view's width is already `100vw`.

## [7.10.0] — 2026-10-25

Rotator images open full size. Antonio wanted to click an image in a rotator, like the faces of humanity grids, and see it at the full width of the screen.

### Added

- Clicking (or pressing Enter on) a rotator's image opens it in a full-screen view at 100% of the screen's width, shrinking only when that would make it taller than the screen. It loads the original image and shows its caption.
- In the full-size view, arrow keys, swipe, or the on-screen arrows move between the rotator's images, and the rotator underneath follows along. Esc, the close button, or a click on the dark area closes it and puts focus back where it was.
- Built on the browser's native modal dialog, so focus stays inside it and the page behind can't be reached until it closes. Autoplay pauses while it is open, and the fade-in is skipped for readers who ask for reduced motion.

## [7.9.0] — 2026-10-25

Post images now share the text's edges. Antonio didn't like images sitting centered and narrower than the text: figures were capped at 36rem inside a 45rem column, so every image floated about 70px in from both text edges.

### Changed

- Inline figures fill the reading column, flush with the paragraphs around them, caption left-aligned under the image. An image smaller than the column keeps its own width and sits flush left, so it never stretches blurry.
- `post-inline-figure--center` and `post-inline-figure--lg` now render the same as a plain `post-inline-figure`. Existing posts need no edits.

### Added

- `post-inline-figure--wide`: an opt-in figure that reaches 12rem past the column's right edge into the free space beside it, on screens 1320px and wider. Narrower screens show it at column width.

## [7.8.1] — 2026-10-25

Category names in sentence case and in Antonio's own words, picked one by one in the project thread. Ids and URLs are unchanged.

### Changed

- Category names: Arts and attempts; What is culture?; Do it yourself / DIY; Working on myself; Learning in public; Notes on the notes; On parenting; On politics; Psychology, roughly; On software and systems. "On" stays only where a category carries an opinion.
- Category descriptions and meta descriptions rewritten in the same plain voice (no more "inner mastery" or "aesthetic power").
- The `art-expression` and `systems-strategy` tags display as "Arts and attempts" and "Software and systems" to match.

## [7.8.0] — 2026-10-25

The service worker is retired. Antonio had to hard-refresh Notes in Edge to see current content: "i suspect service workers are doing too much".

### Removed

- The caching service worker, its registration, the "New version available" toast, and `/offline.html`. Pages, CSS, JS, images and the search indexes now come straight from Vercel under its normal cache headers. Offline reading of already-opened pages goes with it.

### Changed

- `public/sw.js` is now a worker that removes itself. Browsers that installed the old one pick it up on their next update check, it deletes the old `notes-` caches (nothing else on the origin) and unregisters. It has no fetch handler, so requests go to the network from the moment it installs.
- `/sw.js` is served `Cache-Control: no-cache`.
- The browser suite checks that pages register no worker and that a returning reader's old registration and caches are cleaned up. The worker's copy of the Cookbook and Collections redirects is gone with it; `vercel.json` already handles them.

## [7.7.0] — 2026-10-25

### Added

- The diamond in the logo reacts to the mouse. It gets shoved the way the cursor came in, spins with how off-center and how fast it was hit, fidgets while you wiggle over it, gets tugged on the way out, then wobbles back to rest. A damped spring in `src/utils/logoJiggle.client.ts`, about 1 KB, that runs a frame loop only while the mark is moving. Mouse and pen only, nothing under `prefers-reduced-motion`, and the link, its label and focus ring are untouched.

## [7.6.0] — 2026-10-25

Work from the October 25 roadmap that needed no decision from Antonio. Antonio: "from the roadmap, work on everything you can work autonomously". No post text changed; six posts gained a `series` line.

### Added

- `/es`: every Spanish piece in one place, laid out like Archive (year groups, the same card rows, Spanish labels), twins included, with its own feed at `/es/rss.xml`. Spanish posts point their "keep reading" link there, Spanish pages advertise the Spanish feed, and the footer links it as "En español".
- Series. An optional `series` (ids in `src/data/series.ts`) and `seriesOrder` in frontmatter give a post "Part N of M" with previous and next links, and each series a page at `/series/<id>`. First three: Game reviews (Crimson Desert, Dispatch), The digital sandbox, The Stronghand terminal.
- Identity: the author schema lists Patreon, GitHub, LinkedIn, Bluesky and Threads under `sameAs`, and the head carries matching `rel="me"` links.
- RSS in the footer colophon, next to JSON.
- Browser journeys: axe (WCAG 2.1 AA, serious and critical) on ten templates in light and dark, and poem pages (verse markup, Pond and Tide layers, skipped under reduced motion, absent on essays).
- `pnpm run check-image-sizes` in CI: new images over 1 MB fail; the eight already over it are baselined and may only shrink.
- `pnpm run share-drafts [slug]` prints Bluesky, Threads and free-Patreon drafts for a post from `latest.json`, to edit and post by hand.
- Dependabot: grouped weekly npm and Actions updates.
- A scheduled uptime check of pages, feeds, the comments proxy and the old-site redirects.

### Changed

- The 404 quote is picked in the browser from the pool baked into the page, so a missing page no longer waits on, retries, or fails on `/api/quotes`. The API itself is unchanged.
- RSS channel building moved to `src/utils/rssFeed.js`, shared by both feeds.
- CI caches Astro's optimized images and the Playwright browser.
- Vercel skips builds for pushes that only touch docs, specs, tests, `.github`, the README or the changelog, so they don't spend the 100 deploys a day.
- `/images` and `/social` cache for a day (was an hour); pages send `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
- `docs/roadmap.md` no longer lists the Library and Cookbook as living on Notes.

## [7.5.0] — 2026-10-23

Poems read as poems, and the homepage Highlights are a curated set. Antonio: "let's make these readable, legible, beautiful!" and "a shorter Highlights list ... many categories and high-quality content only".

### Changed

- Poems no longer render as a gray monospace code box. `rehypePoemLines` turns the authored `<pre class="a-poem">` into stanzas (`<p>`) of lines (block `<span>`), set in Source Serif 4 as a left-aligned column centered on the measure. Long lines wrap with a hanging indent. Authors keep writing `<pre class="a-poem">`.
- Highlights go from 36 featured posts to 19 English posts (plus the Spanish twin of I Don't Write the Code). Every category filter keeps at least two posts.

### Added

- Poem pages get a quiet ambience: faint pond ripples follow the pointer (a tap drops a bigger one, idle drops fall now and then) over a slow, non-repeating color wash. Both are decorative canvases behind the page and are skipped under `prefers-reduced-motion`.
- Lantern: on devices with hover, the poem line under the pointer stays full ink and the rest sit at the muted text tone, which passes WCAG AA in both themes.

## [7.4.1] — 2026-10-23

Code-only cleanup from a full audit (code, performance, dependencies, accessibility, UI/UX, SEO, product). Antonio: "any code-only enhancements, optimizations, cleanup? upgrades? recommendations?" No post content changed.

### Fixed

- Threads embeds follow the theme toggle again: the toggle dispatches its event on `window`, and the embed listened on `document`.
- RSS carries what `rss.xml.js` already asked for. `@astrojs/rss` silently dropped `language`, `ttl`, `image`, `managingEditor`, `webMaster`, `lastBuildDate` and the item `comments` link; they now go through `customData` and `commentsUrl`, with an `atom:link rel="self"`. Item `<author>` is an address with the name in parentheses, as RSS 2.0 expects.
- The image lightbox no longer turns the gallery thumbnails in `ImageRotator` into a second, nested button (68 axe violations on the Crimson Desert review).
- Accessible names match visible text: the footer version link and the Spanish "Copiar enlace" button.
- The search box focus ring and the search helper text reach WCAG contrast; the "Every idea" pill no longer turns marigold on hover.
- The reading progress bar is decorative (`aria-hidden`), so it no longer sits outside every landmark as an English progressbar.
- Post heroes and cards with no `imageAlt` use empty alt text instead of repeating the title next to the title.
- The language toggle marks "English" / "Español" with `lang` and `hreflang` and hides the flag emoji from screen readers.
- `/offline` is `noindex` and titled "Offline | Notes".
- The faces-of-death social card and its manifest entry are committed; every build had been regenerating them.

### Changed

- Fonts: only DM Sans 400 and Fraunces 700 are preloaded, not every face of both families. Fraunces and Source Serif 4 fall back to Georgia/serif and JetBrains Mono to a monospace font, instead of sans-serif.
- Hero `src` fallbacks are the 1200w size, not a full-resolution transform that only srcset-less browsers fetch and every build had to encode. The article preload keeps the same srcset.
- `article:*` meta only on articles, one `article:tag` per tag. Dropped the non-standard `viewport-height` meta and the preconnects to Vercel hosts that production never calls.
- JSON-LD escapes `<`, so no title or description can close its script tag.
- `/images/*` and `/social/*` are cached for an hour with a day of stale-while-revalidate, instead of revalidating on every view.
- CI: read-only permissions, cancels superseded runs, 30-minute timeout. The social-image cache step is gone (the cards are tracked in git) and a step fails the run when the build produces social cards that were not committed.

### Removed

- `PerformanceMonitor` (dev-only; Speed Insights covers production), the catch-all JSX typing that switched off element checks, the `astro:head-inject` warning filter (fixed upstream in Astro 7.3.6), and the stale `esbuild` build approval in `pnpm-workspace.yaml`.

## [7.4.0] — 2026-10-22

Browse in order of relevance. Antonio: "the topics sentences have to be re-organized, order in order of relevance, context? where we are in our life, what is more valuable for our readers today?"

### Changed

- The "Ways into the writing" sentences no longer follow hand-typed weights. Four pinned sentences open the page, in his order: Fatherhood, Home, When the world gets loud, The making (`PRELUDE_NOW` in `preludeTemplates.ts`). The rest rank by the writing under their topics; a writing's pull halves every 180 days. A sentence with nothing newer than 365 days goes last until a new piece lands. Weights now only decide which sentence claims a shared topic.
- "If you want the compass, start with" is now "The compass is in": it no longer opens the page.
- The kitchen sentence ends with a link to Cookbook, where the family recipes live. Browse's topic links are the topic chips only, so that link stays a plain link.
- The making can show `game-development` once writing carries it.

### Added

- Spanish-only writing (Spanish, no `translationGroup`, so no English version and no toggle) is listed on Browse and its tag pages, with an **Español** marker and `lang="es"` on the card. Archive, categories, the homepage, and the feeds stay English. Spanish twins stay behind their English post's toggle. Three pieces join: _Pa' la nena que vive en ti_, the iPad guide, and the piece on children's curiosity. The sitemap's tag counts and Browse and tag lastmod follow.
- Poems: _Learning is a Construction of the Self_ carries the `poems` topic. With _Pa' la nena_ and three newly published poems, Poems lists 6 writings, up from 1.

## [7.3.1] — 2026-10-20

Maintenance. Antonio: "delete the old branches and the unused images, also, let's do that tailwind typography upgrade?"

### Fixed

- `pnpm audit` is clean. `@tailwindcss/typography` 0.5.20, the latest, still pins `postcss-selector-parser` 6.0.10 (GHSA-rj75-hqrm-r3gf), so a scoped override moves it to 7.1.6. That crosses a major, so the site was built under both and every CSS file compared: same names, same bytes. The override comment says when to drop it.

### Removed

- Six images in `public/images/` that nothing referenced: three old Open Graph cards (`notes-og-v2`, `v3`, `v4`), two images from an old import, and the image of a Spanish essay removed earlier, whose URL already redirects.
- On GitHub, 57 old branches: 46 whose work was already in main, and 11 abandoned experiments. Three branches with unpublished drafts stay: `content/toxic-puerto-rico`, `content/costs-questions`, and `dispatch-pc-game-review`.

## [7.3.0] — 2026-10-20

A cleanup release. Antonio: "remove the tag-management sections from this site, do several consolidation passes, coherency, dead code, check obvious things, update things, then update readmes and docs". About 3,000 lines lighter; nothing a reader uses changes.

### Removed

- **Tag Management** (`/tag-management`), the author-only overview of tag usage, and the mobile menu's "Site tools" group, which only linked to it. `/tag-management` 301s to Browse.
- **Recipe rendering that could no longer run.** Recipes left the build at the October 17 Cookbook cutover, so the "More recipes" block, the Recipe / Receta card label, Recipe structured data, the ingredient and step parser (`recipeSections.ts`), and the recipe frontmatter fields went with them. The recipe source files stay as records, and the listing rules still keep any recipe off Notes.
- **Leftovers of features that moved off Notes:** the authored-books card, its data, and its two cover images; the 900-line reading-library list (`src/data/library.ts`); the topic chip component Tag Management used; the page descriptions for `/books` and `/library/books`; the nav rule for `/books`.
- The old memoirs / poems / reflections prelude (`contentFormTags.ts`). Its one live helper, `formatPreludeConnectors`, moved into `preludeTemplates.ts` beside the sentences it joins.
- Styles nothing used: the mobile menu's old category list and Site tools, About's Cookbook block, and Home's Books block.
- `getSortedCategories`, the `date-fns` dependency (nothing imported it), the `sentiment` type declarations, and build config for both (`vendor-date` / `vendor-nlp` chunks, dev pre-bundling), plus an `esbuild.logOverride` that Vite 8 no longer reads.

### Changed

- The mobile menu marks where you are with the same rule as the header.
- Dependencies, within their ranges: Astro 7.4.1, @astrojs/mdx 8.1.0, @astrojs/vercel 11.0.16, @astrojs/markdown-remark 7.3.3, Vitest 5.0.5, ESLint 10.13.0, Prettier 3.9.10, js-yaml 5.5.0, and Playwright 1.64.1 (still pinned exactly). TypeScript stays on 6; 7 is a major.

### Docs

- README, the route map in `docs/TECHNICAL-AUDIT.md`, roadmap, multilingual setup, structured data, frontmatter spec, tag policy, and one agent rule now describe the site as it is: Archive and Browse, no Guided Path, Everything, Tag Management, or recipe pages.

### Known

- `pnpm audit` reports one moderate advisory in `postcss-selector-parser`, reached only through `@tailwindcss/typography`, which pins 6.0.10 exactly. The fix is 7.x. It parses this site's own CSS at build time, so it stays until the plugin moves.

## [7.2.0] — 2026-10-20

Antonio: "this browse page is atrocious... remake it, from scratch". Browse linked to no writing at all: its first screen was ten category cards whose counts added up to 215 for 82 essays, and it ran 5,968px tall at 1440 wide (13,194px on a phone). It is now 1,518px and 2,234px. Two options were built as real pages and compared in screenshots, light and dark, laptop and phone. He chose B, words first.

### Changed

- **Browse is one search over every word of the writing.** "Find a writing" matches titles first, then topics and descriptions, then lists the writings that only mention the words ("Mentioned in 9 more"). "dad" finds 10 writings and "money" 17; the header search found 1 and none. A plural also finds its singular: "boundaries" finds "boundary". Results are photo cards, nine at a time.
- The 14 "Ways into the writing" sentences sit under the box, word for word. Each word shows only the writings tagged with that topic, in place (`/browse?topic=poems`), and Back returns to the sentences where you left them. Without JavaScript there is no box, and each word opens its topic page as before.
- Every topic, A to Z, is folded under the box. `/browse#topics` and `/browse#topics-<letter>` open it.
- A search is a link: `/browse?q=<words>` opens with its results, with no flash of the sentences first.
- Enter in the header search, with no result highlighted, opens Browse with that search. `/search` now goes to Browse instead of Archive.
- A category page's back link is "← Browse", and its breadcrumb data points to `/browse`.
- Topic names read as written: AI, AI Agents, Art & Expression, Co-Parenting, Decision-Making, Self-Awareness (and the other Self- topics), Systems & Strategy.
- In dark mode, the keyboard focus ring no longer draws a white band inside it, on every page.

### Added

- `/browse-words.json`, the word index (about 67 KB compressed). Browse fetches it once, the first time a reader searches, and the service worker keeps it for offline searches.
- Reader searches stay out of analytics: the page view drops `q` from the URL before it is sent.
- Browser journeys for Browse (rest, `?q=`, a topic word and Back, no match, header Enter) and an offline Browse search.

### Removed

- The categories block on Browse, its "Fair warning" note (cut, by his choice), and `CategoryCard.astro`. Category pages stay, reached from a post's eyebrow and Home's Highlights.
- The topic-name filter, its three clear buttons, and the labels that repeated it. `matchesCatalogSearch`, which only that filter used; `normalizeCatalogText` stays, with its own tests.

## [7.1.0] — 2026-10-20

A post page said its category three times and its title twice. Antonio: "the Breadcrumb in Notes, is now completely redundant?" It was. Three reviewers (reader, SEO, design) argued it out against a demo of six options; he chose A+.

### Changed

- On a post, the header marks **Browse** as where you are (`aria-current="location"`), as it already did on topic and category pages. That replaces the breadcrumb as the "you are here".
- The top space of a post lives on its grid, so the sidebar and the category eyebrow start on one line (56px under the header at 1400px and up; 28px on a phone, as before).

### Removed

- The breadcrumb row above a post ("Home › Category › Title"). The logo is Home, the eyebrow is the category, the H1 is the title. It was already hidden on phones, and on wide screens it started over the sidebar instead of at the title's edge.
- `Breadcrumbs.astro`, which only that row used. The post's `BreadcrumbList` JSON-LD is unchanged.
- The recipe branches of the post trail, the eyebrow, and nav matching (Cookbook, "From the cookbook", `/recipes`). Recipe posts are not in the build, and `/recipes` redirects to the cookbook site.

## [7.0.0] — 2026-10-20

Notes is for reading, and for searching for something to read. Antonio: "Everything is really the Archive, Guided Path can go away I think, Browse then becomes much more relevant, this version of Notes is all about reading things and searching things to read, that's it."

### Changed

- The navigation is three plain links: **Browse**, **Archive**, and **About**, with search in the header. The Browse dropdown is gone. The mobile menu has Browse and Archive under Read, with no category list, because Browse has one.
- **Browse** (`/browse`) is one page, with no intro paragraph (its section headings say what each part is): the categories (with the "Fair warning" note), then the topic search, "Ways into the writing", and every topic A–Z. It replaces the separate Topics (`/tag`) and Categories (`/category`) index pages. A topic or category page links back to its part of Browse, and the site marks Browse current there.
- **Everything is the Archive**, at `/archive`.
- Home's two ways in are Browse, then Archive. The "Start here" button went to Guided Path.

### Removed

- Guided Path (`/guided-path`), its season navigation and chapters, its filters, and their tests.

### Redirects

- `/everything` 301s to `/archive`. `/tag`, `/category`, and `/guided-path` 301 to `/browse`, and so does a tag alias with no page of its own. On Vercel, `/blog`, `/search`, and `/p` go to `/archive`, and `/categories` goes to `/browse`.

## [6.40.0] — 2026-10-20

### Changed

- Home sits on one grid. The opening, the Highlights head, the masonry, and the closing note share the masonry's twelve columns and one column gap (`--grid-gap`, 1.75rem). The intro takes five columns, and the two leads take seven, split four and three on the same columns. The head and the closing note are thirds, on the masonry's four-column lines. Before this change Home had four column systems (5fr/7fr, 1.25fr/1fr, 0.85fr/1.65fr, and 0.85fr/1fr/1fr) with three gaps.
- Home's intro text fills its column. It no longer stops at 36ch, or 42ch on phones, so it ends where the headline and links do.
- Fixed components name their width: `--size-aside` (the footer's line and a floated review verdict, both 14rem), `--size-drawer` (the mobile menu), `--size-toast` (the update notice, now 20rem instead of 300px), `--size-embed` (Threads' 658px), `--size-table-min`, and `--figure-sm`, `--figure-md`, and `--figure-lg` for inline figures. Tailwind exposes `max-w-aside`.
- `lint:tokens` is strict: every count is zero, so any raw width, line height, off-grid spacing, Tailwind arbitrary value, or half step fails CI.

## [6.39.0] — 2026-10-20

### Added

- `pnpm run lint:tokens` (`scripts/lint-tokens.mjs`), also a CI step. It counts two lengths inside one `round()` (invalid CSS the browser drops silently), raw line heights, margins and paddings off the 4px grid, widths a block sets for itself, Tailwind arbitrary widths and spacing, and Tailwind 6px and 10px half steps. Each count may only go down from `scripts/lint-tokens.baseline.json`. Today every count but two is at zero: 11 deliberate component widths and 1 arbitrary value are the baseline.
- A "Design rules" section in the README.

### Changed

- One 4px rhythm. Line heights are seven named steps (`--leading-none`, `-display` for big headline type, `-tight`, `-snug`, `-normal`, `-relaxed`, `-loose`). Each is a ratio of the element's font size, rounded to the nearest 4px. About 20 bare ratios (1.03 to 1.8) now use them. A rounded line height is a length, and a length is what a child inherits, so small-font elements (`small`, `summary`, `figcaption`, `code`, form controls) take their own step, and Home's second headline line takes its own. The Tailwind type scale has fixed line heights on the grid: 14/24, 16/28, 18/32, 20/36, 24/40, 30/40, 36/48, 44/52, 56/60, and 72/72.
- Margins, paddings, and gaps sit on the 4px scale. 58 off-grid values snapped to the nearest step, and 24 fluid `clamp()` values round to 4px. Long text (`prose-lg`) rounds the typography plugin's em spacing to the grid through the plugin's own config, so its "flush after a heading", first-child, and last-child rules still hold, and Tailwind's 6px and 10px half steps moved to 8px and 12px.
- Measured on Home, Everything, Topics, About, and an essay, at 1440px and 400px wide: every line height and every spacing value is a multiple of 4px.

## [6.38.0] — 2026-10-20

### Removed

- Remove Writing Insights and its Brain Science origin note. Antonio: “destroy writing insights from the sites, it's not important for readers.” Its pages, charts, data, build cache, and the `sentiment` dependency are gone. `/writing-insights`, `/brain-science`, and every old subpath 301 to the home page; `/ciencia-cerebral` does too. The footer and site-tool links no longer name it.

### Changed

- Composition: the layout sets the width, and a block does not cap its own. One reading width, `--measure` (45rem), replaces about ten separate text caps (62ch, 69ch, 68ch, 58ch, 43ch, 42rem, 48rem, 72ch, and others). Every paragraph, intro, and description stops at it. Display headings share `--measure-title`. Tailwind exposes it as `max-w-measure`.
- Essays read in one column, `--measure` wide, beside the contents rail. The title, description, hero, text, and afterword share one left edge and one right edge. Before this change they had four right edges.
- About uses one two-column grid for the introduction, the topics head, and the closing, so their columns line up.
- The Topics search fills its row instead of stopping at 44rem. Text inside a card fills the card.

## [6.37.1] — 2026-10-18

### Changed

- Let the homepage headline show five reasons for writing. Hold each phrase for six seconds, then finish on “to live it.”
- Keep the heading stable on small screens. Support pause, reduced motion, and a fixed heading for screen readers.

## [6.37.0] — 2026-10-17

### Changed

- Move the latest-watched component to Movies in antoniwan.online Collections.
- Remove the Letterboxd fetcher and its environment-variable requirements from Notes.
- Keep legacy About movie-section anchors working through a browser redirect.

## [6.36.0] — 2026-10-17

### Changed

- Move the reading library to antoniwan.online/collections/books and redirect its old URLs.
- Redirect the authored-book catalogue to the existing personal-site Projects section, preserving book fragments.
- Remove Cookbook and Collections from desktop navigation, mobile navigation, the footer, and search.
- Remove the homepage authored-book teaser and dedicated Cookbook topic notices.
- Preserve cooking essays, recipe redirects, writing URLs, and feed identifiers.

### Added

- Handle catalogue redirects before offline cache access.
- Add navigation and catalogue migration regression checks.

## [6.35.0] — 2026-10-17

### Changed

- Move the public home of all 40 recipe pages to cookbook.antoniwan.online.
- Exclude archived recipe sources from the Notes collection, archive, search, exports, and sitemap metadata.
- Link navigation, kitchen topic notices, and About directly to Cookbook.
- Replace the borrowed About-page recipe photograph with Cookbook's decorative pattern.
- Keep the existing writing URLs, feed identifiers, and latest-writing contract.

### Added

- Add permanent redirects for recipe pages, Markdown endpoints, and older recipe aliases.
- Handle recipe redirects before offline cache access in the service worker.
- Record the migration manifest, regression checks, and recovery instructions.

## [6.34.3] — 2026-10-09

### Fixed

- **Spanish notes read in Spanish around the text.** The byline date, the
  updated date and the reading time now say “8 de octubre de 2026”,
  “Actualizado el 9 oct 2026” and “30 min de lectura”. The language toggle,
  the share buttons, their copy message and the image zoom labels are in
  Spanish too. English notes do not change. `FormattedDate` takes a
  `language` prop and uses `es-PR`; `localizeReadingTime` relabels the
  reading time.

## [6.34.2] — 2026-10-08

### Added

- **Baseline security headers on pages.** `vercel.json` now sends
  `X-Content-Type-Options: nosniff`, `Referrer-Policy:
strict-origin-when-cross-origin`, a locked-down `Permissions-Policy`, and
  `Content-Security-Policy: frame-ancestors 'self'`. The rule skips `/api/`,
  so the Remark42 rewrite keeps its own CSP and the comment iframe still
  loads.

### Changed

- **`docs/structured-data-optimization.md` matches the live schemas.** It no
  longer describes Organization, Person graphs, `es-ES`, paywall flags, or
  TOC `hasPart`. Those left the code in 6.31.1 and 6.32.0.

### Fixed

- **Tag chips do not link to missing tag pages.** A chip whose slug has no
  page (often a tag that only a Spanish post uses) renders as text. Kitchen
  doors and tags with essays still link.

## [6.34.1] — 2026-10-08

### Fixed

- **Writing Insights counts English essays only.** It used every public post,
  so the 39 recipes and the Spanish twins sat in the totals. “Cooking” looked
  like a third of the writing. The dashboard now uses the same listing set as
  the tag pages. Pattern-consistency copy is omitted when there are no streaks
  or dry spells, so `/writing-insights/patterns` no longer shows `NaN%`.
- **Tag aliases no longer 301 onto a 404.** An alias such as `/tag/verdad`
  used to send readers to `/tag/truth` even when that page was not built. If
  the canonical tag has no page, the alias now goes to `/tag`.

## [6.34.0] — 2026-10-08

### Fixed

- **The first visit no longer reloads.** The service worker still takes
  control with `skipWaiting` and `clients.claim`, but the page reloads on
  `controllerchange` only when this tab already had a worker. A first visit
  used to reload, lose a typed comment, and often count as two page views.
  **Update Now** talks to the waiting worker, not the one already in control.
- **Slideshows load the current slide, not the whole gallery.** The Crimson
  Desert review was requesting 68 full-size images (about 15 MB) on first
  paint, because every slide used a CSS `background-image`. Only the current
  slide and its two neighbours get a URL. Thumbnails load when they enter
  the strip.
- **Table of contents links match the headings on the page.** The TOC used a
  second slugger that stripped accents, `&`, and emoji, so 103 of 554
  heading links in 22 posts did nothing. It now uses the heading ids Astro
  already put on the article, so Spanish headings and emoji headings resolve.
- **Kitchen tag chips meet contrast in light mode.** Chip text was marigold
  on white at 1.87:1. It is now a darker gold (`140 80 0`) so recipe tags
  meet 4.5:1. Buttons still use the bright marigold.

## [6.33.1] — 2026-10-08

### Changed

- **The external-link arrow is smaller and lighter.** It drops from 0.75em to
  0.55em, at a light weight and 55% opacity, so it marks the link without
  pulling the eye. It still turns accent on hover and focus.

## [6.33.0] — 2026-10-08

### Added

- **Links that leave Notes show a small ↗.** A new rehype step,
  `src/utils/rehypeExternalLinks.mjs`, adds `link-external` at build time to
  every Markdown link whose host is not `notes.antoniwan.online`, including
  Antonio's other sites. The post layout draws a small raised arrow after
  those links, muted until hover or focus, and screen readers hear "external
  link" where the browser supports CSS alt text. Links that only wrap an image
  and raw HTML embeds are left alone. No script; links still open in the same
  tab.

## [6.32.4] — 2026-10-08

### Added

- **Collapsible sections in posts.** A post can fold a long list or aside
  with plain HTML in its Markdown: `<details class="post-collapsible">`, a
  `<summary>` line, a blank line, the Markdown, a blank line, and
  `</details>`. It is the native element the site already uses for post
  details and the recipe index, with no script, so it works in `.md` and
  `.mdx` posts. The summary uses the accent color and keeps a visible focus
  ring. First use: the film list in Front Row to the End of the World.

## [6.32.3] — 2026-10-08

### Fixed

- **Wide post tables wrap instead of scrolling forever.** Tables inside a post
  were sized to their content (`width: max-content`), so a table with
  sentences in its cells became one long line per row, about 3,100 pixels
  wide in a 690-pixel column. They now stop at the column width, or at 40rem
  on small screens, and long cells wrap. Narrow tables still size to their
  content.

### Changed

- **`/llms.txt` says where cover images come from.** The How I write line now
  adds that most cover images are Midjourney results, matching the new note on
  the About page.

## [6.32.2] — 2026-10-08

### Fixed

- **CI matches the schema Notes already ships.** 6.31.1 stopped emitting
  Organization JSON-LD on purpose (Antonio is a Person). The generated-content
  check still required it, so every push since then failed. The check now
  requires WebSite only. `astro check` also failed on an unused `tags`
  binding left in `generateStructuredData` after 6.32.0 stopped reading it.

## [6.32.1] — 2026-10-08

### Changed

- **`/llms.txt` links the How I write note.** The Optional list now points
  to `/about#how-i-write`, so AI readers learn that some pieces are written by
  hand and others with AI models drafting and revising.

## [6.32.0] — 2026-10-07

### Added

- **Recipe structured data has ingredients and steps.** All 39 recipes were
  marked as `Recipe` with no `recipeIngredient` or `recipeInstructions`, so
  search engines could not show them as recipes. `src/utils/recipeSections.ts`
  reads the bullets under `## Ingredients` and the numbered steps under
  `## Method` from each recipe's Markdown at build time. Frontmatter values
  still win when a recipe sets them.
- **Thin tag pages are hidden from search engines.** A tag page with fewer
  than 3 essays (`TAG_INDEX_MIN_POSTS`) stays up for readers but is
  `noindex, follow` and left out of the sitemap: 65 of 105 tag pages on this
  date. One count (`isThinTag` in `sitemapTranslations.ts`) decides both.

### Changed

- **Plain language tags.** JSON-LD `inLanguage` for Spanish is `es` (was
  `es-ES`, Spain), and the sitemap's hreflang links are `en` and `es` (were
  `en-US` and `es-ES`), the same values as the page head.
- **Category names in post structured data.** `articleSection` and `about`
  use the category's name ("On Systems & Strategy"), not its id. A post with
  no category has no `articleSection` (it was a list of tag ids, or
  "Personal Growth").
- "Pa' la nena que vive en ti" is marked Spanish (`language: es`), which it
  is. Like every Spanish-primary post, it now stays out of the English
  listings and feeds.

### Removed

- From BlogPosting: the `hasPart` "Table of Contents" element and the
  `isAccessibleForFree` flag tied to `featured` and `draft`. Together they
  looked like paywall markup, and Notes has no paywall.

### Fixed

- `sitemapTranslations.ts` finds `src/content/p` from inside a built page too
  (it looked next to the bundled chunk), so a page can use its counts.

## [6.31.1] — 2026-10-07

### Fixed

- **Structured data names Antonio once, the same way as antoniwan.online.**
  Every schema that names him (the WebSite publisher, each BlogPosting's
  author and publisher, recipes, topic lists, and `/books`) now uses one
  reference, `authorRef`: the ID `https://antoniwan.online/#person`, both
  spellings of the name, and antoniwan.online as his URL. antoniwan.online
  1.4.0 holds the full Person under that ID.
- `/books` names Strong Hands, Soft Heart LLC as the publisher of both books.

### Removed

- **The Organization schema on every page.** It described Antonio as an
  organization, with the company logo, `builds.software` (now a redirect), and
  the company site as the same entity. Notes is his own writing, not the
  company's.
- **The separate Person schema on every page.** Its job title ("Software
  Engineer & Writer"), employer, "alumni of", and topic list were out of date
  and contradicted antoniwan.online.
- `SOCIAL_LINKS` and the `organization*` fields of `SEO_CONFIG`, which only
  those two schemas read.

## [6.31.0] — 2026-10-07

### Added

- **`/latest.json`**: the 10 newest posts as a small JSON Feed (title, link,
  date, summary; no post bodies). It uses the same filter and order as
  `/feed.json`, which carries every post in full and weighs over 1 MB.
  antoniwan.online reads it to keep its Writing list current between its own
  builds. About 4 KB.

## [6.30.1] — 2026-10-07

### Removed

- **Host redirects for `antoniwan.blog` and `www.antoniwan.blog`** in
  `vercel.json`. The domain is no longer registered (no registry record on
  October 7, 2026) and is off the Vercel project, so the rules could never
  match. The host redirects for `blog.antoniwan.com`, `blog.antoniwan.online`,
  and `vault.antoniwan.online` stay.

## [6.30.0] — 2026-10-07

The site now has a front door for agents, per the
[llms.txt proposal](https://llmstxt.org) (v2, August 2026).

### Added

- **`/llms.txt`**: a markdown guide to the site. It lists every public post,
  newest first, in three sections (Essays, En español, Recipes), each with its
  publish date and description. It is built from the same collection and the
  same publish filter as the post pages, so it never lists a draft.
- **`/p/<slug>.md`**: every post as markdown. A short header (title,
  description, author, dates, language, canonical URL) and then the post body.
  MDX `import` lines are dropped; they mean nothing outside the build.
- **Head links**: every page links `/llms.txt` with `rel="describedby"`. Every
  post links its `.md` copy with `rel="alternate"` and `type="text/markdown"`.

## [6.29.0] — 2026-10-05

Maintenance, all of it: every dependency current, a clean audit, and about
1,250 lines of code nothing used taken out. The built site is the same site.

### Security

- **`pnpm audit` went from 37 advisories (1 critical, 21 high) to none.**
  - Twenty came from the `overrides` in `pnpm-workspace.yaml`. They were exact
    pins, and three of the six (tar, devalue, fast-xml-parser) had fallen behind
    security fixes released after they were written. All six are removed;
    without them each package resolves to a patched release.
  - sharp 0.34.5 → 0.35.5, for the libvips and libheif fixes. Astro already used
    0.35 for its image service, so the install now carries one copy, not two.
  - Playwright 1.55.0 → 1.63.0. js-yaml, svgo, nanoid, and http-cache-semantics
    picked up their fixes through ordinary updates.
  - Vitest 5 and `eslint-plugin-astro` 3 cleared three more.
  - The last was path-to-regexp 6.1.0, which `@vercel/routing-utils` pins
    exactly. One override, scoped to that parent, moves it to 6.3.0. The package
    already ships 6.3.0 beside it to compare the two, and this site's redirects
    compile to the same routing config under both.

### Changed

- **Major upgrades:** TypeScript 5.9 → 6.0, Vitest 3 → 5, `eslint-plugin-astro`
  1 → 3, `prettier-plugin-astro` 0.14 → 1.1, js-yaml 4 → 5, and
  `@vercel/analytics` and `@vercel/speed-insights` 1 → 2.
- Patch and minor updates: Astro 7.3.2 → 7.3.5, `@astrojs/mdx` 8.0.2,
  `@astrojs/vercel` 11.0.11, ESLint 10.12.0, `@typescript-eslint/parser` 8.71.0,
  Prettier 3.9.9, lint-staged 17.6.0, simple-git-hooks 2.14.0, terser 5.51.2,
  fast-xml-parser 5.11.2.
- **Checked against the build, not only the tests.** Of 268 HTML pages, 267 are
  byte-identical to the build from before the major upgrades and the code
  removal, hashed asset names aside. The other differs by whitespace inside one
  table cell. Feeds, sitemaps, the search index, and the Vercel routing config
  did not change.
- **Frontmatter read from disk still matches what Astro reads.** js-yaml 5
  loads the bare YAML 1.2 core schema, so an unquoted timestamp stays a string,
  while Astro itself still parses with js-yaml 4. The frontmatter audit, the
  generated-content validator, and the sitemap now share
  `src/utils/frontmatterYaml.mjs`, which adds the timestamp and merge tags back.
  All 132 posts parse to identical values under both versions.
- `prettier-plugin-astro` 1.1 lays out template expressions differently, so 67
  `.astro` files were reformatted. Nothing rendered changed.
- XML is validated with `fast-xml-validator`. fast-xml-parser 5.11 deprecated
  its own `XMLValidator` in favor of that package. Same verdicts and messages;
  it throws on a fault where the old one returned it.
- `.nvmrc` moves from 22.12.0 to 22.23.3, the current Node 22 release.
  `eslint-plugin-astro` 3 needs 22.22.3 or later. `engines.node` is still `22.x`.
- CI actions moved off the deprecated Node 20 runtime, which every run was
  warning about: `actions/checkout` v7, `actions/cache` v6, `actions/setup-node`
  v7, `pnpm/action-setup` v6.
- The build config drops one upstream warning. Astro leaves a dead
  `"use astro:head-inject"` marker on MDX content modules and Rolldown 1.2.9
  warns about it once per MDX post (withastro/astro#18087). The filter matches
  only that message and comes out when Astro ships its fix.
- The Writing Insights cache is refreshed for the posts published since 6.27.1.
- `.gitignore` covers env files with one `.env*` rule and an explicit
  `!.env.example`. The old rules matched `.env.example` too; it stayed in the
  repo only because it was already tracked.

### Removed

- Six source files nothing imported, 596 lines: `Disclaimer.astro` and its
  `DISCLAIMER_TEXT` constant, `PostSectionBreak.astro` (unused since 6.20.0; the
  remark plugin emits the ✦ break) and the CSS rule for the three places it used
  to render, `brain-science/MetricCard.astro`, `utils/chartTheme.ts`,
  `utils/excerpt.ts`, and `utils/feedValidation.ts`.
- 54 exports nothing used, about 650 lines across 18 modules. Removing the
  first 46 left eight more with no caller. Among them: the FAQ, HowTo, and
  Review schema helpers that `docs/structured-data-optimization.md` already
  listed as dead code, eleven quote lookups the quotes API never called, the
  reading-event dispatchers in `config/storage.ts`, and chart and statistics
  helpers left over in Writing Insights.
- `@types/js-yaml`. js-yaml 5 ships its own types.
- `onlyBuiltDependencies` and `minimumReleaseAgeExclude` from
  `pnpm-workspace.yaml`. pnpm 11 removed the first in favor of `allowBuilds`,
  which was already set. The second exempted Astro package releases that have
  long since aged past the one-day window.

### Notes

- TypeScript stops at 6.0.3. TypeScript 7 is out, but `@astrojs/check` supports
  5 and 6 and `@typescript-eslint/parser` stops below 6.1.

## [6.28.0] — 2026-10-05

### Added

- Inline Mermaid flowcharts and state diagrams rendered as SVG during Markdown compilation, without a browser runtime. Diagrams have accessible titles and descriptions, distinct SVG IDs, local fonts, light/dark colors, keyboard scrolling, and print sizing.
- An authoring guide and renderer checks for diagram accessibility, escaped labels, multiple instances, and unchanged ordinary code fences.

### Fixed

- Household recipes stay off RSS and JSON feeds, and new recipes no longer change the feeds' sitemap modification dates. Feed validation checks the same rule.

## [6.27.1] — 2026-09-11

The `lastmod` bug 6.27.0 named in its own notes.

### Fixed

- **A new recipe no longer bumps `lastmod` for the `/category` and `/tag` index
  pages.** Both build their counts from `isCategoryListedPost` and
  `isTagListedPost`, which drop recipes, so a new dish never changed a thing on
  either page — the sitemap said otherwise on every one. The individual
  `/category/<id>` and `/tag/<id>` pages already had the guard; their indexes did
  not, which is the same gap `/guided-path` had one version ago.

  `LISTING_PATHS` now means what its name says: listings that carry recipes
  alongside essays, which is the homepage, Everything, and the two feeds.
  Everything else moved to `ESSAY_LISTING_PATHS`.

## [6.27.0] — 2026-09-11

The Guided Path is a reading path again.

### Changed

- **Recipes no longer list on the Guided Path.** 27 English dishes sat in the
  seasonal chapters between the essays, so reading the site straight through
  handed you a braise partway through a thought. A recipe is reference material
  you open while cooking, not something a reader works through season by season.

  They stay where they belong: the Cookbook at `/recipes`, Everything, the RSS
  and JSON feeds, and their own tags and category on the dish page. The new
  `isGuidedPathListedPost` is the same guard `isCategoryListedPost` and
  `isTagListedPost` already applied to category and tag pages — it just had no
  equivalent on the path.

- A new recipe no longer bumps `lastmod` for `/guided-path` in the sitemap. It
  was telling crawlers the reading path had changed when nothing on it had.

### Notes

A recipe still bumps `lastmod` on the `/category` and `/tag` index pages, which
also list essays only. Same class of mistake, older than this one, left for its
own change.

## [6.26.0] — 2026-09-10

Astro 7.3.2 and `@astrojs/mdx` v8, plus a 404 the image migration left behind.

### Fixed

- **Every post with a hero image was requesting a file that does not exist.**
  `BaseHead` preloaded the raw `heroImage` frontmatter path, and that path
  stopped resolving in 6.24.0 when hero art moved under `src/assets/` for
  responsive sizing. 115 pages, one wasted 404 each. It fails silently — the page
  renders fine and only a network panel shows it.

  The preload now carries `imagesrcset` and `imagesizes` matching the rendered
  `<img>` exactly, so the browser preloads the same candidate it goes on to use
  rather than fetching one file twice.

- Removed the `!heroImage` preload of `/images/default.avif`. Posts without a
  hero show a cover picked by `DefaultImage` from `default_covers/`, so that
  preload pulled an image the page never displayed.

### Added

- `validate-generated-content` now checks preload targets, including every
  `imagesrcset` candidate. A broken preload is invisible without a check, which
  is exactly how this one survived two releases.

### Changed

- `@astrojs/mdx` v7.0.5 → v8.0.1, Astro 7.2.2 → 7.3.2. Verified against the four
  posts converted to MDX in 6.25.0: all render with their figures and captions
  intact.

### Notes

Vercel does preserve Astro's image cache between deploys — an earlier changelog
entry left that open. The deploy after 6.25.1 took about a minute instead of
sixteen, because almost nothing needed re-encoding.

## [6.25.1] — 2026-09-10

Reverts the `image.layout` half of 6.25.0. It was a bad trade and the build log
made that obvious.

### Changed

- Removed `image.layout: 'constrained'`. It gives Markdown images a `srcset`, but
  it also sets each image's `src` to its _intrinsic_ width — so every hero got a
  full-size re-encode it never served. On a 3024px source that is an 839 KB
  encode taking three to five seconds, once per image. Generated assets go from
  **662 to 507**, and files generated but referenced by nothing from **96 to 5**.
- Post-body images now request `format="avif"` to match their sources. Astro
  defaults to WebP, which is less efficient than the AVIF originals: one article
  went from 201 KB of images to 250 KB before this, and back to 206 KB after.

### Notes

Body images keep the real win — they are processed and correctly sized instead
of being served at full resolution from `public/`. They do not get a `srcset`,
which costs little: all 24 are below the fold, lazy, and 1.3 MB in total.

Hero art is unchanged and re-verified byte-identical: 667 KB on the homepage,
1,169 KB on `/everything`, mobile.

## [6.25.0] — 2026-09-10

Post-body images now get the same treatment as hero art, and some machinery that
was working around the framework is gone.

### Added

- `image.layout: 'constrained'` with breakpoints starting at 400. Every image
  Astro processes now emits a `srcset`, including images inside post bodies.
  Hero art keeps its own measured `widths`/`sizes`, which override the defaults.

### Changed

- All 24 post-body images moved to `src/assets/images/`, so Astro processes
  them. Markdown references became relative paths; four posts whose images sit
  inside `<figure>` markup became `.mdx` and import their images.
- Post pages render with `<Content />` instead of injecting `post.rendered.html`
  with `set:html`. Verified across all 129 posts: the only difference in the
  output is the removal of a `display: contents` wrapper, which generates no box.

### Fixed

- Images referenced from Markdown could never work. The page injected raw
  rendered HTML, skipping the step that turns Astro's `__ASTRO_IMAGE_`
  placeholders into real `<img>` elements, so a relative image shipped a broken
  placeholder. Nothing in the repo used one, which is why it went unnoticed.
- `symbols-of-power` referenced `/symbols/lightsaber.avif`, which sat outside the
  images folder its six siblings used. It is now imported like the rest.

### Removed

- `unwrapHeadingEmphasis` and `preparePostHtml`. The first flattened bold and
  italics inside headings; **no heading in any of the 129 posts uses either**.
  The second also duplicated, as a regex over HTML, what the `rehypeWrapTables`
  plugin already did on the tree.
- `wrapTablesInHtml.ts` is now `headingText.ts` and holds only
  `stripHeadingMarkup`, which earns its place: two headings use backtick code
  spans that should not appear as literal characters in a TOC label.

## [6.24.1] — 2026-09-10

Documentation accuracy and a guard, after the responsive-image move.

### Added

- `validate-generated-content` now checks every post's hero image and fails with
  the offending slug if one has no `srcset`. A hero left in `public/images/`
  still renders, so the mistake is invisible without a check — this makes it
  loud. Verified by moving a hero back and watching the gate name it.

### Changed

- README gained a "Where images go" table, and the project layout now shows
  `src/assets/images/`. The post-publishing skill, `docs/frontmatter-spec.md`,
  and `docs/midjourney-og-image-prompts.md` were all still telling authors to
  save hero art to `public/images/`, which would have silently produced
  unoptimized images on the next post.
- `docs/performance-optimization.md` records the real arrival-cost numbers, and
  notes that the widely-quoted 29 MB figure was a scroll-to-bottom worst case,
  not what a visitor pays.

### Fixed

- Intermittent focus loss after closing the article lightbox (see 6.24.0).

### Removed

- `meta-descriptions-export.md`, a stale generated export listing 84 posts when
  the site has 129, referenced by nothing.
- `measure-bs.js`, a throwaway Playwright script hardcoded to a local URL.
- `.eslintrc.cjs`. ESLint 10 uses flat config and ignores it entirely, so it was
  dead and misleading — editing it would have had no effect.

## [6.24.0] — 2026-09-10

Responsive images (R20), the last item from the September 10 audit roadmap.

### Added

- Hero art is now served at a size that suits the screen asking for it. Every
  card, article hero, Cookbook plate, and no-hero fallback cover ships a
  `srcset` at 400/800/1200 with a `sizes` hint describing its real painted box.

### Changed

- Hero images moved from `public/images/` to `src/assets/images/` so Astro can
  process them. `heroImage` frontmatter is unchanged — a small resolver maps the
  existing `/images/…` string onto the moved file, so feeds, Open Graph tags,
  structured data, and search keep reading exactly what they did before.
- Search result thumbnails are 200px derivatives instead of full-size hero art.
- Social cards are now generated for non-AVIF hero art too, so every post has a
  real Open Graph image rather than falling back to its raw source file.
- The social image manifest is written in sorted order, so it stops churning
  when the scan order changes.

### Deployment note

The first production build on Vercel took **15m 59s**, encoding 341 image
derivatives from scratch. Local measurement had suggested about 2m 9s for a cold
build, so budget for roughly eight times that on Vercel rather than trusting the
local figure. Warm local rebuilds stay near 20s because Astro caches derivatives
under `node_modules/.astro`; whether Vercel preserves that cache between deploys
has not been verified, and is the first thing to check if later builds are also
slow. Nothing about this affects visitors — it is deploy cost only.

### Fixed

- Images on phones. A 390px screen was downloading byte-identical images to a
  1440px desktop, because nothing on the site had a `srcset` at all:

  | Page          | before    | after    |
  | ------------- | --------- | -------- |
  | `/everything` | 29,032 KB | 1,169 KB |
  | Home          | 2,755 KB  | 667 KB   |
  | An article    | 587 KB    | 201 KB   |

  Desktop improves too — `/everything` goes from 29,032 KB to 3,203 KB — and the
  two are now genuinely different, which is the point.

- A race in the article lightbox. A native `<dialog>` restores focus to whatever
  was focused before it opened, and that restoration could land _after_ the
  layout's own focus call, dropping the reader on an unrelated control instead
  of the image they had opened. It happens intermittently, which is how it went
  unnoticed; focus restoration now waits a frame so it reliably wins.

- The Cookbook thumbnail on About had lost its crop and focal point.
  `object-fit: cover` and `object-position: center 55%` were written as
  component-scoped rules that stopped matching once the image moved into a
  shared component, so a tall photo was being squashed into a wide frame.

## [6.23.0] — 2026-09-10

Second half of the September 10 audit roadmap (R10–R21). Every item was checked
by planting the regression it guards against and confirming the gate caught it.

### Added

- Search announces its outcome to screen readers — result counts, no results,
  and a distinct "Search is unavailable" state — and clearing leaves nothing
  stale behind.
- Slideshows have a persistent play/pause button. Rotation now holds for a
  reader's pause, pointer hover, keyboard focus, and backgrounded tabs, and a
  manual pause survives the pointer moving away. Reduced motion never
  auto-advances but can be opted into.
- Offline reading. Article pages, their images, and the browse pages you have
  opened stay readable without a connection.
- `/search-index.json`, the search corpus as one cacheable asset.
- A browser regression suite (24 journeys over the built site) and a
  generated-content validator, both wired into CI.
- Node and pnpm versions pinned in the repo, with CI reading them from
  `.nvmrc` and `packageManager` rather than repeating them.

### Changed

- The search corpus is fetched once on first search instead of being inlined
  into every page. Compressed HTML drops about 40% per page (47.8 KB → 28.6 KB
  gzip on a sample article; 10.28 MB → 5.37 MB across the site).
- The service worker was rewritten around an explicit offline promise. It caches
  what you actually read rather than pre-downloading the site, which measured at
  about 118 MB of reader-facing output.
- Lint now covers 214 files across `.js`, `.mjs`, `.cjs`, `.ts`, and `.astro`,
  up from 131 files with eight Astro-only rules. TypeScript files were being
  skipped silently.
- Publication rules (drafts, scheduling, language policy) have a single
  definition shared by the site, the sitemap, and the build validators.
- `pnpm run preview` serves the built site directly. `astro preview` needs the
  Vercel CLI and is now `preview:vercel`.

### Fixed

- Editing a Spanish note no longer bumps the sitemap `lastmod` of English-only
  listings. `/tag/children` and `/tag/digital-safety` were carrying dates from
  Spanish posts those pages never list.
- Recipes no longer bump category-page `lastmod`; category and tag pages list
  essays.
- `engines.node` is pinned to a single major, so Vercel stops overriding the
  project's configured Node version and auto-upgrading on each new release.
- Article images are cached for offline use. AVIF, this site's main image
  format, was missing from the service worker's matcher entirely.
- Browse pages other than `/` and `/p/` had no offline behaviour at all.
- A service-worker upgrade no longer deletes unrelated caches on the origin.
- An unescaped `>` in the Writing Insights source.

### Removed

- `FeaturedWritingsRotator` and `LazyPosts`, which had no consumers.
- Placeholder push-notification and background-sync handlers with no feature
  behind them.
- The `analyze` and `performance` scripts. `analyze` called a Vercel adapter
  entry point that does not exist, and `performance` chained into it after a
  redundant build.

## [6.22.3] — 2026-09-10

### Changed

- Default OG/Twitter card image updated to a new piece of abstract artwork.
- Pages without a specific hero image now get an honest, objective `og:image:alt` description of the default artwork instead of a generic title-only fallback.

## [6.22.2] — 2026-09-10

### Changed

- Search data is emitted once per page, reducing initial HTML while keeping desktop and mobile search behavior.
- CI now checks frontmatter, structured-data exports, the Remark42 rewrite, and generated feeds around the production build.
- Writing Insights caches use content-aware hashes, so title and same-length body edits refresh analytics without discarding valid cached work.
- Optional Threads and IndexNow requests share explicit build-time deadlines.
- Article images open in a keyboard-accessible dialog, and scrolling respects reduced-motion preferences.

### Fixed

- Clearing search cannot reopen stale debounced results.
- Social-image metadata drops entries when source AVIF files are removed.
- Vite development file serving uses its strict filesystem boundary.

## [6.22.1] — 2026-09-09

### Changed

- Browse copy says Topics to match the nav. `/tag` URLs are unchanged. Posts still label their chips as Tags.
- About drops the line under every “What these notes cover” item, plus the bars on the portrait and Cookbook.

## [6.22.0] — 2026-09-09

### Added

- Deleted `/blog`, `/categories`, `/search`, `/p`, and `/ciencia-cerebral` URLs permanently redirect to today's pages, so inbound links stop 404ing.
- Recipe pages emit Recipe JSON-LD. Essays still emit BlogPosting.
- Post pages emit BreadcrumbList JSON-LD from the same trail the visible breadcrumbs show.
- Writing Insights is in the sitemap and can be indexed.
- Cookbook plates with a Spanish twin show an ES chip.

### Changed

- `/library` redirects to `/library/books`, so search only has one book catalogue URL.
- `/sitemap.xml` redirects at Vercel instead of through a page.
- If Letterboxd is down at build time, About keeps the last known watches instead of shipping an empty list.

## [6.21.0] — 2026-09-09

### Added

- Children’s books (`/books`) lists two bilingual picture books, The Bent One and Mia, the Sun, and the Moon, with covers, schema, and search.
- Homepage and About link those books. Each card opens its own English/Spanish reader.

### Changed

- Main nav is reader-first: Everything, Guided Path, Browse (Topics and Categories), Collections (children’s books, Cookbook, Book Library), and About.
- Mobile menu and footer use the same Read / Collections / Connect groups. Writing Insights and Tag Management sit under Site tools, not in the top nav.
- Contact email is `antonio@builds.software`. About asks people to write rather than pointing at meta-tools.
- Body type and tap targets step up across cards, nav, tags, post chrome, and the table of contents so reading type is not smaller than 0.875rem.

### Notes

- Closes the [6.13.2]–[6.21.0] Codex and Astra push. This reader redesign — navigation, type, children’s books, and the rest of the chrome — was the last of it, designed and shipped in about a day or two.

## [6.20.0] — 2026-09-09

### Added

- Comments speak the post’s language, offer a private email, and say when the box is idle, loading, or failed.
- Leave a note jumps to comments after the article. Continue reading and More recipes stay on the page even without cards, with a browse link.
- Spanish posts label that afterword in Spanish and name that related writings and the cookbook index are in English.

### Changed

- Related writings and more recipes use the same post cards as listings, and sit before comments.
- Related writings only recommend a shared subject. Form tags, featured recency, translations, drafts, and recipes no longer fill the grid.
- More recipes stay in the same language and skip unpublished or future dishes.
- On this page hides on phones once you reach the afterword.
- Tag sentence doors no longer sit in a padded box.

### Fixed

- Comment embed aborts and tears down on navigation instead of stacking iframes or leaking a failed script.
- Related and more-recipe order is stable when scores or dates match.

### Removed

- The Read toast when an essay is marked read.

## [6.19.0] — 2026-09-09

### Added

- Tag map search finds a topic without needing hyphens or matching letter case. The query stays in the URL.
- Topics jump A–Z by letter, with a skip to the full directory.

### Changed

- Tags is a sentence map plus an A–Z directory. The most-written ranking and the chip cloud are gone.
- Sentence doors and the A–Z list use readable topic names, not hashtags.

## [6.18.0] — 2026-09-09

### Added

- Cookbook search finds a dish by name without needing accents, punctuation, or the full title. The query stays in the URL.
- Book library search matches title or author the same way. Status and shelf filters also persist in the URL.

### Changed

- Book library is an A–Z card catalogue instead of a table.
- Cookbook A–Z index sits behind a browse control. Empty search shows a clear empty state.

## [6.17.0] — 2026-09-09

### Added

- Guided Path groups writings by calendar season, with a place to resume, a next unread door, and a season index.
- Category cards keep their emoji in front of the name so the A–Z directory is easier to scan.
- Everything jumps by year instead of infinite scroll.

### Changed

- Categories is one A–Z directory. The most-written ranking and the secondary chip list are gone.
- Category rooms split Writings from Related, with a jump between them when both exist.
- Guided Path seasons stay open instead of collapsing. Progress is a read count, not a percent bar.

## [6.16.0] — 2026-09-08

### Added

- Homepage intro sits in Highlights, with two lead cards beside the heading.
- Filtering Highlights with an intro shows a jump control back to those leads.
- About links the Cookbook beside the portrait, with a recipe photo as the door.
- Continue Reading on essays uses the same PostCard grid as listings.

### Changed

- Homepage and About share the BaseLayout and Container shell instead of PageLayout.
- Post cards drop the boxed border. Hover lives on the title and photo.
- Letterboxd on About stays as a heading when the diary feed is empty, and posters sit in a wider gallery.

## [6.15.7] — 2026-09-08

### Fixed

- Essay tables keep padding on the first and last columns. Typography had been flushing those cells to the border.
- Wide tables scroll sideways instead of squeezing every column into the measure.
- On this page labels and essay headings no longer leak leftover `**` or `_` from markdown emphasis.

### Changed

- Post blockquotes no longer add a second pair of quotation marks around the quoted line.

## [6.15.6] — 2026-09-08

### Changed

- Cookbook leads with the A–Z index. The plate grid comes after, and the intro names the kitchen instead of “Notes Recipes.”

## [6.15.5] — 2026-09-08

### Added

- Tag chips use eight idea-family colors (kitchen stays marigold, inner stays violet). Long-tail tags stay muted.

### Changed

- Recipe tags are the dish and its world, not household stamps. Kitchen rooms still send you to the Cookbook.

## [6.15.4] — 2026-09-08

### Added

- Kitchen tags (`recipes`, `cooking`, `food`) send you to the Cookbook. The tag page stays writings.

## [6.15.3] — 2026-09-08

### Changed

- Homepage **Browse topics** goes to the tag map, not categories.

## [6.15.2] — 2026-09-08

### Changed

- Tag index, tag pages, search tag results, and 404 topic chips use the same essay-only listing as categories. Household recipes stay on Cookbook and Everything.

## [6.15.1] — 2026-09-08

### Changed

- Footer names the author once, under the logo. The colophon is the CC and MIT licenses; the © year line is gone.

## [6.15.0] — 2026-09-08

### Added

- Footer is a directory: Reading, Resources, and Connect, with the full logo and a quieter colophon.
- Phone menu can share the current page and lists Bluesky, GitHub, and YouTube under Elsewhere.

### Changed

- Header, desktop nav, search, theme toggle, and the phone menu share one chrome language: 44px targets, native disclosures, and category counts.
- Search below 1280px opens a panel under the header. Escape, outside click, and leaving focus close it. Desktop search stays in the bar.

### Fixed

- Search arrow keys move focus onto results. Escape keeps you in the field.
- Phone search and menu keep `aria-expanded` in sync and close each other. Theme toggle names the theme you will switch to.

Chrome pass built with GPT Astra at Max reasoning effort.

## [6.14.0] — 2026-09-08

### Added

- Wide article pages keep a persistent On this page list. Below 1200px, Contents opens a left-aligned panel with focus, Escape, and outside-click.
- `/category` opens with a fair warning: tags follow how the ideas connect; categories are just the first stamp.

### Changed

- Title, description, date, reading time, and translation links sit above the hero at every width. One visible H1; the reading body is an article, not a nested main.
- Below 1200px the reading column stays a single centered stack. Wider screens get a 224px navigation rail beside the article. Prose stays at 68ch.
- Hero crops to 16:10 on phones and 16:9 from 768px up.
- Topics, tags, and sharing sit in the rail on desktop and collapse after the prose on smaller screens. Read status and duration show together.
- Reading progress tracks the article body, not comments, related posts, or the footer.

### Fixed

- Contents restores focus on close, marks the active section, and moves focus to the heading after a jump.
- Wide tables and code scroll inside the article instead of clipping, and focus outlines stay visible.
- Floating reading controls respect safe-area insets. The local service-worker badge stays off article previews.

Reading-layout pass built with GPT Astra at Max reasoning effort.

## [6.13.2] — 2026-09-08

### Fixed

- Desktop post sidebar stays below the header while you read. Long tag lists scroll inside the sidebar instead of clipping off the screen.

### Notes

- Opens the Codex and Astra batch (full power, Max) that runs through [6.21.0].

## [6.13.1] — 2026-09-05

### Changed

- Writings with Sources or References use the same ✦ break as comments. Continue Reading and More Recipes do too. Citation sections sit a little quieter; comments keep the current accent.

## [6.13.0] — 2026-09-02

### Added

- Guided Path marks household recipes with **Recipe**, the same kind label as the postcards. Reading time stays off on those rows.

### Changed

- Category pages and category counts list essays only. Recipes stay on Cookbook and Everything.

## [6.12.1] — 2026-09-02

### Changed

- Everything lives under Resources in the header, not as a top-level Posts item. Homepage and footer still link the archive.

### Fixed

- Category cards on `/category` keep a space between the count and "writing(s)".

## [6.12.0] — 2026-09-02

### Added

- English listing cards show an **ES** marker when a public Spanish twin exists. The card still opens the English note.
- Search results for Spanish posts show an ES badge. Title search can find Spanish; listings cannot.
- Hero photos can credit the photographer, license, and source under the image.
- Recipe cards show **Recipe** (Receta on Spanish dishes) in the date row, from the `/p/recipes/` folder. Reading time is hidden on those cards and on the dish page.
- `/recipes` is a cookbook under Resources: plate grid plus A–Z contents. Recipe pages breadcrumb to it.

### Changed

- Spanish posts stay off Everything, category, tags, homepage Highlights, Guided Path, RSS/JSON feeds, and Continue reading, including in local `astro dev`. `featured` no longer lists Spanish.
- Search indexes public posts in any language. Sitemap, hreflang, and post URLs are unchanged.
- Default site description names field notes, including household recipes.
- More Recipes stays in the same language and skips the translation twin.
- A Spanish-only site or subdomain is documented as later work in `docs/roadmap.md` (§10).

## [6.11.1] — 2026-09-02

### Changed

- `/tag` reads as an idea map: follow a room to find writings that share it. Headings are rooms with the most writings, then every idea.
- Busy preferred rooms have a short blurb on the room page. Cousin doors stay distinct in copy (`healing` is not `recovery`).
- Tag chips and room pages dropped the inventory emoji. The back link is Every idea.

## [6.11.0] — 2026-09-02

### Added

- Recipe posts live under `/p/recipes/`. `/p/lemon-pepper-chicken` 301s to the nested URL.
- More Recipes on recipe pages, so dishes link to other dishes instead of cooking essays.

### Changed

- Tags are a reader idea map. `/tag` opens with a deterministic set of connected rooms, not an author inventory of forms.
- Related tags rank by co-occurrence on the same writings. Tag pages use preferred names. 404 chips come from live posts.
- Spanish and other alias tag URLs 301 to the English canonical room. `/tag/notes` 301s to `/tag`.
- RSS `<category>` includes tags as well as site categories. JSON Feed `tags` is tags only.
- Recipe posts stay out of Continue reading. Tag Analytics is no longer in the author nav.
- Homepage headline names the practice. Start here, Browse topics, and Everything stay the three paths. About is quieter.

### Removed

- Unused tag cloud and tag-system UI. `notes` is not a browse tag.

## [6.10.0] — 2026-08-31

### Added

- Origin note at `/brain-science` for anyone still on the old URL: the name is retired, the charts are Writing Insights.

### Changed

- Writing Insights dashboards live at `/writing-insights`. Old `/brain-science/*` subpaths 301; `/brain-science` itself is not redirected.
- Nav, footer, and About point at the Writing Insights hub. The hub preamble is only on that index page.

### Fixed

- `astro check` no longer fails when Remark42 config is built from comment-section data attributes.

## [6.9.0] — 2026-08-29

### Added

- Writing Insights preamble on every author-analytics page: this is a forkable Markdown toolkit, not a public gradebook.
- Letter-grade explainers that show what this corpus scored versus what an A would require on the same toy formula.
- Shared English and Spanish lexicons, with a Unicode word matcher so accented terms actually count.
- Rankings by hits per 1,000 words, so longer essays do not win by volume.

### Changed

- Nav, About, and README call the section Writing Insights. The URL is still `/brain-science`.
- Meta-language detectors include Spanish writing/reflection phrases; the disk cache is version 2 so old English-only analyses are not reused.

## [6.8.8] — 2026-08-27

### Changed

- Comment threads sit closer to the essay, with a small ✦ break instead of a padded gap and a horizontal rule.

### Removed

- Remark42 “Powered by” footer on post comments.

## [6.8.7] — 2026-08-27

### Changed

- Prose body font is Source Serif 4 instead of Literata, so long-form reading sits quieter next to Fraunces headings and DM Sans UI.

## [6.8.6] — 2026-08-27

### Added

- Pre-commit hook runs Prettier on staged files so the CI format check does not need a follow-up commit.

### Changed

- Format-on-save uses Prettier for Astro, Markdown, JSON, and CSS so the editor matches CI.

## [6.8.5] — 2026-08-27

### Fixed

- Post image captions sit under the image on desktop instead of centering across the full column.

## [6.8.3] — 2026-08-19

### Changed

- Homepage Highlights lists only published `featured: true` posts.

### Removed

- Unused `src/content/highlights.json` and the leftover `highlight` frontmatter field. Homepage Highlights is driven only by `featured`.

## [6.8.2] — 2026-08-19

### Fixed

- IndexNow checks that the live key file is reachable before pinging, and retries Bing if the shared endpoint returns 403, so production deploys no longer warn when Bing cannot verify the key yet.
- Feed MDX rendering imports `getContainerRenderer` from `@astrojs/mdx/container-renderer`.
- Threads embeds no longer wrap a processed `<script>` in a `{ markup && … }` expression, which broke the Astro compiler.
- `astro check` type errors in the Vite trailing-slash plugin, PageHeader props, and the H1-demote unit test.

### Removed

- Unused leftover IndexNow key file from an older key.

## [6.8.1] — 2026-08-19

### Fixed

- IndexNow no longer fails the Vercel production build when the output folder has a `sitemap.xml` directory (the `/sitemap.xml` redirect page) alongside the real sitemap XML files.

## [6.8.0] — 2026-08-19

### Added

- IndexNow ping on Vercel production publishes, so Bing and other IndexNow engines get the live sitemap URLs as soon as a deploy goes out.
- `lastmod` on sitemap URLs from post `updatedDate` or `pubDate`; listing pages use the newest related post.

## [6.7.0] — 2026-08-15

### Added

- Soft staggered fade-up entrances on postcard grids, homepage highlights, category cards, popular tags, and related posts (`motion-stagger` + shared `fade-up` tokens).

### Changed

- Archive “load more” batches reuse the same calm fade-up motion instead of a separate keyframe.
- Astro updated to 7.2.2.

## [6.6.0] — 2026-08-13

### Added

- Unique SEO meta descriptions for every public page (home, about, archive, guided path, library, categories, and tags), instead of reusing the homepage default.
- Category and tag listing pages get their own meta copy; meta tags clip to about 160 characters.

## [6.5.2] — 2026-08-13

### Changed

- Social share images regenerated and compressed; default OG card is now the 1200×630 JPEG.
- Post card and hero images crop to fill instead of stretching.

## [6.5.1] — 2026-08-13

### Changed

- Footer credits the author by name.
- Post sidebar title echo uses the same heading rhythm as the mobile H1, with a bit more space above the description.

## [6.5.0] — 2026-08-12

### Added

- `CHANGELOG.md` and `pnpm changelog:since` so version bumps get a draft from git history.

### Changed

- Comments heading is now “Leave a note”.

## [6.4.0] — 2026-08-12

### Changed

- Post pages now expose a single document `<h1>` (mobile `PageHeader`; desktop sidebar title is a visual echo) so Bing/Google stop flagging multiple H1s.
- Markdown `#` headings in post bodies are demoted to `##` so content cannot introduce a second H1.

### Added

- `PageHeader` `as` prop (`h1` | `p`) for semantic vs visual titles.
- Vitest guardrails for single-H1 layout rules and the remark demote plugin.

## [6.3.0] — 2026-08-12

### Added

- Optional `metaDescription` on layouts so on-page subtitles can stay long while SEO meta stays within ~160 characters (homepage uses this).

## [6.2.0] — 2026-08-12

### Changed

- Tag detail pages are indexable again and included in the sitemap (removed thin-tag `noindex` / sitemap exclusion). Author tools (`/brain-science/*`, `/tag-management`, `/api`) remain excluded.

## [6.1.0] — 2026-08-12

### Changed

- Dependency / workspace maintenance and social-image cache refresh.

## [6.0.0] — 2026-07-28

### Changed

- Visual UI overhaul (monochrome + marigold/violet accents). See `docs/TECHNICAL-AUDIT.md`.

## [5.31.0] — 2026-07-28

### Changed

- Theme color and layout pass for consistency and contrast (prelude to the 6.0 visual overhaul).
- Trailing-slash handling and navigation links made consistent.

## [5.30.1] — 2026-07-28

### Added

- Vitest unit tests and feed / frontmatter / structured-data validation scripts.

### Changed

- Secondary-language translations stay out of main listings, search, and feeds.
- Brain Science build work is memoized to cut repeat analysis cost.
- Remark42 comments config and Letterboxd error handling tightened.

## [5.30.0] — 2026-07-28

### Changed

- SEO redirects, robots.txt, and search-index filtering refined.
- Publish filters keep only eligible posts in listings, RSS, and JSON feed.

## [5.29.0] — 2026-07-28

### Added

- `imageAlt` on posts; hreflang support on layouts.
- Canonical SEO redirects (no trailing slash); Brain Science pages `noindex`.

### Changed

- Site-wide links and sitemap filtering aligned with `trailingSlash: 'never'`.

## [5.28.0] — 2026-07-27

### Changed

- Document titles made consistent in SEO meta.
- Category names prefixed with “On” where it fit; About labels follow.

## [5.27.0] — 2026-07-08

### Changed

- Astro / MDX dependency upgrades; `@astrojs/markdown-remark` for markdown processing.
- Experimental queued rendering turned off.

## [5.26.3] — 2026-07-08

### Changed

- Header search layout and result alignment.

## [5.26.1] — 2026-06-03

### Changed

- Threads embeds: URL normalization, extra oEmbed endpoints, loading state.
- Service worker cache bust.

## [5.26.0] — 2026-06-03

### Changed

- Threads embed loading and styling.

## [5.25.0] — 2026-05-08

### Added

- Quotes API supports more quote types and source links back to site content.

### Changed

- 404 quote styling.

## [5.24.1] — 2026-05-08

### Changed

- Social-image generation fingerprints and caches derivatives so rebuilds skip unchanged assets.

## [5.24.0] — 2026-05-08

### Changed

- Tailwind via the Vite plugin instead of the old Astro integration; component class cleanup.

## [5.23.0] — 2026-05-08

### Changed

- Brain Science evolution page: clearer language heuristics and Flesch reading-ease.
- Category index: most-written and alphabetical groupings.
- Search keyboard focus and type badges; sidebar scrollbar; Letterboxd diary links.

## [5.22.0] — 2026-05-08

### Added

- Review-verdict component for scored reviews.

### Changed

- Build pipeline drops empty Vite chunks.

## [5.21.0] — 2026-04-10

### Added

- Canonical tag vocabulary, content-form tag prelude on tag pages, and tag-governance docs.

### Changed

- Tags normalized at ingest; tag stats and management pages follow the vocabulary.

## [5.20.0] — 2026-04-09

### Changed

- Compact share button layout on tablet and mobile.

## [5.19.0] — 2026-04-09

### Added

- “See all categories” on category detail pages.

## [5.18.0] — 2026-04-09

### Changed

- Mobile nav: search in the menu, clearer active states for primary items.

## [5.17.0] — 2026-04-09

### Changed

- Post sidebar redesign: taxonomy, reading signals, mobile metadata.
- Service worker version follows `package.json`.
- Home and About layout pass; TOC modal positioning.

## [5.16.0] — 2026-04-08

### Added

- Floating table of contents on post pages.

## [5.15.0] — 2026-04-08

### Changed

- Dependency upgrades; Cursor agent skills documented in the README.

## [5.14.0] — 2026-03-29

### Changed

- About topics link through to matching categories.

## [5.13.1] — 2026-03-29

### Changed

- README rewritten around current features and stack.

## [5.13.0] — 2026-03-29

### Changed

- Desktop and mobile nav share one active-state helper.

## [5.12.0] — 2026-03-29

### Added

- About page: recent Letterboxd watches and topic map.

## [5.11.0] — 2026-03-29

### Changed

- Service worker cache names and social-image manifest refresh.
- 404 quote presentation.

## [5.10.0] — 2026-03-28

### Added

- Spec Kit / Specify workflow files for planning features.

### Changed

- Back-to-top button script is a bit leaner.

## [5.9.0] — 2026-03-17

### Changed

- Build updates the service worker version automatically.
- Back-to-top uses an inline script.

## [5.7.0] — 2026-03-17

### Changed

- Tailwind plugins imported as ES modules.

## [5.6.0] — 2026-03-17

### Changed

- CI Node.js 22.12.0.

## [5.5.0] — 2026-03-17

### Changed

- Service worker: cache v3 and background revalidation.
- Footer/About social link: Links Forest instead of Bluesky.

## [5.4.0] — 2026-03-17

### Changed

- Fonts via Fontsource (DM Sans, Fraunces, Literata, JetBrains Mono) instead of Google Fonts preload.
- About page animation timing.

## [5.3.0] — 2026-03-17

### Added

- Experimental queued rendering for faster builds.

## [5.1.0] — 2026-03-17

### Changed

- Site fonts loaded through Astro font config and CSS variables; legacy `fonts.css` removed.

## [5.0.0] — 2026-03-17

### Changed

- Astro 6.0.5.
