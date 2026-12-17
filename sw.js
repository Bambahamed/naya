const cache='naya-v11'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./app.js','./manifest.webmanifest','./192.png','./512.png','./naya-maskable-192.png','./naya-maskable-512.png'])))
self.onmessage=e=>{if(e.data==='skip')self.skipWaiting()}
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request)))}
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==cache).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))
