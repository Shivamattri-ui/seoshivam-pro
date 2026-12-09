/** Canonical Layout title + meta description per static route (single source of truth). */
export type RouteMeta = {
  title: string;
  description: string;
  /** Social title for og:title and twitter:title, when it should differ from the search title. */
  ogTitle?: string;
};

/** Blog post title suffix: unchanged, applied via blogLayoutTitle(). */
export const BLOG_LAYOUT_TITLE_SUFFIX = ' | Shivam Attri';

export function blogLayoutTitle(postTitle: string): string {
  return `${postTitle}${BLOG_LAYOUT_TITLE_SUFFIX}`;
}

export const SITE_ROUTE_META: Record<string, RouteMeta> = {

  // ─── Homepage ────────────────────────────────────────────────────────────────
  '/': {
    title: 'International AEO, GEO & SEO Consultant - Shivam Attri',
    description:
      'Get recommended when buyers ask ChatGPT, Google or Perplexity who to hire. AEO, GEO and SEO for brands in the US, UK, EU and Australia. Websites from $799.',
    ogTitle: 'When buyers ask AI who to hire, your name should come up · Shivam Attri',
  },

  // ─── AI SEO Consultant (hire page) ───────────────────────────────────────────
  '/ai-seo-consultant': {
    // Locked in ai-seo-consultant-content.md; the page reads these (single source for page + link previews).
    title: 'AI SEO Consultant & Expert for AEO, GEO, AI Search | Shivam Attri',
    description:
      'Shivam Attri is an AI SEO consultant and AEO, GEO expert getting brands cited by ChatGPT, Perplexity, Gemini and Google AI Overviews in the US, UK, EU, UAE and Australia.',
  },

  // ─── About ───────────────────────────────────────────────────────────────────
  '/about': {
    title: 'Shivam Attri · International AEO Expert and AI SEO Specialist | seoshivampro',
    description:
      'International AEO specialist based in India. 7+ years, 30+ brands, US · UK · EU · AU · IN. 5 to 130 organic leads a month for a US freight carrier. 60+ AI citations tracked. Entity schema, answer-first content, 6-engine citation growth.',
  },

  // ─── Contact ─────────────────────────────────────────────────────────────────
  '/contact': {
    title: 'Start an AEO or SEO Project · Free 1-Page Audit | Shivam Attri',
    description:
      'Describe your project. I reply within one working day with a 1-page AI visibility audit. AEO, SEO, and web design. Working globally: US, UK, EU, AU.',
  },

  // ─── Work / Case Studies ─────────────────────────────────────────────────────
  '/work': {
    // Title 58 chars (Shivam: must start "AI SEO Case Studies:"). Description 165 chars, does not repeat the title's keyword.
    title: 'AI SEO Case Studies: 26x Organic Leads, 42.1K AI Citations',
    description:
      'A freight carrier went from 5 to 130 organic leads a month. An auto exporter went from zero to 20.8K Google AI impressions. What I changed on each site to get there.',
  },

  // ─── Insights / Blog ─────────────────────────────────────────────────────────
  '/insights': {
    title: 'The Visibility Engine: SEO, AEO, GEO & AI Search Insights | Shivam Attri',
    description:
      'Practitioner guides on AEO, SEO, GEO, and AI search visibility. Written from real client work, not theory. Get cited by ChatGPT, Perplexity, and Google AI Overviews.',
  },

  // ─── Resources ───────────────────────────────────────────────────────────────
  '/resources': {
    title: 'Free AEO Audit, Content Brief & Claude Skills PDF | Shivam Attri',
    description:
      '80-point AEO audit, Notion content brief, and Claude Skills PDF. Free email-gated resources for AI-search optimized content systems. Download instantly.',
  },

  // ─── Tools hub ───────────────────────────────────────────────────────────────
  '/tools': {
    title: 'Free AEO Tools: AI Visibility Score & Bot Checker | Shivam Attri',
    description:
      'Free AEO tools: AI visibility quiz, robots.txt bot checker, and robots.txt generator for 15 AI crawlers. No account required. Run your audit now.',
  },

  // ─── Tool: AI Visibility Score ───────────────────────────────────────────────
  '/tools/ai-visibility-score': {
    title: 'AI Visibility Score: Test Your AEO Readiness for Free | Shivam Attri',
    description:
      'Free 10-question quiz that scores your AI visibility across bot access, entity schema, FAQ markup, and citation-ready content. Get your score out of 100 instantly.',
  },

  // ─── Tool: Robots.txt Checker ────────────────────────────────────────────────
  '/tools/robots-txt-checker': {
    title: 'AI Bot Access Checker: Free robots.txt Audit | Shivam Attri',
    description:
      'Check if GPTBot, ClaudeBot, PerplexityBot, and Bingbot can crawl your site. Blocked robots.txt is the #1 cause of zero AI citations. Free, instant, no login.',
  },

  // ─── Tool: Robots.txt Generator ──────────────────────────────────────────────
  '/tools/robots-txt-generator': {
    title: 'AI Robots.txt Generator: Build for 15 AI Crawlers | Shivam Attri',
    description:
      'Build a robots.txt for 15 AI crawlers in seconds. Allow or block GPTBot, ClaudeBot, PerplexityBot, Bingbot, and more. Live preview, copy, and download.',
  },

  // ─── Services hub ────────────────────────────────────────────────────────────
  '/services': {
    title: 'AEO Strategist · SEO · AI-Visible Web Design | Shivam Attri',
    description:
      'Three services, one architecture: AEO for AI citations, SEO for organic pipeline, and AI-visible web design to power both. For brands reducing paid dependency.',
  },

  // ─── AEO Service ─────────────────────────────────────────────────────────────
  '/services/aeo': {
    // Title 60 chars, both target keywords, no brand suffix (dropped for keyword focus + char budget).
    title: 'AI SEO Services & AEO Services to Get You Cited by AI Search',
    // Description 159 chars: benefit-first (citable), keywords, ends on the CTA.
    description:
      'Get cited by ChatGPT, Perplexity and Google AI with AEO and AI SEO services. Entity schema, answer-first content, and the leads that follow. Book a free audit.',
  },

  // ─── SEO Service ─────────────────────────────────────────────────────────────
  '/services/seo': {
    title: 'SEO Expert: Organic Growth, AI Search & Brand Visibility | Shivam Attri',
    description:
      'Organic pipeline, lower CAC, and AI citations from one SEO system. Technical SEO, topical authority, entity optimization. Start with a free SEO audit.',
  },

  // ─── Web Design Service ──────────────────────────────────────────────────────
  '/services/web-design': {
    title: 'AI-Optimized Web Design: Conversion Focused & AEO Ready | Shivam Attri',
    description:
      'Websites cited by ChatGPT, Perplexity, and Google AI Overviews from launch day. JSON-LD schema, semantic HTML, AI bot access. Webflow, Framer, Astro, WordPress.',
  },

  // ─── Website Redesign Service ────────────────────────────────────────────────
  '/industries/seo-for-contractors': {
    // Title 55 chars (approved 2026-11-10). Description 161 chars (approved 2026-12-02), proof-led, keyword woven in.
    title: 'AI SEO Services for Contractors, Roofers and Remodelers',
    description:
      'A UK scaffolding firm went from 2 to 40+ leads a month, and Copilot cited its pages 9.3K times in 3 months. SEO for contractors, built for Google and AI answers.',
  },
  '/industries/logistics-marketing': {
    // Title 61 chars and description 160 chars, both locked by Shivam 2026-12-08. Buyer intent only: no case study in the meta.
    title: 'Logistics Marketing for Forwarders, NVOCCs and Logistics SaaS',
    description:
      'Logistics marketing for forwarders, NVOCCs and logistics software: SEO, AEO and AI-visible websites that turn shippers and software buyers into qualified leads.',
  },

  '/services/website-redesign': {
    // Title 57 chars. Description 160 chars, keyword first, ends on the CTA.
    title: 'Website Redesign Services: Keep Rankings, Get Cited by AI',
    description:
      'Website redesign services that keep your Google rankings and get your new site cited by ChatGPT, Perplexity and Google AI. Live in two weeks. Book a free audit.',
  },

  // ─── GEO Service ─────────────────────────────────────────────────────────────
  '/services/generative-engine-optimization': {
    title: 'Generative Engine Optimization Services (GEO) | Shivam Attri',
    description:
      'Generative engine optimization that gets your brand named in AI answers across ChatGPT, Perplexity, and Google AI. Built on entity clarity, real data, and earned authority.',
  },
};
