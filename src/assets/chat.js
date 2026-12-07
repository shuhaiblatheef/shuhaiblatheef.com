/* Shuhaib AI assistant — chat widget.
   Set CHAT_ENDPOINT to the Cloudflare Worker URL to use the real AI.
   Without it, a built-in FAQ engine answers so the chat always works. */
(() => {
  const CHAT_ENDPOINT = ''; // e.g. 'https://shuhaib-chat.<your-account>.workers.dev'
  const WA = 'https://wa.me/971507322034';
  const ROOT = (document.currentScript && document.currentScript.src.replace(/assets\/chat\.js.*$/, '')) || '/';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const linkify = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g, '<br>');

  const css = `
  .sb-chat-btn{position:fixed;right:20px;bottom:90px;z-index:70;width:64px;height:64px;border-radius:50%;border:0;cursor:pointer;background:radial-gradient(circle at 50% 35%,#16383a,#060b10);box-shadow:0 12px 34px rgba(0,0,0,.5),0 0 0 2px rgba(102,252,241,.5);display:grid;place-items:center;transition:transform .25s}
  .sb-chat-btn:hover{transform:scale(1.07)}
  .sb-chat-btn img{width:54px;height:54px;object-fit:contain;animation:sbf 4s ease-in-out infinite}
  @keyframes sbf{50%{transform:translateY(-4px)}}
  .sb-chat-btn .dot{position:absolute;top:4px;right:4px;width:14px;height:14px;border-radius:50%;background:#66FCF1;box-shadow:0 0 0 3px #000}
  .sb-bubble{position:fixed;right:94px;bottom:104px;z-index:70;background:#fff;color:#000;padding:10px 14px;border-radius:16px 16px 4px 16px;font:500 14px/1.35 -apple-system,Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);max-width:220px;cursor:pointer;animation:sbin .5s ease both}
  @keyframes sbin{from{opacity:0;transform:translateY(8px)}}
  .sb-panel{position:fixed;right:20px;bottom:20px;z-index:80;width:min(390px,calc(100vw - 24px));height:min(600px,calc(100vh - 40px));background:#070c11;border:1px solid #1f2a30;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.6);display:flex;flex-direction:column;overflow:hidden;font:15px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,sans-serif;color:#e8f3f5;transform-origin:bottom right;animation:sbop .3s cubic-bezier(.2,.9,.3,1.2) both}
  @keyframes sbop{from{opacity:0;transform:scale(.9) translateY(20px)}}
  .sb-panel[hidden]{display:none}
  .sb-head{display:flex;align-items:center;gap:12px;padding:14px 16px;background:linear-gradient(120deg,#0d2a2c,#0a1218);border-bottom:1px solid #1f2a30}
  .sb-head img{width:42px;height:42px;object-fit:contain}
  .sb-head b{display:block;font-weight:500}.sb-head small{color:#66FCF1;font-size:12px}
  .sb-head small::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#38ff8c;margin-right:6px}
  .sb-hwa{margin-left:auto;width:40px;height:40px;border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center}.sb-hwa svg{width:22px;height:22px}.sb-hwa:hover{transform:scale(1.06)}
  .sb-x{background:none;border:0;color:#9fb3bd;font-size:22px;width:40px;height:40px;cursor:pointer;border-radius:50%}.sb-x:hover{background:#13202a;color:#fff}
  .sb-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}
  .sb-m{max-width:85%;padding:10px 14px;border-radius:16px;word-wrap:break-word}
  .sb-m a{color:#66FCF1}
  .sb-bot{background:#111c23;border:1px solid #1d2b33;border-bottom-left-radius:4px;align-self:flex-start}
  .sb-me{background:#66FCF1;color:#001b1d;border-bottom-right-radius:4px;align-self:flex-end}
  .sb-typing{display:inline-flex;gap:4px}.sb-typing i{width:7px;height:7px;border-radius:50%;background:#66FCF1;animation:sbt 1s infinite}.sb-typing i:nth-child(2){animation-delay:.15s}.sb-typing i:nth-child(3){animation-delay:.3s}
  @keyframes sbt{50%{opacity:.25;transform:translateY(-3px)}}
  .sb-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px}
  .sb-chips button{border:1px solid #24414a;background:#0c171d;color:#cfeff2;border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;cursor:pointer}
  .sb-chips button:hover{background:#66FCF1;color:#000;border-color:#66FCF1}
  .sb-form{display:flex;gap:8px;padding:12px;border-top:1px solid #1f2a30;background:#0a1015}
  .sb-form input{flex:1;min-height:44px;border-radius:999px;border:1px solid #24414a;background:#0f1a20;color:#fff;padding:0 16px;font:inherit;font-size:16px}
  .sb-form input:focus{outline:2px solid #66FCF1;outline-offset:1px}
  .sb-form button{width:44px;height:44px;border-radius:50%;border:0;background:#66FCF1;color:#000;cursor:pointer;display:grid;place-items:center}
  .sb-form svg{width:18px;height:18px}
  .sb-wa{display:inline-flex;align-items:center;gap:8px;margin-top:6px;background:#25D366;color:#fff!important;text-decoration:none;padding:8px 14px;border-radius:999px;font-weight:500}
  .sb-link{display:inline-block;margin-top:6px;font-size:13px}
  .sb-note{font-size:11px;color:#5f7884;text-align:center;padding:0 12px 8px}
  @media(max-width:600px){.sb-chat-btn{bottom:86px;right:14px;width:58px;height:58px}.sb-bubble{right:80px;bottom:98px}.sb-panel{right:12px;bottom:12px}}
  @media(prefers-reduced-motion:reduce){.sb-chat-btn img,.sb-panel,.sb-bubble{animation:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const bot = ROOT + 'img/robot-wave.webp';
  document.body.insertAdjacentHTML('beforeend', `
  <button class="sb-chat-btn" id="sbBtn" aria-label="Chat with Shuhaib's AI assistant" aria-expanded="false" aria-controls="sbPanel"><img src="${bot}" alt=""><span class="dot"></span></button>
  <div class="sb-bubble" id="sbBubble" hidden>Hi 👋 Need help growing your brand? Ask me anything!</div>
  <section class="sb-panel" id="sbPanel" role="dialog" aria-label="AI assistant chat" hidden>
    <div class="sb-head"><img src="${bot}" alt=""><div><b>Shuhaib's AI Assistant</b><small>Online · replies instantly</small></div><a class="sb-hwa" id="sbHwa" href="${WA}" target="_blank" rel="noopener" aria-label="Chat with Shuhaib on WhatsApp" title="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1c-.2.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg></a><button class="sb-x" id="sbX" aria-label="Close chat">×</button></div>
    <div class="sb-log" id="sbLog" aria-live="polite"></div>
    <div class="sb-chips" id="sbChips"></div>
    <form class="sb-form" id="sbForm"><input id="sbIn" autocomplete="off" maxlength="600" placeholder="Type your question…" aria-label="Your message"><button aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12l16-8-6 16-2-6-8-2z"/></svg></button></form>
    <div class="sb-note">AI assistant · may make mistakes · for quotes, chat with Shuhaib on WhatsApp</div>
  </section>`);

  const $ = id => document.getElementById(id);
  const btn = $('sbBtn'), panel = $('sbPanel'), log = $('sbLog'), form = $('sbForm'), inp = $('sbIn'), chips = $('sbChips'), bubble = $('sbBubble');
  const history = [];
  let opened = false;

  const add = (role, html) => { const d = document.createElement('div'); d.className = 'sb-m ' + (role === 'user' ? 'sb-me' : 'sb-bot'); d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
  const waBtn = (txt) => `<a class="sb-wa" href="${WA}?text=${encodeURIComponent(txt || "Hi Shuhaib, I'd like to discuss a project.")}" target="_blank" rel="noopener">💬 Chat on WhatsApp</a>`;
  const setChips = list => { chips.innerHTML = list.map(c => `<button type="button">${esc(c)}</button>`).join(''); };
  chips.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') send(e.target.textContent); });

  const open = () => {
    panel.hidden = false; btn.hidden = true; bubble.hidden = true; btn.setAttribute('aria-expanded', 'true');
    if (!opened) { opened = true;
      add('bot', "Hi! I'm Shuhaib's AI assistant 🤖<br>I can tell you about <b>SEO, social media, Google &amp; Meta Ads, web design, AI marketing and branding</b> in Dubai. What are you looking for?");
      setChips(['Get a free quote', 'What services do you offer?', 'How much does it cost?', 'I need more leads', 'SEO in Dubai', 'Build my website']); }
    loadKB(); setTimeout(() => inp.focus(), 100);
  };
  const close = () => { panel.hidden = true; btn.hidden = false; btn.setAttribute('aria-expanded', 'false'); btn.focus(); };
  btn.addEventListener('click', open); bubble.addEventListener('click', open); $('sbX').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
  setTimeout(() => { if (!opened) bubble.hidden = false; }, 6000);

  form.addEventListener('submit', e => { e.preventDefault(); send(inp.value); });

  // ---------- quote flow → WhatsApp ----------
  const SERVICES = ['SEO', 'Social Media Marketing', 'Google & Meta Ads', 'Web Design', 'AI Marketing', 'Branding & Content', 'Not sure yet'];
  let flow = null, answered = 0, offered = false;
  function startQuote() {
    flow = { step: 'name', data: {} };
    add('bot', "Great! Let's get you a free proposal from Shuhaib. 🙌<br>First, what's your <b>name</b>?"); setChips([]);
  }
  function quoteStep(text) {
    const d = flow.data;
    if (flow.step === 'name') { d.name = text; flow.step = 'biz'; add('bot', `Nice to meet you, <b>${esc(text)}</b>! What's your <b>business</b> or website?`); return; }
    if (flow.step === 'biz') { d.biz = text; flow.step = 'svc'; add('bot', 'Which <b>service</b> do you need?'); setChips(SERVICES); return; }
    if (flow.step === 'svc') { d.svc = text; flow.step = 'goal'; setChips([]); add('bot', 'Last one: what is your main <b>goal</b>? (e.g. more leads, more sales, rank on Google, new website)'); return; }
    if (flow.step === 'goal') { d.goal = text; flow = null;
      const msg = `Hi Shuhaib! I'd like a free proposal.\n• Name: ${d.name}\n• Business: ${d.biz}\n• Service: ${d.svc}\n• Goal: ${d.goal}\n(sent from shuhaiblatheef.com)`;
      add('bot', `Perfect, ${esc(d.name)}! Tap below to send your request to Shuhaib on WhatsApp — it's already written for you. He usually replies quickly. ✅<br>${waBtn(msg)}`);
      setChips(['What services do you offer?', 'How long does SEO take?', 'Do you build websites?']); }
  }

  async function send(text) {
    text = (text || '').trim().slice(0, 600); if (!text) return;
    inp.value = ''; add('user', esc(text));
    if (flow) { quoteStep(text); return; }
    if (/^(get a free quote|free quote|quote|proposal|hire|i want to start|start a project)/i.test(text) || /talk to shuhaib/i.test(text)) { history.push({ role: 'user', content: text }); startQuote(); return; }
    history.push({ role: 'user', content: text });
    const t = add('bot', '<span class="sb-typing"><i></i><i></i><i></i></span>');
    let reply = '', url = '';
    try { if (CHAT_ENDPOINT) reply = await askAI(); else { await new Promise(r => setTimeout(r, 450)); ({ reply, url } = await localAnswer(text)); } }
    catch (err) { ({ reply, url } = await localAnswer(text)); }
    let h = linkify(reply).replace('[[WHATSAPP]]', waBtn(lastUserSummary()));
    if (url) h += `<br><a class="sb-link" href="${ROOT.replace(/\/$/, '')}${url}">Read more →</a>`;
    if (!/sb-wa/.test(h) && /quote|price|cost|how much|contact|whatsapp|call|hire|start|book|meeting|budget|تواصل|سعر/i.test(text)) h += '<br>' + waBtn(lastUserSummary());
    t.innerHTML = h;
    history.push({ role: 'assistant', content: reply.replace('[[WHATSAPP]]', '') });
    answered++;
    if (answered === 2 && !offered) { offered = true;
      setTimeout(() => { add('bot', `Would you like Shuhaib to look at your business personally? I can send your request to his WhatsApp. ${waBtn(lastUserSummary())}`); setChips(['Get a free quote', 'What services do you offer?', 'How much does it cost?']); }, 700); }
    log.scrollTop = log.scrollHeight;
  }
  const lastUserSummary = () => "Hi Shuhaib, I came from your website. " + history.filter(m => m.role === 'user').slice(-2).map(m => m.content).join(' / ');

  async function askAI() {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 20000);
    const r = await fetch(CHAT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-12), page: location.pathname }), signal: ctl.signal });
    clearTimeout(to); if (!r.ok) throw new Error('chat ' + r.status);
    const j = await r.json(); if (!j.reply) throw new Error('empty'); return j.reply;
  }

  // ---------- website knowledge search (used when AI is not connected) ----------
  let KB = null;
  const loadKB = () => KB || (KB = fetch(ROOT + 'assets/chat-kb.json').then(r => r.json()).then(list => list.map(e => ({ ...e, tt: toks(e.t), kk: toks(e.k) }))).catch(() => []));
  const STOP = new Set('a an the is are am i you me my your we our do does did can could would should will to of for in on at and or with how what which who why when where it this that be have has about please tell need want get any some there their from by as'.split(' '));
  const SYN = { cost: 'price', pricing: 'price', prices: 'price', fee: 'price', fees: 'price', charge: 'price', expensive: 'price', cheap: 'affordable', budget: 'price', site: 'website', web: 'website', webpage: 'website', insta: 'instagram', ig: 'instagram', fb: 'facebook', ppc: 'ads', advertising: 'ads', advert: 'ads', adwords: 'google', rank: 'seo', ranking: 'seo', bot: 'chatbot', leads: 'lead', clients: 'lead', customers: 'lead', sell: 'sales', shop: 'shopify', store: 'shopify', ecommerce: 'shopify', logo: 'logo', reels: 'video', maps: 'local' };
  function toks(s) { return String(s).toLowerCase().replace(/[^a-z0-9؀-ۿ ]+/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => SYN[w] || w.replace(/(ing|es|s)$/, '')); }
  const SMALL = [
    [/^(hi|hello|hey|salam|marhaba|good (morning|evening))\b|مرحبا|السلام/i, "Hello! 👋 How can I help your business grow today? Ask me about SEO, social media, ads, websites, AI marketing or branding — or tap <b>Get a free quote</b>."],
    [/thank|thanks|شكرا/i, "You're welcome! 😊 Anything else I can help with?"],
    [/what (services|do you (offer|do))|services/i, "Shuhaib offers 6 core services in Dubai:\n• **SEO** – rank higher on Google\n• **Social Media Marketing** – Instagram, TikTok, LinkedIn\n• **Google & Meta Ads** – leads and sales\n• **Web Design** – WordPress, Shopify, landing pages\n• **AI Marketing** – chatbots and automation\n• **Branding & Content** – logo, video, design", '/services/'],
    [/where.*(based|located|office|from)|location|which (city|country)/i, "Shuhaib is based in **Dubai, UAE**, and works with clients across the UAE — Dubai, Abu Dhabi, Sharjah, Ajman — and internationally.", '/about/'],
    [/[؀-ۿ]/, "أهلاً بك! 👋 شعيب مسوّق رقمي مستقل في دبي: تحسين محركات البحث، التسويق عبر وسائل التواصل، إعلانات جوجل وميتا، تصميم المواقع والتسويق بالذكاء الاصطناعي. للتحدث مباشرة: [[WHATSAPP]]"],
  ];
  async function localAnswer(q) {
    for (const [re, a, u] of SMALL) if (re.test(q)) return { reply: a, url: u || '' };
    const kb = await loadKB(); const qt = toks(q); if (!qt.length) return fallback();
    let best = null, bs = 0;
    for (const e of kb) { let sc = 0;
      for (const w of qt) { if (e.tt.includes(w)) sc += 3; else if (e.kk.includes(w)) sc += 1; }
      if (/\?/.test(e.t)) sc *= 1.15;
      if (/\b(do you|can you|offer|provide|make|build|create|design|need)\b/i.test(q) && !/\?/.test(e.t)) sc *= 1.6;
      if (sc > bs) { bs = sc; best = e; } }
    if (!best || bs < 2) return fallback();
    let a = best.a; if (/price|cost|quote/.test(qt.join(' '))) a += ' [[WHATSAPP]]';
    return { reply: a, url: best.u };
  }
  const fallback = () => ({ reply: "Good question! I don't want to give you a wrong answer — Shuhaib can reply personally on WhatsApp. Or ask me about SEO, social media, ads, websites, AI marketing or branding. [[WHATSAPP]]", url: '' });
})();
