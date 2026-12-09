# seoshivam.pro — Locked Project Knowledge Base

**Last updated:** May 2026
**Status:** Pre-launch. Architecture locked. Content + screenshots being collected.
**Read this file completely before making any changes.** Most "bugs" reported in the past traced back to me not reading this file and re-deriving conventions on the fly. Don't repeat that.

---

## 1 · STORY + POSITIONING (do not rewrite without instruction)

Shivam Attri spent a year over-thinking how his personal brand site should look. Hired developers, none delivered. Tried Framer — too slow. Built this himself in Astro with Claude. **The site is itself proof of what AEO and AI-visible web design looks like in practice.**

**Who:** Shivam Attri — AEO Specialist · SEO Strategist · AI-Visible Web Designer
**Where:** Gurugram, India · Available globally (US/UK/EU/AU clients)
**Experience:** 7+ years · 30+ brands shipped across health tech, logistics, manufacturing, ecommerce, marketing, tech / software, consultancies, SaaS, and hospitality
**Build credentials:** 150+ production websites + 50+ high-converting landing pages
**Email:** shivamattri27@gmail.com (public replies and notifications)

**Core POV:** AI search is a power shift, not a trend. Brands that build structured, intent-driven content systems now will dominate visibility while everyone else plays outdated SEO games. The bridge: between invisible brands and AI-visible companies.

**Target buyer:** Founders and marketing leads at growing brands across MANY industries (health tech, logistics, manufacturing, ecommerce, marketing, tech / software, consultancies, SaaS, hospitality, and more) · spending on ads while organic never compounded · CAC feels like slow poison · heard about AEO but doesn't know how to show up there.
**HARD RULE (Shivam has corrected this repeatedly):** NEVER position the site, headlines, titles, or copy around "B2B SaaS" as the single or primary target buyer. Lead with the SERVICE (AEO / SEO / AI-visible web design) and prove reach with BREADTH of industries. SaaS may appear only as one item in a list, never as the headline ICP.
The line that stops them mid-scroll: *"You are not invisible because of SEO. You are invisible because AI does not understand you."*

---

## 2 · SOCIAL HANDLES (locked URLs, use these exact strings everywhere)

| Platform | URL |
|---|---|
| LinkedIn | https://www.linkedin.com/in/seoshivampro/ |
| Instagram | https://www.instagram.com/seoshivam.pro/ |
| Threads | https://www.threads.com/@seoshivam.pro |
| Substack | https://substack.com/@seoshivampro |
| Reddit (community) | https://www.reddit.com/r/aiseovisibility/ |
| X / Twitter | https://twitter.com/seoshivampro |

Never use legacy handles like `@shivattri`. Always `@seoshivam.pro` / `seoshivampro`.

---

## 3 · TECH STACK (locked)

```
Framework:     Astro 6.1.x
Output mode:   'static' (every page prerenders to HTML at build time)
Adapter:       @astrojs/vercel       ← required for serverless API route
Smooth scroll: lenis ^1.x            ← initialised globally in Nav.astro
Animation:     gsap 3.15.x (+ ScrollTrigger, dynamically imported, desktop only). `motion` and `three` were uninstalled in Dec 2026: no 3D library on the site
Fonts:         self-hosted woff2 in public/fonts (section 4), no Google Fonts requests
Markdown:      built-in MDX-less .md + Shiki (theme: github-dark-default)
Hosting:       Vercel (free tier, auto-deploys from GitHub main branch)
Email:         Brevo (formerly Sendinblue) — contact leads list 2 · newsletter list 4 · resource downloads list 3 (set server-side in each /api endpoint)
Domain:        seoshivam.pro
```

**Pages prerender by default. Only `src/pages/api/contact.ts`, `src/pages/api/subscribe.ts`, `src/pages/api/resource-gate.ts`, `src/pages/api/robots-txt.ts`, and `src/pages/api/site-check.ts` are dynamic** (they set `export const prerender = false;`). `src/pages/dev/home-preview.astro` is a dev-only SSR workbench for the new homepage sections (404 in production) and stays UNCOMMITTED: `@astrojs/sitemap` lists SSR routes too, so committing it would put a 404 URL in the sitemap. Don't switch the project to `output: 'server'` — every other page would lose static prerendering.

---

## 4 · BRAND SYSTEM (locked — never change without instruction)

### Fonts
| Role | Family | Notes |
|---|---|---|
| Display / hero headings | `Bricolage Grotesque` (400 to 800, opsz) | Switched from Instrument Serif in Dec 2026 on Shivam's instruction. Headings 700, tracking about -.045em. The face has NO italic: never set italic on display text, and every `--fd` rule carries `font-synthesis-style:none` so no fake slant appears. Gradient accents stay, upright |
| UI / body / nav / buttons | `Syne` (400–800) | tracking `-0.01em` to `-0.025em` on headings |
| Labels / mono / code / tags | `JetBrains Mono` (400–500) | uppercase + 0.12–0.22em letter-spacing for eyebrow stamps |

Files: self-hosted in `public/fonts` (Google Fonts files, OFL), declared by inline `@font-face` rules in `Layout.astro`; only the Bricolage core file is preloaded (the H1 is the LCP). Each family's latin file is split with fontTools: `-latin-core.woff2` (ASCII plus the symbols the built site uses) and `-latin-rest.woff2` (the other latin characters, downloaded only when a page shows one), plus `-latin-ext.woff2`. The unicode-range of each rule must match its file exactly. If a new symbol shows in a fallback font, add it to the core set and re-subset.

CSS vars: `--fd` (display), `--fu` (ui), `--fm` (mono). Always use these — never hardcode font-family strings.

### Colors (dark mode default)
```
--bg:   #080808     --s1: #0F0F0F   --s2: #161616   --s3: #1E1E1E   --s4: #252525
--bd:   #2A2A2A     --bds: #1A1A1A
--w:    #F5F2EC     --wd: #A8A49C   --wm: #5C5954
--ac:   #4F8EF7     --ac2: #1A3A8F
--ag:   linear-gradient(135deg, #4F8EF7 0%, #1A3A8F 100%)
--agl:  rgba(79,142,247,0.10)
--green: #22C55E    --red: #EF4444
```

### Light mode (triggered by `html.light` class. Default is dark for everyone. Cream mode only when `localStorage('seoshivam.theme')` is exactly `'light'` after trim + lowercase match; any other value is wiped so stray keys cannot flip the palette. Returning to dark **removes** that key instead of storing `'dark'`. Layout inline CSS paints **`html` and `body`** dark/cream before bundled CSS; inline boot script runs before `theme-color` meta; `body` does **not** transition `background` (only `color`) so hydration cannot animate a cream flash.)
```
--bg:   #F8F6F2     --s1: #FFFFFF   --s2: #F2EFE9   --s3: #E8E4DC
--bd:   #D4CFC6     --w: #1A1714    --wd: #5C5751   --wm: #9C9890
--ac:   #2B5BE0     --ac2: #1A3A8F
--ag:   linear-gradient(135deg, #2B5BE0 0%, #1A3A8F 100%)
```

