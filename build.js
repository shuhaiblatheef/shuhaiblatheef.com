#!/usr/bin/env node
// Builds shuhaiblatheef.com: copies src/ to dist/ and generates the service, sub-service,
// services hub, blog, about, redirect and 404 pages plus sitemap.xml, robots.txt and the chat knowledge base.
// Run: npm run build
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES, BLOG as BASE_BLOG } from './content.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const OUT = process.env.OUT_DIR ? path.resolve(process.env.OUT_DIR) : path.join(ROOT, 'dist');
const DOMAIN = 'https://shuhaiblatheef.com';

// ---------- blog posts: content.js + one JSON file per post in posts/ ----------
const POSTS_DIR = path.join(ROOT, 'posts');
const ROBOTS = ['robot-wave', 'robot-cool', 'robot-heart', 'robot-swirl'];
const extraPosts = fs.existsSync(POSTS_DIR) ? fs.readdirSync(POSTS_DIR).filter(f => /^\d{4}-\d{2}-\d{2}-.+\.json$/.test(f)).sort().map(f => {
  const b = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, f), 'utf8'));
  for (const k of ['slug', 'title', 'h1', 'desc', 'date', 'tag', 'excerpt', 'body']) if (!b[k]) throw new Error(`posts/${f}: missing "${k}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(b.slug)) throw new Error(`posts/${f}: slug must be lowercase-words-with-dashes`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date)) throw new Error(`posts/${f}: date must be YYYY-MM-DD`);
  if (b.title.length > 60) throw new Error(`posts/${f}: title is ${b.title.length} chars (max 60)`);
  if (b.desc.length < 70 || b.desc.length > 160) throw new Error(`posts/${f}: description is ${b.desc.length} chars (70-160)`);
  // images: cover is mandatory for posts from 2026-12-17; every image needs real alt text and must exist in src/
  const imgOk = (im, where) => {
    if (!im || !im.src || !im.alt) throw new Error(`posts/${f}: ${where} needs "src" and "alt"`);
    if (im.alt.trim().length < 15) throw new Error(`posts/${f}: ${where} alt text is too short (describe the image, 15+ chars)`);
    if (!fs.existsSync(path.join(SRC, im.src))) throw new Error(`posts/${f}: ${where} file not found: src/${im.src}`);
  };
  if (b.cover) imgOk(b.cover, 'cover'); else if (b.date >= '2026-12-17') throw new Error(`posts/${f}: missing "cover" image (mandatory)`);
  for (const [kind, val] of b.body) if (kind === 'img') imgOk(val, 'body image');
  b.robot = b.robot || ROBOTS[Math.abs([...b.slug].reduce((h, c) => h * 31 + c.charCodeAt(0) | 0, 0)) % ROBOTS.length];
  return b;
}) : [];
const BLOG = [...BASE_BLOG, ...extraPosts].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
{ const seen = new Set(); for (const b of BLOG) { if (seen.has(b.slug)) throw new Error(`Duplicate blog slug: ${b.slug}`); seen.add(b.slug); } }
const LATEST = BLOG.slice(0, 3);
const cardArt = (p, b) => b.cover ? `<div class="art cover"><img src="${p}${b.cover.src}" alt="${E(b.cover.alt)}" loading="lazy" decoding="async" width="${b.cover.w || 1600}" height="${b.cover.h || 900}"></div>` : `<div class="art"><img src="${p}img/${b.robot}.webp" alt=""></div>`;
const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
// Escaped text with **bold** and [link](url) support for blog paragraphs and list items
const md = s => E(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>').replace(/\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g, (m, t, u) => u.startsWith('/') ? `<a href="${u}">${t}</a>` : `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
const WA = 'https://wa.link/byz2fn';

// HTML-escape text (same rules as Python's html.escape)
const E = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const unescapeHtml = s => s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (m, c) => {
  const k = c.toLowerCase();
  if (k[0] === '#') return String.fromCodePoint(k[1] === 'x' ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10));
  return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[k];
});
// JSON with ", " and ": " separators (keeps the JSON-LD identical to the previous build)
const pyJson = v => {
  if (v === null) return 'null';
  if (Array.isArray(v)) return '[' + v.map(pyJson).join(', ') + ']';
  if (typeof v === 'object') return '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + pyJson(x)).join(', ') + '}';
  return JSON.stringify(v);
};
// First n characters, cut back to the last whole word
const cutWords = (s, n) => { const t = Array.from(s).slice(0, n).join(''); const i = t.lastIndexOf(' '); return i < 0 ? t : t.slice(0, i); };

