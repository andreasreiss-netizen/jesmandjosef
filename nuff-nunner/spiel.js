/* Nuff oder nunner? – Schätzspiel mit Bonusrunde Bade-Lotto */
{
const $=i=>document.getElementById(i), clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t, ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const LINK='https://badischquiz.de/nuff-nunner/';
// Heimatstädte: Name, Breite, Länge, Nadel auf baden.webp (687 × 1000)
const HEIM={WTM:['Wertheim',49.759,9.509,[590,14]],TBB:['Tauberbischofsheim',49.622,9.663,[636,72]],MA:['Mannheim',49.488,8.467,[285,154]],KA:['Karlsruhe',49.007,8.404,[285,392]],BAD:['Baden-Baden',48.761,8.240,[218,486]],OG:['Offenburg',48.473,7.944,[128,608]],FR:['Freiburg',47.996,7.849,[97,826]],KN:['Konstanz',47.663,9.175,[432,917]]};
// von/bis: Unterschied zur Heimat in Breitengraden (1 Grad = rund 111 km); eu: engere Grenze für Städte in Europa
const STUFEN={leicht:{n:'Leicht',t:'Große Unterschiede, ab 330 km',von:3,bis:20,eu:20,tempo:24},mittel:{n:'Mittel',t:'Europa ab 70 km Unterschied, dazu die weite Welt',von:.6,bis:14.5,eu:4.5,tempo:30},profi:{n:'Profi',t:'Kleine Städte, oft nur ein paar Kilometer',von:.05,bis:14.5,eu:2.2,tempo:38}};
const RUNDEN=10, LEBEN=3, LOTTO=3, MAX=RUNDEN+LOTTO*3;
const lies=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, merk=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const zahl=x=>Math.round(x).toLocaleString('de-DE'), ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mische=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let heim=HEIM[lies('nn-heim')]?lies('nn-heim'):'KA', S=null, DUELL=null;

/* ---------- Globus ---------- */
const cv=$('c'), g=cv.getContext('2d'), img=new Image();img.src='baden.webp';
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
const LAENDER=WELT.geo.map(c=>({id:c[0],n:c[1],g:c[2].map(p=>p.map(kugel))})), NAME=Object.fromEntries(WELT.geo.map(c=>[c[0],c[1]]));
const ALLE=LAENDER.flatMap(l=>l.g), NETZ=d3.geoGraticule().step([15,15])();
// Echte Lage der Badenkarte: linke obere Ecke bei 7,51° Ost / 49,79° Nord, 2,26 Breitengrade hoch
const ECHT={lon:7.51,lat:49.79,hoch:2.26,breit:2.35}, echtPin=h=>[(h[2]-ECHT.lon)/ECHT.breit*687,(ECHT.lat-h[1])/ECHT.hoch*1000];
let W=0,H=0;
// Ansicht: lon = wo Baden steht, blick = Breite der Bildmitte, zoom, linie, stadt, grenzen, gold (Länderkürzel), stopp (Länge)
let V={lon:8.4,blick:46,zoom:2.3,linie:0,grenzen:true};
function groesse(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);male()}
function schrift(t,x,y,px){g.font=`700 ${px}px -apple-system,"Segoe UI",Roboto,sans-serif`;const w=g.measureText(t).width/2;x=clamp(x,w+6,W-w-6);g.textAlign='center';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#fff';g.strokeText(t,x,y);g.fillStyle='#1f1f1f';g.fillText(t,x,y)}
function male(){
  if(!W)return;
  const h=HEIM[S?S.heim:heim],bl=V.bl??V.lon,echt=V.echt||0,R=Math.min(W,H)*.47*V.zoom,pr=d3.geoOrthographic().rotate([-bl,-V.blick]).scale(R).translate([W/2,H/2]).clipAngle(90).precision(.5);
  const land=(o,q)=>umriss(o,bl,V.blick,R,W/2,H/2,q), pfad=o=>{const q=new Path2D();d3.geoPath(pr,q)(o);return q};
  g.clearRect(0,0,W,H);
  g.fillStyle='#dceefa';g.fill(pfad({type:'Sphere'}));g.strokeStyle='#c3dcec';g.lineWidth=.7;g.stroke(pfad(NETZ));
  g.fillStyle='#c9b89c';
  if(V.grenzen||V.gold){g.strokeStyle='#fff';g.lineWidth=.8;for(const l of LAENDER){const q=land(l.g);g.fillStyle=l.id===V.gold?'#ffd400':'#c9b89c';g.fill(q);g.stroke(q)}}
  else g.fill(land(ALLE));
  if(V.linie){g.globalAlpha=V.linie;g.strokeStyle='#c8102e';g.lineWidth=3;g.stroke(pfad({type:'LineString',coordinates:d3.range(-180,181,2).map(x=>[x,h[1]])}));g.globalAlpha=1}
  const p=pr([V.lon,h[1]]),z0=Math.min(W*.33,H*.4)/1000*(V.gr||1),z=z0*(R*ECHT.hoch*Math.PI/180/1000/z0)**echt,ep=echtPin(h),pin=[mix(h[3][0],ep[0],echt),mix(h[3][1],ep[1],echt)];
  baden(p[0],p[1],pin,z);
  let mini=6;
  if(V.stadt){const s=V.stadt,q=pr([s[3],s[2]]),nord=s[2]>h[1],luft=Math.abs(q[1]-p[1]);mini=clamp(luft*.35,4,6);
    g.setLineDash([6,5]);g.strokeStyle='#1f1f1f';g.lineWidth=2.5;g.stroke(pfad({type:'LineString',coordinates:[[s[3],h[1]],[s[3],s[2]]]}));g.setLineDash([]);
    punkt(q,clamp(luft*.45,5,9),V.farbe);schrift(s[0],q[0],clamp(q[1]+(nord?-16:28),22,H-8),18)}
  // Bade-Lotto: kürzester Weg vom Stopp zum gesuchten Land, wächst während der Kamerafahrt
  if(V.rand&&echt){const c=[V.lon,h[1]],e=d3.geoInterpolate(c,V.rand)(echt),l=pfad({type:'LineString',coordinates:[c,e]});
    g.strokeStyle='#fff';g.lineWidth=9;g.stroke(l);g.strokeStyle='#1f1f1f';g.lineWidth=5;g.stroke(l);
    if(echt===1){const q=pr(V.rand),unten=q[1]>p[1]+8;punkt(q,5,'#1f1f1f');schrift('Dein Stopp',p[0],p[1]+(unten?-14:26),15);
      schrift(V.weg,q[0],q[1]+(unten?28:-14),17)}}
  // Nahe Städte: Heimatort bleibt mit Namen stehen, damit man sieht, woher Baden geflogen kam
  if(V.nah){const q=pr([h[2],h[1]]);if(q[0]>4&&q[0]<W-4){punkt(q,4.5,'#8a5a12');g.font='700 15px -apple-system,"Segoe UI",Roboto,sans-serif';
    const b=g.measureText(h[0]).width/2,w=q[0]>p[0]||(q[1]<140&&q[0]-2*b<165)?1:-1;schrift(h[0],q[0]+w*(b+10),q[1]+(V.stadt&&V.stadt[2]>h[1]?22:-12),15)}}
  punkt(p,mini,'#fff','#c8102e');
}
function punkt(q,r,f,rand='#fff'){g.beginPath();g.arc(q[0],q[1],r,0,7);g.fillStyle=f;g.fill();g.lineWidth=3;g.strokeStyle=rand;g.stroke()}
let lauf=0;
function fahre(ziel,sek,fertig){const id=++lauf,von={...V},t0=performance.now();
  const kurz=(a,b)=>((b-a+540)%360+360)%360-180,dl=kurz(von.lon,ziel.lon),b0=von.bl??von.lon,db=kurz(b0,ziel.bl??ziel.lon);
  const f=()=>{if(id!==lauf)return;const t=ruhig?1:clamp((performance.now()-t0)/sek/1000,0,1),e=ease(t);
    V.lon=((von.lon+dl*e+540)%360)-180;for(const k of['blick','linie'])if(ziel[k]!=null)V[k]=mix(von[k],ziel[k],e);if(ziel.zoom)V.zoom=von.zoom*(ziel.zoom/von.zoom)**e;V.bl=((b0+db*e+540)%360+360)%360-180;V.echt=mix(von.echt||0,ziel.echt||0,e);V.gr=mix(von.gr||1,ziel.gr||1,e);
    if(t>=1)Object.assign(V,ziel.dann||{});male();if(t<1)requestAnimationFrame(f);else fertig&&fertig()};f()}

/* ---------- Ablauf ---------- */
function zeige(id){for(const s of document.querySelectorAll('.screen'))s.classList.toggle('aktiv',s.id===id);scrollTo(0,0);if(id==='spiel')groesse();else lauf++}
// Mischmodus: Was schon dran war, kommt erst wieder, wenn alles andere gespielt ist – über Stufen, Heimatstädte und Besuche hinweg.
// Gemerkt wird je Stadt (bzw. "L:"+Land): wie oft gespielt und wann zuletzt.
let GESEHEN={n:0,s:{}};try{const x=JSON.parse(lies('nn-gesehen'));if(x&&x.s&&Number.isFinite(x.n))GESEHEN=x}catch(e){}
const oft=k=>GESEHEN.s[k]?.[0]||0, zuletzt=k=>GESEHEN.s[k]?.[1]||0;
function gespielt(k){GESEHEN.s[k]=[oft(k)+1,++GESEHEN.n];merk('nn-gesehen',JSON.stringify(GESEHEN))}
// Weltgegend: eu Europa, as Fernost und Zentralasien, am Amerika, or Orient und Nordafrika
const ORIENT=['Türkei','Georgien','Aserbaidschan','Irak','Iran','Marokko','Tunesien','Ägypten','Vereinigte Arabische Emirate'];
const gegend=x=>x[3]<-25?'am':ORIENT.includes(x[1])?'or':x[3]>59?'as':'eu';
// Feste, gut gemischte Reihenfolge: Jeder Eintrag bekommt einen Platz zwischen 0 und 1. Innerhalb jeder Weltgegend sind die
// Plätze gleichmäßig verteilt, darum ist in jeder Runde etwas aus Europa, Asien und Amerika dabei.
const PLATZ={};{const r=rng(20261231),teile={};
  for(const x of STAEDTE){const g=gegend(x)+(x[2]>48.8?'n':'s');(teile[g]??=[]).push(x[0])}
  for(const l of Object.values(teile))mische(l,r).forEach((n,i)=>PLATZ[n]=(i+r())/l.length);
  mische(LAENDER.map(l=>l.id),r).forEach((id,i,a)=>PLATZ['L:'+id]=i/a.length)}
// Einstieg in die Reihenfolge nach der Uhr: Auch wenn das Gerät nichts speichern darf, geht es beim nächsten Öffnen weiter hinten los
let EINSTIEG=Date.now()/(42*60e3)%1;
const dran=k=>(PLATZ[k]-EINSTIEG+1)%1;
const reihe=(l,name)=>{const min=oft(name(l[0]));return l.sort((a,b)=>min?zuletzt(name(a))-zuletzt(name(b)):dran(name(a))-dran(name(b)))};
// Holt anzahl Einträge: immer zuerst die am seltensten gespielten. gruppe() teilt den Vorrat auf, passt() begrenzt einzelne Gruppen
function ziehe(r,vorrat,anzahl,name,gruppe=()=>'',passt=()=>true){const o=[];
  for(const stufe of [...new Set(vorrat.map(x=>oft(name(x))))].sort((a,b)=>a-b)){
    const teile={};for(const x of vorrat)if(oft(name(x))===stufe)(teile[gruppe(x)]??=[]).push(x);
    for(const t of Object.values(teile))reihe(t,name);
    const alle=Object.values(teile).reduce((a,t)=>a+t.length,0),soll={},hat={},n=anzahl-o.length;for(const g in teile){soll[g]=teile[g].length/alle*n+r()*.3;hat[g]=0}
    // Immer die Gruppe, die ihrem Anteil am weitesten hinterherhinkt: So werden alle Gruppen gleichzeitig leer
    while(o.length<anzahl){const g=Object.keys(teile).filter(g=>teile[g].length&&passt(o,teile[g][0])).sort((a,b)=>(soll[b]-hat[b])-(soll[a]-hat[a]))[0];if(g===undefined)break;o.push(teile[g].shift());hat[g]++}
    if(o.length>=anzahl)break}
  return mische(o,r)}
// Deutsche Städte nur bis 100 km Entfernung: Dass Rostock nördlicher liegt, weiß jeder
const entfernt=(h,s)=>d3.geoDistance([HEIM[h][2],HEIM[h][1]],[s[3],s[2]])*6371;
const vorrat=(h,st)=>{const b=HEIM[h][1],q=STUFEN[st];return STAEDTE.filter(s=>{const d=Math.abs(s[2]-b);return d>=q.von&&d<=(gegend(s)==='eu'?q.eu:q.bis)&&(s[1]!=='Deutschland'||entfernt(h,s)<=100)})};
// Höchstens 6 aus Europa, mit dem Orient zusammen höchstens 7: Dann bleiben immer mindestens 3 aus Asien oder Amerika
const mix7=(o,x)=>{const g=gegend(x),z=k=>o.filter(y=>gegend(y)===k).length;return g==='eu'?z('eu')<6&&z('eu')+z('or')<7:g==='or'?z('or')<2&&z('eu')+z('or')<7:z(g)<6};
// Reihenfolge: nie dreimal hintereinander dieselbe Gegend, und nach zweimal Europa kommt Asien oder Amerika (auch über die Rundengrenze)
let VORHER=[];
function ordne(l,r){let best=l,fehler=99;
  for(let v=0;v<400&&fehler;v++){const rest=mische(l,r),o=[],g=VORHER.slice(-2);let f=0;
    while(rest.length){const [a,b]=g.slice(-2),darf=x=>{const k=gegend(x);return !(a===b&&(k===a||a==='eu'&&k==='or'))};
      let i=rest.findIndex(darf);if(i<0){i=0;f++}const x=rest.splice(i,1)[0];o.push(x);g.push(gegend(x))}
    if(f<fehler){fehler=f;best=o}}
  return best}
const auswahlListe=(r,h,st)=>{const b=HEIM[h][1];return ordne(ziehe(r,vorrat(h,st),RUNDEN,s=>s[0],s=>gegend(s)+(s[2]>b),(o,x)=>mix7(o,x)&&o.filter(y=>y[2]>b===x[2]>b).length<8),r)}; // höchstens 8 auf derselben Seite
function lottoZiele(r,h){const km={};for(const [id,a,b] of WELT.x[h])km[id]=Math.max(km[id]||0,(b-a)*111.3*Math.cos(HEIM[h][1]*Math.PI/180));
  return ziehe(r,Object.keys(km).filter(id=>km[id]>300&&id!=='DEU'),LOTTO,id=>'L:'+id)}
function starte(h,st,seed,fest){
  if(!Number.isFinite(seed))seed=Math.floor(Math.random()*1e9);const r=rng(seed),r2=rng(seed+7);
  S={heim:h,st,seed,liste:fest?fest.liste:auswahlListe(r,h,st),ziele:fest?fest.ziele:lottoZiele(r,h),start:[r2(),r2(),r2()],josef:3+Math.floor(r2()*5),i:0,pkt:0,ok:0,lotto:0,leben:LEBEN,verlauf:[]};
  $('punkte').textContent=0;$('kompass').style.opacity=1;zeige('spiel');frage()}
function karte(titel,text,kl){$('karte').className=kl||'';$('karte').innerHTML='<strong></strong><span></span>';$('karte').firstChild.textContent=titel;$('karte').lastChild.textContent=text.replaceAll('Baden-Baden','Baden\u2011Baden')}
function knopf(w){$('wahl').hidden=w!=='wahl';$('stopp').hidden=w!=='stopp';$('weiter').hidden=w!=='weiter'}
// Badischer Kompass: ruht auf Num (Osten), zeigt nach dem Tipp auf Nuff oder Nunner
function nadel(grad){$('nadel').style.transform=`rotate(${grad}deg)`}
function kopf(){$('punkte').textContent=S.pkt;$('herzen').textContent='❤️'.repeat(S.leben)+'🤍'.repeat(LEBEN-S.leben);$('herzen').setAttribute('aria-label',S.leben+' Leben')}
function frage(){const s=S.liste[S.i],h=HEIM[S.heim];lauf++;
  V={lon:h[2],blick:h[1]-3,zoom:2.3,linie:0,grenzen:true};male();kopf();nadel(90);
  $('lLinks').innerHTML=`Stadt <b>${S.i+1}</b>/${RUNDEN}`;karte(s[0],`${s[1]} – nuff oder nunner vun ${h[0]}?`);knopf('wahl')}
function antwort(nuff){if($('wahl').hidden)return;
  const s=S.liste[S.i],h=HEIM[S.heim],nord=s[2]>h[1],ok=nuff===nord,km=Math.abs(s[2]-h[1])*111.2;
  if(ok){S.pkt++;S.ok++}else S.leben--;S.verlauf.push([s,ok]);gespielt(s[0]);VORHER=[...VORHER,gegend(s)].slice(-2);S.i++;knopf('');kopf();
  karte(s[0],'Mol gucke …');nadel(nord?0:180);
  if(S.i===S.josef&&!ruhig){const j=$('huscher');j.classList.remove('lauf');void j.offsetWidth;j.classList.add('lauf')}
  const weit=Math.abs(s[2]-h[1]);
  // Stadt in der Nähe? Dann fliegt Baden in echter Größe hin, sonst täuscht die Lage. Der Heimatort bleibt markiert.
  const weg=d3.geoDistance([h[2],h[1]],[s[3],s[2]])*180/Math.PI,nah=weg<13;
  const dicht=weg<1.6;
  const bildE={lon:dicht?h[2]:s[3],bl:dicht?mix(h[2],s[3],.5):s[3],blick:mix(h[1],s[2],.5),zoom:clamp(.38/(.47*weg*Math.PI/180),2.4,dicht?18:11),linie:1,echt:1};
  const fern=nah?{...bildE,zoom:Math.max(bildE.zoom*.5,2.4)}:{lon:s[3],blick:mix(h[1],s[2],.5)-4,zoom:weit>14?1.25:weit>6?1.7:2.4,linie:1,gr:.8};
  V.nah=nah;fahre({...(nah?bildE:fern),dann:{stadt:s,farbe:ok?'#2e7d32':'#c8102e'}},1.7,()=>{
    karte(ok?'Stimmt!':'Nai, leider nitt!',`${s[0]} ligt ${zahl(km<100?km:Math.round(km/10)*10)} km ${nord?'nördlicher':'südlicher'} als ${h[0]}. ${s[4]||''}`,ok?'ok':'nix');
    knopf('weiter');$('weiter').textContent=S.leben<1?'Ergebnis':S.i>=RUNDEN?'Zum Bade-Lotto':'Weiter';
    $('weiter').onclick=()=>S.leben<1?ende():S.i>=RUNDEN?lottoIntro():frage();
    if(nah){const id=lauf,z=Math.min(.24/(.47*weit*Math.PI/180),45),raus=()=>{const i2=lauf;setTimeout(()=>{if(i2===lauf)fahre(fern,1.5)},2400)};
      // Sieht man die Lücke noch nicht, fährt die Karte ein zweites Mal heran
      setTimeout(()=>{if(id!==lauf)return;if(z>bildE.zoom*1.5)fahre({...bildE,bl:s[3],zoom:z},1.4,raus);else fahre(fern,1.4)},z>bildE.zoom*1.5?900:3000)}
    else lupe(fern,mix(h[1],s[2],.5),weit)})}
// Kleine Abstände: kurz heranfahren, bis man die Lücke gut sieht, dann wieder zurück
function lupe(fern,mitte,weit){const z=Math.min(.24/(.47*weit*Math.PI/180),45);if(z<fern.zoom*1.35)return;
  fahre({...fern,blick:mitte,zoom:z,echt:1},1.3,()=>{const id=lauf;setTimeout(()=>{if(id===lauf)fahre(fern,1.3)},2200)})}

/* ---------- Bonusrunde ---------- */
function lottoIntro(){nadel(90);S.l=0;$('lLinks').innerHTML='<b>Bade-Lotto</b>';$('herzen').textContent='';lauf++;
  V={lon:HEIM[S.heim][2],blick:36,zoom:1,linie:1,grenzen:false,gr:.7};male();
  karte('Bonusrunde!','Bade fliegt um d\'Welt, awwer ohne Grenze. Drück uff Stopp, wenn d\' überm g\'suchte Land bisch. Bis zu 3 Punkte pro Flug.');
  knopf('weiter');$('weiter').textContent='Los geht\'s';$('weiter').onclick=flug}
function flug(){$('kompass').style.opacity=1;const id=++lauf,h=HEIM[S.heim],ziel=S.ziele[S.l],v=STUFEN[S.st].tempo+S.l*5;
  // Start mindestens 60 Grad vor dem Ziel
  const iv=WELT.x[S.heim].filter(x=>x[0]===ziel).sort((a,b)=>(b[2]-b[1])-(a[2]-a[1]))[0],s0=iv[1]-60-S.start[S.l]*150;
  V={lon:s0,blick:36,zoom:1,linie:1,grenzen:false,gr:.7};$('lLinks').innerHTML=`Bade-Lotto <b>${S.l+1}</b>/${LOTTO}`;
  karte(NAME[ziel],'Stopp drücke, wenn Bade drüber fliegt!');knopf('stopp');
  const t0=performance.now();let l=s0;
  const f=()=>{if(id!==lauf)return;const w=(performance.now()-t0)/1000*v;l=s0+w;V.lon=((l+540)%360+360)%360-180;male();if(w>720)halt();else requestAnimationFrame(f)};
  const halt=()=>{if(id!==lauf)return;lauf++;$('stopp').onclick=null;landung(((l+540)%360+360)%360-180,ziel,iv,h)};
  $('stopp').onclick=halt;requestAnimationFrame(f)}
// Kürzester Weg von einem Punkt zu einem Land, egal in welche Richtung: {km, lon, lat des nächsten Grenzpunkts}
function naechster(lon,lat,id){const rad=Math.PI/180,P=[Math.cos(lat*rad)*Math.cos(lon*rad),Math.cos(lat*rad)*Math.sin(lon*rad),Math.sin(lat*rad)];let best=9,Q=P;
  for(const poly of LAENDER.find(l=>l.id===id).g)for(const r of poly)for(let i=0;i+5<r.length;i+=3){
    const ax=r[i],ay=r[i+1],az=r[i+2],dx=r[i+3]-ax,dy=r[i+4]-ay,dz=r[i+5]-az,l=dx*dx+dy*dy+dz*dz,t=l?clamp(((P[0]-ax)*dx+(P[1]-ay)*dy+(P[2]-az)*dz)/l,0,1):0;
    const x=ax+dx*t,y=ay+dy*t,z=az+dz*t,d=(P[0]-x)**2+(P[1]-y)**2+(P[2]-z)**2;if(d<best){best=d;Q=[x,y,z]}}
  const a=2*Math.asin(Math.min(1,Math.sqrt(best)/2));
  return{km:a*6371,grad:a/rad,lon:Math.atan2(Q[1],Q[0])/rad,lat:Math.asin(clamp(Q[2]/Math.hypot(...Q),-1,1))/rad}}
function landung(lon,ziel,iv,h){
  const drin=WELT.x[S.heim].some(([id,a,b])=>id===ziel&&lon>=a&&lon<=b),q=drin?null:naechster(lon,h[1],ziel),km=drin?0:q.km,
    p=drin?3:km<=400?2:km<=1000?1:0,n=NAME[ziel],weg=zahl(Math.max(10,Math.round(km/10)*10))+' km';
  S.pkt+=p;S.lotto+=p;gespielt('L:'+ziel);$('punkte').textContent=S.pkt;knopf('');
  Object.assign(V,{gold:ziel,rand:q&&[q.lon,q.lat],weg});$('kompass').style.opacity=drin?1:0;
  const fertig=()=>{karte(drin?'Volltreffer! +3':p?`Knapp danebbe! +${p}`:'Danebbe! +0',drin?`Bade isch genau über ${['USA','Slowakei','Mongolei','Ukraine'].includes(n)?'de '+n:n}.`:`Es fehle ${weg} bis zum gelbe Land: ${n}.`,p?'ok':'nix');
    knopf('weiter');S.l++;$('weiter').textContent=S.l<LOTTO?'Nägschder Flug':'Ergebnis';$('weiter').onclick=()=>S.l<LOTTO?flug():ende()};
  if(drin)return fahre({lon,blick:40,zoom:1.35,gr:.7},.6,fertig);
  const m=d3.geoInterpolate([lon,h[1]],[q.lon,q.lat])(.5);
  fahre({lon,bl:m[0],blick:clamp(m[1]-3,20,70),zoom:clamp(.42/(.47*q.grad*Math.PI/180),1.3,10),echt:1},1.6,fertig)}

/* ---------- Ende, Bestwert, Duell ---------- */
const rk=(h,st)=>`nn-best-${h}-${st}`;
function ende(){const h=HEIM[S.heim],alt=+lies(rk(S.heim,S.st))||0;if(S.pkt>alt)merk(rk(S.heim,S.st),S.pkt);
  $('eTitel').textContent=S.leben<1?'Kei Lebe meh!':'Runde g\'schafft!';
  $('ePkt').innerHTML=`${S.pkt}<small> / ${MAX}</small>`;
  $('eUnter').textContent=`${S.ok} Städte richtig, ${S.lotto} ${S.lotto===1?"Punkt":"Punkte"} im Bade-Lotto · ${h[0]}, ${STUFEN[S.st].n}`;
  $('eAbz').innerHTML=S.pkt===MAX?'<span class="abz">🏅 Alles richtig – Weltmeischder!</span>':S.ok===RUNDEN?'<span class="abz">🏅 Alle 10 Städte g\'wusst!</span>':'';
  {const v=vorrat(S.heim,S.st),neu=v.filter(x=>!oft(x[0])).length;
  $('eRek').textContent=(S.pkt>alt&&S.pkt?'🎉 Neuer Bestwert! ':alt?`Dein Bestwert: ${alt}. `:'')+(neu?`In dere Stuf warte noch ${neu} neue Städt.`:'In dere Stuf hasch alle Städt schon g\'sehne, jetz wird neu g\'mischt.')}
  const D=DUELL&&DUELL.seed===S.seed&&DUELL.st===S.st&&DUELL.heim===S.heim?DUELL:null;
  $('duellErg').textContent=!D?'':S.pkt>D.pkt?`⚔️ Duell gewonnen! Gegner: ${D.pkt}`:S.pkt<D.pkt?`⚔️ Duell verloren. Gegner: ${D.pkt}`:`⚔️ Unentschieden! Beide ${D.pkt}`;
  const z=[...S.verlauf.map(([s,ok])=>({n:s[0],b:s[2],k:ok?'':'f',m:ok?'✅':'❌'})),{n:h[0],b:h[1],k:'h',m:''}].sort((a,b)=>b.b-a.b);
  $('leiter').innerHTML=z.map(x=>`<div class="${x.k}"><span>${x.m} ${x.n}</span><span>${x.b.toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1})}° N</span></div>`).join('');
  if($('zurReise').getAttribute('href').startsWith('../'))$('zurReise').href='../weltreise/?h='+S.heim;
  zeige('ende')}
async function teile(){const url=`${LINK}?h=${S.heim}&st=${S.st}&s=${S.seed}&p=${S.pkt}&c=${S.liste.map(x=>STAEDTE.indexOf(x).toString(36).padStart(2,'0')).join('')}&z=${S.ziele.join('-')}`,text=`Nuff oder nunner? Ich häb ${S.pkt} vun ${MAX} Punkte g'schafft (${HEIM[S.heim][0]}, ${STUFEN[S.st].n}). Schaffsch du meh?`;
  if(navigator.share){try{await navigator.share({title:'Nuff oder nunner?',text,url});return}catch(e){if(e.name==='AbortError')return}}
  location.href='https://wa.me/?text='+encodeURIComponent(text+' '+url)}
function startseite(){
  $('heim').innerHTML=Object.entries(HEIM).map(([k,h])=>`<button data-h="${k}" class="${k===heim?'an':''}" aria-pressed="${k===heim}">${h[0]}</button>`).join('');
  $('stufen').innerHTML=Object.entries(STUFEN).map(([k,s])=>{const b=lies(rk(heim,k)),v=vorrat(heim,k),g=v.filter(x=>oft(x[0])).length;return`<button class="stufe" data-st="${k}">${b?`<small>Bestwert ${+b}</small>`:''}<b>${s.n}</b><span>${s.t}<br>${g} vun ${v.length} Städt schon g'spielt</span></button>`}).join('');
  for(const b of $('heim').children)b.onclick=()=>{heim=b.dataset.h;merk('nn-heim',heim);startseite()};
  for(const b of $('stufen').children)b.onclick=()=>starte(heim,b.dataset.st)}
{const p=new URLSearchParams(location.search),h=p.get('h'),st=p.get('st'),seed=parseInt(p.get('s'),10),pkt=parseInt(p.get('p'),10);
  // Der Link enthält Städte und Lotto-Länder, damit beide genau dieselbe Runde spielen
  const liste=((p.get('c')||'').match(/../g)||[]).map(x=>STAEDTE[parseInt(x,36)]),ziele=(p.get('z')||'').split('-').filter(z=>Object.hasOwn(HEIM,h||'')&&WELT.x[h].some(x=>x[0]===z));
  if(Object.hasOwn(HEIM,h||'')&&!st){heim=h;startseite()}
  if(Object.hasOwn(HEIM,h||'')&&Object.hasOwn(STUFEN,st||'')&&Number.isFinite(seed)&&pkt>=0&&pkt<=MAX&&liste.length===RUNDEN&&liste.every(Boolean)&&ziele.length===LOTTO){DUELL={heim:h,st,seed,pkt};
    $('banner').innerHTML=`<b>⚔️ Du bisch rausg'fordert!</b><br>${HEIM[h][0]}, Stufe ${STUFEN[st].n}, gleiche Städte. Zu schlagen: <b>${pkt} Punkte</b><button class="gross" id="annehmen">Duell annehmen</button>`;
    $('banner').hidden=false;$('annehmen').onclick=()=>starte(h,st,seed,{liste,ziele})}}
$('nuff').onclick=()=>antwort(true);$('nunner').onclick=()=>antwort(false);
$('nochmal').onclick=()=>starte(S.heim,S.st);$('auswahl').onclick=()=>{startseite();zeige('start')};$('duell').onclick=teile;
addEventListener('keydown',e=>{if(e.key==='ArrowUp'&&!$('wahl').hidden&&S){e.preventDefault();antwort(true)}if(e.key==='ArrowDown'&&!$('wahl').hidden&&S){e.preventDefault();antwort(false)}});
img.onload=male;new ResizeObserver(groesse).observe(cv);startseite();
window.nnPruef=()=>Object.keys(HEIM).flatMap(h=>Object.keys(STUFEN).map(st=>{const l=auswahlListe(rng(5),h,st);return[h,st,new Set(l).size,l.filter(s=>s[2]>HEIM[h][1]).length,lottoZiele(rng(5),h).length].join(' ')}));
window.nnStand=()=>S;
window.nnTest={gegend,vorher:x=>{VORHER=x},einstieg:x=>{EINSTIEG=x%1},vergiss:()=>{GESEHEN={n:0,s:{}}},ziehe:auswahlListe,ziele:lottoZiele,gespielt,vorrat,rng,link:()=>`?h=${S.heim}&st=${S.st}&s=${S.seed}&p=9&c=${S.liste.map(x=>STAEDTE.indexOf(x).toString(36).padStart(2,'0')).join('')}&z=${S.ziele.join('-')}`};
}
