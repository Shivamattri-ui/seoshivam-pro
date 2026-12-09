/**
 * Per-page social share cards (1200x630 PNG), one per main page.
 *
 * Before Dec 2026 every page except blog posts and /ai-seo-consultant fell back to the homepage card,
 * so a shared service page previewed as the homepage. Each route below gets its own card from
 * /og/page/<slug>.png (src/pages/og/page/[slug].png.ts). The homepage card is served at the descriptive
 * OG_HOME_IMAGE URL; /og-image.png (same card) stays as the fallback for pages without their own card and
 * for old shares. Layout.astro picks the card and its alt text from the current path; a page's own
 * ogImage / ogImageAlt props still win. Alt text describes what the card shows, never just the page title.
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
  label: 'International AEO, GEO & SEO consultant',
  title: 'When buyers ask AI who to hire, your name should come up.',
  sub: '2 → 40+ leads a month from search, for a UK scaffolding company.',
  visual: { kind: 'answer', title: 'AI answer', prompt: 'Who should we hire for this?', rows: [], sources: ['yourbrand.com', 'g2.com', 'reddit.com'], hi: 0, call: { t: 'Your name in the answer', s: 'ChatGPT, Google AI, Perplexity' } },
};

/** Descriptive URL for the homepage card (src/pages/og/shivam-attri-aeo-geo-seo-consultant.png.ts). */
export const OG_HOME_IMAGE = '/og/shivam-attri-aeo-geo-seo-consultant.png';

/** Alt text for the homepage card, approved by Shivam (Dec 2026). Pages that fall back to that card use it too. */
export const OG_HOME_ALT =
  'Shivam Attri, international AEO, GEO and SEO consultant. Headline: When buyers ask AI who to hire, your name should come up. Result: from 2 to 40+ leads a month from search for a UK scaffolding company. An AI answer window lists yourbrand.com among its sources.';

