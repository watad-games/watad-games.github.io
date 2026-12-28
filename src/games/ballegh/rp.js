/* ===== «بلّغ عن خطأ» =====
   زر باسمه فوق في كل لعبة. ينحفظ البلاغ في الجهاز أول، ويوصل لقائمة وحدة أول ما يكون فيه نت (من أي جهاز).
   القائمة تنقرأ من وضع المطور ← «🚩 البلاغات»، أو من رابط الموقع وآخره #balaghat
   مكانها في قاعدة الموقع: t/rep%2F<الموقع>%2F<الوقت-رقم> فيها {d:نص البلاغ,t:الوقت}، و repx%2F… فيها ١ إذا انحل.
   بداية المدى لازم ١٦ حرف وفوق، لأن القاعدة ترفض الأقصر. */
var RPK=BR.sp+"rep_"+BR.id,RP=[],RPERR=[],RPBUSY=false;
try{RP=JSON.parse(localStorage.getItem(RPK)||"[]")||[];}catch(e){RP=[];}
var RPR=[["a","الجواب غلط",1],["q","السؤال فيه خطأ",1],["p","الصورة"],["n","النقاط"],["t","الوقت أو الجرس"],["b","زر ما يشتغل"],["f","اللعبة علّقت"],["v","الصوت"],["o","شي ثاني"]];
function rpWhy(k){var r=RPR.filter(function(x){return x[0]===k;})[0];return r?r[1]:"";}
window.addEventListener("error",function(e){if(e&&e.message)rpErr(rpMsg(e.message)+" @"+String(e.filename||"").split("/").pop().split("?")[0]+":"+(e.lineno||0)+":"+(e.colno||0));});
window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;if(r)rpErr("p: "+rpMsg(r.message||r.code||r));});
/* رسالة الخطأ ممكن يدخل فيها اسم طالب: تتنظف مثل اللي ينرسل لحاله (src/err.js) */
function rpMsg(m){return window.WCLEAN?WCLEAN(m):"خطأ";}
function rpErr(m){m=String(m).slice(0,160);if(RPERR[RPERR.length-1]!==m)RPERR.push(m);if(RPERR.length>4)RPERR.shift();}
function rpSave(){var w=RP.filter(function(x){return !x.s;}),d=RP.filter(function(x){return x.s;}).slice(-40);RP=d.concat(w.slice(-150)).sort(function(a,b){return a.t-b.t;});try{localStorage.setItem(RPK,JSON.stringify(RP));}catch(e){}}
/* الزر: للمقدم وجوال التحكم. شاشة العرض وجوالات الطلاب ما يطلع فيها */
function rpGame(){var v=G.v;if(!G.teams.length||/^(setup|home|win|lobby)$/.test(v))return "";return gameOfView()||(gv()===v||/^(tbk|ko|q)$/.test(v)?G.game:"")||GXV[v]||"";}
function rpBtn(c){return L.mode==="player"||L.tv||!rpGame()?'':howBtn(c)+'<button class="'+(c||"sm")+' rpb" data-a="rpo" title="شفت خطأ؟ اكتبه هنا عشان نصلحه"><i>🚩</i><u> بلّغ<em> عن خطأ</em></u></button>';}
/* أي شاشة لعبة ما فيها الزر ينحط في شريطها العلوي (ومنها الألعاب ثلاثية الأبعاد) */
function rpPut(h){if(h.indexOf('data-a="rpo"')>=0)return h;var b,i;
 if((i=h.indexOf('<div class="njh-top">'))>=0){b=rpBtn("njb ghost");var s=h.indexOf('<div class="sp"></div>',i);return !b||s<0?h:h.slice(0,s+22)+b+h.slice(s+22);}
 b=rpBtn();if(!b)return h;i=h.indexOf('<div class="top">');if(i<0)return '<div class="top">'+b+'</div>'+h;
 var e=h.indexOf('</button>',i);return h.slice(0,e+9)+b+h.slice(e+9);}
