// Home page interactions (moved out of index.html so the first paint is not delayed).
{
const $=s=>document.querySelector(s);
const svcList=["Brand Identity","Paid Advertising","Social Media","SEO","Content Strategy","Video Production","Email Marketing","Website Design","Meta Ads","Photography"];
const t=svcList.map(s=>`<span>${s}</span>`).join('');
$('#track').innerHTML=t+t;

const steps=[["Discover","I learn your business, audience and market to find where growth will come from.","robot-cool"],["Strategize","A clear plan: brand positioning, channels, content and the numbers that matter.","robot-swirl"],["Execute","Ads, social content, design and video launched and managed day to day.","robot-wave"],["Optimize","Analytics and reporting to cut waste and scale what works.","robot-heart"]];
$('#steps').innerHTML=steps.map((s,i)=>`<div class="step" style="--d:${i}"><div class="pic"><span class="aura"></span><img src="img/${s[2]}.webp" alt="" loading="lazy"><i class="tw t1"></i><i class="tw t2"></i><i class="tw t3"></i><i class="tw t4"></i></div><span class="n">${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
{
 const sec=$('#process'),stepsEl=[...document.querySelectorAll('.step')],nodes=[...document.querySelectorAll('.pn')],fill=$('#pfill'),spark=$('#pspark');
 const calmP=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const upd=()=>{const r=$('#steps').getBoundingClientRect(),vh=innerHeight;let p=calmP?1:Math.max(0,Math.min(1,(vh*.85-r.top)/(r.height*.55+vh*.25)));
  fill.style.width=p*100+'%';spark.style.left=p*100+'%';spark.style.opacity=p>0&&p<1?1:0;
  const n=p>=1?4:Math.floor(p*3.999+0.35);stepsEl.forEach((el,i)=>el.classList.toggle('on',i<n));nodes.forEach((el,i)=>el.classList.toggle('on',i<n))};
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
 stepsEl.forEach(el=>el.addEventListener('pointerenter',()=>{const pic=el.querySelector('.pic');for(let k=0;k<10;k++){const sp=document.createElement('i');sp.className='burst';const a=Math.random()*6.28,d=50+Math.random()*70;sp.style.setProperty('--x',Math.cos(a)*d+'px');sp.style.setProperty('--y',Math.sin(a)*d+'px');sp.style.background=k%3?'#66FCF1':'#b06bff';pic.appendChild(sp);setTimeout(()=>sp.remove(),900)}}));
}

const ic={
 ads:'<path d="M3 11l18-8-8 18-2-8-8-2z"/>',
 soc:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
 brand:'<path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/>',
 ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="M5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6z"/>',
 web:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9l-2 2 2 2M17 9l2 2-2 2"/>',
 seo:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 12l2 2 4-5"/>'};
const svc=[["brand","Brand Development","A clear, memorable brand — from identity and guidelines to your logo.",["Brand Identity","Brand Guidelines","Logo Design"]],["ads","Digital Marketing","Strategy and paid campaigns that bring the right people to your business.",["Marketing Strategy","Paid Advertising","SEO","Email Marketing"]],["soc","Social Media Marketing","Strategy, content and round-the-clock management that grow your audience.",["Social Media Strategy","Content Strategy","24/7 Platform Management","Analytics & Reporting"]],["seo","Content Production","Scroll-stopping visuals and video made for every platform.",["Graphic Design","Video Production","E-Commerce","Photography"]],["web","Web Design","Modern, fast websites that look great on every screen and turn visitors into leads.",["Website Design","WordPress","Shopify Stores","Landing Pages","SEO-Ready Build"]],["ai","AI Marketing","Smarter, faster marketing with AI — from content and creatives to chatbots and automation.",["AI Content & Creatives","AI Chatbots","Marketing Automation","AI Ad Optimization","Predictive Analytics"]]];
const SVCURL={brand:'services/branding-content-dubai/',ads:'services/ppc-freelancer-dubai/',soc:'services/social-media-marketing-dubai/',seo:'services/branding-content-dubai/',web:'services/web-designer-dubai/',ai:'services/ai-marketing-dubai/'};
const CHIP={'Brand Identity':'services/branding-content-dubai/logo-brand-identity-dubai/','Logo Design':'services/branding-content-dubai/logo-brand-identity-dubai/','Brand Guidelines':'services/branding-content-dubai/logo-brand-identity-dubai/','Marketing Strategy':'services/ppc-freelancer-dubai/','Paid Advertising':'services/ppc-freelancer-dubai/google-ads-dubai/','SEO':'services/seo-freelancer-dubai/','Email Marketing':'services/ai-marketing-dubai/marketing-automation-dubai/','Social Media Strategy':'services/social-media-marketing-dubai/','Content Strategy':'services/social-media-marketing-dubai/instagram-marketing-dubai/','24/7 Platform Management':'services/social-media-marketing-dubai/social-media-management-dubai/','Analytics & Reporting':'services/social-media-marketing-dubai/social-media-management-dubai/','Graphic Design':'services/branding-content-dubai/graphic-design-dubai/','Video Production':'services/branding-content-dubai/video-production-dubai/','E-Commerce':'services/web-designer-dubai/shopify-store-dubai/','Photography':'services/branding-content-dubai/video-production-dubai/','Website Design':'services/web-designer-dubai/','WordPress':'services/web-designer-dubai/wordpress-website-dubai/','Shopify Stores':'services/web-designer-dubai/shopify-store-dubai/','Landing Pages':'services/web-designer-dubai/landing-page-design-dubai/','SEO-Ready Build':'services/seo-freelancer-dubai/technical-seo-dubai/','AI Content & Creatives':'services/ai-marketing-dubai/ai-content-creation-dubai/','AI Chatbots':'services/ai-marketing-dubai/ai-chatbot-dubai/','Marketing Automation':'services/ai-marketing-dubai/marketing-automation-dubai/','AI Ad Optimization':'services/ppc-freelancer-dubai/meta-ads-dubai/','Predictive Analytics':'services/ai-marketing-dubai/'};
const svgI=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ic[k]}</svg>`;
$('#svc').innerHTML=svc.map((s,n)=>`<article class="card reveal" style="--i:${n}"><span class="num">0${n+1}</span><span class="wm" aria-hidden="true">${svgI(s[0])}</span><span class="ic">${svgI(s[0])}</span><h3>${s[1]}</h3><p>${s[2]}</p><div class="chips">${s[3].map((c,i)=>CHIP[c]?`<a href="${CHIP[c]}./" style="--i:${i}">${c}</a>`:`<span style="--i:${i}">${c}</span>`).join('')}</div><a class="more" href="${({'Brand Development':'services/branding-content-dubai/','Digital Marketing':'services/ppc-freelancer-dubai/','Social Media Marketing':'services/social-media-marketing-dubai/','Content Production':'services/branding-content-dubai/','Web Design':'services/web-designer-dubai/','AI Marketing':'services/ai-marketing-dubai/'})[s[1]]}./">Learn more<span class="sr"> about ${s[1]}</span> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></article>`).join('');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(hover:hover)').matches){
 document.querySelectorAll('.svc .card').forEach(c=>{
  c.addEventListener('pointerenter',()=>c.classList.add('live'));
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.setProperty('--mxn',(x-.5)*2);c.style.setProperty('--myn',(y-.5)*2);
   c.style.setProperty('--ry',((x-.5)*10).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*8).toFixed(2)+'deg')});
  c.addEventListener('pointerleave',()=>{['--rx','--ry'].forEach(k=>c.style.setProperty(k,'0deg'));c.style.setProperty('--mxn',0);c.style.setProperty('--myn',0)});
 });
}