export const OG_PAGES: Record<string, OgPage> = {
  'ai-seo-consultant': { route: '/ai-seo-consultant', label: 'AI SEO consultant', title: 'Your buyers ask AI before they ask Google.', sub: 'I make sure both find you. AEO, GEO and SEO from one operator.', visual: { kind: 'portrait', chips: ['7+ years in search', '30+ brands', '4 continents'] } },
  about: { route: '/about', label: 'About', title: 'Shivam Attri, AEO and AI SEO specialist', sub: '7+ years in search. Based in Gurugram, working with brands worldwide.', visual: { kind: 'portrait', chips: ['150+ websites shipped', 'Since 2018', 'AEO since 2022'] } },
  contact: { route: '/contact', label: 'Contact', title: 'Start an AEO or SEO project', sub: 'Send a short brief. I reply within one working day.', visual: { kind: 'form', call: { t: 'Reply within one working day', s: 'From the person doing the work' } } },
  work: { route: '/work', label: 'AI SEO case studies', title: 'Ranked on Google, cited by AI', sub: 'A freight carrier went from 5 to 130 organic leads a month, with 42.1K Copilot citations.', visual: { kind: 'chart', title: 'Search performance', tiles: [{ k: 'Organic form leads a month', from: '5', to: '130' }, { k: 'Copilot citations', from: '1.3K', to: '42.1K' }], caption: 'US ocean freight carrier, 2026', call: { t: '26x organic leads', s: 'In 8 months' } } },
  insights: { route: '/insights', label: 'Insights', title: 'SEO, AEO, GEO and AI search, written plainly', sub: 'Field notes on getting brands cited by AI answers and found on Google.', visual: { kind: 'stack', title: 'Latest from the blog', items: [] } },
  resources: { route: '/resources', label: 'Free resources', title: 'Free AEO audit, content brief and Claude skills', sub: 'Three working files, free with your email.', visual: { kind: 'stack', title: 'Free downloads', items: [{ t: '80-point AEO audit', s: 'PDF checklist' }, { t: 'AEO content brief', s: 'Notion template' }, { t: 'Claude Skills for SEO', s: 'PDF guide' }] } },
  tools: { route: '/tools', label: 'Free tools', title: 'Free AEO tools', sub: 'Check how ready your site is for AI search, in minutes.', visual: { kind: 'stack', title: 'Free tools', items: [{ t: 'AI Visibility Score', s: '10-question AEO readiness test' }, { t: 'AI Bot Access Checker', s: 'Which AI crawlers can read your site' }, { t: 'AI robots.txt generator', s: 'Rules for 15 AI crawlers' }] } },
  'ai-visibility-score': { route: '/tools/ai-visibility-score', label: 'Free tool', title: 'AI Visibility Score', sub: '10 questions. See how ready your site is for AI search.', visual: { kind: 'gauge', title: 'AI Visibility Score' } },
  'robots-txt-checker': { route: '/tools/robots-txt-checker', label: 'Free tool', title: 'AI Bot Access Checker', sub: 'See which AI crawlers your robots.txt lets in.', visual: { kind: 'robots', title: 'robots.txt', bots: ['GPTBot', 'ClaudeBot', 'PerplexityBot'], call: { t: 'Can AI read your site?', s: 'Checked in seconds' } } },
  'robots-txt-generator': { route: '/tools/robots-txt-generator', label: 'Free tool', title: 'AI robots.txt generator', sub: 'Build the rules for 15 AI crawlers in one file.', visual: { kind: 'robots', title: 'robots.txt', bots: ['GPTBot', 'ClaudeBot', 'Google-Extended'], call: { t: '15 AI crawlers', s: 'One file, ready to copy' } } },
  services: { route: '/services', label: 'Services', title: 'AEO, SEO and AI-visible web design', sub: 'One operator for search, AI answers and your site.', visual: { kind: 'stack', title: 'Services', items: [{ t: 'Answer engine optimization', s: 'Get cited by AI answers' }, { t: 'SEO', s: 'Organic growth that compounds' }, { t: 'AI-visible web design', s: 'Sites AI engines can read' }] } },
  aeo: { route: '/services/aeo', label: 'AEO', title: 'AI SEO and AEO services', sub: 'Get cited by ChatGPT, Perplexity and Google AI.', visual: { kind: 'answer', title: 'AI answer', prompt: 'What is the best tool for this?', rows: [], sources: ['yourbrand.com', 'g2.com', 'reddit.com'], hi: 0, call: { t: 'Your page, cited', s: 'Sources AI answers pull from' } } },
  seo: { route: '/services/seo', label: 'SEO', title: 'SEO for organic growth and AI search', sub: 'Google clicks up 50% year over year for a logistics SaaS.', visual: { kind: 'chart', title: 'Search performance', tiles: [{ k: 'Google clicks, same 3 months', from: '288', to: '433' }, { k: 'Organic leads a month', from: '0', to: '30+' }], caption: 'Logistics SaaS, a year apart' } },
  'web-design': { route: '/services/web-design', label: 'Web design', title: 'AI-optimized web design', sub: '150+ websites shipped. Built to convert and to be read by AI.', visual: { kind: 'browser', url: 'yourbrand.com', chips: ['Schema validated', 'AI crawlers allowed'] } },
  'website-redesign': { route: '/services/website-redesign', label: 'Website redesign', title: 'Website redesign services that protect your rankings', sub: 'Two weeks, old site to new. Every URL and redirect carried over.', visual: { kind: 'browser', url: 'yourbrand.com/services', redirect: { from: '/services.php', to: '/services' }, chips: [] } },
  'generative-engine-optimization': { route: '/services/generative-engine-optimization', label: 'GEO', title: 'Generative engine optimization services', sub: 'Show up in ChatGPT, Gemini, Perplexity and Google AI answers.', visual: { kind: 'engines', title: 'AI visibility', engines: ['ChatGPT', 'Perplexity', 'Gemini', 'Google AI Overviews'], call: { t: 'Every engine, one plan', s: 'Tracked month by month' } } },
  'logistics-marketing': { route: '/industries/logistics-marketing', label: 'Logistics marketing', title: 'Logistics marketing for forwarders, NVOCCs and logistics SaaS', sub: 'SEO, AEO and AI-visible websites that turn shippers and software buyers into leads.', visual: { kind: 'stack', title: 'Pages logistics buyers land on', items: [{ t: 'Lane guides', s: 'Ports, transit days, customs steps' }, { t: 'Filing explainers', s: 'ISF 10+2, AMS, AES, ICS2' }, { t: 'Product pages', s: 'TMS for brokers, carriers, shippers' }] } },
  'seo-for-contractors': { route: '/industries/seo-for-contractors', label: 'SEO for contractors', title: 'AI SEO services for contractors', sub: 'UK scaffolding: 2 to 40+ leads a month and 9.3K Copilot citations in 3 months.', visual: { kind: 'answer', title: 'ChatGPT, US, 2 Dec 2026', prompt: contractorTest.prompt, search: contractorTest.search, rows: ['Strong customer-review performance', 'Particularly attractive workmanship warranty', 'Strong customer-review history'], sources: ['dfwprofessionals.com', 'avocolab.com', 'experts.reviews', 'omniestimate.com'], call: { t: '4 list sites cited', s: '0 roofer websites', tone: 'red' } } },
};

const BY_ROUTE = new Map(Object.entries(OG_PAGES).map(([slug, p]) => [p.route, slug]));

const cleanPath = (pathname: string) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname);

/** The generated card for a path, or undefined if the page has none (Layout then uses /og-image.png, the homepage card). */
export function ogImageForPath(pathname: string): string | undefined {
  const clean = cleanPath(pathname);
  if (clean === '/') return OG_HOME_IMAGE;
  const slug = BY_ROUTE.get(clean);
  return slug ? `/og/page/${slug}.png` : undefined;
}

/** Alt text describing the card a path gets. Pages without their own card show the homepage card, so they get its alt. */
export function ogAltForPath(pathname: string): string {
  const slug = BY_ROUTE.get(cleanPath(pathname));
  if (!slug) return OG_HOME_ALT;
  const { label, title, sub } = OG_PAGES[slug];
  const end = /[.?!]$/.test(title) ? '' : '.';
  return `${label} card from Shivam Attri. ${title}${end} ${sub.replace(/\s*→\s*/g, ' to ')}`;
}
