/* Weltreise der Badenkarte. Braucht vorher: d3-array, d3-geo, welt.js und window.TEXT (alle Sätze der Seite). */
{
const X=window.TEXT;
const $=i=>document.getElementById(i), clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const num=(x,d)=>x.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
// Städte: Kürzel, Name, Breite, Länge, Nadelposition auf baden.webp (687 × 1000), Vergleichsstädte [Name, Breite, Länge, Land]
const CITIES=[
 {k:'WTM',n:'Wertheim',lat:49.759,lon:9.509,pin:[590,14],t:[['Pilsen',49.74,13.38,'CZE'],['Bielsko-Biała',49.82,19.05,'POL'],['Lwiw (Lemberg)',49.83,24.03,'UKR'],['Karaganda',49.80,73.10,'KAZ'],['Manjur (Manzhouli)',49.60,117.38,'CHN'],['Lethbridge',49.69,-112.83,'CAN'],['Winnipeg',49.90,-97.14,'CAN'],['Charleville-Mézières',49.77,4.72,'FRA'],['Arlon',49.68,5.82,'BEL'],['Luxemburg',49.61,6.13,'LUX'],['Trier',49.76,6.64,'DEU']]},
 {k:'TBB',n:'Tauberbischofsheim',lat:49.622,lon:9.663,pin:[636,72],t:[['Erlangen',49.60,11.00,'DEU'],['Olmütz',49.59,17.25,'CZE'],['Nowy Sącz',49.62,20.69,'POL'],['Poltawa',49.59,34.55,'UKR'],['Karaganda',49.80,73.10,'KAZ'],['Darchan',49.49,105.92,'MNG'],['Manjur (Manzhouli)',49.60,117.38,'CHN'],['Lethbridge',49.69,-112.83,'CAN'],['Laon',49.56,3.62,'FRA'],['Arlon',49.68,5.82,'BEL'],['Luxemburg',49.61,6.13,'LUX'],['Worms',49.63,8.36,'DEU']]},
 {k:'MA',n:'Mannheim',lat:49.488,lon:8.467,pin:[285,154],t:[['Nürnberg',49.45,11.08,'DEU'],['Tábor',49.41,14.66,'CZE'],['Čadca',49.44,18.79,'SVK'],['Nowy Targ',49.48,20.03,'POL'],['Chmelnyzkyj',49.42,26.99,'UKR'],['Poltawa',49.59,34.55,'UKR'],['Karkaraly',49.41,75.47,'KAZ'],['Darchan',49.49,105.92,'MNG'],['Manjur (Manzhouli)',49.60,117.38,'CHN'],['Penticton',49.49,-119.59,'CAN'],['Cranbrook',49.51,-115.77,'CAN'],['Le Havre',49.49,.11,'FRA'],['Esch an der Alzette',49.50,5.98,'LUX']]},
 {k:'KA',n:'Karlsruhe',lat:49.007,lon:8.404,pin:[285,392],t:[['Regensburg',49.02,12.10,'DEU'],['Budweis',48.97,14.47,'CZE'],['Prešov',49.00,21.24,'SVK'],['Iwano-Frankiwsk',48.92,24.71,'UKR'],['Krementschuk',49.07,33.42,'UKR'],['Erdenet',49.03,104.04,'MNG'],['Hulun Buir',49.21,119.74,'CHN'],['Sowetskaja Gawan',48.97,140.28,'RUS'],['Blaine',48.99,-122.75,'USA'],['Abbotsford',49.05,-122.33,'CAN'],['Estevan',49.14,-102.99,'CAN'],['Gander',48.96,-54.61,'CAN'],['Pontoise',49.05,2.10,'FRA'],['Épernay',49.04,3.96,'FRA']]},
 {k:'BAD',n:'Baden-Baden',lat:48.761,lon:8.240,pin:[218,486],t:[['Ingolstadt',48.77,11.42,'DEU'],['Krumau',48.81,14.32,'CZE'],['Gmünd',48.77,14.98,'AUT'],['Kaschau (Košice)',48.72,21.26,'SVK'],['Uman',48.75,30.22,'UKR'],['Wolgograd',48.71,44.51,'RUS'],['Bulgan',48.81,103.53,'MNG'],['Duncan',48.78,-123.71,'CAN'],['Bellingham',48.75,-122.48,'USA'],['Fort Frances',48.61,-93.40,'CAN'],['Paris',48.86,2.35,'FRA']]},
 {k:'OG',n:'Offenburg',lat:48.473,lon:7.944,pin:[128,608],t:[['Ulm',48.40,9.99,'DEU'],['Krems',48.41,15.61,'AUT'],['Rimavská Sobota',48.38,20.02,'SVK'],['Sátoraljaújhely',48.40,21.66,'HUN'],['Ocnița',48.38,27.44,'MDA'],['Dnipro',48.46,35.04,'UKR'],['Nehe',48.48,124.84,'CHN'],['Chabarowsk',48.48,135.08,'RUS'],['Victoria',48.43,-123.36,'CAN'],['Mount Vernon',48.42,-122.33,'USA'],['Timmins',48.48,-81.33,'CAN'],['Brest',48.39,-4.49,'FRA'],['Chartres',48.45,1.49,'FRA']]},
 {k:'FR',n:'Freiburg',lat:47.996,lon:7.849,pin:[97,826],t:[['München',48.14,11.58,'DEU'],['Baden bei Wien',48.01,16.23,'AUT'],['Dunajská Streda',47.99,17.61,'SVK'],['Eger',47.90,20.37,'HUN'],['Sighetu Marmației',47.93,23.89,'ROU'],['Soroca',48.16,28.30,'MDA'],['Krywyj Rih',47.91,33.39,'UKR'],['Ajagös',47.96,80.43,'KAZ'],['Chowd',48.01,91.64,'MNG'],['Ulaanbaatar',47.92,106.92,'MNG'],['Zhalantun',48.01,122.74,'CHN'],['Everett',47.98,-122.20,'USA'],['Grand Forks',47.93,-97.03,'USA'],["Val-d’Or",48.10,-77.79,'CAN'],['Le Mans',48.01,.20,'FRA'],['Colmar',48.08,7.36,'FRA']]},
 {k:'KN',n:'Konstanz',lat:47.663,lon:9.175,pin:[432,917],t:[['Kempten',47.73,10.31,'DEU'],['Kufstein',47.58,12.17,'AUT'],['Győr',47.69,17.63,'HUN'],['Baia Mare',47.66,23.58,'ROU'],['Suceava',47.65,26.26,'ROU'],['Bălți',47.76,27.93,'MDA'],['Nikopol',47.57,34.39,'UKR'],['Schachty',47.71,40.21,'RUS'],['Schesqasghan',47.80,67.71,'KAZ'],['Uliastai',47.74,96.84,'MNG'],['Yichun',47.73,128.90,'CHN'],['Seattle',47.61,-122.33,'USA'],['Spokane',47.66,-117.43,'USA'],['St. John’s',47.56,-52.71,'CAN'],['Vannes',47.66,-2.76,'FRA'],['Mülhausen',47.75,7.34,'FRA'],['Schaffhausen',47.70,8.63,'CHE']]}];
const C={sea:'#fbf3e4',land:'#cdb291',seen:'#f3c566',...X.col};
const INTRO=3.4, OUTRO=2.6;
const cv=$('c'), g=cv.getContext('2d'), img=new Image(); img.src='baden.webp';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let world=null, city=CITIES.find(c=>c.k===new URLSearchParams(location.search).get('h'))||CITIES.find(c=>c.k==='KA'), T=0, playing=!still, speed=1, last=0, W=0, H=0, shown='';

// Umrisse als Punkte auf der Einheitskugel. Lange Kanten werden unterteilt, damit sie dem Breitengrad folgen.
const kugel=r=>{const o=[],rad=Math.PI/180;let x=r[0]/10,y=r[1]/10;
  const p=(a,b)=>o.push(Math.cos(b*rad)*Math.cos(a*rad),Math.cos(b*rad)*Math.sin(a*rad),Math.sin(b*rad));p(x,y);
  for(let i=2;i<r.length;i+=2){const dx=r[i]/10,dy=r[i+1]/10,n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2);for(let k=1;k<=n;k++)p(x+dx*k/n,y+dy*k/n);x+=dx;y+=dy}
  return new Float32Array(o)};
