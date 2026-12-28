/* The little shop-bag friend. Lives beside the logo. Drag it, throw it, tap it, hold it, swipe it left to hide it. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let met=false;try{met=sessionStorage.getItem('bb-met')==='1';sessionStorage.setItem('bb-met','1')}catch(_){}
const nav=document.getElementById('nav'),logo=document.querySelector('header .logo img');
if(nav&&logo){
const g=document.createElement('div');g.id='guide';g.className='gone';
g.innerHTML=`<button type="button" class="pal" aria-label="BrandBhai helper. Tap for the menu, drag to play." aria-expanded="false"><svg viewBox="0 0 120 140" aria-hidden="true">
<ellipse class="shade" cx="60" cy="134" rx="32" ry="5" fill="#0003"/>
<ellipse class="pud" cx="60" cy="134" rx="50" ry="8" fill="#6EC6F2"/><g class="all"><g class="leg l1"><path d="M48 108v18" stroke="#111110" stroke-width="7" stroke-linecap="round"/><path d="M50 129H36q0-9 12-9z" fill="#111110"/></g><g class="leg l2"><path d="M72 108v18" stroke="#111110" stroke-width="7" stroke-linecap="round"/><path d="M70 129h14q0-9-12-9z" fill="#111110"/></g>
<g class="arm a1"><path d="M27 76q-16 6-14 22" fill="none" stroke="#111110" stroke-width="7" stroke-linecap="round"/><circle cx="13" cy="99" r="6" fill="#fff" stroke="#111110" stroke-width="4"/></g>
<g class="arm a2"><path d="M93 76q16 6 14 22" fill="none" stroke="#111110" stroke-width="7" stroke-linecap="round"/><circle cx="107" cy="99" r="6" fill="#fff" stroke="#111110" stroke-width="4"/></g>
<g class="body"><path d="M46 26q0-17 14-17t14 17" fill="none" stroke="#111110" stroke-width="6"/><path d="M29 44h62l5 62q0 8-8 8H32q-8 0-8-8z" fill="#FFD60A" stroke="#111110" stroke-width="5" stroke-linejoin="round"/>
<path d="M30 26h60l9 20H21z" fill="#fff" stroke="#111110" stroke-width="5" stroke-linejoin="round"/><path d="M42 26h12l-2 20H36zM66 26h12l6 20H68z" fill="#E4472B"/><path d="M21 46q0 10 9.700 10T40.500 46q0 10 9.700 10T60 46q0 10 9.700 10T79.500 46q0 10 9.700 10T99 46z" fill="#fff" stroke="#111110" stroke-width="5" stroke-linejoin="round"/>
<g class="eyes"><ellipse cx="48" cy="74" rx="9" ry="10.500" fill="#fff" stroke="#111110" stroke-width="4"/><ellipse cx="72" cy="74" rx="9" ry="10.500" fill="#fff" stroke="#111110" stroke-width="4"/><g class="pup"><circle cx="48" cy="75" r="4.200" fill="#111110"/><circle cx="72" cy="75" r="4.200" fill="#111110"/></g></g><g class="shut"><path d="M39 75q9 7 18 0M63 75q9 7 18 0" fill="none" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/></g>
<g class="brow"><path d="M38 64l13-6M82 64l-13-6" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/></g><path class="m3" d="M49 101q11-14 22 0-11 6-22 0z" fill="#111110"/><g class="tear" fill="#6EC6F2" stroke="#111110" stroke-width="2.500"><path d="M42 82q-7 10 0 13 7-3 0-13z"/><path d="M78 82q-7 10 0 13 7-3 0-13z"/><path d="M42 82q-7 10 0 13 7-3 0-13z"/><path d="M78 82q-7 10 0 13 7-3 0-13z"/></g><path class="m1" d="M50 92q10 9 20 0" fill="none" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/><g class="m2"><path d="M47 90h26q-1 16-13 16T47 90z" fill="#111110"/><path d="M53 101q7-6 14 0-3 5-7 5t-7-5z" fill="#E4472B"/></g><g fill="#E4472B" opacity=".45"><circle cx="36" cy="87" r="4.500"/><circle cx="84" cy="87" r="4.500"/></g></g></g></svg><span class="fx" aria-hidden="true"><i></i><i></i><i></i></span><span class="skb" aria-hidden="true"></span></button><p class="say2" role="status"></p>`;
const menu=document.createElement('div');menu.id='gmenu';menu.hidden=true;
// the same links as the main menu, so both always open the same place
menu.innerHTML='<b>Where to?</b><div>'+[...nav.querySelectorAll('a:not(.btn)')].map(a=>`<a href="${a.getAttribute('href')}">${a.innerHTML}</a>`).join('')+'</div>';
const plane=document.createElement('div');plane.id='gplane';plane.innerHTML='<svg viewBox="0 0 60 60" aria-hidden="true"><g class="sheet3"><path d="M12 6h36v48H12z" fill="#fff" stroke="#111110" stroke-width="3" stroke-linejoin="round"/><path d="M20 18h20M20 27h20M20 36h12" stroke="#c9c5b8" stroke-width="3"/></g><g class="dart"><path d="M3 30 57 8 36 52 26 36z" fill="#fff" stroke="#111110" stroke-width="3" stroke-linejoin="round"/><path d="M57 8 26 36l-2 14 7-8" fill="#FFD60A" stroke="#111110" stroke-width="3" stroke-linejoin="round"/></g></svg>';
document.body.append(plane,menu,g);
const pal=g.querySelector('.pal'),tip=g.querySelector('.say2'),pup=g.querySelector('.pup'),root=document.documentElement;
const pick=L=>L[Math.random()*L.length|0],alive=()=>g.isConnected;
/* ---- place: everything is one transform ---- */
let x=-90,y=8,w=54,h=63,spin=0,state='home',job=0;/* state: home, held, fly, out, act, hidden, peek */
const W=()=>root.clientWidth,Hh=()=>innerHeight;
let k=1;/* how big it looks: full size in the hand, smaller beside the logo */
const put=()=>{g.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;pal.style.rotate=spin.toFixed(1)+'deg'};
const home=()=>{const r=logo.getBoundingClientRect(),b=document.querySelector('.bar').getBoundingClientRect();k=scrollY>40?(innerWidth<768?.74:.6):(innerWidth<768?.86:.86);return[r.right+8-w*(1-k)/2,Math.max(0,b.top)+(scrollY>40?(b.height-h)/2+2:6-h*(1-k)/2)]};
const fit=()=>g.style.setProperty('--k',state==='home'?k:1);
const mode=s=>{state=s;g.dataset.s=s;pal.style.pointerEvents=s==='act'?'none':'';if(s==='home')home();fit()};
const size=()=>{w=innerWidth<768?72:94;h=w*140/120;g.style.setProperty('--w',w+'px');if(state==='home'){[x,y]=home();fit();put()}};
// a new move always cancels the old one
const tween=(ms,f)=>new Promise(ok=>{const me=++job,t0=performance.now();const go=t=>{if(me!==job||!alive())return;const p=Math.min(1,Math.max(0,(t-t0)/ms));f(p);put();if(p<1)requestAnimationFrame(go);else ok()};requestAnimationFrame(go)});
const wait=ms=>new Promise(ok=>{const me=job;setTimeout(()=>{if(me===job&&alive())ok()},ms)});
const ez=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const to=(tx,ty,ms,o={})=>{const ax=x,ay=y,s0=spin,s1=o.spin||0;return tween(calm?1:ms,p=>{const e=o.line?p:ez(p);x=ax+(tx-ax)*e;y=ay+(ty-ay)*e-Math.sin(p*Math.PI)*(o.arc||0);spin=s0+(s1-s0)*e;if(p===1)spin=s1%360})};
/* ---- voice and faces ---- */
let sayT;const say=(t,ms=2600)=>{tip.textContent=t;const c=x+w/2,right=c>W()*.55;g.classList.toggle('fr',right);g.classList.toggle('fb',y<110&&state!=='home');g.classList.add('gtalk');clearTimeout(sayT);sayT=setTimeout(hush,ms)};
const hush=()=>g.classList.remove('gtalk');
const FX={love:'\u2665\uFE0E',sing:'\u266A',wow:'!',dizzy:'\u2605'},ALL=['jump','spin','dance','wave','laugh','shake','love','sing','wow','flip','land','dizzy','peek'];
let actT;const act=(c,ms=1300)=>{if(calm)return;clearTimeout(actT);pal.classList.remove(...ALL);void pal.offsetWidth;pal.querySelectorAll('.fx i').forEach(i=>i.textContent=FX[c]||'');pal.classList.add(c);actT=setTimeout(()=>pal.classList.remove(c),ms)};
const only=(...c)=>{pal.classList.remove('walk2','skate','bigeye','carry','sly','cry','nap');c.forEach(k=>pal.classList.add(k))};
/* ---- the little "thock" when it hits a wall. Sound starts only after a touch ---- */
let au=null;const wakeSound=()=>{try{au=au||new(window.AudioContext||window.webkitAudioContext)();if(au.state==='suspended')au.resume()}catch(_){}};
const thock=v=>{if(!au||au.state!=='running')return;const t=au.currentTime,o=au.createOscillator(),a=au.createGain(),k=Math.min(.32,.08+v*.09);o.type='triangle';o.frequency.setValueAtTime(230,t);o.frequency.exponentialRampToValueAtTime(75,t+.07);a.gain.setValueAtTime(k,t);a.gain.exponentialRampToValueAtTime(.001,t+.11);o.connect(a).connect(au.destination);o.start(t);o.stop(t+.12)};
const squash=side=>{if(!calm)pal.firstElementChild.animate([{transform:side==='x'?'scale(.72,1.16)':'scale(1.2,.7)'},{transform:side==='x'?'scale(1.08,.95)':'scale(.94,1.08)',offset:.5},{transform:'none'}],{duration:300,easing:'ease-out'})};
/* ---- going home: it rolls ---- */
const goHome=async(line)=>{only();closeMenu();mode('act');const[hx,hy]=home(),d=Math.hypot(hx-x,hy-y),fast=Math.max(500,Math.min(1300,d*1.3));
 await to(hx,hy,fast,{spin:d>90?-360*Math.max(1,Math.round(d/420)):0,arc:Math.min(60,d*.12)});[x,y]=home();spin=0;put();mode('home');act('land',600);if(line)say(line);rest()};
