---
title: "Website Redesign SEO Checklist: Keep Your Rankings Through the Move"
seoTitle: "Website Redesign SEO Checklist: Keep Your Rankings"
description: "Rankings drop in the move, not the design. A website redesign SEO checklist in Google's site-move order: URL map, 301s, schema, staging, and the AI crawler checks."
pubDate: 2026-12-03
category: "seo"
readTime: "9 min"
featured: false
tldr: "A website redesign keeps its rankings when the move is planned before the design. Crawl every old URL and pull its Search Console data. Map each one to keep, merge, redirect or retire. Carry titles, metas, headings, schema and internal links across. Password-protect staging, then remove the block at launch. Turn on one-hop 301 or 308 redirects and test every old URL. Submit the new sitemap to Google and Bing, ping IndexNow, and check AI crawlers can read the new pages. Keep the redirects for at least a year, as Google's site-move guide recommends."
recap:
  - "Rankings drop in the move, not the design: missing redirects, a staging block left live, and schema left behind in an old plugin."
  - "Build the URL map before the design. Keep every URL you can, redirect the rest one hop to a real match, and never dump them on the homepage."
  - "Google's site-move guide covers Google. Add Bing Webmaster Tools, an IndexNow ping and an AI crawler check, or ChatGPT and Perplexity may not see the new site."
tags: ["Website Redesign", "Site Migration", "301 Redirects", "Technical SEO", "AI Search"]
faqs:
  - q: "Will a website redesign hurt my SEO?"
    a: "It can, but the damage comes from the move, not the design. Lost redirects, a staging block left live and schema left behind are the usual causes, and Google's list of common site-move mistakes starts with blocks and broken redirects. Google also says to expect temporary ranking fluctuation, and that most pages on a small or medium site move over within a few weeks."
  - q: "Should I change my URLs during a website redesign?"
    a: "Only where the old URL is broken, misleading or impossible to keep on the new platform. Every URL you keep is one less redirect to get wrong. When a URL does change, give it one permanent 301 or 308 redirect to its closest match."
  - q: "How long should I keep 301 redirects after a redesign?"
    a: "Google says as long as possible, generally at least 1 year. Other sites keep linking to your old URLs long after launch, so there is rarely a good reason to remove them."
  - q: "Should I redesign and change domain at the same time?"
    a: "I'd split them when you can. Two moves at once make it hard to tell which one caused a drop. If you have to do both, map every URL, redirect each old URL to its new equivalent, verify both sites in Search Console and file a Change of Address."
  - q: "Do I need to tell Bing and AI search engines about the new site?"
    a: "Yes. Submit the new sitemap in Bing Webmaster Tools and send the URLs through IndexNow, which shares them with every engine in the protocol. Then check that robots.txt lets in OAI-SearchBot, Claude-SearchBot and PerplexityBot, the crawlers behind ChatGPT, Claude and Perplexity search."
---

Your rankings don't care about the new design. They care about what breaks in the move.

A URL changes and nothing redirects it. The noindex tag from staging ships with the launch. The schema lived in an old plugin, and the plugin stayed behind.

None of that shows up in the design review. All of it shows up in Search Console a few weeks later.

This is the checklist I run on every [website redesign](/services/website-redesign) I ship. It follows the order of Google's own [site-move guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes). Then it adds what that guide leaves out: Bing, IndexNow, and the AI crawlers behind ChatGPT, Claude and Perplexity search.

## The checklist, short version

**Before the build**

1. Crawl every live URL and pull its Search Console data.
2. Mark the pages you can't lose: the ones with clicks, links or leads.
3. Map every old URL to keep, merge, redirect or retire.

**During the build**

4. Keep every URL that works. Change only what you have to.
5. Move titles, meta descriptions, headings and schema page by page.
6. Point internal links and canonical tags at the new URLs.
7. Password-protect staging. Robots.txt won't keep it out of Google.
8. Check that AI crawlers can read the new pages without JavaScript.

**Launch day**

9. Turn on permanent redirects, one hop each, and test every old URL.
10. Remove the staging block. Recheck robots.txt and noindex.
11. Submit the new sitemap to Google and Bing, then ping IndexNow.

**After launch**

12. Watch Search Console for a few weeks. Keep the redirects for at least a year.

