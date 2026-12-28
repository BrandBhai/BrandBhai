/* Curved website showcase: nine sample websites on a 3D shelf. No libraries. */
{
const stage=document.getElementById('shelf');
if(stage){
const $=(q,r=document)=>r.querySelector(q),WA='923452657571';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* ---- the nine websites ---- */
const fry=(x,h,d,r)=>`<i class="fry" style="left:${x}%;height:${h}%;--d:${d}s;--r:${r}deg"></i>`;
const steam='<span class="steam"><i></i><i></i><i></i></span>';
const cake=(a,b)=>`<svg viewBox="0 0 100 90"><path d="M10 50h80v24a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="${a}"/><path d="M10 50c0-16 18-22 40-22s40 6 40 22c0 8-8 8-10 2-3 10-12 10-15 0-3 8-12 8-15 0-3 12-12 12-15 0-3 7-10 7-13 0-3 7-12 6-12-2z" fill="${b}"/><circle cx="50" cy="20" r="9" fill="#d3203f"/></svg>`;
const kurta=(a,b)=>`<svg viewBox="0 0 100 170" preserveAspectRatio="xMidYMax meet"><circle cx="50" cy="20" r="12" fill="#c99a76"/><path d="M38 14q12-16 24 0l4 26H34z" fill="#2b1d17"/><circle cx="50" cy="21" r="10" fill="#d8ab86"/><path d="M36 36q14 9 28 0l20 10 8 54-13 3-6-34 9 62H18l9-62-6 34-13-3 8-54z" fill="${a}"/><path d="M45 39h10v44H45z" fill="${b}"/><path d="M20 122h60l1 9H19z" fill="${b}"/><path d="M32 131h14v39H32zM54 131h14v39H54z" fill="${b}"/></svg>`;
const home=(c,r)=>`<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#bfdcf3"/><path d="M0 66h120v14H0z" fill="#7fae6b"/><path d="M22 28h54v40H22z" fill="${c}"/><path d="M62 38h40v30H62z" fill="#fff"/><path d="M16 24h66v6H16zM58 34h50v5H58z" fill="${r}"/><path d="M30 38h16v12H30zM70 46h12v22H70zM88 46h9v9h-9z" fill="#35506b"/></svg>`;
const tower=(n,c,o)=>{let s='',x=0,k=n*7;while(x<1000){k=(k*37+11)%97;const w=44+k%50,h=60+(k*13)%150;s+=`<path d="M${x} ${260-h}h${w}v${h}H${x}z"/>`;for(let y=260-h+14;y<246;y+=22)s+=`<path d="M${x+10} ${y}h8v9h-8zM${x+w-18} ${y}h8v9h-8z" fill="#ffd98a" opacity="${(y+x)%3?0.15:.8}"/>`;x+=w+6}return `<svg class="sky" style="--o:${o}" viewBox="0 0 1000 260" preserveAspectRatio="none" fill="${c}">${s}</svg>`};
const S=[
{n:'Crisp Cabin',c:'Fries stall',bg:'#d5281f',ink:'#fff3d9',ac:'#ffc93c',on:'#3a0d08',nav:['Menu','Sauces','Find us'],h:'Fries that stay crisp.',l:'Cut fresh. Fried twice. Ready in minutes.',b:'Order now',cards:['Classic','Loaded','Family box'],d:'A bold one-page menu for a small fries stall.',
 art:`<div class="fries">${[[14,70,0,-9],[23,84,.15,-4],[32,76,.3,3],[40,94,.1,-2],[49,82,.4,4],[57,96,.2,-3],[65,78,.35,5],[73,88,.05,2],[80,70,.25,9]].map(a=>fry(...a)).join('')}<b class="fbox"><em>CC</em></b><u class="ptag" style="--d:.2s;left:-4%;top:16%">Rs 250</u><u class="ptag" style="--d:.5s;right:-6%;top:36%">Rs 350</u></div>`,
 g:'People walking past should know the menu before they reach the counter.',w:'One fast page with a large menu, clear prices and an order button that opens WhatsApp.',f:['Menu with prices','Order on WhatsApp','Map and opening hours','Easy to update']},
{n:'Tandoor House',c:'Restaurant',bg:'#1d1a18',ink:'#fbeedd',ac:'#f3742b',on:'#1d1a18',nav:['Menu','Book a table','Location'],h:'Straight from the tandoor.',l:'Family dining, late into the night.',b:'Book a table',cards:['Karahi','Seekh kebab','Garlic naan'],d:'A warm restaurant website with table booking.',
 art:`<div class="oven">${steam}<b class="mouth"><i></i><i></i><i></i><i></i></b></div><div class="mcs"><span style="--d:0s">Chicken karahi<i>Rs 1,800</i></span><span style="--d:.25s">Seekh kebab<i>Rs 700</i></span><span style="--d:.5s">Garlic naan<i>Rs 90</i></span></div>`,
 g:'Families should be able to see the food, pick a time and book in one visit.',w:'A dark, warm website with a photo menu, table booking and directions.',f:['Photo menu','Table booking','Family and event page','Google Maps link']},
{n:'Chai Corner',c:'Cafe',bg:'#eadbc4',ink:'#43271a',ac:'#a4552b',on:'#fff6e8',nav:['Chai','Snacks','Visit'],h:'One more cup?',l:'Karak chai, fresh snacks and a seat by the window.',b:'See the menu',cards:['Karak','Kashmiri','Bun maska'],d:'A calm cafe website that makes people want to visit.',
 art:`<div class="cup">${steam}<b><i class="tea"></i></b><em></em><u></u></div>`,
 g:'Turn people scrolling at home into people sitting at a table.',w:'A calm page with the menu, the mood of the place and today\u2019s timings.',f:['Menu page','Photo gallery','Opening hours','Instagram posts']},
{n:'Sweet Crumb',c:'Bakery',bg:'#f9cfd8',ink:'#4a2118',ac:'#4a2118',on:'#ffe9ee',nav:['Cakes','Custom order','Delivery'],h:'Cake for every good day.',l:'Order a day early. We bake it fresh.',b:'Order a cake',cards:['Birthday','Wedding','Cupcakes'],d:'A bakery store with custom cake orders.',
 art:`<div class="ring3"><div class="ring">${[['#fff0d8','#e8748f'],['#7a4030','#3f1b12'],['#ffe28a','#fff8ea'],['#f6a9bb','#fff'],['#c98a5b','#5e2c1d']].map((k,i)=>`<span style="--a:${i*72}deg">${cake(...k)}</span>`).join('')}</div></div>`,
 g:'Take cake orders with the size, flavour and date already written down.',w:'A small online store with a custom cake form that ends in WhatsApp.',f:['Cake gallery','Custom order form','Delivery areas','Cash on delivery']},
{n:'Libaas Lane',c:'Clothing store',bg:'#d9c7a8',ink:'#141210',ac:'#141210',on:'#f4ead8',nav:['New in','Lawn','Formal'],h:'The new season.',l:'Printed lawn and formal wear. Delivered to your door.',b:'Shop now',cards:['Indigo suit','Rose lawn','Olive formal'],d:'An online clothing store with a magazine feel.',
 art:`<div class="wipe"><span style="background:#b4472f">${kurta('#f0dfc2','#7b2a1b')}</span><span style="background:#2f4a48;--d:3s">${kurta('#d98f9f','#5b2130')}</span><span style="background:#caa24a;--d:6s">${kurta('#25324f','#e6d2a2')}</span></div>`,
 g:'Show new clothes the day they arrive and make buying them easy.',w:'A Shopify store with large pictures, sizes, stock and cash on delivery.',f:['Product pages with sizes','Cash on delivery','Sale banners','Order tracking message']},
{n:'Ghar Point',c:'Real estate',bg:'#10264a',ink:'#fff',ac:'#ffcf5c',on:'#10264a',nav:['Buy','Rent','Sell'],h:'Find your next ghar.',l:'Houses, flats and plots across the city.',b:'Search homes',cards:['5 bed house','City flat','Corner plot'],d:'Property listings with search and visit booking.',
 art:`<div class="city">${tower(3,'#1f3d70',1)}${tower(5,'#2f5596',2)}</div><div class="flips">${[['#e9dcc4','#8c4a32'],['#d7e3ea','#2c4762'],['#f2e6d4','#4d6a4c']].map((k,i)=>`<span style="--d:${i*.5}s"><b>${home(...k)}</b><b class="bk">Book a visit</b></span>`).join('')}</div>`,
 g:'Help buyers find the right home without ten phone calls.',w:'A listing website with search, photos and a button to book a visit.',f:['Search by area and size','Photo listings','Book a visit','Agent contact']},
{n:'CarePlus',c:'Clinic',bg:'#e6f6f4',ink:'#0c3f40',ac:'#0f8f8a',on:'#fff',nav:['Doctors','Timings','Contact'],h:'Your doctor, on time.',l:'Pick a doctor, pick a time, and come in.',b:'Book a visit',cards:['General','Children','Dental'],d:'A clinic website with simple booking.',
 art:`<div class="care"><svg viewBox="0 0 420 120"><path class="beat" d="M0 66h90l14-22 16 44 20-80 22 104 18-58 12 12h228" fill="none" stroke="#0f8f8a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="100"/></svg><ol><li style="--d:0s">Doctor<i></i></li><li style="--d:.7s">Day<i></i></li><li style="--d:1.4s">Time<i></i></li></ol></div>`,
 g:'Fewer phone calls at the desk, and patients who know when to come.',w:'A clear website with doctor pages, timings and a three-step booking.',f:['Doctor profiles','Three-step booking','Timings and location','Emergency number']},
{n:'Bright Path',c:'School',bg:'#1f55d6',ink:'#fff',ac:'#ffd43b',on:'#15306f',nav:['Classes','Admissions','Events'],h:'Where bright days begin.',l:'Playgroup to Grade 8. Admissions are open.',b:'Apply now',cards:['Playgroup','Primary','Middle'],d:'A cheerful school website with admissions.',
 art:`<div class="deck">${[['#ff7a59','A'],['#ffd43b','B'],['#3ecf8e','C'],['#fff','1'],['#c79bff','2']].map(([k,t],i)=>`<span style="background:${k};--i:${i-2}"><b>${t}</b><i></i><i></i></span>`).join('')}</div>`,
 g:'Answer every parent question before they visit the campus.',w:'A bright website with classes, fees on request, events and an admission form.',f:['Admission form','Class pages','Events calendar','Photo gallery']},
{n:'IronYard',c:'Gym',bg:'#0d0e0c',ink:'#fff',ac:'#c8ff2e',on:'#0d0e0c',nav:['Classes','Trainers','Join'],h:'Lift. Rest. Repeat.',l:'Open early. Open late.',b:'Join today',cards:['Strength','Boxing','Cardio'],d:'A loud gym website that gets people to join.',
 art:`<div class="mq"><b>IRONYARD IRONYARD IRONYARD IRONYARD </b></div><div class="bars">${[46,72,58,90,66,100].map((h,i)=>`<i style="height:${h}%;--d:${i*.12}s"></i>`).join('')}</div>`,
 g:'Get people from thinking about it to their first class.',w:'A high-energy website with a class timetable and a join form.',f:['Class timetable','Trainer pages','Trial class form','Membership plans']}];
const N=S.length,ALL=N*4,HALF=ALL/2;
const mock=(i,cls='')=>{const p=S[i],tall=/tall/.test(cls);return `<div class="mk mk${i+1} ${cls}" style="--b:${p.bg};--i:${p.ink};--a:${p.ac};--o:${p.on}"><div class="mbar"><i></i><i></i><i></i><span>${p.n.toLowerCase().replace(' ','')}.example</span></div><div class="mnav"><b>${p.n}</b>${p.nav.map(x=>`<span>${x}</span>`).join('')}<em></em></div><div class="mhero"><div class="mt"><strong>${p.h}</strong><p>${p.l}</p><u>${p.b}</u></div><div class="mart">${p.art}</div></div><div class="mcards">${p.cards.map((c,k)=>`<div style="--k:${k}"><i></i><b>${c}</b></div>`).join('')}</div>${tall?`<div class="msec"><strong>${p.l}</strong></div><div class="mlist">${p.f.map(x=>`<p>${x}<i></i></p>`).join('')}</div><div class="mart two">${p.art}</div><div class="mend"><strong>${p.b}</strong><span>${p.n}</span></div>`:''}</div>`};
/* ---- build the shelf ---- */
const it=[],sites=S.map((_,i)=>{const d=document.createElement('div');d.className='fit';d.innerHTML=mock(i);return d});
for(let v=0;v<ALL;v++){const p=S[v%N],e=document.createElement('div');e.className='it';e.dataset.v=v;e.innerHTML=`<div class="edge" style="background:${p.bg};color:${p.ink}"><i style="background:${p.ac}"></i><span>${p.n}</span><s></s></div><div class="scr" style="background:${p.bg}"><s></s></div>`;stage.append(e);
 it.push({e,ed:e.children[0],sc:e.children[1],s1:e.querySelector('.edge s'),s2:e.querySelector('.scr s'),lift:0,on:null,hid:null})}
const cap=$('#capt'),rail=$('#rail'),dot=$('#raildot');
rail.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{touch();const c=mod(Math.round(T),N);let d=mod(i-c,N);if(d>N/2)d-=N;T=Math.round(T)+d});
const mod=(a,n)=>((a%n)+n)%n,rel=(v,s)=>mod(v-s+HALF,ALL)-HALF,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),smooth=t=>t*t*(3-2*t);
let H,d,ws,gap,U,XS,phone,vw,P=1400;
const size=()=>{const w=stage.clientWidth,h=Math.max(innerHeight,640);phone=w<=767;vw=stage.closest('section').clientWidth;const box=stage.closest('section'),q=e=>box.querySelector(e),top=q('.intro').offsetTop+q('.intro').offsetHeight,room=q('.under').offsetTop-top;
 /* the website stands in the free space between the headline and its name, so the name is never in the shadow */
 H=Math.max(120,Math.min(room-(phone?46:58),phone?w*.62:w*.28,h*.42));box.style.setProperty('--c',(top+(room-(phone?26:34))/2)+'px');box.style.setProperty('--fh',(H*.52+4)+'px');
 if(phone){d=H*.56;ws=H*.12;gap=H*.04;U=H*1.05}else{d=H*1.5;ws=H*.16;gap=H*.04;U=H*1.6}
 XS=[0];for(let u=0;u<3*U;u+=2)XS.push(XS[XS.length-1]+2/(1+Math.pow(u/U,1.6)));
 stage.style.setProperty('--H',H+'px');stage.style.setProperty('--d',d+'px');stage.style.setProperty('--ws',ws+'px');stage.style.setProperty('--fit',phone?d/360:d/960);
 sites.forEach(x=>x.firstChild.classList.toggle('ph',phone));dirty=true};
