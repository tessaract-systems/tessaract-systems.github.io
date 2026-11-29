// One-pager: a single US Letter page, HTML -> Chrome -> PDF.
//
// Built from research (sales-assets/one-pager-research.md), so the layout is
// opinionated:
//   - the headline is the buyer's problem in their words, not our name
//   - exactly ONE call to action, and it is the second-loudest thing on the page
//   - a "who asks what" strip, because a one-pager is read by the people the
//     champion forwards it to, and the daily user or the compliance voice can
//     kill a deal quietly
//   - body text no smaller than ~9pt: these get opened on phones
//   - only vector shapes and flat fills. Apple's PDF renderer (iOS Files,
//     Preview, Mail) paints blur as grey slabs and masks as stitching.
//
// Two layouts share one header, footer and measuring:
//   customer page  (pains / build / asks / side)   -> the specs for buyers
//   partner card   (bands / how)                   -> `bands` in the spec: one row per
//                  industry, for someone deciding WHO to introduce, not what to buy
//
// Spec shape:
//   { out, title, stamp?, eyebrow, headline, promise,
//     pains:{head,items:[[quote,line]]},
//     build:{head,cols?,panels:[{tag?,name,line?,items?[],numbered?}]},
//     asks:{head,items:[[who,html]]},
//     side:[{cta:true,head,big,body} | {head,items:[...],note?}],
//     foot }
//   partner card: { ..., bands:[{name,who,timing,hear[],ask[],skip[]}], how:{head,big,body}, foot }
const { MARK, markSymbol, stack, fontFaceCss, esc } = require('./web.js');

// <b>/<i> pass through: a one-pager is scanned in seconds and the bold is how.
const rich = t => esc(t).replace(/&lt;(\/?)(b|i)&gt;/g, '<$1$2>');