const ICONS = {
  ads: '<path d="M3 11l18-8-8 18-2-8-8-2z"/>',
  soc: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  brand: '<path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/>',
  seo: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 12l2 2 4-5"/>',
  web: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9l-2 2 2 2M17 9l2 2-2 2"/>',
  ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ICONS[k]}</svg>`;
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const UPARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 17L17 7M8 7h9v9"/></svg>';
const WA_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1c-.2.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';

const rel = depth => '../'.repeat(depth);
const svcUrl = (s, sub) => `services/${s.slug}/` + (sub ? `${sub.slug}/` : '');

const SHORT = { 'seo-freelancer-dubai': 'Rank higher on Google', 'social-media-marketing-dubai': 'Grow & engage your audience', 'ppc-freelancer-dubai': 'Leads & sales from ads', 'web-designer-dubai': 'Websites that convert', 'ai-marketing-dubai': 'Automate & scale with AI', 'branding-content-dubai': 'Look premium everywhere' };

function mega(p) {
  const cols = SERVICES.map(s => `<div class="mm-col"><a class="mm-h" href="${p}${svcUrl(s)}index.html"><span class="mm-ic">${svg(s.icon)}</span><span><b>${E(s.name)}</b><small>${SHORT[s.slug]}</small></span></a><ul>${s.subs.map(sub => `<li><a href="${p}${svcUrl(s, sub)}index.html">${E(sub.name)}</a></li>`).join('')}</ul></div>`).join('');
  return `<div class="mega-panel" id="mega"><div class="mm-grid">${cols}<a class="mm-promo" href="${WA}" target="_blank" rel="noopener"><img src="${p}img/robot-wave.webp" alt=""><b>Not sure what you need?</b><small>Message me on WhatsApp for a free plan.</small><span>Chat now →</span></a></div><a class="mm-all" href="${p}services/index.html">View all services →</a></div>`;
}

function header(p, active) {
  const a = (href, label, key) => `<li><a href="${p}${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `<header>
 <nav aria-label="Main">
  <a class="logo" href="${p}index.html" aria-label="Shuhaib Latheef home"><img src="${p}logo.webp" width="300" height="69" alt="Shuhaib Latheef – digital marketing freelancer Dubai"></a>
  <ul class="links" id="links">
   ${a('index.html', 'Home', 'home')}
   ${a('about/index.html', 'About', 'about')}
   <li class="has-mega"><a href="${p}services/index.html"${active === 'services' ? ' aria-current="page"' : ''}>Services</a><button class="mm-tog" aria-label="Show services" aria-expanded="false" aria-controls="mega">▾</button>${mega(p)}</li>
   ${a('blog/index.html', 'Blog', 'blog')}
   ${a('index.html#faq', 'FAQ', 'faq')}
   ${a('index.html#contact', 'Contact', 'contact')}
  </ul>
  <div class="nav-r"><button class="theme-tog" type="button" aria-label="Switch between light and dark mode" title="Light / dark mode"><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></button><a class="btn btn-cy nav-cta" href="${WA}" target="_blank" rel="noopener">Let's talk</a></div>
  <button class="menu" id="menu" aria-label="Open menu" aria-expanded="false" aria-controls="links"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
 </nav>
</header>`;
}

function footer(p) {
  const svc = SERVICES.map(s => `<li><a href="${p}${svcUrl(s)}index.html">${E(s.name)}</a></li>`).join('');
  const posts = LATEST.map(b => `<li><a href="${p}blog/${b.slug}/index.html">${E(b.h1)}</a></li>`).join('');
  return `<section class="band cta" id="contact" aria-labelledby="c-h">
 <div class="wrap">
  <h2 id="c-h">Ready to grow<br>your brand?</h2>
  <p>Tell me about your business and goals on WhatsApp. I'll reply with a clear plan and next steps.</p>
  <a class="btn" href="${WA}" target="_blank" rel="noopener">Chat on WhatsApp ${UPARROW}</a>
  <div class="contact-list"><a href="mailto:shuhaiblatheef007@gmail.com">shuhaiblatheef007@gmail.com</a><a href="tel:+971507322034">+971 50 732 2034</a></div>
 </div>
</section>
<footer>
 <div class="wrap">
  <div class="f-grid">
   <div><img src="${p}logo.webp" width="300" height="69" alt="Shuhaib Latheef" loading="lazy"><p class="lead" style="margin-top:18px;font-size:16px">Digital marketing freelancer in Dubai — SEO, social media, Google &amp; Meta Ads, web design and AI marketing.</p></div>
   <div><h2>Services</h2><ul>${svc}</ul></div>
   <div><h2>Blog</h2><ul>${posts}<li><a href="${p}blog/index.html">All articles</a></li></ul></div>
   <div><h2>Connect</h2><ul><li><a href="${WA}">WhatsApp</a></li><li><a href="https://www.instagram.com/shuhaib_latheef/">Instagram</a></li><li><a href="https://www.linkedin.com/in/shuhaib-latheef/">LinkedIn</a></li><li><a href="https://www.facebook.com/shuhaiblatheef007">Facebook</a></li><li><a href="mailto:shuhaiblatheef007@gmail.com">shuhaiblatheef007@gmail.com</a></li><li><a href="tel:+971507322034">+971 50 732 2034</a></li></ul></div>
  </div>
  <div class="legal"><span>© 2026 Shuhaib Latheef · Digital Marketing Freelancer in Dubai, UAE</span><span class="legal-links"><a href="${p}privacy/index.html">Privacy &amp; cookies</a><a href="#" data-cookie-settings>Cookie settings</a></span></div>
 </div>
</footer>
<a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_SVG}</a>
<script src="${p}assets/site.js"></script>
<script src="${p}assets/consent.js" defer></script>
<script src="${p}assets/tidio.js" defer></script>
<script src="${p}assets/stars.js" defer></script>`;
}

function head(p, title, desc, pth, schema, img = 'img/robot-wave.webp') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<script>(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t)d.setAttribute("data-theme",t)}catch(e){}document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".theme-tog");if(!b)return;var n=d.getAttribute("data-theme")==="light"?"dark":"light";d.setAttribute("data-theme",n);try{localStorage.setItem("theme",n)}catch(e){}b.setAttribute("aria-pressed",n==="light")})})();</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${E(title)}</title>
<meta name="description" content="${E(desc)}">
<link rel="canonical" href="${DOMAIN}/${pth}">
<meta property="og:type" content="website"><meta property="og:url" content="${DOMAIN}/${pth}">
<meta property="og:title" content="${E(title)}"><meta property="og:description" content="${E(desc)}">
<meta property="og:image" content="${DOMAIN}/${img}"><meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="AE-DU"><meta name="geo.placename" content="Dubai">
<link rel="icon" href="${p}logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap"></noscript>
<link rel="stylesheet" href="${p}assets/site.css">
<link rel="alternate" type="application/rss+xml" title="Shuhaib Latheef Blog" href="${DOMAIN}/blog/feed.xml">
<script type="application/ld+json">${pyJson(schema).split('</').join('<\\/')}</script>
</head>
<body>`;
}

