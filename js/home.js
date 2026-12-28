/* From local shop to real brand: one drawn stall that turns into a shop, for each design idea. */
{
const $=id=>document.getElementById(id);
if($('tale')){
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// what each business sells, drawn in a 40 x 40 box: a = main colour, b = second colour
const G={
fries:(a,b)=>`<path d="M11 4h4v18h-4zM17 1h4v20h-4zM23 5h4v17h-4zM28 8h3v14h-3z" fill="#ffc93c"/><path d="M7 17q13 6 26 0l-4 22H11z" fill="${a}"/>`,
kebab:(a,b)=>`<path d="M3 37 37 3" stroke="#8d8d86" stroke-width="2"/><path d="m9 25 6-6 6 6-6 6zM16 18l6-6 6 6-6 6zM23 11l6-6 6 6-6 6z" fill="${a}"/>`,
tea:(a,b)=>`<path d="M6 12h22v14q0 9-8 9h-6q-8 0-8-9z" fill="${a}"/><path d="M28 15h3q6 0 6 6t-6 6h-3" fill="none" stroke="${a}" stroke-width="3"/><path d="M12 8q-3-3 0-7M20 8q-3-3 0-7" stroke="${b}" stroke-width="2" fill="none"/>`,
cake:(a,b)=>`<path d="M9 22h22l-4 16H13z" fill="${b}"/><path d="M6 22q-1-9 9-10 5-9 11 0 9 1 8 10z" fill="${a}"/><circle cx="20" cy="6" r="4" fill="#e4472b"/>`,
kurta:(a,b)=>`<path d="M13 3q7 5 14 0l10 7-4 9-4-2 2 21H9l2-21-4 2-4-9z" fill="${a}"/><path d="M18 6h4v14h-4z" fill="${b}"/>`,
house:(a,b)=>`<path d="M3 19 20 4l17 15z" fill="${a}"/><path d="M7 19h26v18H7z" fill="${b}"/><path d="M17 26h7v11h-7z" fill="${a}"/>`,
cross:(a,b)=>`<rect x="3" y="3" width="34" height="34" rx="9" fill="${a}"/><path d="M17 10h6v7h7v6h-7v7h-6v-7h-7v-6h7z" fill="#fff"/>`,
book:(a,b)=>`<path d="M20 9Q12 3 3 6v27q9-3 17 3 8-6 17-3V6q-9-3-17 3z" fill="${a}"/><path d="M20 9v27M8 14l7 1M8 20l7 1M25 15l7-1M25 21l7-1" stroke="${b}" stroke-width="2.200"/>`,
gym:(a,b)=>`<path d="M1 14h6v12H1zM33 14h6v12h-6zM7 9h7v22H7zM26 9h7v22h-7zM14 17h12v6H14z" fill="${a}"/>`};
const K=[['fries','Small fries stall','fries'],['kebab','Small dhaba','khana'],['tea','Tea stall','chai'],['cake','Home bakery','cakes'],['kurta','Cloth stall','kapra'],['house','Property desk','plots'],['cross','Small clinic','clinic'],['book','Small school','school'],['gym','Small gym','gym']];
// name, business, wall, letters, accent, awning
const B=[['Crisp Cabin','#d5281f','#fff3d9','#ffc93c'],['Tandoor House','#2a211d','#fbeedd','#f3742b'],['Chai Corner','#8a4524','#fff6e8','#e9c48f'],['Sweet Crumb','#b83e60','#fff','#f9cfd8'],['Libaas Lane','#2f4a48','#f4ead8','#d9c7a8'],['Ghar Point','#10264a','#fff','#ffcf5c'],['CarePlus','#0f8f8a','#fff','#bfeae6'],['Bright Path','#1f55d6','#fff','#ffd43b'],['IronYard','#111310','#c8ff2e','#c8ff2e']];
const g=(k,x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})">${G[k](a,b)}</g>`;
const man=(x,y,c,s,bag,i)=>`<g class="man" style="--n:${i}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 34v20M6 34v20" stroke="#111" stroke-width="6" stroke-linecap="round"/><path d="M-13 40Q-13 10 0 10t13 30z" fill="${c}"/><circle cy="1" r="10" fill="#b98055"/><path d="M-10 0q0-11 10-11T10 0Q0-6-10 0z" fill="#1c1410"/>${bag?`<path d="M14 28h13l2 17H12z" fill="${bag}"/><path d="M17 28q0-7 3.500-7t3.500 7" fill="none" stroke="#111" stroke-width="2"/>`:''}</g></g>`;
const before=i=>{const [k,,word]=K[i];return `<svg viewBox="0 0 400 300" aria-hidden="true"><path d="M0 0h400v300H0z" fill="#cfcabd"/><path d="M0 60h60v120H0zM60 90h50v90H60zM320 40h80v140h-80z" fill="#bdb7a8"/><path d="M0 232h400v68H0z" fill="#a49c8b"/><path d="M-5 40q200 50 410 6M-5 58q210 40 410-4" stroke="#7d776a" stroke-width="2" fill="none"/>
<path d="M112 128h176v114H112z" fill="#86755d"/><path d="M112 150h176M112 172h176M112 194h176" stroke="#6f5f4a" stroke-width="2"/><path d="M126 150h148v44H126z" fill="#3b332a"/><path d="M104 194h192v12H104z" fill="#5f503d"/>
<path d="M92 132q12-34 34-38 74-14 150 2 22 6 32 36-40-12-70-4-40-10-76 0-34-8-70 4z" fill="#7b8783"/><path d="M150 96h30v18h-30z" fill="#9aa29b" transform="rotate(-4 165 105)"/><path d="M106 132v110M294 132v110" stroke="#5f503d" stroke-width="7"/>
<g class="bulb"><path d="M200 126v22" stroke="#222" stroke-width="2"/><circle cx="200" cy="154" r="7" fill="#ffe7a0"/></g><g opacity=".75">${g(k,142,158,.8,'#8b8375','#b7af9f')}</g>
<g transform="rotate(-5 200 226)"><path d="M156 210h88v30h-88z" fill="#c8a878"/><text x="200" y="231" text-anchor="middle" font-family="Newsreader,serif" font-style="italic" font-size="22" fill="#4a3a26">${word}</text></g>
<path d="M312 220h26l-3 24h-20z" fill="#6f7f8a"/><path d="M60 236h34v8H60zM66 244v14M88 244v14" stroke="#5f503d" stroke-width="5" fill="#5f503d"/></svg>`};
const after=i=>{const [k]=K[i],[n,w,l,a]=B[i],big=n.length>11?27:31;let aw='';for(let j=0;j<8;j++)aw+=`<path d="M${52+j*37} 112h37v20q0 14-18.500 14T${52+j*37} 132z" fill="${j%2?'#fff':a}"/>`;
return `<svg viewBox="0 0 400 300" aria-hidden="true"><path d="M0 0h400v300H0z" fill="${a}" opacity=".34"/><circle cx="346" cy="48" r="24" fill="#FFD60A"/><path d="M0 110h44v130H0zM356 96h44v144h-44z" fill="${w}" opacity=".16"/><path d="M0 240h400v60H0z" fill="#efe9dc"/><path d="M0 268h400" stroke="#d9d1bf" stroke-width="3" stroke-dasharray="26 18"/>
<path class="bwall" d="M56 60h288v184H56z" fill="${w}"/><g class="sgn"><rect x="44" y="28" width="312" height="66" rx="14" fill="${w}" stroke="${a}" stroke-width="5"/>${g(k,62,42,.95,a==='#fff'?l:a,l)}<text x="214" y="${big>30?72:71}" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="800" font-size="${big}" fill="${l}">${n}</text></g>
<g class="awn">${aw}</g><rect x="76" y="158" width="150" height="66" rx="8" fill="#fff"/><g class="itm">${g(k,86,168,1.1,w,a)}${g(k,132,168,1.1,w,a)}${g(k,178,168,1.1,w,a)}</g><path d="M66 224h170v12H66z" fill="${a}"/><rect x="250" y="156" width="70" height="88" rx="8" fill="#fff3c4"/><path d="M285 156v88" stroke="${w}" stroke-width="4"/><circle cx="278" cy="202" r="3" fill="${w}"/><circle cx="292" cy="202" r="3" fill="${w}"/>
${man(250,222,'#e4472b',.92,a,0)}${man(110,232,'#1f7a4d',.96,w,1)}${man(166,236,'#1b45b4',.92,'',2)}
<g class="phn"><rect x="310" y="152" width="78" height="140" rx="14" fill="#111"/><rect x="316" y="159" width="66" height="126" rx="9" fill="#fff"/><path d="M316 168q0-9 9-9h48q9 0 9 9v48h-66z" fill="${w}"/>${g(k,331,170,.9,a,l)}<path d="M323 226h52M323 236h34" stroke="#cfcabd" stroke-width="5" stroke-linecap="round"/><rect x="323" y="250" width="52" height="22" rx="11" fill="#FFD60A"/><text x="349" y="265" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="800" font-size="12" fill="#111">Order</text></g></svg>`};
const box=$('pickb'),tale=$('tale');
box.innerHTML=K.map(([k],i)=>`<button type="button" aria-pressed="false"><svg viewBox="-4 -4 48 48" aria-hidden="true">${G[k](B[i][1],B[i][3])}</svg><span>${['Fries','Food','Chai','Bakery','Clothes','Property','Clinic','School','Gym'][i]}</span></button>`).join('');
const bs=[...box.children];let at=-1,used=false,seen=false,last=0;
const pick=i=>{at=i;last=performance.now();bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('sc1').innerHTML=before(i);$('sc3').innerHTML=after(i);$('tx1').textContent=K[i][1];$('tx3').textContent=B[i][0];
 if(!calm){tale.classList.remove('run3');void tale.offsetWidth;tale.classList.add('run3')}
 const b=bs[i];if(box.scrollWidth>box.clientWidth)box.scrollTo({left:b.offsetLeft-box.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'})};
bs.forEach((b,i)=>b.onclick=()=>{used=true;pick(i)});pick(0);
if(!calm){new IntersectionObserver(e=>{const s=e[e.length-1].isIntersecting;if(s&&!seen&&!used)pick(at);seen=s},{threshold:.35}).observe(tale);
 const t=setInterval(()=>{if(!tale.isConnected)return clearInterval(t);if(seen&&!used&&!document.hidden&&performance.now()-last>5600)pick((at+1)%K.length)},700)}
new IntersectionObserver((e,o)=>{if(e[e.length-1].isIntersecting){$('month').classList.add('up');o.disconnect()}},{threshold:.35}).observe($('month'));
}
}
