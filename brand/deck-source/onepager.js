// One-pager: a single Letter page, brand-styled, HTML -> Chrome -> PDF.
// Same palette and motif as the decks and the site. Everything a spec puts in
// has to fit one page -- the renderer does not paginate, it just overflows, so
// page.js checks the page count after printing and complains.
const fs = require('fs');
const ROOT = '/Users/mujahidniaz/Documents/Tessaract Systems';
const svg = p => fs.readFileSync(ROOT + '/' + p, 'utf8')
  .replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '').trim();
const LOGO_LIGHT = svg('brand/tessaract-logo-light.svg');
const MARK_LIGHT = svg('brand/tessaract-mark-light.svg');
const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// <b>…</b> is allowed through, because a one-pager is read by eye in ten
// seconds and the bold is how it gets read in ten seconds.
const rich = t => esc(t).replace(/&lt;b&gt;/g,'<b>').replace(/&lt;\/b&gt;/g,'</b>')
                        .replace(/&lt;i&gt;/g,'<i>').replace(/&lt;\/i&gt;/g,'</i>');

const CSS = `
@page { size: 8.5in 11in; margin: 0; }
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#1E292E;--slate-deep:#2A373D;--slate:#394951;--graphite:#686963;
--paper:#FAFAFA;--surface:#FFFFFF;--mist:#E3F2FD;--mist-line:#C9DFF2;
--signal:#DB5461;--signal-deep:#C33F4C;--rule:rgba(57,73,81,.16)}
body{font-family:"Instrument Sans",-apple-system,"Segoe UI",sans-serif;
-webkit-print-color-adjust:exact;print-color-adjust:exact;color:var(--ink)}
.page{width:8.5in;height:11in;position:relative;overflow:hidden;display:flex;flex-direction:column}

.hd{flex:0 0 auto;background:var(--slate-deep);color:#fff;padding:.3in .55in .28in;position:relative;overflow:hidden}
.hd .mark{position:absolute;right:-.35in;top:-.3in;width:2.3in;opacity:.13}
.hd .mark svg{width:100%;height:auto;display:block}
.hd .logo{width:1.3in} .hd .logo svg{width:100%;height:auto;display:block}
.hd .eb{margin-top:.17in;font-size:7.5pt;font-weight:700;letter-spacing:.14em;
  text-transform:uppercase;color:var(--mist-line)}
.hd h1{margin-top:.06in;font-size:18.5pt;font-weight:700;line-height:1.14;letter-spacing:-.012em;max-width:6.6in}
.hd .pr{margin-top:.11in;font-size:9pt;line-height:1.42;color:var(--mist-line);max-width:6.5in}

.body{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:1fr .66fr;gap:.28in;padding:.22in .55in .02in}
h2{font-size:8pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--signal-deep);margin-bottom:.12in}
.sec{margin-bottom:.15in}
.pain{list-style:none}
.pain li{font-size:8.5pt;line-height:1.36;margin-bottom:.085in;padding-left:.2in;position:relative;color:var(--slate)}
.pain li:before{content:"";position:absolute;left:0;top:.055in;width:.09in;height:.064in;
  background:var(--signal);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.pain b{color:var(--ink)}
.steps{list-style:none;counter-reset:s}
.steps li{counter-increment:s;font-size:8.5pt;line-height:1.38;margin-bottom:.095in;
  padding-left:.3in;position:relative;color:var(--graphite)}
.steps li:before{content:counter(s);position:absolute;left:0;top:.005in;width:.19in;height:.19in;
  border-radius:50%;background:var(--mist);color:var(--signal-deep);font-size:7pt;font-weight:700;
  display:flex;align-items:center;justify-content:center}
.steps b{color:var(--ink)}
.human{list-style:none}
.human li{font-size:8pt;line-height:1.36;margin-bottom:.07in;padding-left:.17in;position:relative;color:var(--graphite)}
.human li:before{content:"";position:absolute;left:0;top:.072in;width:.08in;height:1px;background:var(--graphite)}
.human b{color:var(--ink)}

.box{border:1px solid var(--mist-line);border-radius:7px;padding:.16in .19in;margin-bottom:.11in;background:var(--paper)}
.box.free{background:var(--mist);border-color:var(--signal);border-left-width:2.5px}
.box h3{font-size:7.5pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--signal-deep);margin-bottom:.09in}
.box .big{font-size:10.5pt;font-weight:700;line-height:1.24;margin-bottom:.09in}
.box p{font-size:7.5pt;line-height:1.4;color:var(--slate)}
.box.free p{color:var(--slate-deep)}
.box.plain h3{color:var(--graphite)}

.ladder{flex:0 0 auto;padding:0 .55in .16in}
.ladder table{width:100%;border-collapse:collapse}
.ladder th{font-size:7pt;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:var(--graphite);text-align:left;padding:0 .1in .07in 0;border-bottom:1px solid var(--rule)}
.ladder td{font-size:8pt;line-height:1.32;padding:.06in .1in .06in 0;
  border-bottom:1px solid var(--rule);color:var(--graphite);vertical-align:top}
.ladder td:first-child{font-weight:700;color:var(--ink);width:1.2in}
.ladder td:last-child{text-align:right;color:var(--slate);font-weight:600;width:1.18in}
.ladder td:nth-child(3){width:1.02in}
.ladder tr.free td{color:var(--slate-deep)}
.ladder tr.free td:last-child{color:var(--signal-deep);font-weight:700}

.ft{flex:0 0 auto;background:var(--paper);border-top:1px solid var(--rule);padding:.14in .55in .15in;
  display:flex;justify-content:space-between;align-items:flex-end;gap:.3in}
.ft .nda{font-size:7pt;line-height:1.4;color:var(--graphite);max-width:4.7in}
.ft .c{font-size:8.5pt;font-weight:700;color:var(--ink);text-align:right;line-height:1.45}
`;

