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
const shortDate = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'America/New_York' }).toUpperCase();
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
  for (const k of Object.keys(data)) if (Array.isArray(data[k]) && !data[k].length && !['steps', 'sources', 'redact'].includes(k)) data[k] = '';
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

// ---------- load stories ----------
const REQUIRED = ['title', 'date', 'file', 'from', 'tag', 'summary'];
const dir = path.join(ROOT, 'content', 'stories');
const all = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
  const { data, body } = parseFront(fs.readFileSync(path.join(dir, f), 'utf8'), f);
  for (const k of REQUIRED) if (!data[k]) throw new Error(`${f}: missing "${k}"`);
  const date = new Date(data.date);
  if (isNaN(date)) throw new Error(`${f}: bad date "${data.date}"`);
  const sources = (data.sources || []).map((s) => { const [label, link] = s.split(/\s+\|\s+/); return { label: unquote(label), link: unquote(link || '') }; });
  return { ...data, slug: f.replace(/\.md$/, ''), date, html: markdown(body), steps: (data.steps || []).map(unquote), redact: (data.redact || []).map(unquote), sources };
}).sort((a, b) => b.date - a.date);
const stories = all.filter((s) => SHOW_FUTURE || s.date <= NOW);
const scheduled = all.filter((s) => s.date > NOW);

// ---------- page chrome ----------
const ICONS = {
  stories: '<svg width="56" height="48" viewBox="0 0 56 48" aria-hidden="true"><path d="M3 9 H21 L26 15 H53 V45 H3 Z" fill="#FFD84D" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>',
  videos: '<svg width="56" height="48" viewBox="0 0 56 48" aria-hidden="true"><rect x="4" y="6" width="48" height="36" rx="4" fill="#7CF0B8" stroke="#111" stroke-width="3"/><path d="M23 16 L35 24 L23 32 Z" fill="#111"/></svg>',
  guide: '<svg width="56" height="48" viewBox="0 0 56 48" aria-hidden="true"><rect x="10" y="3" width="36" height="42" fill="#FFFDF7" stroke="#111" stroke-width="3"/><path d="M17 14 H39 M17 22 H39 M17 30 H31" stroke="#111" stroke-width="3"/></svg>',
  trash: '<svg width="56" height="48" viewBox="0 0 56 48" aria-hidden="true"><path d="M12 12 H44 L40 45 H16 Z" fill="#FF8FB1" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M8 12 H48 M22 12 V6 H34 V12" fill="none" stroke="#111" stroke-width="3"/></svg>',
};
const PLAY = '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#FFFDF7"/><path d="M17 13 L32 22 L17 31 Z" fill="#111"/></svg>';

function win({ name, color = 'yellow', tag = 'section', cls = '', body, right = '', label }) {
  return `<${tag} class="win ${cls}"${label ? ` aria-label="${esc(label)}"` : ''}>
<div class="bar bar-${color}"><span>${esc(name)}</span>${right || '<span class="btns" aria-hidden="true"><i></i><i></i><i class="on"></i></span>'}</div>
${body}
</${tag}>`;
}

function inbox(list, title = 'inbox — all stories') {
  const rows = list.map((s) => `<a class="mail" href="${url(`stories/${s.slug}/`)}"><span class="from">${esc(s.from)}</span><span class="subj">${esc(s.title)}</span><span class="when">${shortDate(s.date)}</span></a>`).join('\n');
  return win({ name: title, color: 'blue', cls: 'inbox', right: `<span>${list.length} item${list.length === 1 ? '' : 's'}</span>`, body: rows || '<p class="empty">No stories yet.</p>' });
}

function videoWin(s) {
  if (s.youtube) {
    return win({ name: 'player · video', color: 'pink', cls: 'player', right: '<span>● REC</span>', body: `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(s.youtube)}" title="${esc(s.title)} (video)" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` });
  }
  const bars = [12, 28, 18, 38, 22, 32, 14, 26, 10].map((h) => `<i style="height:${h}px"></i>`).join('');
  return `<a class="win player" href="${site.youtube}" rel="noopener" target="_blank" aria-label="Watch the ${esc(s.tag.toLowerCase())} video on YouTube">
<div class="bar bar-pink"><span>player · short</span><span>● REC</span></div>
<span class="player-body"><span class="player-title">${esc(s.video_label || s.title)}</span><span class="wave" aria-hidden="true">${bars}</span><span class="play">${PLAY}Watch on YouTube</span></span>
</a>`;
}

