const pptxgen = require('pptxgenjs');
const { applyTheme } = require('/Users/mujahidniaz/.claude/skills/synced/abc12c3a-312f-4025-9bac-bccfee4b8aaf_1ce4062f-5ff8-4e37-afdb-b53b71434a58/pptx/scripts/apply_theme.js');
const B = require('./brand.js');
const { T, THEME, LOGO_LIGHT, MARK_LIGHT, MARK_DARK, W, H, M, diamond } = B;

// ---------------------------------------------------------------- renderers
const R = {};

R.title = (s, d, P) => {
  s.background = { color: T.slateDeep };
  s.addImage({ data: LOGO_LIGHT, x: M, y: 0.75, w: 2.6, h: 1.51, objectName: 'logo' });
  s.addImage({ data: MARK_LIGHT, x: W - 4.3, y: 1.5, w: 3.4, h: 3.27,
               transparency: 82, objectName: 'mark-ghost' });
  s.addText(d.title, { x: M, y: 3.0, w: 8.4, h: 2.0, isTextBox: true, margin: 0,
    fontSize: 40, bold: true, color: 'FFFFFF', lineSpacingMultiple: 1.06 });
  if (d.sub) s.addText(d.sub, { x: M, y: 5.1, w: 7.6, h: 1.0, isTextBox: true, margin: 0,
    fontSize: 16, color: T.mistLine, lineSpacingMultiple: 1.3 });
  diamond(s, M, H - 0.95, 0.3, T.signal);
};

R.quote = (s, d) => {
  s.background = { color: T.paper };
  s.addText(d.title, { x: M, y: 1.5, w: W - 2 * M - 1.4, h: 2.4, isTextBox: true, margin: 0,
    fontSize: 34, bold: true, color: T.ink, lineSpacingMultiple: 1.12 });
  if (d.body) s.addText(d.body, { x: M, y: 4.15, w: 8.6, h: 1.6, isTextBox: true, margin: 0,
    fontSize: 16, color: T.graphite, lineSpacingMultiple: 1.42 });
  diamond(s, W - 2.5, 1.65, 1.5, T.mist);
  diamond(s, W - 2.2, 2.05, 0.9, T.signal);
  B.footer(s, false, d.foot);
};

R.steps = (s, d) => {
  s.background = { color: T.surface };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  const items = d.items, n = items.length;
  const colH = 0.62, top = 2.05;
  items.forEach((it, i) => {
    const y = top + i * colH;
    diamond(s, M + 0.04, y + 0.14, 0.22, i === d.hi ? T.signal : T.mistLine, { name: 'step-dot' });
    s.addText([{ text: it[0] + '  ', options: { bold: true, color: T.ink } },
               { text: it[1], options: { color: T.graphite } }],
      { x: M + 0.45, y, w: W - 2 * M - 0.5, h: colH, isTextBox: true, margin: 0,
        fontSize: 14, lineSpacingMultiple: 1.25, valign: 'top' });
  });
  if (d.note) {
    const ny = top + n * colH + 0.22;
    s.addShape('roundRect', { x: M, y: ny, w: W - 2 * M, h: H - ny - 0.95,
      fill: { color: T.mist }, line: { type: 'none' }, rectRadius: 0.06, objectName: 'note' });
    s.addText(d.note, { x: M + 0.35, y: ny + 0.22, w: W - 2 * M - 0.7, h: H - ny - 1.35,
      isTextBox: true, margin: 0, fontSize: 13.5, color: T.slate, lineSpacingMultiple: 1.32 });
  }
  B.footer(s, false, d.foot);
};

