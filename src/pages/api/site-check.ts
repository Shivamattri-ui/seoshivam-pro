/**
 * GET /api/site-check?url=<website>&part=basic|speed[&strategy=mobile|desktop]
 *
 * Powers the homepage "Old website?" check (desktop visitors get the desktop test).
 *  - part=basic (1 to 3s): robots.txt rules for GPTBot, ClaudeBot and PerplexityBot
 *    on the homepage path, plus the words a crawler gets from the raw HTML before
 *    any JavaScript runs (the major AI crawlers don't run it).
 *  - part=speed (10 to 40s): Google PageSpeed Insights performance, mobile by default.
 *
 * PAGESPEED_API_KEY stays server-side. Without it Google's shared, much smaller
 * quota applies, so the check still works but can hit "busy" sooner.
 * Results for seoshivam.pro itself are CDN-cached for 6 hours.
 */
import type { APIRoute } from 'astro';
import { lookup } from 'node:dns/promises';
import { isBlockedHost } from '../../lib/host-guard';

export const prerender = false;

const OWN_HOST = 'seoshivam.pro';
const HTML_TIMEOUT_MS = 10_000;
const PSI_TIMEOUT_MS = 60_000;
const MAX_HTML_BYTES = 3 * 1024 * 1024;
const MAX_ROBOTS_BYTES = 512 * 1024;
const MAX_REDIRECTS = 5;
const UA = 'Mozilla/5.0 (compatible; seoshivam.pro Site Check; +https://seoshivam.pro/)';
const BOTS = ['GPTBot', 'ClaudeBot', 'PerplexityBot'] as const;

// Per-instance rate limit. Fluid compute reuses instances, so this catches
// bursts without a database. Own-site checks are exempt (CDN-cached).
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 24;
const hits = new Map<string, number[]>();

class CheckError extends Error {}

function json(data: Record<string, unknown>, status = 200, cache = 'no-store'): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache },
  });
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > RATE_MAX;
}

function normalise(input: string): URL {
  let raw = input.trim();
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    throw new CheckError('Enter a website address, like yourcompany.com.');
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new CheckError('Only http and https websites can be checked.');
  if (!u.hostname.includes('.')) throw new CheckError('Enter a full domain, like yourcompany.com.');
  return u;
}

/** Name and every resolved address must be public (stops DNS names that point inside a network). */
async function assertPublic(u: URL): Promise<void> {
  if (isBlockedHost(u.hostname)) throw new CheckError('That address can’t be checked.');
  let addrs: { address: string }[];
  try {
    addrs = await lookup(u.hostname, { all: true });
  } catch {
    throw new CheckError('That domain doesn’t seem to exist. Check the spelling.');
  }
  if (!addrs.length || addrs.some((a) => isBlockedHost(a.address))) throw new CheckError('That address can’t be checked.');
}

/** Follows redirects by hand so every hop passes the host check. */
async function safeFetch(start: URL, accept: string, signal: AbortSignal): Promise<{ res: Response; url: URL }> {
  let url = start;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await assertPublic(url);
    const res = await fetch(url, { redirect: 'manual', signal, headers: { 'user-agent': UA, accept } });
    const location = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && location) {
      url = new URL(location, url);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new CheckError('The site redirects somewhere that can’t be checked.');
      continue;
    }
    return { res, url };
  }
  throw new CheckError('The site redirects too many times.');
}

async function readCapped(res: Response, max: number): Promise<string> {
  if (!res.body) return '';
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (total + value.byteLength > max) {
      chunks.push(value.subarray(0, max - total));
      await reader.cancel();
      break;
    }
    chunks.push(value);
    total += value.byteLength;
  }
  return Buffer.concat(chunks).toString('utf8');
}

/* ── What a crawler that doesn't run JavaScript gets ── */

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: ' ', thinsp: ' ',
  rarr: '→', larr: '←', uarr: '↑', darr: '↓', harr: '↔', middot: '·', bull: '•', hellip: '…',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»',
  copy: '©', reg: '®', trade: '™', times: '×', divide: '÷', deg: '°', euro: '€', pound: '£', yen: '¥', cent: '¢',
};

function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (_m, e: string) => {
    if (e[0] === '#') {
      const code = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ' ';
    }
    return ENTITIES[e] ?? ENTITIES[e.toLowerCase()] ?? ' '; // unknown named entity: drop it, never show raw code
  });
}

