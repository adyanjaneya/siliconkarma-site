// "Case files" edition of the site, built into dist/case/ from the same stories.
// Every story becomes a case folder: evidence = sources + video, standing orders = steps.
export default function buildCase(ctx, { dir = 'case', light = false } = {}) {
  const { all, stories, site, esc, inline, markdown, fmtDate, write: writeRoot, url: rootUrl, abs, aboutMd } = ctx;
  const url = (p = '') => rootUrl(dir + '/' + p.replace(/^\//, ''));
  const write = (rel, html) => writeRoot(rel.replace(/^case\//, dir + '/'), html);

  // Case numbers follow publish order across all stories (scheduled ones too), so a
  // number never changes when a scheduled story goes live. A story can pin one with `case_id:`.
  const byOldest = [...all].sort((a, b) => a.date - b.date);
  const caseId = (s) => s.case_id || `SK-${String(byOldest.indexOf(s) + 1).padStart(4, '0')}`;
  const subject = (s) => (s.subject || s.tag).toUpperCase();
  const readMins = (s) => Math.max(1, Math.round(s.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
  const status = (s) => (s.steps.length ? 'ADVISORY ISSUED' : 'REPORTED');
  const yt = (s) => (s.youtube ? `https://www.youtube.com/watch?v=${esc(s.youtube)}` : site.youtube);

  // Black bars over the phrases listed in `redact:`; hover, tap or tab to reveal.
  function redact(text, phrases = []) {
    let h = esc(text);
    for (const p of phrases) { const e = esc(p); h = h.split(e).join(`<span class="rd" tabindex="0" title="Declassify">${e}</span>`); }
    return h;
  }
  const hasRedactions = (s) => (s.redact || []).some((p) => s.summary.includes(p));

  function exhibits(s) {
    const letters = 'ABCDEFGHIJ';
    const items = s.sources.map((x, i) => {
      const tilt = i % 2 ? 'r' : 'l';
      const inner = `<span class="exh">EXH. ${letters[i]}</span><span>${esc(x.label)}</span>`;
      return x.link ? `<a class="slip ${tilt}" href="${esc(x.link)}" rel="noopener" target="_blank">${inner}</a>` : `<div class="slip ${tilt}">${inner}</div>`;
    });
    const L = letters[s.sources.length] || 'Z';
    if (s.youtube) {
      items.push(`<div class="tape"><span class="exh">EXH. ${L} · VIDEO</span><div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(s.youtube)}" title="${esc(s.title)} (video)" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></div>`);
    } else {
      items.push(`<a class="tape" href="${yt(s)}" rel="noopener" target="_blank" aria-label="Exhibit ${L}: watch the video on YouTube"><span class="exh">EXH. ${L} · VIDEO</span><span class="tape-title">${esc(s.video_label || s.title)}</span><span class="tape-play"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#E9E4D8"/><path d="M16 12 L29 20 L16 28 Z" fill="#0E0F11"/></svg>PLAY THE TAPE</span></a>`);
    }
    return `<aside class="evidence" aria-label="Evidence"><div class="ev-h">EVIDENCE</div>${items.join('')}</aside>`;
  }

  function folder(s, { full = false, stamp = 'OPEN CASE' } = {}) {
    const lead = `<div class="filed">FILED ${fmtDate(s.date)} · SUBJECT: ${esc(subject(s))} · STATUS: ${status(s)}</div>
<h1 class="case-h">${esc(s.title)}</h1>
<p class="finding"><b>FINDING:</b> ${redact(s.summary, s.redact)}</p>`;
    const cta = full ? '' : `<div class="ctas"><a class="btn" href="${url(`stories/${s.slug}/`)}">OPEN THE FULL FILE →</a><span class="mins">${readMins(s)} MIN READ</span></div>`;
    const prose = full ? `<div class="prose">${s.html}</div>` : '';
    return `<section class="folder-wrap">
<div class="tab">CASE ${caseId(s)} · ${esc(s.tag)}</div>
<article class="folder paper">
<div class="stamp" aria-hidden="true">${stamp}</div>
<div class="folder-main">${lead}${cta}${prose}</div>
${exhibits(s)}
</article>
</section>`;
  }

  function archive(list, { title = 'THE ARCHIVE', note = 'A NEW FILE WITH EVERY VIDEO', h = 'h2' } = {}) {
    if (!list.length) return '';
    const cards = list.map((s, i) => `<a class="card" href="${url(`stories/${s.slug}/`)}"><span class="card-tab">${caseId(s)}</span><span class="card-status">${s === stories[0] ? 'OPEN' : 'CLOSED'}</span><span class="card-title">${esc(s.title)}</span><span class="card-sub">SUBJECT: ${esc(subject(s))} · ${fmtDate(s.date)}</span></a>`).join('\n');
    return `<section class="archive"><div class="sec-head"><${h} class="sec-h">${title}</${h}><span>${note}</span></div><div class="grid">${cards}</div></section>`;
  }

  function orders(s, { title = 'WHAT YOU CAN DO THIS WEEK', label = 'STANDING ORDERS' } = {}) {
    if (!s || !s.steps.length) return '';
    return `<section class="orders"><div class="orders-h"><div class="kicker">${label}</div><h2>${title}</h2></div><ol>${s.steps.map((t) => `<li><span aria-hidden="true">[ ]</span> ${inline(t)}</li>`).join('')}</ol></section>`;
  }

  function layout({ title, desc, canonical, body }) {
    const fullTitle = title ? `${title} — Silicon Karma case files` : 'Silicon Karma — case files';
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(canonical)}">
<meta property="og:title" content="${esc(title || 'Silicon Karma — case files')}">
<meta property="og:description" content="${esc(desc)}">
<link rel="icon" href="${rootUrl('favicon.svg')}" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Silicon Karma" href="${rootUrl('feed.xml')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;600&display=swap">
<link rel="stylesheet" href="${rootUrl('case/case.css')}">${light ? `\n<link rel="stylesheet" href="${rootUrl('case/light.css')}">` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="wrap">
<header class="nav">
<a class="brand" href="${url()}"><span class="wordmark">SILICON KARMA</span><span class="badge">CASE FILES</span></a>
<nav aria-label="Main"><a href="${url()}">Open cases</a><a href="${url('stories/')}">Archive</a><a href="${url('field-guide/')}">Field guide</a><a href="${url('about/')}">About</a><a class="yt" href="${site.youtube}" rel="noopener" target="_blank">Watch on YouTube</a></nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot"><span>SILICON KARMA · AI SECURITY STORIES, EXPLAINED · PROTECT THE HUMAN</span><span>YOUTUBE <a href="${site.youtube}" rel="noopener" target="_blank">@SILICONKARMA</a> · IG <a href="${site.instagram}" rel="noopener" target="_blank">@SILICON.KARMA</a> · TIKTOK <a href="${site.tiktok}" rel="noopener" target="_blank">@SILICON.KARMA</a></span></footer>
</div>
</body>
</html>
`;
  }

  // Home: the newest case open on the desk, the archive below, the newest standing orders.
  {
    const [lead, ...rest] = stories;
    const strip = `<div class="strip"><span>Every AI attack in the news gets a file. Every file ends with what you can do.</span>${lead && hasRedactions(lead) ? '<span>Hover or tap the black bars to declassify.</span>' : ''}</div>`;
    const body = lead
      ? `${strip}${folder(lead)}${archive(rest)}${orders(stories.find((s) => s.steps.length))}`
      : `${strip}<section class="folder-wrap"><div class="tab">CASE SK-0001</div><div class="folder paper"><div class="folder-main"><h1 class="case-h">The first file is on its way.</h1></div></div></section>`;
    write('case/index.html', layout({ title: '', desc: site.description, canonical: '', body }));
  }

  // One page per case.
  for (const s of stories) {
    const others = stories.filter((o) => o !== s).slice(0, 6);
    const body = `${folder(s, { full: true, stamp: s === stories[0] ? 'OPEN CASE' : 'CASE CLOSED' })}${orders(s, { title: 'WHAT YOU CAN DO', label: 'STANDING ORDERS' })}${archive(others, { title: 'MORE FILES', note: 'FROM THE ARCHIVE' })}`;
    write(`case/stories/${s.slug}/index.html`, layout({ title: s.title, desc: s.summary, canonical: `stories/${s.slug}/`, body }));
  }

  write('case/stories/index.html', layout({ title: 'Archive', desc: 'Every Silicon Karma case file, newest first.', canonical: 'stories/', body: `<div class="strip"><span>Every case on file, newest first.</span></div>${archive(stories, { h: 'h1', note: `${stories.length} FILE${stories.length === 1 ? '' : 'S'}` })}` }));

  {
    const withSteps = stories.filter((s) => s.steps.length);
    const body = `<div class="strip"><span>Calm, practical steps from every case, newest first. No panic required.</span></div><h1 class="page-h">FIELD GUIDE</h1>${withSteps.map((s) => orders(s, { title: `<a href="${url(`stories/${s.slug}/`)}">${esc(s.title)}</a>`, label: `CASE ${caseId(s)} · STANDING ORDERS` })).join('')}`;
    write('case/field-guide/index.html', layout({ title: 'Field guide', desc: 'Calm, practical steps from every Silicon Karma story.', canonical: 'field-guide/', body }));
  }

  write('case/about/index.html', layout({ title: 'About', desc: site.description, canonical: 'about/', body: `<section class="folder-wrap"><div class="tab">PERSONNEL FILE</div><article class="folder paper"><div class="folder-main"><h1 class="case-h">About Silicon Karma</h1><div class="prose">${markdown(aboutMd)}</div></div></article></section>` }));
}