const tools=[["12","Shopify"],["13","WordPress"],["14","Google Ads"],["15","Ahrefs"],["16","Meta"],["17","Mailchimp"],["18","Semrush"],["19","Adobe"]];
const tl=tools.map(t=>`<div><img src="img/tool-${t[0]}.webp" alt="${t[1]}"></div>`).join('');
$('#toolgrid').innerHTML=tl+tl.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"');



const stage=$('#stage'),bot=$('#bot'),glow=$('#glow'),hero=$('#hero');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let tx=0,ty=0,cx=0,cy=0,raf=null;
const loop=()=>{cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;
 if(window.bot3d){bot.style.transform=`translate(${cx*18}px,${cy*12}px)`;bot3d.look(cx,cy)}else bot.style.transform=`translate(${cx*46}px,${cy*36}px) rotateY(${cx*28}deg) rotateX(${-cy*22}deg) rotateZ(${cx*7}deg)`;
 glow.style.transform=`translate(${cx*60}px,${cy*50}px)`;
 stage.querySelectorAll('.layer').forEach(l=>{const d=+l.dataset.depth;l.style.transform=`translate(${cx*30*d}px,${cy*30*d}px)`});
 raf=(Math.abs(tx-cx)+Math.abs(ty-cy)>.001)?requestAnimationFrame(loop):null};
const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
if(!calm){
 hero.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(r.width*.7)));ty=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(r.height*.7)));kick()});
 hero.addEventListener('pointerleave',()=>{tx=0;ty=0;kick()});
 stage.addEventListener('click',()=>{if(window.bot3d)return bot3d.react('poke');bot.classList.remove('boing');void bot.offsetWidth;bot.classList.add('boing')});
}


// ---- hero mini-game: collect lead orbs ----
(()=>{
const box=$('#orbs'),fx=$('#fx'),g=fx.getContext('2d'),img=bot.querySelector('img'),hudN=$('#hudN'),hudT=$('#hudT'),hud=$('#hud'),win=$('#win');
const IC={heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',lead:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',sale:'<path d="M6 7h15l-2 9H8L6 3H3"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',up:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',spam:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6M15 3l6 6M21 3l-6 6"/>'};
const TYPES=[['heart','Like','+1 like'],['lead','Lead','+1 lead'],['sale','Sale','+1 sale'],['up','Traffic','+1 visit'],['star','Review','+1 review']];
let orbs=[],score=0,running=false,viral=false,W=0,H=0,DPR=Math.min(2,devicePixelRatio||1),parts=[],trail=[],last=performance.now(),spawnT=0,face=null;
const size=()=>{const r=stage.getBoundingClientRect();W=r.width;H=r.height;fx.width=W*DPR;fx.height=H*DPR;g.setTransform(DPR,0,0,DPR,0,0)};
size();addEventListener('resize',size);new ResizeObserver(size).observe(stage);
const setFace=(f,ms)=>{if(window.bot3d)return;img.src='img/robot-'+f+'.webp';clearTimeout(face);if(ms)face=setTimeout(()=>img.src='img/robot-'+(viral?'cool':'wave')+'.webp',ms)};
['heart','cool','swirl'].forEach(f=>{const i=new Image();i.src='img/robot-'+f+'.webp'});
function spawn(kind){
 const bad=kind==='spam',gold=kind==='star'&&Math.random()<.5,t=bad?['spam','Spam','-1 spam']:kind?TYPES.find(x=>x[0]===kind):TYPES[Math.random()*TYPES.length|0];
 const el=document.createElement('div');el.className='orb'+(bad?' bad':'')+(gold?' gold':'');
 el.innerHTML='<svg viewBox="0 0 24 24">'+IC[t[0]]+'</svg><small>'+t[1]+'</small>';
 const o={el,bad,gold,t,a:(()=>{let best=0,bd=-1;for(let i=0;i<10;i++){const a=Math.random()*Math.PI*2;const d=Math.min(9,...orbs.map(q=>{const x=Math.abs(((a-q.a)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);return x}));if(d>bd){bd=d;best=a}}return best})(),r:(W<480?.38:.32)+Math.random()*(W<480?.07:.12),sp0:1,sp:(Math.random()<.5?-1:1)*(.35+Math.random()*.35)*(viral?2:1),wob:Math.random()*6,born:performance.now(),life:bad?6000:9000};
 el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hit(o)});el.addEventListener('click',e=>e.stopPropagation());
 box.appendChild(el);orbs.push(o);
}
function burst(x,y,col,n){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=1.5+Math.random()*4;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:1,c:col,s:2+Math.random()*3})}}
function floatT(x,y,txt,neg){const d=document.createElement('div');d.className='float-t'+(neg?' neg':'');d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';stage.appendChild(d);setTimeout(()=>d.remove(),1000)}
function hit(o){
 if(!running)start();
 const x=o.x,y=o.y;o.el.classList.add('pop');orbs=orbs.filter(q=>q!==o);setTimeout(()=>o.el.remove(),350);
 if(o.bad){score=Math.max(0,score-1);burst(x,y,'#ff5a78',26);floatT(x-30,y-20,'Spam! −1',1);bot.classList.remove('shake');void bot.offsetWidth;bot.classList.add('shake');setFace('swirl',900);window.bot3d&&bot3d.react('bad');hudT.textContent='dodge the spam'}
 else{const add=o.gold?2:1;score+=add;burst(x,y,o.gold?'#ffd25a':'#66FCF1',o.gold?44:30);floatT(x-30,y-20,o.gold?'Viral ×2!':o.t[2]);bot.classList.remove('boing');void bot.offsetWidth;bot.classList.add('boing');setFace('heart',800);window.bot3d&&bot3d.react('good');
  hudT.textContent=['nice!','keep going','on fire 🔥','almost there!'][Math.min(3,score-1)]||'nice!'}
 hudN.textContent=Math.min(score,5);hud.classList.remove('bump');void hud.offsetWidth;hud.classList.add('bump');
 if(score>=5)winGame();
}
function start(){running=true;spawnT=0}
function winGame(){viral=true;running=false;window.bot3d?bot3d.react('win'):bot.classList.add('viral');setFace('cool');
 orbs.forEach(o=>{burst(o.x,o.y,'#ffd25a',18);o.el.remove()});orbs=[];
 for(let i=0;i<6;i++)setTimeout(()=>burst(W*(.2+Math.random()*.6),H*(.2+Math.random()*.5),['#66FCF1','#ffd25a','#b9a7ff','#25D366'][i%4],50),i*180);
 setTimeout(()=>{win.hidden=false},700);hudT.textContent='you went viral!'}
$('#again').addEventListener('click',()=>{win.hidden=true;viral=false;score=0;hudN.textContent=0;hudT.textContent='tap the orbs';bot.classList.remove('viral');setFace('wave');window.bot3d&&bot3d.react('reset');for(let i=0;i<4;i++)spawn()});
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();trail.push({x:e.clientX-r.left,y:e.clientY-r.top,l:1});if(trail.length>40)trail.shift()});
for(let i=0;i<4;i++)spawn();
function tick(now){
 const dt=Math.min(50,now-last);last=now;
 if(!win.hidden||viral&&!running){}
 spawnT+=dt;
 if(win.hidden&&!viral&&spawnT>(running?900:2200)&&orbs.length<(running?7:5)){spawnT=0;spawn(running&&Math.random()<.22?'spam':(Math.random()<.12?'star':null))}
 orbs.forEach(o=>{o.a+=o.sp*dt/1000;const rr=o.r+Math.sin(now/700+o.wob)*.02;o.x=W/2+Math.cos(o.a)*W*rr;o.y=H/2+Math.sin(o.a)*H*rr*.85;
  const age=now-o.born,fade=Math.min(1,age/400,(o.life-age)/600);o.el.style.transform=`translate(${o.x}px,${o.y}px)`;o.el.style.opacity=Math.max(0,fade);
  if(age>o.life){o.el.remove();o.dead=1}});
 orbs=orbs.filter(o=>!o.dead);
 g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
 trail.forEach(p=>{p.l-=dt/500;if(p.l>0){g.fillStyle=`rgba(102,252,241,${p.l*.5})`;g.beginPath();g.arc(p.x+(Math.random()-.5)*4,p.y+(Math.random()-.5)*4,1+p.l*3,0,7);g.fill()}});trail=trail.filter(p=>p.l>0);
 parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.vx*=.98;p.l-=dt/900;if(p.l>0){g.globalAlpha=p.l;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s,0,7);g.fill()}});parts=parts.filter(p=>p.l>0);g.globalAlpha=1;
 if(viral&&Math.random()<.3)parts.push({x:W/2+(Math.random()-.5)*W*.5,y:H*.85,vx:(Math.random()-.5)*2,vy:-3-Math.random()*3,l:1,c:['#ffd25a','#66FCF1','#b9a7ff'][Math.random()*3|0],s:2+Math.random()*2});
 requestAnimationFrame(tick)}
