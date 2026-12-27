/* The little shop-bag guide: walks in, looks at the pointer, gives short tips and reacts when tapped. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let off=false;try{off=sessionStorage.getItem('bb-guide')==='off'}catch(_){}
const g=document.createElement('div');g.id='guide';g.className='hide';
g.innerHTML=`<div class="say2" role="status"><p></p><div class="go2"><a href="work.html">Our work</a><a href="packages.html">Packages</a><a href="contact.html">Get a Quote</a><button type="button" class="bye">Hide me</button></div></div>
<button type="button" class="pal" aria-label="Tap the guide for a tip"><svg viewBox="0 0 120 140" aria-hidden="true">
<ellipse class="shade" cx="60" cy="134" rx="32" ry="5" fill="#0003"/>
<g class="all"><g class="leg l1"><path d="M48 108v18" stroke="#111110" stroke-width="7" stroke-linecap="round"/><path d="M50 129H36q0-9 12-9z" fill="#111110"/></g><g class="leg l2"><path d="M72 108v18" stroke="#111110" stroke-width="7" stroke-linecap="round"/><path d="M70 129h14q0-9-12-9z" fill="#111110"/></g>
<g class="arm a1"><path d="M27 76q-16 6-14 22" fill="none" stroke="#111110" stroke-width="7" stroke-linecap="round"/><circle cx="13" cy="99" r="6" fill="#fff" stroke="#111110" stroke-width="4"/></g>
<g class="arm a2"><path d="M93 76q16 6 14 22" fill="none" stroke="#111110" stroke-width="7" stroke-linecap="round"/><circle cx="107" cy="99" r="6" fill="#fff" stroke="#111110" stroke-width="4"/></g>
<g class="body"><path d="M46 26q0-17 14-17t14 17" fill="none" stroke="#111110" stroke-width="6"/><path d="M29 44h62l5 62q0 8-8 8H32q-8 0-8-8z" fill="#FFD60A" stroke="#111110" stroke-width="5" stroke-linejoin="round"/>
<path d="M30 26h60l9 20H21z" fill="#fff" stroke="#111110" stroke-width="5" stroke-linejoin="round"/><path d="M42 26h12l-2 20H36zM66 26h12l6 20H68z" fill="#E4472B"/><path d="M21 46q0 10 9.700 10T40.500 46q0 10 9.700 10T60 46q0 10 9.700 10T79.500 46q0 10 9.700 10T99 46z" fill="#fff" stroke="#111110" stroke-width="5" stroke-linejoin="round"/>
<g class="eyes"><ellipse cx="48" cy="74" rx="9" ry="10.500" fill="#fff" stroke="#111110" stroke-width="4"/><ellipse cx="72" cy="74" rx="9" ry="10.500" fill="#fff" stroke="#111110" stroke-width="4"/><g class="pup"><circle cx="48" cy="75" r="4.200" fill="#111110"/><circle cx="72" cy="75" r="4.200" fill="#111110"/></g></g><g class="shut"><path d="M39 75q9 7 18 0M63 75q9 7 18 0" fill="none" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/></g>
<path class="m1" d="M50 92q10 9 20 0" fill="none" stroke="#111110" stroke-width="4.500" stroke-linecap="round"/><g class="m2"><path d="M47 90h26q-1 16-13 16T47 90z" fill="#111110"/><path d="M53 101q7-6 14 0-3 5-7 5t-7-5z" fill="#E4472B"/></g><g fill="#E4472B" opacity=".45"><circle cx="36" cy="87" r="4.500"/><circle cx="84" cy="87" r="4.500"/></g></g></g></svg></button>`;
document.body.append(g);
const tip=g.querySelector('p'),pal=g.querySelector('.pal'),pup=g.querySelector('.pup');
const T={showcase:'Tap a website to open it. Swipe to see more.',home:'Pick up a photo and throw it!','what-we-do':'We do two big jobs. And the small ones too.','core-services':'Tap any service to read more.',social:'Drag the line. See the page change.',branding:'Tap the logo. It changes color!',industries:'Is your business here? I think so.','our-work':'These websites move. Watch them.','service-packages':'Pick a service. I will show three packages.','how-we-work':'Three steps. That is all.',questions:'Have a question? Tap one.',start:'Ready? Tell us your idea!',contact:'Fill this in. It becomes a WhatsApp message.',plans:'Most people look at Rise first. Take your time.','add-ons':'Tap to add. I will remember it.',projects:'Ten samples and two live websites.','brand-studio':'Swipe the logo cards!','social-studio':'We write, design and post.','ads-lab':'Move the line on this photo.','web-studio':'These are sample websites.','content-house':'Good photos make people hungry.','search-seo':'People search. They should find you.','food-launchpad':'Got a kitchen? Start here.'};
T.plans='Three ways to start. Pick one.';
const ACT=[['jump','Wheee!'],['spin','Round and round!'],['dance','I love this song!'],['wave','Hello there!'],['laugh','Ha ha, that tickles!'],['shake','No, no, not the belly!']];
let n=0,hideT,sleepT,said={},cur='';
const say=(t,menu,ms=4600)=>{tip.textContent=t;g.classList.toggle('menu',!!menu);g.classList.add('gtalk');clearTimeout(hideT);hideT=setTimeout(()=>g.classList.remove('gtalk','menu'),menu?9000:ms)};
const act=(c,ms=1100)=>{ACT.forEach(a=>pal.classList.remove(a[0]));void pal.offsetWidth;pal.classList.add(c);setTimeout(()=>pal.classList.remove(c),ms)};
const wake=()=>{pal.classList.remove('nap');clearTimeout(sleepT);sleepT=setTimeout(()=>{if(!g.isConnected)return;pal.classList.add('nap')},28000)};
pal.onclick=()=>{const was=pal.classList.contains('nap');wake();const a=ACT[n++%ACT.length];if(!calm)act(a[0]);say(was?'I was not sleeping!':a[1]+' Where shall we go?',true)};
g.querySelector('.bye').onclick=()=>{act('wave');setTimeout(()=>g.classList.add('hide'),700);try{sessionStorage.setItem('bb-guide','off')}catch(_){}};
if(!off){
 setTimeout(()=>{g.classList.remove('hide');if(!calm){pal.classList.add('walk');setTimeout(()=>{pal.classList.remove('walk');act('wave')},1300)}setTimeout(()=>{if(cur&&!said[cur]){said[cur]=1;say(T[cur])}else say('Hello! I am your guide. Tap me.')},1500)},1800);wake();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cur=e.target.id;g.classList.toggle('gup',cur==='showcase');if(g.classList.contains('hide'))return;if(T[cur]&&!said[cur]){said[cur]=1;wake();say(T[cur]);if(!calm)act(['wave','jump'][Object.keys(said).length%2])}}),{rootMargin:'-45% 0px -54% 0px'});
 document.querySelectorAll('section[id]').forEach(s=>io.observe(s));
 // eyes follow the pointer or the finger
 let q=0,ex=0,ey=0;addEventListener('pointermove',e=>{ex=e.clientX;ey=e.clientY;if(q||!g.isConnected)return;q=requestAnimationFrame(()=>{q=0;const r=pal.getBoundingClientRect(),dx=ex-r.left-r.width/2,dy=ey-r.top-r.height*.5,l=Math.hypot(dx,dy)||1,k=Math.min(1,l/90);pup.style.transform=`translate(${(dx/l*4*k).toFixed(1)}px,${(dy/l*4.6*k).toFixed(1)}px)`})},{passive:true});
}else g.remove();
}