/* الأسئلة اللي طلعت في هذي اللعبة، الأحدث أول */
function rpQs(){var g=G.game,a=[];for(var i=RV.length-1;i>=0&&a.length<5;i--)if(RV[i].g===g&&Date.now()-(RV[i].t||0)<3*3600*1000)a.push(i);return a;}
function rpQid(x){var i=x&&x.id&&x.id.charAt(0)==="b"?+x.id.slice(1):-1;return i>=0?((typeof QIDS!=="undefined"&&QIDS[i])||dAddId(i)||""):"";}
function vRep(){var f=L.rp,x=f.i>=0?RV[f.i]:null,g=f.g,ls=f.fix?[]:rpQs();
 var h='<div class="ov rpov" data-a="rpx"><div class="sheet rps" data-stop="1" role="dialog" aria-label="بلّغ عن خطأ"><div class="top"><h2>🚩 بلّغ عن خطأ</h2><div class="sp"></div><button class="sm" data-a="rpx">✕ إغلاق</button></div>';
 h+='<p class="rpl">شفت شي غلط؟ اكتبه هنا، ويوصل لصاحب الموقع عشان يصلّحه. اللعبة تكمل عادي.</p>';
 h+='<div class="rpc"><small>يُحفظ مع البلاغ لحاله:</small><div>🎮 <b>'+esc(gname(g)||g)+'</b></div>';
 if(f.pick){h+='<div class="rpq">'+ls.map(function(i){return '<button class="'+(i===f.i?'on':'')+'" data-a="rpq" data-v="'+i+'">'+esc(RV[i].q.slice(0,110))+'</button>';}).join('')+'<button class="'+(f.i<0?'on':'')+'" data-a="rpq" data-v="-1">الخطأ مو في سؤال</button></div>';}
 else h+='<div class="rpqs"><span>❓ '+(x?esc(x.q.slice(0,160)):'بدون سؤال')+'</span>'+(ls.length?'<button class="sm" data-a="rppick">غيّره</button>':'')+'</div>';
 h+='</div><h3>وش الخطأ؟</h3><div class="rpr">'+RPR.filter(function(r){return !r[2]||x;}).map(function(r){return '<button class="'+(f.r===r[0]?'on':'')+'" aria-pressed="'+(f.r===r[0])+'" data-a="rpr" data-k="'+r[0]+'">'+r[1]+'</button>';}).join('')+'</div>';
 h+='<textarea data-rpn="1" rows="3" maxlength="400" aria-label="ملاحظتك" placeholder="وش صار بالضبط؟ مثلاً: الجواب الصحيح كذا، أو ضغطت الزر وما صار شي">'+esc(f.n||"")+'</textarea><p class="rpw">⚠️ لا تكتب أسماء الطلاب.</p>'+(f.e?'<p class="rpe" role="alert">'+esc(f.e)+'</p>':'');
 return h+'<button class="g rpgo" data-a="rpgo">أرسل البلاغ</button><p class="muted rpo">'+(navigator.onLine===false?'📴 ما فيه نت الحين: يُحفظ في هذا الجهاز ويوصل أول ما يرجع النت.':'ولو ما فيه نت يُحفظ في الجهاز ويوصل بعدين.')+'</p></div></div>';}
/* احتياط: لو انكتب اسم لاعب من أسماء الجلسة ينشال قبل الحفظ */
function rpClean(s){var ns=[];if(G.indiv)G.teams.forEach(function(t){ns.push(t.n);});G.teams.forEach(function(t){(t.mem||[]).forEach(function(m){if(typeof m==="string")ns.push(m);});});
 try{if(ROOM)ROOM.peers().forEach(function(p){ns.push(pname(p));});}catch(e){}try{ns=ns.concat((G.sa&&G.sa.names)||[]);}catch(e){}if(L.pname)ns.push(L.pname);
 ns.map(function(n){return String(n||"").trim();}).filter(function(n){return n.length>2&&!/^(اللاعب|الفريق|الأسرة|لاعب|فريق|أسرة)/.test(n);}).sort(function(a,b){return b.length-a.length;}).forEach(function(n){s=s.split(n).join("(اسم)");});return s;}