R.cards = (s, d) => {
  s.background = { color: T.paper };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  const cards = d.items, cols = d.cols || 2;
  const gap = 0.36, cw = (W - 2 * M - gap * (cols - 1)) / cols;
  const rows = Math.ceil(cards.length / cols);
  const ch = rows === 1 ? (d.note ? 2.6 : 3.0) : (d.note ? 1.82 : 2.08);
  const top = rows > 1 && d.note ? 1.95 : 2.0;
  cards.forEach((c, i) => {
    const cx = M + (i % cols) * (cw + gap), cy = top + Math.floor(i / cols) * (ch + gap);
    s.addShape('roundRect', { x: cx, y: cy, w: cw, h: ch, fill: { color: T.surface },
      line: { color: T.mistLine, width: 1 }, rectRadius: 0.06, objectName: 'card' + i });
    diamond(s, cx + 0.34, cy + 0.36, 0.2, T.signal, { name: 'card-dot' + i });
    s.addText(c[0], { x: cx + 0.34, y: cy + 0.62, w: cw - 0.68, h: 0.8, isTextBox: true,
      margin: 0, fontSize: 15, bold: true, color: T.ink, lineSpacingMultiple: 1.16 });
    s.addText(c[1], { x: cx + 0.34, y: cy + 1.42, w: cw - 0.68, h: ch - 1.72, isTextBox: true,
      margin: 0, fontSize: 12.5, color: T.graphite, lineSpacingMultiple: 1.3 });
  });
  if (d.note) s.addText(d.note, { x: M, y: Math.min(top + rows * (ch + gap) + 0.16, H - 1.3),
    w: W - 2 * M - 0.4, h: 0.6,
    isTextBox: true, margin: 0, fontSize: 12.5, italic: true, color: T.slate,
    lineSpacingMultiple: 1.3, objectName: 'cards-note' });
  B.footer(s, false, d.foot);
};

R.statement = (s, d) => {
  s.background = { color: T.slateDeep };
  s.addImage({ data: MARK_LIGHT, x: W - 3.5, y: H - 3.1, w: 2.6, h: 2.5,
               transparency: 88, objectName: 'mark-ghost' });
  s.addText(d.title, { x: M, y: 2.2, w: W - 2 * M - 1.6, h: 2.6, isTextBox: true, margin: 0,
    fontSize: 36, bold: true, color: 'FFFFFF', lineSpacingMultiple: 1.14 });
  if (d.body) s.addText(d.body, { x: M, y: 5.0, w: 8.8, h: 1.2, isTextBox: true, margin: 0,
    fontSize: 15, color: T.mistLine, lineSpacingMultiple: 1.38 });
  diamond(s, M, 1.55, 0.28, T.signal);
};

R.compare = (s, d) => {
  s.background = { color: T.surface };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  const cw = (W - 2 * M - 0.5) / 2, top = 2.0, ch = 3.6;
  [[d.left, T.paper, T.mistLine], [d.right, T.mist, T.mistLine]].forEach((col, i) => {
    const cx = M + i * (cw + 0.5);
    s.addShape('roundRect', { x: cx, y: top, w: cw, h: ch, fill: { color: col[1] },
      line: { color: col[2], width: 1 }, rectRadius: 0.06, objectName: 'col' + i });
    s.addText(col[0].head, { x: cx + 0.36, y: top + 0.3, w: cw - 0.72, h: 0.42, isTextBox: true,
      margin: 0, fontSize: 11, bold: true, color: i ? T.signalDeep : T.graphite, charSpacing: 1.4 });
    s.addText(col[0].items.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < col[0].items.length - 1 } })),
      { x: cx + 0.36, y: top + 0.92, w: cw - 0.72, h: ch - 1.25, isTextBox: true, margin: 0,
        fontSize: 13.5, color: T.ink, lineSpacingMultiple: 1.2, paraSpaceAfter: 9 });
  });
  if (d.note) s.addText(d.note, { x: M, y: top + ch + 0.32, w: W - 2 * M, h: 0.7,
    isTextBox: true, margin: 0, fontSize: 13.5, italic: true, color: T.slate, lineSpacingMultiple: 1.3 });
  B.footer(s, false, d.foot);
};

