self.addEventListener('install',e=>e.waitUntil(caches.open('md-v1').then(c=>c.addAll(['./','manifest.json','icon-192.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('md-v1').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
