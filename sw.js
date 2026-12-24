// 앱 파일을 휴대폰에 보관해 인터넷 없이도 열리게 한다. 일기는 여기에 담기지 않는다.
const CACHE='ilgijang-v1',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ilgijang-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const fresh=fetch(e.request).then(async r=>{if(r.ok&&!r.redirected)await (await caches.open(CACHE)).put(key,r.clone());return r});
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.match(key).then(hit=>hit||fresh));
});
