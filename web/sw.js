const key='hg3-retro-100-v6';
const files=['./','./index.html','./style.css','./games.js','./themes.js','./render.js','./main.js','./platform.js','./icon192.png','./icon512.png','./app.webmanifest'];
// Bypass the HTTP cache so a new cache never stores stale copies.
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hg3-retro-100-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Network first so updates show on the next load; the cache is the offline fallback.
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){let copy=r.clone();caches.open(key).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))))});