function rpDev(){var u=navigator.userAgent||"",o=/iPhone/.test(u)?"آيفون":/iPad/.test(u)?"آيباد":/Android/.test(u)?"أندرويد":/Windows/.test(u)?"ويندوز":/Macintosh/.test(u)?"ماك":"جهاز",b=/Edg\//.test(u)?"إيدج":/SamsungBrowser/.test(u)?"متصفح سامسونج":/CriOS|Chrome\//.test(u)?"كروم":/Firefox|FxiOS/.test(u)?"فايرفوكس":/Safari/.test(u)?"سفاري":"";return o+(b?" · "+b:"")+" · "+innerWidth+"×"+innerHeight;}
function rpStage(){var o={v:G.v,n:G.teams.length};try{var k={xlc:"lc",xcr:"cr",xmm:"mm",xsm:"sm",xsv:"sv",xbm:"bm",xlg:"lg",xsc:"scw",xsh:"shq"}[G.v]||G.v,s=G[k];if(s)["st","phase","on","n","k","mode"].forEach(function(p){var y=s[p];if(y!=null&&typeof y!=="object"&&String(y).length<16)o[p==="n"?"rn":p]=y;});}catch(e){}
 if(G.indiv)o.ind=1;if(REMOTE)o.rm=1;if(ROOM)o.room=1;if(document.documentElement.classList.contains("njfs"))o.d3=1;o.th=schemeGet();return o;}
function rpId(t){return new Date(t+3*3600*1000).toISOString().replace(/\D/g,"").slice(0,14)+"-"+Math.random().toString(36).slice(2,8);}
function rpAct(a,el){
 if(a==="rpo"){var i=el.dataset.v!=null?+el.dataset.v:-2,qs=rpQs(),o=L.rp0;if(i===-2)i=qs.length?qs[0]:-1;var g=i>=0&&el.dataset.v!=null?RV[i].g:rpGame();
  L.rp=o&&o.g===g&&o.k===(i>=0?RV[i].k:"")?o:{i:i,g:g,k:i>=0?RV[i].k:"",r:"",n:"",fix:el.dataset.v!=null};L.rp0=null;L.rp.e="";render();return "local";}
 if(!L.rp&&a!=="rpshare")return "local";
 if(a==="rpx"){L.rp0=L.rp.n||L.rp.r?L.rp:null;L.rp=null;render();return "local";}
 if(a==="rppick"){L.rp.pick=true;render();return "local";}
 if(a==="rpq"){var v=+el.dataset.v;L.rp.i=v;L.rp.k=v>=0?RV[v].k:"";L.rp.pick=false;if(v<0&&/^[aq]$/.test(L.rp.r))L.rp.r="";render();return "local";}
 if(a==="rpr"){L.rp.r=el.dataset.k;L.rp.e="";render();return "local";}
 if(a==="rpgo"){var f=L.rp,x=f.i>=0?RV[f.i]:null,n=(f.n||"").trim();
  if(!f.r&&!n){f.e="اختر وش الخطأ أو اكتبه، بعدها أرسل.";render();return "local";}
  var t=Date.now(),rec={id:rpId(t),t:t,g:f.g,gn:gname(f.g)||f.g,r:f.r||"o",n:rpClean(n).slice(0,400),dv:rpDev(),st:rpStage(),b:BR.built||"",s:0};
  if(x){rec.q=String(x.q).slice(0,240);rec.a=String(x.a).slice(0,140);var qi=rpQid(x);if(qi)rec.qi=qi;}if(RPERR.length)rec.er=RPERR.slice();if(navigator.onLine===false)rec.of=1;
  RP.push(rec);rpSave();L.rp=null;L.rp0=null;render();toast(rec.of||!rpCan()?"✓ حُفظ في الجهاز، ويوصل أول ما يرجع النت":"✓ حُفظ البلاغ، شكرًا لك");rpFlush();return "local";}
 if(a==="rpshare"){var tx=rpText(RP.slice().reverse().map(function(r){return Object.assign({sn:BR.name},r);}));rpCopy(tx,true);return "local";}
 return "local";}
/* ---------- الإرسال ---------- */
function rpCan(){return !!(BR.fb&&window.fetch)&&!TJ;}
function rpUrl(k,u){return (u||BR.fb).replace(/\/$/,"")+"/t/"+encodeURIComponent(k)+".json";}
function rpPutDb(k,d,u){return fetch(rpUrl(k,u),{method:"PUT",body:JSON.stringify({d:d,t:{".sv":"timestamp"}})}).then(function(r){if(!r.ok)throw new Error("db "+r.status);});}
function rpWait(){return RP.filter(function(x){return !x.s;});}
function rpFlush(){if(RPBUSY||!rpCan()||navigator.onLine===false)return;var w=rpWait()[0];if(!w)return;RPBUSY=true;var o=Object.assign({},w);delete o.s;
 rpPutDb("rep%2F"+(BR.rep||BR.id)+"%2F"+w.id,JSON.stringify(o)).then(function(){w.s=1;rpSave();RPBUSY=false;if(L.myq||L.dev)render();rpFlush();},function(){RPBUSY=false;});}
window.addEventListener("online",function(){setTimeout(rpFlush,1500);});
setTimeout(rpFlush,4000);setInterval(function(){if(rpWait().length)rpFlush();},45000);
/* ---------- بلاغات هذا الجهاز (صفحة «أسئلتي») ---------- */
function rpWhen(t){var d=new Date(t);return d.toLocaleDateString("ar-SA-u-ca-gregory-nu-arab",{weekday:"long",day:"numeric",month:"long"})+"، "+d.toLocaleTimeString("ar-SA-u-nu-arab",{hour:"numeric",minute:"2-digit"});}
function vRepMine(){if(!RP.length)return '';var w=rpWait().length;
 return '<div class="card rpmine"><div class="top"><h2>🚩 بلاغات هذا الجهاز ('+ar(RP.length)+')</h2><div class="sp"></div><button class="sm" data-a="rpshare">📤 أرسلها في الواتس</button></div><p class="muted">'+(w?'⏳ '+ar(w)+' تنتظر النت عشان توصل.':'✓ كلها وصلت لصاحب الموقع.')+'</p>'+RP.slice().reverse().slice(0,20).map(function(r){return '<div class="rprow"><b>'+esc(r.gn)+' · '+esc(rpWhy(r.r))+'</b>'+(r.q?'<div>❓ '+esc(r.q)+'</div>':'')+(r.n?'<div>💬 '+esc(r.n)+'</div>':'')+'<small class="muted">'+esc(rpWhen(r.t))+' · '+(r.s?'وصل ✓':'ينتظر النت ⏳')+'</small></div>';}).join('')+'</div>';}
function rpText(l){return "🚩 بلاغات الأخطاء ("+l.length+")\n\n"+l.map(function(r,i){return (i+1)+". "+(r.sn?r.sn+" · ":"")+r.gn+" · "+rpWhy(r.r)+(r.c>1?" ×"+r.c:"")+(r.q?"\nالسؤال: "+r.q+(r.qi?" ["+r.qi+"]":"")+"\nالجواب المكتوب: "+r.a:"")+(r.n?"\nالملاحظة: "+r.n:"")+"\n"+rpWhen(r.t)+(r.dv?" · "+r.dv:"")+(r.er?"\nسجل: "+r.er.join(" | "):"");}).join("\n\n");}
function rpCopy(tx,sh){try{if(sh&&navigator.share)navigator.share({text:tx}).catch(function(){});else navigator.clipboard.writeText(tx).then(function(){toast("✓ نُسخت، الصقها وين تبي");},function(){});}catch(_){}}
/* ---------- قائمة صاحب الموقع: كل المواقع في قائمة وحدة ---------- */
function rpSites(){return [{id:BR.rep||BR.id,n:BR.name,u:BR.fb}].concat(BR.repMore||[]);}
function rpRange(s,p){var q=function(x){return encodeURIComponent(JSON.stringify(x));},k=p+"%2F"+s.id+"%2F";
 return fetch(s.u.replace(/\/$/,"")+"/t.json?orderBy="+q("$key")+"&startAt="+q(k+"2026")+"&endAt="+q(k+"~")+"&limitToLast=400",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("db "+r.status);return r.json();}).then(function(j){var o={};Object.keys(j||{}).forEach(function(x){var v=j[x];if(v&&typeof v.d==="string")o[x.slice(k.length)]=v;});return o;});}
