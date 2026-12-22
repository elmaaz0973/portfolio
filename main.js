// Theme toggle + the animated background. Everything else on this page is
// plain HTML and CSS, so the site reads fine with scripts turned off.

(function () {
  var root = document.documentElement;
  var matrix = {};
  var btn = document.getElementById('theme-toggle');
  var saved = null;

  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function label() {
    var dark = root.getAttribute('data-theme') !== 'light';
    if (btn) btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    if (typeof matrix.themeChanged === 'function') matrix.themeChanged();
  }

  if (btn) {
    label();
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
  }

  /* ---------------------------------------------------------
     Matrix rain background (same motion as the original site)
     --------------------------------------------------------- */

  (function () {
    var canvas = document.getElementById('matrix-bg');
    if (!canvas || !canvas.getContext) return;

    var ctx = canvas.getContext('2d', { alpha: false });
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>/?\u30a2\u30a3\u30a5\u30a7\u30a9';
    var STEP = 35;             // ms between frames, same as the original
    var width = 0, height = 0, fontSize = 16, drops = [];
    var last = 0, raf = null;
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function dark() { return root.getAttribute('data-theme') !== 'light'; }
    function bgColor() { return dark() ? '#0b1220' : '#f7f8fa'; }
    function fadeColor() { return dark() ? 'rgba(11,18,32,0.17)' : 'rgba(247,248,250,0.17)'; }
    function charColor() { return dark() ? 'rgba(77,184,245,0.42)' : 'rgba(13,111,168,0.26)'; }

    function size() {
      var w = canvas.clientWidth || window.innerWidth;
      var h = canvas.clientHeight || window.innerHeight;
      if (w === width && h === height) return false;
      width = canvas.width = w;
      height = canvas.height = h;
      fontSize = width < 640 ? 14 : 16;
      var cols = Math.floor(width / fontSize);
      drops = new Array(cols);
      for (var i = 0; i < cols; i++) drops[i] = 1;
      paintBase();
      return true;
    }

    function paintBase() {
      ctx.fillStyle = bgColor();
      ctx.fillRect(0, 0, width, height);
    }

    function draw() {
      ctx.fillStyle = fadeColor();
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = charColor();
      ctx.font = fontSize + 'px monospace';
      for (var i = 0; i < drops.length; i++) {
        var text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }

    function loop(ts) {
      raf = window.requestAnimationFrame(loop);
      if (document.hidden) return;
      if (ts - last < STEP) return;
      last = ts;
      draw();
    }

    matrix.themeChanged = function () {
      paintBase();
      if (calm) draw();
    };

    size();
    if (calm) {
      draw();
    } else {
      raf = window.requestAnimationFrame(loop);
    }

    var t = null;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(function () { size(); }, 150);
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && !calm && !raf) raf = window.requestAnimationFrame(loop);
    });
  })();

    /* ---------------------------------------------------------
     Cards reveal one after another as they scroll into view
     --------------------------------------------------------- */

  (function () {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
    if (!cards.length) return;

    if (!('IntersectionObserver' in window)) {
      cards.forEach(function (c) { c.classList.add('in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var i = cards.indexOf(el) % 3;           // stagger within a row
        el.style.setProperty('--reveal', (i * 90) + 'ms');
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    cards.forEach(function (c) { io.observe(c); });
  })();
})();