const scl=u=>1/(1+Math.pow(Math.abs(u)/U,1.6)),xsc=u=>{const q=Math.min(Math.abs(u)/2,XS.length-2),k=q|0;return Math.sign(u)*(XS[k]+(XS[k+1]-XS[k])*(q-k))};
const B=r=>Math.abs(r)<1?(r+Math.sin(Math.PI*r)/Math.PI)/2:Math.sign(r)*.5,F=r=>r*(ws+gap)+(d-ws+1.4*gap)*B(r);
let s=N,T=N,act=-1,seen=true,raf=0,last=0,used=false,dirty=true,hov=-1,tx=0,ty=0,gx=0,gy=0,open=false,drag=null,moved=false;
const touch=()=>{used=true;kick()};
/* ---- one loop for everything ---- */
const frame=t=>{raf=0;if(!stage.isConnected)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;
 if(calm)s=T;else s+=(T-s)*(1-Math.exp(-(drag&&moved?18:5.2)*dt));if(Math.abs(T-s)<.0004)s=T;
 if(!drag&&Math.abs(s-N*2)>N*1.5){const k=Math.round((s-N*2)/N)*N;/* same website, other copy */s-=k;T-=k}
 const settled=Math.abs(T-s)<.02;gx+=((settled?tx:0)-gx)*(1-Math.exp(-7*dt));gy+=((settled?ty:0)-gy)*(1-Math.exp(-7*dt));
 let busy=s!==T||Math.abs((settled?tx:0)-gx)>.02||Math.abs((settled?ty:0)-gy)>.02;
 for(let v=0;v<ALL;v++){const q=it[v],r=rel(v,s),u=F(r),hide=Math.abs(u)>U*1.95||Math.abs(xsc(u))>vw/2+H*.3;if(q.hid!==hide){q.hid=hide;q.e.style.display=hide?'none':''}if(hide)continue;
  const o=smooth(Math.max(0,1-Math.abs(r))),want=v===hov&&Math.abs(r)>.5?1:0;q.lift+=(want-q.lift)*(1-Math.exp(-12*dt));if(Math.abs(want-q.lift)>.005)busy=true;else q.lift=want;
  const sc=scl(u),k=1/sc,z=P*(1-k)+o*H*.1,x=xsc(u)*k,y=(H*.5*(1-sc)*.42+o*H*.012-q.lift*H*.05)*k,ry=Math.sign(u)*Math.min(1,Math.abs(u)/U)*26*(1-o)-90*o+gx*o;
  q.e.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateX(${(gy*o).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;{const n=Math.round(3000+z);if(q.zi!==n)q.e.style.zIndex=q.zi=n}
  const near=Math.abs(r)<1.2;if(near&&q.sc.firstChild!==sites[v%N])q.sc.prepend(sites[v%N]);
  const e1=Math.round(Math.min(.6,o*.55+(1-sc)*.32)*40)/40,e2=Math.round((1-o)*.82*40)/40;if(q.e1!==e1)q.s1.style.opacity=q.e1=e1;if(q.e2!==e2)q.s2.style.opacity=q.e2=e2}
 const a=mod(Math.round(s),N);if(a!==act)change(a);
 dirty=false;if((busy||drag)&&seen&&!open)raf=requestAnimationFrame(frame)};
const kick=()=>{if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(frame)}};
const change=a=>{const dir=act<0?0:(mod(a-act,N)<=N/2?1:-1);act=a;const p=S[a];
 sites.forEach((x,i)=>x.firstChild.classList.toggle('play',i===a&&!calm));
 const old=cap.querySelector('.in');const nw=document.createElement('div');nw.className='in';nw.innerHTML=`<h2>${p.n}</h2><p class="cat"><i></i>Website for a ${p.c==='Real estate'?'property dealer':p.c.toLowerCase()}</p><p>${p.d}</p>`;cap.append(nw);
 if(old){old.classList.replace('in','out');if(dir&&!calm){const o={duration:650,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'};old.animate([{transform:'none'},{transform:`translate3d(${-dir*105}%,0,0)`}],o).onfinish=()=>old.remove();nw.animate([{transform:`translate3d(${dir*105}%,0,0)`},{transform:'none'}],o)}else old.remove()}
 const bs=rail.querySelectorAll('button');bs.forEach((b,i)=>b.setAttribute('aria-current',i===a));const b=bs[a];dot.style.transform=`translate3d(${b.offsetLeft+b.offsetWidth/2-6}px,0,0)`};
const go=n=>{T=Math.round(T)+n;touch()};
$('#prevS').onclick=()=>go(-1);$('#nextS').onclick=()=>go(1);$('#viewS').onclick=()=>{touch();show()};
/* ---- pointer ---- */
const area=$('#showcase');
area.addEventListener('pointerdown',e=>{if(e.button||open||e.target.closest('button,a'))return;drag={x:e.clientX,T,at:e.target.closest('.it')};moved=false});
addEventListener('pointermove',e=>{if(!stage.isConnected||open)return;
 if(fine){const r=area.getBoundingClientRect();if(e.clientY<r.bottom){const n=clamp((e.clientX-r.left)/r.width*2-1,-1,1),m=clamp((e.clientY-r.top)/r.height*2-1,-1,1);if(!calm){tx=n*8;ty=-m*5}const c=e.target.closest&&e.target.closest('.it');hov=c?+c.dataset.v:-1;cursor(e,c);kick()}}
 if(drag){const x=e.clientX-drag.x;if(!moved&&Math.abs(x)>5){moved=true;area.classList.add('drag');touch()}if(moved){T=drag.T-x/(ws+gap)*(phone?.55:1);kick()}}});
const up=e=>{if(!drag)return;const g=drag;drag=null;area.classList.remove('drag');if(moved){T=Math.round(T);kick();return}
 if(e.type!=='pointerup'||!g.at)return;const r=Math.round(rel(+g.at.dataset.v,s));touch();if(r===0)show();else{T=Math.round(s)+r;kick()}};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
let wt;area.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||open)return;e.preventDefault();T+=e.deltaX/(ws+gap)*.35;touch();clearTimeout(wt);wt=setTimeout(()=>{T=Math.round(T);kick()},160)},{passive:false});
addEventListener('keydown',e=>{if(!stage.isConnected)return;if(open){if(e.key==='Escape')hide();return}if(!seen||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const r=area.getBoundingClientRect();if(r.bottom<innerHeight*.5)return;if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1);else if(e.key==='Enter'&&(e.target===document.body||e.target===area)){touch();show()}});
const cur=$('#cur');let cs=1;const cursor=(e,c)=>{if(!cur)return;const inA=area.contains(e.target)&&!e.target.closest('button,a');cur.classList.toggle('on',inA);cur.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;cur.classList.toggle('big',!!c&&mod(+c.dataset.v,N)===act&&Math.abs(rel(+c.dataset.v,s))<.5)};
addEventListener('scroll',()=>cur&&cur.classList.remove('on'),{passive:true});
if(!calm)setInterval(()=>{if(!used&&seen&&!open&&!document.hidden&&stage.isConnected){T=Math.round(T)+1;kick()}},5000);
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;area.classList.toggle('off',!seen);kick()}).observe(area);
/* ---- case study ---- */
const sheet=$('#sheet');let from='',back=null;
/* the phone's back button closes the project, not the website */
let closing=false;addEventListener('popstate',()=>{if(open&&stage.isConnected)hide(true)});
const show=()=>{if(open)return;const p=S[act],c=it.findIndex((q,v)=>Math.abs(rel(v,s))<.5),r=it[c].sc.getBoundingClientRect();open=true;back=document.activeElement;try{history.pushState({bbs:1},'')}catch(_){}
 from=`inset(${Math.max(0,r.top)}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px round 14px)`;
 const msg=encodeURIComponent(`Hello BrandBhai! I want a website like the ${p.n} design (${p.c}).`);
 sheet.innerHTML=`<button class="x" type="button" aria-label="Close">Close</button><div class="cs"><div class="ct"><p class="cat"><i></i>Design idea by BrandBhai</p><h2 id="csn">${p.n}</h2><h3>The goal</h3><p>${p.g}</p><h3>What we would build</h3><p>${p.w}</p><h3>Features</h3><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="vb" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">Get a website like this</a></div><div class="cv"><div class="ink"><div class="win"><div class="roll">${mock(act,'tall play')}</div></div></div><div class="pw"><div class="roll">${mock(act,'ph tall play')}</div></div></div></div>`;
 sheet.hidden=false;document.documentElement.style.overflow='hidden';const w=sheet.querySelector('.win'),pw=sheet.querySelector('.pw');w.style.setProperty('--fit',w.clientWidth/960);pw.style.setProperty('--fit',pw.clientWidth/360);
 [w,pw].forEach((b,i)=>{const m=b.querySelector('.mk'),f=b.clientWidth/(i?360:960),dist=m.offsetHeight*f-b.clientHeight;if(!calm&&dist>10)b.querySelector('.roll').animate([{transform:'none',offset:0},{transform:'none',offset:.12},{transform:`translate3d(0,${-dist}px,0)`,offset:.9},{transform:`translate3d(0,${-dist}px,0)`,offset:1}],{duration:14000+i*2500,iterations:1/0,direction:'alternate',easing:'cubic-bezier(.45,0,.55,1)'})});
 sheet.querySelector('.x').onclick=hide;sheet.querySelector('.x').focus({preventScroll:true});cur&&cur.classList.remove('on');
 if(!calm){sheet.animate([{clipPath:from},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:1050,easing:'cubic-bezier(.76,0,.18,1)'});ink(sheet.querySelector('.ink'));
  sheet.querySelectorAll('.ct>*').forEach((e,i)=>e.animate([{clipPath:'inset(0 0 100% 0)',transform:'translate3d(0,30px,0)'},{clipPath:'inset(-10% -10% -10% 0)',transform:'none'}],{duration:700,delay:520+i*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))}};
/* seven growing circles with rough edges, like spreading ink */
const ink=e=>{const g=document.getElementById('inkg'),box=e.getBoundingClientRect(),W=e.clientWidth,Hh=e.clientHeight;const pts=[[.5,.45,.75],[.2,.25,.5],[.82,.2,.5],[.15,.75,.55],[.85,.8,.55],[.5,.08,.45],[.5,.95,.5]],R=Math.hypot(W,Hh);
 g.innerHTML='';const cs=pts.map(([x,y,r])=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',x*W);c.setAttribute('cy',y*Hh);c.setAttribute('r',0);g.append(c);return[c,r*R]});if(phone)g.removeAttribute('filter');else g.setAttribute('filter','url(#inkf)');
 e.style.mask=e.style.webkitMask='url(#inkm)';const t0=performance.now()+420;const f=t=>{if(!open){e.style.mask=e.style.webkitMask='';return}const p=(t-t0)/1300;cs.forEach(([c,r],i)=>{const q=clamp((p-i*.06)/.64,0,1);c.setAttribute('r',r*(1-Math.pow(1-q,3)))});if(p<1.05)requestAnimationFrame(f);else e.style.mask=e.style.webkitMask=''};requestAnimationFrame(f)};
const hide=fromBack=>{if(!open||closing)return;closing=true;if(fromBack!==true)try{if(history.state&&history.state.bbs)history.back()}catch(_){}const end=()=>{sheet.hidden=true;sheet.innerHTML='';document.documentElement.style.overflow='';open=closing=false;back&&back.focus&&back.focus({preventScroll:true});kick()};if(calm)return end();sheet.scrollTop=0;sheet.animate([{clipPath:'inset(0px 0px 0px 0px round 0px)'},{clipPath:from}],{duration:850,easing:'cubic-bezier(.76,0,.18,1)',fill:'forwards'}).onfinish=function(){end();this.cancel()}};
size();let rz;addEventListener('resize',()=>{if(!stage.isConnected)return;clearTimeout(rz);rz=setTimeout(()=>{if(stage.clientWidth!==vw||!phone){size();act>=0&&change2();kick()}},120)});
const change2=()=>{const b=rail.querySelectorAll('button')[act];dot.style.transform=`translate3d(${b.offsetLeft+b.offsetWidth/2-6}px,0,0)`};
frame(performance.now());if(document.fonts)document.fonts.ready.then(()=>{if(stage.isConnected){size();kick()}});window.bbShelf={go,show,open:i=>{touch();let d=mod(i-mod(Math.round(s),N),N);if(d>N/2)d-=N;T=s=Math.round(s)+d;frame(performance.now());show()},names:S.map(p=>[p.n,p.c,p.bg,p.ink,p.ac])};
}
}