function rpLoad(){if(!BR.fb||!window.fetch){L.rpl={err:"القائمة تفتح في الموقع نفسه وفيه نت."};render();return;}var old=L.rpl&&L.rpl.list;L.rpl={busy:true,list:old,f:(L.rpl&&L.rpl.f)||""};render();
 rpFetch().then(function(o){L.rpl={list:o.list,fail:o.fail,f:(L.rpl&&L.rpl.f)||""};if(L.dev&&devOn())dvRead(o.list);render();});}
function rpFetch(){var fail=[];
 return Promise.all(rpSites().map(function(s){return Promise.all([rpRange(s,"rep"),rpRange(s,"repx")]).then(function(a){var l=[];Object.keys(a[0]).forEach(function(id){var d;try{d=JSON.parse(a[0][id].d);}catch(_){return;}if(!d||typeof d!=="object")return;
   var T=function(x,n){return x==null?"":String(x).slice(0,n);};
   l.push({id:id,si:s,sn:s.n,t:+a[0][id].t||+d.t||0,at:+d.t||0,g:T(d.g,20),gn:T(d.gn,40)||"لعبة",r:T(d.r,2),n:T(d.n,400),q:T(d.q,240),a:T(d.a,140),qi:T(d.qi,40),dv:T(d.dv,80),st:d.st&&typeof d.st==="object"?d.st:{},b:T(d.b,20),er:Array.isArray(d.er)?d.er.slice(0,4).map(function(e){return T(e,160);}):null,of:!!d.of,x:!!(a[1][id]&&a[1][id].d==="1")});});return l;},function(){fail.push(s.n);return [];});}))
 .then(function(a){var by={},out=[];[].concat.apply([],a).sort(function(x,y){return y.t-x.t;}).forEach(function(r){var k=r.q&&!r.x?r.sn+"|"+r.g+"|"+r.q+"|"+r.r:r.sn+r.id,o=by[k];if(o){o.ids.push(r.id);o.c++;if(r.n&&o.ns.indexOf(r.n)<0)o.ns.push(r.n);return;}r.c=1;r.ids=[r.id];r.ns=r.n?[r.n]:[];by[k]=r;out.push(r);});
  return {list:out,fail:fail};});}
