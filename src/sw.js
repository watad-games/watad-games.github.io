/* يخزن الموقع عشان يفتح بدون إنترنت
 - C: نسخة الموقع الحالية (الصفحة وملفات الألعاب). ما تنفعّل النسخة الجديدة إلا إذا نزلت كاملة،
   فلو النت ضعيف وقت التحديث تبقى النسخة القديمة شغالة بدون نت.
 - A: الصور وسيارات إنجاد والخطوط: تبقى بين التحديثات، وما ينحذف منها إلا اللي تغيّر. */
var C="__CACHE__";
var A="__ACACHE__";
var AH=__ASSETS__;
var CORE=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./quran.json"];
var MUST=__MUST__;
var OPT=["https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"];
var SCOPE=self.registration.scope;
function rel(u){return u.indexOf(SCOPE)===0?u.slice(SCOPE.length).split("?")[0].split("#")[0]:null;}
function fresh(u){return new Request(new URL(u,SCOPE).href,{cache:"reload"});}
function putA(a,key,res,h){return res.blob().then(function(b){var hd=new Headers(res.headers);hd.set("x-wh",h);return a.put(key,new Response(b,{status:res.status,statusText:res.statusText,headers:hd}));});}
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){
  return Promise.all(CORE.map(function(u){return fetch(fresh(u)).then(function(res){if(!res.ok)throw new Error(u);return c.put(u,res);});}));})
 .then(function(){return caches.open(A).then(function(a){return Promise.all(MUST.map(function(p){var key=SCOPE+p;return a.match(key).then(function(m){if(m&&m.headers.get("x-wh")===AH[p])return;
   return fetch(fresh(key)).then(function(res){if(!res.ok)throw new Error(p);return putA(a,key,res,AH[p]);});});}));});})
 .then(function(){return caches.open(A).then(function(a){return Promise.all(OPT.map(function(u){return a.match(u).then(function(m){if(m)return;
   return fetch(u,{mode:u.indexOf("http")===0?"no-cors":"same-origin"}).then(function(res){if(res&&(res.ok||res.type==="opaque"))return a.put(u,res);});}).catch(function(){});}));});})
 .then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C&&k!==A;}).map(function(k){return caches.delete(k);}));})
 .then(function(){return caches.open(A).then(function(a){return a.keys().then(function(rs){return Promise.all(rs.map(function(r){var p=rel(r.url);if(p===null)return;
   if(!(p in AH))return a.delete(r);return a.match(r).then(function(m){if(!m||m.headers.get("x-wh")!==AH[p])return a.delete(r);});}));});});})
 .then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
 var p=u.origin===location.origin?rel(r.url):null;
 if(p!==null&&Object.prototype.hasOwnProperty.call(AH,p)){var key=SCOPE+p,N=/\?now=(\d)$/.exec(r.url);e.respondWith(caches.open(A).then(function(a){return a.match(key).then(function(m){if(m&&m.headers.get("x-wh")===AH[p])return m;
   return fetch(key+"?v="+AH[p]+(N&&N[1]>0?"&r="+N[1]:"")).then(function(res){if(res&&res.ok){var w=putA(a,key,res.clone(),AH[p]).catch(function(){});/* الصور تنعرض فوراً وتتخزن على راحتها */if(r.destination==="image"||N){try{e.waitUntil(w);}catch(_){}return res;}return w.then(function(){return res;});}return res;},function(){return m||Response.error();});});}));return;}
 var EXT=/^api\.(alquran\.cloud|quran\.com)$/.test(u.hostname)||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.hostname==="cdnjs.cloudflare.com";
 if(EXT){e.respondWith(caches.open(A).then(function(a){return a.match(r).then(function(m){if(m)return m;return fetch(r).then(function(res){if(res&&(res.ok||res.type==="opaque"))a.put(r,res.clone());return res;});});}));return;}
 if(u.origin!==location.origin)return;
 var cached=function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==="navigate"?caches.match("./index.html"):undefined);});};
 var net=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp);});}return res;});
 e.respondWith(new Promise(function(ok){var done=false;var t=setTimeout(function(){cached().then(function(m){if(m&&!done){done=true;ok(m);}});},3500);
  net.then(function(res){if(!done){done=true;clearTimeout(t);ok(res);}},function(){clearTimeout(t);cached().then(function(m){if(!done){done=true;ok(m||Response.error());}});});}));});