if(!calm)requestAnimationFrame(tick);else{$('#hud').hidden=true;box.hidden=true}
})();

// ---- future city builder ----
const cv=$('#city'),cxB=cv.getContext('2d'),cvF=$('#cityF'),cxF=cvF.getContext('2d'),top=cv.parentElement;let cx2=cxB;
const WORD='FREELANCER',WM=document.createElement('canvas'),WL=document.createElement('canvas');let WP=0,Wfs=0,Wx=0,Wcap=0,Wwid=0,WT={x:0,w:0,h:0,done:false,far:false,wait:0,word:true};
let W=0,H=0,DPR=1,blds=[],drones=[],stars=[],t0=performance.now(),run=true;
const M={x:0,y:0,in:false,px:0,py:0,tx:0,ty:0},trail=[],rings=[],sparks=[];let focusB=null,focusT=0;
const rnd=(a,b)=>a+Math.random()*(b-a);
const mkB=(x,w,far)=>({x,w,far,h:0,tgt:rnd(far?.16:.08,far?.4:.3)*H,speed:rnd(18,46),done:false,wait:rnd(0,6),life:rnd(10,22),win:[],floor:rnd(7,11)});
const setup=()=>{DPR=Math.min(2,devicePixelRatio||1);W=top.clientWidth;H=top.clientHeight;cv.width=cvF.width=W*DPR;cv.height=cvF.height=H*DPR;cxB.setTransform(DPR,0,0,DPR,0,0);cxF.setTransform(DPR,0,0,DPR,0,0);
 blds=[];for(const far of [true,false]){let x=-20;while(x<W+20){const w=far?rnd(18,40):rnd(26,62);blds.push(mkB(x,w,far));x+=w+(far?rnd(2,8):rnd(6,22))}}
 drones=Array.from({length:Math.max(3,Math.round(W/260))},()=>({x:rnd(0,W),y:rnd(.1,.4)*H,vx:rnd(-.4,.4),ph:rnd(0,6),tg:null}));
 stars=Array.from({length:Math.round(W/9)},()=>[rnd(0,W),rnd(0,H*.55),rnd(.3,1.2),rnd(0,6)]);setupLM();
 Wfs=100;cxF.font='500 100px -apple-system,BlinkMacSystemFont,"SF Pro Display",Inter,sans-serif';const mw=cxF.measureText(WORD).width;Wfs=Math.min(W*.9/mw*100,H*.54);Wcap=Wfs*.73;
 WM.width=WL.width=W*DPR;WM.height=WL.height=H*DPR;const m=WM.getContext('2d');m.setTransform(DPR,0,0,DPR,0,0);m.font='500 '+Wfs+'px -apple-system,BlinkMacSystemFont,"SF Pro Display",Inter,sans-serif';m.letterSpacing=(-Wfs*.03)+'px';Wwid=m.measureText(WORD).width;Wx=(W-Wwid)/2;m.fillStyle='#fff';m.textBaseline='alphabetic';m.fillText(WORD,Wx,HZ()+WBO());
 WT.x=Wx;WT.w=Wwid};