R.ladder = (s, d) => {
  s.background = { color: T.surface };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  // Rows are sized from the room that exists, not from a constant. A fixed row
  // height silently ran a seven-row list off the bottom of the slide and
  // pushed the closing note out of sight; four rows or fewer keep the
  // original generous spacing.
  const rows = d.items, n = rows.length, top = 2.1;
  const gap = n > 4 ? 0.1 : 0.16, noteH = d.note ? 0.62 : 0;
  const bottom = H - 0.74 - (d.note ? noteH + 0.14 : 0);
  const rh = Math.min(0.84, (bottom - top - gap * (n - 1)) / n);
  const pad = Math.min(0.14, (rh - 0.44) / 2), th = rh - 2 * pad;
  const nameW = n > 4 ? 2.5 : 2.9, descX = M + (n > 4 ? 2.85 : 3.3);
  const descW = W - M - 2.5 - descX;
  rows.forEach((r, i) => {
    const y = top + i * (rh + gap), free = r[3] === 'free';
    s.addShape('roundRect', { x: M, y, w: W - 2 * M, h: rh,
      fill: { color: free ? T.mist : T.paper },
      line: { color: free ? T.signal : T.mistLine, width: free ? 1.5 : 1 },
      rectRadius: 0.05, objectName: 'rung' + i });
    s.addText(r[0], { x: M + 0.34, y: y + pad, w: nameW, h: th, isTextBox: true, margin: 0,
      fontSize: 14.5, bold: true, color: T.ink, valign: 'middle' });
    s.addText(r[1], { x: descX, y: y + pad, w: descW, h: th, isTextBox: true,
      margin: 0, fontSize: 12.5, color: T.graphite, valign: 'middle', lineSpacingMultiple: 1.15 });
    s.addText(r[2], { x: W - M - 2.3, y: y + pad, w: 1.96, h: th, isTextBox: true, margin: 0,
      fontSize: 13, bold: free, color: free ? T.signalDeep : T.slate, align: 'right', valign: 'middle' });
  });
  if (d.note) s.addText(d.note, { x: M, y: top + n * rh + (n - 1) * gap + 0.16,
    w: W - 2 * M, h: noteH, isTextBox: true, margin: 0, fontSize: 12.5, color: T.graphite,
    valign: 'top', lineSpacingMultiple: 1.25, objectName: 'ladder-note' });
  B.footer(s, false, d.foot);
};

R.stats = (s, d) => {
  s.background = { color: T.paper };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  const n = d.items.length, gap = 0.36, cw = (W - 2 * M - gap * (n - 1)) / n;
  d.items.forEach((it, i) => {
    const cx = M + i * (cw + gap);
    s.addShape('roundRect', { x: cx, y: 2.3, w: cw, h: 2.5, fill: { color: T.surface },
      line: { color: T.mistLine, width: 1 }, rectRadius: 0.06, objectName: 'stat' + i });
    s.addText(it[0], { x: cx + 0.26, y: 2.62, w: cw - 0.52, h: 1.0, isTextBox: true, margin: 0,
      fontSize: 44, bold: true, color: T.signal });
    s.addText(it[1], { x: cx + 0.26, y: 3.68, w: cw - 0.52, h: 0.95, isTextBox: true, margin: 0,
      fontSize: 12, color: T.graphite, lineSpacingMultiple: 1.26 });
  });
  if (d.note) s.addText(d.note, { x: M, y: 5.25, w: W - 2 * M - 0.6, h: 1.0, isTextBox: true,
    margin: 0, fontSize: 14, color: T.slate, lineSpacingMultiple: 1.34 });
  B.footer(s, false, d.foot);
};