const calm = win({ name: 'calm_meter', color: 'green', cls: 'calm', body: `<div class="pad"><div class="scale"><span>PANIC</span><span>PREPARED</span></div><div class="meter"><div></div></div><p>Every story ends with something small you can do. Humans stay in control.</p></div>` });

function layout({ title, desc, canonical, body, taskbar = [], type = 'website' }) {
  const fullTitle = title ? `${title} — Silicon Karma` : 'Silicon Karma — AI security stories, explained';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(canonical)}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title || 'Silicon Karma')}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(canonical)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${url('favicon.svg')}" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Silicon Karma" href="${url('feed.xml')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${url('styles.css')}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="menubar"><a href="${url()}" class="os">◉ KarmaOS</a><nav aria-label="Main"><a href="${url('stories/')}">Stories</a><a href="${url('field-guide/')}">Field guide</a><a href="${url('about/')}">About</a><a class="yt" href="${site.youtube}" rel="noopener" target="_blank">YouTube ↗</a></nav></header>
<div class="desk">
<nav class="icons" aria-label="Desktop">
<a class="ico" href="${url('stories/')}">${ICONS.stories}<span>Stories</span></a>
<a class="ico" href="${site.youtube}" rel="noopener" target="_blank">${ICONS.videos}<span>Videos</span></a>
<a class="ico" href="${url('field-guide/')}">${ICONS.guide}<span>Field guide</span></a>
<a class="ico" href="${url('trash/')}">${ICONS.trash}<span>Reused passwords</span></a>
</nav>
<main id="main" class="windows">
${body}
</main>
</div>
<footer class="taskbar"><span class="tasks"><a class="task start" href="${url()}">◉ Silicon Karma</a>${taskbar.map((t, i) => `<span class="task${i === 0 ? ' active' : ''}">${esc(t)}</span>`).join('')}</span><span class="handles">YT <a href="${site.youtube}" rel="noopener" target="_blank">@SiliconKarma</a> · IG <a href="${site.instagram}" rel="noopener" target="_blank">@silicon.karma</a> · TikTok <a href="${site.tiktok}" rel="noopener" target="_blank">@silicon.karma</a></span></footer>
</body>
</html>
`;
}

function storyLead(s, { h = 'h1', link = false } = {}) {
  const meta = `<div class="meta">${esc(s.tag)} · ${fmtDate(s.date)}</div>`;
  const title = `<${h} class="headline">${esc(s.title)}</${h}>`;
  const cta = link ? `<div class="ctas"><a class="btn dark" href="${url(`stories/${s.slug}/`)}">Open full story</a><a class="btn" href="${s.youtube ? `https://www.youtube.com/watch?v=${esc(s.youtube)}` : site.youtube}" rel="noopener" target="_blank">▶ Watch the video</a></div>` : '';
  return `<div class="pad lead">${meta}${title}<p class="summary">${esc(s.summary)}</p>${cta}</div>`;
}

// ---------- pages ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), OUT, { recursive: true });

// Home
{
  const [lead, ...rest] = stories;
  const body = lead
    ? `${win({ name: lead.file, tag: 'article', cls: 'main-win', body: storyLead(lead, { link: true }) })}
<div class="side">${videoWin(lead)}${calm}</div>
${inbox(stories)}`
    : `${win({ name: 'welcome.txt', cls: 'main-win', body: '<div class="pad lead"><h1 class="headline">Stories are on the way.</h1></div>' })}`;
  write('index.html', layout({ title: '', desc: site.description, canonical: '', body, taskbar: lead ? [lead.file, 'inbox'] : ['welcome.txt'] }));
}

// Story pages
for (const s of stories) {
  const others = stories.filter((o) => o !== s).slice(0, 5);
  const steps = s.steps.length ? win({ name: 'what_to_do.txt', color: 'green', cls: 'steps', body: `<ol class="pad checklist">${s.steps.map((t) => `<li>${inline(t)}</li>`).join('')}</ol>` }) : '';
  const sources = s.sources.length ? win({ name: 'sources.txt', color: 'yellow', cls: 'sources', body: `<ul class="pad">${s.sources.map((x) => `<li>${x.link ? `<a href="${esc(x.link)}" rel="noopener" target="_blank">${esc(x.label)}</a>` : esc(x.label)}</li>`).join('')}</ul>` }) : '';
  const body = `${win({ name: s.file, tag: 'article', cls: 'main-win', body: `${storyLead(s)}<div class="prose">${s.html}</div>` })}
