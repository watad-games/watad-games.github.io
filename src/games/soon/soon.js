/* ===== «قريبًا»: ألعاب مقفلة على الكل إلا جهاز المطور =====
   SN = {v: وقت آخر تغيير، g: {لعبة: 1}}. البداية SNB مكتوبة هنا، وبعدها يختار صاحب الموقع من وضع المطور ويوصل اختياره لكل الأجهزة بدون نشر الموقع:
   t/soon%2F<الموقع> فيها {v,g,s}، و s توقيع بمفتاح ما يطلع إلا بالرمز السري (DEVK جنب DEVH: p المفتاح العام، والباقي المفتاح الخاص مقفل بالرمز).
   القاعدة مفتوحة للكتابة، فأي قائمة توقيعها مو صحيح أو أقدم من اللي عندنا ما نعتمدها.
   القفل على «بدء» اللعبة بس: اللي في غرفة صاحب الموقع يلعبون معه عادي (G.sk = اللعبة اللي بدأها جهاز المطور). */
var SNB={v:1798502400000,g:{enjad:1}},SNK=BR.sp+"soon_"+BR.id,SNPK=BR.sp+"snk",SN=SNB,SNT=0,SNSIG={name:"ECDSA",namedCurve:"P-256"},SNH={name:"ECDSA",hash:"SHA-256"};
try{var sn0=JSON.parse(localStorage.getItem(SNK)||"null");if(sn0&&sn0.v>SNB.v&&sn0.g&&typeof sn0.g==="object")SN=sn0;}catch(e){}
function snDK(){return typeof DEVK!=="undefined"&&DEVK&&DEVK.p?DEVK:null;}
function snSub(){return window.crypto&&crypto.subtle||null;}
function soonOn(id){return !!SN.g[id];}
function snLk(id){return soonOn(id)&&!devOn();}
/* قبل بدء أي لعبة: ترجع false إذا مقفلة على هذا الجهاز */
function snGo(id){if(snLk(id)){L.soon=id;L.snN=0;return false;}G.sk=soonOn(id)?id:"";return true;}
/* جولة محفوظة أو وصلت من جهاز ثاني: ما تكمل إلا إذا بدأها جهاز المطور، أو كانوا يلعبونها وقت ما اختار «قريبًا» */
function snGuard(){if(L.mode==="player")return;var g=G.game,play=!/^(setup|home|lobby|win)$/.test(G.v);if(!play||L.sng!==g)L.sng=null;if(play&&g&&snLk(g)&&G.sk!==g&&L.sng!==g){G.v=G.teams.length?"home":"setup";L.soon=g;L.snN=0;}else if(play)L.soon=null;}
/* ---------- الوصول لكل الأجهزة ---------- */
function snB(s){s=String(s).replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";var t=atob(s),b=new Uint8Array(t.length);for(var i=0;i<t.length;i++)b[i]=t.charCodeAt(i);return b;}
function snU(b){b=new Uint8Array(b);var s="";for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
function snMsg(site,r){return new TextEncoder().encode("soon|"+site+"|"+r.v+"|"+Object.keys(r.g).filter(function(k){return r.g[k];}).sort().join(","));}
function snOk(site,r){var k=snDK(),S=snSub();if(!k||!S||!r||!(r.v>0)||!r.g||typeof r.g!=="object"||!r.s)return Promise.resolve(false);
 return S.importKey("raw",snB(k.p),SNSIG,false,["verify"]).then(function(p){return S.verify(SNH,p,snB(r.s),snMsg(site,r));}).catch(function(){return false;});}
function snRead(s){return fetch(rpUrl("soon%2F"+s.id,s.u),{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("db "+r.status);return r.json();}).then(function(j){var r=null;try{r=JSON.parse(j.d);}catch(e){}return snOk(s.id,r).then(function(ok){return ok&&r.v<Date.now()+864e5?{v:r.v,g:r.g}:null;});});}
function snSet(r){if(!r||r.v<=SN.v)return false;SN={v:r.v,g:r.g};try{localStorage.setItem(SNK,JSON.stringify(SN));}catch(e){}
 if(!/^(setup|home|lobby|win)$/.test(G.v)&&G.game&&snLk(G.game)&&!dvLand())L.sng=G.game;return true;}
function snFetch(){if(!BR.fb||!window.fetch||!snDK()||!snSub()||document.hidden||navigator.onLine===false||Date.now()-SNT<20000)return;SNT=Date.now();snRead(rpSites()[0]).then(function(r){if(snSet(r))render();},function(){});}
setTimeout(snFetch,900);setInterval(snFetch,120000);
document.addEventListener("visibilitychange",function(){setTimeout(snFetch,300);});window.addEventListener("online",function(){SNT=0;setTimeout(snFetch,1200);});
/* ---------- مفتاح التوقيع: ينفتح بالرمز مرة وحدة في كل جهاز ---------- */
function snHas(){try{return !!localStorage.getItem(SNPK);}catch(e){return false;}}
function snUnlock(code){var k=snDK(),S=snSub();if(!k||!S||!code)return Promise.reject(new Error("no"));
 return S.importKey("raw",new TextEncoder().encode(code),"PBKDF2",false,["deriveKey"]).then(function(b){return S.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:snB(k.s),iterations:600000},b,{name:"AES-GCM",length:256},false,["decrypt"]);})
 .then(function(w){return S.decrypt({name:"AES-GCM",iv:snB(k.v)},w,snB(k.w));}).then(function(p){localStorage.setItem(SNPK,snU(p));});}