// The leadership row. Photos are optional: a missing file renders a deliberate
// placeholder rather than a broken slide, so the deck is sendable before a
// headshot exists. Sizes adapt to the count, because six portraits across need
// a narrower frame and smaller type than four do.
// Items: [name, role, photoPath|null].
R.team = (s, d) => {
  s.background = { color: T.surface };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  if (d.sub) s.addText(d.sub, { x: M, y: 1.58, w: W - 2 * M - 0.6, h: 0.5, isTextBox: true,
    margin: 0, fontSize: 14, color: T.graphite, lineSpacingMultiple: 1.3 });
  const n = d.items.length, gap = n > 5 ? 0.24 : 0.3;
  const cw = (W - 2 * M - gap * (n - 1)) / n;
  const phH = Math.min(cw * 1.18, 2.42);
  const nameSz = n > 5 ? 13 : 14, roleSz = n > 5 ? 10.5 : 11.5;
  const top = d.sub ? 2.34 : 2.05;
  d.items.forEach((m, i) => {
    const cx = M + i * (cw + gap);
    const file = m[2] && B.exists(m[2]) ? m[2] : null;
    if (file) {
      // altText matters twice over: it is what a screen reader announces, and
      // without it pptxgenjs writes the absolute source path into the deck —
      // which ships our local folder names to every partner and buyer.
      s.addImage({ path: B.ROOT + '/' + file, x: cx, y: top, w: cw, h: phH,
        sizing: { type: 'cover', w: cw, h: phH }, rounding: false,
        altText: m[0] + ', ' + m[1], objectName: 'portrait' + i });
    } else {
      s.addShape('roundRect', { x: cx, y: top, w: cw, h: phH, fill: { color: T.mist },
        line: { color: T.mistLine, width: 1 }, rectRadius: 0.05, objectName: 'portrait' + i });
      diamond(s, cx + cw / 2 - 0.17, top + phH / 2 - 0.22, 0.34, T.mistLine,
        { name: 'portrait-ph' + i });
      s.addText('photo to come', { x: cx, y: top + phH / 2 + 0.16, w: cw, h: 0.3,
        isTextBox: true, margin: 0, fontSize: 10, color: T.graphite, align: 'center' });
    }
    s.addText(m[0], { x: cx, y: top + phH + 0.16, w: cw, h: 0.32, isTextBox: true,
      margin: 0, fontSize: nameSz, bold: true, color: T.ink });
    s.addText(m[1], { x: cx, y: top + phH + 0.48, w: cw, h: 0.72, isTextBox: true,
      margin: 0, fontSize: roleSz, color: T.graphite, lineSpacingMultiple: 1.2 });
  });
  if (d.note) {
    const ny = top + phH + (n > 5 ? 1.3 : 1.22);
    s.addShape('roundRect', { x: M, y: ny, w: W - 2 * M, h: H - ny - 0.82,
      fill: { color: T.paper }, line: { color: T.mistLine, width: 1 }, rectRadius: 0.05,
      objectName: 'team-note' });
    s.addText(d.note, { x: M + 0.32, y: ny + 0.17, w: W - 2 * M - 0.64, h: H - ny - 1.16,
      isTextBox: true, margin: 0, fontSize: 13, color: T.slate, lineSpacingMultiple: 1.3 });
  }
  B.footer(s, false, d.foot);
};

// Everything we do, in three columns, each capability carrying the mark's own
// diamond. Nineteen items is a wall of text unless the motif separates them,
// which is what a repeated small motif is for. Column order is the argument:
// data on the left, the things built on top of it to the right.
// Cols: [{ head, sub, items[] }].
R.svc = (s, d) => {
  s.background = { color: T.surface };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  const n = d.cols.length, gap = 0.44;
  const cw = (W - 2 * M - gap * (n - 1)) / n;
  const headY = 1.78, subY = 2.16, ruleY = 2.74, itemY = 2.94, row = 0.345;
  d.cols.forEach((c, i) => {
    const cx = M + i * (cw + gap);
    s.addText(c.head, { x: cx, y: headY, w: cw, h: 0.34, isTextBox: true, margin: 0,
      valign: 'top', fontSize: 13.5, bold: true, color: T.ink });
    if (c.sub) s.addText(c.sub, { x: cx, y: subY, w: cw, h: 0.52, isTextBox: true, margin: 0,
      valign: 'top', fontSize: 10.5, color: T.graphite, lineSpacingMultiple: 1.2 });
    s.addShape('rect', { x: cx, y: ruleY, w: cw, h: 0.012, fill: { color: T.mistLine },
      line: { type: 'none' }, objectName: 'svc-rule' + i });
    c.items.forEach((t, j) => {
      const y = itemY + j * row;
      diamond(s, cx, y + 0.055, 0.115, T.signal, { name: 'svc-d' + i + '-' + j });
      s.addText(t, { x: cx + 0.24, y, w: cw - 0.24, h: row, isTextBox: true, margin: 0,
        valign: 'top', fontSize: 12.5, color: T.slate, lineSpacingMultiple: 1.1 });
    });
  });
  if (d.note) s.addText(d.note, { x: M, y: H - 1.5, w: W - 2 * M - 0.4, h: 0.62,
    isTextBox: true, margin: 0, fontSize: 13, italic: true, color: T.slate,
    lineSpacingMultiple: 1.3, objectName: 'svc-note' });
  B.footer(s, false, d.foot);
};