const HZ=()=>H*.78;const WBO=()=>H*(W<600?.012:.05);
// Dubai landmarks: shape(ctx,x(center),base,u,t) ; hmax in u
const LM=[
 {n:'khalifa',fx:.5,hm:.98,w:.12,shape:(c,x,b,u)=>{const P=[[0,.06],[.14,.06],[.14,.047],[.3,.047],[.3,.036],[.46,.036],[.46,.026],[.6,.026],[.6,.018],[.72,.018],[.72,.011],[.82,.011],[.82,.005],[.9,.003],[.98,.0008]];c.moveTo(x-P[0][1]*u,b);for(const p of P)c.lineTo(x-p[1]*u,b-p[0]*u);for(let i=P.length-1;i>=0;i--)c.lineTo(x+P[i][1]*u,b-P[i][0]*u);c.closePath()}},
 {n:'arab',fx:.12,hm:.5,w:.16,shape:(c,x,b,u)=>{const w=.13*u,h=.46*u,l=x-w/2;c.moveTo(l,b);c.quadraticCurveTo(l-w*.15,b-h*.55,l+w*.82,b-h);c.lineTo(l+w,b-h*1.06);c.lineTo(l+w,b);c.closePath();c.moveTo(l+w*.55,b-h*.78);c.ellipse(l+w*.62,b-h*.8,w*.16,w*.05,0,0,7)}},
 {n:'emirates',fx:.27,hm:.56,w:.14,shape:(c,x,b,u)=>{const tw=(cx,h)=>{const w=.045*u;c.moveTo(cx-w/2,b);c.lineTo(cx-w/2,b-h*.9);c.lineTo(cx+w/2,b-h);c.lineTo(cx+w/2,b);c.closePath()};tw(x-.035*u,.56*u);tw(x+.035*u,.46*u)}},
 {n:'frame',fx:.38,hm:.3,w:.09,shape:(c,x,b,u)=>{const w=.08*u,h=.29*u,t=.016*u,l=x-w/2;c.rect(l,b-h,t,h);c.rect(l+w-t,b-h,t,h);c.rect(l,b-h,w,t*1.4)}},
 {n:'museum',fx:.65,hm:.24,w:.14,shape:(c,x,b,u)=>{const cy=b-.13*u;c.ellipse(x,cy,.065*u,.11*u,-.15,0,7);c.moveTo(x+.03*u,cy);c.ellipse(x,cy,.03*u,.06*u,-.15,0,7,true);c.rect(x-.08*u,b-.025*u,.16*u,.025*u)}},
 {n:'cayan',fx:.75,hm:.5,w:.06,shape:(c,x,b,u)=>{const w=.045*u,h=.48*u;c.moveTo(x-w/2,b);c.bezierCurveTo(x-w*.9,b-h*.35,x-w*.1,b-h*.7,x-w/2,b-h);c.lineTo(x+w/2,b-h);c.bezierCurveTo(x+w*.1,b-h*.7,x+w*.9,b-h*.35,x+w/2,b);c.closePath()}},
 {n:'ain',fx:.88,hm:.3,w:.24,wheel:true,shape:(c,x,b,u)=>{const r=.12*u,cy=b-.15*u;c.moveTo(x-.06*u,b);c.lineTo(x-.006*u,cy);c.lineTo(x+.006*u,cy);c.lineTo(x+.06*u,b);c.closePath()}},
];
let lms=[];
const setupLM=()=>{const hz=HZ(),u=Math.min(hz*.94,W*.62);lms=LM.map((d,i)=>{const uu=d.n=='khalifa'?u:u*1.25;return {...d,u:uu,x:d.fx*W-d.w*uu/2,w:d.w*uu,hmax:d.hm*uu,p:0,h:0,done:false,far:false,wait:.4+i*.55,spd:rnd(.16,.24)}})};
const drawLM=(t,dt,hz,OF)=>{for(const L of lms){
  const hov=M.in&&M.x>L.x+OF(L)-4&&M.x<L.x+OF(L)+L.w+4;
  if(L.wait>0)L.wait-=dt;else if(!L.done){L.p=Math.min(1,L.p+L.spd*(hov?4:1)*dt);if(L.p>=1)L.done=true}
  L.h=L.p*L.hmax;if(L.p<=0)continue;
  const cxL=L.x+L.w/2+OF(L),u=L.u,top=hz-L.h;
  c2:{cx2.save();cx2.beginPath();cx2.rect(0,top-2,W,L.h+4);cx2.clip();
   cx2.beginPath();L.shape(cx2,cxL,hz,u,t);
   cx2.fillStyle='#061620';cx2.fill('evenodd');
   cx2.save();cx2.clip('evenodd');const step=Math.max(5,u*.018);
   for(let yy=hz-4;yy>top;yy-=step)for(let xx=cxL-L.w;xx<cxL+L.w;xx+=step*.9){const near=M.in&&Math.hypot(xx-M.x,yy-M.y)<130;if(near||Math.sin(xx*.7+yy*1.3+Math.floor(t*.5))>.45){cx2.fillStyle=near?'#fff':((xx+yy|0)%9==0?'rgba(176,107,255,.85)':'rgba(102,252,241,.75)');cx2.fillRect(xx,yy,1.8,1.8)}}
   cx2.restore();
   cx2.shadowColor='#66FCF1';cx2.shadowBlur=hov?22:10;cx2.strokeStyle=hov?'#bffcf7':'#66FCF1';cx2.lineWidth=hov?1.8:1.2;cx2.stroke();cx2.shadowBlur=0;
   cx2.restore()}
  if(L.wheel&&L.p>.35){const r=.12*u,cy=hz-.15*u,a=Math.min(1,(L.p-.35)/.65);cx2.save();cx2.globalAlpha=a;cx2.strokeStyle='#66FCF1';cx2.shadowColor='#66FCF1';cx2.shadowBlur=10;cx2.lineWidth=1.3;cx2.beginPath();cx2.arc(cxL,cy,r,0,7);cx2.stroke();cx2.shadowBlur=0;cx2.lineWidth=.7;
   const rot=t*.25;for(let k=0;k<24;k++){const an=rot+k*Math.PI/12,ex=cxL+Math.cos(an)*r,ey=cy+Math.sin(an)*r;cx2.strokeStyle='rgba(102,252,241,.45)';cx2.beginPath();cx2.moveTo(cxL,cy);cx2.lineTo(ex,ey);cx2.stroke();cx2.fillStyle=k%3?'#66FCF1':'#b06bff';cx2.fillRect(ex-2,ey-2,4,4)}cx2.restore()}
  if(L.n=='khalifa'&&L.done){cx2.fillStyle=Math.sin(t*3)>0?'#ff5c8a':'#3a0f1f';cx2.beginPath();cx2.arc(cxL,top-2,2.4,0,7);cx2.fill()}
  if(!L.done&&L.wait<=0){cx2.fillStyle='#fff';cx2.shadowColor='#66FCF1';cx2.shadowBlur=16;cx2.fillRect(cxL-L.w*.6,top-1.5,L.w*1.2,2.5);cx2.shadowBlur=0}
 }};
