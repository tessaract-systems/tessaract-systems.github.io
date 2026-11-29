// Renders the same slide data as a print-ready HTML deck -> Chrome -> PDF.
// Uses the real brand font, so the PDF is closer to the site than the .pptx.
const fs = require('fs');
const ROOT = '/Users/mujahidniaz/Documents/Tessaract Systems';
const b64 = p => fs.readFileSync(ROOT + '/' + p).toString('base64');
// Inline SVG rather than PNG: Chrome's screenshot path flattens PNG alpha onto
// white, and the SVG is the brand source anyway.
const svg = p => fs.readFileSync(ROOT + '/' + p, 'utf8')
  .replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '').trim();
const LOGO_LIGHT = svg('brand/tessaract-logo-light.svg');
const MARK_LIGHT = svg('brand/tessaract-mark-light.svg');
const photo = p => {
  try {
    const ext = (p.split('.').pop() || 'jpg').toLowerCase();
    const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
    return 'data:' + mime + ';base64,' + fs.readFileSync(ROOT + '/' + p).toString('base64');
  } catch (e) { return null; }
};
const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const nl = t => esc(t).replace(/\n/g,'<br>');

const CSS = `
@page { size: 13.333in 7.5in; margin: 0; }
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#1E292E;--slate-deep:#2A373D;--slate:#394951;--graphite:#686963;
--paper:#FAFAFA;--surface:#FFFFFF;--mist:#E3F2FD;--mist-line:#C9DFF2;--signal:#DB5461;--signal-deep:#C33F4C}
body{font-family:"Instrument Sans",-apple-system,"Segoe UI",sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.s{width:13.333in;height:7.5in;position:relative;overflow:hidden;page-break-after:always;padding:.9in;display:flex;flex-direction:column}
.s:last-child{page-break-after:auto}
.dark{background:var(--slate-deep);color:#fff}
.light{background:var(--surface);color:var(--ink)}
.pap{background:var(--paper);color:var(--ink)}
h1{font-size:40pt;font-weight:700;line-height:1.08;letter-spacing:-.015em}
h2{font-size:30pt;font-weight:700;line-height:1.14;letter-spacing:-.01em;margin-bottom:.34in}
.sub{font-size:15pt;color:var(--mist-line);line-height:1.46;max-width:8in;margin-top:.3in}
.q{font-size:33pt;font-weight:700;line-height:1.16;letter-spacing:-.012em;max-width:9.2in}
.qb{font-size:15pt;color:var(--graphite);line-height:1.48;max-width:8.6in;margin-top:.34in}
.dot{width:.3in;height:.212in;background:var(--signal);
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.mark{position:absolute;opacity:.16;right:.75in;top:1.4in;width:3.5in}
.mark.sm{opacity:.12;width:2.7in;right:.8in;top:auto;bottom:.8in}
.logo{width:2.6in}
.logo svg,.mark svg{width:100%;height:auto;display:block}
.foot{position:absolute;left:.9in;bottom:.5in;font-size:9pt;color:var(--graphite)}
.steps{list-style:none;display:flex;flex-direction:column;gap:.17in}
.steps li{display:flex;gap:.2in;align-items:flex-start;font-size:13.5pt;line-height:1.36}
.steps .d{width:.17in;height:.12in;margin-top:.1in;flex:0 0 auto;background:var(--mist-line);
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.steps li.hi .d{background:var(--signal)}
.steps b{color:var(--ink)} .steps span{color:var(--graphite)}
.note{margin-top:.3in;background:var(--mist);border-radius:7px;padding:.26in .32in;
  font-size:12.5pt;line-height:1.42;color:var(--slate)}
.grid{display:grid;gap:.3in}
.card{background:var(--surface);border:1px solid var(--mist-line);border-radius:9px;padding:.28in}
.card .d{width:.17in;height:.12in;background:var(--signal);margin-bottom:.16in;
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.card h3{font-size:14pt;line-height:1.26;margin-bottom:.14in}
.card p{font-size:11.5pt;color:var(--graphite);line-height:1.42}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:.4in}
.col{border-radius:9px;padding:.32in;border:1px solid var(--mist-line)}
.col.a{background:var(--paper)} .col.b{background:var(--mist)}
.col .h{font-size:10pt;font-weight:700;letter-spacing:.09em;margin-bottom:.2in}
.col.a .h{color:var(--graphite)} .col.b .h{color:var(--signal-deep)}
.col ul{list-style:none} .col li{font-size:12.5pt;line-height:1.36;padding-left:.22in;position:relative;margin-bottom:.13in}
.col li:before{content:"";position:absolute;left:0;top:.09in;width:.1in;height:.07in;background:var(--signal);
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.svc{display:grid;gap:.44in;margin-top:.1in}
.svccol h3{font-size:13.5pt;line-height:1.24;margin-bottom:.07in}
.svccol .sub{font-size:10.5pt;color:var(--graphite);line-height:1.3;margin-bottom:.15in;min-height:.42in}
.svccol ul{list-style:none;border-top:1px solid var(--mist-line);padding-top:.17in}
.svccol li{font-size:12.5pt;line-height:1.3;color:var(--slate);padding-left:.24in;
  position:relative;margin-bottom:.145in}
.svccol li:before{content:"";position:absolute;left:0;top:.085in;width:.115in;height:.081in;
  background:var(--signal);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.svcnote{margin-top:auto;padding-top:.26in;max-width:10.4in}
.rung.dense{padding:.13in .3in;margin-bottom:.1in}
.rung.dense .n{flex:0 0 2.2in}
.rung{display:flex;align-items:center;gap:.26in;border:1px solid var(--mist-line);background:var(--paper);
  border-radius:7px;padding:.19in .3in;margin-bottom:.15in}
.rung.free{background:var(--mist);border-color:var(--signal);border-width:1.5px}
.rung .n{font-size:13.5pt;font-weight:700;flex:0 0 2.5in}
.rung .w{font-size:11.5pt;color:var(--graphite);flex:1;line-height:1.3}
.rung .p{font-size:12pt;color:var(--slate);flex:0 0 1.7in;text-align:right}
.rung.free .p{color:var(--signal-deep);font-weight:700}
.stats{display:grid;gap:.3in}
.stats.mid{margin-bottom:.3in}
.stat{background:var(--surface);border:1px solid var(--mist-line);border-radius:9px;padding:.3in}
.stat b{display:block;font-size:42pt;font-weight:700;color:var(--signal);line-height:1}
.stat span{display:block;margin-top:.16in;font-size:11pt;color:var(--graphite);line-height:1.34}
.team{display:grid;gap:.26in;margin-top:.1in}
.team.six{gap:.2in}
.team.six .who b{font-size:12.5pt;margin-top:.14in}
.team.six .who span{font-size:10pt}
.who{display:flex;flex-direction:column}
.who .ph{width:100%;aspect-ratio:1/1.18;border-radius:9px;overflow:hidden;background:var(--mist);
  border:1px solid var(--mist-line);display:flex;align-items:center;justify-content:center;
  flex-direction:column;gap:.1in}
.who .ph img{width:100%;height:100%;object-fit:cover;display:block}
.who .ph .d{width:.34in;height:.24in;background:var(--mist-line);
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.who .ph em{font-style:normal;font-size:9.5pt;color:var(--graphite)}
.who b{display:block;margin-top:.17in;font-size:13.5pt;line-height:1.2}
.who span{display:block;margin-top:.05in;font-size:11pt;color:var(--graphite);line-height:1.26}
.teamnote{margin-top:.3in;background:var(--paper);border:1px solid var(--mist-line);
  border-radius:7px;padding:.22in .3in;font-size:12.5pt;line-height:1.38;color:var(--slate)}
.rail{display:grid;gap:.5in;position:relative;margin-top:.12in}
.rail.mid{margin-bottom:.34in}
.rail:before{content:"";position:absolute;left:.2in;right:.2in;top:50%;height:1px;
  background:var(--mist-line)}
.stage{position:relative;background:var(--surface);border:1px solid var(--mist-line);
  border-radius:9px;padding:.3in}
.stage.us{background:var(--mist);border-color:var(--signal);border-width:1.5px}
.stage .who-tag{font-size:9.5pt;font-weight:700;letter-spacing:.1em;color:var(--graphite)}
.stage.us .who-tag{color:var(--signal-deep)}
.stage h3{font-size:14pt;line-height:1.22;margin:.14in 0 .13in}
.stage p{font-size:11.5pt;color:var(--graphite);line-height:1.38}
.mid{margin:auto 0;width:100%}
.cardnote{position:absolute;left:.9in;right:1.1in;bottom:.82in;font-size:12.5pt;
  line-height:1.4;color:var(--slate);font-style:italic}
.cta{font-size:12.5pt;font-weight:700;margin-top:auto}
.small{font-size:12.5pt;color:var(--slate);line-height:1.4;margin-top:.26in}
`;