function rpStTxt(s){var a=[];if(s.n)a.push(ar(+s.n||0)+(s.ind?" لاعبين":" أسر"));if(s.rm)a.push("من جوال التحكم");if(s.room)a.push("فيه جوالات متصلة");if(s.d3)a.push("عرض ثلاثي الأبعاد");a.push(s.th==="light"?"نهاري":"ليلي");return a.join(" · ");}
function vRepList(){var f=L.rpl;if(!f||DVN&&f.list&&!f.busy){setTimeout(rpLoad,0);f={busy:true};}
 var l=f.list||[],op=l.filter(function(r){return !r.x;}),dn=l.filter(function(r){return r.x;}),sh=f.f==="x"?dn:op;
 var h='<p class="muted">كل خطأ يبلّغ عنه أحد بزر «🚩 بلّغ عن خطأ» يوصل هنا من كل الأجهزة'+(BR.repMore?'، من '+rpSites().map(function(s){return '«'+esc(s.n)+'»';}).join(' و'):'')+'.</p><div class="top rplt"><button class="sm'+(f.f==="x"?'':' g')+'" data-a="dv_rpf" data-k="">باقية ('+ar(op.length)+')</button><button class="sm'+(f.f==="x"?' g':'')+'" data-a="dv_rpf" data-k="x">انحلّت ('+ar(dn.length)+')</button><div class="sp"></div>'+dvAnsBtn()+(sh.length?'<button class="sm" data-a="dv_rpcopy">📋 انسخها</button>':'')+'<button class="sm" data-a="dv_rpload">🔄 حدّث</button></div>';
 if(f.err)return h+'<p class="muted">'+esc(f.err)+'</p>';
 if(f.fail&&f.fail.length)h+='<p class="rpe">ما قدرت أجيب بلاغات '+f.fail.map(esc).join(' و')+'. تأكد من النت واضغط «حدّث».</p>';
 if(f.busy)h+='<p class="muted">⏳ جاري التحميل…</p>';
 if(!sh.length)return h+(f.busy||(f.fail&&f.fail.length)?'':'<p class="rpn">'+(f.f==="x"?'ما فيه شي هنا للحين.':'ما فيه بلاغات باقية 👍')+'</p>');
 return h+'<div data-keepscroll="devf" class="rplist">'+sh.map(function(r){var i=l.indexOf(r),bi=r.qi&&r.sn===BR.name&&typeof QIDS!=="undefined"?QIDS.indexOf(r.qi):-1;
  return '<div class="rprow"><div class="rph"><b>'+esc(r.gn)+'</b><span class="chip">'+esc(rpWhy(r.r)||"شي ثاني")+'</span>'+(BR.repMore?'<span class="chip rpsn">'+esc(r.sn)+'</span>':'')+(r.c>1?'<span class="chip">×'+ar(r.c)+'</span>':'')+'</div>'+(r.q?'<div>❓ '+esc(r.q)+'</div><div class="muted">الجواب المكتوب: '+(dvMask()?'•••':esc(r.a))+'</div>':'')+r.ns.slice(0,6).map(function(n){return '<div>💬 '+esc(n)+'</div>';}).join('')
  +'<small class="muted">'+esc(rpWhen(r.at||r.t))+(r.of?' · كان بدون نت':'')+'<br>'+esc(r.dv)+' · '+esc(rpStTxt(r.st))+'</small><div class="top"><button class="sm'+(r.x?'':' g')+'" data-a="dv_rpdone" data-v="'+i+'">'+(r.x?'↩️ رجّعه للباقية':'✓ انحل')+'</button>'+(bi>=0&&!dLocked(bi)?'<button class="sm" data-a="dv_dedit" data-v="'+bi+'">✏️ عدّل السؤال</button>':'')+'</div></div>';}).join('')+'</div>';}
