/* Tidio live chat loader — paste your public key below (from tidio.com → Settings → Live chat → Installation) */
(function () {
  var TIDIO_KEY = 'ttswzrrqyvx8fma79z2lnm2nwp5gstjh'; // e.g. 'abcd1234efgh5678' from //code.tidio.co/abcd1234efgh5678.js

  // WhatsApp floating button on every page (added if the page doesn't have one)
  var WA = 'https://wa.me/971507322034?text=' + encodeURIComponent('Hi Shuhaib, I found you on shuhaiblatheef.com');
  var css = document.createElement('style');
  css.textContent =
    '.wa-float{position:fixed;right:20px;bottom:20px;z-index:60;width:58px;height:58px;border-radius:50%;background:#25D366;display:grid;place-items:center;box-shadow:0 10px 30px rgba(0,0,0,.4);transition:transform .2s,bottom .3s}' +
    '.wa-float:hover{transform:scale(1.08)}.wa-float svg{width:30px;height:30px;fill:#fff}' +
    (TIDIO_KEY ? '.wa-float{bottom:100px}' : '');
  document.head.appendChild(css);

  function addWa() {
    if (document.querySelector('.wa-float')) return;
    var a = document.createElement('a');
    a.className = 'wa-float'; a.href = WA; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Chat on WhatsApp');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addWa); else addWa();

  if (!TIDIO_KEY) return;
  var s = document.createElement('script');
  s.src = 'https://code.tidio.co/' + TIDIO_KEY + '.js';
  s.async = true;
  document.body ? document.body.appendChild(s) : document.head.appendChild(s);
})();