// Eigene Zeichenroutine: Punkte auf der Rückseite rutschen auf den Rand. So kann nichts umkippen, und es geht schnell.
function umriss(polys,lon,lat,R,cx,cy,q=new Path2D()){
  const rad=Math.PI/180,sl=Math.sin(lon*rad),cl=Math.cos(lon*rad),sb=Math.sin(lat*rad),cb=Math.cos(lat*rad);
  for(const poly of polys)for(const r of poly){
    let da=false;for(let i=0;i<r.length;i+=3)if(cb*(cl*r[i]+sl*r[i+1])+sb*r[i+2]>0){da=true;break}
    if(!da)continue;
    for(let i=0;i<r.length;i+=3){const v=cl*r[i]+sl*r[i+1];let x=cl*r[i+1]-sl*r[i],y=cb*r[i+2]-sb*v;
      if(cb*v+sb*r[i+2]<0){const m=Math.hypot(x,y)||1;x/=m;y/=m}
      x=cx+x*R;y=cy-y*R;i?q.lineTo(x,y):q.moveTo(x,y)}
    q.closePath()}
  return q}
// Badenkarte samt Schatten einmal vorzeichnen (der Schatten ist sonst in jedem Bild teuer)
let figur=null;
function baden(x,y,pin,z){if(!img.complete||!img.naturalWidth)return;const P=60,F=.8;
  if(!figur){figur=document.createElement('canvas');figur.width=(687+2*P)*F;figur.height=(1000+2*P)*F;const f=figur.getContext('2d');f.scale(F,F);f.shadowColor='#2a000088';f.shadowBlur=36;f.shadowOffsetY=18;f.drawImage(img,P,P,687,1000)}
  g.imageSmoothingQuality='high';g.drawImage(figur,x-(pin[0]+P)*z,y-(pin[1]+P)*z,(687+2*P)*z,(1000+2*P)*z)}