function rpDevAct(a,el,v){
 if(a==="dv_rpload"){rpLoad();return "local";}
 if(a==="dv_rpf"){L.rpl.f=el.dataset.k;render();return "local";}
 if(a==="dv_rpcopy"){rpCopy(rpText(L.rpl.list.filter(function(r){return r.x===(L.rpl.f==="x");}).map(function(r){return Object.assign({},r,{t:r.at||r.t,n:r.ns.join(" / ")});})));return "local";}
 if(a==="dv_rpdone"){var r=L.rpl.list[v];if(!r)return "local";var to=!r.x;r.x=to;render();
  Promise.all(r.ids.map(function(id){return rpPutDb("repx%2F"+r.si.id+"%2F"+id,to?"1":"0",r.si.u);})).then(function(){toast(to?"✓ انتقل لقائمة «انحلّت»":"✓ رجع للباقية");},function(){r.x=!to;render();toast("لم يُحفظ، تأكد من النت");});return "local";}
 return false;}
/* رابط القائمة المباشر */
function rpHash(){if(!/^#balaghat\b/.test(location.hash))return;L.dev=true;L.dTab="fl";L.devErr="";}
/* الملاحظات القديمة المحفوظة في الجهاز بزر 🚩 السابق تنتقل للبلاغات مرة وحدة */
function rpOld(){try{if(!FL.length||localStorage.getItem(RPK+"_o"))return;FL.forEach(function(x){var r={"الجواب غلط":"a","السؤال مو واضح":"q","خطأ إملائي":"q","ما يناسب الطلاب":"q"}[x.r]||"o",t=x.t||Date.now();RP.push({id:rpId(t),t:t,g:x.g||"",gn:gname(x.g)||"لعبة",r:r,n:[x.r&&rpWhy(r)!==x.r?x.r:"",x.n||""].filter(Boolean).join("، ").slice(0,400),q:String(x.q||"").slice(0,240),a:String(x.a||"").slice(0,140),qi:rpQid(x),dv:"",st:{},s:0});});rpSave();localStorage.setItem(RPK+"_o","1");}catch(e){}}
