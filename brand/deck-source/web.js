// HTML-native deck builder.
//
//   node web.js <content.js>            -> <name>.html           sendable, no speaker notes
//   node web.js <content.js> --notes    -> <name>-presenter.html same deck + notes (press N)
//   node web.js <content.js> --out DIR  -> write into DIR
//
// Takes the same content files as run.js/pdf.js, so a deck can be rebuilt as
// HTML without rewriting it. Output is ONE self-contained file: fonts, the
// mark and any photos are embedded, so it opens offline and survives email.
//
// Speaker notes are internal coaching ("do not name a number in the room").
// The sendable build leaves them out of the file entirely, not merely hidden:
// anything in the file is readable with view-source.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const b64 = (file, mime) => `data:${mime};base64,` + fs.readFileSync(file).toString('base64');

const esc = t => String(t == null ? '' : t)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nl = t => esc(t).replace(/\n/g, '<br>');
const rv = (i, extra) => `class="rv${extra ? ' ' + extra : ''}" style="--i:${i}"`;
const pad2 = n => (n < 10 ? '0' : '') + n;

// Two lines read as statement + answer: the second takes the accent colour.
// "A. B." with no newline splits at the sentence break.
function twoTone(title) {
  let lines = String(title).split('\n');
  if (lines.length === 1) {
    const m = String(title).match(/^(.+?[.!?])\s+(.+)$/);
    if (m) lines = [m[1], m[2]];
  }
  if (lines.length !== 2) return nl(title);
  return `${esc(lines[0])}<br><span class="tone">${esc(lines[1])}</span>`;
}

// ---- brand ------------------------------------------------------------------
const FAVICON = 'data:image/svg+xml;base64,' +
  fs.readFileSync(path.join(ROOT, 'brand', 'favicon.svg')).toString('base64');