const enter=async()=>{const[hx,hy]=home();x=-w-30;y=hy;spin=-540;put();g.classList.remove('gone');mode('act');await to(hx,hy,1300,{spin:0});mode('home');act('wave');if(!scrollY)say('Tap me!',2200);rest()};
// on the next pages it is already there
const arrive=()=>{[x,y]=home();mode('home');put();g.classList.remove('gone');act('land',600);rest()};
/* ---- throwing: walls at the top, the bottom and the right. The left side is the door ---- */
const fly=(vx,vy)=>{mode('fly');only('carry');const me=++job;let last=performance.now(),hits=0;const go=t=>{if(me!==job||!alive())return;const dt=Math.min(32,t-last);last=t;
  vy+=.0021*dt;const f=Math.pow(.9992,dt);vx*=f;x+=vx*dt;y+=vy*dt;spin+=vx*dt*.35;const R=W()-w,B=Hh()-h-4;let hit='';
  if(x>R){x=R;if(vx>.12)hit='x';vx=-vx*.72}if(y<0){y=0;if(vy<-.12)hit='y';vy=-vy*.7}if(y>B){y=B;if(vy>.22)hit='y';vy=vy>.22?-vy*.62:0;vx*=.93}
  if(x<-w*.7){put();return hideAway()}if(hit){hits++;thock(Math.hypot(vx,vy));squash(hit)}put();
  if(y>=B-1&&Math.abs(vy)<.05&&Math.abs(vx)<.03){spin=0;put();only();mode('out');act(hits>4?'dizzy':'land',hits>4?1800:600);say(hits>4?'I see stars!':pick(['Again! Again!','Wheee!','That was fun!']));return stay(4200)}requestAnimationFrame(go)};requestAnimationFrame(go)};
