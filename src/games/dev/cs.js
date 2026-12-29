/* ===== وضع المطور: تجهيز المسابقة =====
   كل مسابقة: اسم وألعاب بالترتيب وأسئلة مختارة، محفوظة في هذا الجهاز. وقت التشغيل تصير برنامج سهرة (G.prog)،
   والأسئلة المختارة تطلع أول ما يناسبها دور (preferFresh)، وإذا خلصت تكمل اللعبة من البنك عادي.
   الأسئلة محفوظة ببصمة نصها (bkey) عشان تنتقل بين الجهازين والموقعين. */
var CSK=BR.sp+"cs_"+BR.id,CSGO=BR.sp+"csgo",CSL=null;
function csAll(){if(!CSL){try{CSL=JSON.parse(localStorage.getItem(CSK)||"[]");}catch(e){}if(!Array.isArray(CSL))CSL=[];CSL=CSL.filter(function(c){return c&&c.id;});CSL.forEach(function(c){if(!Array.isArray(c.g))c.g=[];if(!Array.isArray(c.q))c.q=[];});}return CSL;}
function csSave(){try{localStorage.setItem(CSK,JSON.stringify(CSL));}catch(e){toast("⚠️ ذاكرة المتصفح مليانة، لم تُحفظ المسابقة");}}
function csGet(id){return csAll().filter(function(c){return c.id===id;})[0]||null;}
function csName(c){return (c.n||"").trim()||"مسابقة بدون اسم";}
/* للألعاب */
function csHas(i){var c=typeof G!=="undefined"&&G&&G.cs;return !!(c&&c.k&&c.k[bkey(i)]);}
function csPick(ids){var c=typeof G!=="undefined"&&G&&G.cs;if(!c||!c.k)return null;var f=ids.filter(function(id){if(id.charAt(0)!=="b")return false;var k=bkey(+id.slice(1));return c.k[k]&&!c.u[k];});return f.length?f:null;}
function csUse(k){var c=typeof G!=="undefined"&&G&&G.cs;if(c&&c.k&&k.charAt(0)==="q"&&c.k[k.slice(1)])c.u[k.slice(1)]=1;}
/* مسابقة السرعة تسحب أسئلتها دفعة وحدة: المختارة أول، والباقي يكمّل العدد */
function csDeck(ids,n){var a=csPick(ids);if(!a)return null;shuf(a);a=grpUniq(a).slice(0,n);if(a.length<n){var h={};a.forEach(function(x){h[x]=1;});var r=preferFresh(ids,true).filter(function(x){return !h[x];});shuf(r);a=grpUniq(a.concat(r)).slice(0,n);}return shuf(a);}
function csGames(c){var ok={};(GAMES||[]).forEach(function(g){ok[g.id]=1;});return c.g.filter(function(g){return ok[g];});}
function csApply(c){if(G.grp)grpEnd();var gs=csGames(c).filter(function(g){return G.indiv||SOLOG.indexOf(g)<0;}),k={},n=0;c.q.forEach(function(x){k[x]=1;n++;});
 resetAll();L.myq=L.hist=L.league=L.print=L.daily=L.prac=false;L.lbz=false;L.panel=false;L.progOpen=false;
 G.cs=n||gs.length?{id:c.id,n:csName(c),k:n?k:null,u:{},t:n}:null;if(G.cs&&!gs.length)G.cs.free=1;LMAP=null;
 if(n){var by={};BANK.forEach(function(_,i){if(k[bkey(i)]){var s=sjOf(Q("b"+i));if(s)by[s]=(by[s]||0)+1;}});var cats=Object.keys(by).sort(function(a,b){return by[b]-by[a];}).slice(0,6);if(cats.length>=2){G.sj.cats=cats;G.sj.cleared=false;G.sj.pickTeam=false;}}
 if(gs.length){G.prog={on:true,dv:1,steps:[{g:"lobby"}].concat(gs.map(function(g){return {g:g};}),[{g:"win"}]),i:0,mins:0,rd:[],base:null};progGo(0);}else G.v="home";
 L.dev=false;commit();render();toast("🗂️ بدأت «"+csName(c)+"»");}