const draw=(now,dt)=>{const t=(now-t0)/1000,hz=HZ();M.px+=(M.tx-M.px)*.06;M.py+=(M.ty-M.py)*.06;const OF=b=>-M.px*(b.far?14:34);cx2=cxB;
 const g=cx2.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#02040d');g.addColorStop(.55,'#071a2c');g.addColorStop(1,'#0d4a55');
 cx2.fillStyle=g;cx2.fillRect(0,0,W,hz);
 for(const s of stars){cx2.globalAlpha=.25+.35*Math.sin(t*1.5+s[3]);cx2.fillStyle='#bff';cx2.fillRect(s[0]-M.px*5,s[1]-M.py*4,s[2],s[2])}cx2.globalAlpha=1;
 // sun
 const R=Math.min(W*.2,H*.42),sx=W/2-M.px*8,sy=hz-R*.15-M.py*6;const sg=cx2.createLinearGradient(0,sy-R,0,sy+R);sg.addColorStop(0,'#66FCF1');sg.addColorStop(.6,'#7f8cff');sg.addColorStop(1,'#b06bff');
 cx2.save();cx2.beginPath();cx2.arc(sx,sy,R,0,Math.PI*2);cx2.clip();cx2.fillStyle=sg;cx2.globalAlpha=.55;cx2.fillRect(sx-R,sy-R,R*2,R*2);
 cx2.globalAlpha=1;cx2.fillStyle='#0b3540';for(let k=0;k<6;k++){const yy=sy+R*(.05+k*.16)+((t*8)%(R*.16));cx2.fillRect(sx-R,yy,R*2,2+k*1.4)}cx2.restore();
  const vg=cx2.createRadialGradient(W/2,H*.48,0,W/2,H*.48,W*.6);vg.addColorStop(0,'rgba(3,6,17,.35)');vg.addColorStop(1,'rgba(3,6,17,0)');cx2.fillStyle=vg;cx2.fillRect(0,0,W,H);
 cx2=cxF;cx2.clearRect(0,0,W,H);
 // buildings
 for(const b of blds){if(b.wait>0){b.wait-=dt;continue}
  const bx=b.x+OF(b),hov=M.in&&M.x>bx-6&&M.x<bx+b.w+6&&!b.far;if(hov&&b.done&&b.life<4)b.life=4;
  if(!b.done){b.h=Math.min(b.tgt,b.h+b.speed*(hov?5:1)*dt);if(b.h>=b.tgt){b.done=true}}else{b.life-=dt;if(b.life<0){b.h-=b.speed*3*dt;if(b.h<=0){Object.assign(b,mkB(b.x,b.w,b.far));b.wait=rnd(.5,3)}}}
  const y=hz-b.h,fl=b.floor;cx2.save();cx2.translate(OF(b),0);if(hov){cx2.shadowColor='#66FCF1';cx2.shadowBlur=24}
  cx2.fillStyle=b.far?'#08202b':'#05121b';cx2.fillRect(b.x,y,b.w,b.h);
  cx2.shadowBlur=0;cx2.strokeStyle=hov?'#66FCF1':b.far?'rgba(102,252,241,.18)':'rgba(102,252,241,.32)';cx2.lineWidth=hov?1.6:1;cx2.strokeRect(b.x+.5,y+.5,b.w-1,b.h);
  // windows
  const cols=Math.max(1,Math.floor((b.w-6)/8));
  for(let r=0;r*fl<b.h-6;r++)for(let c=0;c<cols;c++){const wx=bx+4+c*8,wy=hz-6-r*fl,near=M.in&&Math.hypot(wx-M.x,wy-M.y)<(b.far?90:140);const on=near||Math.sin(b.x*7+r*13+c*5+Math.floor(t*(b.far?.3:.6)))>.35;if(!on)continue;
   cx2.fillStyle=near?'#ffffff':(r+c)%7==0?'rgba(176,107,255,.8)':'rgba(102,252,241,'+(b.far?.25:.45)+')';cx2.fillRect(b.x+4+c*8,hz-6-r*fl,3,3)}
  if(!b.done){cx2.fillStyle='#fff';cx2.shadowColor='#66FCF1';cx2.shadowBlur=14;cx2.fillRect(b.x-2,y-1.5,b.w+4,2.5);cx2.shadowBlur=0;
   // scaffold
   cx2.strokeStyle='rgba(102,252,241,.35)';cx2.setLineDash([3,4]);cx2.strokeRect(b.x+.5,hz-b.tgt,b.w-1,b.tgt-b.h);cx2.setLineDash([])}
  else if(!b.far&&b.h>H*.35){cx2.fillStyle=Math.sin(t*4+b.x)>0?'#ff5c8a':'#3a0f1f';cx2.fillRect(b.x+b.w/2-1.5,y-6,3,3)}cx2.restore()}
 drawLM(t,dt,hz,OF);

 // drones + beams
 const building=[...(WP<1?[WT,WT]:[]),...lms.filter(L=>!L.done&&L.wait<=0),...blds.filter(b=>!b.done&&b.wait<=0&&!b.far)];
 for(const d of drones){d.x+=d.vx+Math.sin(t+d.ph)*.3;d.y+=Math.cos(t*1.3+d.ph)*.25;if(d.x<-20)d.x=W+20;if(d.x>W+20)d.x=-20;
  if(focusB&&focusT>0)d.tg=focusB;else if(!d.tg||d.tg.done||Math.random()<.003)d.tg=building.length?building[Math.floor(Math.random()*building.length)]:null;
  if(M.in&&!(focusB&&focusT>0)){d.y+=(Math.min(M.y,hz-60)-d.y)*.004}
  if(d.tg){if(d.tg.word&&d.wx==null)d.wx=Math.random();if(!d.tg.word)d.wx=null;const tx=d.tg.x+OF(d.tg)+d.tg.w*(d.tg.word?(.1+.8*d.wx):.5),ty=hz-d.tg.h;d.x+=(tx-d.x)*(focusT>0?.02:.004);
   cx2.strokeStyle='rgba(102,252,241,'+(.35+.35*Math.random())+')';cx2.lineWidth=1.4;cx2.beginPath();cx2.moveTo(d.x,d.y+3);cx2.lineTo(tx,ty);cx2.stroke();
   cx2.fillStyle='rgba(255,255,255,.9)';cx2.beginPath();cx2.arc(tx,ty,2+Math.random()*2,0,7);cx2.fill()}
  cx2.fillStyle='#e8fbff';cx2.fillRect(d.x-7,d.y,14,3);cx2.fillStyle='#66FCF1';cx2.fillRect(d.x-9,d.y-2,4,1.5);cx2.fillRect(d.x+5,d.y-2,4,1.5);
  cx2.fillStyle=Math.sin(t*8+d.ph)>0?'#ff5c8a':'#66FCF1';cx2.fillRect(d.x-1,d.y+3,2,2)}
 // grid floor
 cx2.fillStyle='#030611';cx2.fillRect(0,hz,W,H-hz);
 const hg=cx2.createLinearGradient(0,hz-30,0,hz+6);hg.addColorStop(0,'rgba(102,252,241,0)');hg.addColorStop(1,'rgba(102,252,241,.45)');cx2.fillStyle=hg;cx2.fillRect(0,hz-30,W,36);
 cx2.strokeStyle='rgba(102,252,241,.5)';cx2.lineWidth=1;
 const off=(t*.6)%1;for(let k=0;k<14;k++){const z=(k+1-off)/14,yy=hz+(H-hz)*z*z;cx2.globalAlpha=Math.min(1,z*1.4);cx2.beginPath();cx2.moveTo(0,yy);cx2.lineTo(W,yy);cx2.stroke()}
 cx2.globalAlpha=.5;for(let k=-20;k<=20;k++){cx2.beginPath();cx2.moveTo(W/2+k*14,hz);cx2.lineTo(W/2+k*W*.09,H);cx2.stroke()}cx2.globalAlpha=1;
 // FREELANCER built as skyline
 {const wb=hz+WBO();if(WP<1){WP=Math.min(1,WP+dt*(M.in&&M.x>Wx&&M.x<Wx+Wwid&&M.y>wb-Wcap-40?.5:.22))}
  const bh=Wcap*1.08*Math.min(1,WP),topY=wb-bh,ox=-M.px*26;WT.h=bh;WT.done=WP>=1;WT.x=Wx;
  const l=WL.getContext('2d');l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,WL.width,WL.height);l.setTransform(DPR,0,0,DPR,0,0);
  l.fillStyle='rgba(6,24,34,.92)';l.fillRect(0,topY,W,bh);
  const st=Math.max(5,Wfs*.045);
  for(let yy=wb-st;yy>topY;yy-=st)for(let xx=Wx;xx<Wx+Wwid;xx+=st*.9){const near=M.in&&Math.hypot(xx+ox-M.x,yy-M.y)<140;if(near||Math.sin(xx*.37+yy*.91+Math.floor(t*.6))>.35){l.fillStyle=near?'#fff':((xx*3+yy|0)%11==0?'rgba(176,107,255,.9)':'rgba(102,252,241,.8)');l.fillRect(xx,yy,Math.max(1.6,st*.32),Math.max(1.6,st*.32))}}
  l.globalCompositeOperation='destination-in';l.setTransform(1,0,0,1,0,0);l.drawImage(WM,0,0);l.globalCompositeOperation='source-over';
  cx2.save();const sh=cx2.createRadialGradient(W/2+ox,wb,0,W/2+ox,wb,Wwid*.55);sh.addColorStop(0,'rgba(102,252,241,.22)');sh.addColorStop(1,'rgba(102,252,241,0)');cx2.fillStyle=sh;cx2.fillRect(Wx+ox-40,wb-6,Wwid+80,H*.12);cx2.restore();
  cx2.save();cx2.translate(ox,0);cx2.drawImage(WL,0,0,W,H);
  // glowing outline (clipped to built part)
  cx2.beginPath();cx2.rect(0,topY-2,W,bh+4);cx2.clip();
  cx2.font='500 '+Wfs+'px -apple-system,BlinkMacSystemFont,"SF Pro Display",Inter,sans-serif';cx2.letterSpacing=(-Wfs*.03)+'px';cx2.textBaseline='alphabetic';
  const hovW=M.in&&M.x>Wx+ox&&M.x<Wx+ox+Wwid&&M.y>wb-Wcap-40;
  cx2.shadowColor='#66FCF1';cx2.shadowBlur=hovW?26:14;cx2.strokeStyle=hovW?'#d9fffc':'#66FCF1';cx2.lineWidth=Math.max(1.2,Wfs*.012);cx2.strokeText(WORD,Wx,wb);cx2.shadowBlur=0;
  cx2.restore();
  // construction edge + rooftop beacons
  if(WP<1){cx2.save();cx2.fillStyle='#fff';cx2.shadowColor='#66FCF1';cx2.shadowBlur=18;cx2.fillRect(Wx+ox-6,topY-1.5,Wwid+12,2.5);cx2.restore()}
  else{const bl=Math.sin(t*3)>0;cx2.fillStyle=bl?'#ff5c8a':'#3a0f1f';cx2.beginPath();cx2.arc(Wx+ox+Wwid*.06,wb-Wcap-4,2.4,0,7);cx2.arc(Wx+ox+Wwid*.94,wb-Wcap-4,2.4,0,7);cx2.fill()}
 }
 // mouse glow, trail, rings, sparks
 if(M.in){cx2.globalCompositeOperation='lighter';const mg=cx2.createRadialGradient(M.x,M.y,0,M.x,M.y,160);mg.addColorStop(0,'rgba(102,252,241,.22)');mg.addColorStop(1,'rgba(102,252,241,0)');cx2.fillStyle=mg;cx2.fillRect(M.x-160,M.y-160,320,320);cx2.globalCompositeOperation='source-over'}
 for(let k=trail.length-1;k>=0;k--){const p=trail[k];p.a-=dt*1.8;p.y+=p.vy;p.x+=p.vx;if(p.a<=0){trail.splice(k,1);continue}cx2.globalAlpha=p.a;cx2.fillStyle=p.c;cx2.fillRect(p.x,p.y,p.s,p.s)}
 for(let k=rings.length-1;k>=0;k--){const r=rings[k];r.r+=dt*260;r.a-=dt*1.2;if(r.a<=0){rings.splice(k,1);continue}cx2.globalAlpha=r.a;cx2.strokeStyle='#66FCF1';cx2.lineWidth=2;cx2.beginPath();if(r.r>0){cx2.ellipse(r.x,r.y,r.r,r.r*.35,0,0,7)};cx2.stroke()}
 for(let k=sparks.length-1;k>=0;k--){const p=sparks[k];p.vy+=dt*260;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a-=dt*1.1;if(p.a<=0){sparks.splice(k,1);continue}cx2.globalAlpha=p.a;cx2.fillStyle=p.c;cx2.fillRect(p.x,p.y,2.5,2.5)}
 cx2.globalAlpha=1;if(focusT>0)focusT-=dt;
};
setup();
if(!calm){
 top.addEventListener('pointermove',e=>{const r=top.getBoundingClientRect();M.x=e.clientX-r.left;M.y=e.clientY-r.top;M.in=true;M.tx=M.x/W-.5;M.ty=M.y/H-.5;
  for(let k=0;k<2;k++)trail.push({x:M.x+rnd(-4,4),y:M.y+rnd(-4,4),vx:rnd(-.3,.3),vy:rnd(-.6,.2),a:1,s:rnd(1.5,3.5),c:Math.random()<.2?'#b06bff':'#66FCF1'});if(trail.length>160)trail.splice(0,trail.length-160)});
 top.addEventListener('pointerleave',()=>{M.in=false;M.tx=0;M.ty=0});
 top.addEventListener('pointerdown',e=>{const r=top.getBoundingClientRect(),x=e.clientX-r.left,hz=HZ();
  const hz2=HZ();if(x>Wx-M.px*26&&x<Wx-M.px*26+Wwid&&(e.clientY-r.top)>hz2+WBO()-Wcap-40&&(e.clientY-r.top)<hz2+WBO()){WP=0;focusB=WT;focusT=3;drones.forEach(d=>d.wx=Math.random());const cxp=Wx+Wwid/2-M.px*26;rings.push({x:cxp,y:hz2,r:6,a:1},{x:cxp,y:hz2,r:-30,a:1.25});for(let k=0;k<50;k++)sparks.push({x:Wx+Math.random()*Wwid,y:hz2,vx:rnd(-160,160),vy:rnd(-340,-80),a:1,c:k%4?'#66FCF1':'#ffffff'});return}
  const hitL=lms.find(L=>{const lx=L.x-M.px*34;return x>lx-4&&x<lx+L.w+4});
  if(hitL){Object.assign(hitL,{p:0,h:0,done:false,wait:0,spd:.55});focusB=hitL;focusT=2.4;const cxp=hitL.x-M.px*34+hitL.w/2;rings.push({x:cxp,y:hz,r:6,a:1},{x:cxp,y:hz,r:-30,a:1.25});for(let k=0;k<40;k++)sparks.push({x:cxp,y:hz,vx:rnd(-180,180),vy:rnd(-340,-80),a:1,c:k%4?'#66FCF1':'#ffffff'});return}
  let best=null,bd=1e9;for(const b of blds){if(b.far)continue;const bx=b.x-M.px*34+b.w/2,d=Math.abs(bx-x);if(d<bd){bd=d;best=b}}
  if(best){Object.assign(best,{h:0,done:false,wait:0,life:rnd(14,24),tgt:rnd(.5,.7)*H,speed:rnd(70,110)});focusB=best;focusT=2.6;
   const cxp=best.x-M.px*34+best.w/2;rings.push({x:cxp,y:hz,r:6,a:1},{x:cxp,y:hz,r:-30,a:1.25});
   for(let k=0;k<34;k++)sparks.push({x:cxp,y:hz,vx:rnd(-160,160),vy:rnd(-320,-80),a:1,c:k%4?'#66FCF1':'#ffffff'})}});
}
let last=performance.now();
const frame=now=>{if(window.__3d){return}const dt=Math.min(.05,(now-last)/1000);last=now;draw(now,dt);if(run)requestAnimationFrame(frame)};
const start2D=()=>{if(window.__3d)return;cv.classList.add('on');cvF.classList.add('on');
if(calm){blds.forEach(b=>{b.wait=0;b.h=b.tgt;b.done=true;b.life=1e9});lms.forEach(L=>{L.wait=0;L.p=1;L.done=true});WP=1;draw(performance.now(),0)}
else{const vo=new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!v)run=false});vo.observe(top);last=performance.now();requestAnimationFrame(frame)}};
{const t0b=performance.now();const wait3d=()=>{if(window.__3d===true)return;if(window.__3d===false)return start2D();setTimeout(wait3d,150)};wait3d()}
const ro2=new ResizeObserver(()=>{const w=top.clientWidth,h=top.clientHeight;if(Math.abs(w-W)>2||Math.abs(h-H)>2){setup();if(calm){blds.forEach(b=>{b.h=b.tgt;b.done=true;b.life=1e9});lms.forEach(L=>{L.p=1;L.done=true});WP=1;draw(performance.now(),0)}}});ro2.observe(top);