// The mark is defined once as a <symbol> and instanced with <use>, because the
// mark carries SVG masks and duplicated mask ids across 13 slides are fragile.
function markSymbol() {
  let svg = fs.readFileSync(path.join(ROOT, 'brand', 'tessaract-mark.svg'), 'utf8');
  const inner = svg.slice(svg.indexOf('<defs>'), svg.lastIndexOf('</svg>'));
  const out = inner
    .replace(/id="m(\d)"/g, 'id="tmk$1"').replace(/url\(#m(\d)\)/g, 'url(#tmk$1)')
    .replace(/stroke="#2A373D"/g, 'stroke="currentColor"')
    .replace(/fill="#FAFAFA"/g, 'style="fill:var(--mkbg,#FAFAFA)"')
    .replace(/fill="#2A373D"/g, 'style="fill:currentColor"');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="tmark" viewBox="16 128.06 368 353.87">${out}</symbol></svg>`;
}
// viewBox starts at 0,0 on purpose: <use> places the symbol at the origin of the OUTER
// svg, so an outer viewBox with the symbol's own offset would shift the mark off-canvas.
// The full lockup (mark + wordmark) for the one slide that is about the company itself.
// Mask ids are renamed so they cannot collide with the mark symbol's.
function logoSVG() {
  return fs.readFileSync(path.join(ROOT, 'brand', 'tessaract-logo.svg'), 'utf8')
    .replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '').trim()
    .replace(/id="m(\d)"/g, 'id="lgm$1"').replace(/url\(#m(\d)\)/g, 'url(#lgm$1)')
    .replace(/<svg /, '<svg role="img" aria-label="Tessaract Systems" ');
}

const MARK = `<svg class="mk" viewBox="0 0 368 353.87" aria-hidden="true"><use href="#tmark"/></svg>`;

// The mark's own idea, drawn large: layered rhombi at the root-2 ratio. Each layer
// is filled with the slide background so lower layers are occluded, which gives
// depth without any gradient.
function stack(cls) {
  const a = 300, b = 212, cx = 320, y0 = 240, step = 76;
  let g = '';
  for (let k = 3; k >= 0; k--) {
    const cy = y0 + k * step;
    const pts = [[cx, cy - b], [cx + a, cy], [cx, cy + b], [cx - a, cy]].map(p => p.join(',')).join(' ');
    const op = [1, .6, .4, .26][k];
    g += `<g class="ly" style="--k:${3 - k}"><g class="fl" style="--k:${k}">` +
      `<polygon points="${pts}" fill="var(--bg)" stroke="var(--mk)" stroke-width="${k ? 2.4 : 3.2}" stroke-linejoin="round" stroke-opacity="${op}"/>`;
    if (k === 0) {
      const d = (x, y, w, fill, stroke) => {
        const h = w / 1.4142;
        return `<polygon points="${x},${y - h / 2} ${x + w / 2},${y} ${x},${y + h / 2} ${x - w / 2},${y}" fill="${fill}" ${stroke ? `stroke="var(--mk)" stroke-width="2.4" stroke-linejoin="round"` : ''}/>`;
      };
      const ia = a * .5, ib = b * .5;
      g += `<polygon points="${cx},${cy - ib} ${cx + ia},${cy} ${cx},${cy + ib} ${cx - ia},${cy}" fill="none" stroke="var(--mk)" stroke-width="1.6" stroke-opacity=".5"/>` +
        d(cx, cy - b * .46, 58, 'var(--bg)', true) + d(cx + a * .5, cy, 58, 'var(--bg)', true) +
        d(cx - a * .5, cy, 58, 'var(--bg)', true) + d(cx, cy + 2, 66, '#DB5461', false);
    }
    g += '</g></g>';
  }
  return `<svg class="stack ${cls || ''}" viewBox="0 0 640 700" aria-hidden="true">${g}</svg>`;
}

// ---- photos -----------------------------------------------------------------
function faceHTML(m, i) {
  const [name, role, file, crop] = m;
  const abs = file ? path.join(ROOT, file) : null;
  let ph;
  if (abs && fs.existsSync(abs)) {
    const ext = path.extname(abs).slice(1).toLowerCase();
    const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
    const pos = (crop && crop.pos) || '50% 22%', z = (crop && crop.zoom) || 1;
    ph = `<div class="ph"><img alt="${esc(name)}, ${esc(role)}" src="${b64(abs, mime)}" ` +
      `style="object-position:${pos};${z !== 1 ? `transform:scale(${z});transform-origin:${pos}` : ''}"></div>`;
  } else {
    ph = `<div class="ph none"><i></i>photo to come</div>`;
  }
  return `<li class="face rv" style="--i:${i + 2}">${ph}<b>${esc(name)}</b><span>${esc(role)}</span></li>`;
}

// ---- slide bodies -----------------------------------------------------------
const T = {};

T.title = d => `
  <div class="hero">
    ${d.kicker ? `<p ${rv(0, 'kick')}>${esc(d.kicker)}</p>` : ''}
    <h1 ${rv(1)}>${nl(d.title)}</h1>
    ${d.sub ? `<p ${rv(2, 'lead')}>${esc(d.sub)}</p>` : ''}
  </div>${stack('')}`;

T.team = d => `<div class="body team">
  <div><h2 ${rv(0)}>${nl(d.title)}</h2>${d.sub ? `<p ${rv(1, 'lead')}>${esc(d.sub)}</p>` : ''}</div>
  <ul class="faces" style="grid-template-columns:repeat(${d.items.length},1fr)">${d.items.map(faceHTML).join('')}</ul>
  ${d.note ? `<p ${rv(9, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.svc = d => `<div class="body svc">
  <h2 ${rv(0)}>${nl(d.title)}</h2>
  <div class="cols3">${d.cols.map((c, i) => `<div ${rv(i + 1, 'scol')}>
    <span class="ix">${pad2(i + 1)}</span><h3>${esc(c.head)}</h3>
    ${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : ''}
    <ul>${c.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>
  ${d.note ? `<p ${rv(6, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.stats = d => `<div class="body statsbody">
  <h2 ${rv(0)}>${nl(d.title)}</h2>
  <div class="stats" style="grid-template-columns:repeat(${d.items.length},1fr)">${d.items.map((it, i) => {
    const m = String(it[0]).match(/^(\d+)(\D*)$/);
    const num = m ? `<span data-count="${m[1]}">${m[1]}</span>${m[2] ? `<i>${esc(m[2])}</i>` : ''}` : esc(it[0]);
    return `<div ${rv(i + 1, 'stat')}><b class="num">${num}</b><p>${esc(it[1])}</p></div>`;
  }).join('')}</div>
  ${d.note ? `<p ${rv(6, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.statement = d => d.points
  ? `<div class="body"><div class="pts-wrap"><h2 ${rv(0)}>${nl(d.title)}</h2>
      <ol class="pts">${d.points.map((p, i) => `<li ${rv(i + 1)}>${esc(p)}</li>`).join('')}</ol></div></div>`
  : `<div class="body stmt"><h2 ${rv(0, 'big')}>${twoTone(d.title)}</h2>
      ${d.body ? `<p ${rv(2, 'lead')}>${esc(d.body)}</p>` : ''}</div>${stack('ghost')}`;

T.steps = d => d.layout === 'h'
  ? `<div class="body hsteps"><h2 ${rv(0)}>${nl(d.title)}</h2>
      <div class="hrail" style="grid-template-columns:repeat(${d.items.length},1fr)">${d.items.map((it, i) =>
        `<div ${rv(i + 1, 'hs' + (i === d.hi ? ' hi' : ''))}><i class="nd"></i><h3>${esc(it[0])}</h3><p>${esc(it[1])}</p></div>`).join('')}</div>
      ${d.note ? `<p ${rv(7, 'note')}>${esc(d.note)}</p>` : ''}</div>`
  : `<div class="body"><div class="vsteps">
      <div class="left"><h2 ${rv(0)}>${nl(d.title)}</h2>${d.note ? `<p ${rv(6, 'callout')}>${esc(d.note)}</p>` : ''}</div>
      <ol class="steps">${d.items.map((it, i) =>
        `<li ${rv(i + 1, i === d.hi ? 'hi' : '')}><div><b>${esc(it[0])}</b><span>${esc(it[1])}</span></div></li>`).join('')}</ol>
    </div></div>`;

T.cards = d => `<div class="body cards">
  <h2 ${rv(0)}>${nl(d.title)}</h2>
  <div class="cgrid" style="grid-template-columns:repeat(${d.cols || 2},1fr)">${d.items.map((c, i) =>
    `<div ${rv(i + 1, 'card')}><i></i><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('')}</div>
  ${d.note ? `<p ${rv(6, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.ladder = d => `<div class="body terms">
  <h2 ${rv(0)}>${nl(d.title)}</h2>
  <div class="rows">${d.items.map((r, i) =>
    `<div ${rv(i + 1, 'row' + (r[3] === 'free' ? ' free' : ''))}><b>${esc(r[0])}</b><p>${esc(r[1])}</p><em>${esc(r[2])}</em></div>`).join('')}</div>
  ${d.note ? `<p ${rv(7, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.compare = d => `<div class="body cmp">
  <h2 ${rv(0)}>${nl(d.title)}</h2>
  <div class="pan">${[['a', d.left], ['b', d.right]].map(([k, c], i) =>
    `<div ${rv(i + 1, 'pn ' + k)}><h4>${esc(c.head)}</h4><ul>${c.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>
  ${d.note ? `<p ${rv(4, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.rail = d => `<div class="body railb">
  <h2 ${rv(0)}>${twoTone(d.title)}</h2>
  <div class="rail">${d.items.map((it, i) =>
    `<div ${rv(i + 1, 'stg ' + (it[2] || ''))}><i class="nd"></i>
      <div class="tag">${esc(it[3] || (it[2] === 'us' ? 'US' : it[2] === 'both' ? 'BOTH' : 'YOU'))}</div>
      <h3>${esc(it[0])}</h3><p>${esc(it[1])}</p></div>`).join('')}</div>
  ${d.note ? `<p ${rv(5, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.company = d => `<div class="body company">
  <h2 ${rv(0)}>${nl(d.title)}</h2>
  <div ${rv(1, 'co-top')}>
    <div class="co-logo">${logoSVG()}</div>
    <dl class="co-facts">
      <div><dt>Legal entity</dt><dd>${esc(d.legal.entity)}<small>${esc(d.legal.form)}. ${esc(d.legal.brand)} is its trading name.</small></dd></div>
      <div><dt>Registered</dt><dd>${esc(d.legal.reg)}${d.legal.address ? `<small>${esc(d.legal.address)}</small>` : ''}</dd></div>
      <div><dt>Headquarters</dt><dd>${esc(d.legal.hq)}</dd></div>
    </dl>
  </div>
  <div class="pres">${d.presence.map((r, i) =>
    `<div ${rv(i + 2, 'pz ' + (r[3] || ''))}><i class="nd"></i><div class="tag">${esc(r[2])}</div>
      <h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div>`).join('')}<span class="dash"></span></div>
  ${d.note ? `<p ${rv(6, 'note')}>${esc(d.note)}</p>` : ''}</div>`;

T.quote = d => `<div class="body stmt"><h2 ${rv(0, 'big')}>${nl(d.title)}</h2>
  ${d.body ? `<p ${rv(2, 'lead')}>${esc(d.body)}</p>` : ''}</div>${stack('ghost')}`;

T.close = d => `<div class="hero">
    <h1 ${rv(0)}>${nl(d.title)}</h1>
    ${d.body ? `<p ${rv(1, 'lead')}>${esc(d.body)}</p>` : ''}
    <div ${rv(2, 'chips')}>
      <a class="chip fill" href="mailto:info@tessaractsystems.com">info@tessaractsystems.com</a>
      <a class="chip" href="https://tessaractsystems.com">tessaractsystems.com</a></div>
  </div>${stack('')}`;

// Light/dark alternates so no more than two slides of the same tone sit together.
const THEME = { title: 'dark', company: 'white', team: 'light', svc: 'white', stats: 'dark', statement: 'light',
  quote: 'light', steps: 'white', cards: 'dark', ladder: 'light', compare: 'white', rail: 'dark', close: 'dark' };
const BARE = { title: 1, close: 1 };

// Both fonts, embedded, so the file looks the same on a machine that has neither.
function fontFaceCss() {
  return (
    `@font-face{font-family:"Instrument Sans";font-weight:400 700;font-style:normal;font-display:block;` +
    `src:url(${b64(path.join(__dirname, 'fonts', 'InstrumentSans-latin.woff2'), 'font/woff2')}) format("woff2")}\n` +
    `@font-face{font-family:Traceform;font-weight:400;font-style:normal;font-display:block;` +
    `src:url(${b64(path.join(ROOT, 'assets', 'fonts', 'Traceform-Regular.woff2'), 'font/woff2')}) format("woff2")}\n`
  );
}

// ---- assemble ---------------------------------------------------------------
function build(spec, opts) {
  opts = opts || {};
  const slides = spec.slides, N = slides.length;
  const chapters = spec.chapters || [];
  const foot = spec.foot || '';

  const sections = slides.map((d, i) => {
    if (!T[d.t]) throw new Error('web.js: no template for slide type "' + d.t + '"');
    const theme = d.theme || THEME[d.t] || 'light';
    // a points-style statement reads better on a light page than a dark one
    const tone = d.t === 'statement' && d.points ? 'light' : theme;
    const ch = d.ch && chapters.length ? d.ch : 0;
    const chap = ch ? `<div class="chap"><span class="trk">${chapters.map((_, k) =>
      `<i class="${k < ch - 1 ? 'd' : k === ch - 1 ? 'c' : ''}"></i>`).join('')}</span>
      <span><em>${pad2(ch)}</em>${esc(chapters[ch - 1])}</span></div>` : '';
    const label = d.foot || foot;
    const title = String(d.title || d.kicker || '').replace(/\n/g, ' ');
    const notes = opts.notes && d.notes ? ` data-notes="${esc(d.notes)}"` : '';
    return `<section class="slide ${tone}${BARE[d.t] ? ' bare' : ''}" aria-roledescription="slide" aria-label="${i + 1} of ${N}" ` +
      `data-title="${esc(title)}"${notes} style="--p:${((i + 1) / N * 100).toFixed(2)}%">
  <header class="chrome"><a class="brand" href="https://tessaractsystems.com" tabindex="-1">${MARK}<b>Tessaract</b></a>${chap}</header>
  ${T[d.t](d)}
  <footer class="foot"><span>${esc(label)}</span><span>${pad2(i + 1)} / ${pad2(N)}</span></footer>
  <div class="bar"><i></i></div>
</section>`;
  }).join('\n');

  const fonts = fontFaceCss();

  const ic = {
    l: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    r: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    g: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/></svg>',
    f: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    n: '<svg viewBox="0 0 24 24"><path d="M5 5h14v10H9l-4 4z"/></svg>',
  };

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer">
<link rel="icon" href="${FAVICON}">
<title>${esc(spec.title)}</title>
<style>
${fonts}${read('web.css')}
</style>
</head>
<body>
${markSymbol()}
<div id="viewport"><div id="deck">
${sections}
</div></div>

<button class="edge l" aria-label="Previous slide"><span>${ic.l}</span></button>
<button class="edge r" aria-label="Next slide"><span>${ic.r}</span></button>
<div id="ui" role="toolbar" aria-label="Deck controls">
  <button id="prev" aria-label="Previous slide">${ic.l}</button>
  <span class="ct" id="ct" aria-live="polite"></span>
  <button id="next" aria-label="Next slide">${ic.r}</button>
  <span class="sep"></span>
  <button id="ovb" aria-label="Overview (G)" title="Overview (G)">${ic.g}</button>
  <button id="fsb" aria-label="Full screen (F)" title="Full screen (F)">${ic.f}</button>
  ${opts.notes ? `<button id="ntb" aria-label="Speaker notes (N)" title="Speaker notes (N)">${ic.n}</button>` : ''}
</div>
<div id="hint"><kbd>&larr;</kbd> <kbd>&rarr;</kbd> to move &nbsp;&middot;&nbsp; <kbd>G</kbd> overview &nbsp;&middot;&nbsp; <kbd>F</kbd> full screen</div>
<div id="overview" aria-label="Slide overview"><div class="og" id="og"></div></div>
${opts.notes ? '<div id="notes" role="region" aria-label="Speaker notes"><h6>Speaker notes</h6><div id="nbody"></div></div>' : ''}
<div id="rot">Turn your phone sideways<br>to read this deck.<br><br><span style="opacity:.6;font-weight:500">Tap to dismiss</span></div>
<script>
${read('web.client.js')}
</script>
</body>
</html>
`;
}

module.exports = { build, markSymbol, MARK, stack, fontFaceCss, esc };

if (require.main === module) {
  const args = process.argv.slice(2);
  const notes = args.includes('--notes');
  const oi = args.indexOf('--out');
  const outDir = oi >= 0 ? args[oi + 1] : process.cwd();
  const file = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out');
  if (!file) { console.error('usage: node web.js <content.js> [--notes] [--out DIR]'); process.exit(1); }
  const spec = require(path.resolve(file));
  const name = String(spec.out || 'deck').replace(/\.(pptx|pdf|html)$/i, '') + (notes ? '-presenter' : '');
  const out = path.join(outDir, name + '.html');
  fs.writeFileSync(out, build(spec, { notes }));
  console.log(out + '  (' + Math.round(fs.statSync(out).size / 1024) + ' KB' + (notes ? ', with speaker notes' : ', no speaker notes') + ')');
}