function rawHtmlText(html: string) {
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').replace(/\s+/g, ' ').trim());
  // Strip non-text blocks from the whole document first: an inline script in <head>
  // can contain the string "<body>", which would fool a body match done earlier.
  const stripped = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|template|svg|iframe|object|noscript)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<head\b[\s\S]*?<\/head\s*>/i, ' ');
  const body = stripped.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? stripped;
  const toWords = (s: string) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim().split(' ').filter((w) => /[\p{L}\p{N}]/u.test(w));
  const words = toWords(body);
  // The sample comes from <main> when there is one, so it shows content, not the menu.
  const main = body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  const sampleWords = main ? toWords(main) : words;
  // A near-empty page with a framework mount point is a JavaScript app shell.
  const shell = words.length < 80 && /id=["'](root|app|__next|__nuxt|svelte)["']|data-reactroot|ng-version=|window\.__NUXT__/i.test(html);
  return { title: title.slice(0, 140), words: words.length, sample: (sampleWords.length ? sampleWords : words).slice(0, 42).join(' '), shell };
}

/* ── robots.txt (RFC 9309: matching group, longest rule wins, allow wins a tie) ── */

type Rule = { allow: boolean; path: string };

function parseRobots(txt: string): Map<string, Rule[]> {
  const groups = new Map<string, Rule[]>();
  let agents: string[] = [];
  let inRules = false;
  for (const line of txt.split(/\r?\n/)) {
    const clean = line.replace(/#.*$/, '').trim();
    const i = clean.indexOf(':');
    if (i < 1) continue;
    const key = clean.slice(0, i).trim().toLowerCase();
    const val = clean.slice(i + 1).trim();
    if (key === 'user-agent') {
      if (inRules) { agents = []; inRules = false; }
      const ua = val.toLowerCase();
      agents.push(ua);
      if (!groups.has(ua)) groups.set(ua, []);
    } else if (key === 'allow' || key === 'disallow') {
      inRules = true;
      if (!val) continue; // empty Disallow = no rule
      for (const ua of agents) groups.get(ua)!.push({ allow: key === 'allow', path: val });
    }
  }
  return groups;
}

function ruleMatches(rulePath: string, path: string): boolean {
  const anchored = rulePath.endsWith('$');
  const p = anchored ? rulePath.slice(0, -1) : rulePath;
  const re = '^' + p.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + (anchored ? '$' : '');
  return new RegExp(re).test(path);
}

function botAllowed(groups: Map<string, Rule[]>, bot: string, path: string): boolean {
  const name = bot.toLowerCase();
  let rules: Rule[] | undefined;
  for (const [ua, r] of groups) if (ua === name || ua.startsWith(name + '/')) rules = [...(rules || []), ...r];
  if (!rules) rules = groups.get('*');
  if (!rules || !rules.length) return true;
  let best: Rule | null = null;
  for (const r of rules) {
    if (!ruleMatches(r.path, path)) continue;
    if (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow && !best.allow)) best = r;
  }
  return best ? best.allow : true;
}

async function basicCheck(target: URL) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HTML_TIMEOUT_MS);
  try {
    const [page, robots] = await Promise.allSettled([
      safeFetch(target, 'text/html,application/xhtml+xml', controller.signal),
      safeFetch(new URL('/robots.txt', target), 'text/plain,*/*', controller.signal),
    ]);

    if (page.status === 'rejected') throw page.reason;
    const { res, url: finalUrl } = page.value;
    if (!res.ok) throw new CheckError(`The site answered with an error (HTTP ${res.status}). Try the exact address you use in a browser.`);
    const html = await readCapped(res, MAX_HTML_BYTES);
    const text = rawHtmlText(html);

    // robots: 404/410 = everything allowed; unreachable or 5xx = unknown.
    let robotsState: 'found' | 'none' | 'unknown' = 'unknown';
    let groups = new Map<string, Rule[]>();
    if (robots.status === 'fulfilled') {
      const r = robots.value.res;
      if (r.status === 404 || r.status === 410) robotsState = 'none';
      else if (r.ok) { robotsState = 'found'; groups = parseRobots(await readCapped(r, MAX_ROBOTS_BYTES)); }
    }
    const path = finalUrl.pathname || '/';
    const bots = BOTS.map((bot) => ({
      bot,
      state: robotsState === 'unknown' ? 'unknown' : botAllowed(groups, bot, path) ? 'allowed' : 'blocked',
    }));

    return { ok: true, host: finalUrl.hostname, finalUrl: finalUrl.href, robots: robotsState, bots, ...text };
  } catch (err) {
    if (err instanceof CheckError) throw err;
    if (err instanceof Error && err.name === 'AbortError') throw new CheckError('The site took too long to answer. Try again in a moment.');
    throw new CheckError('Couldn’t reach that site. Check the address and that it’s public.');
  } finally {
    clearTimeout(timer);
  }
}