let stayT;const stay=ms=>{clearTimeout(stayT);if(!free(x,y))ms=Math.min(ms,1700);/* never stands on a button or on words for long */stayT=setTimeout(()=>{if(state==='out'&&alive())goHome()},ms)};
/* ---- hidden: it looks out from the edges and asks why ---- */
let looks=0,peekT;const hideAway=()=>{job++;looks=0;only();hush();closeMenu();mode('hidden');g.classList.add('gone');x=-w*2;spin=0;put();clearTimeout(peekT);peekT=setTimeout(peek,calm?3000:4200)};
// never in front of something people can press or read
const free=(px,py)=>{const was=pal.style.pointerEvents;pal.style.pointerEvents='none';const ok=[[.2,.2],[.8,.2],[.5,.5],[.2,.8],[.8,.8]].every(([a,b])=>{const e=document.elementFromPoint(Math.max(1,Math.min(W()-2,px+w*a)),Math.max(1,Math.min(Hh()-2,py+h*b)));return!e||!e.closest('a,button,input,select,textarea,h1,h2,h3,p,label,summary')});pal.style.pointerEvents=was;return ok};
const peek=async()=>{if(!alive()||state!=='hidden')return;if(document.hidden||document.querySelector('nav.open,#sheet:not([hidden])')){peekT=setTimeout(peek,4000);return}
 let s=null;for(let i=0;i<14&&!s;i++){const e=pick(['right','left']),py=96+Math.random()*(Hh()-h-200);
  const c={right:[W()+6,py,W()-w*.5,py,-9],left:[-w-6,py,-w*.5,py,9]}[e];if(free(c[2],c[3]))s=c}
 if(!s){peekT=setTimeout(peek,3000);return}
 looks++;[x,y]=s;spin=s[4];put();g.classList.remove('gone');mode('peek');only('bigeye');await to(s[2],s[3],520,{spin:s[4]});say(pick(looks<2?['Why did you hide me?']:['Why did you hide me?','I miss you!','Psst! It is me.']),2800);await wait(3200);hush();await to(s[0],s[1],380,{spin:s[4]});
 if(looks>=2)return comeBack();mode('hidden');g.classList.add('gone');peekT=setTimeout(peek,6000)};
