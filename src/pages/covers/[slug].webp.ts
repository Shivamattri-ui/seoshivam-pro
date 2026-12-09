import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { buildBlogCoverSvg, renderCoverWebp, type CoverTheme } from '../../lib/og-cover';

/**
 * On-site blog covers, prerendered at build time:
 *   /covers/<slug>.webp        navy paper (dark mode)
 *   /covers/<slug>-light.webp  orange paper (light mode)
 * Same drawing as the share card (/og/<slug>.png), as WebP. Used on /insights.
 */
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection('blog');
  return posts.flatMap(post => ([
    { params: { slug: post.id }, props: { post, theme: 'dark' as CoverTheme } },
    { params: { slug: `${post.id}-light` }, props: { post, theme: 'light' as CoverTheme } },
  ]));
};

export const GET: APIRoute = async ({ props }) => {
  const { post, theme } = props as any;
  const webp = await renderCoverWebp(await buildBlogCoverSvg(post, theme));
  return new Response(webp, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' } });
};
