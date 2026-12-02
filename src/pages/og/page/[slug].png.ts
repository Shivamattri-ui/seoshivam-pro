import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { OG_PAGES } from '../../../lib/og-pages';
import { buildCardSvg, renderCardPng, pngResponse } from '../../../lib/og-card';

/**
 * Per-page share card: /og/page/<slug>.png for every page listed in src/lib/og-pages.ts.
 * Layout.astro points og:image here automatically, so no page falls back to the homepage card.
 * The insights card lists the three newest posts at build time.
 */
export const getStaticPaths: GetStaticPaths = async () =>
  Object.keys(OG_PAGES).map((slug) => ({ params: { slug } }));

export const GET: APIRoute = async ({ params }) => {
  const page = OG_PAGES[params.slug as string];
  let card = page;
  if (page.visual.kind === 'stack' && page.visual.items.length === 0) {
    const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()).slice(0, 3);
    card = { ...page, visual: { ...page.visual, items: posts.map((p) => ({ t: p.data.title, s: `${p.data.readTime} read` })) } };
  }
  return pngResponse(await renderCardPng(await buildCardSvg(card)));
};