function csOff(){if(G.prog)G.prog.on=false;G.cs=null;LMAP=null;commit();render();}
/* بعد فتح الغرفة أو الجهاز الواحد: يجهّزون الأسر، وأول ما يبدؤون تشتغل المسابقة */
function csPend(){if(dvLand()||TJ||L.mode==="player"||L.csw===0)return;if(L.csw===undefined){var x=(localStorage.getItem(CSGO)||"").split("|");L.csw=x[0]&&Date.now()-x[1]<30*60e3?x[0]:0;if(!L.csw)return;if(G.v==="setup")L.css=1;
  setTimeout(function(){if(G.v!=="setup"){G.v="home";render();var b=app.querySelector('[data-a="setup"]');if(b)b.click();}L.css=1;var c=csGet(L.csw);if(c)toast("🗂️ «"+csName(c)+"» جاهزة: جهّزوا "+TWS()+" ثم ابدؤوا");},700);return;}
 if(G.v==="setup")L.css=1;else if(L.css&&G.v==="home"&&G.teams.length){var c=csGet(L.csw);L.csw=0;try{localStorage.removeItem(CSGO);}catch(e){}if(c)setTimeout(function(){csApply(c);},0);}}
function csTick(){csPend();if(L.mode==="host"&&G.cs&&!G.cs.free&&!(G.prog&&G.prog.on)){G.cs=null;LMAP=null;}}
/* ---------- الشاشة ---------- */
function csBtns(){return '<button class="sm g" data-a="dv_csnew">➕ مسابقة جديدة</button><button class="sm" data-a="dv_cspo">📥 الصق مسابقة</button>';}
function vDevCs(){if(L.csE){var c0=csGet(L.csE);if(c0)return vCsEdit(c0);L.csE=null;}
 var l=csAll(),x='';
 if(G.cs)x+='<div class="opt dvon"><span class="n">🟢 شغّالة الحين: <b>'+esc(G.cs.n)+'</b>'+(G.cs.t?'<br><small class="muted">طلع '+ar(Object.keys(G.cs.u||{}).length)+' من '+cw(G.cs.t,"سؤال")+' اخترتها</small>':'')+'</span><button class="sm" data-a="dv_csoff">⏹️ أوقفها</button></div>';
 x+='<p class="muted">اختر الألعاب والأسئلة من الحين، ويوم المسابقة تضغط «ابدأ» وتمشي بالترتيب. تُحفظ في هذا الجهاز.</p><div class="top" style="gap:6px;flex-wrap:wrap;margin:0 0 10px">'+csBtns()+'</div>';
 if(L.csP)x+='<div class="top" style="gap:6px;margin:0 0 10px"><input data-csin="1" data-keep="1" placeholder="الصق النص اللي نسخته من الجهاز الثاني" style="flex:1;min-width:0"><button class="sm g" data-a="dv_csin">أضفها</button></div>';
 if(!l.length)return x+'<p style="text-align:center;padding:16px 0"><b>ما فيه مسابقات محفوظة للحين.</b></p>';
 return x+l.slice().reverse().map(function(c){var ask=L.csA===c.id,go=L.csS===c.id;return '<div class="opt" style="display:block"><div><b>'+esc(csName(c))+'</b></div><div class="muted" style="font-size:.88em">'+(c.g.length?cw(csGames(c).length,"لعبة"):'بدون ألعاب')+' · '+(c.q.length?cw(c.q.length,"سؤال"):'أسئلة البنك')+'</div>'
  +(go?'<div class="csgo"><b>'+(dvLand()?'وين تلعبونها؟':'نوقف اللي شغّال ونبدأ المسابقة؟')+'</b><div class="top" style="gap:6px;flex-wrap:wrap;margin:6px 0 0">'+(dvLand()?'<button class="sm g" data-a="dv_csgo" data-k="room">📱 في غرفة بالجوالات</button><button class="sm g" data-a="dv_csgo" data-k="solo">🖥️ على هذا الجهاز بس</button>':'<button class="sm g" data-a="dv_csgo" data-k="now">نعم، ابدأ</button>')+'<button class="sm" data-a="dv_csask" data-k="">رجوع</button></div></div>'
  :'<div class="top" style="gap:6px;flex-wrap:wrap;margin:6px 0 0"><button class="sm g" data-a="dv_csask" data-k="'+esc(c.id)+'">▶️ ابدأ</button><button class="sm" data-a="dv_csed" data-k="'+esc(c.id)+'">✏️ عدّل</button><button class="sm" data-a="dv_cscp" data-k="'+esc(c.id)+'">📋 انسخها لجهاز ثاني</button><button class="sm" data-a="dv_csdel" data-k="'+esc(c.id)+'">'+(ask?'متأكد؟ احذفها':'🗑️ احذف')+'</button></div>')+'</div>';}).join("");}
