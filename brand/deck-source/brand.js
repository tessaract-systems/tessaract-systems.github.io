// Tessaract Systems deck system. Palette and motif taken from css/styles.css.
const fs = require('fs');
const ROOT = '/Users/mujahidniaz/Documents/Tessaract Systems';

const T = {
  ink: '1E292E', slateDeep: '2A373D', slate: '394951', graphite: '686963',
  paper: 'FAFAFA', surface: 'FFFFFF', mist: 'E3F2FD', mistLine: 'C9DFF2',
  signal: 'DB5461', signalDeep: 'C33F4C',
};

const THEME = {
  name: 'Tessaract Systems',
  headFontFace: 'Arial', bodyFontFace: 'Arial',
  colors: {
    dk1: T.ink, lt1: T.surface, dk2: T.slate, lt2: T.paper,
    accent1: T.signal, accent2: T.slateDeep, accent3: T.mist,
    accent4: T.graphite, accent5: T.mistLine, accent6: T.signalDeep,
    hlink: T.signal, folHlink: T.signalDeep,
  },
};

const exists = p => fs.existsSync(ROOT + '/' + p);
const img = p => fs.readFileSync(ROOT + '/' + p).toString('base64');
const LOGO_DARK  = 'image/png;base64,' + img('brand/png/tessaract-logo@2000w.png');
const LOGO_LIGHT = 'image/png;base64,' + img('brand/png/tessaract-logo-light@2000w.png');
const MARK_DARK  = 'image/png;base64,' + img('brand/png/tessaract-mark@1024w.png');
const MARK_LIGHT = 'image/png;base64,' + img('brand/png/tessaract-mark-light@1024w.png');

const W = 13.333, H = 7.5, M = 0.9;   // LAYOUT_WIDE, generous margins

// The brand motif: a flattened diamond at the mark's own root-2 camera ratio.
// Repeated small, never as a stripe or bar.
function diamond(slide, x, y, w, color, opts) {
  const o = opts || {};
  slide.addShape('diamond', {
    x, y, w, h: w / 1.4142136, fill: { color },
    line: o.line || { type: 'none' },
    objectName: o.name || 'motif',
    ...(o.rest || {}),
  });
}

function footer(slide, dark, label) {
  slide.addText(label || 'Tessaract Systems', {
    x: M, y: H - 0.62, w: 6, h: 0.3, isTextBox: true, margin: 0,
    fontSize: 10, color: dark ? T.graphite : T.graphite, align: 'left',
    objectName: 'footer',
  });
}

module.exports = { T, THEME, LOGO_DARK, LOGO_LIGHT, MARK_DARK, MARK_LIGHT, W, H, M, diamond, footer, ROOT, exists, img };
