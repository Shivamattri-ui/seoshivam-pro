/**
 * The one real object on each blog cover (og-cover.ts draws it). Taken from the post itself:
 *   - shot:  the post's own screenshot (only posts that have one)
 *   - logo:  the engine's real logo, for posts about one engine
 *   - code:  real lines from one of the post's code blocks
 *   - quote: a real line from the post, word for word
 *   - ask:   a real question the post tested, in a chat bubble
 * A post with no entry gets a quote: the first sentence of its tldr (or description).
 * New post: add an entry here, keyed by the file name without .md.
 */
export type CoverObject =
  | { kind: 'shot'; src: string; alt: string }
  | { kind: 'logo'; icon: string; name: string }
  | { kind: 'code'; file: string; lang: 'robots' | 'json'; lines: string[] }
  | { kind: 'quote'; text: string }
  | { kind: 'ask'; text: string; engines: { icon: string; name: string }[]; note: string };

export const BLOG_COVERS: Record<string, CoverObject> = {
  '5-pages-that-get-saas-cited-by-ai': { kind: 'quote', text: 'Comparison pages, alternatives pages, the pricing page, a definition hub, and case-study pages.' },
  'aeo-consultant-vs-aeo-agency': { kind: 'quote', text: 'Does a company at your stage need an agency at all?' },
  'aeo-vs-seo-difference': { kind: 'quote', text: "SEO gets you ranked in Google's list of ten blue links. AEO gets you cited in the AI-generated answer that now appears above those links." },
  'entity-seo-2026': { kind: 'quote', text: 'Search used to rank pages. AI recommends companies.' },
  'google-ai-mode-optimization': { kind: 'quote', text: 'AI Mode and AI Overviews cite the same URL only 13.7% of the time.' },
  'google-ai-overviews-optimization': { kind: 'logo', icon: '/icons/google-icon.svg', name: 'Google' },
  'google-search-console-social-video-platforms': { kind: 'shot', src: '/images/google-search-console-social-platform-properties.jpg', alt: 'a Search Console screen listing social channel properties' },
  'how-to-get-cited-by-chatgpt': { kind: 'logo', icon: '/icons/chatgpt-icon.svg', name: 'ChatGPT' },
  'how-to-get-cited-by-claude': { kind: 'logo', icon: '/icons/claude-icon.svg', name: 'Claude' },
  'how-to-get-cited-by-gemini': { kind: 'logo', icon: '/icons/google-gemini.svg', name: 'Gemini' },
  'how-to-get-cited-by-perplexity': { kind: 'logo', icon: '/icons/perplexity-icon.svg', name: 'Perplexity' },
  'how-to-hire-an-ai-seo-expert': { kind: 'quote', text: 'Almost none of them can show you where they are cited themselves.' },
  'internal-linking-for-ai-search': { kind: 'quote', text: 'The fastest win in search is already on your site.' },
  'lighthouse-agentic-browsing-score': { kind: 'shot', src: '/images/seoshivam-pro-pagespeed-insights-perfect-score.jpg', alt: 'a PageSpeed Insights report for seoshivam.pro' },
  'how-freight-forwarders-get-clients': {
    kind: 'ask',
    text: 'Which NVOCC should I use for LCL shipments from India to the US?',
    engines: [{ icon: '/icons/google-icon.svg', name: 'Google AI Mode' }, { icon: '/icons/chatgpt-icon.svg', name: 'ChatGPT' }],
    note: 'Asked 8 Dec 2026, logged out',
  },
  'microsoft-copilot-optimization': { kind: 'code', file: 'robots.txt', lang: 'robots', lines: ['User-agent: Bingbot', 'Allow: /', '', 'User-agent: GPTBot', 'Allow: /', '', 'User-agent: PerplexityBot', 'Allow: /'] },
  'schema-markup-for-ai-search': { kind: 'code', file: 'article.jsonld', lang: 'json', lines: ['{', '  "@context": "https://schema.org",', '  "@type": "Article",', '  "headline": "Your Post Title",', '  "datePublished": "2026-04-01",', '  "dateModified": "2026-04-21",', '  "author": {', '    "@type": "Person",', '    "name": "Your Name"'] },
  'seo-for-b2b-saas': { kind: 'quote', text: 'The buying cycle is longer. The decision-maker has more questions.' },
  'topical-authority-saas-playbook': { kind: 'quote', text: 'It is 50 isolated pages with no authority connection between them.' },
  'website-redesign-seo-checklist': { kind: 'quote', text: "Your rankings don't care about the new design. They care about what breaks in the move." },
  'what-is-aeo': { kind: 'code', file: 'person.jsonld', lang: 'json', lines: ['{', '  "@context": "https://schema.org",', '  "@type": "Person",', '  "name": "Your Full Name",', '  "jobTitle": "Specific, not generic",', '  "knowsAbout": [', '    "Specific topic 1",', '    "Specific topic 2"', '  ]'] },
  'what-is-ai-visible-web-design': { kind: 'code', file: 'organization.jsonld', lang: 'json', lines: ['{', '  "@context": "https://schema.org",', '  "@type": "Organization",', '  "name": "Your Brand",', '  "url": "https://yoursite.com",', '  "foundingDate": "2020",', '  "sameAs": [', '    "https://linkedin.com/company/yourbrand"', '  ]'] },
  'what-to-ask-before-hiring-aeo-strategist': { kind: 'quote', text: 'A live check in ChatGPT, Perplexity, and Google AI Overviews while you are on the call.' },
  'why-site-speed-kills-ai-search-visibility': { kind: 'quote', text: 'A client asked me to get them ranking in AI search. Their PageSpeed score was 40.' },
};

type CoverPost = { id?: string; data: { title: string; description?: string; tldr?: string } };

/** The post's cover object, or a quote of the first sentence of its tldr (or description). */
export function coverObjectFor(post: CoverPost): CoverObject {
  const hit = post.id ? BLOG_COVERS[post.id] : undefined;
  if (hit) return hit;
  const src = (post.data.tldr || post.data.description || post.data.title).trim();
  let first = (src.match(/^.+?[.?](\s|$)/)?.[0] || src).trim();
  if (first.length > 140) first = first.slice(0, first.lastIndexOf(' ', 137)) + '…';
  return { kind: 'quote', text: first };
}

/** Alt text for the share image: says what the card shows, not just the title. */
export function coverAlt(post: CoverPost): string {
  const o = coverObjectFor(post);
  const what =
    o.kind === 'logo' ? `the ${o.name} logo`
    : o.kind === 'shot' ? o.alt
    : o.kind === 'code' ? `a ${o.file} code sample from the post`
    : o.kind === 'ask' ? `the question "${o.text}" asked in ${o.engines.map(e => e.name).join(' and ')}`
    : `the line "${o.text}" from the post`;
  return `Cover for ${post.data.title}, by Shivam Attri, showing ${what}.`;
}
