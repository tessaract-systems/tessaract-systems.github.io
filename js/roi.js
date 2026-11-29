/* ---------------------------------------------------------------------------
   ROI calculators
   ---------------------------------------------------------------------------
   One engine, one model per solution. Three rules this file enforces, because
   they are what makes the output believable rather than flattering:

   1. NOTHING IS PRE-FILLED with a value that helps us. Every input starts
      empty except working days (250) and the employer burden multiplier,
      and both of those are visible and editable.
   2. A LINE THAT NEEDS AN UNKNOWABLE INPUT STAYS HIDDEN. If the buyer cannot
      give us a win rate or a discrepancy rate, we do not estimate it -- we
      show the line as unavailable and say why. This removes the largest
      number from our own pitch on purpose.
   3. A CEILING IS LABELLED A CEILING. Anything that assumes every lost deal
      would have been won says so in the result, not in a footnote.

   Each model: fields[] and compute(v) -> {lines:[{label,value,note,ceiling}],
   total, per, caveat}.
--------------------------------------------------------------------------- */
(function () {
  'use strict';

  var money = function (n, cents) {
    if (!isFinite(n)) return '—';
    // Per-unit figures keep their cents: someone checking our arithmetic
    // against their own should see $9.48, not $9.
    if (cents && Math.abs(n) < 100) {
      return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return '$' + Math.round(n).toLocaleString('en-US');
  };
  var has = function (v) { return v !== null && v !== undefined && v !== '' && isFinite(v); };

  /* Shared field definitions ------------------------------------------- */
  var F = {
    days:   { k: 'days',   l: 'Working days a year', v: 250, min: 1, max: 366 },
    burden: { k: 'burden', l: 'Employer burden multiplier', v: 1.3, step: 0.05, min: 1, max: 2,
              h: 'Salary plus employer cost. 1.25–1.4 is typical. Yours to change.' },
    rate:   { k: 'rate',   l: 'Hourly cost of the person doing it', u: '$', h: 'Salary ÷ 2,080. The burden multiplier is applied on top.' }
  };

  var MODELS = {

    /* ---------------------------------------------------------------- */
    'order-desk': {
      intro: 'Orders a day, minutes each, what a mis-ship costs. We are not going to open with an industry statistic — the published figures run from $5 to $100 per order, they all come from vendors selling automation, and they cite each other.',
      fields: [
        { k: 'orders', l: 'Orders a day arriving outside EDI' },
        F.days,
        { k: 'mins', l: 'Minutes to key one order, start to finish', h: 'Time three tomorrow, including looking up part numbers.' },
        F.rate, F.burden,
        { k: 'rework', l: 'Share of orders that come back wrong', u: '%' },
        { k: 'reworkMins', l: 'Minutes to fix a wrong order', h: 'Including the call, the credit and the re-ship paperwork.' },
        { k: 'misship', l: 'Cost of a mis-ship when it actually ships', u: '$', h: 'Freight both ways, restock, and the hour on the phone.' },
        { k: 'escape', l: 'Share of wrong orders that reach the customer', u: '%', h: 'The ones not caught before picking.' }
      ],
      compute: function (v) {
        var c = v.rate * v.burden, n = v.orders * v.days, lines = [];
        var keying = (n * v.mins / 60) * c;
        lines.push({ label: 'Keying', value: keying, note: Math.round(n * v.mins / 60).toLocaleString() + ' hours a year' });
        var rework = null;
        if (has(v.rework) && has(v.reworkMins)) {
          rework = (n * v.rework / 100) * (v.reworkMins / 60) * c;
          lines.push({ label: 'Rework', value: rework, note: Math.round(n * v.rework / 100).toLocaleString() + ' wrong orders a year' });
        }
        var miss = null;
        if (has(v.rework) && has(v.misship) && has(v.escape)) {
          miss = (n * v.rework / 100) * (v.escape / 100) * v.misship;
          lines.push({ label: 'Mis-ships that reach the customer', value: miss,
            note: 'Often the biggest line, and the one nobody measures' });
        }
        var total = keying + (rework || 0) + (miss || 0);
        return { lines: lines, total: total, per: total / n, perLabel: 'per order',
          caveat: (miss !== null && miss > keying) ? 'Note what dominates: the errors that escape cost more than all of the typing. Most vendors sell you the typing.' : null };
      }
    },

    /* ---------------------------------------------------------------- */
    'quote-desk': {
      intro: 'Quoting labour and the margin lost to quote errors. The lost-revenue line stays hidden unless you can give us a win rate — without one it would be a guess, and it would be a guess in our favour.',
      fields: [
        { k: 'quotes', l: 'Quote requests a day' }, F.days,
        { k: 'mins', l: 'Minutes to produce one quote' },
        F.rate, F.burden,
        { k: 'err', l: 'Share of quotes with a pricing or matching error', u: '%' },
        { k: 'errCost', l: 'Margin lost when you honour one', u: '$' },
        { k: 'value', l: 'Average quote value', u: '$', opt: true },
        { k: 'margin', l: 'Average gross margin', u: '%', opt: true },
        { k: 'win', l: 'Win rate', u: '%', opt: true, h: 'Leave blank if you do not know. Most distributors cannot produce this, and it is the first thing a quote desk makes measurable.' },
        { k: 'late', l: 'Share of quotes sent after they have decided', u: '%', opt: true }
      ],
      compute: function (v) {
        var c = v.rate * v.burden, n = v.quotes * v.days, lines = [];
        var lab = (n * v.mins / 60) * c;
        lines.push({ label: 'Quoting labour', value: lab });
        var err = null;
        if (has(v.err) && has(v.errCost)) {
          err = (n * v.err / 100) * v.errCost;
          lines.push({ label: 'Margin lost to quote errors', value: err });
        }
        var ceil = null;
        if (has(v.win) && has(v.value) && has(v.margin) && has(v.late)) {
          ceil = (n * v.late / 100) * (v.win / 100) * (v.value * v.margin / 100);
          lines.push({ label: 'Margin forgone on late quotes', value: ceil, ceiling: true,
            note: 'Assumes every late quote would have won at your current rate. The real number is some fraction of this.' });
        } else {
          lines.push({ label: 'Revenue lost to slow quotes', value: null,
            note: 'Hidden on purpose. It needs your win rate, quote value and margin. Without them we would be guessing in our own favour.' });
        }
        var total = lab + (err || 0) + (ceil || 0);
        return { lines: lines, total: total, per: total / n, perLabel: 'per quote',
          totalLabel: ceil ? 'Upper bound' : 'Total you can stand behind',
          caveat: ceil ? null : 'Notice the labour is probably the smallest part of this. That is usually true, and it is why we will not lead with it.' };
      }
    },

    /* ---------------------------------------------------------------- */
    'freight-quote-desk': {
      intro: 'The cleanest line here is the requests that were never answered at all — an unanswered request had no chance, so it needs no assumption about what you would have won.',
      fields: [
        { k: 'reqs', l: 'Quote requests a day' }, F.days,
        { k: 'never', l: 'Share never answered at all', u: '%', h: 'Not slow — never. Most forwarders have never measured this.' },
        { k: 'rev', l: 'Average net revenue per booking', u: '$', h: 'Net, not gross.' },
        { k: 'winFast', l: 'Win rate when you reply quickly', u: '%', opt: true },
        { k: 'stale', l: 'Share quoted on a stale or wrong rate', u: '%' },
        { k: 'staleCost', l: 'Margin lost when you honour one', u: '$' },
        { k: 'mins', l: 'Minutes per quote', opt: true },
        F.rate, F.burden
      ],
      compute: function (v) {
        var n = v.reqs * v.days, lines = [];
        var un = null;
        if (has(v.never) && has(v.rev) && has(v.winFast)) {
          un = (n * v.never / 100) * (v.winFast / 100) * v.rev;
          lines.push({ label: 'Revenue on requests never answered', value: un,
            note: Math.round(n * v.never / 100).toLocaleString() + ' requests a year went unanswered' });
        } else if (has(v.never)) {
          lines.push({ label: 'Revenue on requests never answered', value: null,
            note: Math.round(n * v.never / 100).toLocaleString() + ' a year go unanswered. Add a win rate to value them.' });
        }
        var st = null;
        if (has(v.stale) && has(v.staleCost)) {
          st = (n * v.stale / 100) * v.staleCost;
          lines.push({ label: 'Margin lost to stale rates', value: st });
        }
        var lab = null;
        if (has(v.mins) && has(v.rate)) {
          lab = (n * v.mins / 60) * (v.rate * v.burden);
          lines.push({ label: 'Quoting labour', value: lab,
            note: 'Stated last because it is the smallest line. If you already quote offshore, this is not our argument.' });
        }
        var total = (un || 0) + (st || 0) + (lab || 0);
        return { lines: lines, total: total, per: null,
          caveat: 'If cost per quote is the only metric you are managing and you already have an offshore team, keep them. We change response time and consistency, not unit cost.' };
      }
    },

    /* ---------------------------------------------------------------- */
    'freight-document-desk': {
      intro: 'This is the only one of our models with no hypothetical line in it. Amendments, demurrage and overpaid carrier invoices are money you already spent — not revenue you might have made.',
      fields: [
        { k: 'sets', l: 'Document sets (shipments) a day' }, F.days,
        { k: 'disc', l: 'Share of sets with a discrepancy between documents', u: '%', opt: true,
          h: 'Leave blank if you do not know — almost nobody does. The free test measures it on twenty of your own sets.' },
        { k: 'caught', l: 'Share of those caught before filing', u: '%', opt: true },
        { k: 'escCost', l: 'Cost when one escapes', u: '$', opt: true, h: 'Amendment, penalty, demurrage, re-file and the hours.' },
        { k: 'inv', l: 'Carrier invoices paid a year without audit', opt: true },
        { k: 'over', l: 'Average overpayment when one is wrong', u: '$', opt: true },
        { k: 'mins', l: 'Minutes to key and check one set', opt: true },
        F.rate, F.burden
      ],
      compute: function (v) {
        var n = v.sets * v.days, lines = [];
        var fe = null;
        if (has(v.disc) && has(v.caught) && has(v.escCost)) {
          var esc = n * (v.disc / 100) * (1 - v.caught / 100);
          fe = esc * v.escCost;
          lines.push({ label: 'Discrepancies that reach a filing', value: fe,
            note: Math.round(esc).toLocaleString() + ' a year, already incurred' });
        } else {
          lines.push({ label: 'Discrepancies that reach a filing', value: null,
            note: 'Hidden because we will not invent your error rate. The free test measures it on twenty of your own sets.' });
        }
        var fo = null;
        if (has(v.inv) && has(v.over)) {
          fo = v.inv * v.over;
          lines.push({ label: 'Carrier invoice overpayment', value: fo,
            note: 'Small individually. Surprising in aggregate, because nobody is adding it up.' });
        }
        var lab = null;
        if (has(v.mins) && has(v.rate)) {
          lab = (n * v.mins / 60) * (v.rate * v.burden);
          lines.push({ label: 'Document handling labour', value: lab,
            note: 'Offshore makes this line smaller and does nothing to the two above — a second person keying at speed is not a cross-check.' });
        }
        var total = (fe || 0) + (fo || 0) + (lab || 0);
        return { lines: lines, total: total, per: n ? total / n : null, perLabel: 'per shipment',
          totalLabel: 'Already being spent' };
      }
    },

    /* ---------------------------------------------------------------- */
    'support-desk': {
      intro: 'What first-line handling costs, and what is left once the repeat questions are drafted for you. The deflection rate is yours to set — we have not guessed one.',
      fields: [
        { k: 'tix', l: 'Tickets a day' }, F.days,
        { k: 'mins', l: 'Minutes an agent spends on one', h: 'Reading the history, checking the order, writing the reply.' },
        F.rate, F.burden,
        { k: 'repeat', l: 'Share that are variations on the same few questions', u: '%' },
        { k: 'draft', l: 'Share of those you would let it draft', u: '%', v: 0,
          h: 'Start at zero. Move it once you have seen it on your own tickets — we are not going to pick this number for you.' },
        { k: 'review', l: 'Minutes to review a drafted reply', v: 1, opt: true }
      ],
      compute: function (v) {
        var c = v.rate * v.burden, n = v.tix * v.days, lines = [];
        var cost = (n * v.mins / 60) * c;
        lines.push({ label: 'First-line handling today', value: cost,
          note: Math.round(n).toLocaleString() + ' tickets a year' });
        var rep = null;
        if (has(v.repeat)) {
          rep = cost * v.repeat / 100;
          lines.push({ label: 'Of which repeat questions', value: rep });
        }
        var after = null, saved = null;
        if (has(v.repeat) && has(v.draft)) {
          var drafted = n * (v.repeat / 100) * (v.draft / 100);
          var rev = has(v.review) ? v.review : 1;
          after = cost - (drafted * v.mins / 60) * c + (drafted * rev / 60) * c;
          saved = cost - after;
          lines.push({ label: 'Cost at the rate you set', value: after,
            note: v.draft > 0 ? 'Review time included at ' + rev + ' min a reply' : 'You have left the drafting rate at zero' });
        }
        return { lines: lines, total: saved !== null && saved > 0 ? saved : cost,
          totalLabel: saved !== null && saved > 0 ? 'Difference at your chosen rate' : 'Cost today',
          per: n ? cost / n : null, perLabel: 'per ticket',
          caveat: 'Refunds, complaints and anything with unusual sentiment always go to a person, so they are not in the deflectable share.' };
      }
    },

    /* ---------------------------------------------------------------- */
    'catalog-data': {
      intro: 'What the catalogue costs you to maintain by hand, and what rejected listings cost. We have deliberately not modelled a conversion lift — see the note underneath.',
      fields: [
        { k: 'skus', l: 'New or changed SKUs a month' },
        { k: 'mins', l: 'Minutes to prepare one SKU by hand', h: 'Reformatting the supplier file, filling attributes, mapping categories — per channel.' },
        { k: 'channels', l: 'Channels each one has to be prepared for', v: 1 },
        F.rate, F.burden,
        { k: 'reject', l: 'Share of listings rejected or suppressed on a channel', u: '%', opt: true },
        { k: 'rejCost', l: 'Margin lost while one is down, per listing', u: '$', opt: true }
      ],
      compute: function (v) {
        var c = v.rate * v.burden, n = v.skus * 12 * (v.channels || 1), lines = [];
        var lab = (n * v.mins / 60) * c;
        lines.push({ label: 'Catalogue preparation', value: lab,
          note: Math.round(n).toLocaleString() + ' SKU-channel preparations a year' });
        var rej = null;
        if (has(v.reject) && has(v.rejCost)) {
          rej = (v.skus * 12) * (v.reject / 100) * v.rejCost;
          lines.push({ label: 'Rejected or suppressed listings', value: rej });
        }
        var total = lab + (rej || 0);
        return { lines: lines, total: total, per: null,
          caveat: 'We have not put a conversion or revenue number in here. Better product data does help listings convert, but attributing a percentage to it would be a guess, and you would be right not to believe it.' };
      }
    },

    /* ---------------------------------------------------------------- */
    'demand-forecast': {
      intro: 'This one sizes the pool, not the saving. It shows what overstock and stockouts are costing you — a forecast addresses part of that, and nobody honest can tell you what part before seeing your data.',
      fields: [
        { k: 'stock', l: 'Average inventory value held', u: '$' },
        { k: 'carry', l: 'Annual carrying cost', u: '%', v: 20, h: 'Capital, storage, insurance, shrinkage, obsolescence. 15–25% is the usual range.' },
        { k: 'over', l: 'Share of stock you would call excess', u: '%' },
        { k: 'rev', l: 'Annual revenue', u: '$', opt: true },
        { k: 'margin', l: 'Gross margin', u: '%', opt: true },
        { k: 'oos', l: 'Share of demand lost to stockouts', u: '%', opt: true }
      ],
      compute: function (v) {
        var lines = [];
        var carry = v.stock * (v.carry / 100) * (v.over / 100);
        lines.push({ label: 'Carrying cost on excess stock', value: carry, ceiling: true,
          note: 'The pool a better forecast works against — not a saving' });
        var lost = null;
        if (has(v.rev) && has(v.margin) && has(v.oos)) {
          lost = v.rev * (v.oos / 100) * (v.margin / 100);
          lines.push({ label: 'Margin lost to stockouts', value: lost, ceiling: true,
            note: 'Also a pool. Some of this demand is genuinely unforecastable.' });
        }
        return { lines: lines, total: carry + (lost || 0), totalLabel: 'Addressable pool, not a saving', per: null,
          caveat: 'A forecast captures a share of this, never all of it. Anyone who tells you what share before looking at your sales history is guessing. The free assessment tells you whether your data can support a forecast at all.' };
      }
    },

    /* ---------------------------------------------------------------- */
    'ask-your-data': {
      intro: 'The measurable part of this is analyst time and waiting. The part that matters more — decisions made on a number everyone agrees on — does not have an honest formula, so we have not invented one.',
      fields: [
        { k: 'hours', l: 'Analyst hours a week on ad-hoc reporting requests' },
        F.rate, F.burden,
        { k: 'reqs', l: 'Ad-hoc requests a week', opt: true },
        { k: 'wait', l: 'Average days a requester waits', opt: true },
        { k: 'rebuild', l: 'Hours a week rebuilding the same reports by hand', opt: true }
      ],
      compute: function (v) {
        var c = v.rate * v.burden, lines = [];
        var ad = v.hours * 52 * c;
        lines.push({ label: 'Analyst time on ad-hoc requests', value: ad,
          note: Math.round(v.hours * 52).toLocaleString() + ' hours a year' });
        var rb = null;
        if (has(v.rebuild)) {
          rb = v.rebuild * 52 * c;
          lines.push({ label: 'Rebuilding the same reports', value: rb });
        }
        if (has(v.reqs) && has(v.wait)) {
          lines.push({ label: 'Decision delay', value: null,
            note: Math.round(v.reqs * 52).toLocaleString() + ' decisions a year wait about ' + v.wait + ' days. We are not going to put a dollar figure on that — it would be invented.' });
        }
        return { lines: lines, total: ad + (rb || 0), per: null,
          caveat: 'The real value here is that two dashboards stop disagreeing in a board meeting. That is worth a lot and it does not have a formula, so we have left it out rather than make one up.' };
      }
    }
  };

  /* Models we deliberately do not provide --------------------------- */
  var REFUSED = {
    'shopping-assistant': {
      title: 'There is no calculator on this page, on purpose.',
      body: 'An honest one would need a conversion lift we cannot know before seeing your catalogue and your traffic, and every number we have seen quoted for it comes from somebody selling assistants. ' +
            'What we can measure is whether your product data could support an assistant at all — which is the thing that actually decides whether one works. That is the catalogue test, and it is free.',
      cta: 'Use the catalogue calculator instead', href: '/solutions/catalog-data/#roi'
    },
    'product-data-foundation': {
      title: 'Use the catalogue calculator first.',
      body: 'The foundation is what stops the catalogue decaying again, so its value is the catalogue number repeated every year instead of once. ' +
            'Rather than build a second calculator that double-counts the first, put your figures into the catalogue one and read the result as recurring rather than one-off.',
      cta: 'Use the catalogue calculator', href: '/solutions/catalog-data/#roi'
    }
  };

  /* Rendering -------------------------------------------------------- */
  function build(host, key) {
    var refused = REFUSED[key];
    if (refused) {
      host.innerHTML = '<div class="roi-refused"><h3>' + refused.title + '</h3><p>' + refused.body +
        '</p><p><a class="btn btn-ghost" href="' + refused.href + '">' + refused.cta + '</a></p></div>';
      return;
    }
    var m = MODELS[key];
    if (!m) return;

    var html = '<p class="roi-intro">' + m.intro + '</p><div class="roi-grid"><div class="roi-inputs">';
    m.fields.forEach(function (f) {
      var id = 'roi-' + key + '-' + f.k;
      html += '<div class="roi-field' + (f.opt ? ' is-opt' : '') + '">' +
        '<label for="' + id + '">' + f.l + (f.opt ? ' <span class="roi-opt">optional</span>' : '') + '</label>' +
        '<div class="roi-in">' + (f.u === '$' ? '<span class="roi-pre">$</span>' : '') +
        '<input type="number" id="' + id + '" data-k="' + f.k + '" inputmode="decimal"' +
        (f.v !== undefined ? ' value="' + f.v + '"' : '') +
        (f.step ? ' step="' + f.step + '"' : '') +
        (f.min !== undefined ? ' min="' + f.min + '"' : '') +
        (f.max !== undefined ? ' max="' + f.max + '"' : '') + '>' +
        (f.u && f.u !== '$' ? '<span class="roi-suf">' + f.u + '</span>' : '') + '</div>' +
        (f.h ? '<p class="roi-hint">' + f.h + '</p>' : '') + '</div>';
    });
    html += '</div><div class="roi-out" aria-live="polite"><div class="roi-result"></div></div></div>';
    host.innerHTML = html;

    var inputs = host.querySelectorAll('input');
    var out = host.querySelector('.roi-result');

    function read() {
      var v = {};
      for (var i = 0; i < inputs.length; i++) {
        var raw = inputs[i].value;
        v[inputs[i].getAttribute('data-k')] = raw === '' ? null : parseFloat(raw);
      }
      return v;
    }

    function required() {
      for (var i = 0; i < m.fields.length; i++) {
        var f = m.fields[i];
        if (f.opt) continue;
        var el = host.querySelector('[data-k="' + f.k + '"]');
        if (!el || el.value === '' || !isFinite(parseFloat(el.value))) return false;
      }
      return true;
    }

    function render() {
      if (!required()) {
        out.innerHTML = '<p class="roi-empty">Fill in the fields above and the result appears here. ' +
          'Nothing is pre-filled with a number that flatters us &mdash; these have to be yours.</p>';
        return;
      }
      var r;
      try { r = m.compute(read()); } catch (e) { return; }
      var h = '<ul class="roi-lines">';
      r.lines.forEach(function (l) {
        h += '<li' + (l.value === null ? ' class="is-hidden-line"' : '') + '><span class="roi-l">' + l.label +
          (l.ceiling ? ' <em>ceiling</em>' : '') + '</span><span class="roi-v">' +
          (l.value === null ? '—' : money(l.value)) + '</span>' +
          (l.note ? '<span class="roi-n">' + l.note + '</span>' : '') + '</li>';
      });
      h += '</ul><div class="roi-total"><span>' + (r.totalLabel || 'Total a year') + '</span><b>' + money(r.total) + '</b></div>';
      if (r.per) h += '<p class="roi-per">' + money(r.per, true) + ' ' + (r.perLabel || '') + '</p>';
      if (r.caveat) h += '<p class="roi-caveat">' + r.caveat + '</p>';
      h += '<p class="roi-foot">These are your numbers, not ours. We have not seen your ' +
        'documents yet &mdash; that is the next step, and it is free.</p>';
      out.innerHTML = h;
    }

    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', render);
    }
    render();
  }

  var hosts = document.querySelectorAll('[data-roi]');
  for (var i = 0; i < hosts.length; i++) {
    build(hosts[i], hosts[i].getAttribute('data-roi'));
  }
}());