## Before you design anything, crawl what you have

The old site earned its rankings page by page. So start with a list of every page.

Not the menu. A crawler like Screaming Frog or Sitebulb finds what the menu hides: old campaign pages, PDFs, blog posts nobody links to anymore.

Then pull the numbers for each URL:

- **Clicks and impressions** from the Search Console Pages report, over the longest date range it gives you.
- **Backlinks** from the Links report in Search Console, or from Ahrefs or Semrush.
- **Leads** from GA4, by landing page.

Put it all in one sheet. That sheet is your benchmark today and your URL map tomorrow.

One warning from my own work. Don't build the list from Wayback Machine captures or a `site:` search. Both turn up URLs that were never live pages. Use the crawl, the old XML sitemap and Search Console.

## Build the URL map before the design

The URL map is a spreadsheet with one row per old URL. It says where every old page goes, and it gets signed off before anyone opens Figma.

This is the layout I use. The rows are an example, not client data.

| Old URL | Clicks · links · leads | Decision | New URL |
|---|---|---|---|
| /pricing | 880 · 20 · 31 | Keep | /pricing |
| /solutions | 410 · 12 · 9 | Redirect | /services |
| /tips-2019 | 95 · 3 · 1 | Merge | /guides/seo |
| /tips-2020 | 60 · 1 · 0 | Merge | /guides/seo |
| /about.php | 35 · 4 · 0 | Redirect | /about |
| /?p=214 | 0 · 0 · 0 | Retire | none |

Four decisions cover every row:

- **Keep.** Same URL on the new site. No redirect, so nothing can break. Keep every URL you can.
- **Redirect.** The page moves. It gets one permanent redirect to its closest match.
- **Merge.** Two thin pages become one stronger page. Google allows this: when content from several pages is consolidated into one, the old URLs can redirect to it.
- **Retire.** No traffic, no links, no leads, no equivalent. Let it return a 404 or a 410.

What you never do is send every leftover URL to the homepage. Google says not to redirect many old URLs to one irrelevant page like the homepage, because it "might be treated as a soft 404 error."

The map has two more jobs. On launch day it becomes your test list: Keep rows return a 200, Redirect and Merge rows return one 301 to a live page. And every internal link on the new site should point at the new URL, not at an old one that redirects. Google asks for exactly that. It's also the moment to clean up your [internal linking structure](/insights/internal-linking-for-ai-search), while every link is being touched anyway.

## Carry every signal across, page by page

Rankings sit on more than the URL. For every page you keep, redirect or merge, move these:

- **Title tags and meta descriptions.** If a page ranks, keep its title wording unless you have a reason to change it.
- **H1 and subheadings.** Same rule.
- **Body copy.** A cleaner layout isn't worth the words Google matched the page to. Trim with the page's Search Console queries open.
- **Canonical tags.** Google wants every new URL to carry a canonical pointing at itself.
- **Image alt text and file names** on pages that get image traffic.
- **Hreflang**, if you run more than one country or language.

Then schema. It's the one that goes missing without anyone noticing.

If your structured data came from a plugin like Yoast or Rank Math, the plugin generated it. Leave WordPress for Webflow, Framer or a custom build, and the plugin stays behind with every block of JSON-LD it wrote. The new pages launch without it. Nothing looks different, so nobody checks.

Crawl the old site with structured data extraction turned on before it goes offline, so you have a record of what existed. Rebuild it on staging and run it through Google's Rich Results Test or the Schema Markup Validator before launch. My guide to [schema markup for AI search](/insights/schema-markup-for-ai-search) covers the types worth rebuilding first.

## Keep staging out of Google, the right way

Some redesign guides still tell you to hide staging with a robots.txt disallow. Google disagrees.

Its own documentation says robots.txt "is not a mechanism for keeping a web page out of Google." A blocked URL can still show up in results. And a noindex tag only works if Google can crawl the page, so a robots.txt block hides the noindex too.

Password-protect staging instead. Nothing gets in without the login, crawlers included.

Then the bigger risk: the block going live. Whatever you used on staging has to come off at launch. Google puts "noindex or robots.txt blocks" first in its list of common site-move mistakes.

## Check what the new build shows AI crawlers