const sea=l=>l>-6&&l<9?'Ärmelkanal':l>=-53&&l<=-6?'Atlantik':l>-67&&l<-53?'Sankt-Lorenz-Golf':l>138&&l<142.6?'Tatarensund':l>=142.6&&l<155?'Ochotskisches Meer':l>-126&&l<-120?'Salish Sea':l>=155||l<=-126?'Pazifik':'Wasser';
// Route: s = zurückgelegte Längengrade nach Osten (0–360), dazu die Zeit je Abschnitt
function route(c){
  const parts=[];
  for(const [id,xa,xb] of WELT.x[c.k]){const x={id,name:world.names[id],a:xa,b:xb};let a=x.a-c.lon,b=x.b-c.lon;
    if(b<0){a+=360;b+=360} if(a<0&&b>0){parts.push({...x,s0:0,s1:b},{...x,s0:a+360,s1:360})}else parts.push({...x,s0:a,s1:b})}
  parts.sort((p,q)=>p.s0-q.s0);
  const lon=s=>((c.lon+s+540)%360)-180, legs=[];let at=0;const seen=new Set();
  const gap=to=>{if(to-at<=0)return;if(to-at<1&&legs.length){legs[legs.length-1].s1=to}else legs.push({s0:at,s1:to,sea:true,name:sea(lon((at+to)/2))});at=to};
  for(const p of parts){if(p.s1<=at)continue;gap(Math.max(p.s0,at));const prev=legs[legs.length-1];
    if(prev&&prev.id===p.id)prev.s1=p.s1;else legs.push({...p,s0:at});at=p.s1}
  gap(360);
  let t=0;for(const l of legs){const w=l.s1-l.s0,m=lon((l.s0+l.s1)/2),eu=m>-6&&m<36;
    let d=w*(l.sea?.075:eu?.3:.15);if(!l.sea&&!seen.has(l.id)){d=Math.max(d,1.7);l.first=true}else if(!l.sea&&w>.5)d=Math.max(d,.8);
    seen.add(l.id);l.t0=t;t+=d;l.t1=t}
  const ids=[];for(const l of legs)if(l.first)ids.push(l);
  // Texte: Abschnitte unter einer Sekunde überspringen, sonst blitzen sie nur auf
  const texte=legs.filter(l=>l.first||l.t1-l.t0>=1);
  // Städtenamen fest auswählen: mit genug Abstand, damit unterwegs keiner an- und ausgeht
  const namen=[];for(const x of c.t.map(x=>[x[0],(x[2]-c.lon+360)%360]).sort((a,b)=>a[1]-b[1]))if(x[1]>14&&x[1]<346&&(!namen.length||x[1]-namen[namen.length-1][1]>=30))namen.push(x);
  return {legs,texte,namen:new Set(namen.map(x=>x[0])),dur:t,ids,lon,twins:c.t.map(x=>({n:x[0],lat:x[1],lon:x[2],id:x[3],s:(x[2]-c.lon+360)%360}))};
}
// Weicher Ort: Mittel über eine Sekunde, damit das Tempo an Küsten nicht springt
function ort(r,t){t=clamp(t,0,r.dur);const w=Math.min(.5,t,r.dur-t);let a=0;for(let k=-10;k<=10;k++)a+=at(r,t+w*k/10).s;return a/21}
// Anteil Meer im Zeitfenster rund um t, stufenlos (steuert den Zoom)
function meer(r,t){t=clamp(t,0,r.dur);const w=1.4;let a=0;for(const l of r.legs)if(l.sea)a+=Math.max(0,Math.min(l.t1,t+w)-Math.max(l.t0,t-w));return a/(2*w)}
function at(r,t){t=clamp(t,0,r.dur-1e-6);const l=r.legs.find(l=>t<l.t1)||r.legs[r.legs.length-1];return{l,s:mix(l.s0,l.s1,(t-l.t0)/(l.t1-l.t0||1))}}
const total=()=>INTRO+city.r.dur+OUTRO;