const FIT = process.env.FITCHECK
  ? '.page{height:auto!important;min-height:11in;outline:2px dashed #DB5461}' +
    '.page:after{content:"11in ends here";position:absolute;top:11in;left:0;right:0;' +
    'border-top:2px solid #DB5461;font-size:9pt;color:#DB5461;padding-top:2px}'
  : '';

function renderOnePager(d) {
  const side = (d.sidebar || []).map(b => `<div class="box ${b.free ? 'free' : 'plain'}">
    <h3>${esc(b.head)}</h3>
    ${b.big ? `<p class="big">${rich(b.big)}</p>` : ''}
    <p>${rich(b.body)}</p></div>`).join('');

  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(d.title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}${FIT}</style></head><body>
<div class="page">
  <div class="hd">
    <div class="mark">${MARK_LIGHT}</div>
    <div class="logo">${LOGO_LIGHT}</div>
    <div class="eb">${esc(d.eyebrow)}</div>
    <h1>${rich(d.headline)}</h1>
    <p class="pr">${rich(d.promise)}</p>
  </div>

  <div class="body">
    <div>
      <div class="sec"><h2>${esc(d.painsHead || 'If two of these are true, we should talk')}</h2>
        <ul class="pain">${d.pains.map(p => `<li><b>${rich(p[0])}</b> ${rich(p[1])}</li>`).join('')}</ul></div>
      <div class="sec"><h2>${esc(d.stepsHead || 'What we do')}</h2>
        <ol class="steps">${d.steps.map(s => `<li><b>${rich(s[0])}</b> ${rich(s[1])}</li>`).join('')}</ol></div>
      <div class="sec"><h2>${esc(d.humanHead || 'What a person still does')}</h2>
        <ul class="human">${d.human.map(h => `<li>${rich(h)}</li>`).join('')}</ul></div>
    </div>
    <div>${side}</div>
  </div>

  <div class="ladder">
    <table><thead><tr><th>${esc(d.ladderHead || 'How it runs')}</th><th>What happens</th><th>When</th><th>Price</th></tr></thead>
    <tbody>${d.ladder.map(r => `<tr class="${r[4] ? 'free' : ''}">
      <td>${esc(r[0])}</td><td>${rich(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}
    </tbody></table>
  </div>

  <div class="ft">
    <p class="nda">${rich(d.foot)}</p>
    <p class="c">info@tessaractsystems.com<br>tessaractsystems.com</p>
  </div>
</div>
</body></html>`;
}
module.exports = { renderOnePager };
