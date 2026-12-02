/**
 * Blog post share cover (1200x630). Uses the shared card system in og-card.ts: post title on the left,
 * a preview of the article page (title, short answer, section, pull quote) on the right.
 *
 * Used by:
 *   - /og/<slug>.png  → og:image + Article schema image (raster, Google Discover eligible)
 *   - /og/<slug>.svg  → vector version of the same card
 */
import { buildCardSvg } from './og-card';

export interface OgPostData {
  title: string;
  category: string;
  readTime: string;
  pubDate: Date;
  tldr?: string;
  description?: string;
}

export const catLabels: Record<string, string> = {
  aeo: 'Answer engine optimization',
  seo: 'Search engine optimization',
  'ai-search': 'AI search visibility',
  'web-design': 'AI-visible web design',
};

export async function buildOgCoverSvg(post: { data: OgPostData }): Promise<string> {
  const d = post.data;
  const date = d.pubDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return buildCardSvg({
    label: catLabels[d.category] || d.category,
    title: d.title,
    byline: `${date}  ·  ${d.readTime} read`,
    visual: { kind: 'article', heading: d.title, tldr: d.tldr || d.description || '' },
  });
}
