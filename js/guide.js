/* The little shop-bag guide: walks in, looks at the pointer, gives short tips and reacts when tapped. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let off=false;try{off=sessionStorage.getItem('bb-guide')==='off'}catch(_){}
const g=document.createElement('div');g.id='guide';g.className='hide';
g.innerHTML=`<div class="say2" role="status"><p></p><div class="go2"><a href="work.html">Our work</a><a href="packages.html">Packages</a><a href="contact.html">Get a Quote</a><button type="button" class="sz" data-z="-1">Smaller</button><button type="button" class="sz" data-z="1">Bigger</button><button type="button" class="bye">Hide me</button></div></div>
<button type="button" class="pal" aria-label="Guide. Tap for a tip, drag to move."><svg viewBox="0 0 120 140" aria-hidden="true">
<ellipse class="shade" cx="60" cy="134" rx="32" ry="5" fill="#0003"/>
<ellipse class="pud" cx="60" cy="134" rx="50" ry="8" fill="#6EC6F2"/><g class="all"><g class="leg l1"><path d="M48 108v18" stroke="#111110" stroke-width="7" stroke-linecap="round"/><path d="M50 129H36q0-9 12-9z" fill="#111110"/></g><g class="leg l2"><path d="M72 108v18" stroke="#111110" stroke-width="7" stroke-linecap="round"/><path d="M70 129h14q0-9-12-9z" fill="#111110"/></g>
<g class="arm a1"><path d="M27 76q-16 6-14 22" fill="none" stroke="#111110" stroke-width="7" stroke-linecap="round"/><circle cx="13" cy="99" r="6" fill="#fff" stroke="#111110" stroke-width="4"/></g>
<g class="arm a2"><path d="M93 76q16 6 14 22" fill="none" stroke="#111110" stroke-width="7" stroke-linecap="round"/><circle cx="107" cy="99" r="6" fill="#fff" stroke="#111110" stroke-width="4"/></g>
<g class="body"><path d="M46 26q0-17 14-17t14 17" fill="none" stroke="#111110" stroke-width="6"/><path d="M29 44h62l5 62q0 8-8 8H32q-8 0-8-8z" fill="#FFD60A" stroke="#111110" stroke-width="5" stroke-linejoin="round"/>
<path d="M30 26h60l9 20H21z" fill="#fff" stroke="#111110" stroke-width="5" stroke-linejoin="round"/><path d="M42 26h12l-2 20H36zM66 26h12l6 20H68z" fill="#E4472B"/><path d="M21 46q0 10 9.700 10T40.500 46q0 10 9.700 10T60 46q0 10 9.700 10T79.500 46q0 10 9.700 10T99 46z" fill="#fff" stroke="#111110" stroke-width="5" stroke-linejoin="round"/>
<g class="eyes"><ellipse cx="48" cy="74" rx="9" ry="10.500" fill="#fff" stroke="#111110" stroke-width="4"/><ellipse cx="72" cy="74" rx="9" ry="10.500" fill="#fff" stroke="#111110" stroke-width="4"/><g class="pup"><circle cx="48" cy="75" r="4.200" fill="#111110"/><circle cx="72" cy="75" r="4.200" fill="#111110"/></g></g><g class="shut"><path d="M39 75q9 7 18 0M63 75q9 7 18 0" fill="none" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/></g>
<g class="brow"><path d="M38 64l13-6M82 64l-13-6" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/></g><path class="m3" d="M49 101q11-14 22 0-11 6-22 0z" fill="#111110"/><g class="tear" fill="#6EC6F2" stroke="#111110" stroke-width="2.500"><path d="M42 82q-7 10 0 13 7-3 0-13z"/><path d="M78 82q-7 10 0 13 7-3 0-13z"/><path d="M42 82q-7 10 0 13 7-3 0-13z"/><path d="M78 82q-7 10 0 13 7-3 0-13z"/></g><path class="m1" d="M50 92q10 9 20 0" fill="none" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/><g class="m2"><path d="M47 90h26q-1 16-13 16T47 90z" fill="#111110"/><path d="M53 101q7-6 14 0-3 5-7 5t-7-5z" fill="#E4472B"/></g><g fill="#E4472B" opacity=".45"><circle cx="36" cy="87" r="4.500"/><circle cx="84" cy="87" r="4.500"/></g></g></g></svg><span class="fx" aria-hidden="true"><i></i><i></i><i></i></span></button>`;
document.body.append(g);
const tip=g.querySelector('p'),pal=g.querySelector('.pal'),pup=g.querySelector('.pup');
const T={showcase:'We can make a website like these for you. Tap one!',home:'Is your shop hidden? Let us fix that.','what-we-do':'Here is everything we do. Just four things.','core-services':'Tap a card to read more.',social:'Drag the line. See the page change.',branding:'Tap the logo. It changes color!',industries:'Is your business here? I think so.','our-work':'We made these two. Tap to open them.','service-packages':'Pick a service. I will show three packages.','how-we-work':'You talk. We do the work.',questions:'Have a question? Tap one.',start:'Ready? Tell us your idea!',contact:'Fill this in. It becomes a WhatsApp message.',plans:'Most people look at Rise first. Take your time.','add-ons':'Tap to add. I will remember it.',projects:'Ten samples and two live websites.','brand-studio':'Swipe the logo cards!','social-studio':'We write, design and post.','ads-lab':'Move the line on this photo.','web-studio':'These are sample websites.','content-house':'Good photos make people hungry.','search-seo':'People search. They should find you.','food-launchpad':'Got a kitchen? Start here.'};
if(!document.getElementById('fan'))T.home=/contact/.test(location.pathname+document.title.toLowerCase())?'Tell us your idea. We will reply on WhatsApp.':'';
T.plans='Three ways to start. Pick one.';
const ACT=[['jump','Wheee!'],['spin','Round and round!'],['dance','I love this song!'],['wave','Hello there!'],['laugh','Ha ha, that tickles!'],['shake','No, no, not the belly!'],['love','I like you too!'],['sing','La la laaa!'],['wow','Wow, a visitor!'],['flip','Watch this!']],FX={love:'\u2665\uFE0E',sing:'\u266A',wow:'!',dizzy:'\u2605'};
let n=0,k=0,hideT,sleepT,said={},cur='';
const small=innerWidth<768,FEW=['social','branding','start'];
const say=(t,menu,ms=small?3000:4600)=>{if(!t)return;tip.textContent=t;g.classList.toggle('menu',!!menu);g.classList.add('gtalk');clearTimeout(hideT);hideT=setTimeout(()=>g.classList.remove('gtalk','menu'),menu?9000:ms)};
let actT;const act=(c,ms=1300)=>{clearTimeout(actT);pal.classList.remove(...ACT.map(a=>a[0]),'land','dizzy','peek');void pal.offsetWidth;pal.querySelectorAll('.fx i').forEach(i=>i.textContent=FX[c]||'');pal.classList.add(c);actT=setTimeout(()=>pal.classList.remove(c),ms)};
// nobody around: first a call, then funny crying, then sleep. Any touch, scroll or key cheers it up again.
const CRY=['Waaah! Nobody is playing with me!','Just one tap? Please?','I washed my awning for you!'];
let mood='',timers=[],quiet=0;
const later=(f,ms)=>timers.push(setTimeout(()=>{if(g.isConnected&&!g.classList.contains('hide')&&!held)f()},ms));
const setMood=m=>{mood=m;pal.classList.toggle('cry',m==='cry');pal.classList.toggle('nap',m==='nap')};
let napped=false;
const wake=()=>{napped=mood==='nap';timers.forEach(clearTimeout);timers=[];const was=mood;setMood('');quiet=performance.now();
 if(was==='cry'){if(!calm)act('love',1600);say('You are back! Yay!')}
 later(()=>{if(!calm)act('wave');say('Hello? Anyone there?')},14000);
 CRY.forEach((t,i)=>later(()=>{if(!i)setMood('cry');say(t,false,5200)},22000+i*7000));
 later(()=>{setMood('nap');say('Fine. I will sleep now.')},46000)};
let held=null;
['pointerdown','pointermove','scroll','keydown','wheel','touchstart'].forEach(n=>addEventListener(n,()=>{if(!g.isConnected||off)return;if(mood||performance.now()-quiet>1500)wake()},{passive:true,capture:true}));
// size and place, remembered while the visitor moves through the pages
const SZ=[.55,.75,1,1.3,1.6];let size=2,at=null;
const keep=()=>{try{sessionStorage.setItem('bb-guide-at',JSON.stringify([size,at]))}catch(_){}};
const place=()=>{g.style.setProperty('--gs',SZ[size]);if(!at)return;const w=pal.offsetWidth,h=pal.offsetHeight,W=document.documentElement.clientWidth,H=innerHeight,x=Math.max(4,Math.min(W-w-4,at[0]*(W-w))),y=Math.max(4,Math.min(H-h-4,at[1]*(H-h)));
 g.classList.add('free');g.style.setProperty('--gx',x.toFixed(1)+'px');g.style.setProperty('--gy',y.toFixed(1)+'px');g.classList.toggle('fr',x+w/2>W/2);g.classList.toggle('fb',y<H*.42)};
try{const k=JSON.parse(sessionStorage.getItem('bb-guide-at'));if(k){if(SZ[k[0]])size=k[0];at=k[1]}}catch(_){}
place();addEventListener('resize',()=>{if(g.isConnected)place()});
g.querySelectorAll('.sz').forEach(b=>b.onclick=()=>{const z=Math.max(0,Math.min(SZ.length-1,size+ +b.dataset.z));if(z===size)return say(b.dataset.z>0?'I cannot get any bigger!':'I cannot get any smaller!',true);size=z;place();keep();if(!calm)act('jump');say(b.dataset.z>0?'Look at me grow!':'Tiny me!',true)});
// pick it up and put it anywhere
let dragged=false;
pal.addEventListener('pointerdown',e=>{if(e.button)return;const r=pal.getBoundingClientRect();held={x:e.clientX,y:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,w:r.width,h:r.height,on:false,turns:0,dir:0,lx:e.clientX,t:0};dragged=false;pal.setPointerCapture(e.pointerId)});
pal.addEventListener('pointermove',e=>{const h=held;if(!h)return;if(!h.on){if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<7)return;h.on=dragged=true;pal.classList.add('carry');say('Wooo! I am flying!',false,2500)}
 const dx=e.clientX-h.lx,d=Math.sign(dx);if(Math.abs(dx)>3){if(h.dir&&d!==h.dir)h.turns++;h.dir=d;h.lx=e.clientX}
 h.t+=(Math.max(-28,Math.min(28,dx*2.2))-h.t)*.3;g.style.setProperty('--tilt',calm?'0deg':h.t.toFixed(1)+'deg');
 const W=document.documentElement.clientWidth-h.w,H=innerHeight-h.h;at=[Math.max(0,Math.min(1,(e.clientX-h.ox)/W)),Math.max(0,Math.min(1,(e.clientY-h.oy)/H))];place()});
const drop=()=>{const h=held;held=null;if(!h||!h.on)return;pal.classList.remove('carry');g.style.setProperty('--tilt','0deg');keep();const dz=h.turns>5;if(!calm)act(dz?'dizzy':'land',dz?2000:700);say(dz?'Stop shaking me. I see stars!':['Nice spot!','I can see everything from here.','Home sweet home!'][n++%3])};
pal.addEventListener('pointerup',drop);pal.addEventListener('pointercancel',drop);
let was=false;pal.addEventListener('pointerdown',()=>{was=napped},true);pal.onclick=()=>{if(dragged){dragged=false;return}wake();const a=ACT[n++%ACT.length];if(!calm)act(a[0]);say(was?'I was not sleeping!':a[1]+' Where shall we go?',true);was=false};
g.querySelector('.bye').onclick=()=>{act('wave');setTimeout(()=>g.classList.add('hide'),700);try{sessionStorage.setItem('bb-guide','off')}catch(_){}};
// out of the way while somebody fills in the form
addEventListener('focusin',e=>g.classList.toggle('shy',!!e.target.closest('input:not([type=range]),select,textarea')));addEventListener('focusout',()=>g.classList.remove('shy'));
if(!off){
 setTimeout(()=>{g.classList.remove('hide');if(!calm){pal.classList.add('walk');setTimeout(()=>{pal.classList.remove('walk');act('wave')},1300)}setTimeout(()=>{if(small)return;if(cur&&!said[cur]){said[cur]=1;say(T[cur])}else say('Hello! I am your guide. Tap me.')},1500)},1800);wake();
 // small emotes on its own while people read
 if(!calm)setInterval(()=>{if(!g.isConnected||document.hidden||mood||held||g.classList.contains('hide')||g.classList.contains('gtalk'))return;act(['peek','sing','wave','love','dance','wow','flip','jump'][k++%8],1500)},9000);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cur=e.target.id;g.classList.toggle('gup',cur==='showcase');if(g.classList.contains('hide'))return;if(T[cur]&&!said[cur]&&(!small||FEW.includes(cur))){said[cur]=1;wake();say(T[cur]);if(!calm)act(['wave','jump'][Object.keys(said).length%2])}}),{rootMargin:'-45% 0px -54% 0px'});
 document.querySelectorAll('section[id]').forEach(s=>io.observe(s));
 // eyes follow the pointer or the finger
 let q=0,ex=0,ey=0;addEventListener('pointermove',e=>{ex=e.clientX;ey=e.clientY;if(q||!g.isConnected)return;q=requestAnimationFrame(()=>{q=0;const r=pal.getBoundingClientRect(),dx=ex-r.left-r.width/2,dy=ey-r.top-r.height*.5,l=Math.hypot(dx,dy)||1,k=Math.min(1,l/90);pup.style.transform=`translate(${(dx/l*4*k).toFixed(1)}px,${(dy/l*4.6*k).toFixed(1)}px)`})},{passive:true});
}else g.remove();
}
