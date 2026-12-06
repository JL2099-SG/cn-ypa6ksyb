const CACHE='lap-20261206213727';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  const isPage=r.mode==='navigate'||r.url.endsWith('/')||r.url.endsWith('index.html');
  if(isPage){
    // Red primero (versión nueva si hay cobertura), caché si no la hay
    e.respondWith(Promise.race([
      fetch(r.url,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return res;}),
      new Promise((_,rej)=>setTimeout(rej,4000))
    ]).catch(()=>caches.match('./index.html')));
  } else {
    e.respondWith(caches.match(r).then(m=>m||fetch(r)));
  }
});
