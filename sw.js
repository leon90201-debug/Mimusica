const C='musica-v70',CDN='https://cdnjs.cloudflare.com/ajax/libs/jsmediatags/3.9.5/jsmediatags.min.js';
// la app es obligatoria para instalar la versión nueva; el icono y la librería, no
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
 const fresh=u=>c.add(new Request(u,{cache:'reload'}));await Promise.all([fresh('./'),fresh('index.html')]);
 await Promise.all(['icon.png',CDN].map(u=>c.add(u).catch(()=>{})))}))});
// se borran solo las versiones anteriores de esta app (otras apps del mismo sitio no se tocan)
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('musica-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin&&q.url!==CDN)return;
 e.respondWith((q.mode==='navigate'?fetch(q,{cache:'no-cache'}):fetch(q)).then(r=>{if(r.ok&&r.status===200){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,x)))}return r})
  .catch(()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||Response.error())))});
