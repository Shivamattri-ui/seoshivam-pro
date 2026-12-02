import type { APIRoute } from 'astro';
import { OG_HOME } from '../lib/og-pages';
import { buildCardSvg, renderCardPng, pngResponse } from '../lib/og-card';

/**
 * Homepage share card (and the fallback for any page without its own card): /og-image.png.
 * Built by the shared card system in src/lib/og-card.ts. Raster on purpose: no social crawler renders an
 * SVG og:image, and Google Discover ignores SVG.
 */
export const GET: APIRoute = async () => pngResponse(await renderCardPng(await buildCardSvg(OG_HOME)));