// ---- Catch the leads game ----
{
const G=$('#game'),gc=$('#gc'),g=gc.getContext('2d'),ov=$('#gOver'),elS=$('#gScore'),elT=$('#gTime'),elC=$('#gCombo');
const bot=new Image();bot.src='img/robot-heart.webp';
let GW=0,GH=0,gD=1,state='idle',items=[],fx=[],pops=[],score=0,timeL=20,px=.5,tx=.5,spawn=0,combo=0,viral=0,elapsed=0,lastG=0,best=0,keys={},vis=true;
try{best=+localStorage.getItem('shb-best')||0}catch(e){}
const showBest=()=>{$('#gBest').textContent=best?'Your best: '+best+(best==1?' lead':' leads'):''};showBest();
const size=()=>{gD=Math.min(2,devicePixelRatio||1);GW=G.clientWidth;GH=G.clientHeight;gc.width=GW*gD;gc.height=GH*gD;g.setTransform(gD,0,0,gD,0,0)};
size();new ResizeObserver(size).observe(G);
const TYPES=[{k:'like',ch:'♥',v:1,c:'#66FCF1',w:44},{k:'lead',ch:'@',v:2,c:'#66FCF1',w:24},{k:'sale',ch:'$',v:3,c:'#66FCF1',w:14},{k:'spam',ch:'✕',v:-3,c:'#ff4d6d',w:22},{k:'viral',ch:'★',v:0,c:'#ffd166',w:4}];
const pick=()=>{let r=Math.random()*TYPES.reduce((a,t)=>a+t.w,0);for(const t of TYPES){if((r-=t.w)<0)return t}return TYPES[0]};
const setX=cx=>{const r=gc.getBoundingClientRect();tx=Math.max(.06,Math.min(.94,(cx-r.left)/r.width))};
G.addEventListener('pointermove',e=>setX(e.clientX));G.addEventListener('pointerdown',e=>setX(e.clientX));
addEventListener('keydown',e=>{if(state!=='play')return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){keys[e.key]=1;e.preventDefault()}});
addEventListener('keyup',e=>{keys[e.key]=0});
const start=()=>{state='play';items=[];fx=[];pops=[];score=0;timeL=20;combo=0;viral=0;elapsed=0;spawn=0;ov.classList.add('hide');elS.textContent=0;elC.textContent='';lastG=performance.now();requestAnimationFrame(loop)};
$('#gStart').onclick=start;
const end=()=>{state='over';const nb=score>best;if(nb){best=score;try{localStorage.setItem('shb-best',best)}catch(e){}}
 const tier=score>=60?'Viral-level marketer!':score>=35?'Growth hacker!':score>=15?'Solid start!':'Every brand starts somewhere.';
 $('#gTitle').textContent=score+(score==1?' lead':' leads')+' captured';
 $('#gMsg').textContent=tier+(nb&&score>0?' New personal best.':'')+' Imagine what a real strategy could do for your brand.';
 $('#gStart').textContent='Play again';$('#gCta').hidden=false;showBest();ov.classList.remove('hide')};