// Stages laid end to end, so "we are not competing" is a picture rather than a
// promise. Items: [label, sub, owner] where owner is 'them' | 'us' | 'both'.
R.rail = (s, d) => {
  s.background = { color: T.paper };
  s.addText(d.title, { x: M, y: 0.72, w: W - 2 * M, h: 0.95, isTextBox: true, margin: 0,
    fontSize: 30, bold: true, color: T.ink });
  const n = d.items.length, gap = 0.5;
  const cw = (W - 2 * M - gap * (n - 1)) / n, top = 2.55, ch = 2.6;
  s.addShape('rect', { x: M + 0.2, y: top + ch / 2 - 0.01, w: W - 2 * M - 0.4, h: 0.02,
    fill: { color: T.mistLine }, line: { type: 'none' }, objectName: 'rail' });
  d.items.forEach((it, i) => {
    const cx = M + i * (cw + gap), us = it[2] === 'us', both = it[2] === 'both';
    s.addShape('roundRect', { x: cx, y: top, w: cw, h: ch,
      fill: { color: us ? T.mist : T.surface },
      line: { color: us ? T.signal : T.mistLine, width: us ? 1.5 : 1 },
      rectRadius: 0.06, objectName: 'stage' + i });
    s.addText(it[3] || (us ? 'US' : both ? 'BOTH' : 'YOU'), {
      x: cx + 0.3, y: top + 0.26, w: cw - 0.6, h: 0.3, isTextBox: true, margin: 0,
      fontSize: 10, bold: true, charSpacing: 1.4,
      color: us ? T.signalDeep : T.graphite });
    s.addText(it[0], { x: cx + 0.3, y: top + 0.64, w: cw - 0.6, h: 0.74, isTextBox: true,
      margin: 0, fontSize: 15, bold: true, color: T.ink, lineSpacingMultiple: 1.14 });
    s.addText(it[1], { x: cx + 0.3, y: top + 1.42, w: cw - 0.6, h: ch - 1.7, isTextBox: true,
      margin: 0, fontSize: 12, color: T.graphite, lineSpacingMultiple: 1.28 });
    if (i < n - 1) diamond(s, cx + cw + gap / 2 - 0.1, top + ch / 2 - 0.07, 0.2, T.signal,
      { name: 'rail-dot' + i });
  });
  if (d.note) s.addText(d.note, { x: M, y: top + ch + 0.42, w: W - 2 * M - 0.4, h: 1.0,
    isTextBox: true, margin: 0, fontSize: 14, color: T.slate, lineSpacingMultiple: 1.34 });
  B.footer(s, false, d.foot);
};

R.close = (s, d) => {
  s.background = { color: T.slateDeep };
  s.addImage({ data: MARK_LIGHT, x: W - 4.0, y: 2.0, w: 3.1, h: 2.98,
               transparency: 84, objectName: 'mark-ghost' });
  s.addText(d.title, { x: M, y: 2.3, w: 8.0, h: 1.8, isTextBox: true, margin: 0,
    fontSize: 38, bold: true, color: 'FFFFFF', lineSpacingMultiple: 1.1 });
  s.addText(d.body, { x: M, y: 4.2, w: 7.8, h: 1.3, isTextBox: true, margin: 0,
    fontSize: 16, color: T.mistLine, lineSpacingMultiple: 1.4 });
  s.addText('info@tessaractsystems.com    ·    tessaractsystems.com', {
    x: M, y: H - 1.35, w: 8.6, h: 0.4, isTextBox: true, margin: 0,
    fontSize: 13, bold: true, color: 'FFFFFF' });
  diamond(s, M, 1.65, 0.28, T.signal);
};

// ---------------------------------------------------------------- build
async function buildDeck(spec) {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.author = 'Tessaract Systems';
  pres.company = 'Tessaract Systems';
  pres.title = spec.title;
  pres.subject = spec.subject || spec.title;

  spec.slides.forEach(d => {
    const s = pres.addSlide();
    R[d.t](s, d, pres);
    if (d.notes) s.addNotes(d.notes);
  });

  await pres.writeFile({ fileName: spec.out });
  await applyTheme(spec.out, THEME);
  return spec.out;
}

module.exports = { buildDeck, R };
