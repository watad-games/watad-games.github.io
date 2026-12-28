/* ===== وضع المطور: إحصاءات اللعب =====
   جهاز المقدم يجمع: كم جلسة ودقيقة لكل لعبة، وكل سؤال كم مرة طُرح وكم مرة عُرف جوابه. بدون أسماء ولا نقاط ولا رمز غرفة.
   تُحفظ في الجهاز أول وتوصل إذا فيه نت: t/pst%2F<الموقع>%2F<الوقت-رقم> فيها {g:{لعبة:[جلسات،دقايق]},q:{بصمة السؤال:[مرات،عُرف]}} */
var STK=BR.sp+"st_"+BR.id,ST={g:{},q:{},out:[]},STT={},STAT=0,STB=false;
try{var st0=JSON.parse(localStorage.getItem(STK)||"null");if(st0&&st0.g&&st0.q&&Array.isArray(st0.out))ST=st0;}catch(e){}
try{STT=JSON.parse(sessionStorage.getItem(STK)||"{}")||{};}catch(e){STT={};}
function stOn(){try{return !TJ&&location.protocol!=="file:"&&!window.WOFFILE&&!!BR.fb&&!!window.fetch&&!navigator.webdriver&&location.search.indexOf("tajriba")<0&&!!BR.site&&new URL(BR.site).host===location.host&&L.mode==="host"&&!L.tv&&!WATCH&&!DAILYP&&!dvLand();}catch(e){return false;}}
function stSave(){try{localStorage.setItem(STK,JSON.stringify(ST));}catch(e){}}
function stQ(id,ok){if(!stOn()||L.prac||!id||id.charAt(0)!=="b")return;var k=bkey(+id.slice(1)),r=ST.q[k]||(ST.q[k]=[0,0]);r[0]++;if(ok)r[1]++;STAT=STAT||Date.now();stSave();}
/* كل ربع دقيقة: اللعبة المفتوحة ياخذ وقتها. والجلسة تُحسب بعد دقيقة ونص لعب، مرة وحدة كل ٦ ساعات */
function stTick(){if(document.hidden||!stOn())return;var g=!L.myq&&!L.hist&&!L.league&&!L.print&&!L.daily&&!L.prac&&rpGame();if(!g||g==="eve")return;var t=STT[g]||(STT[g]={s:0,at:0}),r;if(t.at&&Date.now()-t.at>6*3600e3)t.s=0;t.s+=15;t.at=Date.now();
 if(t.s===90||(t.s>90&&t.s%60===0)){r=ST.g[g]||(ST.g[g]=[0,0]);if(t.s===90)r[0]++;r[1]+=t.s===90?1.5:1;STAT=STAT||Date.now();stSave();}try{sessionStorage.setItem(STK,JSON.stringify(STT));}catch(e){}}
function stFlush(now){if(!stOn())return;if((Object.keys(ST.g).length||Object.keys(ST.q).length)&&(now||Date.now()-STAT>8*60e3)){ST.out.push({id:rpId(Date.now()),d:{g:ST.g,q:ST.q}});if(ST.out.length>60)ST.out.shift();ST.g={};ST.q={};STAT=0;stSave();}
 if(STB||!ST.out.length||navigator.onLine===false)return;STB=true;var o=ST.out[0];rpPutDb("pst%2F"+(BR.rep||BR.id)+"%2F"+o.id,JSON.stringify(o.d)).then(function(){ST.out=ST.out.filter(function(x){return x.id!==o.id;});stSave();STB=false;if(ST.out.length)stFlush();},function(){STB=false;});}
setInterval(function(){try{stTick();stFlush();}catch(e){}},15000);
document.addEventListener("visibilitychange",function(){if(document.hidden)try{stFlush(true);}catch(e){}});
/* ---------- القراءة ---------- */
function stLoad(){if(!BR.fb||!window.fetch||location.protocol==="file:"||window.WOFFILE){L.stt={err:"الإحصاءات تفتح في الموقع نفسه وفيه نت."};render();return;}L.stt={busy:true,list:(L.stt&&L.stt.list)||null,d:(L.stt&&L.stt.d)||30};render();var fail=[],e=function(x){return encodeURIComponent(JSON.stringify(x));};
 Promise.all(rpSites().map(function(s){var k="pst%2F"+s.id+"%2F",out=[],pg=function(from,n){return fetch(s.u.replace(/\/$/,"")+"/t.json?orderBy="+e("$key")+"&startAt="+e(from)+"&endAt="+e(k+"~")+"&limitToFirst=400",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("db "+r.status);return r.json();}).then(function(j){var ks=Object.keys(j||{}).sort();ks.forEach(function(x){if(x===from)return;var d;try{d=JSON.parse(j[x].d);}catch(_){return;}if(d&&typeof d==="object")out.push({t:x.slice(k.length,k.length+8),d:d});});return ks.length>=400&&n<25?pg(ks[ks.length-1],n+1):out;});};
  return pg(k+"2026",0).catch(function(){fail.push(s.n);return [];});})).then(function(a){L.stt={list:[].concat.apply([],a),fail:fail,d:(L.stt&&L.stt.d)||30};render();});}
