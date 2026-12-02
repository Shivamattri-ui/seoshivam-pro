/**
 * Per-page social share cards (1200x630 PNG), one per main page.
 *
 * Before Dec 2026 every page except blog posts and /ai-seo-consultant fell back to the homepage card,
 * so a shared service page previewed as the homepage. Each route below gets its own card from
 * /og/page/<slug>.png (src/pages/og/page/[slug].png.ts); the homepage card is /og-image.png
 * (src/pages/og-image.png.ts). Layout.astro picks the card from the current path; a page's own
 * ogImage prop still wins.
 *
 * Copy rules: every number is a documented result (CLAUDE.md section 5 / project_client_stats memory).
 * No em-dashes. Visuals are illustrations of the page's subject; only the contractor card shows a real
 * captured AI answer (ChatGPT, 2 Dec 2026, names hidden, cited domains verbatim).
 */
import type { CardInput } from './og-card';

export type OgPage = CardInput & { route: string };

const contractorTest = {
  prompt: 'Who is the best roofing contractor in Dallas, Texas?',
  search: { lead: 'best roofing contractors Dallas Texas', marks: ['reviews', 'licensing', 'insurance', 'warranties'], tail: '2026' },
};

export const OG_HOME: CardInput = {
  label: 'AI SEO and AEO consultant',
  title: 'AI SEO that gets you cited. Not just ranked.',
  sub: 'AEO, SEO and AI-visible web design. 30+ brands across 4 continents.',
  visual: { kind: 'answer', title: 'AI answer', prompt: 'Which brands do you recommend for this?', rows: [], sources: ['g2.com', 'yourbrand.com', 'reddit.com'], hi: 1, call: { t: 'Cited, not just ranked', s: 'Your brand in the answer' } },
};

