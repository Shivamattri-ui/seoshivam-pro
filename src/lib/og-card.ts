/**
 * Social share cards (1200x630) for every page and blog post.
 *
 * One layout, many visuals: headline, proof line and author on the left; on the right a small product
 * object that shows what the page is about (an AI answer, a Search Console chart, a robots.txt file,
 * a browser, a portrait, a brief form, an article). Same look as the site since Dec 2026: Bricolage
 * Grotesque, dark surfaces, the brand blue, real depth, no all-caps mono strips.
 *
 * Rendered to PNG by @resvg/resvg-js with the fonts in src/og-fonts (loadSystemFonts off, so the Vercel
 * Linux build matches local). Font dir uses process.cwd(), NOT import.meta.url: the bundled endpoint lives
 * outside src/ and would silently render a card with no text.
 *
 * Every number drawn on a card must be a documented result (CLAUDE.md section 5).
 */
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

export const OG_FONT_DIR = path.join(process.cwd(), 'src', 'og-fonts');
const PHOTO = path.join(process.cwd(), 'public', 'images', 'shivam-attri-ai-seo-consultant-720w.webp');

export const DISPLAY = "'Bricolage Grotesque 96pt', 'Bricolage Grotesque', sans-serif";
export const TEXT = "'Bricolage Grotesque 24pt', 'Bricolage Grotesque', sans-serif";
export const MONO = "'JetBrains Mono', monospace";

