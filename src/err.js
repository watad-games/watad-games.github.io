/* وصول أخطاء الألعاب لحالها (Sentry): ينحط قبل كل شي في index.html، والنسخة بدون نت (offline.html) ما فيها.
   ما يطلع من الجهاز: أسماء، كلام مكتوب، أسئلة، رابط الصفحة، رمز الغرفة، رقم الجهاز. و user.geo=hidden عشان Sentry ما يحط مدينة الجهاز من عنوان النت.
   رسالة الخطأ تنفلتر كلمة كلمة: ما يبقى إلا كلام المتصفح المعروف وأسماء من كود الموقع نفسه، والباقي يصير «…».
   نفس الخطأ يوصل مرة كل ٣ أيام من الجهاز، و٤ أخطاء بالكثير في اليوم. بدون نت ينحفظ في الجهاز ويوصل بعدين. */
(function(){
var SITE="@@SITE@@",HOST="@@HOST@@",REL="@@REL@@",URLE="@@URL@@",KEY="werr_"+SITE;
var LIVE=location.hostname===HOST,MAXD=4,AGAIN=3*864e5,KEEP=14*864e5;
window.WERR=function(){};
var OURS=/^(index\.html|enjad3d\.js|madina3d\.js|fbsdk\.js|qcards\.js|qrcode\.min\.js)$/;
var SKIP=/failed to fetch|networkerror|load failed|network ?request|the operation was aborted|the play\(\) request|not allowed by the user agent|resizeobserver loop|^script error|importscripts|service ?worker/i;
var SKIPN=/^(AbortError|NotAllowedError|NetworkError|SecurityError|QuotaExceededError)$/;
var WORDS=(" a access anonymous async accessing accessed allocation already an and any argument arguments array arraybuffer as assign assignment at audio available bad be because before being bigint block boolean buffer but by call called callback can cannot canvas can't character class compile const constructor context control convert converting could create data decode deep defined delete descriptor destructure destructured did does doesn't element empty end error evaluating exceeded execute expected expression extensible failed find float32array for found from function get getter global gl has have identifier ids illegal in index indexeddb infinite initialization initialized input inserted instance instanceof integer into invalid invocation is it iterable iterator json key length lexical link literal load lost map max maximum memory method missing module must name nan new no node non not null number object of offset on only operation operator or out outside parameter parameters parse pattern position possible private program promise property properties prototype range read reading recursion redeclaration reference regular rejected removed required result return right script set setter setting valid shader side size source stack start stopped string strict structure symbol syntax tag texture that the this to token too type typed uint8array unable undefined unexpected unhandled unknown unterminated use used value values variable variables view was webgl webgl2 when while with without write ").split(" ");
var DW={},seen={},total=0,trail=[],busy=false,code=null;
WORDS.forEach(function(w){if(w)DW[w]=1;});
function txt(){if(code===null){code="";try{var s=document.scripts;for(var i=0;i<s.length;i++)if(!s[i].src&&s[i].textContent.length>1e5)code+=s[i].textContent;}catch(e){}}return code;}
/* اسم موجود في كود الموقع بصيغة .name أو function name( يعني مو اسم شخص */
function inCode(t){var s=txt(),k="."+t,i=-1;while((i=s.indexOf(k,i+1))>=0){var c=s.charAt(i+k.length);if(!/[\w$]/.test(c))return true;}return s.indexOf("function "+t+"(")>=0;}
var CM={},CN=0;
function clean(m){m=String(m==null?"":m).slice(0,400);if(CM.hasOwnProperty(m))return CM[m];if(++CN>60){CM={};CN=1;}return CM[m]=clean1(m);}
function clean1(m){m=m.replace(/https?:[^\s'")]+/g,"…");
 return m.replace(/[A-Za-z_$][\w$]*(?:'t\b)?|\d+|[^\x20-\x7e]+/g,function(t){
  if(/^\d/.test(t))return t.length<4?t:"…";if(/^[^\x20-\x7e]/.test(t))return "…";
  if(t.length<3||DW[t.toLowerCase()])return t;return inCode(t)?t:"…";}).replace(/…(?:[\s"'.,:;@%+\/\\\-]*…)+/g,"…").slice(0,200);}
function tok(x){x=String(x==null?"":x);return /^[a-zA-Z0-9_]{1,16}$/.test(x)?x:"";}
function base(u){return String(u||"").split(/[?#]/)[0].split("/").pop()||"index.html";}
function frames(st){var out=[],bad=0;String(st||"").split("\n").slice(0,40).forEach(function(l){
  var m=/^\s*at (?:(.*?) \()?(.*?):(\d+):(\d+)\)?\s*$/.exec(l)||/^(?:(.*?)@)?(.*?):(\d+):(\d+)\s*$/.exec(l);if(!m)return;
  if(/-extension:|^webkit-masked/.test(m[2])){bad++;return;}
  var o=m[2].replace(/^.*? \(/,""),own=o.indexOf(location.origin)===0||/^\//.test(o),f=base(o);if(!own&&!/cdnjs\.cloudflare\.com/.test(o)||!OURS.test(f)){bad++;return;}
  out.push({filename:"app:///"+f,"function":m[1]?clean(m[1]):"?",lineno:+m[3],colno:+m[4],in_app:true});});
 return {f:out.slice(0,20).reverse(),bad:bad};}
function ctx(){var o={site:SITE,game:"none",screen:"",who:"",net:navigator.onLine===false?"off":"on"};
 try{var g=window.G,l=window.L;if(g){o.screen=tok(g.v);if(!/^(setup|home|win|lobby)$/.test(g.v||"")&&tok(g.game)){o.game=tok(g.game);try{o.game_name=String(gname(g.game)).slice(0,30);}catch(e){}}o.teams=String((g.teams||[]).length);}
  if(l)o.who=l.tv?"tv":window.REMOTE?"remote":tok(l.mode);}catch(e){}
 try{o.view3d=document.documentElement.classList.contains("njfs")?"yes":"no";}catch(e){}
 Object.keys(o).forEach(function(k){if(!o[k])delete o[k];});return o;}
/* نوع المتصفح والنظام ورقم إصدارهم بس */
function dev(){var u=navigator.userAgent||"",f=function(l){for(var i=0;i<l.length;i++){var m=l[i][1].exec(u);if(m)return {name:l[i][0],version:String(m[1]||"").replace(/_/g,".").slice(0,8)};}return {name:"other"};};
 return {b:f([["Edge",/Edg\w*\/(\d+)/],["Samsung Internet",/SamsungBrowser\/(\d+)/],["Chrome",/(?:Chrome|CriOS)\/(\d+)/],["Firefox",/(?:Firefox|FxiOS)\/(\d+)/],["Safari",/Version\/(\d+[.\d]*).*Safari/]]),
  o:f([["Android",/Android (\d+)/],["iOS",/(?:iPhone|CPU) OS (\d+_?\d*)/],["Windows",/Windows NT (\d+)/],["macOS",/Mac OS X (\d+_?\d*)/],["ChromeOS",/CrOS()/],["Linux",/Linux()/]])};}
function rd(){try{var d=JSON.parse(localStorage.getItem(KEY)||"{}");return {q:d.q||[],s:d.s||{},d:d.d||"",n:d.n||0,w:d.w||0};}catch(e){return {q:[],s:{},d:"",n:0,w:0};}}
function wr(d){try{localStorage.setItem(KEY,JSON.stringify(d));return true;}catch(e){return false;}}
function id(){var s="",a=null;try{a=crypto.getRandomValues(new Uint8Array(16));}catch(e){}for(var i=0;i<16;i++)s+=("0"+(a?a[i]:Math.floor(Math.random()*256)).toString(16)).slice(-2);return s;}
function make(name,msg,fr,how,handled){var now=Date.now(),c=ctx(),n=navigator,v=dev();
 return {event_id:id(),timestamp:now/1000,platform:"javascript",level:"error",release:REL,environment:LIVE?"live":"trial",transaction:c.site+"/"+c.game,tags:c,
  exception:{values:[{type:name,value:msg,stacktrace:fr.length?{frames:fr}:undefined,mechanism:{type:how,handled:!!handled}}]},
  breadcrumbs:{values:trail.map(function(x){return {timestamp:x[1]/1000,category:"button",message:x[0]};})},
  user:{geo:{region:"hidden"}},
  contexts:{browser:v.b,os:v.o,screen:{type:"screen",size:window.innerWidth+"x"+window.innerHeight,ratio:window.devicePixelRatio||1,memory_gb:n.deviceMemory||0,cores:n.hardwareConcurrency||0}},
  sdk:{name:"custom.games",version:"1.0.0",settings:{infer_ip:"never"}}};}
function add(name,msg,st,how,handled,file,ln,col){
 var raw=name+msg+ln+":"+col;if(total>=20||seen[raw])return;seen[raw]=1;total++;
 if(SKIP.test(msg)||SKIPN.test(name))return;
 var x=frames(st),fr=x.f;if(!fr.length&&x.bad)return;
 if(!fr.length&&file){var f=base(file);if(/-extension:/.test(file)||!OURS.test(f))return;fr=[{filename:"app:///"+f,"function":"?",lineno:ln||0,colno:col||0,in_app:true}];}
 name=/^([A-Z][A-Za-z]{2,24}Error|Error|WebGLContextLost)$/.test(name)?name:"Error";msg=clean(msg);var t=fr[fr.length-1],k=[REL,name,msg,t?t.filename+":"+t.lineno+":"+t.colno:""].join("|"),now=Date.now(),d=rd(),day=new Date(now).toISOString().slice(0,10);
 var h=0;for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;h="k"+(h>>>0).toString(36);
 Object.keys(d.s).forEach(function(z){if(now-d.s[z]>AGAIN)delete d.s[z];});
 if(d.d!==day){d.d=day;d.n=0;}if(d.s[h]||d.n>=MAXD)return;
 var ev=make(name,msg,fr,how,handled);d.s[h]=now;d.n++;d.q.push({e:ev,t:now,c:0});if(d.q.length>10)d.q.shift();
 if(wr(d))setTimeout(flush,1500);else if(total<3)post(ev).catch(function(){});}
function post(ev){return fetch(URLE,{method:"POST",mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",
  body:JSON.stringify({event_id:ev.event_id,sent_at:new Date().toISOString()})+"\n"+JSON.stringify({type:"event"})+"\n"+JSON.stringify(ev)+"\n"});}
/* يرسل المحفوظ واحد واحد. لو Sentry مقفول أو ما فيه نت يبقى محفوظ ويجرب بعدين (٥ مرات بالكثير) */
function flush(){if(busy||navigator.onLine===false)return;var now=Date.now(),d=rd();d.q=d.q.filter(function(x){return x&&x.e&&now-x.t<KEEP&&x.c<5;});if(!d.q.length||d.w>now){return;}
 busy=true;var it=d.q[0];
 function drop(w){var z=rd();z.q=z.q.filter(function(x){return x.e.event_id!==it.e.event_id;});if(w)z.w=w;wr(z);busy=false;if(!w&&z.q.length)setTimeout(flush,1500);}
 post(it.e).then(function(r){if(r.status===429){var s=+(r.headers.get("retry-after")||0);drop(Date.now()+Math.max(s*1000,6*36e5));}else drop(0);},
  function(){var z=rd();z.q.forEach(function(x){if(x.e.event_id===it.e.event_id)x.c++;});wr(z);busy=false;}).catch(function(){busy=false;});}
function err(e,how,handled,file,ln,col){try{
  if(e&&typeof e==="object"&&(e.message||e.stack))add(String(e.name||"Error"),String(e.message||""),e.stack,how,handled,file,ln,col);
  else if(e&&typeof e==="object"&&e.code)add("Error","code "+String(e.code),"",how,handled,file,ln,col);
  else if(typeof e==="string"&&e)add("Error",e,"",how,handled,file,ln,col);}catch(_){}}
window.WCLEAN=clean;/* نفس التنظيف لزر «بلّغ عن خطأ» */
if((!LIVE&&!window.WERRT)||!window.fetch||!window.Promise||!window.JSON)return;
window.WERR=function(e){err(e,"caught",true);};
window.addEventListener("error",function(e){if(!e||!e.message)return;if(e.error&&typeof e.error==="object")err(e.error,"onerror",false,e.filename,e.lineno,e.colno);else err(String(e.message),"onerror",false,e.filename,e.lineno,e.colno);});
window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;if(r&&r.code==="unavailable")return;err(r,"promise",false);});
window.addEventListener("webglcontextlost",function(){try{if(!document.hidden)add("WebGLContextLost","3D view lost","","webgl",false);}catch(_){}},true);
document.addEventListener("click",function(e){try{var b=e.target&&e.target.closest&&e.target.closest("[data-a]"),a=b&&tok(b.getAttribute("data-a"));if(a){trail.push([a,Date.now()]);if(trail.length>8)trail.shift();}}catch(_){}},true);
window.addEventListener("online",function(){setTimeout(flush,3000);});
setTimeout(flush,10000);
})();
