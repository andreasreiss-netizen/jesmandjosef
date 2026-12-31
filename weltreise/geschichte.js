/* Die Geschichte zur Weltreise: Jesmand-Josef und sein Nachbar auf der Terrasse.
   Texte stehen in SZENEN. w: J = Josef, N = Nachbar, E = Erzähler. g: wohin der Globus dreht. fx: Effekt.
   Tippen = weiter, Knopf „Kenn ich schun“ oder Esc = wegdrücken. Öffnet bei jedem Besuch nach WARTEN Millisekunden. */
{
const SZENEN=[
 {w:'E',t:'E lauer Obend am Oberrhein. De Josef un sei Nochber stehn uff de Terrass, \'s Viertele isch schun eig\'schenkt.'},
 {w:'J',t:'Ach, isch des schee! Mir lewe halt im Süde. Des merksch am Wetter.',fx:'huepf'},
 {w:'N',t:'Im Süde? Do wär ich mir nitt so sicher …'},
 {w:'N',t:'Fahr mol mit\'m Finger uff unserer Höh um d\'Welt!',g:{lon:9,lat:44,z:1.5,gold:['DEU'],o:[['Karlsruhe',49.01,8.4]]}},
 {w:'J',t:'Also … Ukraine … Kasachstan …',g:{lon:62,lat:42,z:1.35,gold:['UKR','KAZ'],sek:3}},
 {w:'J',t:'… d\'Mongolei? Ulaanbaatar uff de Höh vun Freiburg?!',g:{lon:104,lat:44,z:1.6,gold:['MNG'],o:[['Ulaanbaatar',47.92,106.92]]},fx:'huepf'},
 {w:'N',t:'Genau. Im Januar hen die im Mittel minus 21 Grad!',fx:'schnee',schild:'−21°'},
 {w:'J',t:'Minus 21? Bei uns in Karlsruh sin\'s im Januar gut zwei Grad plus!',g:{lon:9,lat:46,z:1.9,gold:['DEU'],o:[['Karlsruhe',49.01,8.4]]},schild:'+2°'},
 {w:'N',t:'Un jetz guck mol, wo New York ligt.',g:{lon:-70,lat:40,z:1.7,gold:['USA'],o:[['New York',40.71,-74.01]]}},
 {w:'J',t:'So weit unne? Des ligt jo südlicher als Rom!',g:{lon:-28,lat:38,z:1.15,gold:['USA','ITA'],o:[['New York',40.71,-74.01],['Rom',41.9,12.5]]},fx:'huepf'},
 {w:'N',t:'Un Montréal mit seine eisige Winter? Uff de Höh vun Mailand!',g:{lon:-30,lat:42,z:1.15,gold:['CAN','ITA'],o:[['Montréal',45.5,-73.6],['Mailand',45.47,9.2]]}},
 {w:'N',t:'Mir lige sogar näher am Nordpol als am Äquator.',g:{lon:9,lat:52,z:1,gold:['DEU'],o:[['Nordpol',90,0],['Mir',49,8.4]],aeq:true}},
 {w:'J',t:'Hä-ä!',fx:'nai',gross:true},
 {w:'E',t:'Do sagt de Josef lang nix. Un des kommt selte vor.',fx:'denk'},
 {w:'J',t:'Un warum stehn mir dann do im T-Shirt?'},
 {w:'N',t:'Weil mir Glück hen! Vum Atlantik kommt milde Luft zu uns.',g:{lon:-4,lat:45,z:2.6,gold:['DEU'],wind:[[[-30,44],[-14,48],[-2,49.5],[7,49]],[[-28,50],[-14,53],[-2,53],[8,51]]]}},
 {w:'N',t:'Durch d\'Burgundisch Pfort schickt uns \'s Mittelmeer noch e bissle Wärme nuff …',g:{lon:7,lat:45,z:5,gold:['DEU'],o:[['Mittelmeer',42.4,5.5],['Freiburg',48,7.85]],wind:[[[4.5,42.6],[4.8,44.5],[5.3,46.5],[6.9,47.6],[7.7,48.4]]]}},
 {w:'N',t:'… un d\'Vogese halte uns viel schlechts Wetter vum Leib.',g:{lon:7.2,lat:48,z:19,gold:['DEU'],o:[['Freiburg',48,7.95]],regen:true}},
 {w:'J',t:'Dann simmer halt de wärmschde Norde vun de Welt! Zum Wohl!',fx:'prost',g:{lon:9,lat:44,z:1.3,gold:['DEU'],o:[['Mir',49,8.4]]}},
 {w:'N',t:'Des stimmt zwar nitt ganz. Awwer an so me Obend widersprech ich dir nitt. Zum Wohl!',fx:'prost'}
];
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches, WARTEN=1000;
const mix=(a,b,t)=>a+(b-a)*t, ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};

