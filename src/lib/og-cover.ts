/**
 * Blog covers (1200x630), Dec 2026 rebuild.
 *
 * The homepage hero's studio backdrop (seamless paper lit from the upper left, darker toward the
 * edges and the floor, a little film grain), the post title, the author, and ONE real object from
 * the post (src/lib/blog-covers.ts): its screenshot, the engine's logo, a few lines of its code, a
 * line it says word for word, or the question it tested. No skeleton lines, number badges or glow.
 * Objects sit on the paper and cast a shadow away from the light.
 *
 * dark  = navy paper (the hero in dark mode): og:image, Article schema, /covers/<slug>.webp
 * light = orange paper (the hero in light mode): /covers/<slug>-light.webp, shown on /insights in light mode
 *
 * Used by /og/<slug>.png, /og/<slug>.svg and /covers/<slug>.webp (src/pages/covers/[slug].webp.ts).
 */
import path from 'node:path';
import sharp from 'sharp';
import { Resvg } from '@resvg/resvg-js';
import { DISPLAY, TEXT, MONO, OG_FONT_DIR, esc, textWidth, wrap, avatar } from './og-card';
import { coverObjectFor, type CoverObject } from './blog-covers';

export interface OgPostData {
  title: string;
  category: string;
  readTime: string;
  pubDate: Date;
  updatedDate?: Date;
  tldr?: string;
  description?: string;
}
export type CoverTheme = 'dark' | 'light';

export const catLabels: Record<string, string> = {
  aeo: 'AEO',
  seo: 'SEO',
  'ai-search': 'AI Search',
  'web-design': 'Web Design',
};

const PUB = path.join(process.cwd(), 'public');

// Paper colours from Hero.astro (.hh-panel), as SVG stops: [hex, opacity]
const PAPER = {
  dark: {
    stops: ['#18346F', '#102558', '#0B1B44', '#071331'],
    key: ['#7EAAFF', 0.38], key2: ['#4F8EF7', 0.14], vig: ['#020614', 0.6], floor: ['#040A1C', 0.62],
    ink: '#F5F2EC', dim: '#C9CFDB', mute: '#9EA8BC', accent: '#9CC3FF', shadow: '#01040F', shadowOp: 0.72,
  },
  light: {
    stops: ['#F2A77F', '#E68C5F', '#D5744A', '#BC5A35'],
    key: ['#FFEAD8', 0.85], key2: ['#FCC49E', 0.36], vig: ['#782A0C', 0.3], floor: ['#963A18', 0.34],
    ink: '#1A1714', dim: '#2E1C12', mute: '#3E2416', accent: '#7E2A0C', shadow: '#5A1E06', shadowOp: 0.42,
  },
} as const;

