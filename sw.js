const cache='naya-v8'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./app.js','./manifest.webmanifest','./192.png','./512.png','./naya-maskable-192.png','./naya-maskable-512.png'])))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request)))}
self.onactivate=e=>e.waitUntil(caches.delete('naya-v7').then(()=>self.clients.claim()))