export const OG_PAGES: Record<string, OgPage> = {
  'ai-seo-consultant': { route: '/ai-seo-consultant', label: 'AI SEO consultant', title: 'Your buyers ask AI before they ask Google.', sub: 'I make sure both find you. AEO, GEO and SEO from one operator.', visual: { kind: 'portrait', chips: ['7+ years in search', '30+ brands', '4 continents'] } },
  about: { route: '/about', label: 'About', title: 'Shivam Attri, AEO and AI SEO specialist', sub: '7+ years in search. Based in Gurugram, working with brands worldwide.', visual: { kind: 'portrait', chips: ['150+ websites shipped', 'Since 2018', 'AEO since 2022'] } },
  contact: { route: '/contact', label: 'Contact', title: 'Start an AEO or SEO project', sub: 'Send a short brief. I reply within 4 hours.', visual: { kind: 'form', call: { t: 'Reply within 4 hours', s: 'From the person doing the work' } } },
  work: { route: '/work', label: 'SEO case studies', title: 'SEO case studies, every number with its source', sub: '5 to 130 organic leads a month for a US freight carrier. 16x clicks in 30 days for a logistics SaaS.', visual: { kind: 'chart', title: 'Search performance', tiles: [{ k: 'Organic leads a month', from: '5', to: '130' }, { k: 'Copilot citations', from: '1.3K', to: '42.1K' }], caption: 'US NVOCC, 2026. Leads reported by the client.', call: { t: '26x organic leads', s: 'In 8 months' } } },
  insights: { route: '/insights', label: 'Insights', title: 'SEO, AEO, GEO and AI search, written plainly', sub: 'Field notes on getting brands cited by AI answers and found on Google.', visual: { kind: 'stack', title: 'Latest from the blog', items: [] } },
  resources: { route: '/resources', label: 'Free resources', title: 'Free AEO audit, content brief and Claude skills', sub: 'Three working files, free with your email.', visual: { kind: 'stack', title: 'Free downloads', items: [{ t: '80-point AEO audit', s: 'PDF checklist' }, { t: 'AEO content brief', s: 'Notion template' }, { t: 'Claude Skills for SEO', s: 'PDF guide' }] } },
  tools: { route: '/tools', label: 'Free tools', title: 'Free AEO tools', sub: 'Check how ready your site is for AI search, in minutes.', visual: { kind: 'stack', title: 'Free tools', items: [{ t: 'AI Visibility Score', s: '10-question AEO readiness test' }, { t: 'AI Bot Access Checker', s: 'Which AI crawlers can read your site' }, { t: 'AI robots.txt generator', s: 'Rules for 15 AI crawlers' }] } },
  'ai-visibility-score': { route: '/tools/ai-visibility-score', label: 'Free tool', title: 'AI Visibility Score', sub: '10 questions. See how ready your site is for AI search.', visual: { kind: 'gauge', title: 'AI Visibility Score' } },
  'robots-txt-checker': { route: '/tools/robots-txt-checker', label: 'Free tool', title: 'AI Bot Access Checker', sub: 'See which AI crawlers your robots.txt lets in.', visual: { kind: 'robots', title: 'robots.txt', bots: ['GPTBot', 'ClaudeBot', 'PerplexityBot'], call: { t: 'Can AI read your site?', s: 'Checked in seconds' } } },
  'robots-txt-generator': { route: '/tools/robots-txt-generator', label: 'Free tool', title: 'AI robots.txt generator', sub: 'Build the rules for 15 AI crawlers in one file.', visual: { kind: 'robots', title: 'robots.txt', bots: ['GPTBot', 'ClaudeBot', 'Google-Extended'], call: { t: '15 AI crawlers', s: 'One file, ready to copy' } } },
  services: { route: '/services', label: 'Services', title: 'AEO, SEO and AI-visible web design', sub: 'One operator for search, AI answers and your site.', visual: { kind: 'stack', title: 'Services', items: [{ t: 'Answer engine optimization', s: 'Get cited by AI answers' }, { t: 'SEO', s: 'Organic growth that compounds' }, { t: 'AI-visible web design', s: 'Sites AI engines can read' }] } },
  aeo: { route: '/services/aeo', label: 'AEO', title: 'AI SEO and AEO services', sub: 'Get cited by ChatGPT, Perplexity and Google AI.', visual: { kind: 'answer', title: 'AI answer', prompt: 'What is the best tool for this?', rows: [], sources: ['yourbrand.com', 'g2.com', 'reddit.com'], hi: 0, call: { t: 'Your page, cited', s: 'Sources AI answers pull from' } } },
  seo: { route: '/services/seo', label: 'SEO', title: 'SEO for organic growth and AI search', sub: '16x organic clicks in 30 days for a logistics SaaS.', visual: { kind: 'chart', title: 'Search performance', tiles: [{ k: 'Organic clicks a month', from: '63', to: '1,010' }, { k: 'Click growth', from: 'baseline', to: '16x' }], caption: 'Logistics SaaS, India, 30 days' } },
  'web-design': { route: '/services/web-design', label: 'Web design', title: 'AI-optimized web design', sub: '150+ websites shipped. Built to convert and to be read by AI.', visual: { kind: 'browser', url: 'yourbrand.com', chips: ['Schema validated', 'AI crawlers allowed'] } },
  'website-redesign': { route: '/services/website-redesign', label: 'Website redesign', title: 'Website redesign services that protect your rankings', sub: 'Two weeks, old site to new. Every URL and redirect carried over.', visual: { kind: 'browser', url: 'yourbrand.com/services', redirect: { from: '/services.php', to: '/services' }, chips: [] } },
  'generative-engine-optimization': { route: '/services/generative-engine-optimization', label: 'GEO', title: 'Generative engine optimization services', sub: 'Show up in ChatGPT, Gemini, Perplexity and Google AI answers.', visual: { kind: 'engines', title: 'AI visibility', engines: ['ChatGPT', 'Perplexity', 'Gemini', 'Google AI Overviews'], call: { t: 'Every engine, one plan', s: 'Tracked month by month' } } },
  'seo-for-contractors': { route: '/industries/seo-for-contractors', label: 'SEO for contractors', title: 'AI SEO services for contractors', sub: 'UK scaffolding: 2 to 40+ leads a month and 9.3K Copilot citations in 3 months.', visual: { kind: 'answer', title: 'ChatGPT, US, 2 Dec 2026', prompt: contractorTest.prompt, search: contractorTest.search, rows: ['Strong customer-review performance', 'Particularly attractive workmanship warranty', 'Strong customer-review history'], sources: ['dfwprofessionals.com', 'avocolab.com', 'experts.reviews', 'omniestimate.com'], call: { t: '4 list sites cited', s: '0 roofer websites', tone: 'red' } } },
};

const BY_ROUTE = new Map(Object.entries(OG_PAGES).map(([slug, p]) => [p.route, slug]));

/** The generated card for a path, or undefined if the page has none (Layout then uses the homepage card). */
export function ogImageForPath(pathname: string): string | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const slug = BY_ROUTE.get(clean);
  return slug ? `/og/page/${slug}.png` : undefined;
}
