// Draws a watch as SVG. opts: dial, strap, caseCol, hands, band('leather'|'bracelet'|'mesh'), skeleton, live(bool), time[h,m]
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt;const c=v=>Math.max(0,Math.min(255,v));return '#'+((1<<24)|(c(r)<<16)|(c(g)<<8)|c(b)).toString(16).slice(1)}
function isLight(hex){const n=parseInt(hex.slice(1),16);return (((n>>16)*299+(((n>>8)&255)*587)+((n&255)*114))/1000)>140}
let _wid=0;
function watchSVG(o){
  const id='w'+(++_wid), d=o.dial, cc=o.caseCol, st=o.strap, band=o.band||'leather';
  const ink=isLight(d)?'#1b1b1b':'#efe6d2', hands=o.hands||ink, t=o.time||[10,10];
  const hA=((t[0]%12)+t[1]/60)*30, mA=t[1]*6;
  let strap='';
  if(band==='leather'){
    strap=`<path d="M150 20 L250 20 L258 150 L142 150Z" fill="${st}"/><path d="M142 450 L258 450 L250 580 L150 580Z" fill="${st}"/>
    <path d="M165 40 L165 140 M235 40 L235 140 M165 460 L165 560 M235 460 L235 560" stroke="${shade(st,40)}" stroke-width="1.5" stroke-dasharray="5 4" opacity=".6"/>
    <circle cx="200" cy="520" r="3" fill="${shade(st,-30)}"/><circle cx="200" cy="540" r="3" fill="${shade(st,-30)}"/>`;
  } else if(band==='bracelet'){
    let s='';for(let i=0;i<5;i++){const y=20+i*26,y2=450+i*26;
      s+=`<rect x="146" y="${y}" width="108" height="24" rx="4" fill="url(#${id}b)"/><rect x="146" y="${y2+5}" width="108" height="24" rx="4" fill="url(#${id}b)"/>`;}
    strap=s;
  } else {
    let s='';for(let i=0;i<30;i++){const y=20+i*5;s+=`<rect x="148" y="${y}" width="104" height="3.4" fill="${i%2?shade(st,25):st}"/>`;}
    for(let i=0;i<26;i++){const y=452+i*5;s+=`<rect x="148" y="${y}" width="104" height="3.4" fill="${i%2?shade(st,25):st}"/>`;}
    strap=s;
  }
  let marks='';for(let i=0;i<60;i++){const a=i*6*Math.PI/180,big=i%5===0,r1=big?118:126,r2=134;
    marks+=`<line x1="${200+Math.sin(a)*r1}" y1="${300-Math.cos(a)*r1}" x2="${200+Math.sin(a)*r2}" y2="${300-Math.cos(a)*r2}" stroke="${ink}" stroke-width="${big?3:1}" opacity="${big?1:.6}"/>`;}
  let nums='';[12,3,6,9].forEach((n,k)=>{const a=k*90*Math.PI/180;nums+=`<text x="${200+Math.sin(a)*98}" y="${300-Math.cos(a)*98+8}" text-anchor="middle" font-size="22" font-family="Georgia,serif" fill="${ink}">${n}</text>`;});
  let skel='';
  if(o.skeleton){skel=`<g opacity=".9" stroke="${hands}" fill="none" stroke-width="1.5"><circle cx="200" cy="300" r="60"/><circle cx="200" cy="300" r="22"/><circle cx="160" cy="340" r="24" class="spin"/><circle cx="244" cy="268" r="30" class="spin r"/><circle cx="230" cy="350" r="14" class="spin"/><path d="M200 240V360M140 300H260" opacity=".4"/></g>`;}
  const live=o.live?`style="--h:${hA}deg;--m:${mA}deg" class="live"`:'';
  return `<svg viewBox="0 0 400 600" class="watchsvg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label||'Watch'}">
  <defs><linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(cc,50)}"/><stop offset=".5" stop-color="${cc}"/><stop offset="1" stop-color="${shade(cc,-45)}"/></linearGradient>
  <linearGradient id="${id}b" x1="0" x2="1"><stop offset="0" stop-color="${shade(st,-30)}"/><stop offset=".5" stop-color="${shade(st,30)}"/><stop offset="1" stop-color="${shade(st,-30)}"/></linearGradient>
  <radialGradient id="${id}d" cx=".35" cy=".3"><stop offset="0" stop-color="${shade(d,22)}"/><stop offset="1" stop-color="${shade(d,-18)}"/></radialGradient></defs>
  ${strap}
  <rect x="136" y="122" width="14" height="40" rx="5" fill="url(#${id}c)"/><rect x="250" y="122" width="14" height="40" rx="5" fill="url(#${id}c)"/>
  <rect x="136" y="438" width="14" height="40" rx="5" fill="url(#${id}c)"/><rect x="250" y="438" width="14" height="40" rx="5" fill="url(#${id}c)"/>
  <rect x="262" y="288" width="14" height="24" rx="4" fill="url(#${id}c)"/>
  <circle cx="200" cy="300" r="164" fill="url(#${id}c)"/>
  <circle cx="200" cy="300" r="152" fill="${shade(cc,-60)}" opacity=".5"/>
  <circle cx="200" cy="300" r="146" fill="url(#${id}d)"/>
  <g class="dialg">${marks}${nums}
  <text x="200" y="228" text-anchor="middle" font-size="11" letter-spacing="4" font-family="Georgia,serif" fill="${ink}">${o.brandName||'HOROLOGY'}</text>
  ${skel}
  <g ${live}><g class="hh" transform="rotate(${hA} 200 300)"><path d="M194 300 L200 224 L206 300Z" fill="${hands}"/></g>
  <g class="mh" transform="rotate(${mA} 200 300)"><path d="M196.5 300 L200 190 L203.5 300Z" fill="${hands}"/></g></g>
  <circle cx="200" cy="300" r="6" fill="${hands}"/><circle cx="200" cy="300" r="2.5" fill="${d}"/></g>
  <path d="M96 230 A150 150 0 0 1 250 160" stroke="#fff" stroke-opacity=".12" stroke-width="14" fill="none" stroke-linecap="round"/>
  </svg>`;
}
