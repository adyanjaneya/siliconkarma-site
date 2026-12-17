// Silicon Karma site builder. No dependencies: `node build.mjs`.
//   --future   also show stories whose date is still in the future (local preview)
// Env: BASE (path prefix, default "/"), SITE_URL (absolute origin + base, for feeds/canonical links)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'dist');
const SHOW_FUTURE = process.argv.includes('--future');
const BASE = ((process.env.BASE || '/').replace(/\/?$/, '/'));
const SITE_URL = (process.env.SITE_URL || 'https://siliconkarma.pages.dev/').replace(/\/?$/, '/');
const NOW = new Date();
const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));

// ---------- helpers ----------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (p = '') => BASE + p.replace(/^\//, '');
const abs = (p = '') => SITE_URL + p.replace(/^\//, '');
const fmtDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }).toUpperCase();
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
const unquote = (v) => { v = v.trim(); return /^".*"$/.test(v) || /^'.*'$/.test(v) ? v.slice(1, -1) : v; };

// Front matter: "key: value" lines and "  - item" lists. That's all we need.
function parseFront(src, file) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const data = {}; let listKey = null;
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) { data[listKey].push(item[1].trim()); continue; }
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) throw new Error(`${file}: can't read front matter line: ${line}`);
    if (kv[2] === '') { data[kv[1]] = []; listKey = kv[1]; } else { data[kv[1]] = unquote(kv[2]); listKey = null; }
  }
  // an empty "key:" only means a list for the list fields; otherwise it's just blank
  for (const k of Object.keys(data)) if (Array.isArray(data[k]) && !data[k].length && !['steps', 'sources'].includes(k)) data[k] = '';
  return { data, body: m[2] };
}

// Small Markdown: ## headings, paragraphs, - and 1. lists, > quotes, **bold**, *italic*, [links](url).
function inline(s) {
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => `<a href="${h}"${/^https?:/.test(h) ? ' rel="noopener" target="_blank"' : ''}>${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
}
function markdown(src) {
  const out = []; const blocks = src.trim().split(/\r?\n\s*\r?\n/);
  for (const b of blocks) {
    const lines = b.split(/\r?\n/);
    const h = b.match(/^(#{2,3})\s+(.*)$/);
    if (h && lines.length === 1) { const n = h[1].length; out.push(`<h${n}>${inline(h[2])}</h${n}>`); }
    else if (lines.every((l) => /^\s*-\s+/.test(l))) out.push('<ul>' + lines.map((l) => `<li>${inline(l.replace(/^\s*-\s+/, ''))}</li>`).join('') + '</ul>');
    else if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) out.push('<ol>' + lines.map((l) => `<li>${inline(l.replace(/^\s*\d+\.\s+/, ''))}</li>`).join('') + '</ol>');
    else if (lines.every((l) => /^>\s?/.test(l))) out.push(`<blockquote>${inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</blockquote>`);
    else out.push(`<p>${inline(lines.join(' '))}</p>`);
  }
  return out.join('\n');
}

// ---------- load stories and explainers ----------
// Both are Markdown with front matter; anything dated in the future stays hidden until its day.
function loadDir(name, required) {
  const dir = path.join(ROOT, 'content', name);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const { data, body } = parseFront(fs.readFileSync(path.join(dir, f), 'utf8'), f);
    for (const k of required) if (!data[k]) throw new Error(`${name}/${f}: missing "${k}"`);
    const date = new Date(data.date);
    if (isNaN(date)) throw new Error(`${name}/${f}: bad date "${data.date}"`);
    const sources = (data.sources || []).map((s) => { const [label, link] = s.split(/\s+\|\s+/); return { label: unquote(label), link: unquote(link || '') }; });
    return { ...data, slug: f.replace(/\.md$/, ''), date, html: markdown(body), steps: (data.steps || []).map(unquote), sources };
  }).sort((a, b) => b.date - a.date);
}
const all = loadDir('stories', ['title', 'date', 'tag', 'summary']);
const stories = all.filter((s) => SHOW_FUTURE || s.date <= NOW);
const allExplainers = loadDir('explainers', ['title', 'term', 'date', 'summary']);
const explainers = allExplainers.filter((s) => SHOW_FUTURE || s.date <= NOW).sort((a, b) => a.term.localeCompare(b.term));
const scheduled = [...all, ...allExplainers].filter((s) => s.date > NOW);
// A link like ../other-slug/ to a page that isn't live yet becomes plain text, so readers never hit a 404.
for (const [list, live] of [[stories, stories], [explainers, explainers]]) {
  const ok = new Set(live.map((x) => x.slug));
  for (const x of list) x.html = x.html.replace(/<a href="\.\.\/([a-z0-9-]+)\/">([^<]*)<\/a>/g, (m, slug, text) => (ok.has(slug) ? m : text));
}

// ---------- pages ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), OUT, { recursive: true });

// The design lives in themes/incident.mjs ("incident reports"). Swap the theme there; stories stay the same.
const { default: buildTheme } = await import('./themes/incident.mjs');
buildTheme({ all, stories, explainers, site, esc, inline, markdown, fmtDate, write, url, abs, aboutMd: parseFront(fs.readFileSync(path.join(ROOT, 'content', 'about.md'), 'utf8'), 'about.md').body });

// RSS feed
{
  const items = stories.map((s) => `<item><title>${esc(s.title)}</title><link>${abs(`stories/${s.slug}/`)}</link><guid>${abs(`stories/${s.slug}/`)}</guid><pubDate>${s.date.toUTCString()}</pubDate><description>${esc(s.summary)}</description></item>`).join('\n');
  write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Silicon Karma</title><link>${abs()}</link><description>${esc(site.description)}</description><language>en</language>\n${items}\n</channel></rss>\n`);
}

// Sitemap + robots
{
  const pages = ['', 'stories/', 'field-guide/', 'about/', ...stories.map((s) => `stories/${s.slug}/`), ...(explainers.length ? ['explainers/', ...explainers.map((s) => `explainers/${s.slug}/`)] : [])];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${abs(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${abs('sitemap.xml')}\n`);
}

console.log(`Built ${stories.length} stor${stories.length === 1 ? 'y' : 'ies'} into dist/ (base ${BASE})`);
if (scheduled.length && !SHOW_FUTURE) console.log(`Scheduled (not live yet): ${scheduled.map((s) => `${s.slug} @ ${s.date.toISOString()}`).join(', ')}`);