function stSum(l){var g={},q={};l.forEach(function(r){var a=r.d.g||{},b=r.d.q||{};Object.keys(a).forEach(function(k){var v=a[k];if(!Array.isArray(v)||!gname(k))return;var o=g[k]||(g[k]=[0,0]);o[0]+=+v[0]||0;o[1]+=+v[1]||0;});Object.keys(b).forEach(function(k){var v=b[k];if(!Array.isArray(v))return;var o=q[k]||(q[k]=[0,0]);o[0]+=+v[0]||0;o[1]+=+v[1]||0;});});return {g:g,q:q};}
function stRow(i,r){var q=ovrApply(i,BANK[i]),hid=dHidden(i);return '<div class="opt" style="display:block'+(hid?';opacity:.55':'')+'"><div><b>'+esc(q[1])+'</b></div><div>✅ '+(dvMask()?'•••':esc(q[2]))+'</div><div class="muted" style="font-size:.88em">طُرح '+cw(r[0],"مرة")+'، '+(r[1]?'وعُرف جوابه '+cw(r[1],"مرة"):'وما أحد عرفه')+(hid?' · <b>مخفي</b>':'')+'</div>'+(dLocked(i)?'':'<div class="top" style="gap:6px;margin:6px 0 0"><button class="sm" data-a="dv_dedit" data-v="'+i+'">✏️ عدّل</button><button class="sm" data-a="dv_dhide" data-v="'+i+'">'+(hid?'↩️ رجّعه':'🙈 أخفِه')+'</button></div>')+'</div>';}
function vDevSt(){var s=L.stt;if(!s){setTimeout(stLoad,0);s={busy:true,d:30};}
 if(s.err)return '<p class="muted">'+esc(s.err)+'</p>';
 var h='<div class="top" style="gap:6px;flex-wrap:wrap;margin:0 0 8px"><button class="sm'+(s.d?' g':'')+'" data-a="dv_std" data-v="30">آخر ٣٠ يوم</button><button class="sm'+(s.d?'':' g')+'" data-a="dv_std" data-v="0">كل الوقت</button><button class="sm" data-a="dv_stload">🔄 حدّث</button>'+dvAnsBtn()+'</div>';
 if(s.fail&&s.fail.length)h+='<p class="rpe">ما قدرت أجيب إحصاءات '+s.fail.map(esc).join(' و')+'. تأكد من النت واضغط «حدّث».</p>';
 if(s.busy)h+='<p class="muted">⏳ جاري التحميل…</p>';if(!s.list)return h;
 var from=s.d?visDay(s.d):"0",r=stSum(s.list.filter(function(x){return x.t>=from;})),gs=Object.keys(r.g).sort(function(a,b){return r.g[b][0]-r.g[a][0]||r.g[b][1]-r.g[a][1];}),mx=gs.length?r.g[gs[0]][0]||1:1;
 var none=GAMES.filter(function(g){return !r.g[g.id];});
 h+='<h3 style="margin:10px 0 6px">🎮 أكثر الألعاب لعبًا</h3>';
 if(!gs.length)return h+'<p>ما فيه أرقام للحين. الحساب يبدأ من أول جلسة بعد نشر هذه الميزة'+(BR.repMore?'، من '+rpSites().map(function(y){return '«'+esc(y.n)+'»';}).join(' و'):'')+'.</p>';
 h+='<div class="stbar">'+gs.map(function(k){var v=r.g[k];return '<div><span>'+esc(gname(k))+'</span><i><b style="width:'+Math.max(4,Math.round(v[0]/mx*100))+'%"></b></i><small>'+cw(v[0],"جلسة")+' · '+ar(Math.round(v[1]))+' د</small></div>';}).join("")+'</div>';
 if(none.length)h+='<p class="muted" style="margin:8px 0">ما لُعبت: '+none.map(function(g){return esc(g.name);}).join('، ')+'.</p>';
 var ix={};BANK.forEach(function(_,i){if(!ADEAD[i])ix[bkey(i)]=i;});var ks=Object.keys(r.q).filter(function(k){return ix[k]!==undefined;}),hard=ks.filter(function(k){return r.q[k][0]>=2&&!r.q[k][1];}).sort(function(a,b){return r.q[b][0]-r.q[a][0];}),easy=ks.filter(function(k){return r.q[k][0]>=4&&r.q[k][1]/r.q[k][0]>=.9;}).sort(function(a,b){return r.q[b][0]-r.q[a][0];});
 var part=function(t,l,em){return '<h3 style="margin:16px 0 6px">'+t+(l.length?' ('+ar(l.length)+')':'')+'</h3>'+(l.length?l.slice(0,15).map(function(k){return stRow(ix[k],r.q[k]);}).join(""):'<p class="muted">'+em+'</p>');};
 return h+part('🤔 أسئلة ما أحد عرفها',hard,'ما فيه سؤال طُرح مرتين أو أكثر وما أحد عرفه.')+part('😎 أسئلة الكل يعرفها',easy,'ما فيه سؤال طُرح ٤ مرات أو أكثر وعرفوه كل مرة.')+'<p class="muted" style="margin-top:12px">'+cw(ks.length,"سؤال")+' طُرحت في هذه المدة. تُحسب من ألعاب الأسئلة اللي تُسجَّل إجاباتها، بدون أسماء.</p>';}
function stAct(a,el,v){if(a==="dv_stload"){stLoad();return "local";}if(a==="dv_std"){if(L.stt)L.stt.d=v;render();return "local";}return false;}
