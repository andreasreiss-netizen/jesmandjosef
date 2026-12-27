/* Hält den ganzen Rundweg auch ohne Empfang bereit. Die Seite selbst kommt mit Netz immer neu, Bilder und Ton aus dem Vorrat. */
const LAGER='rundweg-0a0de6a7',DATEIEN=["szene-karte.webp", "szene-logo.webp", "szene-gast-nacht.webp", "szene-gast-dunkel.webp", "szene-lumpelied.mp3", "szene-1.jpg", "szene-10.jpg", "szene-11.jpg", "szene-2.jpg", "szene-3.jpg", "szene-4.jpg", "szene-5.jpg", "szene-6.jpg", "szene-7.jpg", "szene-8.jpg", "szene-9.jpg", "szene-heute-dorf.jpg", "szene-heute-wald.jpg", "szene-o.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(LAGER).then(async c=>{await c.add('./');for(const d of DATEIEN)await c.add(d).catch(()=>{})}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rundweg-')&&n!==LAGER).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
if(r.mode==='navigate')return e.respondWith((async()=>{const c=await caches.open(LAGER),alt=await c.match('./'),netz=fetch(r).then(a=>{if(a.ok)c.put('./',a.clone());return a});netz.catch(()=>{});
if(!alt)return netz;return Promise.race([netz.catch(()=>alt),new Promise(f=>setTimeout(()=>f(alt),4000))])})());
e.respondWith((async()=>{const c=await caches.open(LAGER),pfad=r.url.split(/[?#]/)[0],da=await c.match(pfad);if(da)return da;const a=await fetch(r);if(a.status===200&&DATEIEN.some(d=>pfad.endsWith(d)))c.put(pfad,a.clone());return a})())});
