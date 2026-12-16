// Cookie consent with an animated "Cookie Bot".
// Stores the choice in localStorage ("shb-consent") and fires a "shb:consent" event.
// Live chat (Tidio) only loads when chat is allowed. Footer links call window.shbConsent.open().
(function () {
  var KEY = 'shb-consent', VERSION = 1;
  function read() { try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); return c && c.v === VERSION ? c : null; } catch (e) { return null; } }
  function save(chat) {
    var c = { v: VERSION, chat: !!chat, t: new Date().toISOString().slice(0, 10) };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    window.shbConsentState = c;
    document.dispatchEvent(new CustomEvent('shb:consent', { detail: c }));
    return c;
  }
  window.shbConsentState = read();
  var path = (document.currentScript && document.currentScript.src || '').replace(/assets\/consent\.js.*$/, '');
  var privacyUrl = path + 'privacy/';

  var css = '\
.ck{position:fixed;left:20px;bottom:20px;z-index:90;width:min(390px,calc(100vw - 24px));font:15px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",system-ui,sans-serif;color:#eafffd;transform:translateY(140%) rotate(-4deg);opacity:0;transition:transform .7s cubic-bezier(.2,1.4,.4,1),opacity .4s}\
.ck.in{transform:none;opacity:1}\
.ck.out{transform:translateY(160%) rotate(6deg);opacity:0;transition:transform .6s cubic-bezier(.6,-.4,.7,.3),opacity .5s .1s}\
.ck-card{position:relative;padding:20px 20px 18px 118px;border-radius:26px;background:radial-gradient(130% 120% at 0% 0%,rgba(102,252,241,.16),rgba(6,14,20,.94) 55%),rgba(6,14,20,.94);border:1px solid rgba(102,252,241,.35);box-shadow:0 24px 60px -18px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.03) inset;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);overflow:visible}\
.ck-card::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;background:conic-gradient(from var(--a,0deg),transparent 0 70%,#66FCF1 80%,#b9a7ff 88%,transparent 95%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:ckSpin 4s linear infinite;pointer-events:none}\
@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}\
@keyframes ckSpin{to{--a:360deg}}\
.ck-bot{position:absolute;left:10px;bottom:10px;width:104px;height:122px}\
.ck-bot svg{width:100%;height:100%;overflow:visible}\
.ck-body{transform-origin:52px 110px;animation:ckBob 2.6s ease-in-out infinite}\
@keyframes ckBob{50%{transform:translateY(-4px) rotate(-2deg)}}\
.ck-arm{transform-origin:78px 72px;animation:ckWave 2.6s ease-in-out infinite}\
@keyframes ckWave{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-14deg)}80%{transform:rotate(6deg)}90%{transform:rotate(-8deg)}}\
.ck-cookie{transform-origin:90px 52px;animation:ckWobble 2.6s ease-in-out infinite}\
@keyframes ckWobble{50%{transform:rotate(10deg) scale(1.04)}}\
.ck-eyes .e-happy{display:block}.ck-eyes .e-love,.ck-eyes .e-meh{display:none}\
.ck.love .e-happy,.ck.meh .e-happy{display:none}.ck.love .e-love{display:block}.ck.meh .e-meh{display:block}\
.ck-blink{transform-origin:52px 46px;animation:ckBlink 4.2s infinite}\
@keyframes ckBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}\
.ck.eat .ck-arm{animation:ckFeed .9s cubic-bezier(.3,1.4,.5,1) forwards}\
@keyframes ckFeed{to{transform:rotate(-58deg) translate(-6px,4px)}}\
.ck.eat .ck-cookie{animation:none}\
.ck .bite{opacity:0}.ck .bite-c{fill:#07121a}html[data-theme=light] .ck .bite-c{fill:#eefcfb}.ck.eat .b1{animation:ckBite .01s .55s forwards}.ck.eat .b2{animation:ckBite .01s .8s forwards}.ck.eat .b3{animation:ckBite .01s 1.05s forwards}\
@keyframes ckBite{to{opacity:1}}\
.ck.meh .ck-cookie{animation:ckPut .6s ease forwards}\
@keyframes ckPut{to{transform:translate(8px,40px) scale(.4) rotate(40deg);opacity:0}}\
.ck.meh .ck-body{animation:ckShrug .5s ease 2}\
@keyframes ckShrug{50%{transform:translateY(-6px)}}\
.ck h2{margin:0 0 4px;font-size:18px;font-weight:600;color:#fff;letter-spacing:-.01em}\
.ck p{margin:0;color:#b9ccd2;font-size:14px}\
.ck p a{color:#66FCF1}\
.ck-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\
.ck button{font:inherit;font-size:14px;font-weight:600;border-radius:999px;cursor:pointer;min-height:40px;padding:0 16px;transition:transform .25s cubic-bezier(.3,1.6,.5,1),background .2s,color .2s,border-color .2s}\
.ck button:hover{transform:translateY(-2px) scale(1.03)}\
.ck .ck-yes{background:#66FCF1;color:#031212;border:0;box-shadow:0 0 22px rgba(102,252,241,.35)}\
.ck .ck-no{background:transparent;color:#eafffd;border:1px solid rgba(234,255,253,.35)}\
.ck .ck-more{background:none;border:0;color:#8fb3b9;text-decoration:underline;padding:0 6px}\
.ck-prefs{display:none;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}\
.ck.open .ck-prefs{display:block}\
.ck-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 0;font-size:14px}\
.ck-row small{display:block;color:#8fb3b9;font-size:12.5px}\
.ck-sw{position:relative;flex:none;width:44px;height:26px;border-radius:99px;background:#26363c;border:0;padding:0!important;min-height:0!important}\
.ck-sw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}\
.ck-sw[aria-checked=true]{background:#66FCF1}.ck-sw[aria-checked=true]::after{transform:translateX(18px)}\
.ck-sw[disabled]{opacity:.55;cursor:default}\
.ck-save{margin-top:8px;background:#66FCF1;color:#031212;border:0}\
.ck-crumb{position:fixed;z-index:91;width:7px;height:7px;border-radius:2px;background:#c98a3e;pointer-events:none}\
html[data-theme=light] .ck{color:#0b0b0b}\
html[data-theme=light] .ck-card{background:radial-gradient(130% 120% at 0% 0%,rgba(102,252,241,.28),rgba(255,255,255,.97) 55%),rgba(255,255,255,.97);border-color:rgba(8,133,124,.3);box-shadow:0 24px 60px -22px rgba(0,0,0,.35)}\
html[data-theme=light] .ck h2{color:#0b0b0b}html[data-theme=light] .ck p,html[data-theme=light] .ck-row small{color:#4a555e}\
html[data-theme=light] .ck p a{color:#08857c}html[data-theme=light] .ck .ck-no{color:#0b0b0b;border-color:rgba(0,0,0,.25)}html[data-theme=light] .ck .ck-more{color:#4a555e}\
html[data-theme=light] .ck-prefs{border-top-color:rgba(0,0,0,.1)}html[data-theme=light] .ck-sw{background:#d5dde1}html[data-theme=light] .ck-sw[aria-checked=true]{background:#12bfb3}\
@media(min-width:900px){.ck{left:50%;bottom:24px;width:min(1040px,calc(100vw - 48px));transform:translate(-50%,150%) rotate(-2deg)}.ck.in{transform:translateX(-50%)}.ck.out{transform:translate(-50%,170%) rotate(3deg)}.ck-card{display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:32px;padding:24px 28px 24px 140px}.ck h2{grid-column:1;grid-row:1;font-size:20px}.ck p{grid-column:1;grid-row:2;font-size:15px;max-width:58ch}.ck-btns{grid-column:2;grid-row:1/3;margin-top:0;flex-wrap:nowrap;align-items:center}.ck-prefs{grid-column:1/-1;grid-row:3}.ck.open .ck-prefs{display:grid;grid-template-columns:1fr 1fr auto;gap:8px 32px;align-items:center}.ck-save{margin-top:0}.ck-bot{left:22px;bottom:10px;width:108px;height:126px}}@media(max-width:600px){.ck{left:12px;right:12px;bottom:12px;width:auto}.ck-card{padding:16px 16px 16px 96px}.ck-bot{width:86px;height:100px;left:6px}}\
@media(prefers-reduced-motion:reduce){.ck,.ck *{animation:none!important;transition:none!important}}';

  var bot = '<svg viewBox="0 0 110 128" aria-hidden="true">' +
    '<ellipse cx="54" cy="122" rx="30" ry="5" fill="rgba(102,252,241,.25)"/>' +
    '<g class="ck-body">' +
    // legs
    '<rect x="34" y="96" width="14" height="18" rx="3" fill="#f3f6f8"/><rect x="58" y="96" width="14" height="18" rx="3" fill="#f3f6f8"/>' +
    '<rect x="31" y="110" width="19" height="8" rx="3" fill="#2b3440"/><rect x="56" y="110" width="19" height="8" rx="3" fill="#2b3440"/>' +
    // torso
    '<rect x="26" y="64" width="54" height="36" rx="7" fill="#14b8ad"/><rect x="38" y="72" width="30" height="20" rx="4" fill="#0b1418"/>' +
    '<circle cx="53" cy="82" r="5.5" fill="#9ffff8"><animate attributeName="opacity" values="1;.5;1" dur="1.8s" repeatCount="indefinite"/></circle>' +
    // left arm
    '<rect x="14" y="66" width="12" height="26" rx="5" fill="#f3f6f8"/><path d="M14 95a6 6 0 1 0 12 0" fill="none" stroke="#ffc928" stroke-width="4" stroke-linecap="round"/>' +
    // head
    '<rect x="36" y="8" width="8" height="5" rx="1.5" fill="#e6eef2"/><rect x="62" y="8" width="8" height="5" rx="1.5" fill="#e6eef2"/>' +
    '<line x1="53" y1="4" x2="53" y2="12" stroke="#9aa7b2" stroke-width="2"/><circle cx="53" cy="3" r="3" fill="#8b6cff"/>' +
    '<rect x="24" y="12" width="58" height="46" rx="11" fill="#f3f6f8"/><rect x="16" y="28" width="8" height="14" rx="3" fill="#14b8ad"/><rect x="82" y="28" width="8" height="14" rx="3" fill="#14b8ad"/>' +
    '<rect x="31" y="20" width="44" height="30" rx="7" fill="#0b1418"/>' +
    '<g class="ck-eyes ck-blink" fill="none" stroke="#66FCF1" stroke-width="3.4" stroke-linecap="round">' +
    '<g class="e-happy"><path d="M39 36q5-6 10 0"/><path d="M57 36q5-6 10 0"/><path d="M48 43q5 3.5 10 0" stroke-width="2.6"/></g>' +
    '<g class="e-love" fill="#ff6f9c" stroke="none"><path d="M44 42c-5-3-7-6-7-8.5a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 2.5-2 5.5-7 8.5z"/><path d="M62 42c-5-3-7-6-7-8.5a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 2.5-2 5.5-7 8.5z"/></g>' +
    '<g class="e-meh"><path d="M39 35h10M57 35h10"/><path d="M47 44h12" stroke-width="2.6"/></g>' +
    '</g>' +
    // right arm with cookie
    '<g class="ck-arm"><rect x="80" y="66" width="12" height="24" rx="5" fill="#f3f6f8"/>' +
    '<g class="ck-cookie"><circle cx="90" cy="52" r="15" fill="#d9a05b"/><circle cx="90" cy="52" r="15" fill="none" stroke="#b97c35" stroke-width="2"/>' +
    '<circle cx="84" cy="47" r="2.4" fill="#5a3416"/><circle cx="95" cy="46" r="2" fill="#5a3416"/><circle cx="92" cy="57" r="2.6" fill="#5a3416"/><circle cx="83" cy="57" r="1.8" fill="#5a3416"/><circle cx="98" cy="54" r="1.6" fill="#5a3416"/>' +
    '<g class="bite b1"><circle cx="80" cy="41" r="6" class="bite-c"/></g><g class="bite b2"><circle cx="77" cy="50" r="6" class="bite-c"/></g><g class="bite b3"><circle cx="80" cy="59" r="6" class="bite-c"/></g></g>' +
    '<path d="M80 92a6 6 0 1 0 12 0" fill="none" stroke="#ffc928" stroke-width="4" stroke-linecap="round"/></g>' +
    '</g></svg>';

  var el, chatOn = true;
  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    el = document.createElement('section');
    el.className = 'ck'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-live', 'polite'); el.setAttribute('aria-label', 'Cookie settings');
    el.innerHTML = '<div class="ck-card"><div class="ck-bot">' + bot + '</div>' +
      '<h2>Cookie time! 🍪</h2>' +
      '<p>I use a few cookies to remember your settings and to run live chat. Want one? <a href="' + privacyUrl + '">Privacy &amp; cookies</a></p>' +
      '<div class="ck-btns"><button class="ck-yes" type="button">Accept all</button><button class="ck-no" type="button">Essentials only</button><button class="ck-more" type="button" aria-expanded="false">Choose</button></div>' +
      '<div class="ck-prefs">' +
      '<div class="ck-row"><span>Essential<small>Theme, your choices, site features. Always on.</small></span><button class="ck-sw" type="button" role="switch" aria-checked="true" disabled aria-label="Essential cookies (always on)"></button></div>' +
      '<div class="ck-row"><span>Live chat<small>Tidio chat widget, so you can message me.</small></span><button class="ck-sw ck-chat" type="button" role="switch" aria-checked="true" aria-label="Live chat cookies"></button></div>' +
      '<button class="ck-save" type="button">Save my choice</button></div></div>';
    document.body.appendChild(el);
    el.querySelector('.ck-yes').onclick = function () { finish(true); };
    el.querySelector('.ck-no').onclick = function () { finish(false); };
    el.querySelector('.ck-more').onclick = function () { var o = el.classList.toggle('open'); this.setAttribute('aria-expanded', o); };
    var sw = el.querySelector('.ck-chat');
    sw.onclick = function () { chatOn = !chatOn; sw.setAttribute('aria-checked', chatOn); };
    el.querySelector('.ck-save').onclick = function () { finish(chatOn); };
  }

  function crumbs() {
    var r = el.querySelector('.ck-bot').getBoundingClientRect(), x0 = r.left + r.width * 0.72, y0 = r.top + r.height * 0.4;
    for (var i = 0; i < 18; i++) (function () {
      var c = document.createElement('i'); c.className = 'ck-crumb'; document.body.appendChild(c);
      var a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 120, vx = Math.cos(a) * v, vy = Math.sin(a) * v - 120, x = x0, y = y0, t0 = performance.now();
      c.style.background = ['#c98a3e', '#d9a05b', '#5a3416', '#66FCF1'][i % 4];
      (function step(now) {
        var t = (now - t0) / 1000; if (t > 1.1) { c.remove(); return; }
        c.style.transform = 'translate(' + (x + vx * t) + 'px,' + (y + vy * t + 260 * t * t) + 'px) rotate(' + t * 540 + 'deg)'; c.style.opacity = 1 - t / 1.1;
        requestAnimationFrame(step);
      })(t0);
    })();
  }

  function finish(chat) {
    save(chat);
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (chat) { el.classList.add('eat'); setTimeout(function () { el.classList.add('love'); if (!reduce) crumbs(); }, 600); }
    else el.classList.add('meh');
    setTimeout(function () { el.classList.add('out'); }, reduce ? 0 : 1500);
    setTimeout(function () { el.remove(); el = null; }, reduce ? 50 : 2300);
  }

  function open() {
    if (el) return;
    var c = window.shbConsentState; chatOn = c ? !!c.chat : true;
    build();
    el.querySelector('.ck-chat').setAttribute('aria-checked', chatOn);
    if (c) { el.classList.add('open'); el.querySelector('.ck-more').setAttribute('aria-expanded', 'true'); }
    requestAnimationFrame(function () { requestAnimationFrame(function () { el && el.classList.add('in'); }); });
  }
  window.shbConsent = { open: open, get: function () { return window.shbConsentState; } };

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); open(); }
  });

  if (!window.shbConsentState) {
    var show = function () { setTimeout(open, 1200); };
    if (document.readyState === 'complete') show(); else addEventListener('load', show);
  }
})();
