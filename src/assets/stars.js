// Night-sky background: twinkling stars + occasional shooting stars (dark mode only).
(function () {
  var d = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = document.createElement('canvas');
  cv.className = 'sky';
  cv.setAttribute('aria-hidden', 'true');
  var g = cv.getContext('2d');
  var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  var W = 0, H = 0, stars = [], base = null, shoots = [], nextShoot = 0, raf = 0, last = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function build() {
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    var n = Math.round(Math.min(260, W * H / 7000));
    stars = [];
    for (var i = 0; i < n; i++) {
      var big = Math.random() < 0.08;
      stars.push({ x: Math.random() * W, y: Math.random() * H, r: big ? rand(1, 1.6) : rand(0.35, 0.9),
        a: rand(0.35, 0.95), tw: Math.random() < 0.35, sp: rand(0.6, 2.2), ph: Math.random() * 6.28,
        c: Math.random() < 0.15 ? '170,255,250' : (Math.random() < 0.1 ? '200,185,255' : '255,255,255') });
    }
    // Static layer: sky gradient, faint nebula glow and non-twinkling stars
    base = document.createElement('canvas'); base.width = cv.width; base.height = cv.height;
    var b = base.getContext('2d'); b.scale(DPR, DPR);
    var sky = b.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#02030a'); sky.addColorStop(0.6, '#030712'); sky.addColorStop(1, '#04101a');
    b.fillStyle = sky; b.fillRect(0, 0, W, H);
    [[0.82, 0.25, 'rgba(102,252,241,0.05)'], [0.15, 0.7, 'rgba(140,110,255,0.045)']].forEach(function (n) {
      var r = Math.max(W, H) * 0.55, gr = b.createRadialGradient(W * n[0], H * n[1], 0, W * n[0], H * n[1], r);
      gr.addColorStop(0, n[2]); gr.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = gr; b.fillRect(0, 0, W, H);
    });
    stars.forEach(function (s) { if (!s.tw) dot(b, s, s.a); });
  }

  function dot(c, s, a) {
    c.fillStyle = 'rgba(' + s.c + ',' + a.toFixed(3) + ')';
    c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.2832); c.fill();
    if (s.r > 1) { c.fillStyle = 'rgba(' + s.c + ',' + (a * 0.15).toFixed(3) + ')'; c.beginPath(); c.arc(s.x, s.y, s.r * 3, 0, 6.2832); c.fill(); }
  }

  function shoot(now) {
    var ang = rand(0.35, 0.65) * (Math.random() < 0.5 ? 1 : -1) + (Math.random() < 0.5 ? 0 : Math.PI);
    shoots.push({ x: rand(W * 0.1, W * 0.9), y: rand(0, H * 0.45), vx: Math.cos(ang) * rand(700, 1100), vy: Math.abs(Math.sin(ang)) * rand(350, 600), life: 0, max: rand(0.7, 1.1), len: rand(130, 230) });
    nextShoot = now + rand(3500, 8000);
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base, 0, 0); g.setTransform(DPR, 0, 0, DPR, 0, 0);
    var t = now / 1000;
    for (var i = 0; i < stars.length; i++) { var s = stars[i]; if (s.tw) dot(g, s, s.a * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph)))); }
    if (now > nextShoot) shoot(now);
    shoots = shoots.filter(function (m) {
      m.life += dt; m.x += m.vx * dt; m.y += m.vy * dt;
      var k = m.life / m.max; if (k >= 1) return false;
      var fade = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
      var sp = Math.hypot(m.vx, m.vy), tx = m.x - m.vx / sp * m.len, ty = m.y - m.vy / sp * m.len;
      var gr = g.createLinearGradient(m.x, m.y, tx, ty);
      gr.addColorStop(0, 'rgba(255,255,255,' + (0.95 * fade).toFixed(3) + ')');
      gr.addColorStop(0.3, 'rgba(160,255,250,' + (0.45 * fade).toFixed(3) + ')');
      gr.addColorStop(1, 'rgba(160,255,250,0)');
      g.strokeStyle = gr; g.lineWidth = 2.2; g.lineCap = 'round';
      g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(tx, ty); g.stroke();
      g.fillStyle = 'rgba(255,255,255,' + fade.toFixed(3) + ')'; g.beginPath(); g.arc(m.x, m.y, 1.8, 0, 6.2832); g.fill();
      return true;
    });
  }

  function isDark() { return d.getAttribute('data-theme') !== 'light'; }
  function start() {
    stop();
    if (!isDark() || document.hidden) return;
    if (reduce) { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base, 0, 0); g.setTransform(DPR, 0, 0, DPR, 0, 0); stars.forEach(function (s) { if (s.tw) dot(g, s, s.a); }); return; }
    last = 0; nextShoot = performance.now() + rand(1500, 3500); raf = requestAnimationFrame(frame);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  function init() {
    document.body.prepend(cv);
    d.classList.add('has-sky');
    build(); start();
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (Math.abs(innerWidth - W) > 40 || Math.abs(innerHeight - H) > 120) { build(); start(); } }, 200); });
    document.addEventListener('visibilitychange', start);
    new MutationObserver(start).observe(d, { attributes: true, attributeFilter: ['data-theme'] });
  }
  var go = function () { ('requestIdleCallback' in window) ? requestIdleCallback(init, { timeout: 1500 }) : setTimeout(init, 300); };
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