None of the redesign checklists I read on page one cover this step.

Two checks.

**Robots.txt.** A new site often ships with a new robots.txt, written from a template. Check which bots it lets in. These are the ones behind AI search:

- **OAI-SearchBot** puts your pages in ChatGPT search. OpenAI says sites that block it "will not be shown in ChatGPT search answers."
- **Claude-SearchBot** indexes pages for Claude's search results.
- **PerplexityBot** surfaces and links pages in Perplexity.

GPTBot is a different bot. It collects training data. OpenAI treats each setting separately, so you can block GPTBot and still allow OAI-SearchBot to appear in ChatGPT search.

**JavaScript.** Open a key page, view the page source (not the inspector), and search for a sentence from the copy. If it isn't in the raw HTML, many AI crawlers won't see it either. Vercel's December 2024 study of AI crawler traffic found "none of the major AI crawlers currently render JavaScript," and named GPTBot, ClaudeBot and PerplexityBot among them. Googlebot does render it. So Google can look fine while AI search sees an empty page.

That's where [AI-visible web design](/insights/what-is-ai-visible-web-design) starts: the copy in the HTML, one clear answer per section, headings written the way buyers ask.

## Launch day, in this order

Google's guide sets the order. I follow it and add the Bing side.

1. **Turn on the redirects.** Server-side and permanent: 301 or 308. Google treats both as permanent and recommends them over meta refresh or JavaScript redirects.
2. **Make each one a single hop.** Google can follow up to 10, but it advises redirecting straight to the final page. A chain from an older redesign counts too, so update those rules to point at the new URLs.
3. **Remove the staging block.** Then check robots.txt, robots meta tags and canonicals on the live site.
4. **Test every old URL.** Paste the Old URL column into your crawler in list mode. Each row should answer with one 301 or 308 to a page that returns 200, or with the 404 or 410 you chose.
5. **Changing domain or subdomain?** File a Change of Address in Search Console, and verify both the old and new sites. You don't need it for HTTPS, www or path changes on the same domain.
6. **Submit the new sitemap** in Search Console and in Bing Webmaster Tools.
7. **Ping IndexNow.** One submission is shared with every engine in the protocol, Bing and Yandex among them. Google isn't on the list.

## What runs on every deploy of this site

This site was rebuilt in Astro, so none of this is theory. These run on every production deploy:

- **One URL per page.** Pages live without a trailing slash. Ask for the slash version and you get a 308 to the clean URL. The sitemap, the canonical tag and the served URL are always the same string.
- **Real dates in the sitemap.** Each post's lastmod is the date it last changed, not the date of the build. A date that changes on every deploy tells search engines nothing.
- **IndexNow on every release.** The build sends every sitemap URL to IndexNow the moment the deploy finishes.

Pages ship as static HTML, which is also why they load fast. A redesign is the cheapest moment to fix [site speed and AI visibility](/insights/why-site-speed-kills-ai-search-visibility), because you're rebuilding the templates anyway.

The fastest page so far went from launch to indexed and ranking in under 22 hours.

## After launch: what normal looks like

Expect a wobble. Google says to "expect temporary fluctuation in site ranking during the move." For a small or medium site, it says most pages take a few weeks to move over. Larger sites take longer.

What to watch, every week:

- **The Search Console Pages report** for new 404s, soft 404s and redirect errors.
- **Your benchmark sheet.** Compare page groups, not the whole site. A sitewide average hides one service page losing everything.
- **Leads, not only traffic.** Test every form and thank-you page on launch day, then check that conversions still record.
- **Redirect warnings on the old sitemap**, if you kept it submitted. Google calls those normal.

If traffic falls off a cliff in the first days, don't wait it out. Check what fails sitewide: a noindex left on, a robots.txt block, canonicals pointing at staging, redirects landing on 404s. Most of those are on Google's own list of common mistakes.

And keep the redirects. Google says to keep them "for as long as possible, generally at least 1 year." Other sites keep linking to your old URLs for years, so I'd keep them for good.

The US ocean freight carrier on my case studies page got a rebuilt site as part of the work. Organic form leads went from 5 to 130 a month between April and November 2026.

A redesign doesn't have to cost you rankings. It costs you the ones you forgot to map.
