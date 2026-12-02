const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');
const money=n=>'$'+n.toLocaleString('en-US');
const W=id=>WATCHES.find(w=>w.id===id);
let cmp=JSON.parse(localStorage.getItem('hz-cmp')||'[]');
const saveCmp=()=>{localStorage.setItem('hz-cmp',JSON.stringify(cmp));$('#cmpCount').textContent=cmp.length};
const wph=(w,extra={})=>`<img src="assets/images/watches/${w.id}.webp" alt="${w.name} watch" loading="lazy" decoding="async" width="800" height="1000">`;
const wsvg0=(w,extra={})=>watchSVG(Object.assign({dial:w.dial,strap:w.strap,caseCol:w.caseCol,hands:w.hands,band:/bracelet|mesh/i.test(w.strapName)?(/mesh/i.test(w.strapName)?'mesh':'bracelet'):'leather',skeleton:w.id==='skeleton-grand',brandName:w.brand.toUpperCase(),label:w.name,live:true,time:[10,10]},extra));
const wsvg=wph;
function card(w){return `<a class="wcard" href="#/watch/${w.id}"><div class="wimg">${wsvg(w)}</div><div class="wmeta"><small>${BRANDS[w.brand].name} · ${w.coll}</small><h3>${w.name}</h3><span>${money(w.price)}</span></div></a>`}
function tick(){const n=new Date(),s=n.getSeconds();
  $$('g.live').forEach(g=>{const h=((n.getHours()%12)+n.getMinutes()/60)*30,m=n.getMinutes()*6+s/10;
    g.querySelector('.hh').setAttribute('transform',`rotate(${h} 200 300)`);g.querySelector('.mh').setAttribute('transform',`rotate(${m} 200 300)`)})}
setInterval(tick,1000);

