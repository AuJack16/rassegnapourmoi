// Prima la rete, così l'edizione è sempre l'ultima; senza rete, l'ultima copia salvata.
const C='rassegna-1',BASE=['./','archivio.html','manifest.webmanifest','icona-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rassegna-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(fetch(r,u.origin===location.origin?{cache:'no-cache'}:{}).then(x=>{
    if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x
  }).catch(async()=>await caches.match(r)||(r.mode==='navigate'&&await caches.match('./'))||Response.error()));
});
