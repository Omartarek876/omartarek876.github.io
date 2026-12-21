(function () {
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function flash(btn, ok) {
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    btn.textContent = ok ? 'Copied' : 'Copy failed';
    btn.classList.toggle('is-ok', ok);
    clearTimeout(btn._t);
    btn._t = setTimeout(function () {
      btn.textContent = btn.dataset.label;
      btn.classList.remove('is-ok');
    }, 1700);
  }
  document.querySelectorAll('.v3-copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { flash(btn, true); },
          function () { flash(btn, fallbackCopy(text)); });
      } else {
        flash(btn, fallbackCopy(text));
      }
    });
  });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function inView(el) {
    var r = el.getBoundingClientRect();
    var h = window.innerHeight || document.documentElement.clientHeight || 0;
    return r.top < h * 0.94 && r.bottom > 0;
  }

  var items = [].slice.call(document.querySelectorAll('.v3-reveal'));
  function show(el) { el.classList.add('is-in'); }

  // stagger the ones that share a parent, so a grid rises in one after another
  items.forEach(function (el) {
    var p = el.parentNode;
    var sibs = p ? [].filter.call(p.children, function (c) {
      return c.classList && c.classList.contains('v3-reveal');
    }) : [];
    var i = sibs.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i * 70, 280) + 'ms';
  });

  var rest = items;
  if (reduce) {
    items.forEach(show);
    rest = [];
  } else {
    rest = items.filter(function (el) {
      if (inView(el)) { show(el); return false; }
      return true;
    });
    if ('IntersectionObserver' in window && rest.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      rest.forEach(function (el) { io.observe(el); });
    } else {
      rest.forEach(show);
      rest = [];
    }
  }

  var counters = [].slice.call(document.querySelectorAll('[data-count]'));
  var started = [];
  function countUp(el) {
    if (started.indexOf(el) > -1) return;
    started.push(el);
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { el.textContent = String(target); return; }
    var t0 = null, dur = 950;
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(frame);
    }
    el.textContent = '0';
    requestAnimationFrame(frame);
    // if frames never tick (background tab, throttled paint), land on the real figure anyway
    setTimeout(function () { el.textContent = String(target); }, dur + 250);
  }
  var pending = [];
  counters.forEach(function (c) {
    if (reduce || inView(c)) countUp(c); else pending.push(c);
  });
  if (pending.length && 'IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    pending.forEach(function (c) { io2.observe(c); });
  } else {
    pending.forEach(countUp);
  }

  // safety net: nothing stays hidden and no figure stays at zero if an observer never fires
  setTimeout(function () {
    items.forEach(show);
    counters.forEach(countUp);
  }, 3000);
})();