<div class="side">${videoWin(s)}${steps}${sources}</div>
${others.length ? inbox(others, 'inbox — more stories') : ''}`;
  write(`stories/${s.slug}/index.html`, layout({ title: s.title, desc: s.summary, canonical: `stories/${s.slug}/`, body, type: 'article', taskbar: [s.file, ...(s.steps.length ? ['what_to_do.txt'] : []), 'sources.txt'] }));
}

// Stories index
write('stories/index.html', layout({ title: 'All stories', desc: 'Every Silicon Karma story, newest first.', canonical: 'stories/', body: inbox(stories), taskbar: ['inbox'] }));

// Field guide: every story's steps in one place
{
  const withSteps = stories.filter((s) => s.steps.length);
  const body = win({ name: 'field_guide.txt', color: 'green', cls: 'main-win wide', body: `<div class="pad lead"><div class="meta">FIELD GUIDE · UPDATED WITH EVERY STORY</div><h1 class="headline">Small things you can do.</h1><p class="summary">Calm, practical steps from every story, newest first. No panic required.</p></div>
${withSteps.map((s) => `<div class="pad guide-block"><h2><a href="${url(`stories/${s.slug}/`)}">${esc(s.title)}</a></h2><ol class="checklist">${s.steps.map((t) => `<li>${inline(t)}</li>`).join('')}</ol></div>`).join('\n')}` });
  write('field-guide/index.html', layout({ title: 'Field guide', desc: 'Calm, practical steps from every Silicon Karma story.', canonical: 'field-guide/', body, taskbar: ['field_guide.txt'] }));
}

// About
{
  const { body: about } = parseFront(fs.readFileSync(path.join(ROOT, 'content', 'about.md'), 'utf8'), 'about.md');
  write('about/index.html', layout({ title: 'About', desc: site.description, canonical: 'about/', body: win({ name: 'about.txt', cls: 'main-win wide', body: `<div class="pad lead"><h1 class="headline">About Silicon Karma</h1></div><div class="prose">${markdown(about)}</div>` }), taskbar: ['about.txt'] }));
}

// Trash (a small joke page)
write('trash/index.html', layout({ title: 'Reused passwords', desc: 'Where reused passwords belong.', canonical: 'trash/', body: win({ name: 'trash', color: 'pink', cls: 'main-win wide', body: `<div class="pad lead"><div class="meta">TRASH · 0 ITEMS</div><h1 class="headline">Empty. Good.</h1><p class="summary">This is where reused passwords belong. If you still have one, a password manager is the fix.</p><div class="ctas"><a class="btn dark" href="${url()}">Back to the desktop</a></div></div>` }), taskbar: ['trash'] }));

// 404
write('404.html', layout({ title: 'Not found', desc: 'Page not found.', canonical: '404.html', body: win({ name: 'error.log', color: 'pink', cls: 'main-win wide', body: `<div class="pad lead"><div class="meta">ERROR 404</div><h1 class="headline">This file doesn't exist.</h1><p class="summary">It may have moved. The stories are all still in the inbox.</p><div class="ctas"><a class="btn dark" href="${url('stories/')}">Open the inbox</a></div></div>` }), taskbar: ['error.log'] }));

// RSS feed
{
  const items = stories.map((s) => `<item><title>${esc(s.title)}</title><link>${abs(`stories/${s.slug}/`)}</link><guid>${abs(`stories/${s.slug}/`)}</guid><pubDate>${s.date.toUTCString()}</pubDate><description>${esc(s.summary)}</description></item>`).join('\n');
  write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Silicon Karma</title><link>${abs()}</link><description>${esc(site.description)}</description><language>en</language>\n${items}\n</channel></rss>\n`);
}

// Sitemap + robots
{
  const pages = ['', 'stories/', 'field-guide/', 'about/', ...stories.map((s) => `stories/${s.slug}/`)];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${abs(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${abs('sitemap.xml')}\n`);
}

// Second edition: the same stories as "case files", at /case/
const { default: buildCase } = await import('./themes/case.mjs');
const caseCtx = { all, stories, site, esc, inline, markdown, fmtDate, write, url, abs, aboutMd: parseFront(fs.readFileSync(path.join(ROOT, 'content', 'about.md'), 'utf8'), 'about.md').body };
buildCase(caseCtx);
buildCase(caseCtx, { dir: 'case-light', light: true }); // same design on a light desk
const { default: buildIncident } = await import('./themes/incident.mjs');
buildIncident(caseCtx); // calm incident-report edition at /incident/

console.log(`Built ${stories.length} stor${stories.length === 1 ? 'y' : 'ies'} into dist/ (base ${BASE})`);
if (scheduled.length && !SHOW_FUTURE) console.log(`Scheduled (not live yet): ${scheduled.map((s) => `${s.slug} @ ${s.date.toISOString()}`).join(', ')}`);
