
/* ---------------------------------------------------------------------
   Mega-menu and service tabs (site redesign)
   --------------------------------------------------------------------- */
(function () {
  document.querySelectorAll('.has-mega').forEach(function (item) {
    var caret = item.querySelector('.nav-caret');
    if (!caret) return;
    caret.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      caret.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.has-mega.is-open').forEach(function (item) {
      if (!item.contains(e.target) && window.innerWidth > 1180) {
        item.classList.remove('is-open');
        var c = item.querySelector('.nav-caret'); if (c) c.setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.has-mega.is-open').forEach(function (item) {
      item.classList.remove('is-open');
      var c = item.querySelector('.nav-caret'); if (c) { c.setAttribute('aria-expanded', 'false'); c.focus(); }
    });
  });

  document.querySelectorAll('.svc-tabs').forEach(function (group) {
    var tabs = group.querySelectorAll('.svc-tab');
    var show = function (tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); show(n); n.focus(); }
      });
    });
  });
}());