document.head.insertAdjacentHTML('beforeend',`<style>
#gs{position:fixed;inset:0;z-index:999;overflow:hidden;color:#2a2116;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;touch-action:manipulation;user-select:none;-webkit-user-select:none;opacity:0;transform:scale(.08);border-radius:60px;transition:transform .65s cubic-bezier(.25,1.25,.4,1),opacity .3s,border-radius .5s;--f:min(40vh,72vw,460px);cursor:pointer}
#gs[hidden]{display:none}#gs:focus{outline:none}#gs.da{opacity:1;transform:none;border-radius:0}#gs:not(.da){transition-timing-function:ease-in}
#gs .himmel,#gs .nacht{position:absolute;inset:0;background:linear-gradient(#6fb1e0 0,#b9d9ea 30%,#ffe2a6 52%,#ffbf73 68%)}
#gs .nacht{background:linear-gradient(#1c2350 0,#56407c 28%,#c7587a 50%,#ff9a56 66%);opacity:0;transition:opacity 5s}
#gs .sonne{position:absolute;left:50%;width:110px;height:110px;margin-left:-55px;border-radius:50%;background:#fff3b8;box-shadow:0 0 60px 30px #ffe08a99;top:14%;transition:top 5s linear}
#gs .land{position:absolute;left:0;right:0;bottom:0;width:100%;height:62%}
#gs .lichter{position:absolute;overflow:visible;top:58px;left:0;width:100%;height:60px;opacity:.35;transition:opacity 4s}#gs.abend .lichter{opacity:1}
#gs .lichter circle{animation:gsblink 2.4s infinite alternate}#gs .lichter circle:nth-child(3n){animation-delay:.8s}#gs .lichter circle:nth-child(3n+1){animation-delay:1.5s}
@keyframes gsblink{from{fill:#ffcf5a}to{fill:#fff6cf}}
#gs .globus{position:absolute;left:50%;top:62px;width:min(76vw,38vh,440px);height:min(76vw,38vh,440px);transform:translateX(-50%) scale(0);transition:transform .8s cubic-bezier(.3,1.5,.5,1)}
#gs .globus.da{transform:translateX(-50%) scale(1)}#gs .globus canvas{width:100%;height:100%;display:block;filter:drop-shadow(0 8px 18px #0006)}
#gs .schild{position:absolute;right:-4px;top:8px;background:#fff;border:4px solid #2a2116;border-radius:14px;font-weight:800;font-size:clamp(22px,7vw,34px);padding:2px 12px;transform:scale(0) rotate(8deg);transition:transform .4s cubic-bezier(.3,1.8,.5,1)}
#gs .schild.da{transform:scale(1) rotate(8deg)}#gs .schild.kalt{color:#1565c0}#gs .schild.warm{color:#c00017}
#gs .fig{position:absolute;bottom:max(14px,env(safe-area-inset-bottom));height:var(--f);aspect-ratio:470/900;transition:transform .7s cubic-bezier(.3,1.3,.5,1),filter .3s;transform-origin:50% 100%}
#gs .J{right:max(0px,calc(50% - 330px))}#gs .N{left:max(0px,calc(50% - 330px));aspect-ratio:462/900}
#gs .J.weg{transform:translateX(130%)}#gs .N.weg{transform:translateX(-130%)}
#gs .spiegel{position:absolute;inset:0}#gs .N .spiegel{transform:scaleX(-1)}
#gs .atmen{position:absolute;inset:0;transform-origin:50% 100%;animation:gsatmen 3.2s ease-in-out infinite}#gs .N .atmen{animation-delay:-1.3s}
@keyframes gsatmen{50%{transform:scale(1.012,.988)}}
#gs .fig img{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
#gs .J .leib{clip-path:polygon(0 43.4%,53% 43.4%,53% 40%,68% 40%,68% 43.1%,100% 43.1%,100% 100%,0 100%)}
#gs .J .kopf{clip-path:polygon(0 0,100% 0,100% 38.3%,71.3% 38.3%,68% 43.2%,64% 46%,54.5% 45.8%,52% 42.2%,47.5% 40.4%,0 40.4%);transform-origin:61% 45%}
#gs .N .leib{clip-path:polygon(0 38.6%,57% 38.6%,57% 36%,73% 36%,73% 37.6%,100% 37.6%,100% 100%,0 100%)}
#gs .N .kopf{clip-path:polygon(0 0,100% 0,100% 33.4%,79% 33.4%,74.3% 38.4%,72.5% 41.3%,65% 42.7%,58% 41.4%,56.7% 38.4%,0 38.4%);transform-origin:65% 42%}
#gs .redet .kopf{animation:gsred .34s ease-in-out infinite alternate}
@keyframes gsred{from{transform:rotate(-2.2deg)}to{transform:rotate(2.6deg) translateY(-.5%)}}
#gs .still{filter:brightness(.86)}
#gs .huepf{animation:gshuepf .55s 2}@keyframes gshuepf{40%{transform:translateY(-7%) scale(.98,1.03)}80%{transform:scale(1.04,.96)}}
#gs .nai .kopf{animation:gsnai .22s ease-in-out 7 alternate}@keyframes gsnai{from{transform:rotate(-7deg)}to{transform:rotate(8deg)}}
#gs .denk .kopf{animation:none;transform:rotate(-9deg);transition:transform 1s}
#gs .blase{position:absolute;left:50%;bottom:calc(var(--f) + max(14px,env(safe-area-inset-bottom)) + 14px);width:min(92vw,560px);transform:translateX(-50%);background:#fff;border:3.5px solid #1b1510;border-radius:22px;padding:12px 16px 26px;font-size:clamp(18px,4.9vw,23px);font-weight:600;line-height:1.3;box-shadow:0 6px 0 #0003;min-height:86px}
#gs .blase.auf{animation:gsauf .38s cubic-bezier(.3,1.7,.5,1)}@keyframes gsauf{from{transform:translateX(-50%) scale(.6);opacity:0}}
#gs .blase::after,#gs .blase::before{content:"";position:absolute;border:solid transparent}
#gs .blase::before{bottom:-26px;border-width:26px 15px 0;border-top-color:#1b1510}#gs .blase::after{bottom:-18px;border-width:20px 10.5px 0;border-top-color:#fff}
#gs .blase.vJ::before{right:22%}#gs .blase.vJ::after{right:calc(22% + 4.5px)}#gs .blase.vN::before{left:22%}#gs .blase.vN::after{left:calc(22% + 4.5px)}
#gs .blase.vE{background:#fff6d6;font-style:italic;text-align:center}#gs .blase.vE::before,#gs .blase.vE::after{display:none}
#gs .blase.gross{font-size:clamp(40px,13vw,64px);text-align:center;font-weight:900;color:#c00017}
#gs .blase i{font-style:inherit;opacity:0}#gs .blase i.an{opacity:1}
#gs .mehr{position:absolute;right:14px;bottom:5px;font-size:14px;font-style:normal;color:#c00017;font-weight:700;animation:gspuls 1s infinite alternate;opacity:0}#gs .fertig .mehr{opacity:1}
@keyframes gspuls{to{transform:translateX(4px)}}
#gs .oben{position:absolute;top:max(8px,env(safe-area-inset-top));left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;gap:10px}
#gs button{font:inherit;cursor:pointer;min-height:44px;border-radius:22px;border:3px solid #1b1510;background:#fff;color:#1b1510;font-weight:700;font-size:15px;padding:0 16px}
#gs .oben .zu{background:#ffd400}#gs .zr{padding:0 13px}
#gs .punkte{flex:1;height:7px;border-radius:4px;background:#fff8;overflow:hidden}#gs .punkte b{display:block;height:100%;background:#e2001a;width:0;transition:width .4s}
#gs .los{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--f)*.42);background:#e2001a;color:#fff;font-size:19px;min-height:58px;padding:0 26px;white-space:nowrap;animation:gsauf .4s;box-shadow:0 5px 0 #0004}
#gs .fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#gs .glas{position:absolute;bottom:calc(var(--f)*.30);width:calc(var(--f)*.13);transition:transform .7s cubic-bezier(.3,1.5,.5,1)}
#gs .glas.a{left:calc(50% - var(--f)*.17)}#gs .glas.b{left:calc(50% + var(--f)*.04)}
#gs.prost .glas.a{transform:translate(28%,-130%) rotate(14deg)}#gs.prost .glas.b{transform:translate(-28%,-130%) rotate(-14deg)}
#gs .tisch{position:absolute;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom));height:calc(var(--f)*.33);width:calc(var(--f)*.62)}
#gsAuf{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#fff6d6;border:2px solid #dba945;border-radius:14px;color:#2a2116;padding:6px 12px 6px 6px;margin:0 0 12px;font-size:15px;line-height:1.25;cursor:pointer}
#gsAuf span:first-child{flex:none;width:74px;height:50px;position:relative;overflow:hidden;border-radius:10px;background:linear-gradient(#8fc3e6,#ffd48a)}#gsAuf img{position:absolute;height:76px;top:4px}
#gsAuf img:first-child{left:-2px;transform:scaleX(-1)}#gsAuf img:last-child{right:-2px}
@media (orientation:landscape) and (max-height:560px){#gs{--f:58vh}#gs .globus{left:50%;top:6px;width:52vh;height:52vh}#gs .blase{bottom:12px;width:min(48vw,460px);z-index:2}#gs .blase::before,#gs .blase::after,#gs .tisch,#gs .glas{display:none}#gs .los{bottom:40%}}
@media (prefers-reduced-motion:reduce){#gs *{animation:none!important;transition:none!important}}
</style>`);

