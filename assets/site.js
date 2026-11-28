{
const $=s=>document.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// menu
const menu=$('#menu'),links=$('#links');
if(menu){menu.onclick=()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
 links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded',false)}})}
// reveal
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// card spotlight
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
// robot follows mouse in hero
const hero=$('.phero'),bot=$('.stage .bot');
if(hero&&bot&&!calm){let tx=0,ty=0,cx=0,cy=0,raf=null;
 const loop=()=>{cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;bot.style.transform=`translate(${cx*34}px,${cy*26}px) rotateY(${cx*24}deg) rotateX(${-cy*18}deg) rotateZ(${cx*6}deg)`;raf=(Math.abs(tx-cx)+Math.abs(ty-cy)>.001)?requestAnimationFrame(loop):null};
 hero.addEventListener('pointermove',e=>{const r=bot.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(r.width)));ty=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(r.height)));if(!raf)raf=requestAnimationFrame(loop)});
 hero.addEventListener('pointerleave',()=>{tx=0;ty=0;if(!raf)raf=requestAnimationFrame(loop)})}
}
document.querySelectorAll('.mm-tog').forEach(b=>b.addEventListener('click',()=>{const li=b.closest('.has-mega'),o=li.classList.toggle('mopen');b.setAttribute('aria-expanded',o)}));
