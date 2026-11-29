/* Tessaract web deck runtime. No dependencies. */
(function () {
  'use strict';
  var deck = document.getElementById('deck');
  var slides = Array.prototype.slice.call(deck.querySelectorAll('.slide'));
  var N = slides.length, cur = -1, countTok = 0;
  var $ = function (id) { return document.getElementById(id); };
  var ct = $('ct'), prevB = $('prev'), nextB = $('next'), hint = $('hint'), notes = $('notes');

  function fit() {
    // measure the viewport itself, so the deck shrinks when the notes band opens
    var vp = $('viewport').getBoundingClientRect();
    var s = Math.min(vp.width / 1920, vp.height / 1080);
    document.documentElement.style.setProperty('--s', s);
  }

  // numbers count up on entry; the markup always holds the final value, so print and
  // no-JS readers see the real figure
  function countUp(slide) {
    var tok = ++countTok;
    var els = slide.querySelectorAll('[data-count]');
    Array.prototype.forEach.call(els, function (el) {
      var to = parseInt(el.getAttribute('data-count'), 10);
      if (!to) return;
      el.textContent = '0';
      var t0 = null, dur = 1100, delay = 380;
      function step(ts) {
        if (tok !== countTok) { el.textContent = to; return; }
        if (t0 === null) t0 = ts + delay;
        var p = Math.min(Math.max((ts - t0) / dur, 0), 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else el.textContent = to;
      }
      requestAnimationFrame(step);
    });
  }

  function go(n, silent) {
    n = Math.max(0, Math.min(N - 1, n));
    if (n === cur) return;
    var prev = cur >= 0 ? slides[cur] : null;
    if (prev) {
      prev.classList.remove('on');
      prev.classList.add('leaving');
      prev.setAttribute('aria-hidden', 'true');
      setTimeout(function () { prev.classList.remove('leaving'); }, 700);
    }
    cur = n;
    var s = slides[cur];
    s.classList.remove('leaving');
    s.classList.add('on');
    s.removeAttribute('aria-hidden');
    countUp(s);
    ct.textContent = (cur + 1) + ' / ' + N;
    prevB.disabled = cur === 0;
    nextB.disabled = cur === N - 1;
    var edges = document.querySelectorAll('.edge');
    edges[0].disabled = cur === 0;
    edges[1].disabled = cur === N - 1;
    if (notes) $('nbody').textContent = s.getAttribute('data-notes') || '';
    if (!silent) try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) {}
    if (document.body.classList.contains('ov')) markOverview();
  }
  var next = function () { go(cur + 1); }, prev = function () { go(cur - 1); };

  // ---- overview -------------------------------------------------------------
  var ov = $('overview'), og = $('og');
  function buildOverview() {
    og.innerHTML = '';
    var cw = Math.max(260, Math.min(360, Math.floor((window.innerWidth - 112) / 3) - 28));
    og.style.setProperty('--cw', cw + 'px');
    slides.forEach(function (s, i) {
      var c = document.createElement('button');
      c.className = 'cell'; c.type = 'button';
      var th = document.createElement('div'); th.className = 'th';
      th.style.setProperty('--k', cw / 1920);
      var clone = s.cloneNode(true);
      clone.className = clone.className.replace(/\b(on|leaving)\b/g, '') + ' on';
      clone.removeAttribute('aria-hidden');
      th.appendChild(clone);
      var lab = document.createElement('small');
      var h = s.getAttribute('data-title') || '';
      lab.textContent = (i + 1 < 10 ? '0' : '') + (i + 1) + '  ' + h;
      c.appendChild(th); c.appendChild(lab);
      c.addEventListener('click', function () { closeOverview(); go(i); });
      og.appendChild(c);
    });
    markOverview();
  }
  function markOverview() {
    Array.prototype.forEach.call(og.children, function (c, i) {
      c.classList.toggle('cur', i === cur);
    });
  }
  function openOverview() {
    buildOverview(); document.body.classList.add('ov');
    var c = og.children[cur]; if (c) c.scrollIntoView({ block: 'center' });
  }
  function closeOverview() { document.body.classList.remove('ov'); }
  function toggleOverview() {
    document.body.classList.contains('ov') ? closeOverview() : openOverview();
  }

  function toggleFull() {
    var d = document;
    if (!d.fullscreenElement) { (d.documentElement.requestFullscreen || function () {}).call(d.documentElement); }
    else { d.exitFullscreen(); }
  }
  function toggleNotes() {
    if (!notes) return;
    document.body.classList.toggle('nt');
    setTimeout(fit, 320); fit();
  }

  // ---- input ----------------------------------------------------------------
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var ovOpen = document.body.classList.contains('ov');
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter':
        if (ovOpen && e.key === 'Enter') return;
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace':
        e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); go(0); break;
      case 'End': e.preventDefault(); go(N - 1); break;
      case 'g': case 'G': case 'o': case 'O': toggleOverview(); break;
      case 'f': case 'F': toggleFull(); break;
      case 'n': case 'N': toggleNotes(); break;
      case 'Escape': if (ovOpen) closeOverview(); break;
    }
  });
  var tx = null, ty = 0;
  document.addEventListener('touchstart', function (e) {
    if (document.body.classList.contains('ov')) return;
    tx = e.touches[0].clientX; ty = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { dx < 0 ? next() : prev(); }
    tx = null;
  }, { passive: true });

  prevB.addEventListener('click', prev); nextB.addEventListener('click', next);
  $('ovb').addEventListener('click', toggleOverview);
  $('fsb').addEventListener('click', toggleFull);
  if ($('ntb')) $('ntb').addEventListener('click', toggleNotes);
  document.querySelector('.edge.l').addEventListener('click', prev);
  document.querySelector('.edge.r').addEventListener('click', next);
  $('rot').addEventListener('click', function () { this.classList.add('gone'); });
  ov.addEventListener('click', function (e) { if (e.target === ov || e.target === og) closeOverview(); });

  // controls fade away while presenting
  var idle;
  function wake() {
    document.body.classList.remove('idle'); clearTimeout(idle);
    idle = setTimeout(function () {
      if (!document.body.classList.contains('ov')) document.body.classList.add('idle');
    }, 2600);
  }
  ['mousemove', 'mousedown', 'touchstart', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, wake, { passive: true });
  });

  window.addEventListener('resize', function () { fit(); if (document.body.classList.contains('ov')) buildOverview(); });
  window.addEventListener('hashchange', function () {
    var h = parseInt(location.hash.slice(1), 10); if (h) go(h - 1, true);
  });

  fit();
  var start = parseInt(location.hash.slice(1), 10);
  go(start ? start - 1 : 0, true);
  wake();
  setTimeout(function () { hint.classList.add('show'); }, 1400);
  setTimeout(function () { hint.classList.remove('show'); }, 6800);
})();