const CSS = `
@page{size:8.5in 11in;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#1E292E;--slate-deep:#2A373D;--slate:#394951;--graphite:#686963;--paper:#FAFAFA;
--mist:#E3F2FD;--mist-line:#C9DFF2;--signal:#DB5461;--signal-deep:#C33F4C;--signal-soft:#EE7F89;
--rule:rgba(57,73,81,.16)}
html,body{background:#fff}
body{font-family:"Instrument Sans",-apple-system,"Segoe UI",sans-serif;color:var(--ink);
-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-font-smoothing:antialiased}
.page{width:8.5in;height:11in;position:relative;overflow:hidden;display:flex;flex-direction:column;background:#fff}

.hd{flex:0 0 auto;position:relative;overflow:hidden;background:var(--slate-deep);color:#fff;
  padding:.3in .55in .3in;--bg:#2A373D;--mk:#fff;--mkbg:#2A373D}
.brandrow{display:flex;align-items:center;justify-content:space-between;position:relative;z-index:2}
.brand{display:flex;align-items:center;gap:.12in}
.brand .mk{width:.4in;height:auto;display:block;color:#fff}
.brand b{font-family:Traceform,"Instrument Sans",sans-serif;font-weight:400;font-size:11.5pt;
  letter-spacing:.34em;text-transform:uppercase;padding-top:.03in}
.stamp{font-size:6.8pt;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--signal-soft);
  border:1px solid var(--signal-soft);border-radius:999px;padding:.045in .13in;max-width:3.1in;text-align:center;line-height:1.3}
.eb{position:relative;z-index:2;margin-top:.24in;font-size:8pt;font-weight:700;letter-spacing:.16em;
  text-transform:uppercase;color:var(--mist-line)}
h1{position:relative;z-index:2;margin-top:.09in;max-width:5.05in;font-size:22.5pt;line-height:1.1;font-weight:700;
  letter-spacing:-.022em;word-spacing:.05em}
.pr{position:relative;z-index:2;margin-top:.12in;max-width:5.25in;font-size:10.4pt;line-height:1.45;color:var(--mist-line)}
.hd .stack{position:absolute;right:.32in;top:.7in;width:2.05in;height:auto;z-index:1;overflow:visible}

.main{flex:1 1 auto;min-height:0;overflow:hidden;padding:.26in .55in .1in}
.cols{display:grid;grid-template-columns:1fr 2.6in;column-gap:.32in;align-items:start}
h2{display:flex;align-items:center;gap:.09in;margin-bottom:.12in;font-size:8.2pt;font-weight:700;
  letter-spacing:.15em;text-transform:uppercase;color:var(--signal-deep)}
h2::before{content:"";flex:none;width:.1in;height:.07in;background:var(--signal);
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.sec{margin-bottom:.18in}

.pains{list-style:none}
.pains li{margin-bottom:.075in}
.pains b{display:block;font-size:10pt;line-height:1.3;color:var(--ink);letter-spacing:-.005em}
.pains span{display:block;margin-top:.025in;font-size:9.2pt;line-height:1.38;color:var(--graphite)}

.panels{display:grid;gap:.13in}
.panel{border:1px solid var(--mist-line);border-radius:10px;padding:.14in .17in .1in;background:var(--paper)}
.panel .tag{font-size:6.8pt;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--graphite);line-height:1.3}
.panel h3{margin:.04in 0 .09in;font-size:11.5pt;line-height:1.15;font-weight:700;letter-spacing:-.012em}
.panel p.line{margin-bottom:.07in;font-size:9pt;line-height:1.4;color:var(--graphite)}
.panel ul,.panel ol{list-style:none;counter-reset:n}
.panel li{position:relative;padding-left:.18in;margin-bottom:.055in;font-size:8.9pt;line-height:1.36;color:var(--slate)}
.panel ul li::before{content:"";position:absolute;left:0;top:.052in;width:.09in;height:.063in;background:var(--signal);
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.panel ol li{counter-increment:n;padding-left:.24in}
.panel ol li::before{content:counter(n);position:absolute;left:0;top:.005in;font-size:8pt;font-weight:700;color:var(--signal-deep)}
.panel li b{color:var(--ink)}

.asks{list-style:none}
.asks li{margin-bottom:.07in}
.asks .who{display:block;margin-bottom:.02in;font-size:7.6pt;font-weight:700;letter-spacing:.13em;
  text-transform:uppercase;color:var(--graphite)}
.asks .a{font-size:9.2pt;line-height:1.4;color:var(--slate)}
.asks .a b{color:var(--ink)}

.cta{border:1.5px solid var(--signal);background:var(--mist);border-radius:12px;padding:.19in .2in .17in;margin-bottom:.2in}
.cta h3{font-size:7.8pt;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:var(--signal-deep)}
.cta .big{margin-top:.07in;font-size:13.8pt;line-height:1.2;font-weight:700;letter-spacing:-.015em;color:var(--ink)}
.cta p{margin-top:.09in;font-size:8.9pt;line-height:1.42;color:var(--slate-deep)}
.cta p b{color:var(--ink)}
.cta .ct{margin-top:.12in;padding-top:.1in;border-top:1px solid var(--mist-line);font-size:9.2pt;font-weight:700;line-height:1.4}

.cols.one{display:block}
.band{display:grid;grid-template-columns:1.5in 1fr 2.5in;column-gap:.2in;border:1px solid var(--mist-line);
  border-radius:12px;background:var(--paper);padding:.12in .18in .06in;margin-bottom:.09in}
.band h3{font-size:13pt;line-height:1.15;font-weight:700;letter-spacing:-.012em}
.band .meta{margin-top:.07in;font-size:8.6pt;line-height:1.4;color:var(--graphite)}
.band .tm{margin-top:.02in;font-size:8.4pt;line-height:1.38;color:var(--slate)}
.band h4{margin-bottom:.07in;font-size:7.2pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--graphite)}
.band .tm b{color:var(--signal-deep)}
.band ul{list-style:none}
.band .hear li{position:relative;padding-left:.17in;margin-bottom:.055in;font-size:9.3pt;line-height:1.35;font-weight:600;color:var(--ink)}
.band .hear li::before{content:"";position:absolute;left:0;top:.052in;width:.09in;height:.063in;background:var(--signal);
  clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.band .q{background:var(--mist);border-radius:9px;padding:.08in .13in .04in;margin-bottom:.08in}
.band .q p{margin-bottom:.05in;font-size:9pt;line-height:1.36;font-weight:600;color:var(--ink)}
.band .skip li{position:relative;padding-left:.15in;margin-bottom:.04in;font-size:8.6pt;line-height:1.36;color:var(--slate)}
.band .skip li::before{content:"";position:absolute;left:0;top:.074in;width:.08in;height:1px;background:var(--graphite)}
.cta.wide{display:grid;grid-template-columns:1fr 2.05in;column-gap:.3in;align-items:center;margin:.02in 0 0;padding:.13in .22in}
.cta.wide .big{margin-top:.05in}
.cta.wide .ct{margin:0;padding:0 0 0 .22in;border-top:0;border-left:1px solid var(--mist-line);font-size:9.2pt;font-weight:700;line-height:1.5}
.blk{margin-bottom:.2in}
.blk ul{list-style:none}
.blk li{position:relative;padding-left:.15in;margin-bottom:.065in;font-size:8.9pt;line-height:1.38;color:var(--slate)}
.blk li::before{content:"";position:absolute;left:0;top:.078in;width:.08in;height:1px;background:var(--graphite)}
.blk li b{color:var(--ink)}
.blk .note{margin-top:.07in;font-size:8.6pt;font-weight:600;line-height:1.38;color:var(--ink)}

.ft{flex:0 0 auto;background:var(--paper);border-top:1px solid var(--rule);padding:.11in .55in .13in;
  display:flex;justify-content:space-between;align-items:flex-end;gap:.3in}
.ft .nda{max-width:4.95in;font-size:8pt;line-height:1.42;color:var(--graphite)}
.ft .nda b{color:var(--ink)}
.ft .c{font-size:9pt;font-weight:700;text-align:right;line-height:1.45}
`;