const comeBack=async()=>{only();g.classList.remove('gone');x=-w-20;y=Hh()*.5;spin=0;put();goHome('I am back!')};
/* ---- menu ---- */
const openMenu=()=>{menu.hidden=false;pal.setAttribute('aria-expanded','true');const mw=menu.offsetWidth,mh=menu.offsetHeight,mx=Math.max(10,Math.min(W()-mw-10,x)),my=y<Hh()/2?Math.min(Hh()-mh-10,y+h+10):Math.max(10,y-mh-10);menu.style.left=mx+'px';menu.style.top=my+'px';menu.style.transformOrigin=`${x+w/2-mx}px ${y<Hh()/2?0:mh}px`;g.classList.add('tapped');clearTimeout(stayT);hush();
 if(!calm){menu.animate([{transform:'scale(.3)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.3,1.4,.5,1)'});menu.querySelectorAll('a').forEach((a,i)=>a.animate([{transform:'translate3d(0,14px,0)',opacity:0},{transform:'none',opacity:1}],{duration:260,delay:60+i*35,easing:'cubic-bezier(.3,1.5,.5,1)',fill:'backwards'}))}};
const closeMenu=()=>{if(menu.hidden)return;menu.hidden=true;g.classList.remove('tapped');pal.setAttribute('aria-expanded','false');if(state==='out')stay(2500)};
addEventListener('pointerdown',e=>{if(!menu.hidden&&!e.target.closest('#gmenu,#guide'))closeMenu()},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();if(byKey)pal.focus()}});
menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
/* ---- what it says and does when tapped, and its short tips while people read ---- */
let turn=0;const ACT=[['jump','Wheee!'],['wave','Hello there!'],['dance','I love this song!'],['laugh','Ha ha, that tickles!'],['love','I like you too!'],['spin','Round and round!'],['sing','La la laaa!'],['flip','Watch this!'],['shake','Not the belly!']];
const T={home:document.getElementById('fan')?'Is your shop hidden?':'','what-we-do':'Just four things.',story:'Tap a shop!',fixes:'Tap your problem!','our-work':'We made these.',questions:'Ask me anything.',start:'Tell us your idea!','brand-studio':'Swipe the cards!','social-studio':'We post for you.','ad-lab':'Move the line!',plans:'Pick one!','add-ons':'Tap to add.',shopify:'Ready to sell?'},told={};
const tips=new IntersectionObserver(es=>es.forEach(e=>{const t=T[e.target.id];if(!e.isIntersecting||!t||told[e.target.id]||state!=='home'||!menu.hidden||!scrollY)return;told[e.target.id]=1;say(t,2400);act('wave')}),{rootMargin:'-45% 0px -50% 0px'});document.querySelectorAll('section[id]').forEach(s=>T[s.id]&&tips.observe(s));
/* ---- hands ---- */
let d=null,holdT;const grip=()=>[x,y];
pal.addEventListener('pointerdown',e=>{if(e.button)return;wakeSound();job++;clearTimeout(stayT);clearTimeout(peekT);[x,y]=grip();d={x:e.clientX,y:e.clientY,ox:e.clientX-x,oy:e.clientY-y,on:false,long:false,was:state,L:[[e.clientX,e.clientY,e.timeStamp]],turn:0,dir:0};try{pal.setPointerCapture(e.pointerId)}catch(_){}
 holdT=setTimeout(()=>{if(d&&!d.on){d.long=true;closeMenu();g.classList.add('grow');act('wow',900);say('I am growing!',1500)}},430)});