export const C = {
  bg: '#08090B', panel: '#111215', panel2: '#17181C', panel3: '#1D1F24',
  line: 'rgba(255,255,255,0.10)', line2: 'rgba(255,255,255,0.16)',
  ink: '#F5F2EC', dim: '#A8A49C', mute: '#8B877F',
  ac: '#4F8EF7', acSoft: '#8FB4FF', green: '#22C55E', red: '#F87171', amber: '#F5B83D',
};

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ── Text measurement (approximate widths for Bricolage; exact 0.6em for JetBrains Mono) ──
const NARROW = new Set([...'iljtfrI.,:;\'!|() ']);
const WIDE = new Set([...'mwMW@%']);
export function textWidth(s: string, size: number): number {
  let w = 0;
  for (const ch of s) {
    if (NARROW.has(ch)) w += 0.3;
    else if (WIDE.has(ch)) w += 0.82;
    else if (ch >= 'A' && ch <= 'Z') w += 0.64;
    else if (ch >= '0' && ch <= '9') w += 0.56;
    else w += 0.53;
  }
  return w * size;
}
export function wrap(text: string, size: number, maxW: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (let i = 0; i < words.length; i++) {
    const next = cur ? `${cur} ${words[i]}` : words[i];
    if (textWidth(next, size) > maxW && cur) {
      lines.push(cur);
      cur = words[i];
      if (lines.length === maxLines) {
        const last = lines.pop()!;
        let rest = `${last} ${words.slice(i).join(' ')}`;
        while (textWidth(rest + '…', size) > maxW && rest.includes(' ')) rest = rest.slice(0, rest.lastIndexOf(' '));
        lines.push(rest + '…');
        return lines;
      }
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}
export function clip(s: string, size: number, maxW: number): string {
  if (textWidth(s, size) <= maxW) return s;
  let t = s;
  while (t.length > 1 && textWidth(t + '…', size) > maxW) t = t.slice(0, -1);
  return t.trimEnd() + '…';
}

// ── Images (embedded as data URIs so the card is one self-contained SVG) ──
let avatarCache: string | null = null;
let portraitCache: string | null = null;
export async function avatar(): Promise<string> {
  if (!avatarCache) {
    const buf = await sharp(PHOTO).extract({ left: 250, top: 196, width: 170, height: 170 }).resize(120, 120).jpeg({ quality: 86 }).toBuffer();
    avatarCache = `data:image/jpeg;base64,${buf.toString('base64')}`;
  }
  return avatarCache;
}
async function portrait(): Promise<string> {
  if (!portraitCache) {
    const buf = await sharp(PHOTO).resize(520, 649).jpeg({ quality: 84 }).toBuffer();
    portraitCache = `data:image/jpeg;base64,${buf.toString('base64')}`;
  }
  return portraitCache;
}

// ── Visual building blocks ──
const PX = 652, PY = 96, PW = 484, PH = 438; // visual area
function shadowedPanel(x: number, y: number, w: number, h: number, r = 20, fill = C.panel): string {
  return `<rect x="${x + 6}" y="${y + 26}" width="${w - 12}" height="${h - 10}" rx="${r}" fill="#000" opacity="0.65" filter="url(#blur)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${C.line2}"/>
  <rect x="${x + r}" y="${y + 0.5}" width="${w - r * 2}" height="1" fill="rgba(255,255,255,0.14)"/>`;
}
function dots(x: number, y: number): string {
  return [0, 1, 2].map((i) => `<circle cx="${x + i * 14}" cy="${y}" r="4.5" fill="rgba(255,255,255,0.16)"/>`).join('');
}
function windowBar(x: number, y: number, w: number, title: string): string {
  return `${dots(x + 22, y + 22)}<text x="${x + 70}" y="${y + 27}" font-family="${TEXT}" font-weight="500" font-size="14" fill="${C.mute}">${esc(title)}</text>
  <rect x="${x}" y="${y + 44}" width="${w}" height="1" fill="${C.line}"/>`;
}
function callout(x: number, y: number, title: string, sub: string, tone: 'ac' | 'red' | 'green' = 'ac'): string {
  const col = tone === 'red' ? C.red : tone === 'green' ? C.green : C.acSoft;
  const w = Math.max(textWidth(title, 17), textWidth(sub, 14)) + 52;
  return `<g>
    <rect x="${x + 4}" y="${y + 16}" width="${w - 8}" height="58" rx="14" fill="#000" opacity="0.7" filter="url(#blur)"/>
    <rect x="${x}" y="${y}" width="${w}" height="66" rx="14" fill="${C.panel3}" stroke="${C.line2}"/>
    <circle cx="${x + 22}" cy="${y + 33}" r="5" fill="${col}"/><circle cx="${x + 22}" cy="${y + 33}" r="10" fill="${col}" opacity="0.18"/>
    <text x="${x + 38}" y="${y + 29}" font-family="${DISPLAY}" font-weight="700" font-size="17" fill="${tone === 'ac' ? C.ink : col}">${esc(title)}</text>
    <text x="${x + 38}" y="${y + 50}" font-family="${TEXT}" font-weight="500" font-size="14" fill="${C.dim}">${esc(sub)}</text>
  </g>`;
}
function chip(x: number, y: number, label: string, opts: { hi?: boolean; check?: boolean } = {}): { svg: string; w: number } {
  const w = textWidth(label, 13.5) + (opts.check ? 50 : 44);
  const ring = opts.hi ? `stroke="${C.ac}" stroke-width="1.5"` : `stroke="${C.line}"`;
  const fav = opts.check
    ? `<circle cx="${x + 15}" cy="${y + 14}" r="9" fill="${C.green}"/><path d="M${x + 10.5} ${y + 14.2}l3 3 5.5-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<circle cx="${x + 15}" cy="${y + 14}" r="9" fill="${opts.hi ? C.ac : '#2B2E35'}"/><text x="${x + 15}" y="${y + 18}" text-anchor="middle" font-family="${DISPLAY}" font-weight="700" font-size="11" fill="#fff">${esc(label.charAt(0).toUpperCase())}</text>`;
  return { w, svg: `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${opts.hi ? 'rgba(79,142,247,0.14)' : C.panel2}" ${ring}/>${fav}<text x="${x + 30}" y="${y + 18.5}" font-family="${TEXT}" font-weight="500" font-size="13.5" fill="${C.ink}">${esc(label)}</text>` };
}
function chipRow(x: number, y: number, maxW: number, labels: string[], hiIndex = -1, check = false): string {
  let cx = x, cy = y, out = '';
  labels.forEach((l, i) => {
    const c = chip(cx, cy, l, { hi: i === hiIndex, check });
    if (cx + c.w > x + maxW && cx > x) { cx = x; cy += 36; const c2 = chip(cx, cy, l, { hi: i === hiIndex, check }); out += c2.svg; cx += c2.w + 8; return; }
    out += c.svg; cx += c.w + 8;
  });
  return out;
}

export type Visual =
  | { kind: 'answer'; title: string; prompt: string; search?: { lead: string; marks: string[]; tail?: string }; heading?: string; rows: string[]; sources: string[]; hi?: number; call?: { t: string; s: string; tone?: 'ac' | 'red' | 'green' } }
  | { kind: 'engines'; title: string; engines: string[]; call?: { t: string; s: string } }
  | { kind: 'chart'; title: string; tiles: { k: string; from: string; to: string }[]; caption: string; call?: { t: string; s: string } }
  | { kind: 'robots'; title: string; bots: string[]; call?: { t: string; s: string } }
  | { kind: 'gauge'; title: string; call?: { t: string; s: string } }
  | { kind: 'browser'; url: string; redirect?: { from: string; to: string }; chips: string[] }
  | { kind: 'portrait'; chips: string[] }
  | { kind: 'form'; call?: { t: string; s: string } }
  | { kind: 'stack'; title: string; items: { t: string; s: string }[] }
  | { kind: 'article'; heading: string; tldr: string };

async function drawVisualAt0(v: Visual): Promise<{ svg: string; h: number }> {
  const x = PX + 10, y = 0, w = PW - 22;
  switch (v.kind) {
    case 'answer': {
      let s = windowBar(x, y, w, v.title);
      // prompt bubble, right aligned
      const pTxt = clip(v.prompt, 16, w - 90);
      const pw = textWidth(pTxt, 16) + 34;
      s += `<rect x="${x + w - 18 - pw}" y="${y + 62}" width="${pw}" height="40" rx="16" fill="${C.panel3}" stroke="${C.line}"/>
        <text x="${x + w - 18 - pw + 17}" y="${y + 87}" font-family="${TEXT}" font-weight="500" font-size="16" fill="${C.ink}">${esc(pTxt)}</text>`;
      let cy = y + 118;
      if (v.search) {
        const words = `${v.search.lead} ${v.search.marks.join(' ')} ${v.search.tail ?? ''}`.trim().split(' ');
        const per = Math.floor((w - 48) / (13 * 0.6));
        const lines: string[][] = [[]];
        let len = 0;
        for (const wd of words) { if (len + wd.length + 1 > per && len) { lines.push([]); len = 0; } lines[lines.length - 1].push(wd); len += wd.length + 1; }
        const boxH = 34 + lines.length * 20;
        s += `<rect x="${x + 18}" y="${cy}" width="${w - 36}" height="${boxH}" rx="12" fill="rgba(79,142,247,0.08)" stroke="rgba(79,142,247,0.32)"/>
          <text x="${x + 32}" y="${cy + 22}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.ac}">Searched the web first</text>`;
        lines.forEach((ln, li) => {
          let col = 0;
          const by = cy + 44 + li * 20;
          ln.forEach((wd) => {
            const wx = x + 32 + col * 13 * 0.6;
            if (v.search!.marks.includes(wd)) s += `<rect x="${wx - 2}" y="${by - 13}" width="${wd.length * 7.8 + 4}" height="17" rx="3" fill="rgba(79,142,247,0.36)"/>`;
            s += `<text x="${wx}" y="${by}" font-family="${MONO}" font-size="13" fill="${v.search!.marks.includes(wd) ? C.ink : C.dim}">${esc(wd)}</text>`;
            col += wd.length + 1;
          });
        });
        cy += boxH + 14;
      }
      if (v.heading) { s += `<text x="${x + 20}" y="${cy + 14}" font-family="${DISPLAY}" font-weight="700" font-size="15" fill="${C.ink}">${esc(v.heading)}</text>`; cy += 26; }
      const rowsN = v.rows.length || 3;
      for (let i = 0; i < rowsN; i++) {
        s += `<rect x="${x + 18}" y="${cy}" width="${w - 36}" height="30" rx="8" fill="${C.panel2}" stroke="rgba(255,255,255,0.06)"/>
          <text x="${x + 32}" y="${cy + 20}" font-family="${DISPLAY}" font-weight="700" font-size="13" fill="${C.ac}">${i + 1}</text>
          <rect x="${x + 50}" y="${cy + 11}" width="64" height="8" rx="4" fill="#2E3138"/>`;
        if (v.rows[i]) s += `<text x="${x + 128}" y="${cy + 20}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.dim}">${esc(clip(v.rows[i], 13, w - 160))}</text>`;
        else s += `<rect x="${x + 128}" y="${cy + 11}" width="${[210, 170, 236][i % 3]}" height="8" rx="4" fill="#25272D"/>`;
        cy += 36;
      }
      s += `<rect x="${x + 18}" y="${cy + 4}" width="${w - 36}" height="1" fill="${C.line}"/>
        <text x="${x + 20}" y="${cy + 26}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.mute}">Sources</text>`;
      const chips = chipRow(x + 18, cy + 36, w - 36, v.sources, v.hi ?? -1);
      const rowsOfChips = countChipRows(x + 18, w - 36, v.sources);
      s += chips;
      const h = cy + 36 + rowsOfChips * 36 + 16 - y + (v.call ? 26 : 0);
      let out = shadowedPanel(x, y, w, h) + s;
      if (v.call) out += calloutRight(x + w, y + h, v.call.t, v.call.s, v.call.tone);
      return { svg: out, h };
    }
    case 'engines': {
      const h = 66 + v.engines.length * 64 + 8 + (v.call ? 26 : 0);
      let s = shadowedPanel(x, y, w, h) + windowBar(x, y, w, v.title);
      v.engines.forEach((e, i) => {
        const ry = y + 66 + i * 64;
        const fill = [0.82, 0.64, 0.74, 0.56][i % 4];
        s += `<rect x="${x + 18}" y="${ry}" width="${w - 36}" height="52" rx="12" fill="${C.panel2}" stroke="rgba(255,255,255,0.06)"/>
          <circle cx="${x + 44}" cy="${ry + 26}" r="13" fill="${C.panel3}" stroke="${C.line2}"/>
          <text x="${x + 44}" y="${ry + 31}" text-anchor="middle" font-family="${DISPLAY}" font-weight="700" font-size="13" fill="${C.ink}">${esc(e.charAt(0))}</text>
          <text x="${x + 68}" y="${ry + 24}" font-family="${DISPLAY}" font-weight="700" font-size="15" fill="${C.ink}">${esc(e)}</text>
          <rect x="${x + 68}" y="${ry + 33}" width="${w - 200}" height="6" rx="3" fill="#25272D"/>
          <rect x="${x + 68}" y="${ry + 33}" width="${(w - 200) * fill}" height="6" rx="3" fill="url(#acc)"/>
          <rect x="${x + w - 112}" y="${ry + 14}" width="76" height="24" rx="12" fill="rgba(34,197,94,0.12)" stroke="rgba(34,197,94,0.4)"/>
          <text x="${x + w - 74}" y="${ry + 30.5}" text-anchor="middle" font-family="${TEXT}" font-weight="500" font-size="12.5" fill="${C.green}">Tracked</text>`;
      });
      if (v.call) s += calloutRight(x + w, y + h, v.call.t, v.call.s);
      return { svg: s, h };
    }
    case 'chart': {
      const h = 392;
      let s = shadowedPanel(x, y, w, h) + windowBar(x, y, w, v.title);
      const tw = (w - 36 - 12) / 2;
      v.tiles.slice(0, 2).forEach((t, i) => {
        const tx = x + 18 + i * (tw + 12), ty = y + 62;
        s += `<rect x="${tx}" y="${ty}" width="${tw}" height="96" rx="12" fill="${C.panel2}" stroke="rgba(255,255,255,0.06)"/>
          <text x="${tx + 16}" y="${ty + 26}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.mute}">${esc(t.k)}</text>
          <text x="${tx + 16}" y="${ty + 64}" font-family="${DISPLAY}" font-weight="700" font-size="32" fill="${C.ink}" letter-spacing="-1">${esc(t.to)}</text>
          <text x="${tx + 16}" y="${ty + 84}" font-family="${TEXT}" font-weight="500" font-size="12.5" fill="${C.green}">from ${esc(t.from)}</text>`;
      });
      const cx0 = x + 18, cy0 = y + 176, cw = w - 36, ch = 180;
      for (let i = 0; i < 4; i++) s += `<rect x="${cx0}" y="${cy0 + i * (ch / 3)}" width="${cw}" height="1" fill="rgba(255,255,255,0.06)"/>`;
      const pts = [[0, .9], [.1, .86], [.2, .88], [.3, .78], [.4, .74], [.5, .6], [.6, .56], [.7, .42], [.8, .34], [.9, .2], [1, .08]].map(([px, py]) => [cx0 + px * cw, cy0 + py * ch]);
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      s += `<path d="${d} L${cx0 + cw} ${cy0 + ch} L${cx0} ${cy0 + ch} Z" fill="url(#area)"/>
        <path d="${d}" fill="none" stroke="${C.ac}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        <circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="11" fill="${C.ac}" opacity="0.22"/><circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="5.5" fill="${C.ac}"/>
        <text x="${x + 20}" y="${y + h - 18}" font-family="${TEXT}" font-weight="500" font-size="12.5" fill="${C.mute}">${esc(v.caption)}</text>`;
      if (v.call) s += callout(x + 36, y + 190, v.call.t, v.call.s, 'green');
      return { svg: s, h };
    }
    case 'robots': {
      let s = windowBar(x, y, w, v.title);
      let ly = y + 82, n = 1;
      for (const b of v.bots) {
        for (const [k, val, col] of [['User-agent:', b, C.ink], ['Allow:', '/', C.green]] as const) {
          s += `<text x="${x + 22}" y="${ly}" font-family="${MONO}" font-size="14" fill="#4A4D55">${String(n).padStart(2, '0')}</text>
            <text x="${x + 56}" y="${ly}" font-family="${MONO}" font-size="14" fill="${C.acSoft}">${k}</text>
            <text x="${x + 56 + (k.length + 1) * 8.4}" y="${ly}" font-family="${MONO}" font-size="14" fill="${col}">${esc(val)}</text>`;
          ly += 24; n++;
        }
        ly += 6;
      }
      s += `<rect x="${x + 18}" y="${ly - 8}" width="${w - 36}" height="1" fill="${C.line}"/>
        <text x="${x + 20}" y="${ly + 16}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.mute}">Can read your site</text>`;
      s += chipRow(x + 18, ly + 28, w - 36, v.bots, -1, true);
      const h = ly + 28 + countChipRows(x + 18, w - 36, v.bots, true) * 36 + 14 - y + (v.call ? 26 : 0);
      let out = shadowedPanel(x, y, w, h) + s;
      if (v.call) out += calloutRight(x + w, y + h, v.call.t, v.call.s);
      return { svg: out, h };
    }
    case 'gauge': {
      const h = 330;
      let s = shadowedPanel(x, y, w, h) + windowBar(x, y, w, v.title);
      const gx = x + w / 2, gy = y + 196, r = 116;
      const arc = (a0: number, a1: number) => {
        const p = (a: number) => [gx + r * Math.cos(Math.PI * (1 - a)), gy - r * Math.sin(Math.PI * (1 - a))];
        const [x0, y0] = p(a0), [x1, y1] = p(a1);
        return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      };
      s += `<path d="${arc(0, 1)}" fill="none" stroke="#24262C" stroke-width="22" stroke-linecap="round"/>
        <path d="${arc(0, .32)}" fill="none" stroke="${C.red}" stroke-width="22" stroke-linecap="round"/>
        <path d="${arc(.36, .64)}" fill="none" stroke="${C.amber}" stroke-width="22" stroke-linecap="round"/>
        <path d="${arc(.68, 1)}" fill="none" stroke="${C.green}" stroke-width="22" stroke-linecap="round"/>
        <line x1="${gx}" y1="${gy}" x2="${gx + 96 * Math.cos(Math.PI * 0.3)}" y2="${gy - 96 * Math.sin(Math.PI * 0.3)}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="${gx}" cy="${gy}" r="11" fill="${C.ink}"/>
        <text x="${gx}" y="${gy + 54}" text-anchor="middle" font-family="${DISPLAY}" font-weight="700" font-size="22" fill="${C.ink}">How ready is your site?</text>
        <text x="${gx}" y="${gy + 78}" text-anchor="middle" font-family="${TEXT}" font-weight="500" font-size="14" fill="${C.mute}">10 questions. Score out of 100.</text>`;
      return { svg: s, h };
    }
    case 'browser': {
      const h = 400;
      let s = shadowedPanel(x, y, w, h, 18);
      s += `${dots(x + 22, y + 22)}<rect x="${x + 70}" y="${y + 10}" width="${w - 90}" height="24" rx="12" fill="${C.panel2}" stroke="${C.line}"/>
        <text x="${x + 86}" y="${y + 27}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.dim}">${esc(v.url)}</text>
        <rect x="${x}" y="${y + 44}" width="${w}" height="1" fill="${C.line}"/>`;
      // page mock
      const px = x + 26, py = y + 66;
      s += `<rect x="${px}" y="${py}" width="34" height="10" rx="5" fill="${C.ink}" opacity="0.9"/>
        ${[0, 1, 2, 3].map((i) => `<rect x="${px + 230 + i * 44}" y="${py + 2}" width="32" height="6" rx="3" fill="#3A3D45"/>`).join('')}
        <rect x="${px}" y="${py + 44}" width="250" height="20" rx="6" fill="${C.ink}"/>
        <rect x="${px}" y="${py + 72}" width="200" height="20" rx="6" fill="url(#acc)"/>
        <rect x="${px}" y="${py + 108}" width="230" height="7" rx="3.5" fill="#3A3D45"/>
        <rect x="${px}" y="${py + 122}" width="190" height="7" rx="3.5" fill="#3A3D45"/>
        <rect x="${px}" y="${py + 146}" width="118" height="32" rx="16" fill="${C.ac}"/>
        <rect x="${px + 276}" y="${py + 40}" width="${w - 328}" height="140" rx="14" fill="url(#img)"/>
        ${[0, 1, 2].map((i) => `<rect x="${px + i * ((w - 52) / 3)}" y="${py + 204}" width="${(w - 52) / 3 - 10}" height="62" rx="10" fill="${C.panel2}" stroke="rgba(255,255,255,0.06)"/>`).join('')}`;
      if (v.redirect) {
        s += `<g transform="rotate(-8 ${x + w - 92} ${y + 300})"><rect x="${x + w - 152}" y="${y + 270}" width="120" height="58" rx="10" fill="none" stroke="${C.green}" stroke-width="3"/>
          <text x="${x + w - 92}" y="${y + 309}" text-anchor="middle" font-family="${DISPLAY}" font-weight="700" font-size="30" fill="${C.green}">301</text></g>`;
        const fromW = textWidth(v.redirect.from, 13.5) + 28;
        s += `<rect x="${x + 22}" y="${y + h - 52}" width="${fromW}" height="30" rx="15" fill="${C.panel2}" stroke="${C.line}"/>
          <text x="${x + 36}" y="${y + h - 32}" font-family="${MONO}" font-size="12.5" fill="${C.mute}">${esc(v.redirect.from)}</text>
          <path d="M${x + 30 + fromW} ${y + h - 37}h22m-6-6 6 6-6 6" fill="none" stroke="${C.ac}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="${x + 64 + fromW}" y="${y + h - 52}" width="${textWidth(v.redirect.to, 13.5) + 28}" height="30" rx="15" fill="rgba(79,142,247,0.14)" stroke="${C.ac}"/>
          <text x="${x + 78 + fromW}" y="${y + h - 32}" font-family="${MONO}" font-size="12.5" fill="${C.ink}">${esc(v.redirect.to)}</text>`;
      } else {
        s += chipRow(x + 22, y + h - 56, w - 44, v.chips, -1, true);
      }
      return { svg: s, h };
    }
    case 'portrait': {
      const img = await portrait();
      const fw = 300, fh = 374, fx = x + w - fw - 20, fy = y + 6;
      let s = `<rect x="${fx + 8}" y="${fy + 30}" width="${fw - 16}" height="${fh - 14}" rx="22" fill="#000" opacity="0.7" filter="url(#blur)"/>
        <clipPath id="pf"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="22"/></clipPath>
        <image href="${img}" x="${fx}" y="${fy}" width="${fw}" height="${fh}" preserveAspectRatio="xMidYMid slice" clip-path="url(#pf)"/>
        <rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="22" fill="none" stroke="${C.line2}"/>`;
      v.chips.forEach((c, i) => {
        const cw = textWidth(c, 15) + 46, cx = [fx - 70, fx + fw - cw + 46, fx - 40][i % 3], cy = [fy + 46, fy + 188, fy + fh - 34][i % 3];
        s += `<rect x="${cx + 3}" y="${cy + 12}" width="${cw - 6}" height="34" rx="18" fill="#000" opacity="0.7" filter="url(#blur)"/>
          <rect x="${cx}" y="${cy}" width="${cw}" height="40" rx="20" fill="${C.panel3}" stroke="${C.line2}"/>
          <circle cx="${cx + 20}" cy="${cy + 20}" r="5" fill="${C.ac}"/><circle cx="${cx + 20}" cy="${cy + 20}" r="10" fill="${C.ac}" opacity="0.2"/>
          <text x="${cx + 34}" y="${cy + 25.5}" font-family="${DISPLAY}" font-weight="700" font-size="15" fill="${C.ink}">${esc(c)}</text>`;
      });
      return { svg: s, h: fh + 12 };
    }
    case 'form': {
      const h = 396;
      let s = shadowedPanel(x, y, w, h) + windowBar(x, y, w, 'Project brief');
      const field = (fx: number, fy: number, fw: number, label: string, val: string, tall = false) =>
        `<text x="${fx}" y="${fy}" font-family="${TEXT}" font-weight="500" font-size="12.5" fill="${C.mute}">${esc(label)}</text>
         <rect x="${fx}" y="${fy + 8}" width="${fw}" height="${tall ? 74 : 36}" rx="9" fill="${C.panel2}" stroke="rgba(255,255,255,0.08)"/>
         <text x="${fx + 12}" y="${fy + 31}" font-family="${TEXT}" font-weight="500" font-size="14" fill="${C.dim}">${esc(val)}</text>`;
      const half = (w - 36 - 12) / 2;
      s += field(x + 18, y + 72, half, 'Name', 'Your name') + field(x + 30 + half, y + 72, half, 'Email', 'you@company.com');
      s += field(x + 18, y + 138, half, 'Service', 'AEO and SEO') + field(x + 30 + half, y + 138, half, 'Budget', 'Not sure yet');
      s += field(x + 18, y + 204, w - 36, 'What should AI say about you?', 'We sell to US contractors and want to show up…', true);
      s += `<rect x="${x + 18}" y="${y + 306}" width="${w - 36}" height="44" rx="22" fill="${C.ac}"/>
        <text x="${x + w / 2}" y="${y + 333}" text-anchor="middle" font-family="${DISPLAY}" font-weight="700" font-size="16" fill="#fff">Send the brief</text>`;
      if (v.call) s += calloutRight(x + w, y + h, v.call.t, v.call.s, 'green');
      return { svg: s, h };
    }
    case 'stack': {
      let s = '';
      const cw = w - 30, ch = 104;
      const items = v.items.slice(0, 3);
      // back cards first for depth
      [2, 1].forEach((k) => {
        s += `<rect x="${x + 15 + k * 12}" y="${y + 30 - k * 14}" width="${cw - k * 24}" height="60" rx="16" fill="${k === 2 ? '#0E0F12' : '#131418'}" stroke="${C.line}"/>`;
      });
      s += shadowedPanel(x + 15, y + 30, cw, 360, 18);
      s += `<text x="${x + 39}" y="${y + 66}" font-family="${DISPLAY}" font-weight="700" font-size="16" fill="${C.ink}">${esc(v.title)}</text>
        <rect x="${x + 15}" y="${y + 84}" width="${cw}" height="1" fill="${C.line}"/>`;
      items.forEach((it, i) => {
        const iy = y + 100 + i * ch;
        s += `<rect x="${x + 31}" y="${iy}" width="${cw - 32}" height="${ch - 14}" rx="12" fill="${C.panel2}" stroke="rgba(255,255,255,0.06)"/>
          <rect x="${x + 47}" y="${iy + 18}" width="40" height="40" rx="11" fill="rgba(79,142,247,0.14)" stroke="rgba(79,142,247,0.4)"/>
          <text x="${x + 67}" y="${iy + 44}" text-anchor="middle" font-family="${DISPLAY}" font-weight="700" font-size="16" fill="${C.acSoft}">${String(i + 1).padStart(2, '0')}</text>
          <text x="${x + 103}" y="${iy + 36}" font-family="${DISPLAY}" font-weight="700" font-size="16" fill="${C.ink}">${esc(clip(it.t, 16, cw - 110))}</text>
          <text x="${x + 103}" y="${iy + 58}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.mute}">${esc(clip(it.s, 13, cw - 110))}</text>`;
      });
      return { svg: s, h: 392 };
    }
    case 'article': {
      let s = '';
      const cw = w - 40;
      s += `<rect x="${x + 44}" y="${y + 2}" width="${cw - 36}" height="60" rx="16" fill="#0E0F12" stroke="${C.line}"/>`;
      s += shadowedPanel(x + 26, y + 20, cw, 392, 18);
      const ax = x + 54, ay = y + 56;
      const head = wrap(v.heading, 19, cw - 60, 2);
      s += head.map((l, i) => `<text x="${ax}" y="${ay + 6 + i * 24}" font-family="${DISPLAY}" font-weight="700" font-size="19" fill="${C.ink}">${esc(l)}</text>`).join('');
      let yy = ay + 24 + head.length * 24;
      s += `<rect x="${ax}" y="${yy}" width="${cw - 56}" height="74" rx="12" fill="rgba(79,142,247,0.08)" stroke="rgba(79,142,247,0.3)"/>
        <text x="${ax + 16}" y="${yy + 24}" font-family="${DISPLAY}" font-weight="700" font-size="13" fill="${C.ac}">Short answer</text>`;
      wrap(v.tldr, 13, cw - 92, 2).forEach((l, i) => { s += `<text x="${ax + 16}" y="${yy + 46 + i * 18}" font-family="${TEXT}" font-weight="500" font-size="13" fill="${C.dim}">${esc(l)}</text>`; });
      yy += 96;
      s += `<rect x="${ax}" y="${yy}" width="32" height="4" rx="2" fill="url(#acc)"/><rect x="${ax}" y="${yy + 14}" width="210" height="12" rx="4" fill="${C.ink}" opacity="0.85"/>`;
      yy += 42;
      [cw - 70, cw - 100, cw - 84, cw - 140].forEach((lw, i) => { s += `<rect x="${ax}" y="${yy + i * 16}" width="${lw}" height="7" rx="3.5" fill="#33363D"/>`; });
      yy += 74;
      s += `<rect x="${ax}" y="${yy}" width="3" height="40" rx="1.5" fill="${C.ac}"/><rect x="${ax + 14}" y="${yy + 6}" width="${cw - 130}" height="9" rx="4" fill="#4A4E57"/><rect x="${ax + 14}" y="${yy + 24}" width="${cw - 190}" height="9" rx="4" fill="#4A4E57"/>`;
      return { svg: s, h: 412 };
    }
  }
}


function countChipRows(x: number, maxW: number, labels: string[], check = false): number {
  let cx = x, rows = 1;
  for (const l of labels) {
    const w = textWidth(l, 13.5) + (check ? 50 : 44);
    if (cx + w > x + maxW && cx > x) { rows++; cx = x; }
    cx += w + 8;
  }
  return rows;
}
/** Callout pinned to a panel's bottom-right corner, half outside it. */
function calloutRight(right: number, bottom: number, title: string, sub: string, tone: 'ac' | 'red' | 'green' = 'ac'): string {
  const w = Math.max(textWidth(title, 17), textWidth(sub, 14)) + 52;
  return callout(right - w + 24, bottom - 30, title, sub, tone);
}
async function drawVisual(v: Visual): Promise<string> {
  const { svg, h } = await drawVisualAt0(v);
  const top = Math.round(PY + Math.max(0, (PH - h) / 2) - 10);
  return `<g transform="translate(0 ${top})">${svg}</g>`;
}

export interface CardInput {
  label: string;
  title: string;
  sub?: string;
  /** Second line of the author block, e.g. a role or "Mar 2, 2026 · 8 min read". */
  byline?: string;
  visual: Visual;
}

export async function buildCardSvg(c: CardInput): Promise<string> {
  const maxW = 548;
  let size = 66, lines = wrap(c.title, size, maxW, 3);
  for (const s of [66, 60, 54, 48]) { size = s; lines = wrap(c.title, s, maxW, 3); if (lines.length <= 3 && !lines[lines.length - 1].endsWith('…')) break; }
  const lh = Math.round(size * 1.04);
  const labelW = textWidth(c.label, 15) + 30;
  const titleTop = 178 + Math.round(size * 0.74);
  const subLines = c.sub ? wrap(c.sub, 21, maxW - 20, 2) : [];
  const subY = titleTop + (lines.length - 1) * lh + 46;
  const av = await avatar();
  const visual = await drawVisual(c.visual);

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
    <radialGradient id="bloom" cx="78%" cy="42%" r="52%"><stop offset="0" stop-color="#4F8EF7" stop-opacity="0.34"/><stop offset="1" stop-color="#4F8EF7" stop-opacity="0"/></radialGradient>
    <radialGradient id="bloom2" cx="6%" cy="104%" r="46%"><stop offset="0" stop-color="#1A3A8F" stop-opacity="0.42"/><stop offset="1" stop-color="#1A3A8F" stop-opacity="0"/></radialGradient>
    <radialGradient id="gridfade" cx="74%" cy="44%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="gm"><rect width="1200" height="630" fill="url(#gridfade)"/></mask>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/></pattern>
    <linearGradient id="acc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4F8EF7"/><stop offset="0.55" stop-color="#8FB4FF"/><stop offset="1" stop-color="#4F8EF7"/></linearGradient>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F8EF7" stop-opacity="0.38"/><stop offset="1" stop-color="#4F8EF7" stop-opacity="0"/></linearGradient>
    <linearGradient id="img" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2B4C8F"/><stop offset="0.5" stop-color="#1A2540"/><stop offset="1" stop-color="#4F8EF7"/></linearGradient>
    <clipPath id="av"><circle cx="100" cy="548" r="27"/></clipPath>
  </defs>

  <rect width="1200" height="630" fill="${C.bg}"/>
  <rect width="1200" height="630" fill="url(#grid)" mask="url(#gm)"/>
  <rect width="1200" height="630" fill="url(#bloom)"/>
  <rect width="1200" height="630" fill="url(#bloom2)"/>

  <text x="72" y="84" font-size="25"><tspan font-family="${DISPLAY}" font-weight="700" fill="${C.ink}">seo</tspan><tspan font-family="${DISPLAY}" font-weight="700" fill="url(#acc)">shivam</tspan><tspan font-family="${TEXT}" font-weight="500" font-size="19" fill="${C.mute}">.pro</tspan></text>

  <rect x="72" y="112" width="${labelW}" height="32" rx="16" fill="rgba(79,142,247,0.12)" stroke="rgba(79,142,247,0.38)"/>
  <text x="${72 + 15}" y="133" font-family="${TEXT}" font-weight="500" font-size="15" fill="${C.acSoft}">${esc(c.label)}</text>

  ${lines.map((l, i) => `<text x="70" y="${titleTop + i * lh}" font-family="${DISPLAY}" font-weight="700" font-size="${size}" letter-spacing="${(-size * 0.04).toFixed(1)}" fill="${C.ink}">${esc(l)}</text>`).join('\n  ')}
  ${subLines.map((l, i) => `<text x="72" y="${subY + i * 30}" font-family="${TEXT}" font-weight="500" font-size="21" fill="${C.dim}">${esc(l)}</text>`).join('\n  ')}

  <circle cx="100" cy="548" r="29" fill="${C.panel2}" stroke="${C.line2}"/>
  <image href="${av}" x="73" y="521" width="54" height="54" clip-path="url(#av)" preserveAspectRatio="xMidYMid slice"/>
  <text x="142" y="543" font-family="${DISPLAY}" font-weight="700" font-size="19" fill="${C.ink}">Shivam Attri</text>
  <text x="142" y="566" font-family="${TEXT}" font-weight="500" font-size="15" fill="${C.mute}">${esc(c.byline ?? 'AEO, SEO and AI-visible web design')}</text>

  ${visual}
</svg>`;
}

export async function renderCardPng(svg: string): Promise<Buffer> {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
    background: C.bg,
    font: {
      fontDirs: [OG_FONT_DIR],
      loadSystemFonts: false,
      defaultFontFamily: 'Bricolage Grotesque 24pt',
      sansSerifFamily: 'Bricolage Grotesque 24pt',
      serifFamily: 'Bricolage Grotesque 24pt',
      monospaceFamily: 'JetBrains Mono',
    },
  });
  // Lossless re-encode: about 60% smaller than resvg's raw PNG, pixel-identical, gradients stay band-free.
  return sharp(resvg.render().asPng()).png({ compressionLevel: 9, effort: 10 }).toBuffer();
}

export function pngResponse(png: Buffer): Response {
  return new Response(png, { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' } });
}