// Measures itself. A one-pager that overflows is clipped silently by the flex
// layout, so the page reports how much room is left (negative = clipped) and
// page.js refuses to ship one that is.
const MEASURE = `<script>
document.fonts.ready.then(function(){
  var m=document.querySelector('.main'),c=document.querySelector('.cols'),cs=getComputedStyle(m);
  var avail=m.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  document.documentElement.setAttribute('data-free',((avail-c.getBoundingClientRect().height)/96).toFixed(2));
});
</script>`;

const FIT = process.env.FITCHECK
  ? '.page{height:auto!important;min-height:11in;outline:2px dashed #DB5461}' +
    '.page:after{content:"11in ends here";position:absolute;top:11in;left:0;right:0;' +
    'border-top:2px solid #DB5461;font-size:9pt;color:#DB5461;padding-top:2px}'
  : '';

function panels(b) {
  const n = b.panels.length, cols = b.cols || (n >= 2 ? 2 : 1);
  return `<div class="panels" style="grid-template-columns:repeat(${cols},1fr)">${b.panels.map(p =>
    `<div class="panel">${p.tag ? `<div class="tag">${esc(p.tag)}</div>` : ''}<h3>${esc(p.name)}</h3>
      ${p.line ? `<p class="line">${rich(p.line)}</p>` : ''}
      ${p.items ? `<${p.numbered ? 'ol' : 'ul'}>${p.items.map(i => `<li>${rich(i)}</li>`).join('')}</${p.numbered ? 'ol' : 'ul'}>` : ''}
    </div>`).join('')}</div>`;
}

function side(blocks) {
  return blocks.map(b => b.cta
    ? `<div class="cta"><h3>${esc(b.head)}</h3><p class="big">${rich(b.big)}</p><p>${rich(b.body)}</p>
       <p class="ct">info@tessaractsystems.com<br>tessaractsystems.com/contact</p></div>`
    : `<div class="blk"><h2>${esc(b.head)}</h2><ul>${b.items.map(i => `<li>${rich(i)}</li>`).join('')}</ul>
       ${b.note ? `<p class="note">${rich(b.note)}</p>` : ''}</div>`).join('');
}

function bandHTML(b) {
  return `<section class="band">
    <div><h3>${esc(b.name)}</h3><p class="meta">${rich(b.who)}</p></div>
    <div class="hear"><h4>You will hear</h4><ul>${b.hear.map(i => `<li>${rich(i)}</li>`).join('')}</ul>
      ${b.timing ? `<p class="tm"><b>Best moment:</b> ${rich(b.timing)}</p>` : ''}</div>
    <div><div class="q"><h4>Ask</h4>${b.ask.map(i => `<p>${rich(i)}</p>`).join('')}</div>
      <div class="skip"><h4>Skip if</h4><ul>${b.skip.map(i => `<li>${rich(i)}</li>`).join('')}</ul></div></div>
  </section>`;
}

function mainHTML(d) {
  if (d.bands) {
    return `<div class="cols one">${d.bands.map(bandHTML).join('')}
      <div class="cta wide"><div><h3>${esc(d.how.head)}</h3><p class="big">${rich(d.how.big)}</p><p>${rich(d.how.body)}</p></div>
      <p class="ct">info@tessaractsystems.com<br>tessaractsystems.com/contact</p></div></div>`;
  }
  return `<div class="cols">
    <div>
      <section class="sec"><h2>${esc(d.pains.head)}</h2>
        <ul class="pains">${d.pains.items.map(p => `<li><b>${rich(p[0])}</b><span>${rich(p[1])}</span></li>`).join('')}</ul></section>
      <section class="sec"><h2>${esc(d.build.head)}</h2>${panels(d.build)}</section>
      <section class="sec"><h2>${esc(d.asks.head)}</h2>
        <ul class="asks">${d.asks.items.map(a => `<li><span class="who">${esc(a[0])}</span><span class="a">${rich(a[1])}</span></li>`).join('')}</ul></section>
    </div>
    <aside>${side(d.side)}</aside>
  </div>`;
}

function renderOnePager(d) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(d.title)}</title>
<style>${fontFaceCss()}${CSS}${FIT}</style></head><body>
${markSymbol()}
<div class="page">
  <header class="hd">
    <div class="brandrow"><div class="brand">${MARK}<b>Tessaract</b></div>${d.stamp ? `<div class="stamp">${esc(d.stamp)}</div>` : ''}</div>
    <div class="eb">${esc(d.eyebrow)}</div>
    <h1>${rich(d.headline)}</h1>
    <p class="pr">${rich(d.promise)}</p>
    ${stack('')}
  </header>
  <main class="main">${mainHTML(d)}</main>
  <footer class="ft"><p class="nda">${rich(d.foot)}</p><p class="c">info@tessaractsystems.com<br>tessaractsystems.com</p></footer>
</div>
${MEASURE}
</body></html>`;
}
module.exports = { renderOnePager };