const burst=(x,y,c,n)=>{for(let k=0;k<n;k++)fx.push({x,y,vx:(Math.random()-.5)*260,vy:(Math.random()-.9)*260,a:1,c})};
const loop=now=>{if(state!=='play')return;const dt=Math.min(.05,(now-lastG)/1000);lastG=now;
 if(!vis){requestAnimationFrame(loop);return}
 elapsed+=dt;timeL-=dt;if(viral>0)viral-=dt;
 if(keys.ArrowLeft)tx=Math.max(.06,tx-dt*1.3);if(keys.ArrowRight)tx=Math.min(.94,tx+dt*1.3);
 px+=(tx-px)*Math.min(1,dt*14);
 const speed=1+elapsed/12;spawn-=dt;if(spawn<=0){const t=pick();items.push({t,x:Math.random()*(GW-60)+30,y:-30,vy:(GH*.35+Math.random()*GH*.25)*speed,r:Math.max(16,GW*.032),rot:Math.random()*6,sw:Math.random()*2});spawn=Math.max(.22,.62-elapsed*.018)}
 // draw bg
 const bg=g.createLinearGradient(0,0,0,GH);bg.addColorStop(0,'#050b12');bg.addColorStop(1,'#0a2a33');g.fillStyle=bg;g.fillRect(0,0,GW,GH);
 g.strokeStyle='rgba(102,252,241,.08)';g.lineWidth=1;const off=(elapsed*30)%40;for(let y=-40+off;y<GH;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(GW,y);g.stroke()}
 if(viral>0){g.fillStyle='rgba(255,209,102,'+(.06+.04*Math.sin(elapsed*10))+')';g.fillRect(0,0,GW,GH)}
 // robot
 const bw=Math.max(70,GW*.16),bx=px*GW,by=GH-bw*.62;
 g.save();g.translate(bx,by);g.rotate((tx-px)*1.2);
 g.fillStyle='rgba(102,252,241,.25)';g.beginPath();g.ellipse(0,bw*.5,bw*.4,bw*.08,0,0,7);g.fill();
 if(bot.complete)g.drawImage(bot,-bw/2,-bw/2,bw,bw);g.restore();
 const catchY=by-bw*.15,catchW=bw*.45;
 // items
 for(let k=items.length-1;k>=0;k--){const it=items[k];it.y+=it.vy*dt;it.x+=Math.sin(elapsed*3+it.sw*3)*20*dt;it.rot+=dt;
  const r=it.r;
  if(it.y>catchY-r&&it.y<catchY+r*.8&&Math.abs(it.x-bx)<catchW+r*.5){
   items.splice(k,1);
   if(it.t.k==='viral'){viral=5;pops.push({x:it.x,y:it.y,s:'VIRAL ×2',a:1,c:'#ffd166'});burst(it.x,it.y,'#ffd166',30);continue}
   if(it.t.v<0){score=Math.max(0,score+it.t.v);combo=0;G.classList.remove('shake');void G.offsetWidth;G.classList.add('shake');pops.push({x:it.x,y:it.y,s:'−3 spam',a:1,c:'#ff4d6d'});burst(it.x,it.y,'#ff4d6d',18)}
   else{combo++;const v=it.t.v*(viral>0?2:1)+(combo>=5?1:0);score+=v;pops.push({x:it.x,y:it.y,s:'+'+v,a:1,c:viral>0?'#ffd166':'#66FCF1'});burst(it.x,it.y,viral>0?'#ffd166':'#66FCF1',14)}
   elS.textContent=score;elC.textContent=viral>0?'VIRAL ×2':combo>=5?'Combo ×'+combo:'';continue}
  if(it.y>GH+40){items.splice(k,1);if(it.t.v>0)combo=0;continue}
  g.save();g.translate(it.x,it.y);g.shadowColor=it.t.c;g.shadowBlur=18;g.fillStyle=it.t.c;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowBlur=0;
  g.rotate(Math.sin(it.rot)*.3);g.fillStyle=it.t.k==='spam'?'#fff':'#04121a';g.font='500 '+Math.round(r*1.1)+'px -apple-system,Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(it.t.ch,0,r*.06);g.restore()}
 // fx
 for(let k=fx.length-1;k>=0;k--){const p=fx[k];p.vy+=420*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a-=dt*1.6;if(p.a<=0){fx.splice(k,1);continue}g.globalAlpha=p.a;g.fillStyle=p.c;g.fillRect(p.x,p.y,3,3)}
 for(let k=pops.length-1;k>=0;k--){const p=pops[k];p.y-=40*dt;p.a-=dt*1.3;if(p.a<=0){pops.splice(k,1);continue}g.globalAlpha=p.a;g.fillStyle=p.c;g.font='500 20px -apple-system,Inter,sans-serif';g.textAlign='center';g.fillText(p.s,p.x,p.y)}
 g.globalAlpha=1;
 // timer bar
 g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,GH-4,GW,4);g.fillStyle=timeL<5?'#ff4d6d':'#66FCF1';g.fillRect(0,GH-4,GW*Math.max(0,timeL)/20,4);
 elT.textContent=Math.max(0,Math.ceil(timeL));
 if(timeL<=0){end();return}
 requestAnimationFrame(loop)};
// idle preview frame
const idle=()=>{const bg=g.createLinearGradient(0,0,0,GH);bg.addColorStop(0,'#050b12');bg.addColorStop(1,'#0a2a33');g.fillStyle=bg;g.fillRect(0,0,GW,GH)};idle();
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(G);
}

document.querySelectorAll('.mm-tog').forEach(b=>b.addEventListener('click',()=>{const li=b.closest('.has-mega'),o=li.classList.toggle('mopen');b.setAttribute('aria-expanded',o)}));
const menu=$('#menu'),links=$('#links');
menu.onclick=()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded',false)}});

$('#news').addEventListener('submit',e=>{e.preventDefault();$('#newsmsg').textContent='Thanks! You are on the list.';e.target.reset()});

const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const co=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target,end=+el.dataset.count,suf=el.dataset.suf;co.unobserve(el);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let t0=null;const step=ts=>{t0??=ts;const p=Math.min((ts-t0)/1400,1);el.textContent=Math.round(end*(1-(1-p)**3))+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));
}
