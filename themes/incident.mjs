// "Incident reports" theme: builds every page of the site from the stories.
// Every story is logged like a calm security-team incident report: sources = references,
// the video = the briefing, steps = standing orders. No crime words, no hidden text.
export default function buildIncident(ctx, { dir = '' } = {}) {
  const { all, stories, explainers = [], site, esc, inline, markdown, fmtDate, write: writeRoot, url: rootUrl, abs, aboutMd } = ctx;
  const url = (p = '') => rootUrl((dir ? dir + '/' : '') + p.replace(/^\//, ''));
  const write = (rel, html) => writeRoot(dir ? `${dir}/${rel}` : rel, html);

  // Incident numbers follow publish order across all stories (scheduled ones too), so a
  // number never changes when a scheduled story goes live. A story can pin one with `case_id:`.
  const byOldest = [...all].sort((a, b) => a.date - b.date);
  const incId = (s) => s.case_id || `SK-${String(byOldest.indexOf(s) + 1).padStart(4, '0')}`;
  const type = (s) => (s.subject || s.tag).toUpperCase();
  const status = (s) => (s.status || (s.steps.length ? 'Advisory' : 'Logged')).toUpperCase();
  const readMins = (s) => Math.max(1, Math.round(s.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
  const yt = (s) => (s.youtube ? `https://www.youtube.com/watch?v=${esc(s.youtube)}` : site.youtube);

  function refs(s) {
    const items = s.sources.map((x, i) => {
      const tilt = i % 2 ? 'r' : 'l';
      const inner = `<span class="exh">REF ${i + 1}</span><span>${esc(x.label)}</span>`;
      return x.link ? `<a class="slip ${tilt}" href="${esc(x.link)}" rel="noopener" target="_blank">${inner}</a>` : `<div class="slip ${tilt}">${inner}</div>`;
    });
    if (s.youtube) {
      items.push(`<div class="tape"><span class="exh">BRIEFING · VIDEO</span><div class="embed${s.video_format === 'wide' ? ' wide' : ''}"><iframe src="https://www.youtube-nocookie.com/embed/${esc(s.youtube)}" title="${esc(s.title)} (video)" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></div>`);
    } else {
      items.push(`<a class="tape" href="${yt(s)}" rel="noopener" target="_blank" aria-label="Watch the video briefing on YouTube"><span class="exh">BRIEFING · VIDEO</span><span class="tape-title">${esc(s.video_label || s.title)}</span><span class="tape-play"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#F3EFE6"/><path d="M16 12 L29 20 L16 28 Z" fill="#1A1714"/></svg>WATCH THE BRIEFING</span></a>`);
    }
    return `<aside class="evidence" aria-label="${s.sources.length ? 'Sources' : 'Video'}"><div class="ev-h">${s.sources.length ? 'SOURCES' : 'VIDEO'}</div>${items.join('')}</aside>`;
  }

  function report(s, { full = false } = {}) {
    const H = full ? 'h1' : 'h2';
    const lead = `<div class="filed">REPORTED ${fmtDate(s.date)} · TYPE: ${esc(type(s))} · STATUS: ${status(s)}</div>
<${H} class="case-h">${esc(s.title)}</${H}>
<p class="finding"><b>SUMMARY:</b> ${esc(s.summary)}</p>`;
    const cta = full ? '' : `<div class="ctas"><a class="btn" href="${url(`stories/${s.slug}/`)}">READ THE FULL REPORT →</a><span class="mins">${readMins(s)} MIN READ</span></div>`;
    const prose = full ? `<div class="prose">${s.html}</div>` : '';
    return `<section class="folder-wrap">
<div class="tab">INCIDENT ${incId(s)} · ${esc(s.tag)}</div>
<article class="folder paper">
<div class="stamp" aria-hidden="true">${status(s)}</div>
<div class="folder-main">${lead}${cta}${prose}</div>
${refs(s)}
</article>
</section>`;
  }

  function log(list, { title = 'INCIDENT LOG', note = 'A NEW REPORT WITH EVERY VIDEO', h = 'h2' } = {}) {
    if (!list.length) return '';
    const cards = list.map((s) => `<a class="card" href="${url(`stories/${s.slug}/`)}"><span class="card-tab">${incId(s)}</span><span class="card-status">${status(s)}</span><span class="card-title">${esc(s.title)}</span><span class="card-sub">TYPE: ${esc(type(s))} · ${fmtDate(s.date)}</span></a>`).join('\n');
    return `<section class="archive"><div class="sec-head"><${h} class="sec-h">${title}</${h}><span>${note}</span></div><div class="grid">${cards}</div></section>`;
  }

  function orders(s, { title = 'WHAT YOU CAN DO THIS WEEK', label = 'STANDING ORDERS' } = {}) {
    if (!s || !s.steps.length) return '';
    return `<section class="orders"><div class="orders-h"><div class="kicker">${label}</div><h2>${title}</h2></div><ol>${s.steps.map((t) => `<li><span aria-hidden="true">[ ]</span> ${inline(t)}</li>`).join('')}</ol></section>`;
  }

  function layout({ title, desc, canonical, body }) {
    const fullTitle = title ? `${title} — Silicon Karma` : 'Silicon Karma — AI security incident reports, explained';
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(canonical)}">
<meta property="og:title" content="${esc(title || 'Silicon Karma')}">
<meta property="og:description" content="${esc(desc)}">
<link rel="icon" href="${rootUrl('favicon.svg')}" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Silicon Karma" href="${rootUrl('feed.xml')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;600&display=swap">
<link rel="stylesheet" href="${rootUrl('styles.css')}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="wrap">
<header class="nav">
<a class="brand" href="${url()}"><span class="wordmark">SILICON KARMA</span><span class="badge">INCIDENT REPORTS</span></a>
<nav aria-label="Main"><a href="${url()}">Latest</a><a href="${url('stories/')}">Incident log</a><a href="${url('field-guide/')}">Field guide</a>${explainers.length ? `<a href="${url('explainers/')}">Explainers</a>` : ''}<a href="${url('about/')}">About</a><a class="yt" href="${site.youtube}" rel="noopener" target="_blank">Watch on YouTube</a></nav>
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

  const strip = (text) => `<div class="strip"><span>${text}</span><span>Calm, sourced, and always ending with what you can do.</span></div>`;

  // Home: the latest report open on the desk, the incident log, the newest standing orders.
  {
    const [lead, ...rest] = stories;
    const body = lead
      ? `${strip('Every AI security story in the news gets an incident report.')}${report(lead)}${log(rest)}${orders(stories.find((s) => s.steps.length))}${explainerCards(explainers)}`
      : `${strip('Every AI security story in the news gets an incident report.')}<section class="folder-wrap"><div class="tab">INCIDENT SK-0001</div><div class="folder paper"><div class="folder-main"><h1 class="case-h">The first report is on its way.</h1></div></div></section>`;
    write('index.html', layout({ title: '', desc: site.description, canonical: '', body }));
  }

  for (const s of stories) {
    const others = stories.filter((o) => o !== s).slice(0, 6);
    const body = `${report(s, { full: true })}${orders(s, { title: 'WHAT YOU CAN DO' })}${log(others, { title: 'MORE REPORTS', note: 'FROM THE INCIDENT LOG' })}`;
    write(`stories/${s.slug}/index.html`, layout({ title: s.title, desc: s.summary, canonical: `stories/${s.slug}/`, body }));
  }

  write('stories/index.html', layout({ title: 'Incident log', desc: 'Every Silicon Karma incident report, newest first.', canonical: 'stories/', body: `${strip('Every report on file, newest first.')}${log(stories, { h: 'h1', note: `${stories.length} REPORT${stories.length === 1 ? '' : 'S'}` })}` }));

  {
    const withSteps = stories.filter((s) => s.steps.length);
    const body = `${strip('Practical steps from every report, newest first. No panic required.')}<h1 class="page-h">FIELD GUIDE</h1>${withSteps.map((s) => orders(s, { title: `<a href="${url(`stories/${s.slug}/`)}">${esc(s.title)}</a>`, label: `INCIDENT ${incId(s)} · STANDING ORDERS` })).join('')}`;
    write('field-guide/index.html', layout({ title: 'Field guide', desc: 'Calm, practical steps from every Silicon Karma story.', canonical: 'field-guide/', body }));
  }

  write('about/index.html', layout({ title: 'About', desc: site.description, canonical: 'about/', body: `<section class="folder-wrap"><div class="tab">ABOUT THIS DESK</div><article class="folder paper"><div class="folder-main"><h1 class="case-h">About Silicon Karma</h1><div class="prose">${markdown(aboutMd)}</div></div></article></section>` }));

  // ---------- explainers: short, plain-English pages for the terms behind the stories ----------
  function explainerCards(list, { title = 'EXPLAINERS', note = 'THE TERMS BEHIND THE STORIES', h = 'h2' } = {}) {
    if (!list.length) return '';
    const cards = list.map((e) => `<a class="card" href="${url(`explainers/${e.slug}/`)}"><span class="card-tab">EXPLAINER</span><span class="card-title">${esc(e.term)}</span><span class="card-sub">${esc(e.title)}</span></a>`).join('\n');
    return `<section class="archive"><div class="sec-head"><${h} class="sec-h">${title}</${h}><span>${note}</span></div><div class="grid">${cards}</div></section>`;
  }
  for (const e of explainers) {
    const others = explainers.filter((o) => o !== e);
    const body = `<section class="folder-wrap">
<div class="tab">EXPLAINER · ${esc(e.term.toUpperCase())}</div>
<article class="folder paper">
<div class="stamp" aria-hidden="true">EXPLAINER</div>
<div class="folder-main"><div class="filed">TERM: ${esc(e.term.toUpperCase())} · ${readMins(e)} MIN READ</div>
<h1 class="case-h">${esc(e.title)}</h1>
<p class="finding"><b>IN ONE LINE:</b> ${esc(e.summary)}</p>
<div class="prose">${e.html}</div></div>
${refs(e)}
</article>
</section>${orders(e, { title: 'HOW TO DEFEND', label: 'STANDING ORDERS' })}${explainerCards(others, { title: 'MORE EXPLAINERS', note: 'PLAIN-ENGLISH GUIDES' })}`;
    write(`explainers/${e.slug}/index.html`, layout({ title: e.title, desc: e.summary, canonical: `explainers/${e.slug}/`, body }));
  }
  if (explainers.length) {
    write('explainers/index.html', layout({ title: 'Explainers', desc: 'Plain-English guides to the AI security terms behind the stories.', canonical: 'explainers/', body: `${strip('Plain-English guides to the terms behind the stories. Each one has a short video.')}${explainerCards(explainers, { title: 'EXPLAINERS', h: 'h1', note: `${explainers.length} GUIDE${explainers.length === 1 ? '' : 'S'}` })}` }));
  }

  write('404.html', layout({ title: 'Not found', desc: 'Page not found.', canonical: '404.html', body: `<section class="folder-wrap"><div class="tab">ERROR 404</div><article class="folder paper"><div class="folder-main"><h1 class="case-h">No report on file here.</h1><p class="finding">It may have moved. Every report is still in the incident log.</p><div class="ctas"><a class="btn" href="${url('stories/')}">OPEN THE INCIDENT LOG →</a></div></div></article></section>` }));
}
