const V="rapidride-v2";
const SHELL=["./","index.html","manifest.webmanifest","logo.png","favicon.png","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"];
const LIBS=["https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap","https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css","https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(SHELL);await Promise.allSettled(LIBS.map(u=>c.add(u)))}).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("rapidride-")&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const save=(req,res)=>{if(res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(req,copy))}return res};
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>save(r,x)).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match("index.html"))));return}
 const lib=["cdnjs.cloudflare.com","fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname);
 // Map tiles and routing are left to the network.
 if(u.origin===location.origin||lib)e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(x=>save(r,x));if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