const routes={
home(){
  const hero=W('skeleton-grand'),feat=WATCHES.filter(w=>['regent-ivory','altimar-200','corsa-gt','fjord-slim']&&true);
  return `<section class="hero"><div class="hero-bg" style="background-image:url(assets/images/hero/hero.webp)"></div><div class="hero-txt"><small class="eyebrow">Est. 1858 · Geneva · Le Locle · Copenhagen</small>
  <h1>The Art<br>of Time</h1><p>Three maisons, nine timepieces, and the stories inside them. A watch is a small machine that somebody once believed in.</p>
  <div class="cta"><a class="btn" href="#/collections">Explore the collections</a><a class="btn ghost" href="#/watch/skeleton-grand">Begin the journey</a></div></div>
  </section>
  <section class="marq"><div><span>SWISS LUXURY</span><span>HERITAGE</span><span>CRAFTSMANSHIP</span><span>MECHANICAL</span><span>AUTOMATIC</span><span>QUARTZ</span><span>SWISS LUXURY</span><span>HERITAGE</span><span>CRAFTSMANSHIP</span><span>MECHANICAL</span><span>AUTOMATIC</span><span>QUARTZ</span></div></section>
  <section class="sec"><div class="sec-h"><small class="eyebrow">Featured Collections</small><h2>Four ways to wear time</h2></div>
  <div class="coll-grid">${[['Regent','valcourt','Dress'],['Skeleton','valcourt','Complication'],['Altimar','aurelian','Diver'],['Fjord','nordhavn','Minimal']].map(([c,b,s],i)=>{const w=WATCHES.find(x=>x.coll===c);return `<a class="coll c${i}" href="#/collections?coll=${c}"><div class="wimg">${wsvg(w)}</div><div><small>${BRANDS[b].name}</small><h3>${c}</h3><span>${s}</span></div></a>`}).join('')}</div></section>
  <section class="sec"><div class="sec-h"><small class="eyebrow">Iconic Timepieces</small><h2>Pieces that earned their reputation</h2></div>
  <div class="icons">${['regent-ivory','altimar-deep','corsa-gt'].map(id=>{const w=W(id);return `<a class="icon-row" href="#/watch/${id}"><div class="wimg">${wsvg(w)}</div><div><small>${BRANDS[w.brand].name} · ${w.size} mm · ${w.movement}</small><h3>${w.name}</h3><p>${w.story}</p><span class="link">Open the journey →</span></div></a>`}).join('')}</div></section>
  <section class="sec split"><div><small class="eyebrow">Brand Heritage</small><h2>163 years in one room</h2><p>From a Geneva workshop above a bookbinder to a Copenhagen studio drawing twelve markers, each maison answers the same question differently: what should time look like?</p><a class="btn ghost" href="#/brands">Read the brand stories</a></div>
  <div><img class="side" src="assets/images/craft/boutique.webp" alt="Watches on display" loading="lazy" width="1000" height="1176"><div class="timeline">${[[1858,'Valcourt founded'],[1921,'Aurelian & Co. founded'],[1974,'Nordhavn founded'],[2019,'Skeleton Grand']].map(([y,t])=>`<div><b>${y}</b><span>${t}</span></div>`).join('')}</div></div></section>
  <section class="sec craft"><small class="eyebrow">Craftsmanship</small><h2>Four hundred hours. One watch.</h2>
  <img class="band" src="assets/images/craft/watchmaker.webp" alt="A watchmaker at work on a movement" loading="lazy" width="1400" height="538">
  <div class="steps4">${[['Cut','Cases are milled from a solid block.'],['Finish','Surfaces are grained, then polished by hand.'],['Assemble','Movements are built, disassembled and built again.'],['Regulate','Each watch is tested in six positions over a week.']].map(([a,b],i)=>`<div><i>0${i+1}</i><h4>${a}</h4><p>${b}</p></div>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><small class="eyebrow">New Arrivals</small><h2>Just in</h2></div><div class="grid">${['fjord-solar','altimar-deep','skeleton-grand'].map(id=>card(W(id))).join('')}</div>
  <div class="center"><a class="btn" href="#/collections">Explore all collections</a></div></section>`},

collections(q){
  const f={brand:'',style:'',material:'',movement:'',coll:q.get('coll')||''};
  ['brand','style','material','movement'].forEach(k=>{if(q.get(k))f[k]=q.get(k)});
  const uniq=k=>[...new Set(WATCHES.map(w=>w[k]))];
  const opts=(k,vals,lab)=>`<label>${lab}<select data-f="${k}"><option value="">All</option>${vals.map(v=>`<option value="${v[0]}" ${f[k]===v[0]?'selected':''}>${v[1]}</option>`).join('')}</select></label>`;
  setTimeout(()=>{const draw=()=>{const sel={};$$('[data-f]').forEach(s=>sel[s.dataset.f]=s.value);
    const list=WATCHES.filter(w=>Object.entries(sel).every(([k,v])=>!v||(k==='brand'?w.brand===v:w[k]===v)));
    $('#cgrid').innerHTML=list.length?list.map(w=>card(w)+'').join(''):'<p class="empty">No watch matches these filters.</p>';
    $('#ccount').textContent=list.length+' timepieces'};
    $$('[data-f]').forEach(s=>s.onchange=draw);draw()},0);
  return `<section class="page-h"><small class="eyebrow">Collections</small><h1>Every maison, every movement</h1></section>
  <div class="filters">${opts('brand',Object.entries(BRANDS).map(([k,b])=>[k,b.name]),'Brand')}${opts('coll',[...new Set(WATCHES.map(w=>w.coll))].map(c=>[c,c]),'Collection')}${opts('style',uniq('style').map(c=>[c,c]),'Style')}${opts('material',uniq('material').map(c=>[c,c]),'Material')}${opts('movement',uniq('movement').map(c=>[c,c]),'Movement')}<span id="ccount"></span></div>
  <div class="grid" id="cgrid"></div>`},

watch(id){
  const w=W(id);if(!w)return '<p class="empty">Not found</p>';const b=BRANDS[w.brand];
  const inCmp=cmp.includes(id);
  setTimeout(()=>{const stage=$('#stage'),steps=$$('.step'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const n=+e.target.dataset.n;stage.dataset.step=n;steps.forEach(s=>s.classList.toggle('on',s===e.target))}}),{threshold:.55});steps.forEach(s=>io.observe(s))},0);
  const mv={Mechanical:'Hand-wound. A mainspring stores energy as you turn the crown, and the escapement releases it a tick at a time.',Automatic:'Self-winding. A rotor swings with your wrist and winds the mainspring without any effort.',Quartz:'A crystal vibrates 32,768 times per second and a tiny motor turns the hands once per second.'}[w.movement];
  return `<div class="journey" id="journey"><div class="stage" id="stage" data-step="1"><div class="stage-w">${wsvg(w,{skeleton:w.id==='skeleton-grand'})}</div>
  <div class="prog">${[1,2,3,4,5,6].map(n=>`<i data-i="${n}"></i>`).join('')}</div></div>
  <div class="steps">
  <div class="step on" data-n="1"><small class="eyebrow">${b.name} · ${w.coll}</small><h1>${w.name}</h1><p class="lead">${money(w.price)} · ${w.size} mm · ${w.movement}</p><p class="hint">Scroll to begin The Art of Time ↓</p></div>
  <div class="step" data-n="2"><small class="eyebrow">01 · The dial</small><h2>Where time is read</h2><p>The dial is ${w.dial==='#efe6d2'||w.dial==='#f4f2ec'?'ivory':'dark'}, with ${w.id==='skeleton-grand'?'an open-worked centre that shows the going train':'applied markers and a quiet minute track'}. Every mark is placed so the hands read cleanly at a glance.</p></div>
  <div class="step" data-n="3"><small class="eyebrow">02 · Materials</small><h2>${w.caseName}</h2><p>Case: ${w.caseName}, ${w.size} mm across.<br>Strap: ${w.strapName}.<br>Water resistance: ${w.wr} m. ${w.wr>=200?'Made to be taken underwater.':'Fine for splashes and handwashing, not for swimming.'}</p></div>
  <div class="step" data-n="4"><small class="eyebrow">03 · Movement</small><h2>${w.movement}</h2><p>${mv}</p><p>${w.reserve?'Power reserve: '+w.reserve+' hours.':'Power: battery or solar cell, no winding required.'}</p><a class="link" href="#/inside?t=${w.movement}">See how it works →</a></div>
  <div class="step" data-n="5"><small class="eyebrow">04 · The story</small><h2>${b.name}, ${b.city}</h2><p>${w.story}</p><a class="link" href="#/brand/${w.brand}">Read the brand story →</a></div>
  <div class="step" data-n="6"><small class="eyebrow">05 · Make it yours</small><h2>Try other colours</h2><p>Change the dial, strap and case and see the result before you decide.</p>
  <div class="cta"><a class="btn" href="#/configurator?w=${w.id}">Open the configurator</a><button class="btn ghost" data-cmp="${w.id}">${inCmp?'Remove from compare':'Add to compare'}</button></div></div>
  </div></div>
  <section class="sec"><div class="sec-h"><small class="eyebrow">Specifications</small><h2>${w.name}</h2></div>
  <div class="specs">${[['Dial design',w.dial==='#efe6d2'?'Ivory, domed':'Matte, applied markers','The face of the watch: colour, finish and markers.'],['Case material',w.caseName,'What the body is made of. Gold is soft and warm, steel is tough, titanium is light.'],['Strap material',w.strapName,'Leather is soft but ages; metal lasts; rubber and fabric shrug off water.'],['Movement',w.movement,'The engine inside. Mechanical and automatic run on springs, quartz on a battery.'],['Case diameter',w.size+' mm','Measured without the crown. Between 36 and 40 mm suits most wrists.'],['Water resistance',w.wr+' m','Static pressure rating, not a depth you should dive to casually.'],['Power reserve',w.reserve?w.reserve+' hours':'Not applicable','How long the watch runs after you stop wearing it.']].map(([a,v,e])=>`<div><small>${a}</small><b>${v}</b><p>${e}</p></div>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><small class="eyebrow">More from ${b.name}</small></div><div class="grid">${WATCHES.filter(x=>x.brand===w.brand&&x.id!==w.id).map(card).join('')}</div></section>`},

compare(){
  const list=cmp.map(W).filter(Boolean);
  const rows=[['Brand',w=>BRANDS[w.brand].name],['Style',w=>w.style],['Case material',w=>w.caseName],['Strap',w=>w.strapName],['Movement',w=>w.movement],['Diameter',w=>w.size+' mm'],['Water resistance',w=>w.wr+' m'],['Power reserve',w=>w.reserve?w.reserve+' h':'n/a'],['Functions',w=>w.func],['Price',w=>money(w.price)]];
  if(!list.length)return `<section class="page-h"><small class="eyebrow">Compare</small><h1>Compare watches</h1><p>Add two or more from any watch page, or pick here.</p></section><div class="grid">${WATCHES.map(w=>`<div class="wcard">${card(w)}<button class="btn ghost sm" data-cmp="${w.id}">Add to compare</button></div>`).join('')}</div>`;
  return `<section class="page-h"><small class="eyebrow">Compare</small><h1>Side by side</h1></section>
  <div class="tablewrap"><table class="cmp"><thead><tr><th></th>${list.map(w=>`<th><div class="wimg sm">${wsvg(w)}</div><a href="#/watch/${w.id}">${w.name}</a><button class="x" data-cmp="${w.id}">Remove</button></th>`).join('')}</tr></thead>
  <tbody>${rows.map(([l,f])=>`<tr><td>${l}</td>${list.map(w=>`<td>${f(w)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="center"><button class="btn ghost" id="addmore">Add more watches</button></div>`},

brands(){return `<section class="page-h"><small class="eyebrow">Brand Stories</small><h1>The people behind the dials</h1></section>
  <div class="brandlist">${Object.entries(BRANDS).map(([k,b])=>`<a class="brandrow" href="#/brand/${k}"><span class="yr">${b.founded}</span><div><h2>${b.name}</h2><p>${b.city} · ${b.tag}</p></div><span class="link">Read →</span></a>`).join('')}</div>`},

brand(k){const b=BRANDS[k];if(!b)return '';return `<section class="page-h"><small class="eyebrow">${b.city} · Est. ${b.founded}</small><h1>${b.name}</h1><p class="lead">${b.tag}</p></section>
  <img class="banner" src="assets/images/brands/${k}.webp" alt="${b.name}" width="1400" height="583">
  <section class="sec split"><div><small class="eyebrow">Design philosophy</small><p class="big">${b.philosophy}</p></div><div><small class="eyebrow">Craftsmanship</small><p>${b.craft}</p></div></section>
  <section class="sec"><div class="sec-h"><small class="eyebrow">Milestones</small></div><div class="mile">${b.milestones.map(([y,t])=>`<div><b>${y}</b><p>${t}</p></div>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><small class="eyebrow">Famous collections</small></div><div class="grid">${WATCHES.filter(w=>w.brand===k).map(card).join('')}</div></section>`},

configurator(q){
  const base=W(q.get('w'))||W('regent-ivory');
  const st={dial:base.dial,strap:base.strap,caseCol:base.caseCol,band:/mesh/i.test(base.strapName)?'mesh':/bracelet/i.test(base.strapName)?'bracelet':'leather'};
  const sw=(k)=>OPTIONS[k].map(([n,v])=>`<button class="sw ${k==='band'?'txt':''}" data-k="${k}" data-v="${v}" title="${n}" style="${k==='band'?'':'background:'+v}">${k==='band'?n:''}</button>`).join('');
  setTimeout(()=>{const draw=()=>{$('#cfgw').innerHTML=watchSVG({...st,hands:isLight(st.dial)?'#1b1b1b':'#efe6d2',brandName:'HOROLOGY',live:true,label:'Custom watch'});tick();
    $$('.sw').forEach(b=>b.classList.toggle('sel',st[b.dataset.k]===b.dataset.v))};
    $$('.sw').forEach(b=>b.onclick=()=>{st[b.dataset.k]=b.dataset.v;draw()});draw()},0);
  return `<section class="page-h"><small class="eyebrow">Configurator</small><h1>Design your own</h1><p>Starting from the ${base.name}.</p></section>
  <div class="cfg"><div class="cfg-view" id="cfgw"></div><div class="cfg-ctl"><h4>Dial colour</h4><div class="sws">${sw('dial')}</div><h4>Strap colour</h4><div class="sws">${sw('strap')}</div><h4>Strap style</h4><div class="sws">${sw('band')}</div><h4>Case colour</h4><div class="sws">${sw('caseCol')}</div><p class="note">This is a visual preview only, nothing can be ordered.</p></div></div>`},

inside(q){
  const t=q.get('t')||'Mechanical';
  setTimeout(()=>{$$('.tab').forEach(b=>b.onclick=()=>{location.hash='#/inside?t='+b.dataset.t})},0);
  const gear=(cx,cy,r,n,cls)=>{let p='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,a2=a+Math.PI/n;p+=`${(cx+Math.cos(a)*r).toFixed(1)},${(cy+Math.sin(a)*r).toFixed(1)} ${(cx+Math.cos(a)*(r+8)).toFixed(1)},${(cy+Math.sin(a)*(r+8)).toFixed(1)} ${(cx+Math.cos(a2)*(r+8)).toFixed(1)},${(cy+Math.sin(a2)*(r+8)).toFixed(1)} ${(cx+Math.cos(a2)*r).toFixed(1)},${(cy+Math.sin(a2)*r).toFixed(1)} `}
    return `<g class="gear ${cls}" style="transform-origin:${cx}px ${cy}px"><polygon points="${p}" fill="none" stroke="var(--gold)" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r*.6}" fill="none" stroke="var(--gold)" opacity=".5"/><circle cx="${cx}" cy="${cy}" r="4" fill="var(--gold)"/></g>`};
  const D={
   Mechanical:{h:'Mechanical, wound by hand',p:'You turn the crown. That tightens a coiled mainspring. As the spring slowly relaxes, it turns a train of gears, and an escapement lets the gears advance in tiny equal steps. That regular tick is what divides time.',svg:`<svg viewBox="0 0 500 320">${gear(140,160,60,16,'a')}${gear(262,120,40,12,'b')}${gear(330,220,34,10,'a')}<g transform="translate(410 90)"><path d="M0 0 L40 0" stroke="var(--gold)" stroke-width="3"/><circle cx="20" cy="40" r="18" fill="none" stroke="var(--gold)" stroke-width="2" class="balance"/></g><text x="140" y="260" class="lab">Mainspring</text><text x="262" y="190" class="lab">Gear train</text><text x="408" y="150" class="lab">Balance</text></svg>`,f:['Needs winding daily or every few days','Fewest parts to adjust and the most traditional','Sweeping seconds hand glides, ticks 28,800 times an hour']},
   Automatic:{h:'Automatic, powered by you',p:'Like a mechanical watch, but with a weighted half-disc called a rotor. As your wrist moves, the rotor swings and winds the mainspring for you. Wear it daily and you never touch the crown, except to set the time.',svg:`<svg viewBox="0 0 500 320"><g class="rotor" style="transform-origin:250px 160px"><path d="M250 160 L250 60 A100 100 0 0 1 350 160Z" fill="var(--gold)" opacity=".35" stroke="var(--gold)" stroke-width="2"/></g>${gear(250,160,34,12,'a')}${gear(110,200,30,10,'b')}<text x="330" y="70" class="lab">Rotor swings with the wrist</text><text x="60" y="260" class="lab">Winds the mainspring</text></svg>`,f:['Self-winding, runs about 40–70 hours when put down','Wear it a few hours a day to keep it ticking','Slightly thicker case to fit the rotor']},
   Quartz:{h:'Quartz, powered by a crystal',p:'A battery sends current through a tiny quartz crystal, which vibrates exactly 32,768 times each second. A circuit counts the vibrations and tells a small motor to move the second hand once per second. Simple, extremely accurate, and very slim.',svg:`<svg viewBox="0 0 500 320"><rect x="60" y="120" width="90" height="80" rx="10" fill="none" stroke="var(--gold)" stroke-width="2"/><text x="105" y="165" text-anchor="middle" class="lab">Battery</text><path d="M150 160 H210" stroke="var(--gold)" class="flow"/><g><rect x="210" y="130" width="70" height="60" rx="6" fill="none" stroke="var(--gold)" stroke-width="2"/><path class="wave" d="M220 160 q8 -22 16 0 t16 0 t16 0" fill="none" stroke="var(--gold)" stroke-width="2"/></g><text x="245" y="215" text-anchor="middle" class="lab">Crystal 32,768 Hz</text><path d="M280 160 H340" stroke="var(--gold)" class="flow"/><circle cx="390" cy="160" r="46" fill="none" stroke="var(--gold)" stroke-width="2"/><line x1="390" y1="160" x2="390" y2="122" stroke="var(--gold)" stroke-width="3" class="sec" style="transform-origin:390px 160px"/><text x="390" y="235" text-anchor="middle" class="lab">Stepper motor</text></svg>`,f:['Accurate to within a few seconds a month','Thin, light and low maintenance','The second hand jumps once per second']}}[t]||null;
  const d=D;
  return `<section class="page-h"><small class="eyebrow">Inside the Watch</small><h1>How a watch tells time</h1></section>
  <div class="tabs">${['Mechanical','Automatic','Quartz'].map(x=>`<button class="tab ${x===t?'on':''}" data-t="${x}">${x}</button>`).join('')}</div>
  <div class="inside"><div class="diagram">${d.svg}</div><div><h2>${d.h}</h2><p class="lead">${d.p}</p><ul class="pts">${d.f.map(x=>`<li>${x}</li>`).join('')}</ul>
  <p class="hint">Watches with this movement:</p><div class="chips">${WATCHES.filter(w=>w.movement===t).map(w=>`<a href="#/watch/${w.id}">${w.name}</a>`).join('')}</div></div></div>`}
};

function render(){
  const raw=location.hash.slice(2)||'', [path,qs]=raw.split('?'), q=new URLSearchParams(qs||''), [r,arg]=path.split('/');
  const fn=routes[r||'home'];
  $('#veil').classList.add('on');
  setTimeout(()=>{app.innerHTML=fn?fn(arg||q,q):'<p class="empty">Not found</p>';
    if(r==='configurator'||r==='collections'||r==='inside')app.innerHTML=routes[r](q);
    if(r==='watch')app.innerHTML=routes.watch(arg);
    if(r==='brand')app.innerHTML=routes.brand(arg);
    window.scrollTo(0,0);$('#menu').classList.remove('open');
    $$('#menu a').forEach(a=>a.classList.toggle('act',a.getAttribute('href').split('?')[0]==='#/'+(r||'')));
    const ab=$('#addmore');if(ab)ab.onclick=()=>{cmp=[];saveCmp();render()};
    tick();$('#veil').classList.remove('on');revealInit()},260);
}
function revealInit(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
  $$('.sec,.wcard,.icon-row,.coll,.brandrow,.mile>div').forEach(el=>{el.classList.add('rv');io.observe(el)})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cmp]');if(!b)return;const id=b.dataset.cmp;
  cmp=cmp.includes(id)?cmp.filter(x=>x!==id):[...cmp,id];saveCmp();
  if(location.hash.startsWith('#/compare'))render();else b.textContent=cmp.includes(id)?'Remove from compare':'Add to compare'});
$('#themeBtn').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('hz-theme',t)};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
document.documentElement.dataset.theme=localStorage.getItem('hz-theme')||'dark';
addEventListener('hashchange',render);addEventListener('scroll',()=>$('#nav').classList.toggle('solid',scrollY>40));
saveCmp();render();