/* ── Google PageSpeed Insights, mobile or desktop ── */

function metric(audits: Record<string, any>, id: string) {
  const a = audits?.[id];
  return a ? { value: a.numericValue ?? null, display: a.displayValue ?? '' } : null;
}

async function speedCheck(target: URL, strategy: 'mobile' | 'desktop' = 'mobile') {
  const api = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  api.searchParams.set('url', target.href);
  api.searchParams.set('strategy', strategy);
  api.searchParams.set('category', 'performance');
  const key = import.meta.env.PAGESPEED_API_KEY || process.env.PAGESPEED_API_KEY;
  if (key) api.searchParams.set('key', key);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PSI_TIMEOUT_MS);
  try {
    const res = await fetch(api, { signal: controller.signal });
    if (res.status === 429) throw new CheckError('Google’s speed test is busy. Try again in a minute.');
    const data: any = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = String(data?.error?.message || '');
      if (/FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|NO_FCP|DNS_FAILURE/i.test(msg)) {
        throw new CheckError('Google couldn’t load that page to test it.');
      }
      throw new CheckError('Google’s speed test didn’t answer. Try again in a minute.');
    }
    const lh = data.lighthouseResult;
    const score = lh?.categories?.performance?.score;
    if (typeof score !== 'number') throw new CheckError('Google couldn’t score that page.');
    const audits = lh.audits || {};
    // Google's own screenshots: the load filmstrip and the final frame.
    const img = (s: unknown) => (typeof s === 'string' && s.startsWith('data:image/') ? s : null);
    const frames = (audits['screenshot-thumbnails']?.details?.items || [])
      .slice(0, 12)
      .map((f: any) => ({ t: Math.round(Number(f.timing) || 0), src: img(f.data) }))
      .filter((f: { src: string | null }) => f.src);
    return {
      ok: true,
      frames,
      final: img(audits['final-screenshot']?.details?.data),
      score: Math.round(score * 100),
      lcp: metric(audits, 'largest-contentful-paint'),
      cls: metric(audits, 'cumulative-layout-shift'),
      tbt: metric(audits, 'total-blocking-time'),
      fcp: metric(audits, 'first-contentful-paint'),
    };
  } catch (err) {
    if (err instanceof CheckError) throw err;
    if (err instanceof Error && err.name === 'AbortError') throw new CheckError('Google’s speed test took too long. Try again.');
    throw new CheckError('Google’s speed test didn’t answer. Try again in a minute.');
  } finally {
    clearTimeout(timer);
  }
}

export const GET: APIRoute = async ({ url, request, clientAddress }) => {
  const input = (url.searchParams.get('url') || '').slice(0, 300);
  const part = url.searchParams.get('part') === 'speed' ? 'speed' : 'basic';
  const strategy = url.searchParams.get('strategy') === 'desktop' ? 'desktop' : 'mobile';
  if (!input.trim()) return json({ ok: false, error: 'Enter a website address, like yourcompany.com.' }, 400);

  try {
    const target = normalise(input);
    const own = target.hostname === OWN_HOST || target.hostname === `www.${OWN_HOST}`;

    if (!own) {
      let ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '';
      if (!ip) { try { ip = clientAddress; } catch { ip = 'unknown'; } }
      if (rateLimited(ip)) return json({ ok: false, error: 'Too many checks in a row. Try again in a few minutes.' }, 429);
    }

    await assertPublic(target);
    const result = part === 'speed' ? await speedCheck(target, strategy) : await basicCheck(target);
    // This site's own numbers: cache at the CDN for 6 hours.
    return json(result, 200, own ? 'public, max-age=0, s-maxage=21600, stale-while-revalidate=86400' : 'no-store');
  } catch (err) {
    const message = err instanceof CheckError ? err.message : 'Something went wrong. Try again.';
    return json({ ok: false, error: message }, 200);
  }
};