const PERSON = { '@type': 'Person', '@id': `${DOMAIN}/#person`, name: 'Shuhaib Latheef' };
const BIZ = { '@id': `${DOMAIN}/#business` };

const crumbsHtml = (p, items) => `<ol class="crumbs">${items.map(([n, u]) => u ? `<li><a href="${p}${u}">${E(n)}</a></li>` : `<li aria-current="page">${E(n)}</li>`).join('')}</ol>`;
const crumbsSchema = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => { const d = { '@type': 'ListItem', position: i + 1, name: n }; if (u !== null) d.item = `${DOMAIN}/` + u.split('index.html').join(''); return d; }) });
const faqSchema = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
function faqHtml(faqs, title) {
  const d = faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${E(q)}</summary><p>${E(a)}</p></details>`).join('');
  return `<section class="band" aria-labelledby="faq-h"><div class="wrap faq-grid">
 <div><span class="tag">FAQ</span><h2 id="faq-h" style="margin-top:14px">${E(title)}</h2><p class="lead">Still have a question? <a href="${WA}" style="color:var(--cy)">Ask me on WhatsApp</a>.</p></div>
 <div>${d}</div></div></section>`;
}

const stage = (p, robot, b1, b2) => `<div class="stage" aria-hidden="true"><span class="ring"></span><span class="ring r2"></span><span class="pulse"></span><span class="pulse p2"></span><span class="glow"></span><div class="bot"><img src="${p}img/${robot}.webp" alt=""></div><span class="badge b1">${E(b1)}</span><span class="badge b2">${E(b2)}</span></div>`;

const hero = (p, crumbs, tag, h1, intro, robot, b1, chips = '') => `<section class="phero"><div class="wrap phero-grid">
 <div>${crumbs}<span class="tag">${E(tag)}</span><h1>${h1}</h1><p class="lead">${E(intro)}</p>
  <div class="ctas"><a class="btn btn-cy" href="${WA}" target="_blank" rel="noopener">Get a free quote ${UPARROW}</a><a class="btn btn-ol" href="#included">What's included</a></div>${chips}</div>
 ${stage(p, robot, b1, 'Dubai, UAE')}
</div></section>`;

// highlight "in Dubai"
const hl = h1 => E(h1).split('in Dubai').join('<span class="hl">in Dubai</span>');

function includesHtml(items, name) {
  const cards = items.map(([t, d], i) => `<article class="card reveal" style="--i:${i}"><span class="num">0${i + 1}</span><span class="ic">${svg('check')}</span><h3>${E(t)}</h3><p>${E(d)}</p></article>`).join('');
  return `<section class="band" id="included" aria-labelledby="inc-h"><div class="wrap">
 <div class="head"><div><span class="tag">What's included</span><h2 id="inc-h">${E(name)} services that drive growth</h2></div><p class="lead">Everything you need, handled by one dedicated expert in Dubai.</p></div>
 <div class="grid3">${cards}</div></div></section>`;
}

function processHtml(name, benefits = null) {
  const steps = [['Discover', `I learn your business, audience and goals for ${name.toLowerCase()}.`],
    ['Plan', 'A clear strategy with priorities, timeline and the numbers that matter.'],
    ['Launch', 'I execute quickly and keep you updated at every step.'],
    ['Grow', 'Regular reporting and optimisation to keep results improving.']];
  const s = steps.map(([t, d], i) => `<div class="step reveal" style="--i:${i}"><b>${i + 1}</b><h3>${t}</h3><p>${E(d)}</p></div>`).join('');
  let ben = '';
  if (benefits && benefits.length) {
    ben = '<div class="head" style="margin-top:clamp(56px,7vw,96px)"><div><span class="tag">Why a freelancer</span><h2>Why hire me in Dubai</h2></div></div><div class="benefits">' + benefits.map(([t, d], i) => `<div class="reveal" style="--i:${i}"><h3>${E(t)}</h3><p>${E(d)}</p></div>`).join('') + '</div>';
  }
  return `<section class="band light" aria-labelledby="pr-h"><div class="wrap">
 <div class="head"><div><span class="tag">How I work</span><h2 id="pr-h">A simple 4-step process</h2></div><p class="lead">Clear, transparent and focused on results from day one.</p></div>
 <div class="steps">${s}</div>${ben}</div></section>`;
}

// Use clean folder URLs (services/x/) instead of services/x/index.html for every internal link.
const IDX = /(?<=["'=` }])((?:\.\.\/)*[\w\-./]*?)index\.html(?=[#"'?`<\s]|$)/g;
const cleanLinks = s => s.replace(IDX, (m, g1) => g1 || './');

function write(file, content) {
  content = cleanLinks(content);
  const full = path.join(OUT, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

// ---------- start: fresh dist/ with the hand-written source files ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, { recursive: true });
// Homepage: show the 3 newest blog posts (internal links so Google finds new posts fast)
{
  const hp = path.join(OUT, 'index.html');
  const cards = LATEST.map(b => `<a class="card hb-card" href="blog/${b.slug}/"><div class="hb-art"><img src="${b.cover ? b.cover.src : 'img/' + b.robot + '.webp'}" alt="${E(b.cover ? b.cover.alt : '')}" loading="lazy" decoding="async" width="1200" height="675"></div><small>${E(b.tag)} · ${fmtDate(b.date)}</small><h3>${E(b.h1)}</h3><span class="hb-go">Read article →</span></a>`).join('');
  const sec = `<section class="band" id="latest-blog" aria-labelledby="lb-h" style="padding-top:0"><div class="wrap"><div class="head"><div><span class="tag">From the blog</span><h2 id="lb-h">Latest digital marketing &amp; AI tips for Dubai businesses</h2></div><a class="btn btn-ol" href="blog/">All articles</a></div><div class="hb-grid">${cards}</div></div></section>`;
  fs.writeFileSync(hp, fs.readFileSync(hp, 'utf8').replace('<!--LATEST_POSTS-->', sec));
}

const pages = ['', 'services/', 'blog/'];

// ---------- main service pages ----------
for (const s of SERVICES) {
  const pth = svcUrl(s); const p = rel(2);
  const crumbs = [['Home', 'index.html'], ['Services', 'services/index.html'], [s.name, null]];
  const subsCards = s.subs.map((sub, i) => `<a class="card reveal" style="--i:${i}" href="${p}${svcUrl(s, sub)}index.html"><span class="ic">${svg(s.icon)}</span><h3>${E(sub.h1)}</h3><p>${E(cutWords(sub.intro, 150))}…</p><span class="go">Learn more ${ARROW}</span></a>`).join('');
  const others = SERVICES.filter(x => x !== s).slice(0, 3).map((o, i) => `<a class="card reveal" style="--i:${i}" href="${p}${svcUrl(o)}index.html"><span class="ic">${svg(o.icon)}</span><h3>${E(o.h1)}</h3><span class="go">Explore ${ARROW}</span></a>`).join('');
  const chips = '<div class="chiprow">' + s.subs.map(sub => `<a href="${p}${svcUrl(s, sub)}index.html">${E(sub.name)}</a>`).join('') + '</div>';
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: s.h1, serviceType: s.name, description: s.desc, provider: BIZ, areaServed: ['Dubai', 'United Arab Emirates'], url: `${DOMAIN}/${pth}`,
      hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.subs.map(sub => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: sub.h1, url: `${DOMAIN}/${svcUrl(s, sub)}` } })) } },
    crumbsSchema(crumbs), faqSchema(s.faqs)] };
  const body = head(p, s.title, s.desc, pth, schema, `img/${s.robot}.webp`) + header(p, 'services') + '<main>' +
    hero(p, crumbsHtml(p, crumbs), 'Freelance ' + s.name, hl(s.h1), s.intro, s.robot, s.name, chips) +
    includesHtml(s.includes, s.name) +
    `<section class="band" style="padding-top:0" aria-labelledby="sub-h"><div class="wrap"><div class="head"><div><span class="tag">Specialist services</span><h2 id="sub-h">${E(s.name)} services in Dubai</h2></div><p class="lead">Choose exactly what your business needs.</p></div><div class="grid3">${subsCards}</div></div></section>` +
    processHtml(s.name, s.benefits) + faqHtml(s.faqs, `${s.name} in Dubai — FAQ`) +
    `<section class="band" style="padding-top:0" aria-labelledby="oth-h"><div class="wrap"><div class="head"><div><span class="tag">More services</span><h2 id="oth-h">Other ways I can help</h2></div><a class="btn btn-ol" href="${p}services/index.html">All services</a></div><div class="grid3">${others}</div></div></section>` +
    '</main>' + footer(p) + '</body></html>';
  write(pth + 'index.html', body); pages.push(pth);

  // ---------- sub pages ----------
  for (const sub of s.subs) {
    const spath = svcUrl(s, sub); const p3 = rel(3);
    const sc = [['Home', 'index.html'], ['Services', 'services/index.html'], [s.name, svcUrl(s) + 'index.html'], [sub.name, null]];
    const sib = s.subs.filter(x => x !== sub);
    const relCards = `<a class="card reveal" href="${p3}${svcUrl(s)}index.html"><span class="ic">${svg(s.icon)}</span><h3>${E(s.h1)}</h3><p>The full ${E(s.name.toLowerCase())} service overview.</p><span class="go">Explore ${ARROW}</span></a>` +
      sib.map((x, i) => `<a class="card reveal" style="--i:${i + 1}" href="${p3}${svcUrl(s, x)}index.html"><span class="ic">${svg(s.icon)}</span><h3>${E(x.h1)}</h3><p>${E(cutWords(x.intro, 110))}…</p><span class="go">Learn more ${ARROW}</span></a>`).join('');
    const sschema = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Service', name: sub.h1, serviceType: sub.name, description: sub.desc, provider: BIZ, areaServed: ['Dubai', 'United Arab Emirates'], url: `${DOMAIN}/${spath}` },
      crumbsSchema(sc), faqSchema(sub.faqs)] };
    const sbody = head(p3, sub.title, sub.desc, spath, sschema, `img/${s.robot}.webp`) + header(p3, 'services') + '<main>' +
      hero(p3, crumbsHtml(p3, sc), sub.name, hl(sub.h1), sub.intro, s.robot, sub.name) +
      includesHtml(sub.includes, sub.name).split('class="grid3"').join('class="grid2"') +
      processHtml(sub.name) + faqHtml(sub.faqs, `${sub.name} — FAQ`) +
      `<section class="band" style="padding-top:0" aria-labelledby="rel-h"><div class="wrap"><div class="head"><div><span class="tag">Related</span><h2 id="rel-h">Related ${E(s.name.toLowerCase())} services</h2></div></div><div class="grid3">${relCards}</div></div></section>` +
      '</main>' + footer(p3) + '</body></html>';
    write(spath + 'index.html', sbody); pages.push(spath);
  }
}