const kette=x=>+(5+30*Math.sin(Math.PI*(x%200)/200)).toFixed(1);
const glas=(k)=>`<svg class="glas ${k}" viewBox="0 0 40 70" aria-hidden="true"><path d="M6 4h28l-2 24a12 12 0 0 1-24 0z" fill="#ffffff88" stroke="#1b1510" stroke-width="2.5"/><path d="M7.6 16h24.8l-1 12a11.4 11.4 0 0 1-22.8 0z" fill="#f4d35e"/><path d="M20 40v22M9 65h22" stroke="#2e7d32" stroke-width="5" stroke-linecap="round"/></svg>`;
const fig=(k,b)=>`<div class="fig ${k} weg"><div class="spiegel"><div class="atmen"><img class="leib" src="${b}" alt=""><img class="kopf" src="${b}" alt=""></div></div></div>`;
const el=document.createElement('div');el.id='gs';el.hidden=true;el.setAttribute('role','dialog');el.tabIndex=-1;el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Die Geschichte vom Josef und seinem Nachbarn');
el.innerHTML=`<div class="himmel"></div><div class="nacht"></div><div class="sonne"></div>
<svg class="land" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120C80 70 130 66 200 92C270 118 320 52 410 62C490 70 520 104 590 88C660 72 700 60 800 104V500H0z" fill="#6d86a8"/><path d="M0 176C110 128 190 134 280 158C380 184 440 136 540 144C640 152 700 172 800 142V500H0z" fill="#557a5a"/>
<path d="M0 232C150 190 280 200 420 218C560 236 680 214 800 200V500H0z" fill="#7fa650"/><g stroke="#4f7a34" stroke-width="7" fill="none">${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${i*100-20} 330Q${i*100+20} 260 ${i*100+44} 214"/>`).join('')}</g>
<path d="M0 320H800V500H0z" fill="#c98f5e"/><g stroke="#a8713f" stroke-width="3">${[345,378,420,468].map(y=>`<path d="M0 ${y}H800"/>`).join('')}</g></svg>
<svg class="lichter" viewBox="0 0 800 60" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M${d3.range(0,801,20).map(x=>x+' '+kette(x)).join('L')}" fill="none" stroke="#3a2c1c" stroke-width="2.5"/>${d3.range(20,800,40).map(x=>`<circle cx="${x}" cy="${kette(x)+8}" r="6" fill="#ffcf5a"/>`).join('')}</svg>
<div class="globus"><canvas aria-hidden="true"></canvas><div class="schild"></div></div>
<svg class="tisch" viewBox="0 0 200 110" preserveAspectRatio="none" aria-hidden="true"><path d="M20 22L10 108M180 22L190 108" stroke="#1b1510" stroke-width="12"/><path d="M20 22L10 108M180 22L190 108" stroke="#7a4a22" stroke-width="7"/><rect x="3" y="6" width="194" height="18" rx="6" fill="#a4683a" stroke="#1b1510" stroke-width="4"/></svg>
${glas('a')}${glas('b')}${fig('N','nachbar.webp')}${fig('J','jj.webp')}
<canvas class="fx"></canvas><div class="blase vE" aria-live="polite"></div>
<div class="oben"><button class="zr" aria-label="Zurück">‹</button><div class="punkte"><b></b></div><button class="zu">Kenn ich schun ✕</button></div>`;
document.body.append(el);
const q=s=>el.querySelector(s), blase=q('.blase'), globus=q('.globus'), cv=globus.querySelector('canvas'), g=cv.getContext('2d'), fxc=q('.fx'), f=fxc.getContext('2d');
let nr=-1, offen=false, tipp=0, fokus=null;

/* ---------- Globus ---------- */
const A={lon:9,lat:44,z:1.5};let von=null,ziel=null,t0=0,dauer=1,S={},an=0,G=0;
const NETZ=d3.geoGraticule().step([15,15])();
function gross(){const d=Math.min(devicePixelRatio||1,2);G=cv.clientWidth;cv.width=cv.height=G*d;g.setTransform(d,0,0,d,0,0);fxc.width=el.clientWidth*d;fxc.height=el.clientHeight*d;f.setTransform(d,0,0,d,0,0)}
function dreh(s){S=s;von={...A};let l=((s.lon-A.lon+540)%360+360)%360-180;ziel={lon:A.lon+l,lat:s.lat,z:s.z};t0=performance.now();dauer=(s.sek||1.6)*1000;an=0}
function male(now){
  if(ziel){const e=ruhig?1:ease((now-t0)/dauer);A.lon=mix(von.lon,ziel.lon,e);A.lat=mix(von.lat,ziel.lat,e);A.z=von.z*(ziel.z/von.z)**e;an=ease((now-t0)/dauer*1.4-.4)}
  const W=window.WELTGLOBUS;if(!W||!G)return;const c=G/2,r0=G*.47,R=r0*A.z;
  g.clearRect(0,0,G,G);g.save();g.beginPath();g.arc(c,c,r0,0,7);g.fillStyle='#d6ecfa';g.fill();g.clip();
  const pr=d3.geoOrthographic().rotate([-A.lon,-A.lat]).scale(R).translate([c,c]).clipAngle(90),pfad=o=>{const p=new Path2D();d3.geoPath(pr,p)(o);return p},sicht=(lo,la)=>d3.geoDistance([lo,la],[A.lon,A.lat])<1.5;
  g.strokeStyle='#b9d8ea';g.lineWidth=.7;g.stroke(pfad(NETZ));g.strokeStyle='#fff';g.lineWidth=.8;
  for(const l of W.geo){const p=W.umriss(l.g,A.lon,A.lat,R,c,c),go=S.gold?.includes(l.id);g.fillStyle='#c9b89c';g.fill(p);if(go){g.globalAlpha=an;g.fillStyle='#ffd400';g.fill(p);g.globalAlpha=1}g.stroke(p)}
  const kreis=b=>({type:'LineString',coordinates:d3.range(-180,181,2).map(x=>[x,b])});
  if(S.aeq){g.globalAlpha=an;g.strokeStyle='#1565c0';g.lineWidth=3;g.setLineDash([7,6]);g.stroke(pfad(kreis(45)));g.setLineDash([]);const p=pr([A.lon-42,45]);schrift('halber Weg',p[0],p[1]+20,13,'#1565c0');g.globalAlpha=1}
  g.strokeStyle='#e2001a';g.lineWidth=3.5;g.stroke(pfad(kreis(49)));
  if(S.regen){const x=pr([6.9,48.2]);g.globalAlpha=an;wolke(x[0]-52+Math.sin(now/500)*7,x[1]-30);berge(x[0]-4,x[1]+4);g.globalAlpha=1}
  if(S.wind){g.globalAlpha=an;for(const w of S.wind){const p=w.map(x=>pr(x));strom(p,now)}g.globalAlpha=1}
  g.globalAlpha=an;for(const [n,la,lo] of S.o||[])if(sicht(lo,la)){const p=pr([lo,la]);g.beginPath();g.arc(p[0],p[1],6+Math.sin(now/220)*1.4,0,7);g.fillStyle='#e2001a';g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();schrift(n,p[0],p[1]+(la>88?-13:24),15,'#1b1510')}g.globalAlpha=1;
  g.restore();g.beginPath();g.arc(c,c,r0,0,7);g.strokeStyle='#1b1510';g.lineWidth=4;g.stroke();
  g.beginPath();g.arc(c,c,r0-7,3.5,4.4);g.strokeStyle='#ffffffb0';g.lineWidth=6;g.lineCap='round';g.stroke();g.lineCap='butt'}
function schrift(t,x,y,s,farbe){g.font=`700 ${s}px system-ui,sans-serif`;const b=g.measureText(t).width/2;x=Math.max(G*.09+b,Math.min(G*.91-b,x));g.textAlign='center';g.lineJoin='round';g.lineWidth=4.5;g.strokeStyle='#fff';g.strokeText(t,x,y);g.fillStyle=farbe;g.fillText(t,x,y)}
function strom(p,now){const l=d3.range(0,1.001,.04).map(t=>{const i=Math.min(p.length-2,Math.floor(t*(p.length-1))),u=t*(p.length-1)-i,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];return[0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u))});
  const zug=()=>{g.beginPath();l.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};g.lineCap='round';g.strokeStyle='#ff8a00';g.lineWidth=11;g.globalAlpha*=.45;zug();g.globalAlpha/=.45;g.strokeStyle='#e65100';g.lineWidth=4.5;g.setLineDash([13,12]);g.lineDashOffset=-now/28;zug();g.setLineDash([]);
  const a=l[l.length-3],b=l[l.length-1],w=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(...b);g.rotate(w);g.beginPath();g.moveTo(15,0);g.lineTo(-7,-11);g.lineTo(-7,11);g.closePath();g.fillStyle='#e65100';g.fill();g.restore();g.lineCap='butt'}
function wolke(x,y){g.fillStyle='#5f6b7a';for(const [a,b,r] of[[0,0,15],[17,-7,19],[36,0,14],[18,5,16]]){g.beginPath();g.arc(x+a-18,y+b,r,0,7);g.fill()}g.strokeStyle='#2f7fd0';g.lineWidth=3;for(let i=0;i<5;i++){const h=(performance.now()/9+i*13)%34;g.beginPath();g.moveTo(x-16+i*9,y+16+h*.7);g.lineTo(x-19+i*9,y+24+h*.7);g.stroke()}}
function berge(x,y){g.fillStyle='#3f6b46';g.strokeStyle='#1b1510';g.lineWidth=2.5;for(const [a,b,s] of[[-10,-30,17],[0,-4,21],[-6,24,17]]){g.beginPath();g.moveTo(x+a-s*.7,y+b+s*.6);g.lineTo(x+a,y+b-s);g.lineTo(x+a+s*.7,y+b+s*.6);g.closePath();g.fill();g.stroke()}schrift('Vogese',x-14,y+58,14,'#1b1510')}

/* ---------- Schnee und Konfetti ---------- */
let teile=[], art='';
function effekt(a){art=a;const W=el.clientWidth,H=el.clientHeight;
  if(ruhig){teile=[];return}
  if(a==='schnee')teile=[...Array(90)].map(()=>({x:Math.random()*W,y:-Math.random()*H,v:60+Math.random()*90,r:2+Math.random()*4,p:Math.random()*6}));
  else if(a==='prost')teile=[...Array(110)].map(()=>{const w=-Math.PI/2+(Math.random()-.5)*1.9,s=260+Math.random()*430;return{x:W/2,y:H*.62,vx:Math.cos(w)*s,vy:Math.sin(w)*s,d:Math.random()*6,c:['#ffd400','#e2001a','#ffd400','#fff'][Math.floor(Math.random()*4)]}});
  else teile=[]}
function malFx(dt,now){const W=el.clientWidth,H=el.clientHeight;f.clearRect(0,0,W,H);
  if(art==='schnee'){f.fillStyle='#fff';for(const s of teile){s.y+=s.v*dt;s.x+=Math.sin(now/700+s.p)*18*dt;if(s.y>H){s.y=-8;s.x=Math.random()*W}f.beginPath();f.arc(s.x,s.y,s.r,0,7);f.fill()}}
  if(art==='prost')for(const s of teile){s.vy+=520*dt;s.vx*=.99;s.x+=s.vx*dt;s.y+=s.vy*dt;s.d+=6*dt;f.save();f.translate(s.x,s.y);f.rotate(s.d);f.fillStyle=s.c;f.fillRect(-5,-3*Math.abs(Math.cos(s.d*1.3))-1,10,7*Math.abs(Math.cos(s.d*1.3))+1);f.restore()}}
let letzt=0;function takt(now){if(!offen)return;const dt=Math.min(.05,(now-letzt)/1000);letzt=now;if(globus.classList.contains('da'))male(now);malFx(dt,now);requestAnimationFrame(takt)}

/* ---------- Ablauf ---------- */
function zeig(i){
  nr=i;const s=SZENEN[i],J=q('.J'),N=q('.N');clearInterval(tipp);q('.los')?.remove();
  q('.punkte b').style.width=(i+1)/SZENEN.length*100+'%';q('.zr').style.visibility=i?'visible':'hidden';
  // Himmel wird langsam Abend
  const ab=i/(SZENEN.length-1);q('.nacht').style.opacity=ab;q('.sonne').style.top=14+ab*46+'%';el.classList.toggle('abend',ab>.5);
  J.className='fig J'+(s.w==='N'?' still':'');N.className='fig N'+(s.w==='J'?' still':'');
  const wer=s.w==='J'?J:s.w==='N'?N:null;void J.offsetWidth;
  if(s.fx==='huepf'&&wer)wer.querySelector('.atmen').animate?.([{transform:'none'},{transform:'translateY(-7%) scale(.98,1.03)'},{transform:'scale(1.04,.96)'},{transform:'none'}],{duration:ruhig?1:520,iterations:2});
  if(s.fx==='nai')J.classList.add('nai');if(s.fx==='denk')J.classList.add('denk');
  el.classList.toggle('prost',s.fx==='prost');effekt(s.fx||'');
  // Globus: gilt weiter, bis eine Szene ihn neu ausrichtet (beim Zurückspringen die letzte gültige Ansicht)
  let k=i;while(k>=0&&!SZENEN[k].g)k--;globus.classList.toggle('da',k>=0);if(k>=0&&S!==SZENEN[k].g)dreh(SZENEN[k].g);
  const sch=q('.schild');sch.className='schild'+(s.schild?' da '+(s.schild[0]==='+'?'warm':'kalt'):'');if(s.schild)sch.textContent=s.schild;
  blase.className='blase v'+s.w+(s.gross?' gross':'');void blase.offsetWidth;blase.classList.add('auf');
  blase.replaceChildren(...s.t.split(/(\s+)/).map(w=>{const e=document.createElement('i');e.textContent=w;return e}));
  const m=document.createElement('span');m.className='mehr';m.textContent=i<SZENEN.length-1?'Tippe: weiter ›':'';blase.append(m);
  const w=[...blase.querySelectorAll('i')];let n=0;wer&&!s.gross&&wer.classList.add('redet');
  const ganz=()=>{clearInterval(tipp);tipp=0;w.forEach(e=>e.classList.add('an'));wer?.classList.remove('redet');blase.classList.add('fertig');if(i===SZENEN.length-1)schluss()};
  zeig.ganz=ganz;if(ruhig)ganz();else tipp=setInterval(()=>{w[n]?.classList.add('an');if(++n>=w.length)ganz()},75)}
function schluss(){if(q('.los'))return;const b=document.createElement('button');b.className='los';b.textContent='🌍 Uff d\'Weltreis!';b.onclick=e=>{e.stopPropagation();zu()};el.append(b)}
function weiter(){if(tipp)return zeig.ganz();if(nr<SZENEN.length-1)zeig(nr+1);else zu()}
function auf(){if(offen)return;offen=true;fokus=document.activeElement;window.REISE?.halt();el.hidden=false;el.style.transformOrigin='50% 50%';document.documentElement.style.overflow='hidden';S={};Object.assign(A,{lon:9,lat:44,z:1.5});ziel=null;gross();void el.offsetWidth;el.classList.add('da');el.focus({preventScroll:true});letzt=performance.now();requestAnimationFrame(takt);zeig(0)}
// Beim Schließen schrumpft das Fenster in den Knopf „D'Gschicht dezu“ zurück
function mitte(){const r=k.getBoundingClientRect(),y=Math.max(0,Math.min(innerHeight,r.top+r.height/2));el.style.transformOrigin=`${r.left+r.width/2}px ${y}px`}
function zu(){if(!offen)return;offen=false;mitte();clearInterval(tipp);el.classList.remove('da','prost');document.documentElement.style.overflow='';setTimeout(()=>{if(!offen)el.hidden=true},ruhig?0:650);fokus?.focus?.({preventScroll:true});window.REISE?.los()}
el.onclick=weiter;q('.zu').onclick=e=>{e.stopPropagation();zu()};q('.zr').onclick=e=>{e.stopPropagation();if(nr>0)zeig(nr-1)};
addEventListener('keydown',e=>{if(!offen)return;if(e.key==='Escape')zu();else if(e.key==='ArrowLeft'){if(nr>0)zeig(nr-1)}else if(e.key==='ArrowRight'||(e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();weiter()}else if(e.key==='Tab'){const b=[...el.querySelectorAll('button')].filter(x=>x.style.visibility!=='hidden'),k=b.indexOf(document.activeElement);e.preventDefault();b[(k+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
addEventListener('resize',()=>offen&&gross());
// Knopf auf der Seite zum erneuten Anschauen
const k=document.createElement('button');k.id='gsAuf';k.type='button';k.innerHTML='<span><img src="nachbar.webp" alt=""><img src="jj.webp" alt=""></span><span><b>D\'Gschicht dezu</b><br>De Josef un sei Nochber uff de Terrass ›</span>';k.onclick=auf;
document.getElementById('cities').before(k);
setTimeout(()=>{if(!document.querySelector('#ein.da'))auf()},WARTEN);
window.GSCHICHT={auf,zu,zeig,anzahl:SZENEN.length};
}
