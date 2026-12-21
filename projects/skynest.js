'use strict';
/* Skynest Towers cinematic interactions: progress bar, parallax,
   journey chapter dots, animated counters, Pick Your Home tabs,
   sunset slider. All guarded; respects prefers-reduced-motion. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* reuse images already embedded on the page (keeps file size down) */
  function sourceByAlt(alt) {
    var imgs = document.querySelectorAll('img[alt]');
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].getAttribute('alt') === alt && imgs[i].getAttribute('src')) return imgs[i].getAttribute('src');
    }
    return null;
  }
  document.querySelectorAll('img[data-clone-alt]').forEach(function (el) {
    var src = sourceByAlt(el.getAttribute('data-clone-alt'));
    if (src) el.src = src;
  });
  document.querySelectorAll('[data-clone-bg-alt]').forEach(function (el) {
    var src = sourceByAlt(el.getAttribute('data-clone-bg-alt'));
    if (src) el.style.backgroundImage = 'url("' + src + '")';
  });

  /* scroll progress */
  var bar = document.getElementById('progress');
  function progress() {
    if (!bar) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }

  /* parallax layers */
  var layers = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  function parallax() {
    if (reduced) return;
    var vh = window.innerHeight;
    layers.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
      var offset = (r.top + r.height / 2 - vh / 2) * speed;
      el.style.transform = 'translateY(' + offset.toFixed(1) + 'px)';
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { progress(); parallax(); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  progress(); parallax();

  /* animated counters */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    if (reduced) { el.textContent = target.toLocaleString('en-IN'); return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* journey chapter dots + panel state */
  var panels = document.querySelectorAll('.j-panel');
  var dots = document.querySelectorAll('.j-dots i');
  if (panels.length && 'IntersectionObserver' in window) {
    var jio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        var idx = Array.prototype.indexOf.call(panels, e.target);
        dots.forEach(function (d, i) { d.classList.toggle('on', i === idx); });
      });
    }, { threshold: 0.45 });
    panels.forEach(function (p) { jio.observe(p); });
  }

  /* Pick Your Home tabs */
  var tabs = document.querySelectorAll('.pick-tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
      tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.pick-panel').forEach(function (p) { p.classList.remove('on'); });
      var panel = document.getElementById('panel-' + tab.getAttribute('data-pick'));
      if (panel) panel.classList.add('on');
    });
  });

  /* sunset slider: day -> sunset -> evening */
  var range = document.getElementById('sunsetRange');
  var img = document.getElementById('sunsetImg');
  var veil = document.getElementById('sunsetVeil');
  var clock = document.getElementById('sunsetClock');
  var label = document.getElementById('sunsetLabel');
  function fmtTime(mins) {
    var h = Math.floor(mins / 60), m = Math.round(mins % 60);
    if (m === 60) { h += 1; m = 0; }
    var suffix = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + suffix;
  }
  function sunset() {
    if (!range || !img || !veil) return;
    var v = parseFloat(range.value) / 100; /* 0 day .. 1 evening */
    var warm = Math.sin(Math.min(v * 1.15, 1) * Math.PI); /* peaks near sunset */
    var dark = Math.max(0, (v - 0.55) / 0.45);
    img.style.filter = 'brightness(' + (1 - dark * 0.55).toFixed(3) +
      ') saturate(' + (1 + warm * 0.45 - dark * 0.25).toFixed(3) +
      ') hue-rotate(' + (-warm * 14).toFixed(1) + 'deg)';
    veil.style.background = 'linear-gradient(180deg, rgba(255,122,26,' +
      (warm * 0.38).toFixed(3) + '), rgba(16,12,64,' + (dark * 0.55).toFixed(3) + '))';
    if (clock) clock.textContent = fmtTime(15 * 60 + v * 4.5 * 60); /* 3:00 PM -> 7:30 PM */
    if (label) label.textContent = v < 0.4 ? 'Afternoon' : (v < 0.75 ? 'Sunset' : 'Evening');
  }
  if (range) { range.addEventListener('input', sunset); sunset(); }

  /* project film: load video data only on tap (keeps page light) */
  var filmBtn = document.getElementById('skynestFilmPlay');
  var film = document.getElementById('skynestFilm');
  if (filmBtn && film) {
    filmBtn.addEventListener('click', function () {
      filmBtn.querySelector('b').textContent = 'Loading film...';
      var s = document.createElement('script');
      s.src = 'skynest-video-data.js';
      s.onload = function () {
        try {
          var bin = atob(window.__SKYNEST_VIDEO_B64__);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          film.src = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
        } catch (e) {
          film.src = 'data:video/mp4;base64,' + window.__SKYNEST_VIDEO_B64__;
        }
        filmBtn.style.display = 'none';
        film.play();
      };
      s.onerror = function () { filmBtn.querySelector('b').textContent = 'Could not load — tap to retry'; };
      document.body.appendChild(s);
    }, { once: false });
  }
})();
