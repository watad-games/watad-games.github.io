/* يحفظ العرض على الجهاز في مكانين، عشان يفتح بدون نت حتى لو انمسح واحد منهم */
const C='jd-lesson-1',DB='jd-lesson';
const db=()=>new Promise((y,n)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
const put=async t=>{const d=await db();await new Promise((y,n)=>{const x=d.transaction('f','readwrite');x.objectStore('f').put(t,'page');x.oncomplete=y;x.onerror=()=>n(x.error)});d.close()};
const get=async()=>{const d=await db();const v=await new Promise((y,n)=>{const r=d.transaction('f').objectStore('f').get('page');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});d.close();return v};
const H={headers:{'content-type':'text/html; charset=utf-8'}};
async function fresh(){const r=await fetch('./index.html',{cache:'no-store'});if(!r.ok)throw 0;const t=await r.text();if(!t.includes('</html>')||!t.includes('jdlesson'))throw 0;await put(t);const c=await caches.open(C);await c.put('./index.html',new Response(t,H));return t}
self.addEventListener('install',e=>e.waitUntil(fresh().then(()=>caches.open(C)).then(c=>c.addAll(['manifest.webmanifest','icon-192.png','icon-512.png']).catch(()=>{})).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='saved?')e.waitUntil(get().then(t=>e.ports[0].postMessage(t?'ok':'no')).catch(()=>{}))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const t=await get().catch(()=>null);if(t){e.waitUntil(fresh().catch(()=>{}));return new Response(t,H)}const c=await caches.open(C).then(c=>c.match('./index.html')).catch(()=>null);return c||fetch(q)})());return}
 e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