const S = {};
S.title = d => `<div class="s dark"><div class="logo">${LOGO_LIGHT}</div>
  <div class="mark">${MARK_LIGHT}</div>
  <div style="margin-top:auto"><div class="dot" style="margin-bottom:.3in"></div>
  <h1>${nl(d.title)}</h1>${d.sub?`<p class="sub">${esc(d.sub)}</p>`:''}</div></div>`;

S.quote = d => `<div class="s pap"><div style="margin:auto 0">
  <p class="q">${nl(d.title)}</p>${d.body?`<p class="qb">${esc(d.body)}</p>`:''}</div>
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.cards = d => `<div class="s pap"${d.note?' style="padding-bottom:1.3in"':''}><h2>${nl(d.title)}</h2>
  <div class="grid mid" style="grid-template-columns:repeat(${d.cols||2},1fr)">
  ${d.items.map(c=>`<div class="card"><div class="d"></div><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('')}
  </div>${d.note?`<p class="cardnote">${esc(d.note)}</p>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.steps = d => `<div class="s light"><h2>${nl(d.title)}</h2>
  <ul class="steps">${d.items.map((it,i)=>`<li class="${i===d.hi?'hi':''}"><span class="d"></span>
  <div><b>${esc(it[0])}</b> <span>${esc(it[1])}</span></div></li>`).join('')}</ul>
  ${d.note?`<div class="note">${esc(d.note)}</div>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.statement = d => `<div class="s dark"><div class="mark sm">${MARK_LIGHT}</div>
  <div style="margin:auto 0;max-width:10in"><div class="dot" style="margin-bottom:.3in"></div>
  <h1 style="font-size:35pt">${nl(d.title)}</h1>
  ${d.body?`<p class="sub">${esc(d.body)}</p>`:''}</div></div>`;

S.compare = d => `<div class="s light"><h2>${nl(d.title)}</h2>
  <div class="cols">${[['a',d.left],['b',d.right]].map(([k,c])=>`<div class="col ${k}">
  <div class="h">${esc(c.head)}</div><ul>${c.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>
  ${d.note?`<p class="small"><i>${esc(d.note)}</i></p>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.ladder = d => `<div class="s light"><h2>${nl(d.title)}</h2>
  ${d.items.map(r=>`<div class="rung ${r[3]==='free'?'free':''}${d.items.length>4?' dense':''}">
  <div class="n">${esc(r[0])}</div><div class="w">${esc(r[1])}</div><div class="p">${esc(r[2])}</div></div>`).join('')}
  ${d.note?`<p class="small">${esc(d.note)}</p>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.stats = d => `<div class="s pap"><h2>${nl(d.title)}</h2>
  <div class="stats mid" style="grid-template-columns:repeat(${d.items.length},1fr)">${d.items.map(i=>`<div class="stat"><b>${esc(i[0])}</b><span>${esc(i[1])}</span></div>`).join('')}</div>
  ${d.note?`<p class="small" style="max-width:9in">${esc(d.note)}</p>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.team = d => `<div class="s light"><h2 style="margin-bottom:${d.sub?'.16in':'.34in'}">${nl(d.title)}</h2>
  ${d.sub?`<p style="font-size:13.5pt;color:var(--graphite);line-height:1.4;max-width:9.4in;margin-bottom:.3in">${esc(d.sub)}</p>`:''}
  <div class="team${d.items.length>5?' six':''}" style="grid-template-columns:repeat(${d.items.length},1fr)">
  ${d.items.map(m=>{const src=m[2]?photo(m[2]):null;return `<div class="who">
  <div class="ph">${src?`<img src="${src}" alt="">`:`<span class="d"></span><em>photo to come</em>`}</div>
  <b>${esc(m[0])}</b><span>${esc(m[1])}</span></div>`;}).join('')}
  </div>${d.note?`<div class="teamnote">${esc(d.note)}</div>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.svc = d => `<div class="s light"><h2>${nl(d.title)}</h2>
  <div class="svc" style="grid-template-columns:repeat(${d.cols.length},1fr)">
  ${d.cols.map(c=>`<div class="svccol"><h3>${esc(c.head)}</h3>
  ${c.sub?`<p class="sub">${esc(c.sub)}</p>`:''}
  <ul>${c.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
  </div>
  ${d.note?`<p class="small svcnote"><i>${esc(d.note)}</i></p>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.rail = d => `<div class="s pap"><h2>${nl(d.title)}</h2>
  <div class="rail mid" style="grid-template-columns:repeat(${d.items.length},1fr)">
  ${d.items.map(it=>`<div class="stage ${it[2]==='us'?'us':''}">
  <div class="who-tag">${esc(it[3]||(it[2]==='us'?'US':it[2]==='both'?'BOTH':'YOU'))}</div>
  <h3>${esc(it[0])}</h3><p>${esc(it[1])}</p></div>`).join('')}
  </div>${d.note?`<p class="small" style="max-width:10in">${esc(d.note)}</p>`:''}
  ${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}</div>`;

S.close = d => `<div class="s dark"><div class="mark" style="top:2in">${MARK_LIGHT}</div>
  <div style="margin:auto 0;max-width:8.4in"><div class="dot" style="margin-bottom:.3in"></div>
  <h1 style="font-size:36pt">${nl(d.title)}</h1><p class="sub">${esc(d.body)}</p>
  <p style="margin-top:.5in;font-size:13pt;font-weight:700">info@tessaractsystems.com &nbsp;·&nbsp; tessaractsystems.com</p>
  </div></div>`;

function renderHTML(spec) {
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(spec.title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
${spec.slides.map(d=>S[d.t](d)).join('\n')}
</body></html>`;
}
module.exports = { renderHTML };