### The name wordmark (header and footer, Dec 2026)
Name only: "Shivam Attri", no symbol or monogram (Shivam rejected an "SA" tile as meaningless). Markup `<a class="wm"><span class="wm-s">Shivam</span> <span class="wm-e">Attri</span></a>`; shared rules in `global.css` (`.wm`, `.wm-s`, `.wm-e`). Bricolage Grotesque 800 at the display cut (`font-variation-settings:'opsz' 96`), tracking -.035em. "Shivam" in ink, "Attri" in the brand gradient: blue in dark mode, orange (`--ac` #DA7756) in light mode, the same recipe as the section headings but with lighter dark stops so small text stays readable. Still at rest, one gradient sweep on hover. Header 21px (scramble on "Shivam" on hover, width-locked), footer 34px. **The brand colour on "Attri" is required: removing it turns the header and footer black and white.** The header bar, nav highlight, theme toggle and burger use 9 to 17px radii (not pills).

### The brand wordmark (used in OG images, blog covers)
```html
<span class="iccl-1">seo</span><span class="iccl-2">shivam</span><span class="iccl-3">.pro</span>
```
- `iccl-1` → white 800
- `iccl-2` → upright Bricolage Grotesque with **animated gradient** (`gradShift` 8s linear infinite, `background-size: 300%`).
- `iccl-3` → muted, smaller

### The H2 recipe (used site-wide for section headings)
```html
<h2 class="sec-h">Statement first line<br><em class="grad-anim">italic gradient continuation.</em></h2>
```
- White first line + upright blue-gradient continuation (Bricolage, no italic)
- `clamp(34px, 5.2vw, 68px)`, weight 700, letter-spacing `-.045em`, line-height `.98`
- The `em` uses `linear-gradient(110deg, ac → 7BAEFF → ac2 → 7BAEFF → ac)` at 300% size with `gradShift 8s` animation

### Eyebrow / hair label
```html
<div class="hair left">SECTION LABEL / SUB-CONTEXT</div>
```
- 10px JetBrains Mono, weight 500, 0.18em tracking, uppercase
- Brand-blue color
- 28px gradient bar marker prefix that grows to 48px on hover

---

## 5 · CONTENT + VOICE RULES (non-negotiable)

1. **NEVER use em-dashes** (`—`) anywhere — not in copy, comments, or code strings. Use `:`, `,`, `.`, or `·` (middot) instead.
2. **No buzzwords:** never use "passionate," "innovative," "holistic," "results-driven."
3. **No exclamation marks** in body copy.
4. **Short sentences. Specific numbers. Opinions stated as conclusions.**
5. **International tone** — written for US/UK/EU/AU audiences (not just India).
6. **All content must be SEO and AEO optimised simultaneously.**
7. **Every client name is under NDA.** Use industry + region only:
   - ✅ "Logistics SaaS · India", "Health Tech · US", "B2B SaaS · UK"
   - ❌ Real domain names, real brand names, anything that identifies a client
8. **Real numbers from documented results:**
   - 150+ websites shipped (lifetime)
   - 50+ high-converting landing pages
   - 40+ international clients
   - 30+ brands across 4 continents
   - 7+ years compounding (since 2018, AEO since 2022)
   - Logistics SaaS · US, EU, Canada (Dec 2025 to Nov 2026): 0 → 30+ organic form leads/month (HubSpot) · Google clicks 288 → 433, CTR 1.1% → 2.4%, position 18 → 16.2 (same 3 months, a year apart). The old "16× / 63 → 1,010 in 30 days" claim is WITHDRAWN: never use it
   - 11K clicks · 346K impressions · 3.2% CTR · 11.3 avg position (Logistics Platform, 3 months)
   - 1.88K clicks · 110K impressions · 1.7% CTR · 10.1 avg position (Health Tech US, 3 months)
   - 463K active users · 552K sessions · 747K views · 157 realtime active (Logistics SaaS GA4, 90 days)
   - 20+ AI engine citations tracked for one Health Tech client
   - NVOCC · USA (Apr to Nov 2026): 5 → 130 organic leads/month (client-reported) · 4.0 → 12.5 Google clicks/day · position 13.5 → 9.8 · Google AI features clicks 17 → 665 (last 6 mo vs prior 6) · Copilot citations 1.3K → 42.1K, avg cited pages 1 → 12
   - <22 hr fastest article-to-rank from launch
   - 100% schema-validated on launch

---

## 6 · SITE ARCHITECTURE (page-by-page status)

### Priority 1 (already built, locked structure)
| Route | File | Status | Notes |
|---|---|---|---|
| `/` | `src/pages/index.astro` | ✅ Rebuilt Dec 2026 (v5 sections) | Copy source: `content-plan/pages/03-homepage.md` (title, meta M2 and H1 LOCKED). sx-base editorial system + `src/styles/home.css` (`.hm` scope, shared tabs `.hm-tabs` driven by `src/scripts/home-tabs.ts`, which toggles `hidden`, adds `.is-in` and fires `hm:tab`). **One screen per section on desktop:** `.hm-screen` (min-height 100svh, centred) applies at ≥1024px wide and ≥620px tall, with a tighter rhythm block for ≤840px tall; verify each section measures exactly the viewport height at 1440x900 and 1366x768. The FAQ gets the same treatment through `.hm .fq` overrides in home.css (FaqIndex.astro itself is shared and untouched). Second heading line: animated blue gradient in dark, the light-mode accent in light. Sections live in `src/components/home/`, in this order: Hero ("Live AI answer", Dec 2026: H1, deck, buttons and the locked proof line on the left; on the right a sharp cutout photo, `shivam-attri-hero-{400,560,840}w.{avif,webp}` with fetchpriority high, on a studio backdrop (seamless paper lit from the upper left, his cast shadow on it, film grain over paper and photo, the waist falling into shadow; navy in dark mode, orange in light mode; static, no rings, pulses or glow shapes, Shivam called those cheap), and an AI chat card that cycles four engines and buyer questions and lists the visitor's business first. The visitor can type their business name; "Make this real" opens BriefModal with it prefilled. No three.js, no scroll scene, no report screenshots in the hero), AiTest (three labelled steps: what you sell, where your buyers are, then the exact question in a chat bubble marked "Example" until the visitor types, and buttons that open ChatGPT/Perplexity/Google AI Mode/Claude with it), Services (pinned SEO/AEO/GEO card stack, each with its own mock; each card rises at scroll speed, scrub follows Lenis directly, the card behind dims through an opacity overlay), Websites (tabs: AI-visible $799 and AI-managed $999 as separate offers, never a pricing table), SiteCheck (visitor's site only, desktop frame on desktop, phone frame on phone), Results (3 cases as a vertical tab list, count-up numbers, screenshot deck + lightbox, auto-advance), Demo (WordPress to Astro build story + live view-source of the homepage + 4 self-checks), Process (3 tabs: AI search, Website, AI search + website redesign; animated track playhead), ToolsStrip (3D ring), About (poppy-field portrait `shivam-attri-ai-seo-consultant-*w.webp`, story, count-up stats), Voices (`#clients`: 5 real testimonials + the single-line "Brands I've worked with" names run, 11 names), Insights (latest 5 posts from `getCollection('blog')` with a hover preview of the article top + the 3 /resources items), FaqIndex (9 FAQs), Contact (inline BriefForm + a reply card that fills in from the form; decorative, hidden below 1024px). Every "Tell me about your business" button is `<a href="#contact" data-open-brief="<need>">` and opens BriefModal. Solid ink buttons `.hb`/`.hb-ink` live in `global.css` (moved there 8 Dec 2026 so the sitewide modal's submit is styled on every page). Guide (`Guide.astro`) and BriefModal render on EVERY page from `Layout.astro` (since 8 Dec 2026; index.astro no longer imports them): a corner dock with Shivam's podcast-mic photo (`shivam-attri-guide-{96,192}.webp`, a circle crop of `shivam-attri-seo-podcast.jpg`), at most 4 section-aware speech lines per visit, and a panel with three options (check my website, am I in ChatGPT, get a price). On the homepage the lines follow the sections and the options scroll in place; on other pages it has two lines (an idle hint at the top, one at the FAQ `.fq`), the first two options link to `/#site-check` and `/#ai-test`, and "Get a price" opens BriefModal. It hides while #contact, #cta, any ContactCta (`.ccta`) or ContactBrief (`.brf`) form, or the footer is on screen; the close button hushes it for the session. **Off-screen sections pause their looping CSS animations:** index.astro toggles `.is-live` on each `main.hm > section` with an IntersectionObserver, and home.css pauses the listed animations under `:not(.is-live)`; add new infinite animations to that list. **Import order matters:** Layout, then sx-base.css + home.css, then the sections, or the shared home.css rules beat section overrides. **global.css pads every `<section>` 110px top and bottom:** a section that pins a sticky screen (Services) must reset it (done in home.css), or the pin sticks late, lets go early and the scroll animation feels jerky. **Never use `--w` as a custom width variable** (it is the theme text colour): skeleton lines use `--lw`, Process segments `--sw`. Shared links (Google profile, Ask-AI prompt, engine URLs) in `src/lib/home-links.ts` |
| `/about` | `src/pages/about.astro` | ✅ Built | Hero, **dossier** (sticky portrait + count-up stat list, 130/7+/30+/20+ data-bl-target), origin story essay (drop cap, pull quote, integrated horizontal timeline, 20-tag stack strip), **manifesto rows** (3 sticky-num rows, replaces card grid), founder quote (word-unblur), **build log** (150+ + 50+ headline, platform bars, 6-country geo split, terminal `deploy_to_index.log`), testimonials marquee, ContactCta, Footer |
| `/services` (hub) | `src/pages/services/index.astro` | ✅ Built | Tabbed 6-service overview, ContactCta |
| `/services/aeo` | `src/pages/services/aeo.astro` | ✅ Built | Hero, what-is-AEO, deliverables, **CitationShowcase** (4-engine tabbed AI Overview demo), proof, FAQ, ContactCta |
| `/services/seo` | `src/pages/services/seo.astro` | ✅ Built | Hero, compound growth, what-included, **GscDashboard + AudienceWidget** (Logistics platform 11K clicks + Logistics SaaS 463K users), proof trio, FAQ, ContactCta |
| `/services/web-design` | `src/pages/services/web-design.astro` | ✅ Built | Hero, comparison, platforms, included, **PortfolioGallery** (browser-mockup design showcase), FAQ, ContactCta |
| `/work` | `src/pages/work.astro` | ✅ Rebuilt Dec 2026 (v2) | **AI SEO case studies.** Title MUST start "AI SEO Case Studies:" and the meta must not repeat "case studies" (both in `site-route-meta.ts`). Only verified numbers with their window. Leads are HubSpot form leads: never label them "client-reported", never mention NDA, never use counting phrases ("8 engagements", "three of the cases"). Sections, each sized to one viewport on desktop: hero (three real dashboards fanned + ticker), `#results` snap carousel with service filters and per-case `<dialog>` sheets (screenshots, before/after, what changed), `#ai` band (Google AI features / Copilot tabs, row swaps the screenshot; SaaS Australia 4.45K clicks · 136K impr · 3.3% CTR, 6 months, from `public/proof/platform-au-google-ai.jpg`), `#websites` (Simple Icons platform logos + PageSpeed rings + vitals + report lightbox), FaqIndex (buyer questions only), ContactBrief. No tables, no alternating image/text rows. Proof crops in `public/proof/` |
| `/industries/seo-for-contractors` | `src/pages/industries/seo-for-contractors.astro` | ✅ Live (Dec 2026) | Approved title + meta in `content-plan/pages/02-seo-for-contractors.md`. Hero = real ChatGPT answer (2 Dec 2026, roofer names hidden, cited domains verbatim), short answer, UK scaffolding proof, live AI test, 6 checks, leaks, residential/commercial tabs, 90 days, trades marquee, fit + questions, FaqIndex, ContactBrief. Shared editorial styles in `src/styles/sx-base.css` (also used by /work); page styles prefixed `sx-`, accent tints via `color-mix(var(--ac))` so light mode follows the theme |
| `/industries/logistics-marketing` | `src/pages/industries/logistics-marketing.astro` | ✅ Built (Dec 2026) | Title, meta and H1 locked by Shivam on 8 Dec 2026 (`site-route-meta.ts`; the meta is buyer intent, no case study). Research: `content-plan/pages/04-logistics-marketing.md`. **Built on the homepage system, not a separate look** (Shivam's rule, 8 Dec 2026): `<main class="sx hm lg">` + sx-base.css + home.css, solid ink `.hb .hb-ink` buttons (never pills or gradient buttons), second heading lines in the animated gradient (blue in dark, orange in light), FaqIndex counter in ink, `.hm-tabs` for the buyer tabs, and the homepage `Contact.astro` (one screen) with page copy passed as props. Hero = H1 across the top, then deck + button, and a file of six logistics page types with templated titles (auto-advances while visible; a 3x2 tab grid on mobile). The types come from confidential client Search Console data: never name a brand, URL, title or number from it. Then a short answer, buyer tabs with real Google autocomplete (US, 8 Dec 2026), freight carrier proof as a layered stage (the Bing screenshot with average cited pages 1 → 12 ringed on `public/proof/nvocc-usa-copilot.jpg`, overlapped by a ledger card whose four numbers count up), a route-style process, "ask it these" agency questions as a 2-column ruled grid (the fit card was dropped as AI slop), FaqIndex and Contact. No live AI test with company names on the page. No plain left/right text-beside-image proof rows. Styles prefixed `lg-` (`<style is:global>`). 3PL and trucking appear with no results: never imply any |
| `/contact` | `src/pages/contact.astro` | ✅ Built | Full contact form (uses ContactCta) |
| `/insights` | `src/pages/insights/index.astro` | ✅ Rebuilt Dec 2026 | **Built on the homepage system** (`main.sx.hm` + sx-base.css + home.css, global styles prefixed `bx-`). H1 with a gradient second line, `.hm-tabs` topic filter (`aria-pressed`, counts, only categories that have posts) + live search, featured post (the newest post with `featured: true`) with its cover, then every post as ruled rows with a sticky hover preview (cover + TL;DR) on desktop, author block (portrait, bio, `SocialLinks`), plain newsletter block (Substack). Covers are `<img>` pairs (`/covers/<slug>.webp` dark, `-light.webp` light) toggled by `html.light`. No all-caps mono eyebrows, no pill chips, no numbered cards |
| `/insights/[slug]` | `src/pages/insights/[slug].astro` | ✅ Rebuilt Dec 2026 | Homepage system again (`main.sx.hm.ar`, prefix `ar-`, prose in `src/styles/insights-prose.css`, all scoped to `#artProse`). Breadcrumb, H1, slim byline (avatar, name, role, date, read time, copy/X/LinkedIn), the cover image (`/covers/<slug>.webp`, light twin toggled by `html.light`), ONE "TL;DR" box (`tldr` or description; `recap` is no longer shown), sticky TOC left with progress line, prose, FAQ `<details>`, "Summarise this article using AI" (6 engine keys styled like the homepage `.hm-ai-key`), end CTA (ink button) + author bio + `SocialLinks` ("Follow along on socials"), newsletter form at the end on the hero studio paper (navy dark, orange light, grain; `/api/subscribe`, ids `sidebar*` kept), related posts as the same rows as /insights. Removed on Shivam's brief: CSS cover, author sidebar card, sidebar newsletter, drop cap, H2 bars, gradient quotes, mono caps meta. Code blocks keep the bar (language label + Copy, no traffic-light dots) + Show more; tables scroll in `.art-table-wrap` |
| `/resources` | `src/pages/resources.astro` | ✅ Built | Hero + sticky author sidebar, three email-gated resources (80-point AEO audit PDF, AEO Notion brief, Claude Skills PDF), FAQ, ContactCta |
| `/tools` | `src/pages/tools/index.astro` | ✅ Built | Hub with two-tool listing, FAQ, ContactCta |
| `/tools/ai-visibility-score` | `src/pages/tools/ai-visibility-score.astro` | ✅ Built | 10-question quiz with `<style is:global>` (critical — JS-rendered options need global scope), animated progress bar, eyebrow + serif question, gradient-sweep options |
| `/tools/robots-txt-checker` | `src/pages/tools/robots-txt-checker.astro` | ✅ Built | Fetches robots.txt via the same-origin `/api/robots-txt` serverless endpoint (the old browser CORS proxies corsproxy.io/allorigins rotted: 403/522 in Aug 2026, breaking the tool for every site). Proper RFC-compliant parser (groups, longest-prefix, allow-wins) |
| `/api/contact` | `src/pages/api/contact.ts` | ✅ Built | **Server-side endpoint** — `export const prerender = false;` |
| `/api/subscribe` | `src/pages/api/subscribe.ts` | ✅ Built | Blog sidebar email only → Brevo list 4 (newsletter, `DEFAULT_LIST` in subscribe.ts), server-side key — `export const prerender = false;` |
| `/api/resource-gate` | `src/pages/api/resource-gate.ts` | ✅ Built | `/resources` per-file email gate → Brevo list 3; `LEAD_SOURCE` includes `resource:{slug}` and optional title (no custom Brevo fields required) — `export const prerender = false;` |
| `/api/robots-txt` | `src/pages/api/robots-txt.ts` | ✅ Built | Server-side robots.txt fetch for the AI Bot Access Checker (replaces the dead browser CORS proxies). GET or POST with `?url=`, SSRF-guarded (blocks localhost/private/link-local/metadata hosts, only ever fetches `/robots.txt` on the host), 10s timeout, 404/410 treated as empty. `export const prerender = false;` |
| `/api/site-check` | `src/pages/api/site-check.ts` | ✅ Live on the homepage (Dec 2026) | Homepage "Old website? See what Google and AI get" check (`src/components/home/SiteCheck.astro`, visitor's site only). `?url=&part=basic` = AI crawler rules (GPTBot, ClaudeBot, PerplexityBot, RFC 9309 matching) + words in the raw HTML before JavaScript + JS-app-shell flag; `part=speed` = Google PageSpeed (mobile by default, `&strategy=desktop` for desktop; the homepage asks for the strategy that matches the visitor's screen) via server-side `PAGESPEED_API_KEY` (keyless calls get 429 at once, so the key is required; set in Vercel env on 8 Dec 2026, live from the next deploy). SSRF guard from `src/lib/host-guard.ts` (shared with robots-txt) plus DNS check on every redirect hop. Per-instance rate limit; seoshivam.pro's own result is CDN-cached 6h. `export const prerender = false;` |
| `/og/[slug].svg` | `src/pages/og/[slug].svg.ts` | ✅ Built | Per-blog dynamic OG image generator |

### Auto-generated
- `/sitemap.xml` (Astro sitemap integration)
- `/robots.txt` (allows GPTBot, ClaudeBot, PerplexityBot, Bingbot, Googlebot — file in `public/robots.txt`)
- `/og-image.svg` (default brand OG, 1200×630)

---

## 7 · COMPONENT INVENTORY (every reusable component)

| Component | Location | Purpose | Key props |
|---|---|---|---|
| `Layout.astro` | `src/layouts/` | Base HTML shell, SEO meta, JSON-LD, OG tags | `title`, `description`, `canonical`, `ogImage`, `schema` |
| `Nav.astro` | `src/components/` | Header rebuilt Dec 2026 (global styles, `hd-` prefix). Open bar at the top, tightens into a frosted pill past 40px, hides on scroll down and returns on scroll up (core, keep; hysteresis in the one scroll handler, no copies in pages). Top level: Services ▾ · Industries ▾ · Work · Resources ▾ · About, plus theme toggle and ONE CTA "Work with me" (no separate Contact link; solid ink button, no gradient, glow or arrow, keeps `.btn-p` for the magnetic hover). Logo = the name wordmark (section 4). The three menus share one dropdown box that resizes and slides between panels; links carry drawn stroke icons and swap a real proof screenshot (lazy, loaded on first open). Resources shows the latest post via `getCollection('blog')`. Mobile = full-screen sheet with accordions. **A new service, industry or tool page must be added to the arrays at the top of Nav.astro and Footer.astro.** Also hosts the global motion layer (Lenis, reveal observer, magnetic, image fade, link previews) | none, auto-detects current path |
| `Footer.astro` | `src/components/` | Footer rebuilt Dec 2026 (global styles, `sf-` prefix). Inset panel of ruled cells: brand (name wordmark) + bio + live Gurugram clock (IST), Services / Industries + Company / Resources columns, "Ask AI about me" with real engine logos, direct email / WhatsApp / phone, socials, back-to-top button whose ring fills with page progress. No oversized wordmark, no lamp glow | none |
| `ContactCta.astro` | `src/components/` | **Primary site-wide lead form.** 8 fields (Name/Phone+dial/Email/Service/Budget/Deadline/Source/Message). Photo-left layout. POSTs to `/api/contact`. Honeypot + time-trap + rate-limit. | `eyebrow`, `heading`, `headingEm`, `deck`, `id`, `listId` (default 3), `source` |
| `ContactBrief.astro` | `src/components/` | **Redesigned lead form** (used on `/services/website-redesign`). Same 8 fields, options, `/api/contact` payload, honeypot, time-trap, 60s rate limit (shares `ccta-last-submit`), gtag events and `/thank-you` redirect as ContactCta. Real-colour portrait card (`/images/shivam-attri-ai-seo-consultant-{480,720,1120}w.webp` via srcset), "Available globally" label, keyword role line (`role` prop), underline fields with ticks, submit ring. Global styles prefixed `brf-` (`ct-` is taken on /contact, `cb-` by code blocks). | `heading`, `headingEm`, `deck`, `id`, `source`, `role` |
| `GscDashboard.astro` | `src/components/` | Search Console-style widget. URL bar + 4 metric tiles + animated SVG line chart + top queries + insights pills | `domain`, `industry`, `range`, `clicks {from, to}`, `impressions`, `ctr`, `position`, `queries[]`, `insights[]`, `id` |
| `AudienceWidget.astro` | `src/components/` | GA4-style audience widget. 4 metric tiles + 90-day chart + realtime card with country breakdown | `property`, `industry`, `range`, `activeUsers`, `sessions`, `views`, `newUsers`, `realtime`, `countries[]`, `id` |
| `PortfolioGallery.astro` | `src/components/` | Browser-mockup design showcase. URL bar shows industry+region (no real domains). Supports image OR CSS-rendered placeholder. | `items[]` (slug, label, industry, region, platform, year, deliverable, image?, accent?), `eyebrow`, `heading`, `headingEm`, `deck`, `id` |
| `CitationShowcase.astro` | `src/components/` | 4-engine tabbed AI citation demo (ChatGPT/Perplexity/Google AIO/Claude) with engine-tinted brand colors | `engines[]`, `eyebrow`, `heading`, `headingEm`, `deck`, `brand`, `id` |
| `FaqIndex.astro` | `src/components/` | Editorial FAQ index (sticky heading + rolling counter + accordion), extracted from /services/website-redesign. Emits FAQPage JSON-LD from the same array (FAQ rich results ended May 2026; markup kept because it mirrors visible text). Uses `--acl` with a `#7BAEFF` fallback | `id`, `heading`, `headingEm`, `faqs[]`, `askHref`, `emitSchema`, `sans`, `replyNote` (default "I reply within one working day." Never promise a 4-hour reply anywhere on the site, Dec 2026) |
| `BriefForm.astro` + `BriefModal.astro` + `Contact.astro` | `src/components/home/` | Sentence form ("Hi Shivam, I'm [name]. I run [business] in [country]..."), inline in `Contact.astro` (#contact; props `heading`, `headingEm`, `deck`, `source`, `formId`, defaults = homepage copy, so other pages reuse the same one-screen section) and in one `<dialog>` (BriefModal, rendered sitewide by Layout.astro; lead_source `homepage-modal` on `/`, `modal:<path>` elsewhere) that every `[data-open-brief]` element on any page opens (value presets "I need": leads, new-website, redesign, ai-managed, not-sure). The modal listens in the capture phase because Nav.astro smooth-scrolls every `a[href^="#"]`. Posts to `/api/contact` (see section 8). A trigger's `data-brief-biz` value prefills the business field (the hero name input sets it). Global styles prefixed `bf-` / `bm-` | `id`, `source` |
| `Guide.astro` | `src/components/home/` | Sitewide corner guide (rendered by Layout.astro): avatar dock, speech lines (section-aware on `/`, two generic lines elsewhere; sessionStorage `seoshivam.guide.hush`), options panel that scrolls to #site-check or #ai-test on `/` (links to `/#site-check`, `/#ai-test` elsewhere) or opens BriefModal. Global styles prefixed `gd-` | none |
| `SocialLinks.astro` | `src/components/` | "Follow along on socials" tiles (brand-coloured logo, channel, handle, `rel="me"`) from `src/lib/socials.ts` (`SOCIALS`, the section 2 URLs). Used on /insights and under the article bio. Global styles prefixed `sl-` | `heading`, `id` |
| `FaqBlock.astro` | `src/components/` | Reusable FAQ accordion + auto-emits FAQPage JSON-LD schema | `faqs[]` (q, a), `eyebrow`, `heading`, `headingEm`, `deck`, `id`, `emitSchema` |

---

## 8 · API + BREVO INTEGRATION

### Endpoint: `POST /api/contact`
File: `src/pages/api/contact.ts` (with `export const prerender = false;` so it runs as a Vercel serverless function)

Flow:
1. Reads `BREVO_API_KEY` from server env (NEVER bundled to client)
2. Validates honeypot (`website` field)
3. Time-trap: rejects submissions <2.5s after form mount (anti-bot)
4. Sanitizes all inputs (HTML-strip, whitespace-collapse, length-clamp, HTML-escape)
5. Validates name/email/phone with regex
6. Fires both Brevo calls in parallel via `Promise.allSettled`:
   - `POST /v3/contacts` — adds lead to **list ID 2** (leads; hard-coded as `CONTACT_LIST_ID` in contact.ts, the client's `list_id` is ignored) with attributes (FIRSTNAME, LASTNAME, FULLNAME, SMS, WHATSAPP, SERVICE, BUDGET, DEADLINE, SOURCE_FIELD, MESSAGE, LEAD_SOURCE, SUBMITTED_AT). Triggers Brevo welcome automation.
   - `POST /v3/smtp/email` — sends styled HTML notification to `shivamattri27@gmail.com` with `replyTo` set to the lead's email (so you hit Reply and respond directly).
7. Returns success JSON. 400-duplicate from contacts call is treated as success (automation still fires).

### Brief form (homepage, modal, other pages) → `POST /api/contact`
Same endpoint and list 2 as ContactCta, no new fields. Mapping: `service` from "I need" (`AI search: SEO, AEO and GEO`, `New website (from $799)`, `Website redesign`, `AI-managed website (from $999)`, `Not sure yet`), `budget: "Not asked (homepage brief)"` on the homepage or `"Not asked (brief form)"` elsewhere, `deadline: "Start this month|next month|just looking"`, `source_field: "Homepage brief"` on the homepage or `"Brief form"` elsewhere, `message: "I run {business} in {country}. Website: {site|not given}."`, `lead_source` `homepage-brief` (homepage inline), `homepage-modal` (modal on `/`), `modal:<path>` (modal on any other page) or the page's own `source` prop on an inline Contact (e.g. `industries-logistics-marketing`). Honeypot `website`, `mountedAt` time-trap, shared 60s `ccta-last-submit` rate limit, gtag `qualify_lead` + `close_convert_lead`. No redirect: it shows "Thanks, {name}. I'll reply by email within one working day." in place.

### Endpoint: `POST /api/subscribe`
File: `src/pages/api/subscribe.ts` (Vercel serverless, `prerender = false`)

Blog sidebar only: JSON body `{ email, website?, mountedAt }`. Same honeypot + 2.5s time-trap as contact. Calls **only** `POST /v3/contacts` (list 4, `LEAD_SOURCE: blog-sidebar`). No exposed keys in the browser; the old inline Brevo fetch on blog posts was removed.

### Endpoint: `POST /api/resource-gate`
File: `src/pages/api/resource-gate.ts` (Vercel serverless, `prerender = false`)

`/resources` only: JSON body `{ email, website?, mountedAt, resourceId, resourceTitle? }`. `resourceId` must be one of: `aeo-audit-80`, `aeo-content-brief-notion`, `claude-skills-seo-pdf`. Honeypot + time-trap: timer should start when the user focuses the email field (client); minimum wait 1.2s after that stamp. Calls **only** `POST /v3/contacts` (list 3) with `LEAD_SOURCE` like `resource:aeo-audit-80 · 80-Point AEO Audit` (truncated). Segment or automate in Brevo on `LEAD_SOURCE` contains `resource:aeo-audit-80` etc.

### Required env vars
| Name | Where set | Why |
|---|---|---|
| `BREVO_API_KEY` | Vercel project env (Settings → Environment Variables) AND `.env` for local dev | Server-side authentication to Brevo. Never in client bundle. |
| `PAGESPEED_API_KEY` | Vercel project env AND `.env` | Google PageSpeed Insights API, used only by `/api/site-check`. Restrict it to that API in Google Cloud. Never in client bundle. |

### Brevo dashboard setup (one-time)
- List ID 3 must exist (named `seoshivam-leads`)
- Welcome automation triggered by addition to list 3 (configure in Brevo's Marketing → Automations panel)
- Sender `shivamattri27@gmail.com` verified in Brevo (transactional `sender.email` from `/api/contact` uses this address). If Brevo rejects sends, add or verify this sender in Senders.

### Existing test data (do not change without instruction)
The form has been tested working against list 3. If new leads aren't arriving, check (in order):
1. `BREVO_API_KEY` is set in Vercel env
2. Brevo sender domain is verified
3. Vercel function logs for the `/api/contact` endpoint
4. Sidebar subscribe failures: Vercel logs for `/api/subscribe`
5. Resource download failures: Vercel logs for `/api/resource-gate` (check `LEAD_SOURCE` in Brevo for `resource:` prefix)

---

## 9 · MOTION + ANIMATION ARCHITECTURE

### Global stack (all in `Nav.astro`'s script block)
1. **Lenis smooth-scroll** — initialised once (`autoRaf`), exposed as `window.__lenis`. Runs unless `prefers-reduced-motion: reduce`. Desktop: higher `lerp` for responsive wheel tracking; touch: `smoothWheel: false` (native momentum). Section progress + scroll-linked ticks listen to `lenis.on('scroll')` when Lenis is active (no duplicate window scroll listeners). JS scroll-parallax was removed (layout thrash). `@import lenis/dist/lenis.css` in `global.css`. Anchors use `-80px` offset (clears sticky nav). Theme toggle does **not** use View Transitions (avoid full-root captures during scroll).
2. **`.rv → .in` reveal observer** — adds `.in` to any `.rv` element entering viewport. Runs even with `prefers-reduced-motion: reduce` (otherwise content stays at opacity:0 forever — CSS just flattens transition duration to 0.01s).
3. **Custom cursor (`.bcur`)** — single element, hover-only. `data-cursor="Label"` on any element → label pill follows cursor.
4. **Magnetic hover** — on `.btn-p`, `.ccta-submit`, `.lead-sbtn`, `.cf-submit`. 8px max shift, LERP 0.18.
5. **Image fade-scale** — `.ic-cover img`, `.pgal-canvas img`, `.ab-doss-img`, `.ccta-photo img`, `img[data-scale-in]`. 1.06 → 1.0 + opacity 0 → 1 over 1.2s on viewport entry.
6. **Scroll progress bar** — `#scrollProg` element, fills as page scrolls.

### CSS keyframes (defined in `global.css`)
- No preloader: the session splash (`Preloader.astro`) was removed in Dec 2026 on Shivam's instruction; do not add one back.
- `pageEnter`: body opacity .01 to 1 (550ms). Never start it at 0: Chrome records no first contentful paint or LCP for fully transparent paints, so on a still page Lighthouse and PageSpeed failed with NO_LCP. **NO transform.**
- `gradShift` — animated gradient text (8s linear infinite)
- `mq` — keyword marquee (40s)
- `bcurGrad` — cursor pill gradient sweep
- `opcPulse` — small dot pulse (1.6s ease-in-out)

### Stagger delays
`.rv.d1` (100ms) · `.rv.d2` (200ms) · `.rv.d3` (300ms) · `.rv.d4` (400ms) · `.rv.d5` (500ms)

### `data-cursor` attribute
Add to any interactive element to show a descriptive label inside the cursor pill on hover:
```html
<a href="/work" data-cursor="See real results">…</a>
```

---

## 10 · CRITICAL ANTI-PATTERNS (do not repeat — each one cost a sprint)

### ❌ Never put `transform`, `filter`, or `perspective` on `<body>`, `<html>`, or any ancestor of fixed-position elements
**Why:** It creates a new containing block. `position: fixed` descendants (nav, custom cursor, scroll progress) become pinned to the transformed body, not the viewport. Result: nav stops sticking, cursor lags, lag everywhere.
**Verified by:** `body { animation: pageEnter ... }` is opacity-only.

### ❌ Never split text into spans inside elements with `background-clip: text`
**Why:** The brand pattern is `<em class="grad-anim">italic words</em>` with the gradient painted onto text via `background-clip: text`. If JS wraps each word in a child `<span>`, the gradient computes per-span and the children inherit `-webkit-text-fill-color` — gradient breaks, text renders white/invisible.
**Affects:** Every section H2 with the brand recipe, blog covers, footer wordmark.

### ❌ Never insert chrome bars INSIDE `<pre>` elements
**Why:** `<pre>` has `white-space: pre` user-agent style + Shiki adds inline styles (padding, background). These cascade to children and break flex layouts → bar contents stack vertically with huge gaps.
**Pattern that works:** Wrap `<pre>` in a `<figure class="cb-wrap">` and put the bar BEFORE the pre as a sibling.

### ❌ Never expose Brevo API key in client-side code
**Why:** Browser-to-Brevo direct calls fail (CORS) AND expose the key to anyone who views source. Always route through `/api/contact`.

### ❌ Never use real client domains/brand names anywhere
**Why:** All work is under NDA. Prior leak: `cargorates.ai` was hardcoded as a default — caught and fixed. Use industry labels: `Logistics SaaS · India`, etc.

### ❌ Never use em-dashes (`—`) in user-facing copy
**Why:** Brand voice rule. Use `:`, `,`, `.`, or `·` (middot) instead. This includes `Layout title`, all headings, all body copy, all schema descriptions, all form options.

### ❌ Never run word-by-word reveal animations on gradient-clipped text
**Why:** Same root cause as the span-split bug. If you must do per-word stagger, do it on plain-color text, never on `.grad-anim`.

### ❌ Never use scoped `<style>` in pages with JS-rendered innerHTML
**Why:** Astro adds `data-astro-cid-*` attributes to elements at build time for scoping. JS-injected innerHTML elements DON'T get the attribute → scoped CSS never matches → unstyled output.
**Pattern that works:** Use `<style is:global>` on pages with dynamic JS-rendered content (`/tools/ai-visibility-score`, `/tools/robots-txt-checker`, GscDashboard, AudienceWidget, etc.).

### ❌ Never put global FAQ rules without scoping to `.faq-list`
**Why:** Homepage uses `.faq-stage > .faq-item` with custom styles. Service pages use `.faq-list > .faq-item`. Unscoped rules hit both → homepage breaks.
**Pattern that works:** Scope all service-page FAQ rules to `.faq-list .faq-item`.

### ❌ Never edit page CSS inside `<style>` (scoped) when the markup is rendered server-side but has data-attributes mutated by JS
Same scoping issue as above.

---

## 11 · OG IMAGES (social share cards, rebuilt Dec 2026)

- **One card system:** `src/lib/og-card.ts` (`buildCardSvg` + `renderCardPng`). Layout: wordmark, label pill, Bricolage headline, one proof line and author block (avatar cropped from `public/images/shivam-attri-ai-seo-consultant-720w.webp`) on the left; a page-specific UI object on the right (`answer`, `engines`, `chart`, `robots`, `gauge`, `browser`, `portrait`, `form`, `stack`, `article`). Panels size to their content and sit centered; corner callouts get their own room. No all-caps mono strips.
- **Every main page has its own card:** `src/lib/og-pages.ts` (`OG_PAGES`, `OG_HOME`) → `/og/page/<slug>.png` (`src/pages/og/page/[slug].png.ts`). `Layout.astro` picks the card from the current path via `ogImageForPath()`; a page's own `ogImage` prop wins. The homepage card is served at `/og/shivam-attri-aeo-geo-seo-consultant.png` (`OG_HOME_IMAGE`); `/og-image.png` (same card, `src/pages/og-image.png.ts`) stays as the fallback for pages without a card and for old shares. **New page = add an entry to `OG_PAGES`**, or it shares the homepage card.
- **Alt text describes the card, never just the page title:** `ogAltForPath()` builds "{label} card from Shivam Attri. {title}. {sub}" from the card copy; the homepage uses the approved `OG_HOME_ALT`. A page's own `ogImageAlt` prop wins.
- **Social title:** `og:title` / `twitter:title` come from an optional `ogTitle` (set per route in `SITE_ROUTE_META`), else the page title. Homepage: "When buyers ask AI who to hire, your name should come up · Shivam Attri" (the locked H1). The search `<title>` is unchanged.
- **Blog covers (rebuilt Dec 2026):** one design for the share image and the on-site cover. `src/lib/og-cover.ts` draws the homepage hero's studio paper (navy in dark, orange in light, grain, light from the upper left), the wordmark, the title (Bricolage 700) and a byline, plus ONE real object per post from `src/lib/blog-covers.ts` (`BLOG_COVERS`): the post's own screenshot (`shot`, with an `alt`), the engine's logo (`logo`), real lines from one of its code blocks (`code`), a word-for-word line from the post (`quote`), or a question it tested (`ask`). No skeleton lines, number badges or glow. **New post = add an entry to `BLOG_COVERS`** (no entry falls back to a quote of the first sentence of its tldr). Routes: `/og/<slug>.png` + `.svg` (dark, og:image + Article schema) and `/covers/<slug>.webp` + `/covers/<slug>-light.webp` (`src/pages/covers/[slug].webp.ts`, used on /insights). `og:image:alt` comes from `coverAlt()` (says what the card shows); a post's `ogAlt` wins.
- **Numbers on cards** must be documented results (section 5). Visuals are illustrations except the contractor card, which shows the real captured ChatGPT answer (2 Dec 2026, names hidden).
- **Fonts** in `src/og-fonts/`: `BricolageGrotesque-Bold.ttf` (family name "Bricolage Grotesque 96pt", 700) and `BricolageGrotesque-Medium.ttf` ("Bricolage Grotesque 24pt", 500), static TTFs from Google Fonts (OFL), plus Syne and JetBrains Mono. resvg matches by those internal family names. Load the dir via `path.join(process.cwd(), 'src', 'og-fonts')`, NOT `import.meta.url` (bundled endpoints live outside `src/` and would render cards with no text).
- `Layout.astro` sets `og:image:type`, 1200x630 dimensions, alt, and Twitter tags. `robots` meta keeps `max-image-preview:large` (required for Discover). Do not remove.

---

## 12 · BLOG SYSTEM

### Post structure
```yaml
---
title: "Post Title"
description: "SEO meta + AI citation hook"
pubDate: 2026-04-01
updatedDate: 2026-05-15   # optional
category: aeo             # REQUIRED: lowercase slug aeo | seo | ai-search | web-design (not "AEO" / "SEO")
readTime: "8 min"
featured: false
ogImage: "/og/custom.svg" # optional override
tldr: "Direct answer..." # optional, used as the lead callout below H1
tags: ["AEO", "SaaS"]    # optional
---

Markdown content here.
```

### Post location
`src/content/blog/<slug>.md` → renders at `/insights/<slug>`

### Authoring workflow (drop-in Markdown)
1. **New post:** add `src/content/blog/your-slug.md` with valid frontmatter. It appears on `/insights` and at `/insights/your-slug` after save (no manual registry).
2. **Edits:** save the file; `astro dev` reloads the route. If nothing updates: check the terminal for schema errors (invalid `category` breaks the entry), then hard refresh or restart dev.
3. **Windows:** `astro.config.mjs` enables watched-file polling on `win32` so content edits are picked up reliably.

### Schema config
`src/content.config.ts` — Zod schema enforces frontmatter shape

### Author docs (not in `blog/` folder)
`src/content/README-blog.md` — human-authored reference only (anything named `*.md` inside `src/content/blog/` is treated as a post)

### Code blocks
Use triple-backtick with language tag: ` ```ts `, ` ```json `, ` ```bash `, ` ```python ` etc. Astro/Shiki auto-highlights with `github-dark-default` theme. JS adds chrome bar (traffic lights + lang pill + Copy button) + Show more for long blocks.

### Schema example examples (use varied industries — DO NOT only use Logistics or Health Tech)
When showing JSON-LD examples in posts, vary the example brand:
- B2B SaaS founder
- E-commerce founder (DTC, AU/UK markets)
- FinTech startup (US, Series A)
- EdTech platform (international)
- Legal Tech (US)
- Marketing Tech (CA/EU)
- Industrial / Manufacturing SaaS
- Hospitality / Travel SaaS

---

## 13 · TYPOGRAPHY DETAILS (blog detail spec)

Rebuilt Dec 2026 (`src/styles/insights-prose.css`, every rule scoped to `#artProse`):
```
Body prose:        18px Bricolage Grotesque (var(--fd)), line-height 1.75, ~80% ink, max-width 720px
Drop cap:          none (removed)
H2:                clamp(27px, 2.6vw, 36px), hairline rule above, no gradient bar
Links:             ink text, accent underline; external links get a softer underline (.art-ext)
Lists:             ul = small dash marker, ol = plain numerals (no chips)
Blockquote:        2px ink rule on the left, no glyph, no gradient, no italic
Tables:            ruled rows, Bricolage headers (no mono caps), scroll in .art-table-wrap
Code block:        dark #0d1117, bar with language label + Copy (no dots), Show more if tall
```

---

## 14 · COMMON COMMANDS

```bash
npm run dev       # localhost:4321
npm run build     # builds to dist/ + bundles serverless function
npm run preview   # preview production build locally

# Local dev with API endpoint working
# 1. Copy .env.example to .env and set BREVO_API_KEY=... (Brevo → SMTP & API → API Keys)
# 2. Restart npm run dev (required so Astro picks up new env vars)
```

---

## 15 · DEPLOYMENT (Vercel)

1. Push to GitHub `main` → Vercel auto-deploys
2. Vercel env vars (Settings → Environment Variables):
   - `BREVO_API_KEY` (all environments)
3. Domain: `seoshivam.pro`
4. Build output: static pages + per-blog OG covers (both `.svg` and `.png` per post) + 3 serverless functions (`/api/contact`, `/api/subscribe`, `/api/resource-gate`)
5. `vercel.json` pins `buildCommand` to `npm run build` so the `postbuild` hook always runs (Vercel otherwise may call `astro build` directly and skip it).

### URL trailing-slash convention (LOCKED)
One canonical URL form site-wide: **leaf pages have NO trailing slash, the homepage root keeps its `/`.** So `https://seoshivam.pro/` but `https://seoshivam.pro/insights/slug` (no slash). This is enforced by `trailingSlash: 'never'` in `astro.config.mjs`, which also makes the Vercel adapter emit a **308 redirect** `^/(.*)/$` → `/$1` (so `/slug/` redirects to `/slug`; the root never matches, so it isn't redirected). `<link rel=canonical>` and `og:url` come from `Astro.url.href` and already match this. Internal links must be written **without** trailing slashes (a slash form just wastes a 308).
- **Why it matters:** sitemap `<loc>`, canonical, og:url, and the served URL must all be the *same string* per page. Before this fix, subpages served 200 at BOTH `/slug` and `/slug/` while the sitemap listed the slash form and the canonical listed the no-slash form: duplicate URLs + contradictory signals. Don't reintroduce that.
- **Root-slash caveat:** under `trailingSlash: 'never'`, `@astrojs/sitemap` hard-strips the homepage `<loc>` to `https://seoshivam.pro` (see its `write-sitemap.js`), which would mismatch the homepage canonical `https://seoshivam.pro/`. `scripts/fix-sitemap-root.mjs` (wired first in the `postbuild` chain, before IndexNow) re-adds that single root slash in both `dist/client` and `.vercel/output/static`. Keep it.
- **Sitemap** (`@astrojs/sitemap`) emits per-URL `<lastmod>`: blog posts get their `updatedDate || pubDate` (mapped in `astro.config.mjs` via `blogLastmod()` + the `serialize` hook), other pages get build time. This is the freshness signal for Google. The same `serialize` hook also strips any non-root trailing slash as a guard. Don't drop the serialize hook.
- **IndexNow** (`scripts/indexnow-submit.mjs`, wired as `postbuild`): on every Vercel **production** build it POSTs all sitemap URLs to `api.indexnow.org`, instantly notifying Bing/Yandex/Naver/Seznam. Bing's index powers ChatGPT Search + Copilot, so this is the main "instant indexing" lever. Google does NOT use IndexNow.
  - Public key file: `public/557bee82cbe04cc4835072b085e3edbc.txt` (this is the key **generated by Bing Webmaster Tools** for the verified site; public by design, served at that URL; `keyLocation` + the `KEY` constant in the script must keep matching this filename).
  - The script only runs on `VERCEL_ENV=production` (set `INDEXNOW_FORCE=1` to run locally), and never fails the build (always exits 0).
  - The site is verified in **Bing Webmaster Tools** and the key above is BWT's own IndexNow key, so submissions are authorized. (Before BWT verification, IndexNow returns `403 UserForbiddedToAccessSite` regardless of a correct key file: Bing must recognize domain ownership first.) Verify submissions in **Bing Webmaster Tools → IndexNow**.
  - There is no legit instant-index API for Google; use sitemap `lastmod` + GSC "Request Indexing".
  - Legacy `public/seoshivampro.txt` is an unused orphan (a weak old IndexNow key with no submitter); harmless, left in place.

---

## 16 · WHAT'S OWED (next sessions)

Tracked here so future sessions know what's intentionally unfinished:

1. **More case study data**: new verified results go into `rows`, `cases` or `more` in `src/pages/work.astro` (with window + source), never as unverifiable summaries.
2. **Real design screenshots for `<PortfolioGallery />`** — drop into `/public/work/<slug>.jpg` and pass `image="/work/<slug>.jpg"` per item. User collecting.
3. **Light-mode polish pass** — light theme works but hasn't been line-by-line refined.
4. **AdSense placement on blog pages** — month 4+ task per original spec. Privacy Policy + Terms pages required first.
5. **More blog content** — varied industries beyond logistics + health tech.
6. **Performance audit** — Lighthouse pass once content is locked.

---

## 17 · BEHAVIOR EXPECTATIONS FOR CLAUDE

When working on this project:

1. **Read this file first.** Every section is a hard-won lesson.
2. **Match the brand voice exactly.** No em-dashes, no buzzwords, international tone, specific numbers.
3. **Use existing components before building new ones.** ContactCta / GscDashboard / AudienceWidget / PortfolioGallery / CitationShowcase / FaqBlock cover most use cases.
4. **Use the design tokens** — `var(--ac)`, `var(--fd)`, `var(--ag)` etc. Never hardcode brand colors or fonts.
5. **Test position-fixed elements after CSS changes.** If you touch body/html/section ancestors, verify nav/cursor/scroll-progress still pin to viewport.
6. **Test gradient text after JS changes.** If you touch DOM in headings, verify `.grad-anim` italics still render their blue gradient.
7. **Server-side first for sensitive logic.** API keys, validation, email sending → `/api/*` endpoints, never client.
8. **Use industry-only labels for client work.** Never expose real domains or brand names.
9. **Width and height on every `<img>`.** Prevents CLS.
10. **Single H1 per page.** Layout component does not enforce — be vigilant.
11. **For each rebuild, finish the build with a clean `npm run build`.** If it errors, the lock is broken.
12. **Never silently rewrite content the user wrote.** If a markdown file or copy block exists, treat it as the source of truth unless explicitly told otherwise.

---

## 18 · QUICK REFERENCE: WHEN BUGS APPEAR

| Symptom | Probable cause | Fix |
|---|---|---|
| Nav stops sticking | `transform` / `filter` / `perspective` on body or section ancestor | Remove it. Use opacity-only animations on body. |
| Gradient text renders white | Word-reveal split inside `.grad-anim` | Stop splitting text in gradient-clipped elements |
| Code block bar stacked vertically with huge gap | Chrome inserted inside `<pre>` | Wrap `<pre>` in `<figure class="cb-wrap">` and put bar as sibling |
| Form submits with no email/Brevo entry | `BREVO_API_KEY` missing in Vercel env, OR sender domain not verified, OR fetch hitting browser CORS | Set env var; verify Brevo sender; route through `/api/contact` |
| FAQ items invisible / faded | Page uses `.faq-list .faq-item` markup but no CSS rules → rendering as default browser button styles | Global FAQ CSS exists in `global.css`, scoped to `.faq-list` only — verify markup uses that wrapper |
| JS-rendered options unstyled | Page uses scoped `<style>` instead of `<style is:global>` | Switch to global on any page with dynamic innerHTML |
| Cursor not following | Same as nav-not-sticking — ancestor transform issue | Check body/html for transform/filter |
| Animations not running | `prefers-reduced-motion: reduce` was killing all observers | The `.rv` observer always runs; CSS just flattens transition |
| Real client domain visible anywhere | NDA violation — fix immediately | Replace with industry label (`Logistics SaaS · India` etc.) |

---

End of knowledge base. **If you change something material to this file, update the relevant section.**