// ---------- services hub ----------
{
  const p = rel(1);
  const cards = SERVICES.map((s, i) => `<article class="card reveal" style="--i:${i}"><span class="ic">${svg(s.icon)}</span><h3><a href="${p}${svcUrl(s)}index.html" style="text-decoration:none">${E(s.h1)}</a></h3><p>${E(s.desc)}</p><ul>${s.subs.map(sub => `<li><a href="${p}${svcUrl(s, sub)}index.html">${E(sub.name)}</a></li>`).join('')}</ul><a class="go" href="${p}${svcUrl(s)}index.html" style="text-decoration:none">View service ${ARROW}</a></article>`).join('');
  const hc = [['Home', 'index.html'], ['Services', null]];
  const schema = { '@context': 'https://schema.org', '@graph': [crumbsSchema(hc), { '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${DOMAIN}/${svcUrl(s)}`, name: s.h1 })) }] };
  const body = head(p, 'Digital Marketing Services in Dubai | Freelancer', 'All digital marketing services by freelancer Shuhaib Latheef in Dubai: SEO, social media marketing, Google & Meta Ads, web design, AI marketing and branding.', 'services/', schema) + header(p, 'services') + '<main>' +
    hero(p, crumbsHtml(p, hc), 'Services', 'Digital marketing services <span class="hl">in Dubai</span>', 'Everything your business needs to grow online — from SEO and social media to ads, websites and AI — delivered by one affordable freelance expert in Dubai.', 'robot-wave', '6 services').split('href="#included"').join('href="#all"') +
    `<section class="band" id="all"><div class="wrap"><div class="head"><div><span class="tag">All services</span><h2>Pick the service you need</h2></div></div><div class="grid3">${cards}</div></div></section>` +
    '</main>' + footer(p) + '</body></html>';
  write('services/index.html', body);
}

// ---------- blog ----------
{
  const p = rel(1);
  const bc = [['Home', 'index.html'], ['Blog', null]];
  const posts = BLOG.map((b, i) => `<a class="card post-card reveal" style="--i:${i}" href="${p}blog/${b.slug}/index.html">${cardArt(p, b)}<small>${E(b.tag)}</small><h3>${E(b.h1)}</h3><p>${E(b.excerpt)}</p><span class="go">Read article ${ARROW}</span></a>`).join('');
  const schema = { '@context': 'https://schema.org', '@graph': [crumbsSchema(bc), { '@type': 'Blog', name: 'Shuhaib Latheef Blog', url: `${DOMAIN}/blog/`, blogPost: BLOG.map(b => ({ '@type': 'BlogPosting', headline: b.h1, url: `${DOMAIN}/blog/${b.slug}/`, datePublished: b.date })) }] };
  const body = head(p, 'Digital Marketing Blog Dubai | SEO, Social Media & Ads Tips', 'Practical digital marketing tips for Dubai businesses: SEO, Instagram, Google Ads, web design and AI marketing from freelancer Shuhaib Latheef.', 'blog/', schema) + header(p, 'blog') + '<main>' +
    hero(p, crumbsHtml(p, bc), 'Blog', 'Marketing tips for businesses <span class="hl">in Dubai</span>', 'Practical, no-fluff guides on SEO, social media, ads and websites — written for UAE businesses.', 'robot-cool', 'New articles').split('href="#included"').join('href="#posts"').split("What's included").join('Read articles') +
    `<section class="band" id="posts"><div class="wrap"><div class="grid3">${posts}</div></div></section>` +
    '</main>' + footer(p) + '</body></html>';
  write('blog/index.html', body);
}

for (const b of BLOG) {
  const pth = `blog/${b.slug}/`; const p = rel(2);
  const bc = [['Home', 'index.html'], ['Blog', 'blog/index.html'], [b.h1, null]];
  const parts = [];
  for (const [kind, val] of b.body) {
    if (kind === 'p') parts.push(`<p>${md(val)}</p>`);
    else if (kind === 'h2') parts.push(`<h2>${E(val)}</h2>`);
    else if (kind === 'h3') parts.push(`<h3>${E(val)}</h3>`);
    else if (kind === 'ul') parts.push('<ul>' + val.map(x => `<li>${md(x)}</li>`).join('') + '</ul>');
    else if (kind === 'ol') parts.push('<ol>' + val.map(x => `<li>${md(x)}</li>`).join('') + '</ol>');
    else if (kind === 'img') parts.push(`<figure class="post-fig"><img src="${p}${val.src}" alt="${E(val.alt)}" loading="lazy" decoding="async" width="${val.w || 1600}" height="${val.h || 900}">${val.caption ? `<figcaption>${md(val.caption)}</figcaption>` : ''}</figure>`);
    else if (kind === 'quote') parts.push(`<blockquote>${md(val)}</blockquote>`);
    else throw new Error(`blog/${b.slug}: unknown block type "${kind}"`);
  }
  parts.push(`<p><a class="btn btn-cy" href="${WA}" target="_blank" rel="noopener" style="color:#000;text-decoration:none">Chat on WhatsApp ${UPARROW}</a></p>`);
  const others = BLOG.filter(o => o !== b).slice(0, 2).map(o => `<a class="card post-card reveal" href="${p}blog/${o.slug}/index.html">${cardArt(p, o)}<small>${E(o.tag)}</small><h3>${E(o.h1)}</h3><span class="go">Read ${ARROW}</span></a>`).join('');
  const graph = [crumbsSchema(bc), { '@type': 'BlogPosting', headline: b.h1, description: b.desc, datePublished: b.date, dateModified: b.updated || b.date, author: PERSON, publisher: BIZ, mainEntityOfPage: `${DOMAIN}/${pth}`, image: b.cover ? { '@type': 'ImageObject', url: `${DOMAIN}/${b.cover.src}`, caption: b.cover.alt } : `${DOMAIN}/img/${b.robot}.webp` }];
  if (b.keywords) graph[1].keywords = b.keywords.join(', ');
  if (b.faqs && b.faqs.length) graph.push(faqSchema(b.faqs));
  const schema = { '@context': 'https://schema.org', '@graph': graph };
  const body = head(p, b.title, b.desc, pth, schema, b.cover ? b.cover.src : `img/${b.robot}.webp`) + header(p, 'blog') + '<main>' +
    `<section class="phero"><div class="wrap phero-grid"><div>${crumbsHtml(p, bc)}<span class="tag">${E(b.tag)}</span><h1 style="font-size:clamp(34px,4.6vw,60px)">${E(b.h1)}</h1><p class="lead">${E(b.excerpt)}</p><div class="meta"><span>By Shuhaib Latheef</span><span>Digital Marketing Freelancer, Dubai</span><time datetime="${b.date}">${fmtDate(b.date)}</time></div></div>${stage(p, b.robot, b.tag, 'Dubai, UAE')}</div></section>` +
    `<article class="band"><div class="prose">${b.cover ? `<figure class="post-fig post-cover"><img src="${p}${b.cover.src}" alt="${E(b.cover.alt)}" fetchpriority="high" decoding="async" width="${b.cover.w || 1600}" height="${b.cover.h || 900}"></figure>` : ''}${parts.join('')}</div></article>` +
    (b.faqs && b.faqs.length ? faqHtml(b.faqs, 'Frequently asked questions') : '') +
    `<section class="band" style="padding-top:0"><div class="wrap"><div class="head"><div><span class="tag">Keep reading</span><h2>More articles</h2></div></div><div class="grid2">${others}</div></div></section>` +
    '</main>' + footer(p) + '</body></html>';
  write(pth + 'index.html', body); pages.push(pth);
}

// ---------- About page (same URL as old WordPress /about/) ----------
{
  const p = rel(1);
  const ac = [['Home', 'index.html'], ['About', null]];
  const schema = { '@context': 'https://schema.org', '@graph': [crumbsSchema(ac), { '@type': 'AboutPage', url: `${DOMAIN}/about/`, mainEntity: { '@type': 'Person', '@id': `${DOMAIN}/#person`, name: 'Shuhaib Latheef', jobTitle: 'Digital Marketing Consultant & Freelancer', address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' }, knowsAbout: ['Web Design', 'SEO', 'PPC Advertising', 'Social Media Marketing', 'Meta Ads', 'Email Marketing', 'Branding', 'AI Marketing'], sameAs: ['https://www.instagram.com/shuhaib_latheef/', 'https://www.linkedin.com/in/shuhaib-latheef/', 'https://www.facebook.com/shuhaiblatheef007'] } }] };
  const skills = ['Web Design & Development', 'Search Engine Optimization (SEO)', 'Pay-Per-Click (PPC) Advertising', 'Social Media Marketing', 'Meta Ads', 'Email Marketing', 'Branding', 'AI Marketing'];
  const skillCards = skills.map((k, i) => `<article class="card reveal" style="--i:${i}"><span class="ic">${svg('check')}</span><h3>${E(k)}</h3></article>`).join('');
  const svcLinks = SERVICES.map((s, i) => `<a class="card reveal" style="--i:${i}" href="${p}${svcUrl(s)}index.html"><span class="ic">${svg(s.icon)}</span><h3>${E(s.h1)}</h3><span class="go">Explore ${ARROW}</span></a>`).join('');
  const body = head(p, 'About Shuhaib Latheef | Digital Marketer in Dubai, UAE', 'Meet Shuhaib Latheef, a freelance digital marketer in Dubai, UAE: web design, SEO, PPC, social media marketing, Meta Ads, email marketing and branding.', 'about/', schema) + header(p, 'about') + '<main>' +
    hero(p, crumbsHtml(p, ac), 'About me', 'Digital marketing consultant <span class="hl">in Dubai</span>, UAE', 'As a digital marketer based in Dubai, I offer a comprehensive range of services to help businesses thrive in the digital age — combining a deep understanding of the local market with global trends.', 'robot-heart', 'Shuhaib Latheef').split('href="#included"').join('href="#story"').split("What's included").join('My story') +
    `<section class="band" id="story"><div class="prose">
<h2 style="margin-top:0">A few words about me</h2>
<p>I'm Shuhaib Latheef, a digital marketing consultant and freelancer based in Dubai, UAE. I specialise in crafting and implementing effective digital marketing strategies that deliver tangible results.</p>
<p>My expertise covers web design and development, search engine optimization (SEO), pay-per-click (PPC) advertising, social media marketing, Meta Ads, email marketing and branding — and today, AI-powered marketing too.</p>
<p>Whether your goal is increasing brand awareness, generating leads or boosting sales, I use my skills and knowledge to help you get there — working directly with you, without agency layers.</p>
<h2>Let's build something great together</h2>
<p>Based in Dubai and working with clients across the UAE. Message me on <a href="${WA}">WhatsApp</a>, call <a href="tel:+971507322034">+971 50 732 2034</a> or email <a href="mailto:shuhaiblatheef007@gmail.com">shuhaiblatheef007@gmail.com</a>.</p>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap"><div class="head"><div><span class="tag">Expertise</span><h2>What I do best</h2></div></div><div class="grid3">${skillCards}</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><div class="head"><div><span class="tag">Services</span><h2>How I can help your business</h2></div><a class="btn btn-ol" href="${p}services/index.html">All services</a></div><div class="grid3">${svcLinks}</div></div></section>` +
    '</main>' + footer(p) + '</body></html>';
  write('about/index.html', body);
}


// ---------- Privacy & cookie policy ----------
{
  const p = rel(1);
  const pc = [['Home', 'index.html'], ['Privacy & cookies', null]];
  const schema = { '@context': 'https://schema.org', '@graph': [crumbsSchema(pc), { '@type': 'WebPage', name: 'Privacy & Cookie Policy', url: `${DOMAIN}/privacy/` }] };
  const body = head(p, 'Privacy & Cookie Policy | Shuhaib Latheef', 'How shuhaiblatheef.com uses cookies and personal data: live chat, WhatsApp, email and your choices. Plain-English privacy and cookie policy.', 'privacy/', schema) + header(p, '') + '<main>' +
    `<section class="phero"><div class="wrap"><div>${crumbsHtml(p, pc)}<span class="tag">Privacy</span><h1>Privacy &amp; <span class="hl">cookie policy</span></h1><p class="lead">Last updated: 16 December 2026. Plain English, no surprises.</p></div></div></section>` +
    `<article class="band"><div class="prose">
<h2 style="margin-top:0">Who I am</h2>
<p>This website is run by Shuhaib Latheef, a digital marketing freelancer based in Dubai, UAE. If you have any question about your data, email <a href="mailto:shuhaiblatheef007@gmail.com">shuhaiblatheef007@gmail.com</a> or message me on <a href="${WA}">WhatsApp</a>.</p>
<h2>What this website collects</h2>
<ul>
<li><strong>Nothing by default.</strong> There are no contact forms that store your details on this site, and no advertising or analytics trackers.</li>
<li><strong>Live chat (optional).</strong> If you allow live chat, the Tidio chat widget loads and sets its own cookies so your conversation can continue between pages. Messages you send in the chat are handled by Tidio and by me to reply to you.</li>
<li><strong>WhatsApp, email and phone.</strong> If you contact me on WhatsApp, by email or by phone, I receive the details you choose to share and use them only to reply and to work with you.</li>
<li><strong>Hosting.</strong> The site is hosted on GitHub Pages, which may keep basic technical logs (such as IP address) for security. Fonts are loaded from Google Fonts.</li>
</ul>
<h2>Cookies and browser storage</h2>
<ul>
<li><strong>Essential (always on):</strong> your cookie choice, light/dark mode and your best score in the mini-game are saved in your own browser (local storage). They are not sent to me.</li>
<li><strong>Live chat (your choice):</strong> Tidio cookies, only after you click “Accept all” or switch live chat on.</li>
</ul>
<p>You can change your choice at any time: <a href="#" data-cookie-settings>open cookie settings</a>. You can also clear cookies and site data in your browser settings.</p>
<h2>How I use your information</h2>
<p>Only to answer your questions, prepare proposals and deliver work you ask for. I never sell your data, and I only share it with services needed to do that (for example WhatsApp, email or Tidio).</p>
<h2>Your rights</h2>
<p>You can ask me to see, correct or delete the personal information I hold about you. Email me and I will reply as soon as possible.</p>
<h2>Changes</h2>
<p>If this policy changes, the date at the top of this page will be updated.</p>
</div></article>` +
    '</main>' + footer(p) + '</body></html>';
  write('privacy/index.html', body); pages.push('privacy/');
}

// ---------- redirects for old WordPress URLs (GitHub Pages has no server 301s) ----------
const REDIRECTS = {
  'digital-marketing-freelancer-2/': 'services/',
  'contact/': '',
  'portfolio/': 'services/',
  'portfolio/all/': 'services/',
  ...Object.fromEntries(['css', 'html', 'android', 'jquery', 'javascript', 'angular', 'react', 'java', 'c-2', 'c', 'wordpress', 'php'].map(x => [`portfolio/${x}/`, 'services/web-designer-dubai/'])),
  'portfolio-cat/branding-startegy/': 'services/branding-content-dubai/',
  'portfolio-cat/digital-experience/': 'services/',
  'portfolio-cat/ecommerce/': 'services/web-designer-dubai/shopify-store-dubai/',
  'portfolio-tag/uncategorized/': '',
  'elementor-landing-page-1723/': '',
  'elementor-landing-page-1779/': '',
  'elementor-landing-page-2113/': '',
  'elementskit-content/dynamic-content-widget-23c9489f-99/': '',
  'elementskit-content/dynamic-content-widget-44ef4330-99/': '',
};
for (const [old, nw] of Object.entries(REDIRECTS)) {
  const d = old.split('/').length - 1;
  let target = rel(d) + (nw ? nw + 'index.html' : 'index.html');
  if (old === 'contact/') target = rel(d) + 'index.html#contact';
  const absu = `${DOMAIN}/${nw}`;
  write(old + 'index.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Moved – Shuhaib Latheef</title>
<link rel="canonical" href="${absu}"><meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace("${target}"+location.hash)</script></head>
<body style="background:#000;color:#fff;font-family:system-ui;padding:40px">This page has moved to <a style="color:#66FCF1" href="${target}">${absu}</a>.</body></html>`);
}

// ---------- 404 ----------
write('404.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found – Shuhaib Latheef</title><meta name="robots" content="noindex">
<link rel="stylesheet" href="/assets/site.css"></head><body>
<section class="phero" style="min-height:80vh;display:flex;align-items:center"><div class="wrap phero-grid"><div><span class="tag">404</span><h1>This page has moved <span class="hl">or doesn't exist</span></h1><p class="lead">The site has a new look. Try one of these instead:</p>
<div class="ctas"><a class="btn btn-cy" href="/">Home</a><a class="btn btn-ol" href="/services/">Services</a><a class="btn btn-ol" href="/blog/">Blog</a><a class="btn btn-ol" href="${WA}">WhatsApp</a></div></div>
<div class="stage"><span class="ring"></span><span class="pulse"></span><span class="glow"></span><div class="bot"><img src="/img/robot-cool.webp" alt=""></div></div></div></section></body></html>`);

// ---------- sitemap & robots ----------
pages.push('about/');
const prio = u => u === '' ? '1.0' : (u.split('/').length - 1) <= 2 ? '0.8' : '0.6';
const lastmod = u => { const m = u.match(/^blog\/([^/]+)\/$/); const post = m && BLOG.find(b => b.slug === m[1]); if (post) return post.updated || post.date; if (u === 'blog/' || u === '') return [BLOG[0].date, '2026-11-28'].sort().pop(); return '2026-11-28'; };
const urls = pages.map(u => `<url><loc>${DOMAIN}/${u}</loc><lastmod>${lastmod(u)}</lastmod><priority>${prio(u)}</priority></url>`).join('');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${DOMAIN}/sitemap.xml\n`);
const X = s => E(s);
write('blog/feed.xml', `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Shuhaib Latheef – Digital Marketing Blog</title><link>${DOMAIN}/blog/</link><description>Digital marketing and AI tips for businesses in Dubai and the UAE.</description><language>en</language>` +
  BLOG.slice(0, 30).map(b => `<item><title>${X(b.h1)}</title><link>${DOMAIN}/blog/${b.slug}/</link><guid>${DOMAIN}/blog/${b.slug}/</guid><pubDate>${new Date(b.date + 'T06:00:00Z').toUTCString()}</pubDate><description>${X(b.desc)}</description></item>`).join('') + '</channel></rss>\n');

// ---------- chatbot knowledge base from all site content ----------
const homeHtml = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8');
const homeFaq = [...homeHtml.matchAll(/<details[^>]*><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(m => [unescapeHtml(m[1]), unescapeHtml(m[2])]);
const KB = [];
const kb = (t, k, a, u) => KB.push({ t, k, a, u });
for (const s of SERVICES) {
  const u = '/' + svcUrl(s);
  kb(s.h1, `${s.name} ${s.h1} ${s.title} ${s.desc} ` + s.includes.map(([t]) => t).join(' '),
    s.intro + '\n\nIncludes:\n' + s.includes.map(([t]) => `• ${t}`).join('\n') + '\n\nSpecialist services: ' + s.subs.map(x => x.name).join(', ') + '.', u);
  for (const [q, a] of s.faqs) kb(q, q + ' ' + s.name, a, u);
  for (const [t, d] of s.benefits) kb(t, t + ' ' + d + ' why freelancer hire ' + s.name, `${t}: ${d}`, u);
  for (const sub of s.subs) {
    const su = '/' + svcUrl(s, sub);
    kb(sub.h1, `${sub.name} ${sub.h1} ${sub.title} ${sub.desc} ` + sub.includes.map(([t]) => t).join(' '),
      sub.intro + '\n\nIncludes:\n' + sub.includes.map(([t, d]) => `• **${t}** – ${d}`).join('\n'), su);
    for (const [q, a] of sub.faqs) kb(q, q + ' ' + sub.name, a, su);
  }
}
for (const [q, a] of homeFaq) kb(q, q, a, '/#faq');
for (const b of BLOG) kb(b.h1, b.h1 + ' ' + b.desc + ' ' + b.tag + ' blog article guide tips', b.excerpt + ' Read the full guide:', `/blog/${b.slug}/`);
kb('About Shuhaib', 'about who is shuhaib latheef experience background consultant freelancer dubai profile',
  'Shuhaib Latheef is a digital marketing consultant and freelancer based in Dubai, UAE. He combines local market knowledge with global trends, specialising in web design, SEO, PPC, social media marketing, Meta Ads, email marketing, branding and AI marketing.', '/about/');
kb('Contact', 'contact phone call email whatsapp number reach talk human meeting address location',
  'You can reach Shuhaib directly:\n📞 +971 50 732 2034\n✉️ shuhaiblatheef007@gmail.com\n📍 Dubai, UAE', '/#contact');
kb('Tools', 'tools software platforms stack ahrefs semrush mailchimp adobe shopify wordpress google ads meta',
  'Shuhaib works with industry-leading tools: Shopify, WordPress, Google Ads, Ahrefs, Meta, Mailchimp, Semrush and Adobe.', '/#tools');
write('assets/chat-kb.json', pyJson(KB));

console.log(`Built ${pages.length} pages + ${Object.keys(REDIRECTS).length} redirects into ${path.relative(ROOT, OUT) || OUT}`);