function size(){const b=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);if(world)draw()}
function draw(){
  const r=city.r,t=T-INTRO,s=ort(r,t),l=r.texte.findLast?.(x=>x.t0<=Math.max(t,0))||[...r.texte].reverse().find(x=>x.t0<=Math.max(t,0))||r.legs[0],lon=r.lon(s),lat=city.lat;
  // u: 1 = großes Badenbild, 0 = Reise
  const u=t<0?1-ease((T-1)/(INTRO-1)):t>r.dur?ease((t-r.dur)/OUTRO)*.6:0;
  const far=ease(meer(r,t));
  const R=Math.min(W,H)*.47*mix(mix(1.65,1.02,far),7,u*u);
  const pr=d3.geoOrthographic().rotate([-lon,-36]).scale(R).translate([W/2,H/2]).clipAngle(90).precision(.4);
  let p=pr([lon,lat]);const h=mix(Math.min(W*.4,H*.42),H*.94,u),z=h/1000;
  const want=[W/2-(687/2-city.pin[0])*z,H/2-(500-city.pin[1])*z];
  const tx=(want[0]-p[0])*u,ty=(want[1]-p[1])*u+Math.max(0,city.pin[1]*z+12-p[1])*(1-u);pr.translate([W/2+tx,H/2+ty]);p=pr([lon,lat]);
  const path=d3.geoPath(pr,g),seen=new Set(r.legs.filter(x=>!x.sea&&(x.t0<=t||x.s0===0)).map(x=>x.id));
  // Länder werden sanft gelb statt schlagartig
  const gelb=new Map(r.ids.map((x,i)=>[x.id,i?ease((t-x.t0)/.9):1]));
  g.clearRect(0,0,W,H);
  g.beginPath();path({type:'Sphere'});g.fillStyle=C.sea;g.fill();
  g.lineWidth=.6;g.strokeStyle='#ddcdb2';g.beginPath();path(world.grat);g.stroke();
  g.strokeStyle=C.sea;g.lineWidth=.8;
  for(const c of world.geo){const q=umriss(c.g,lon,36,R,W/2+tx,H/2+ty);const a=gelb.get(c.id)||0;if(a<1){g.fillStyle=C.land;g.fill(q)}if(a>0){g.globalAlpha=a;g.fillStyle=C.seen;g.fill(q);g.globalAlpha=1}g.stroke(q)}
  const arc=(a,b)=>({type:'LineString',coordinates:[...d3.range(a,b,1),b].map(x=>[r.lon(x),lat])});
  g.strokeStyle='#b3121755';g.lineWidth=2;g.beginPath();path(arc(0,360));g.stroke();
  if(s>.1){g.strokeStyle='#b31217';g.lineWidth=4;g.beginPath();path(arc(0,s));g.stroke()}
  // Vergleichsstädte
  if(u<.3){g.font='600 14px "Hanken Grotesk",system-ui,sans-serif';g.textAlign='center';g.lineJoin='round';
    for(const c of r.twins){if(d3.geoDistance([c.lon,c.lat],[lon,36])>1.35)continue;const q=pr([c.lon,c.lat]);
      g.beginPath();g.arc(q[0],q[1],4,0,7);g.fillStyle='#fff';g.fill();g.strokeStyle='#4a0709';g.lineWidth=2;g.stroke();
      if(!r.namen.has(c.n))continue;
      // Name blendet mit dem Abstand zur Badenkarte weich ein und aus
      const d=Math.abs(c.s-s),a=ease((d-9)/6)*ease((46-d)/12)*(1-u/.3);if(a<=0)continue;
      g.globalAlpha=a;g.strokeStyle=C.sea;g.lineWidth=4;g.strokeText(c.n,q[0],q[1]+20);g.fillStyle='#4a0709';g.fillText(c.n,q[0],q[1]+20);g.globalAlpha=1}}
  // Badenkarte als Reisende
  {g.save();g.translate(p[0],p[1]);g.rotate(Math.sin(t*2)*.03*(1-u)*(t>0&&t<r.dur?1:0));
    baden(0,0,city.pin,z);g.restore()}
  const e=6+2*u;g.beginPath();g.arc(p[0],p[1],e,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=3.5;g.strokeStyle='#b31217';g.stroke();
  hud(r,t,l,s,seen);
}
function hud(r,t,l,s,seen){
  let a,b;const km=40030*Math.cos(city.lat*Math.PI/180);
  if(t<0){a=city.n;b=X.start(num(city.lat,2))}
  else if(t>=r.dur){a=X.home;b=X.end(num(Math.round(km/100)*100,0),r.ids.length,city.n)}
  else{a=l.name;const near=l.sea?null:r.twins.filter(c=>c.id===l.id&&c.s>l.s0-1&&c.s<l.s1+1).sort((x,y)=>Math.abs(x.s-s)-Math.abs(y.s-s))[0];
    if(near){const d=Math.round((near.lat-city.lat)*111.2);b=X.near(near.n,Math.abs(d),d>0,city.n)}
    else b=l.sea?X.sea:X.same(city.n)}
  const key=a+b+seen.size+(t<0);
  for(const e of document.querySelectorAll('.amende'))e.hidden=t<r.dur;
  if(key!==shown){shown=key;$('land').textContent=a;$('sub').textContent=b;
    [...$('list').children].forEach((e,i)=>e.className=t>=r.ids[i].t0||(i===0&&t>=0)?'on':'')}
  if(document.activeElement!==$('pos')||playing)$('pos').value=T/total()*1000;
}
function label(){$('play').textContent=playing?X.pause:T>=total()-.01?X.again:X.go}
function pick(c,go){city=c;const sp=$('spielen');if(sp?.getAttribute('href').startsWith('../'))sp.href='../nuff-nunner/?h='+c.k;T=0;shown='';playing=go;
  [...$('cities').children].forEach((e,i)=>e.setAttribute('aria-pressed',CITIES[i]===c));
  $('seg').innerHTML=c.r.legs.filter(l=>!l.sea).map(l=>`<i style="left:${(INTRO+l.t0)/total()*100}%;width:${Math.max((l.t1-l.t0)/total()*100-.25,.2)}%"></i>`).join('');
  $('list').replaceChildren(...c.r.ids.map(l=>{const b=document.createElement('button');b.textContent=l.name;b.onclick=()=>{T=INTRO+l.t0+.6;label();draw()};return b}));
  label();draw()}
function tick(now){const dt=Math.min((now-last)/1000,.1);last=now;
  if(playing&&world){T+=dt*speed;if(T>=total()){T=total();playing=false;label();dispatchEvent(new Event('reise-ende'))}draw()}requestAnimationFrame(tick)}
function table(){
  const ids=new Map();for(const c of CITIES)for(const l of c.r.ids)ids.set(l.id,l.name);
  const cnt=id=>CITIES.filter(c=>c.r.ids.some(l=>l.id===id)).length;
  const esc=x=>String(x).replace(/[&<>"]/g,m=>'&#'+m.charCodeAt()+';');
  const rows=[...ids].sort((a,b)=>cnt(b[0])-cnt(a[0])||a[1].localeCompare(b[1],'de'));
  $('tab').innerHTML=`<thead><tr><th scope="col">Land</th>${CITIES.map(c=>`<th scope="col"><abbr title="${c.n}" style="text-decoration:none">${c.k}</abbr></th>`).join('')}</tr></thead><tbody>${rows.map(([id,n])=>`<tr><th scope="row">${esc(n)}</th>${CITIES.map(c=>`<td>${c.r.ids.some(l=>l.id===id)?'<b role="img" aria-label="ja"></b>':''}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">${X.sum}</th>${CITIES.map(c=>`<td>${c.r.ids.length}</td>`).join('')}</tr></tfoot>`;
}
$('cities').innerHTML=CITIES.map(c=>`<button aria-pressed="${c===city}">${c.n}<small>${num(c.lat,2)}° N</small></button>`).join('');
[...$('cities').children].forEach((e,i)=>e.onclick=()=>world&&pick(CITIES[i],true));
$('play').onclick=()=>{if(!world)return;if(T>=total()-.01){T=0;playing=true}else playing=!playing;label()};
$('fast').onclick=()=>{speed=speed===1?2:speed===2?.5:1;$('fast').textContent=(speed===.5?'½':speed)+'×'};
$('pos').oninput=e=>{if(!world)return;playing=false;T=e.target.value/1000*total();label();draw()};
function load(){
  try{
    world={names:Object.fromEntries(WELT.geo.map(c=>[c[0],c[1]])),grat:d3.geoGraticule().step([15,15])(),
      geo:WELT.geo.map(c=>({id:c[0],g:c[2].map(p=>p.map(kugel))}))};
    for(const c of CITIES)c.r=route(c);
    // Für die Geschichte: derselbe Globus und das Anhalten der Reise
    window.WELTGLOBUS={geo:world.geo,umriss};let lief=playing;
    window.REISE={halt(){lief=playing;playing=false;label()},los(){if(!lief)return;playing=true;label()}};
    $('msg').remove();table();size();pick(city,playing);
  }catch(e){world=null;console.error(e);$('msg').textContent=X.err}
}
img.onload=()=>world&&draw();
new ResizeObserver(size).observe(cv);
last=performance.now();requestAnimationFrame(tick);load();
}
