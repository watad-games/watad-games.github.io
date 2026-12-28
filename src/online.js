/* ===== النسخة المستقلة: مزامنة عبر MQTT عام، بدون حسابات =====
 الغرف الجديدة (رمز من ٨ خانات) آمنة:
 - كل الرسائل مشفّرة AES-GCM بمفتاح مشتق من رمز الغرفة (PBKDF2)، واسم القناة مشتق منه بعد،
   فاللي يتجسس على الوسيط العام ما يشوف الغرف ولا محتواها.
 - المقدم عنده مفتاح توقيع (ECDSA)، ورمز الغرفة نفسه بصمة مفتاحه العام. حالة اللعبة والبيانات
   لازم تكون موقّعة منه، فاللاعب ما يقدر يصير مقدم بتعديل الرابط.
 الغرف القديمة (رمز من ٥ خانات) تشتغل بالطريقة القديمة عشان ما تضيع بياناتها. */
(function(){
 if(window.claude&&window.claude.use)return;
 window.addEventListener("hashchange",function(){location.reload();});
 try{if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="127.0.0.1"))setTimeout(function(){(window.covReady||function(f){f();})(function(){navigator.serviceWorker.register("sw.js").catch(function(){});});},0);}catch(e){}/* بعد أغلفة الألعاب، عشان ما يزاحمها على النت */
 var BROKERS=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"];
 try{var qb=new URLSearchParams(location.search).get("broker");if(qb)BROKERS=qb.split(",");}catch(e){}
 /* فاير بيس: إذا الهوية فيها عنوان قاعدة (BR.fb) نستخدمها بدل الوسطاء العامين. ?fb=0 يرجّع القديم، و?fb=عنوان للتجربة */
 var FB=(typeof BR!=="undefined"&&BR.fb)||"",FBEMU="";try{var qs0=new URLSearchParams(location.search),qf=qs0.get("fb");if(qf==="0")FB="";else if(qf)FB=qf;FBEMU=qs0.get("fbemu")||"";}catch(e){}
 function hp(){var o={};location.hash.replace(/^#/,"").split("&").forEach(function(kv){var p=kv.split("=");if(p[0])o[p[0]]=decodeURIComponent(p[1]||"");});return o;}
 var H=hp(),SOLO="solo" in H;
 var ROOMC=(H.r||"").toUpperCase().replace(/[^A-Z0-9]/g,""),KEY=H.k||"";
 var enc=new TextEncoder(),dec=new TextDecoder(),SUB=(window.crypto&&crypto.subtle)||null,AL="ABCDEFGHJKMNPQRSTUVWXYZ23456789";
 /* --- أدوات التشفير --- */
 function b64u(b){var s="";for(var i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
 function ub64(s){s=String(s).replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";var t=atob(s),b=new Uint8Array(t.length);for(var i=0;i<t.length;i++)b[i]=t.charCodeAt(i);return b;}
 function hex(b){return Array.from(b).map(function(x){return (x<16?"0":"")+x.toString(16);}).join("");}
 function codeOf(raw){return SUB.digest("SHA-256",raw).then(function(h){h=new Uint8Array(h);var s="";for(var i=0;i<8;i++)s+=AL.charAt(h[i]%AL.length);return s;});}
 function kdf(code,kind){return SUB.importKey("raw",enc.encode(code),"PBKDF2",false,["deriveBits"]).then(function(k){
   return SUB.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:enc.encode(BR.topic+kind),iterations:120000},k,384);}).then(function(bits){var b=new Uint8Array(bits);
   return SUB.importKey("raw",b.slice(0,32),"AES-GCM",false,["encrypt","decrypt"]).then(function(aes){return {aes:aes,tid:hex(b.slice(32,48))};});});}
 var ZIP=!!(window.CompressionStream&&window.DecompressionStream&&window.Response&&window.Blob);
 function zpipe(u8,T){return new Response(new Blob([u8]).stream().pipeThrough(new T("gzip"))).arrayBuffer().then(function(b){return new Uint8Array(b);});}
 /* الآيفون القديم (قبل ١٦.٤) ما يعرف يفك الضغط لحاله، فكان يعلّق على «بانتظار المقدم». نفكه هنا بنفسنا */
 function gunzip(u){var i=10,f=u[3];if(f&4)i+=2+(u[i]|u[i+1]<<8);if(f&8){while(u[i++]);}if(f&16){while(u[i++]);}if(f&2)i+=2;
  var n=u.length,out=new Uint8Array((u[n-4]|u[n-3]<<8|u[n-2]<<16|u[n-1]<<24)>>>0),o=0,bb=0,bn=0;
  function bits(k){while(bn<k){bb|=u[i++]<<bn;bn+=8;}var v=bb&((1<<k)-1);bb>>>=k;bn-=k;return v;}
  function tree(ls){var c=new Uint16Array(16),of=new Uint16Array(16),s=new Uint16Array(ls.length),k;for(k=0;k<ls.length;k++)c[ls[k]]++;c[0]=0;for(k=1;k<16;k++)of[k]=of[k-1]+c[k-1];for(k=0;k<ls.length;k++)if(ls[k])s[of[ls[k]]++]=k;return {c:c,s:s};}
  function sym(t){var code=0,first=0,ix=0;for(var l=1;l<16;l++){code|=bits(1);var c=t.c[l];if(code-c<first)return t.s[ix+(code-first)];ix+=c;first=(first+c)<<1;code<<=1;}throw new Error("gz");}
  var LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
   DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],OR=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],last,ty,k,x;
  do{last=bits(1);ty=bits(2);
   if(ty===0){bb=0;bn=0;var ln=u[i]|u[i+1]<<8;i+=4;out.set(u.subarray(i,i+ln),o);o+=ln;i+=ln;continue;}
   var lt,dt,ls=[];
   if(ty===1){for(k=0;k<288;k++)ls.push(k<144?8:k<256?9:k<280?7:8);lt=tree(ls);dt=tree(new Array(30).fill(5));}
   else if(ty===2){var hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,cl=new Array(19).fill(0);for(k=0;k<hc;k++)cl[OR[k]]=bits(3);var ct=tree(cl);
    while(ls.length<hl+hd){x=sym(ct);if(x<16)ls.push(x);else{var pv=x===16?ls[ls.length-1]:0,rp=x===16?3+bits(2):x===17?3+bits(3):11+bits(7);while(rp--)ls.push(pv);}}
    lt=tree(ls.slice(0,hl));dt=tree(ls.slice(hl));}
   else throw new Error("gz");
   while((x=sym(lt))!==256){if(x<256)out[o++]=x;else{x-=257;var len=LB[x]+bits(LX[x]),d=sym(dt),di=DB[d]+bits(DX[d]);while(len--){out[o]=out[o-di];o++;}}}
  }while(!last);
  return out;}
 function seal(aes,txt){var z=!!FB&&ZIP,raw=enc.encode(txt);return (z?zpipe(raw,CompressionStream):Promise.resolve(raw)).then(function(pl){var iv=crypto.getRandomValues(new Uint8Array(12));
   return SUB.encrypt({name:"AES-GCM",iv:iv},aes,pl).then(function(ct){ct=new Uint8Array(ct);var o=new Uint8Array(12+ct.length);o.set(iv);o.set(ct,12);return (z?"E2":"E1")+b64u(o);});});}
 function unseal(aes,txt){var t=txt.slice(0,2);if(t!=="E1"&&t!=="E2")return Promise.reject("plain");var b=ub64(txt.slice(2));
  return SUB.decrypt({name:"AES-GCM",iv:b.slice(0,12)},aes,b.slice(12)).then(function(p){p=new Uint8Array(p);if(t==="E1")return dec.decode(p);if(!ZIP)return dec.decode(gunzip(p));return zpipe(p,DecompressionStream).then(function(u){return dec.decode(u);});});}
 var ECDSA={name:"ECDSA",namedCurve:"P-256"},SIGN={name:"ECDSA",hash:"SHA-256"};
 function pubRawOf(priv){return SUB.exportKey("jwk",priv).then(function(j){var x=ub64(j.x),y=ub64(j.y),r=new Uint8Array(65);r[0]=4;r.set(x,1);r.set(y,33);return r;});}
 /* غرفة جديدة آمنة: يرجع نص الرابط بعد # (متاحة حتى من الجلسة التجريبية عشان «تحكم من الجوال») */
 function newRoom(){if(!SUB)return Promise.reject("nocrypto");var kp;return SUB.generateKey(ECDSA,true,["sign","verify"]).then(function(k){kp=k;return Promise.all([SUB.exportKey("raw",k.publicKey),SUB.exportKey("pkcs8",k.privateKey)]);})
   .then(function(a){return codeOf(new Uint8Array(a[0])).then(function(code){return "r="+code+"&k="+b64u(new Uint8Array(a[1]));});});}
 window.WSNEW=newRoom;
 if(SOLO){window.WSOLO=true;return;}
 window.WSHIM={room:ROOMC,key:KEY,online:true,status:"off",links:function(){var u=location.href.split("#")[0];return {player:u+"#r="+ROOMC,host:u+"#r="+ROOMC+"&k="+encodeURIComponent(KEY)};},
  /* غرفة جديدة آمنة: يرجع نص الرابط بعد # */
  newRoom:newRoom};
 if(!ROOMC){window.WSHIM.landing=true;return;}
 var SEC=ROOMC.length>=8;
 if(SEC&&!SUB){window.WSHIM.status="err";window.WSHIM.nocrypto=true;}
 var BASE=SEC?null:BR.topic+ROOMC+"/",ROOMK=null,CAN=SEC?false:!!KEY,PRIV=null,PUBRAW=null;
 var HOSTPUB=null,hostRes,HOSTP=new Promise(function(r){hostRes=r;});
 var READY=!SEC?Promise.resolve():(!SUB?new Promise(function(){}):kdf(ROOMC,"room").then(function(r){ROOMK=r.aes;BASE=BR.topic+"r/"+r.tid+"/";
   if(!KEY)return;return SUB.importKey("pkcs8",ub64(KEY),ECDSA,true,["sign"]).then(function(pk){return pubRawOf(pk).then(function(raw){return codeOf(raw).then(function(c){if(c===ROOMC){PRIV=pk;PUBRAW=raw;CAN=true;}});});}).catch(function(){});}));
 /* المفاتيح حسب بداية القناة (الغرفة أو باقات الأسئلة) */
 var KEYS=[];function keyFor(topic){for(var i=0;i<KEYS.length;i++)if(topic.indexOf(KEYS[i].pre)===0)return KEYS[i].aes;return null;}
 function hostTopic(topic){return SEC&&BASE&&(topic===BASE+"live"||topic===BASE+"clk"||topic.indexOf(BASE+"col/")===0);}
 READY.then(function(){if(SEC){KEYS.push({pre:BASE,aes:ROOMK});
   sub(BASE+"key",function(_,v){if(HOSTPUB||!v||!v.k)return;var raw;try{raw=ub64(v.k);}catch(e){return;}
    codeOf(raw).then(function(c){if(c!==ROOMC||HOSTPUB)return;return SUB.importKey("raw",raw,ECDSA,false,["verify"]).then(function(k){HOSTPUB=k;hostRes(k);});}).catch(function(){});});
   if(CAN)pub(BASE+"key",{k:b64u(PUBRAW)},true).catch(function(){});}});
 /* --- عميل MQTT 3.1.1 مختصر فوق WebSocket --- */
 function vlen(n){var b=[];do{var d=n%128;n=Math.floor(n/128);if(n>0)d|=128;b.push(d);}while(n>0);return b;}
 function str(s){var u=enc.encode(s);return [u.length>>8,u.length&255].concat(Array.from(u));}
 function pkt(h,body){return new Uint8Array([h].concat(vlen(body.length),body));}
 /* اتصال متعدد: نتصل بكل الوسطاء معاً وننشر في الكل، عشان ما يصير المقدم في وسيط واللاعب في وسيط ثاني */
 var CID="c"+Math.random().toString(36).slice(2,12),subs={},handlers=[],queue=[],pid=1,CONNS=[],RET={},SEENM={},SEENQ=[],LASTT={},CHAIN={};
 function setStatus(){if(window.WSHIM.nocrypto)return;var on=CONNS.some(function(c){return c.alive;});var s=on?"on":(CONNS.some(function(c){return c.ws&&c.ws.readyState===0;})?"loading":"err");if(FB)s=FBS.conn?"on":(FBS.fail?"err":"loading");if(window.WSHIM.status!==s){window.WSHIM.status=s;(window.WSHIM.onstatus||function(){})(s);}}
 function Conn(url){var c={url:url,ws:null,alive:false,backoff:800,pingT:null,retryT:null};
  c.connect=function(){try{c.ws=new WebSocket(url,"mqtt");}catch(e){return c.retry();}
   var ws=c.ws;ws.binaryType="arraybuffer";setStatus();
   ws.onopen=function(){var vh=str("MQTT").concat([4,2,0,45]);ws.send(pkt(0x10,vh.concat(str(CID))));};
   var buf=new Uint8Array(0);
   ws.onmessage=function(ev){var d=new Uint8Array(ev.data),n=new Uint8Array(buf.length+d.length);n.set(buf);n.set(d,buf.length);buf=n;
    while(buf.length>=2){var mul=1,len=0,i=1,ch;do{if(i>=buf.length)return;ch=buf[i++];len+=(ch&127)*mul;mul*=128;}while(ch&128);
     if(buf.length<i+len)return;var p=buf.slice(i,i+len),t=buf[0];buf=buf.slice(i+len);onPkt(c,t,p);}};
   ws.onclose=function(){if(c.ws!==ws)return;c.alive=false;clearInterval(c.pingT);setStatus();c.retry();};
   ws.onerror=function(){try{ws.close();}catch(e){}};};
  c.retry=function(){clearTimeout(c.retryT);c.retryT=setTimeout(c.connect,c.backoff);c.backoff=Math.min(c.backoff*1.6,8000);};
  c.kick=function(){if(!c.alive){clearTimeout(c.retryT);c.backoff=800;try{if(c.ws&&c.ws.readyState<2)c.ws.close();}catch(e){}c.connect();}};
  c.force=function(){clearTimeout(c.retryT);c.backoff=800;c.alive=false;clearInterval(c.pingT);var o=c.ws;c.ws=null;try{if(o)o.close();}catch(e){}c.connect();};
  return c;}
 function deliver(topic,txt,ret,meta){var val=null;
  if(txt.length){try{val=JSON.parse(txt);}catch(e){return;}}
  if(val&&typeof val==="object"&&val._m&&!ret&&!SEENM[val._m])clockSample(topic,val);
  if(val&&typeof val==="object"&&val._m){if(SEENM[val._m])return;SEENM[val._m]=1;SEENQ.push(val._m);if(SEENQ.length>600)delete SEENM[SEENQ.shift()];
   if(val._r){if(LASTT[topic]&&val._t<LASTT[topic])return;LASTT[topic]=val._t;}val=val.d===undefined?null:val.d;}
  handlers.forEach(function(h){if(topic===h.t||(h.t.slice(-1)==="#"&&topic.indexOf(h.t.slice(0,-1))===0))h.f(topic,val,meta);});}
 function onPkt(c,t,p){var type=t>>4;
  if(type===2){if(p[1]!==0){try{c.ws.close();}catch(e){}return;}c.alive=true;c.backoff=800;setStatus();
   Object.keys(subs).forEach(function(tf){if(mqOK(tf))rawSub(c,tf);});clearInterval(c.pingT);c.pingT=setInterval(function(){if(c.alive)try{c.ws.send(new Uint8Array([0xC0,0]));}catch(e){}},20000);
   Object.keys(RET).forEach(function(tp){try{c.ws.send(RET[tp]);}catch(e){}});
   var q=queue;queue=[];q.forEach(function(f){f();});}
  else if(type===3){var tl=(p[0]<<8)|p[1],topic=dec.decode(p.slice(2,2+tl)),off=2+tl,ret=t&1;if((t>>1)&3)off+=2;var txt=dec.decode(p.slice(off));
   if(FB&&!mqOK(topic))return;incoming(topic,txt,ret,null);}
 }
 function incoming(topic,txt,ret,meta){
   var aes=keyFor(topic);
   if(!aes){if(SEC&&BASE&&topic.indexOf(BASE)===0)return;deliver(topic,txt,ret,meta);return;}
   /* مشفّرة: فك بالترتيب لكل قناة، وقنوات المقدم لازم توقيعه */
   if(!txt.length)return;
   CHAIN[topic]=(CHAIN[topic]||Promise.resolve()).then(function(){return unseal(aes,txt).then(function(plain){
     if(!hostTopic(topic))return deliver(topic,plain,ret,meta);
     var env;try{env=JSON.parse(plain);}catch(e){return;}if(!env||typeof env.b!=="string"||!env.s)return;
     return HOSTP.then(function(k){return SUB.verify(SIGN,k,ub64(env.s),enc.encode(env.b));}).then(function(ok){if(ok)deliver(topic,env.b,ret,meta);});});}).catch(function(){});
 }
 function rawSub(c,tf){var id=pid++;try{c.ws.send(pkt(0x82,[id>>8,id&255].concat(str(tf),[0])));}catch(e){}}
 function sub(tf,f){handlers.push({t:tf,f:f});if(!subs[tf]){subs[tf]=1;if(FB)fbSub(tf);CONNS.forEach(function(c){if(c.alive&&mqOK(tf))rawSub(c,tf);});}}
 function send(topic,body,retain){if(FB)return fbSend(topic,body);var bytes=pkt(0x30|(retain?1:0),str(topic).concat(Array.from(enc.encode(body))));
  if(retain)RET[topic]=bytes;
  return new Promise(function(res,rej){var ok=false;CONNS.forEach(function(c){if(c.alive){try{c.ws.send(bytes);ok=true;}catch(e){}}});
   if(ok)res();else queue.push(function(){var k=false;CONNS.forEach(function(c){if(c.alive){try{c.ws.send(bytes);k=true;}catch(e){}}});k?res():rej({code:"unavailable"});});});}
 /* --- فاير بيس: كل قناة = مفتاح واحد تحت t/، فيها النص المشفّر ووقت الخادم --- */
 function mqOK(tf){return !FB||tf.indexOf(BR.topic+"pack/")===0||tf.indexOf(BR.topic+"p/")===0;}
 var FBS={conn:false,fail:false,off:0,db:null,p:null,pres:{}};
 function fbKey(t){return t.replace(/[.$#\[\]\/%]/g,function(ch){var h=ch.charCodeAt(0).toString(16).toUpperCase();return "%"+(h.length<2?"0":"")+h;});}
 function fbDec(k){return k.replace(/%([0-9A-F]{2})/g,function(_,h){return String.fromCharCode(parseInt(h,16));});}
 function fbLoad(){if(window.firebase&&firebase.database)return Promise.resolve();return new Promise(function(res,rej){var s=document.createElement("script");s.src="fbsdk.js";s.onload=function(){res();};s.onerror=function(){try{s.remove();}catch(e){}rej();};document.head.appendChild(s);});}
 function fbReady(){if(FBS.p)return FBS.p;FBS.p=fbLoad().then(function(){
   var url=FB.indexOf("http")===0?FB:"https://"+FB;var app=firebase.initializeApp({databaseURL:url},"wg_"+CID);var db=app.database();
   if(FBEMU){var hp=FBEMU.split(":");db.useEmulator(hp[0],+hp[1]||9000);}
   FBS.db=db;FBS.fail=false;
   db.ref(".info/serverTimeOffset").on("value",function(s){FBS.off=+s.val()||0;});
   db.ref(".info/connected").on("value",function(s){FBS.conn=!!s.val();
    if(FBS.conn){Object.keys(FBS.pres).forEach(function(tp){try{db.ref("t/"+fbKey(tp)).onDisconnect().remove();}catch(e){}});try{beat();}catch(e){}}
    setStatus();});
   return db;},function(){FBS.p=null;FBS.fail=true;setStatus();setTimeout(function(){fbReady().then(function(){Object.keys(subs).forEach(fbSub);}).catch(function(){});},4000);throw {code:"unavailable"};});
  return FBS.p;}
 var FBSUBD={};
 function fbSub(tf){fbReady().then(function(db){if(FBSUBD[tf])return;FBSUBD[tf]=1;
   if(tf.slice(-1)==="#"){var pre=fbKey(tf.slice(0,-1)),q=db.ref("t").orderByKey().startAt(pre).endAt(pre+"\uf8ff");
    var on=function(s){fbIn(fbDec(s.key),s.val());};q.on("child_added",on);q.on("child_changed",on);q.on("child_removed",function(s){fbIn(fbDec(s.key),null);});}
   else db.ref("t/"+fbKey(tf)).on("value",function(s){fbIn(tf,s.val());});}).catch(function(){});}
 var OWNT=null;
 function fbIn(topic,v){
  if(v&&typeof v.t==="number"&&topic===BASE+"pres/"+CID)OWNT=v.t-FBS.off;
  if(v==null||typeof v.d!=="string"||!v.d){if(SEC&&hostTopic(topic))return;return deliver(topic,"",0,{st:null,del:true});}
  var st=typeof v.t==="number"?v.t:null,old=st!==null&&(Date.now()+FBS.off)-st>3000;
  incoming(topic,v.d,old?1:0,{st:st===null?null:st-FBS.off});}
 function fbSend(topic,body){return fbReady().then(function(db){var r=db.ref("t/"+fbKey(topic));
   if(body===""){delete FBS.pres[topic];return r.remove();}
   if(topic.indexOf("/pres/")>=0&&!FBS.pres[topic]){FBS.pres[topic]=1;r.onDisconnect().remove();}
   return r.set({d:body,t:firebase.database.ServerValue.TIMESTAMP});}).catch(function(e){throw (e&&e.code==="unavailable")?e:{code:"unavailable"};});}
 function fbStart(){fbReady().catch(function(){});setStatus();}
 function mqStart(){if(CONNS.length)return;BROKERS.forEach(function(u){var c=Conn(u);CONNS.push(c);c.connect();});}
 var MSEQ=0;
 function pub(topic,val,retain){var m=CID+"."+(++MSEQ),aes=keyFor(topic);
  var w=(val===null&&!aes)?(retain?"":JSON.stringify({_m:m,d:null})):JSON.stringify({_m:m,_t:Date.now()*1000+(MSEQ%1000),_r:retain?1:0,d:val});
  if(!aes)return send(topic,w,retain);
  var body=hostTopic(topic)?(PRIV?SUB.sign(SIGN,PRIV,enc.encode(w)).then(function(s){return JSON.stringify({b:w,s:b64u(new Uint8Array(s))});}):Promise.reject({code:"invalid_argument"})):Promise.resolve(w);
  return body.then(function(b){return seal(aes,b);}).then(function(c){return send(topic,c,retain);});}
 window.WSHIM.reconnect=function(){if(FB){try{if(FBS.db)FBS.db.goOnline();else fbReady().catch(function(){});}catch(e){}}CONNS.forEach(function(c){c.kick();});};
 /* رجع من قفل الشاشة: أحياناً يبان متصل والخط ميّت، فيبقى على سؤال قديم. نسأل الغرفة، وإذا ما ردّت خلال ثانيتين ونص نتصل من جديد */
 function fbProbe(){if(!FB||!FBS.db||!FBS.conn||FBS.pb)return;var done=false;FBS.pb=1;function end(){done=true;FBS.pb=0;}
  try{FBS.db.ref("t/"+fbKey(BASE+"pb/"+CID)).get().then(end,end);}catch(e){end();return;}
  setTimeout(function(){if(done)return;FBS.pb=0;try{FBS.db.goOffline();FBS.db.goOnline();}catch(e){}},2500);}
 var HIDAT=0;document.addEventListener("visibilitychange",function(){if(document.hidden){HIDAT=Date.now();return;}if(HIDAT&&Date.now()-HIDAT>8000){CONNS.forEach(function(c){c.force();});fbProbe();}else window.WSHIM.reconnect();});
 window.addEventListener("online",function(){window.WSHIM.reconnect();});
 window.addEventListener("pageshow",function(e){if(e.persisted)window.WSHIM.reconnect();});
/* --- ساعة المقدم: كل جهاز يحسب فرق ساعته عن ساعة جهاز المقدم، عشان لو ساعة جوال أو لابتوب متقدمة أو متأخرة
   ما يتأخر السؤال ولا ينقص وقته ولا تنرفض الإجابة. المقدم ينشر نبضة موقّعة كل ٥ ثواني. */
 var CLKS=[],TOFF=0;
 function clockSample(topic,val){if(CAN||!BASE||!val._t||String(val._m).indexOf(CID+".")===0)return;
  if(!(topic===BASE+"clk"||topic===BASE+"live"||topic.indexOf(BASE+"col/")===0))return;
  var now=Date.now();CLKS.push({s:val._t/1000-now,at:now});CLKS=CLKS.filter(function(x){return now-x.at<120000;}).slice(-24);
  var m=-Infinity;CLKS.forEach(function(x){if(x.s>m)m=x.s;});TOFF=Math.abs(m)<700?0:Math.round(m);}
 window.WSHIM.toff=function(){return TOFF;};
 READY.then(function(){if(SEC&&CAN){setInterval(function(){if(FB?FBS.conn:CONNS.some(function(c){return c.alive;}))pub(BASE+"clk",{},false).catch(function(){});},5000);}
  else sub(BASE+"clk",function(){});});
 /* --- قاعدة بيانات مبسطة --- */
 var cols={};
 function snapDoc(id,v){return {id:id,exists:v!=null,data:function(){return v==null?undefined:JSON.parse(JSON.stringify(v));},metadata:{fromCache:false,hasPendingWrites:false}};}
 /* وصلنا للغرفة وما جانا شي خلال ٢.٥ ثانية = ما فيها شي. وإذا ما فيه نت نعرض نسخة الجهاز وننتظر، وما نكتب فوق اللي في الغرفة */
 function isUp(){return FB?FBS.conn:CONNS.some(function(c){return c.alive;});}
 function whenUp(f,off){var up=0,told=false;(function go(){if(isUp()){if(up++>=5)return f();}else{up=0;if(!told&&off){told=true;setTimeout(function(){if(!isUp())off();},2000);}}setTimeout(go,500);})();}
 function col(name){if(cols[name])return cols[name];var c={map:{},got:false,ls:[]};cols[name]=c;
  var LK=BR.sp+ROOMC+"_"+name;
  function backup(){try{localStorage.setItem(LK,JSON.stringify(c.map));}catch(e){}}
  function restore(){var m=null;try{m=JSON.parse(localStorage.getItem(LK)||"null");}catch(e){}if(CAN&&m&&Object.keys(m).length&&!Object.keys(c.map).length){c.map=m;pub(BASE+"col/"+name,{docs:m},true).catch(function(){});}}
  READY.then(function(){sub(BASE+"col/"+name,function(_,v){c.map=(v&&v.docs)||{};var o=ops(),ks=Object.keys(o);if(ks.length&&CAN){ks.forEach(function(k){if(o[k]===null)delete c.map[k];else c.map[k]=o[k];});if(!c.got)push();}if(!c.got){c.got=true;restore();}if(Object.keys(c.map).length)backup();c.ls.forEach(fire);});
   whenUp(function(){if(!c.got){c.got=true;restore();if(CAN&&Object.keys(ops()).length)push().catch(function(){});c.ls.forEach(fire);}},function(){if(!c.got){loadBk();c.off=true;c.ls.forEach(fire);}});});
  /* اللي انحفظ وما انرسل يبقى في الجهاز، وينضاف للغرفة أول ما يرجع النت */
  function ops(){try{return JSON.parse(localStorage.getItem(LK+"_ops")||"{}")||{};}catch(e){return c.ops||{};}}
  function setOps(o){c.ops=o;try{if(Object.keys(o).length)localStorage.setItem(LK+"_ops",JSON.stringify(o));else localStorage.removeItem(LK+"_ops");}catch(e){}}
  function loadBk(){var m=null;try{m=JSON.parse(localStorage.getItem(LK)||"null");}catch(e){}if(m&&!Object.keys(c.map).length)c.map=m;}
  function push(){var o=ops(),sn=JSON.stringify(o);return pub(BASE+"col/"+name,{docs:JSON.parse(JSON.stringify(c.map))},true).then(function(){var n=ops();if(JSON.stringify(n)===sn)setOps({});});}
  c.write=function(id,v){if(v===null)delete c.map[id];else c.map[id]=v;var o=ops();o[id]=v;setOps(o);backup();c.ls.forEach(fire);
   /* بدون نت ما نرسل القائمة كلها، عشان ما تمسح اللي انضاف من جهاز ثاني: ننتظر النت ونضيف تغييرنا بس */
   if(!isUp()){if(!c.wt){c.wt=1;whenUp(function(){c.wt=0;if(Object.keys(ops()).length)push().catch(function(){});});}return Promise.resolve({queued:true});}
   var p=push();p.catch(function(){});return Promise.race([p,new Promise(function(r){setTimeout(function(){r({queued:true});},5000);})]).catch(function(e){if(e&&e.code==="unavailable")return {queued:true};throw e;});};
  c.backup=backup;
  function fire(f){var ids=Object.keys(c.map);f({docs:ids.map(function(id){return snapDoc(id,c.map[id]);}),size:ids.length,empty:!ids.length,metadata:{fromCache:false}});}
  c.fire=fire;return c;}
 function colWrite(name,id,v){return READY.then(function(){if(!CAN)return Promise.reject({code:"invalid_argument"});return col(name).write(id,v);});}
 var liveL=[],liveV=null,liveGot=false;
 READY.then(function(){sub(BASE+"live",function(_,v){liveV=v;liveGot=true;liveL.forEach(function(f){f(snapDoc("state",v));});});
  whenUp(function(){if(!liveGot){liveGot=true;liveL.forEach(function(f){f(snapDoc("state",null));});}});});
 var db={
  doc:function(path){
   if(path==="live/state")return {set:function(v){return READY.then(function(){if(!CAN)return Promise.reject({code:"invalid_argument"});return pub(BASE+"live",v,true);});},
    onSnapshot:function(n){liveL.push(n);if(liveGot)setTimeout(function(){n(snapDoc("state",liveV));},0);return function(){};}};
   return {set:function(){return Promise.reject({code:"invalid_argument"});},onSnapshot:function(){return function(){};}};},
  collection:function(name){var c=col(name);return {
   add:function(v){var id=Math.random().toString(36).slice(2,12);return colWrite(name,id,v).then(function(){return {id:id};});},
   doc:function(id){return {delete:function(){return colWrite(name,id,null);},set:function(v){return colWrite(name,id,v);}};},
   onSnapshot:function(n){c.ls.push(n);if(c.got||c.off)setTimeout(function(){c.fire(n);},0);return function(){};}};}
 };
 /* --- الحضور والجرس --- */
 var ME={peer:CID,presence:{},updatedAt:Date.now()},peers={},peerL=[];
 function allPeers(){var now=Date.now(),a=[{peer:CID,presence:ME.presence,updatedAt:ME.updatedAt,isMe:true,sameTab:true,kind:"viewer",guest:false,by:null}];
  Object.keys(peers).forEach(function(k){if(FB||now-peers[k].seen<14000)a.push(peers[k]);});return a;}
 function emitPeers(){var a=allPeers();peerL.forEach(function(f){try{f({peers:a,joined:[],left:[],updated:[]});}catch(e){}});}
 READY.then(function(){sub(BASE+"pres/#",function(topic,v,meta){var id=topic.split("/").pop();if(id===CID)return;if(!v){if(meta&&meta.del&&peers[id]){delete peers[id];emitPeers();}return;}var at=(meta&&meta.st)||Date.now();var old=peers[id],ps=JSON.stringify(v.p||{});
  if(!old||old.ps!==ps){peers[id]={peer:id,presence:v.p||{},ps:ps,updatedAt:at,seen:Date.now(),isMe:false,sameTab:false,kind:"viewer",guest:true,by:null};emitPeers();}else old.seen=Date.now();});});
 function beat(){if(BASE&&Object.keys(ME.presence).length)pub(BASE+"pres/"+CID,{p:ME.presence},false).catch(function(){});}
 setInterval(function(){if(FB)return;beat();var n=Date.now(),ch=false;Object.keys(peers).forEach(function(k){if(n-peers[k].seen>14000){delete peers[k];ch=true;}});if(ch)emitPeers();},4000);
 var room={peers:allPeers,onPeers:function(f){peerL.push(f);setTimeout(emitPeers,0);return function(){};},
  presence:function(patch){Object.keys(patch).forEach(function(k){if(patch[k]===null)delete ME.presence[k];else ME.presence[k]=patch[k];});ME.presence=JSON.parse(JSON.stringify(ME.presence));ME.updatedAt=Date.now();emitPeers();return READY.then(function(){return pub(BASE+"pres/"+CID,{p:ME.presence},false);});},
  /* وقت وصول آخر حركة من هذا الجهاز بساعة الغرفة، عشان ترتيب الجرس يكون واحد عند الكل */
  sentAt:function(){return FB?OWNT:null;},
  connected:function(){return FB?FBS.conn:CONNS.some(function(c){return c.alive;});}};
 /* لاعب كتب رمز ما له غرفة: مفتاح المقدم (أو حالة الغرفة القديمة) يوصل خلال ثواني إذا الغرفة موجودة */
 function nrOff(){if(window.WSHIM.noroom){window.WSHIM.noroom=false;try{render();}catch(e){}}}
 if(!KEY)READY.then(function(){var n=0,t=setInterval(function(){if(SEC?HOSTPUB:liveV){clearInterval(t);nrOff();return;}if(isUp())n++;if(n===7&&!window.WSHIM.noroom){window.WSHIM.noroom=true;try{render();}catch(e){}}},1000);});
 window.WSHIM.xpub=function(path,val,retain){return READY.then(function(){return pub(BASE+"x/"+path,val,!!retain);});};
 window.WSHIM.xsub=function(filt,cb){READY.then(function(){var pre=BASE+"x/";sub(pre+filt,function(topic,v){cb(topic.slice(pre.length),v);});});};
 /* باقات الأسئلة المشتركة: الجديدة مشفّرة برمزها، والقديمة تنقرأ للتوافق */
 function packChan(code){return kdf(code,"pack").then(function(r){var t=BR.topic+"p/"+r.tid;if(!keyFor(t))KEYS.push({pre:t,aes:r.aes});return t;});}
 window.WSHIM.packPut=function(code,arr){if(!SUB)return pub(BR.topic+"pack/"+code,{a:arr,at:Date.now()},true);return packChan(code).then(function(t){return pub(t,{a:arr,at:Date.now()},true);});};
 window.WSHIM.packGet=function(code,cb){var done=false;function got(_,v){if(done||!v||!v.a)return;done=true;cb(v.a);}
  if(FB)setTimeout(function(){if(!done)mqStart();},2500);
  sub(BR.topic+"pack/"+code,got);if(SUB)packChan(code).then(function(t){sub(t,got);});
  setTimeout(function(){if(!done){done=true;cb(null);}},FB?10000:7000);};
 var user={canEdit:function(){return READY.then(function(){return CAN;});},isOwner:function(){return READY.then(function(){return CAN;});}};
 window.claude={use:function(n){return Promise.resolve({db:db,room:room,user:user}[n]||null);}};
 if(FB)fbStart();else mqStart();
})();