function snPub(ch){var S=snSub(),fail=[],done=0;if(!S)return Promise.reject(new Error("no"));
 return S.importKey("pkcs8",snB(localStorage.getItem(SNPK)),SNSIG,false,["sign"]).then(function(key){return Promise.all(rpSites().map(function(s,i){
  return snRead(s).then(function(old){if(!i&&(!old||old.v<SN.v))old=SN;old=old||SNB;var g={};Object.keys(old.g).forEach(function(x){if(old.g[x])g[x]=1;});Object.keys(ch).forEach(function(x){if(ch[x])g[x]=1;else delete g[x];});
   var r={v:Math.max(Date.now(),old.v+1),g:g};return S.sign(SNH,key,snMsg(s.id,r)).then(function(z){r.s=snU(z);return rpPutDb("soon%2F"+s.id,JSON.stringify(r),s.u);}).then(function(){done++;if(!i)snSet(r);});
  }).catch(function(){fail.push(s.n);});}));}).then(function(){return {fail:fail,done:done};});}
/* ---------- البطاقة والنافذة ---------- */
function snDoor(id,cls){return '<span class="sndoor'+(cls?' '+cls:'')+'" aria-hidden="true"><i class="l" style="background-image:url('+SNF+')"></i><i class="r" style="background-image:url('+SNF+')"></i></span>';}
function snCard(g,act,feat){var mine=devOn(),lk=mine&&gLock(g.id),m=GMETA[g.id]||["","","#121140","#121140",""];
 return '<button class="gc snc'+(feat?' gfeat':'')+(mine?' mine':'')+(lk?' glocked':'')+'" style="--a:'+m[2]+';--b:'+m[3]+';--s:'+(GSH[g.id]||m[3])+'" data-a="'+(lk?'glock':mine?act:'snp')+'" data-id="'+g.id+'" aria-label="'+esc(g.name)+(mine?'، قريبًا للناس ومفتوحة لك':'، قريبًا')+'"><span class="gccov scene">'+(window.COVER&&COVER[g.id]?'<img class="gcscene" src="'+covU(feat&&COVER[g.id+"_w"]?g.id+"_w":g.id)+'" alt="" loading="lazy" decoding="async" width="600" height="780">':'')+snDoor(g.id)+'<b class="snw">قريبًا</b></span><span class="gcbody"><b class="gctl">'+g.name+'</b><span class="gckick">'+(lk?'🔒 للأفراد فقط، وقريبًا للناس':mine?'قريبًا للناس، ومفتوحة لك':esc(m[4]))+'</span><span class="gcplay">'+(lk?'مقفلة':mine?'العب':'👀 ارفع الستارة')+'</span></span></button>';}
function vSoon(){var g=GAMES.filter(function(x){return x.id===L.soon;})[0];if(!g||!snLk(g.id)){L.soon=null;return '';}
 return '<div class="ov snov" data-a="snx"><div class="sheet sns" data-stop="1" role="dialog" aria-label="'+esc(g.name)+': قريبًا"><button class="snst k'+((L.snN||0)%2)+'" data-a="snpk" aria-label="ارفع الستارة">'+(window.COVER&&COVER[g.id]?'<img src="'+covU(g.id)+'" alt="">':'')+snDoor(g.id)+'<b class="snw">قريبًا</b></button><h2>'+esc(g.name)+'</h2><p>نجهّزها لكم، وتلقونها هنا أول ما تصير جاهزة.</p><button class="g" data-a="snx">تمام، ننتظرها</button></div></div>';}
function snAct(a,el){
 if(a==="snp"){L.soon=el.dataset.id;L.snN=0;render();return "local";}
 if(a==="snpk"){L.snN=(L.snN||0)+1;render();return "local";}
 if(a==="snx"){L.soon=null;render();return "local";}
 return false;}