function csSet(c){var h={};c.q.forEach(function(k){h[k]=1;});return h;}
function csFind(c){var f=L.dF||{},s=(L.csQ||"").trim(),k=s.length>1?dn(s):"",h=csSet(c),sn={},out=[];
 for(var i=0;i<BANK.length;i++){if(ADEAD[i]||dHidden(i))continue;if(L.csO&&!h[bkey(i)])continue;var q=ovrApply(i,BANK[i]);if(f.c&&q[0]!==f.c)continue;if(f.l&&q[5]!==+f.l)continue;if(k&&dn(q[1]).indexOf(k)<0&&dn(q[2]).indexOf(k)<0)continue;if(sn[bkey(i)])continue;sn[bkey(i)]=1;out.push(i);}return out;}
function vCsEdit(c){var t=L.csT||"g",h=csSet(c),x='<div class="top" style="gap:6px;margin:0 0 8px"><input data-csn="1" data-keep="1" maxlength="40" placeholder="اسم المسابقة، مثلًا: مسابقة الثلاثاء" value="'+esc(c.n||"")+'" style="flex:1;min-width:0"><button class="sm g" data-a="dv_csed" data-k="">✓ تم</button></div>'
  +'<div class="top" style="gap:6px;margin:0 0 10px"><button class="sm'+(t==="g"?' g':'')+'" data-a="dv_cst" data-k="g">🎮 الألعاب ('+ar(c.g.length)+')</button><button class="sm'+(t==="q"?' g':'')+'" data-a="dv_cst" data-k="q">❓ الأسئلة ('+ar(c.q.length)+')</button></div>';
 if(t==="g")return x+'<p class="muted">اضغط الألعاب بالترتيب اللي تبيه. ضغطة ثانية تشيلها.</p><div class="csg">'+GAMES.map(function(g){var n=c.g.indexOf(g.id);return '<button class="'+(n>=0?'on':'')+'" aria-pressed="'+(n>=0)+'" data-a="dv_csg" data-k="'+esc(g.id)+'">'+(n>=0?'<i>'+ar(n+1)+'</i>':'')+(g.e?g.e+' ':'')+esc(g.name)+(SOLOG.indexOf(g.id)>=0?' <small>(للأفراد)</small>':'')+(soonOn(g.id)?' <small>(قريبًا)</small>':'')+'</button>';}).join("")+'</div>';
 var l=csFind(c),np=(L.dP||1)*50,f=L.dF||{},sel=function(k,o){return '<select data-df="'+k+'" style="flex:1;min-width:0">'+o.map(function(y){return '<option value="'+esc(y[0])+'"'+(String(f[k]||"")===String(y[0])?' selected':'')+'>'+esc(y[1])+'</option>';}).join("")+'</select>';};
 x+='<input data-csq="1" data-keep="1" placeholder="دوّر بكلمة من السؤال أو الجواب" value="'+esc(L.csQ||"")+'" style="width:100%;margin:0 0 6px"><div class="top" style="gap:6px;margin:0 0 6px">'+sel("c",[["","كل الفئات"]].concat(Object.keys(CATN).map(function(k){return [k,CATN[k]];})))+sel("l",[["","كل الصعوبات"],[200,"٢٠٠"],[400,"٤٠٠"],[600,"٦٠٠"]])+'</div>'
  +'<div class="top" style="gap:6px;flex-wrap:wrap;margin:0 0 6px"><button class="sm'+(L.csO?' g':'')+'" data-a="dv_cso">✅ المختارة بس</button><button class="sm" data-a="dv_csrnd">🎲 أضف ١٠ عشوائيًا</button>'+dvAnsBtn()+'</div><p class="muted" style="margin:4px 0">'+(l.length?cw(l.length,"سؤال"):L.csO?'ما اخترت أسئلة للحين':'ما لقيت شي')+'. الأسئلة المختارة تطلع أول، وإذا خلصت تكمل اللعبة من بقية الأسئلة.</p>';
 return x+'<div data-keepscroll="csq" style="max-height:46vh;overflow:auto">'+l.slice(0,np).map(function(i){var q=ovrApply(i,BANK[i]),on=h[bkey(i)];return '<button class="wq'+(on?'':' off')+'" aria-pressed="'+!!on+'" data-a="dv_csq" data-v="'+i+'"><span>'+(on?'✅':'⬜')+'</span><span><b>'+esc(q[1])+'</b><small>'+(dvMask()?'•••':esc(q[2]))+' · '+esc(CATN[q[0]]||q[0])+' · '+ar(q[5])+'</small></span></button>';}).join("")+(l.length>np?'<button style="width:100%;margin:6px 0" data-a="dv_more">عرض ٥٠ زيادة (باقي '+ar(l.length-np)+')</button>':'')+'</div>';}
