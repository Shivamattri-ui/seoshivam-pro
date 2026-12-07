/**
 * GET /api/robots-txt?url=<site-or-robots-url>
 *
 * Server-side robots.txt fetch for the AI Bot Access Checker
 * (/tools/robots-txt-checker). Runs as a Vercel serverless function so the
 * browser never has to reach a third-party CORS proxy (those rot: corsproxy.io
 * now 403s anonymous calls, allorigins.win goes down). Same-origin, no CORS.
 *
 * Returns JSON: { ok, status, content, finalUrl } on success,
 * or { ok:false, error } with a friendly reason.
 *
 * Only ever fetches "/robots.txt" on the requested host, and blocks
 * loopback / private / link-local / metadata hosts to limit SSRF surface.
 */
import type { APIRoute } from 'astro';
import { isBlockedHost } from '../../lib/host-guard';

export const prerender = false;

const FETCH_TIMEOUT_MS = 10_000;
const MAX_BYTES = 512 * 1024; // 512 KB is far more than any real robots.txt

function json(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

async function handle(target: string): Promise<Response> {
  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return json({ ok: false, error: 'Enter a valid website URL.' }, 400);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return json({ ok: false, error: 'Only http and https URLs are supported.' }, 400);
  }
  if (isBlockedHost(parsed.hostname)) {
    return json({ ok: false, error: 'That host is not allowed.' }, 400);
  }

  // Always fetch /robots.txt on the requested host, ignoring any path the caller sent.
  const robotsUrl = `${parsed.protocol}//${parsed.host}/robots.txt`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(robotsUrl, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': 'Mozilla/5.0 (compatible; seoshivam.pro AI Bot Access Checker; +https://seoshivam.pro/tools/robots-txt-checker)',
        accept: 'text/plain, */*',
      },
    });
    clearTimeout(timer);

    // No robots.txt = everything allowed by default. Report empty, not an error.
    if (res.status === 404 || res.status === 410) {
      return json({ ok: true, status: res.status, content: '', finalUrl: res.url });
    }
    if (!res.ok) {
      return json({ ok: false, status: res.status, error: `The site returned HTTP ${res.status} for /robots.txt.` });
    }

    const raw = await res.text();
    const content = raw.length > MAX_BYTES ? raw.slice(0, MAX_BYTES) : raw;
    return json({ ok: true, status: res.status, content, finalUrl: res.url });
  } catch (err) {
    clearTimeout(timer);
    const aborted = err instanceof Error && err.name === 'AbortError';
    return json({
      ok: false,
      error: aborted
        ? 'The site took too long to respond. Try again, or check that it is publicly reachable.'
        : 'Could not reach that site. Check the domain is spelled correctly and publicly accessible.',
    });
  }
}

export const GET: APIRoute = async ({ url }) => {
  const target = (url.searchParams.get('url') || '').trim();
  if (!target) return json({ ok: false, error: 'Missing url parameter.' }, 400);
  return handle(target);
};

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid JSON body.' }, 400);
  }
  const target = String(body.url || '').trim();
  if (!target) return json({ ok: false, error: 'Missing url parameter.' }, 400);
  return handle(target);
};
