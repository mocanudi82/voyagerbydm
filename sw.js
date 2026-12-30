const C='voyager-v26',T='dm-tiles';const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==T&&!x.startsWith('voyager-tiles')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// cache first: the app opens at once, with or without signal; a fresh copy is fetched in the background for next time
// cache first: the app opens at once, with or without signal; a fresh copy is fetched in the background for next time
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true}).then(m=>{
  const net=fetch(q.url,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const cp=r.clone();return c.put(q,cp).then(()=>r)}return r}).catch(()=>null);
  if(m){e.waitUntil(net);return m}
  return net.then(r=>r||(q.mode==='navigate'?c.match('index.html'):Response.error()))})))});
