// 캐시 이름은 배포마다 올린다(index.html의 APP_V, version.json과 같은 숫자)
const C="thousand-v10",F=["./","index.html","manifest.webmanifest?v=10","icon.svg?v=10","icon-192.png?v=10","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// 네트워크 우선 + 브라우저 HTTP 캐시 건너뛰기(no-store). 오프라인일 때만 저장본 사용
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  if(r.url.includes("version.json"))return;
  e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:r.mode==="navigate"})))});