pal.addEventListener('pointermove',e=>{if(!d)return;if(!d.on){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;d.on=true;clearTimeout(holdT);closeMenu();hush();mode('held');only('carry')}
 x=e.clientX-d.ox;y=Math.max(-10,Math.min(Hh()-h+6,e.clientY-d.oy));x=Math.min(W()-w+4,x);const l=d.L[d.L.length-1],dx=e.clientX-l[0];if(Math.abs(dx)>4){const s=Math.sign(dx);if(d.dir&&s!==d.dir)d.turn++;d.dir=s}
 spin+=(Math.max(-26,Math.min(26,dx*2))-spin)*.35;d.L.push([e.clientX,e.clientY,e.timeStamp]);if(d.L.length>6)d.L.shift();put()});
const drop=e=>{const k=d;d=null;clearTimeout(holdT);g.classList.remove('grow');if(!k)return;
 if(!k.on){if(k.long){if(k.was==='peek'||k.was==='hidden')return found();mode(k.was==='home'?'home':'out');if(state==='out')stay(4000);return}return tap(k.was)}
 only();const a=k.L[0],b=k.L[k.L.length-1],dt=Math.max(12,b[2]-a[2]),stale=e.timeStamp-b[2]>90,vx=stale?0:(b[0]-a[0])/dt,vy=stale?0:(b[1]-a[1])/dt;
 if(e.type!=='pointercancel'&&vx<-.3&&k.x-e.clientX>34&&Math.abs(vx)>Math.abs(vy)*1.2||x<-w*.4){mode('act');act('wave');to(-w*2,y,Math.max(180,Math.min(420,(x+w*2)/Math.max(.6,-vx)))).then(hideAway);return}
 if(!calm&&Math.hypot(vx,vy)>.35)return fly(Math.max(-3.2,Math.min(3.2,vx)),Math.max(-3.2,Math.min(3.2,vy)));
 spin=0;x=Math.max(2,x);put();mode('out');act(k.turn>5?'dizzy':'land',k.turn>5?1900:600);say(k.turn>5?'Stop shaking me!':pick(['Nice spot!','I like it here.']));stay(7000)};
pal.addEventListener('pointerup',drop);pal.addEventListener('pointercancel',drop);
const found=()=>{act('laugh');say('You found me!',1400);setTimeout(()=>{if(alive())goHome()},900)};
const tap=was=>{if(was==='peek'||was==='hidden')return found();if(was==='act'||was==='fly')return goHome();mode(was==='home'?'home':'out');menu.hidden?openMenu():closeMenu();const a=ACT[turn++%ACT.length];act(a[0]);menu.querySelector('b').textContent=a[1]+' Where shall we go?';rest()};
let byKey=false;pal.onclick=e=>{byKey=e.detail===0;if(byKey)tap(state)};/* keyboard */
/* ---- nobody around: small shows. Any touch or scroll sends it home at once ---- */
let quiet=performance.now(),shows=0,last='';const rest=()=>quiet=performance.now();
const clear=()=>state==='home'&&!document.hidden&&menu.hidden&&!d&&!document.querySelector('nav.open,#sheet:not([hidden]),dialog[open]')&&!document.activeElement.closest('input:not([type=range]),select,textarea');
const floor=()=>Hh()-h-3;
const show={
 async plane(){act('wow',700);say('A paper plane!',1500);const sx=x+w*.7,sy=y+h*.35;plane.className='on fold';plane.style.transform=`translate3d(${sx}px,${sy}px,0)`;await wait(1300);plane.className='on dart2';act('wave',900);const X=W()+80,q=Hh();
  const a=plane.animate([0,.15,.32,.5,.68,.85,1].map((p,i)=>({offset:p,transform:`translate3d(${sx+(X-sx)*p}px,${sy+[0,q*.1,q*.05,q*.2,q*.12,q*.24,q*.1][i]}px,0) rotate(${[0,24,-14,26,-16,20,-10][i]}deg)`})),{duration:3400,easing:'ease-in-out'});a.onfinish=()=>plane.className=''},
 async skate(){mode('act');act('jump',600);await to(x+20,floor(),900,{arc:-10,spin:0});only('skate');say('Weee!',700);await to(W()+w,floor(),Math.max(1500,W()*2.1),{line:0,spin:0});x=-w-10;goHome()},
 async sneak(){mode('act');await to(x+10,floor(),900,{arc:-10});only('sly','walk2');const s=x,e=W()+w;for(const p of[.3,.62]){await to(s+(e-s)*p,floor(),W()*1.6,{line:1});only('sly');pup.style.transform='translate(-5px,1px)';if(p<.5)say('Nobody saw me...',1300);await wait(1000);only('sly','walk2');pup.style.transform='translate(5px,0)'}await to(e,floor(),W()*1.3,{line:1});x=W()+10;y=floor();only('bigeye');await wait(600);await to(W()-w*.55,floor(),350,{spin:-12});await wait(1100);await to(W()+w,floor(),250);x=-w-10;goHome()}};
