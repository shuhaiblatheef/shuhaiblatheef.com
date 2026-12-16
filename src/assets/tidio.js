/* Tidio live chat loader — paste your public key below (from tidio.com → Settings → Live chat → Installation) */
(function () {
  var TIDIO_KEY = 'ttswzrrqyvx8fma79z2lnm2nwp5gstjh'; // e.g. 'abcd1234efgh5678' from //code.tidio.co/abcd1234efgh5678.js

  // WhatsApp floating button on every page (added if the page doesn't have one)
  var WA = 'https://wa.me/971507322034?text=' + encodeURIComponent('Hi Shuhaib, I found you on shuhaiblatheef.com');
  var BOT = '<svg class="wa-bot" viewBox="9 8 46 50" aria-hidden="true">'
    + '<rect x="21" y="10" width="8" height="5" rx="1.5" fill="#e6eef2"/><rect x="35" y="10" width="8" height="5" rx="1.5" fill="#e6eef2"/>'
    + '<rect x="10" y="25" width="5" height="10" rx="2" fill="#14b8ad"/><rect x="49" y="25" width="5" height="10" rx="2" fill="#14b8ad"/>'
    + '<rect x="13" y="14" width="38" height="31" rx="8" fill="#f3f6f8"/>'
    + '<rect x="13" y="38" width="38" height="7" rx="3" fill="#dbe3e8"/>'
    + '<rect x="18" y="19" width="28" height="18" rx="5" fill="#0b1418"/>'
    + '<g class="wa-eyes" fill="none" stroke="#66FCF1" stroke-width="2.6" stroke-linecap="round"><path d="M23 29q3-4 6 0"/><path d="M35 29q3-4 6 0"/><path d="M29 33q3 2.4 6 0" stroke-width="2"/></g>'
    + '<rect x="22" y="45" width="20" height="8" rx="2" fill="#14b8ad"/>'
    + '<g class="wa-phone"><rect x="38" y="33" width="15" height="24" rx="3.5" fill="#0b1418" stroke="#66FCF1" stroke-width="1.6"/>'
    + '<circle cx="45.5" cy="44" r="4.6" fill="none" stroke="#66FCF1" stroke-width="1.5"/><path d="M42 48.6l.8-2.6" stroke="#66FCF1" stroke-width="1.5" stroke-linecap="round"/>'
    + '<path d="M44 42.2c.3 1.4 1.4 2.6 2.9 3" stroke="#66FCF1" stroke-width="1.3" stroke-linecap="round" fill="none"/>'
    + '<path d="M36 52a4 4 0 1 1 5 3.8" fill="none" stroke="#ffc928" stroke-width="3" stroke-linecap="round"/></g>'
    + '</svg>';
  var css = document.createElement('style');
  css.textContent =
    'a.wa-float{position:fixed!important;right:18px!important;bottom:18px!important;z-index:60;width:64px!important;height:64px!important;border-radius:50%!important;display:grid!important;place-items:center;'
    + 'background:radial-gradient(circle at 35% 30%,#1c3f3d,#06100f 70%)!important;border:1.5px solid rgba(102,252,241,.7);box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 22px rgba(102,252,241,.35)!important;transition:transform .25s;animation:waBob 3.2s ease-in-out infinite;overflow:visible;text-decoration:none}'
    + 'a.wa-float:hover{transform:scale(1.08)}'
    + 'a.wa-float>svg:not(.wa-bot){display:none!important}'
    + 'a.wa-float .wa-bot{width:46px!important;height:50px!important;fill:initial!important;overflow:visible}'
    + 'a.wa-float::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid #66FCF1;opacity:0;animation:waRing 3.2s ease-out infinite;pointer-events:none}'
    + 'a.wa-float::before{content:"WhatsApp me";position:absolute;right:76px;top:50%;transform:translate(8px,-50%);white-space:nowrap;padding:8px 14px;border-radius:999px;background:#66FCF1;color:#031212;font:600 14px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;opacity:0;transition:.25s;pointer-events:none;box-shadow:0 8px 24px rgba(0,0,0,.4)}'
    + 'a.wa-float:hover::before,a.wa-float.peek::before{opacity:1;transform:translate(0,-50%)}'
    + '.wa-phone{transform-origin:45px 50px;animation:waCall 3.2s ease-in-out infinite}'
    + '.wa-eyes{animation:waBlink 4.5s infinite;transform-origin:32px 29px}'
    + '@keyframes waBob{50%{translate:0 -4px}}'
    + '@keyframes waRing{0%,40%{opacity:0;transform:scale(1)}45%{opacity:.8}100%{opacity:0;transform:scale(1.45)}}'
    + '@keyframes waCall{0%,40%,100%{transform:rotate(0)}44%,52%,60%{transform:rotate(-14deg)}48%,56%{transform:rotate(12deg)}}'
    + '@keyframes waBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'
    + '@media(prefers-reduced-motion:reduce){a.wa-float,a.wa-float::after,.wa-phone,.wa-eyes{animation:none}}'
    + '@media(max-width:600px){a.wa-float{width:56px!important;height:56px!important;right:14px!important;bottom:14px!important}a.wa-float .wa-bot{width:40px!important;height:44px!important}}';
  document.head.appendChild(css);

  function addWa() {
    var a = document.querySelector('.wa-float');
    if (!a) {
      a = document.createElement('a');
      a.className = 'wa-float'; a.href = WA; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'Chat on WhatsApp');
      document.body.appendChild(a);
    }
    a.innerHTML = BOT;
    setTimeout(function () { a.classList.add('peek'); setTimeout(function () { a.classList.remove('peek'); }, 3500); }, 5000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addWa); else addWa();

  if (!TIDIO_KEY) return;
  // Load Tidio after the visitor's first interaction so it doesn't slow the first page load.
  var loaded = false, evs = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'wheel', 'keydown'];
  function loadTidio() {
    if (loaded) return; loaded = true;
    evs.forEach(function (e) { removeEventListener(e, loadTidio); });
    var s = document.createElement('script');
    s.src = 'https://code.tidio.co/' + TIDIO_KEY + '.js';
    s.async = true;
    document.body.appendChild(s);
  }
  // Only load live chat if the visitor allowed it in the cookie popup (assets/consent.js).
  function chatAllowed() { var c = window.shbConsentState; return !!(c && c.chat); }
  function arm() { if (chatAllowed() && !loaded) evs.forEach(function (e) { addEventListener(e, loadTidio, { passive: true }); }); }
  document.addEventListener('shb:consent', function () { if (chatAllowed()) loadTidio(); });
  arm();
})();