/* ---------- وضع المطور ---------- */
function snWhere(){var s=rpSites();return s.length>1?s.map(function(x){return x.n;}).join(' و'):s[0].n;}
function snCh(){var d=L.snD||{},o={};Object.keys(d).forEach(function(k){if(L.snRe||d[k]!==soonOn(k))o[k]=d[k];});return o;}
function vDevSn(){var d=L.snD||{},ch=snCh(),n=Object.keys(ch).length,on=function(id){return d[id]!=null?d[id]:soonOn(id);},l=GAMES.filter(function(g){return on(g.id);}).length;
 var h='<p class="muted">اضغط على اللعبة اللي تبيها «قريبًا»: تظهر للناس وعليها ستارة، وما يفتحها أحد غيرك. وضغطة ثانية ترفع عنها «قريبًا».</p><p style="margin:4px 0 10px"><b>'+(l?'عليها «قريبًا»: '+(l===1?'لعبة وحدة':cw(l,"لعبة")):'كل الألعاب مفتوحة للناس')+'</b></p>'
 +'<div class="csg sng">'+GAMES.map(function(g){var o=on(g.id);return '<button class="'+(o?'on':'')+(ch[g.id]!=null?' ch':'')+'" aria-pressed="'+o+'" data-a="dv_sn" data-k="'+esc(g.id)+'">'+(o?'⏳ ':'')+esc(g.name)+(o?' <small>قريبًا</small>':'')+'</button>';}).join('')+'</div>';
 if(!snDK())return h.replace(/<button /g,'<button disabled ').replace(/<p class="muted">[^<]*<\/p>/,'<p class="muted">باقي خطوة وحدة ويشتغل الاختيار من هنا: افتح صفحة الربط اللي أرسلناها لك، والصق سطرها في المحادثة.</p>');
 if(n&&!snHas())h+='<div class="snk"><b>اكتب رمزك مرة وحدة</b><p class="muted" style="margin:2px 0 6px">عشان يوصل اختيارك للكل من هذا الجهاز.</p><div class="top" style="gap:6px;margin:0"><input id="snpin" type="password" autocomplete="off" data-keep="1" placeholder="رمز المطور" style="flex:1;min-width:0"><button class="sm g" data-a="dv_snk"'+(L.snB?' disabled':'')+'>'+(L.snB?'⏳':'تم')+'</button></div></div>';
 else h+='<div class="top snbar" style="gap:6px;flex-wrap:wrap"><button class="g" style="flex:1;min-width:200px;padding:12px" data-a="dv_sngo"'+(n&&!L.snB?'':' disabled')+'>'+(L.snB?'⏳ يوصل للأجهزة…':n?'✅ طبّقها على الكل':'ما غيّرت شيئًا')+'</button>'+(n&&!L.snB?'<button class="sm" data-a="dv_sn0">تراجع</button>':'')+'</div>';
 if(L.snM)h+='<p style="margin:10px 0 0" role="status">'+esc(L.snM)+'</p>';
 return h+'<p class="muted" style="font-size:.88em;margin-top:12px">يصل إلى '+esc(snWhere())+' خلال دقيقتين في كل جهاز فيه نت. اللي يلعبها الحين يكمل جولته. وإذا فتحتها أنت في غرفتك، يلعب معك الكل من جوالاتهم.</p>';}
function snDv(a,el){
 if(a==="dv_sn"){if(L.snB)return "local";var k=el.dataset.k;L.snD=L.snD||{};L.snD[k]=!(L.snD[k]!=null?L.snD[k]:soonOn(k));L.snM="";render();return "local";}
 if(a==="dv_sn0"){L.snD=null;L.snRe=false;L.snM="";render();return "local";}
 if(a==="dv_snk"){var e=document.getElementById("snpin"),c=devNorm(e&&e.value);if(!c||L.snB)return "local";L.snB=true;L.snM="";render();snUnlock(c).then(function(){L.snB=false;render();},function(){L.snB=false;L.snM="الرمز غلط، اكتبه مرة ثانية";render();});return "local";}
 if(a==="dv_sngo"){if(L.snB)return "local";if(navigator.onLine===false){L.snM="📴 ما فيه نت الحين. اختيارك محفوظ هنا، طبّقه إذا رجع النت.";render();return "local";}
  var ch=snCh();if(!Object.keys(ch).length)return "local";L.snB=true;L.snM="";render();
  snPub(ch).then(function(r){L.snB=false;L.snRe=r.fail.length>0;if(!r.fail.length)L.snD=null;L.snM=r.fail.length?(r.done?"وصل إلى موقع ولم يصل إلى "+r.fail.join(" و")+". اضغط «طبّقها» مرة ثانية.":"ما وصل. تأكد من النت واضغط مرة ثانية."):"✅ تم. كل الأجهزة اللي فيها نت تتغير خلال دقيقتين.";render();},function(){L.snB=false;try{localStorage.removeItem(SNPK);}catch(e){}L.snM="ما قدرت أستعمل رمزك في هذا الجهاز، اكتبه مرة ثانية.";render();});return "local";}
 return false;}
