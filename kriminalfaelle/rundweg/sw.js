/* Hält den Rundweg auch ohne Empfang bereit. Mit Netz kommt immer die neue Fassung. */
const LAGER='rundweg-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(LAGER).then(c=>c.add('./')).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.mode!=='navigate'||!r.url.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(LAGER),alt=await c.match('./'),netz=fetch(r).then(a=>{if(a.ok)c.put('./',a.clone());return a});netz.catch(()=>{});
if(!alt)return netz;return Promise.race([netz.catch(()=>alt),new Promise(f=>setTimeout(()=>f(alt),4000))])})())});