// ── Images, embedded as data URIs so the cover is one self-contained SVG ──
const imgCache = new Map<string, string>();
async function embed(src: string, w: number, h: number | null, fmt: 'png' | 'jpeg'): Promise<string> {
  const key = `${src}|${w}|${h}|${fmt}`;
  const hit = imgCache.get(key);
  if (hit) return hit;
  const file = path.join(PUB, src.replace(/^\//, ''));
  const img = sharp(file, { density: 400 }).resize(w, h ?? undefined, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });
  const buf = fmt === 'png' ? await img.png().toBuffer() : await img.jpeg({ quality: 84 }).toBuffer();
  const uri = `data:image/${fmt};base64,${buf.toString('base64')}`;
  imgCache.set(key, uri);
  return uri;
}
async function sizeOf(src: string): Promise<{ w: number; h: number }> {
  const m = await sharp(path.join(PUB, src.replace(/^\//, ''))).metadata();
  return { w: m.width || 1600, h: m.height || 900 };
}

/** A soft shadow cast down and to the right (light from the upper left), plus a tight contact shadow. */
function cast(x: number, y: number, w: number, h: number, r: number, t: (typeof PAPER)[CoverTheme]): string {
  return `<rect x="${x + 24}" y="${y + 30}" width="${w}" height="${h}" rx="${r}" fill="${t.shadow}" opacity="${t.shadowOp}" filter="url(#soft)"/>
  <rect x="${x + 5}" y="${y + 8}" width="${w}" height="${h}" rx="${r}" fill="${t.shadow}" opacity="${(t.shadowOp * 0.55).toFixed(2)}" filter="url(#tight)"/>`;
}

// Object area on the right half of the card
const OX = 664, OW = 472, OY = 64, OH = 500;

async function drawObject(o: CoverObject, t: (typeof PAPER)[CoverTheme]): Promise<string> {
  const cx = OX + OW / 2, cy = OY + OH / 2;
  switch (o.kind) {
    case 'logo': {
      const s = 236, r = 58, x = cx - s / 2, y = cy - s / 2 - 6;
      const icon = await embed(o.icon, 300, 300, 'png');
      return `<g transform="rotate(-5 ${cx} ${cy})">
  ${cast(x, y, s, s, r, t)}
  <rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}" fill="#F7F4EE"/>
  <rect x="${x + r}" y="${y + 1}" width="${s - r * 2}" height="1.5" fill="#FFFFFF" opacity="0.9"/>
  <image href="${icon}" x="${cx - 70}" y="${y + s / 2 - 70}" width="140" height="140"/>
</g>`;
    }
    case 'shot': {
      const { w: iw, h: ih } = await sizeOf(o.src);
      const w = 500, h = Math.round(w * ih / iw), x = OX + OW - w + 14, y = cy - h / 2;
      const img = await embed(o.src, 1000, Math.round(1000 * ih / iw), 'jpeg');
      return `${cast(x, y, w, h, 14, t)}
  <clipPath id="shot"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></clipPath>
  <image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#shot)" preserveAspectRatio="xMidYMid slice"/>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="14" fill="none" stroke="#FFFFFF" stroke-opacity="0.18"/>`;
    }
    case 'code': {
      const pad = 24, w = 452, bar = 46;
      const lines = o.lines.slice(0, 10);
      const longest = Math.max(...lines.map(l => l.length));
      const size = Math.max(14, Math.min(17, Math.floor((w - pad * 2) / (longest * 0.6)))), lh = Math.round(size * 1.65);
      const h = bar + pad * 2 + lines.length * lh - (lh - size);
      const x = cx - w / 2, y = cy - h / 2;
      const ch = size * 0.6;
      const maxChars = Math.floor((w - pad * 2) / ch);
      const seg = (col: number, s: string, fill: string, yy: number) => {
        const lead = s.length - s.trimStart().length; col += lead; s = s.trimStart();
        return s ? `<text x="${(x + pad + col * ch).toFixed(1)}" y="${yy}" font-family="${MONO}" font-weight="500" font-size="${size}" fill="${fill}">${esc(s)}</text>` : '';
      };
      let body = '';
      lines.forEach((raw, i) => {
        const line = raw.length > maxChars ? raw.slice(0, maxChars - 1) + '…' : raw;
        const yy = y + bar + pad + size + i * lh - 3;
        const indent = line.length - line.trimStart().length;
        const rest = line.trimStart();
        if (o.lang === 'robots') {
          const m = rest.match(/^([A-Za-z-]+:)(.*)$/);
          if (m) body += seg(indent, m[1], '#FF7B72', yy) + seg(indent + m[1].length, m[2], '#E6EDF3', yy);
          else body += seg(indent, rest, '#E6EDF3', yy);
        } else {
          const m = rest.match(/^("[^"]*")(\s*:\s*)(.*)$/);
          if (m) {
            body += seg(indent, m[1], '#7EE787', yy) + seg(indent + m[1].length, m[2], '#E6EDF3', yy);
            const v = m[3];
            const vm = v.match(/^("[^"]*")(.*)$/);
            const vc = indent + m[1].length + m[2].length;
            if (vm) body += seg(vc, vm[1], '#A5D6FF', yy) + seg(vc + vm[1].length, vm[2], '#E6EDF3', yy);
            else body += seg(vc, v, '#E6EDF3', yy);
          } else if (/^"/.test(rest)) {
            const vm = rest.match(/^("[^"]*"?)(.*)$/)!;
            body += seg(indent, vm[1], '#A5D6FF', yy) + seg(indent + vm[1].length, vm[2], '#E6EDF3', yy);
          } else body += seg(indent, rest, '#E6EDF3', yy);
        }
      });
      return `${cast(x, y, w, h, 16, t)}
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#0D1117"/>
  <path d="M${x + 16} ${y}h${w - 32}a16 16 0 0 1 16 16v${bar - 16}h${-w}v${-(bar - 16)}a16 16 0 0 1 16 -16z" fill="#12151B"/>
  <rect x="${x}" y="${y + bar}" width="${w}" height="1" fill="#23262D"/>
  <text x="${x + 20}" y="${y + 29}" font-family="${TEXT}" font-weight="500" font-size="15" fill="#A9B1BD">${esc(o.file)}</text>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="16" fill="none" stroke="#FFFFFF" stroke-opacity="0.12"/>
  ${body}`;
    }
    case 'quote': {
      const w = 432, pad = 38, maxW = w - pad * 2;
      let size = 36, lines = wrap(o.text, size, maxW, 6);
      for (const s of [38, 34, 31, 28, 26]) { size = s; lines = wrap(o.text, s, maxW, 6); if (lines.length <= 5 && !lines[lines.length - 1].endsWith('…')) break; }
      const lh = Math.round(size * 1.14);
      const h = pad + size * 0.8 + (lines.length - 1) * lh + 34 + 18 + pad;
      const x = cx - w / 2, y = cy - h / 2;
      const ty = y + pad + size * 0.8;
      return `<g transform="rotate(-2.5 ${cx} ${cy})">
  ${cast(x, y, w, h, 10, t)}
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#F7F4EE"/>
  ${lines.map((l, i) => `<text x="${x + pad}" y="${(ty + i * lh).toFixed(1)}" font-family="${DISPLAY}" font-weight="700" font-size="${size}" letter-spacing="${(-size * 0.018).toFixed(2)}" word-spacing="${(size * 0.05).toFixed(1)}" fill="#16130F">${esc(l)}</text>`).join('\n  ')}
  <text x="${x + pad}" y="${(y + h - pad).toFixed(1)}" font-family="${TEXT}" font-weight="500" font-size="15" fill="#7A7268">From the post</text>
</g>`;
    }
    case 'ask': {
      const w = 452, pad = 24, x = cx - w / 2;
      const qSize = 23, qMax = 330;
      const q = wrap(o.text, qSize, qMax, 4);
      const qLh = 31;
      const bubbleW = Math.min(qMax, Math.max(...q.map(l => textWidth(l, qSize)))) + 40;
      const bubbleH = 26 + q.length * qLh;
      const h = pad + 30 + 22 + bubbleH + 26 + 18 + pad;
      const y = cy - h / 2;
      const icons = await Promise.all(o.engines.map(e => embed(e.icon, 48, 48, 'png')));
      let head = '';
      let ix = x + pad;
      o.engines.forEach((e, i) => {
        head += `<rect x="${ix}" y="${y + pad}" width="${textWidth(e.name, 14) + 46}" height="30" rx="9" fill="none" stroke="#FFFFFF" stroke-opacity="0.16"/>
  <image href="${icons[i]}" x="${ix + 9}" y="${y + pad + 7}" width="16" height="16"/>
  <text x="${ix + 32}" y="${y + pad + 20}" font-family="${TEXT}" font-weight="500" font-size="14" fill="#F5F2EC">${esc(e.name)}</text>`;
        ix += textWidth(e.name, 14) + 54;
      });
      const bx = x + w - pad - bubbleW, by = y + pad + 30 + 22;
      return `${cast(x, y, w, h, 20, t)}
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#111215"/>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="20" fill="none" stroke="#FFFFFF" stroke-opacity="0.14"/>
  ${head}
  <rect x="${x + pad}" y="${y + pad + 30 + 11}" width="${w - pad * 2}" height="1" fill="#FFFFFF" opacity="0.1"/>
  <path d="M${bx + 18} ${by}h${bubbleW - 36}a18 18 0 0 1 18 18v${bubbleH - 22}a4 4 0 0 1 -4 4h${-(bubbleW - 22)}a18 18 0 0 1 -18 -18v${-(bubbleH - 22)}a18 18 0 0 1 18 -18z" fill="#22407E"/>
  ${q.map((l, i) => `<text x="${bx + 20}" y="${by + 13 + qSize * 0.8 + i * qLh}" font-family="${TEXT}" font-weight="500" font-size="${qSize}" letter-spacing="-0.3" fill="#F5F2EC">${esc(l)}</text>`).join('\n  ')}
  <text x="${x + pad}" y="${y + h - pad - 2}" font-family="${TEXT}" font-weight="500" font-size="14" fill="#8B877F">${esc(o.note)}</text>`;
    }
  }
}

export async function buildBlogCoverSvg(post: { id?: string; data: OgPostData }, theme: CoverTheme = 'dark'): Promise<string> {
  const d = post.data;
  const t = PAPER[theme];
  const obj = coverObjectFor(post);

  const maxW = 548;
  let size = 60, lines = wrap(d.title, size, maxW, 4);
  for (const s of [62, 56, 52, 48, 44]) { size = s; lines = wrap(d.title, s, maxW, 4); if (lines.length <= (s >= 56 ? 3 : 4) && !lines[lines.length - 1].endsWith('…')) break; }
  const lh = Math.round(size * 1.04);
  const titleTop = 160 + Math.round(size * 0.78);

  const date = (d.updatedDate || d.pubDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const sub = `${catLabels[d.category] || d.category}  ·  ${date}  ·  ${d.readTime} read`;
  const av = await avatar();
  const object = await drawObject(obj, t);
  const [s0, s1, s2, s3] = t.stops;

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s0}"/><stop offset="0.36" stop-color="${s1}"/><stop offset="0.68" stop-color="${s2}"/><stop offset="1" stop-color="${s3}"/></linearGradient>
    <radialGradient id="key" cx="0.14" cy="0.06" r="0.95"><stop offset="0" stop-color="${t.key[0]}" stop-opacity="${t.key[1]}"/><stop offset="0.42" stop-color="${t.key2[0]}" stop-opacity="${t.key2[1]}"/><stop offset="0.78" stop-color="${t.key2[0]}" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx="0.5" cy="0.38" r="0.78"><stop offset="0.5" stop-color="${t.vig[0]}" stop-opacity="0"/><stop offset="1" stop-color="${t.vig[0]}" stop-opacity="${t.vig[1]}"/></radialGradient>
    <linearGradient id="floor" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${t.floor[0]}" stop-opacity="${t.floor[1]}"/><stop offset="0.36" stop-color="${t.floor[0]}" stop-opacity="0"/></linearGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" seed="7"/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="20"/></filter>
    <filter id="tight" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>
    <clipPath id="av"><circle cx="98" cy="548" r="25"/></clipPath>
  </defs>

  <rect width="1200" height="630" fill="url(#paper)"/>
  <rect width="1200" height="630" fill="url(#key)"/>
  <rect width="1200" height="630" fill="url(#vig)"/>
  <rect width="1200" height="630" fill="url(#floor)"/>

  ${object}

  <rect width="1200" height="630" filter="url(#grain)" opacity="${theme === 'dark' ? 0.07 : 0.06}"/>

  <text x="72" y="92" font-size="24"><tspan font-family="${DISPLAY}" font-weight="700" fill="${t.ink}">seo</tspan><tspan font-family="${DISPLAY}" font-weight="700" fill="${t.accent}">shivam</tspan><tspan font-family="${TEXT}" font-weight="500" font-size="18" fill="${t.mute}">.pro</tspan></text>

  ${lines.map((l, i) => `<text x="70" y="${titleTop + i * lh}" font-family="${DISPLAY}" font-weight="700" font-size="${size}" letter-spacing="${(-size * 0.022).toFixed(1)}" word-spacing="${(size * 0.05).toFixed(1)}" fill="${t.ink}">${esc(l)}</text>`).join('\n  ')}

  <circle cx="98" cy="548" r="27" fill="${t.ink}" fill-opacity="0.16"/>
  <image href="${av}" x="73" y="523" width="50" height="50" clip-path="url(#av)" preserveAspectRatio="xMidYMid slice"/>
  <text x="138" y="542" font-family="${DISPLAY}" font-weight="700" font-size="19" fill="${t.ink}">Shivam Attri</text>
  <text x="138" y="565" font-family="${TEXT}" font-weight="500" font-size="15" fill="${t.mute}">${esc(sub)}</text>
</svg>`;
}

/** Share card for /og/<slug>.png and .svg: the dark (navy paper) cover. */
export async function buildOgCoverSvg(post: { id?: string; data: OgPostData }): Promise<string> {
  return buildBlogCoverSvg(post, 'dark');
}

/** On-site cover: same SVG, as WebP (about a tenth of the PNG's weight). */
export async function renderCoverWebp(svg: string): Promise<Buffer> {
  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
    font: { fontDirs: [OG_FONT_DIR], loadSystemFonts: false, defaultFontFamily: 'Bricolage Grotesque 24pt', monospaceFamily: 'JetBrains Mono' },
  }).render().asPng();
  return sharp(png).webp({ quality: 82, effort: 5 }).toBuffer();
}