if(!calm){const tick=setInterval(()=>{if(!alive())return clearInterval(tick);if(!clear())return;const t=performance.now()-quiet;
  if(shows<4&&t>10000){const n=pick(Object.keys(show).filter(k=>k!==last));last=n;shows++;rest();show[n]();return}
  if(shows>=4&&t>14000&&t<24000&&!pal.classList.contains('cry')){only('cry');say('Waaah! Play with me!',3200)}
  else if(shows>=4&&t>30000&&!pal.classList.contains('nap')){only('nap')}
  else if(t<12000&&(t/1000|0)%6===5&&!pal.classList.contains('cry'))act(pick(['peek','sing','love','dance','wave']),1400)},1000)}
let sy=scrollY;const busy=()=>{rest();if(shows>=4)shows=3;if(pal.classList.contains('cry')){only();act('love',1500);say('You are back!',1500)}else if(pal.classList.contains('nap')){only();act('wow',800)}if(state==='act'&&g.dataset.show!=='x'&&pal.matches('.skate,.sly,.bigeye'))goHome()};
['pointerdown','keydown','wheel','touchstart'].forEach(n=>addEventListener(n,e=>{if(alive()&&!(e.target.closest&&e.target.closest('#guide')))busy()},{passive:true,capture:true}));
let mv=0;addEventListener('pointermove',()=>{const t=performance.now();if(t-mv>1000&&alive()){mv=t;rest();if(pal.classList.contains('cry')||pal.classList.contains('nap'))busy()}},{passive:true});
addEventListener('scroll',()=>{if(!alive())return;rest();if(state==='home'&&!d){const o=k;[x,y]=home();if(o!==k)fit();put()}if(Math.abs(scrollY-sy)<60)return;sy=scrollY;closeMenu();if(state==='out')goHome()},{passive:true});
addEventListener('resize',()=>{if(alive()){closeMenu();size();if(state==='out')goHome()}});
// steps aside while somebody writes
addEventListener('focusin',e=>g.classList.toggle('shy',!!e.target.closest('input:not([type=range]),select,textarea')));addEventListener('focusout',()=>g.classList.remove('shy'));
// eyes follow the pointer or the finger
let q=0;addEventListener('pointermove',e=>{if(q||!alive()||state==='act')return;q=requestAnimationFrame(()=>{q=0;const dx=e.clientX-x-w/2,dy=e.clientY-y-h*.5,l=Math.hypot(dx,dy)||1,k=Math.min(1,l/90);pup.style.transform=`translate(${(dx/l*4*k).toFixed(1)}px,${(dy/l*4.6*k).toFixed(1)}px)`})},{passive:true});
size();put();setTimeout(()=>{if(!alive())return;size();calm?(g.classList.remove('gone'),[x,y]=home(),put()):met?arrive():enter()},met?250:900);
window.bbPal={get s(){return state},get p(){return[x,y,w,h]},show,peek,hideAway,goHome};
}
}
