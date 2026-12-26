const C='music-save-v1.1';
const FILES=['./','./index.html','./manifest.json','./icon.png','./icon512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys()){if(k==='music-save-v1')await caches.delete(k);}await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;e.respondWith((async()=>{try{return await fetch(e.request);}catch{const c=await caches.open(C);if(e.request.mode==='navigate')return (await c.match('./index.html'))||Response.error();return (await c.match(e.request))||Response.error();}})());});