function csAct(a,el,v){var k=el.dataset.k,c=L.csE?csGet(L.csE):null;
 if(a==="dv_csnew"){c={id:"c"+Date.now().toString(36),n:"",g:[],q:[]};csAll().push(c);csSave();L.csE=c.id;L.csT="g";L.csO=false;L.csQ="";render();return "local";}
 if(a==="dv_csed"){L.csE=k||null;L.csT="g";L.csO=false;L.csQ="";L.dP=1;L.csS=L.csA=null;render();return "local";}
 if(a==="dv_cst"){L.csT=k;L.dP=1;render();return "local";}
 if(a==="dv_csg"&&c){var j=c.g.indexOf(k);if(j>=0)c.g.splice(j,1);else c.g.push(k);csSave();render();return "local";}
 if(a==="dv_csq"&&c){var b=bkey(v),i=c.q.indexOf(b);if(i>=0)c.q.splice(i,1);else c.q.push(b);csSave();render();return "local";}
 if(a==="dv_cso"){L.csO=!L.csO;L.dP=1;render();return "local";}
 if(a==="dv_csrnd"&&c){var o0=L.csO;L.csO=false;var h=csSet(c),p=csFind(c).filter(function(x){return !h[bkey(x)]&&!isSeen("q"+bkey(x));});L.csO=o0;if(p.length<10)p=csFind(c).filter(function(x){return !h[bkey(x)];});p=grpUniq(shuf(p.map(function(x){return "b"+x;}))).slice(0,10);p.forEach(function(id){c.q.push(bkey(+id.slice(1)));});csSave();toast(p.length?"➕ أُضيف "+cw(p.length,"سؤال"):"ما بقي أسئلة تُضاف من المعروض");render();return "local";}
 if(a==="dv_csdel"){if(L.csA!==k){L.csA=k;render();return "local";}L.csA=null;CSL=csAll().filter(function(x){return x.id!==k;});csSave();render();return "local";}
 if(a==="dv_csask"){L.csA=null;if(!k){L.csS=null;render();return "local";}c=csGet(k);if(!c)return "local";if(!c.g.length&&!c.q.length){toast("اختر لها ألعابًا أو أسئلة أول");return "local";}L.csS=k;if(!dvLand()&&!dvGame()&&!(G.prog&&G.prog.on)&&G.teams.length){L.csS=null;csApply(c);return "local";}render();return "local";}
 if(a==="dv_csgo"){c=csGet(L.csS);if(!c)return "local";if(k==="now"){L.csS=null;if(!G.teams.length){L.csw=c.id;L.css=1;L.dev=false;toast("🗂️ «"+csName(c)+"» جاهزة: جهّزوا "+TWS()+" ثم ابدؤوا");render();return "local";}csApply(c);return "local";}
  try{localStorage.setItem(CSGO,c.id+"|"+Date.now());}catch(e){}var go=function(hs){location.hash=hs;location.reload();};
  if(k==="solo")go("solo");else WSHIM.newRoom().then(go,function(){toast("متصفحك ما يدعم الغرف الآمنة، حدّثه وجرّب مرة ثانية");});return "local";}
 if(a==="dv_csoff"){csOff();return "local";}
 if(a==="dv_cscp"){c=csGet(k);if(!c)return "local";var tx="CS1:"+b64u(JSON.stringify({n:c.n,g:c.g,q:c.q}));var ok=function(){toast("📋 نُسخت. الصقها في الجهاز الثاني من وضع المطور، ثم المسابقات");};try{navigator.clipboard.writeText(tx).then(ok,function(){prompt("انسخ النص:",tx);});}catch(e){prompt("انسخ النص:",tx);}return "local";}
 if(a==="dv_cspo"){L.csP=!L.csP;render();return "local";}
 if(a==="dv_csin"){var e=DVR.querySelector("[data-csin]"),s=(e&&e.value||"").trim(),d=null;try{var p1=s.indexOf("CS1:");if(p1>=0)d=JSON.parse(ub64t(s.slice(p1+4)));}catch(_){}
  if(!d||!Array.isArray(d.g)||!Array.isArray(d.q)){toast("النص ناقص أو مو نص مسابقة، انسخه كامل مرة ثانية");return "local";}
  var str=function(l,n){return l.filter(function(y){return typeof y==="string"&&/^\w{1,20}$/.test(y);}).slice(0,n);};csAll().push({id:"c"+Date.now().toString(36),n:String(d.n||"").slice(0,40),g:str(d.g,40),q:str(d.q,1500)});csSave();L.csP=false;toast("✓ أُضيفت المسابقة");render();return "local";}
 return false;}
function csInput(el){if(el.dataset.csn){var c=csGet(L.csE);if(c){c.n=el.value;csSave();}return true;}if(el.dataset.csq){L.csQ=el.value;L.dP=1;render();return true;}return !!el.dataset.csin;}
