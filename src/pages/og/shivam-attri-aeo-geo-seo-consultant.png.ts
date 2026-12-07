import type { APIRoute } from 'astro';
import { OG_HOME } from '../../lib/og-pages';
import { buildCardSvg, renderCardPng, pngResponse } from '../../lib/og-card';

/**
 * Homepage share card at a descriptive URL (OG_HOME_IMAGE in src/lib/og-pages.ts).
 * Same card as /og-image.png, which stays as the fallback for pages without their own card.
 */
export const GET: APIRoute = async () => pngResponse(await renderCardPng(await buildCardSvg(OG_HOME)));
