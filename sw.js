const V='cl-v12';
const SHELL=["./", "index.html", "manifest.webmanifest", "logo.png", "icon-192.png", "icon-512.png", "config.js", "places.json", "verificar.json", "codex.json", "roads.json", "water.png", "og.png"];
const TILES=["t/0-0-0.webp", "t/1-0-0.webp", "t/1-0-1.webp", "t/1-1-0.webp", "t/1-1-1.webp", "t/2-0-0.webp", "t/2-0-1.webp", "t/2-0-2.webp", "t/2-0-3.webp", "t/2-1-0.webp", "t/2-1-1.webp", "t/2-1-2.webp", "t/2-1-3.webp", "t/2-2-0.webp", "t/2-2-1.webp", "t/2-2-2.webp", "t/2-2-3.webp", "t/3-0-0.webp", "t/3-0-1.webp", "t/3-0-2.webp", "t/3-0-3.webp", "t/3-0-4.webp", "t/3-0-5.webp", "t/3-0-6.webp", "t/3-0-7.webp", "t/3-1-0.webp", "t/3-1-1.webp", "t/3-1-2.webp", "t/3-1-3.webp", "t/3-1-4.webp", "t/3-1-5.webp", "t/3-1-6.webp", "t/3-1-7.webp", "t/3-2-0.webp", "t/3-2-1.webp", "t/3-2-2.webp", "t/3-2-3.webp", "t/3-2-4.webp", "t/3-2-5.webp", "t/3-2-6.webp", "t/3-2-7.webp", "t/3-3-0.webp", "t/3-3-1.webp", "t/3-3-2.webp", "t/3-3-3.webp", "t/3-3-4.webp", "t/3-3-5.webp", "t/3-3-6.webp", "t/3-3-7.webp", "t/3-4-0.webp", "t/3-4-1.webp", "t/3-4-2.webp", "t/3-4-3.webp", "t/3-4-4.webp", "t/3-4-5.webp", "t/3-4-6.webp", "t/3-4-7.webp", "t/3-5-0.webp", "t/3-5-1.webp", "t/3-5-2.webp", "t/3-5-3.webp", "t/3-5-4.webp", "t/3-5-5.webp", "t/3-5-6.webp", "t/3-5-7.webp"];
const CDN=["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css", "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(SHELL.filter(u=>u!=='og.png'));
  for(const u of CDN){try{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}catch(_){}}
  await Promise.all(TILES.map(u=>c.add(u).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);const data=/(places|codex|roads|config)\.(json|js)$/.test(u.pathname);
  e.respondWith((async()=>{const c=await caches.open(V);
    if(data||r.mode==='navigate'){try{const n=await fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'});if(n.ok)c.put(r,n.clone());return n}catch(_){return (await c.match(r))||(await c.match('index.html'))}}
    const hit=await c.match(r);if(hit)return hit;
    try{const n=await fetch(r);if(n.ok&&(u.origin===location.origin||u.host==='cdnjs.cloudflare.com'))c.put(r,n.clone());return n}catch(_){return Response.error()}
  })())});
