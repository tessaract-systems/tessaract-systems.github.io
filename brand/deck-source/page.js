// Builds one-pager specs into PDFs and refuses to ship a bad one.
//
//   node page.js <spec.js>... --out DIR [--preview DIR]
//
// For each spec: render HTML, have Chrome measure the room left on the page,
// print to PDF, then confirm it is exactly one US Letter page. A "one-pager"
// that clips or runs to two pages is a bug, and the flex layout clips
// silently, so the measurement is what catches it.
//
// --preview DIR also writes a PNG of each PDF drawn by macOS's own PDF engine
// (the one iOS Files, Preview and Mail use), which is the renderer that broke
// the decks on a phone while Chrome looked fine.
const fs = require('fs'), path = require('path'), os = require('os');
const { spawnSync } = require('child_process');
const { renderOnePager } = require('./onepager.js');

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const outDir = path.resolve(flag('--out') || process.cwd());
const prevDir = flag('--preview') ? path.resolve(flag('--preview')) : null;
const specs = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--out' && argv[i - 1] !== '--preview');
if (!specs.length) { console.error('usage: node page.js <spec.js>... --out DIR [--preview DIR]'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
if (prevDir) fs.mkdirSync(prevDir, { recursive: true });

const chrome = args => spawnSync(CHROME, ['--headless=new', '--disable-gpu', ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
let failed = 0;

for (const f of specs) {
  const spec = require(path.resolve(f));
  const name = spec.out.replace(/\.pdf$/i, '');
  const tmp = path.join(os.tmpdir(), 'onepager-' + name + '-' + process.pid + '.html');
  fs.writeFileSync(tmp, renderOnePager(spec));
  const url = 'file://' + tmp;
  try {
    const dom = chrome(['--virtual-time-budget=8000', '--dump-dom', url]).stdout || '';
    const m = dom.match(/data-free="(-?[\d.]+)"/);
    const free = m ? parseFloat(m[1]) : NaN;

    const pdf = path.join(outDir, name + '.pdf');
    chrome(['--no-pdf-header-footer', '--print-to-pdf=' + pdf, '--virtual-time-budget=15000', url]);
    const buf = fs.readFileSync(pdf).toString('latin1');
    const pages = (buf.match(/\/Type \/Page\b/g) || []).length;
    const box = (buf.match(/\/MediaBox\s*\[([^\]]*)\]/) || [])[1];

    const problems = [];
    if (isNaN(free)) problems.push('could not measure the page');
    else if (free < 0.02) problems.push('CONTENT IS CLIPPED: ' + Math.abs(free).toFixed(2) + 'in too much');
    if (pages !== 1) problems.push(pages + ' pages, not 1');
    if (box && box.trim() !== '0 0 612 792') problems.push('page size ' + box + ', not US Letter');
    if (buf.includes('/Users/')) problems.push('a local file path is embedded in the PDF');

    let note = '';
    if (!isNaN(free) && free > 1.0) note = '  (' + free.toFixed(2) + 'in empty: room for more, or tighten the layout)';
    if (prevDir && !problems.length) {
      spawnSync('sips', ['-s', 'format', 'png', pdf, '--out', path.join(prevDir, name + '.png')]);
    }
    console.log((problems.length ? 'FAIL ' : 'ok   ') + name + '.pdf  ' + pages + ' page, room left ' +
      (isNaN(free) ? '?' : free.toFixed(2) + 'in') + (problems.length ? '  <- ' + problems.join('; ') : note));
    if (problems.length) failed++;
  } finally { try { fs.unlinkSync(tmp); } catch (e) {} }
}
process.exit(failed ? 1 : 0);
