import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { buildOgCoverSvg } from '../../lib/og-cover';
import { renderCardPng, pngResponse } from '../../lib/og-card';

/**
 * Per-blog OG image (raster). Rasterizes the branded 1200x630 cover SVG
 * to PNG so it qualifies for Google Discover and every social crawler.
 *
 * Endpoint: /og/<post-id>.png
 *
 * Why PNG: Google Discover only surfaces a post when it can pull a large,
 * high-quality RASTER image (>=1200px wide) enabled by max-image-preview:large.
 * SVG og:images are ignored by Discover, so blog posts point og:image and
 * Article schema at this PNG.
 *
 * Fonts are loaded explicitly from src/og-fonts so text renders identically
 * on the Vercel Linux build as it does locally (loadSystemFonts is off).
 * This route prerenders at build time (cwd is the project root), so a
 * cwd-relative path is reliable; import.meta.url is not, because the bundled
 * endpoint module lives outside src/ and would resolve the fonts to nothing.
 */

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection('blog');
  return posts.map(post => ({
    params: { slug: post.id },
    props: { post },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const svg = await buildOgCoverSvg((props as any).post);
  return pngResponse(await renderCardPng(svg));
};
