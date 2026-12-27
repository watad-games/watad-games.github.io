/* ===== مطبخ الكشتة =====
   كل أسرة لها عزبة في النفود. كل دور سؤال واحد للكل: الصح شغلتين والخطأ شغلة، وبعدها الكل يشتغل مع بعض.
   الاختيارات توصل من جوال كل أسرة بالحضور (ks رقم المرحلة، ksv الاختيار)، والمقدم يقدر يختار عن أي أسرة. */
var KS_MAX=8,KS_N=8;
var KSX=[["ruwaq","🎪","رواق","يصد الهوا عن النار والأكل"],["cool","🧊","ثلاجة ثلج","تحفظ اللحم من الحصني"],["wood","🪵","حطب مستورد زيادة","يكفي النار لين آخر الليل"],["samn","🍯","سمن وعسل","قرص الجمر يزيد ٦ نقاط"],["lamp","🏮","فانوس","الضيف يشوف نوركم من بعيد: ٥ نقاط"],["bags","🗑️","أكياس زبالة","تنظيف المكان ما ياخذ منكم شغلة"]];
var KSJ={rug:["🟥","افرشوا الجلسة"],fire:["🔥","شبّوا النار"],wood:["🪵","زيدوا الحطب"],roast:["🫘","احمسوا البن"],pound:["🥣","دقّوا البن مع الهيل"],dal:["🫖","حطّوا الدلة على النار"],pour:["☕","صبّوا القهوة"],kabsa:["🍲","اطبخوا كبسة"],mandi:["🕳️","ادفنوا المندي في الحفرة"],qurs:["🫓","ادفنوا قرص الجمر"],shawi:["🍢","اشووا اللحم"],t_kabsa:["🍽️","غرّفوا الكبسة وقدّموها"],t_mandi:["🍽️","طلّعوا المندي وقدّموه"],t_qurs:["🫓","طلّعوا القرص وانفضوه"],t_shawi:["🍢","نزّلوا الشوي وقدّموه"],cover:["🧺","غطّوا الأكل والأغراض"],gift:["🤝","ودّوا ذوقة للجيران"],out:["💧","طفّوا النار بالموية"],trash:["🗑️","لمّوا الزبالة"]};
var KSD={kabsa:{n:"الكبسة",p:20,b:8,t:2,o:2},mandi:{n:"المندي",p:30,b:30,t:3,o:99},qurs:{n:"قرص الجمر",p:12,b:3,t:1,o:1},shawi:{n:"الشوي",p:14,b:4,t:1,o:1}};
/* كل دور: وقته في اليوم، وعنوانه */
var KSR=[[0,"بعد العصر","☀️"],[.4,"العصر","☀️"],[.8,"قرب المغرب","🌇"],[1,"الغروب","🌇"],[1.75,"بعد المغرب","🌙"],[2,"الليل","🌙"],[2,"بعد العشاء","🌙"],[2,"الختام","🌙"]];
var KSE={wind:["🌬️","الهوا","السما مغبرّة من بعيد. الهوا جاي بعد هذا الدور، واللي ما عنده رواق يغطي أكله"],fox:["🦊","الحصني","حول العزبة آثار حصني. بيجي بعد هذا الدور، واللحم المكشوف ياخذه"],guest:["🚙","الضيف","نور سيارة من بعيد. ضيف جاي بعد هذا الدور، جهّزوا الجلسة والقهوة"]};
function ksFresh(){return {on:false,st:"set",r:0,qs:"mix",rk:"",q:null,op:[],ci:0,man:{},ok:{},fz:[],tm:[],ev:{},rep:null,hit:"",fo:-1,log:"",wins:[],seq:0,used:{}};}
function ksReset(){var o=G.ks||{},f=ksFresh();if(o.qs)f.qs=o.qs;G.ks=f;L.ksp=null;}
function ksOn(){var x=G.ks;return !!(x&&x.on&&x.tm&&x.tm.length===G.teams.length);}
function ksKey(){return "k"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);}
function ksTm(){return {x:[],h:0,w:3,rug:0,cof:0,d:{},main:"",meat:1,srv:0,gst:0,gif:0,cov:0,out:0,tr:0,sc:0,rt:0,lost:[],won:[]};}
function ksAll(){return G.teams.map(function(_,t){return t;});}
/* الكبسة مؤنثة وباقي الأكل مذكر */
function ksF(k,a,b){return k==="kabsa"?b:a;}
function ksHas(m,k){return m.x.indexOf(k)>=0;}
/* ---- السؤال ---- */
function ksQ(){var x=G.ks,q=x.q;if(!q)return null;if(q.f!==undefined){var f=KASHTAQ[q.f];return f?{q:f[0],a:f[1],x:f[4],s:f[5],id:""}:null;}var r=Q(q.b);return r?{q:r[1],a:r[2],x:"",s:"",id:q.b}:null;}
function ksDrawF(site){var p=[];KASHTAQ.forEach(function(f,i){if(((f[2]||[])[0]==="site")===!!site)p.push(i);});var x=G.ks,k=function(i){return "ks"+hq(KASHTAQ[i][0]);},f=p.filter(function(i){return !x.used[i];});if(f.length)p=f;
 var i=p[freshDeck(p.length,function(j){return k(p[j]);}).pop()],w=KASHTAQ[i];x.used[i]=1;x.q={f:i};x.op=shuf([w[1]].concat(w[3]));x.ci=x.op.indexOf(w[1]);markSeen(k(i),w);return true;}
function ksDrawB(){var x=G.ks,lv=x.r<3?200:400,ids=allIds().filter(function(id){var r=Q(id);return r&&qEff(id)===lv&&!isRiddle(r)&&!noMC(id)&&String(r[2]).length<=44&&!x.used[id];});ids=preferFresh(ids);
 for(var k=0;k<20&&ids.length;k++){var id=ids[Math.floor(Math.random()*ids.length)],o=optsFor(id);if(o.o.length===4){x.used[id]=1;x.q={b:id};x.op=o.o;x.ci=o.c;markSeen(qkey(id),id);return true;}}return false;}
function ksDraw(){var x=G.ks,b=x.qs==="bank"||(x.qs==="mix"&&x.r%2===0);x.rk=ksKey();x.man={};x.ok={};x.st="q";x.fo=-1;if(x.r===1&&x.qs!=="bank"){ksDrawF(true);return;}if(b&&ksDrawB())return;ksDrawF(false);}
/* ---- اختيارات الجوالات ---- */
function ksGot(){var x=G.ks;if(!L.ksC||L.ksC.r!==x.rk)L.ksC={r:x.rk,v:{}};var c=L.ksC.v;if(!x.rk)return c;
 peersAt("ks",x.rk).forEach(function(p){var t=p.presence.team,v=p.presence.ksv,o=c[t];if(v==null)return;if(!o||p.updatedAt>=o.at)c[t]={v:v,at:p.updatedAt,by:pname(p)};});return c;}
function ksVal(t){var x=G.ks;if(x.man[t]!==undefined)return x.man[t];var g=ksGot()[t];return g?g.v:undefined;}
function ksArr(v,ok){return (Array.isArray(v)?v:[]).filter(function(k){return typeof k==="string"&&ok(k);});}
function ksPack(t){var o=[];ksArr(ksVal(t),function(k){return KSX.some(function(e){return e[0]===k;});}).forEach(function(k){if(o.indexOf(k)<0&&o.length<3)o.push(k);});return o;}
function ksRight(t){var x=G.ks;if(x.ok[t]!==undefined)return !!x.ok[t];return ksVal(t)===x.ci;}
function ksBud(t){var x=G.ks;return (x.ok[t]?2:1)+(x.fz.indexOf(t)>=0?1:0);}
/* ---- القوانين ---- وش يمنع الشغلة: نص فاضي يعني تقدرون عليها */
function ksEmb(m){return m.h===1||m.h===2;}
function ksOnF(m){return ["kabsa","qurs","shawi"].filter(function(k){return m.d[k]&&m.d[k].s!=="ate";})[0]||"";}
function ksWhy(m,j){var x=G.ks,r=x.r,f=ksOnF(m);
 if(j==="rug")return m.rug?"مفروشة":"";
 if(j==="fire")return m.h>0?"النار شابّة":m.out?"طفّيتوها":r>=8?"وقت الختام":m.w>0?"":"خلص الحطب";
 if(j==="wood")return m.h<1?"شبّوا النار أول":m.h>3?"النار مليانة":m.w<1?"خلص الحطب":r>=8?"وقت الختام":"";
 if(j==="roast")return m.cof>0?"محموس":m.h<1?"تحتاج نار":"";
 if(j==="pound")return m.cof<1?"احمسوا البن أول":m.cof>1?"مدقوق":"";
 if(j==="dal")return m.cof<2?"دقّوا البن أول":m.cof>2?"الدلة على النار":m.h<1?"تحتاج نار":"";
 if(j==="pour")return m.cof<3?"القهوة ما جهزت":m.cof===3?"القهوة تستوي الحين":m.cof>4?"صبّيتوها":m.h<1&&!m.out?"بردت، شبّوا النار":"";
 if(j==="kabsa"||j==="mandi"){if(m.main)return m.main===j?"بدأتوا فيها":"عندكم "+KSD[m.main].n;if(j==="mandi"&&!m.meat)return "الحصني أخذ اللحم";if(j==="mandi")return ksEmb(m)?r>5?"ما يمدي عليه":"":m.h<1?"تحتاج جمر":"النار لهب، يبي لها دور وتصير جمر";if(f)return "النار مشغولة ب"+KSD[f].n;return m.h<1?"تحتاج نار":r>6?"ما يمدي عليها":"";}
 if(j==="qurs"||j==="shawi"){if(m.d[j])return "سوّيتوه";if(j==="shawi"&&!m.meat)return m.nofox?"الحصني أخذ اللحم":"اللحم في "+KSD[m.main||"kabsa"].n;if(f)return "النار مشغولة ب"+KSD[f].n;return ksEmb(m)?r>7?"ما يمدي عليه":"":m.h<1?"يحتاج جمر":"النار لهب، يبي لها دور وتصير جمر";}
 if(j.indexOf("t_")===0){var d=m.d[j.slice(2)];return !d||d.s==="ate"?"ما فيه شي":d.s==="on"?"ما استوى":"";}
 if(j==="cover")return m.cov?"مغطّاة":r>=8?"وقت الختام":"";
 if(j==="gift")return m.gif?"وصلتهم":!m.srv?"قدّموا أكلكم أول":G.teams.length<2?"ما حولكم جيران":"";
 if(j==="out")return r<8?"آخر دور":m.out?"طافية":!m.f1?"ما شبّيتوا نار":"";
 if(j==="trash")return r<8?"آخر دور":m.tr?"نظيف":"";
 return "لا";}
function ksAdd(m,p,txt){m.sc+=p;if(p>0)m.won.push([p,txt]);else if(p<0)m.lost.push([p,txt]);return p;}
/* ينفّذ شغلة على حالة الأسرة، ويرجّع سطر وش صار */
function ksDo(m,j){var x=G.ks,p=0,s="";if(ksWhy(m,j))return null;
 if(j==="rug"){m.rug=1;p=ksAdd(m,8,"الجلسة");s=ksHas(m,"ruwaq")?"فرشوا الجلسة ونصبوا الرواق":"فرشوا الجلسة";}
 else if(j==="fire"){m.h=4;m.w--;if(!m.f1){m.f1=1;p=ksAdd(m,6,"النار");}s="شبّوا النار بحطب مستورد";}
 else if(j==="wood"){m.h=Math.min(4,m.h+2);m.w--;s="زادوا الحطب";}
 else if(j==="roast"){m.cof=1;p=ksAdd(m,4,"القهوة");s="حمسوا البن";}
 else if(j==="pound"){m.cof=2;p=ksAdd(m,4,"القهوة");s="دقّوا البن مع الهيل";}
 else if(j==="dal"){m.cof=3;p=ksAdd(m,4,"القهوة");s="حطّوا الدلة على النار";}
 else if(j==="pour"){m.cof=5;p=ksAdd(m,x.gu?12:8,"القهوة");s=x.gu?"صبّوا القهوة للضيف باليمين":"صبّوا القهوة";}
 else if(KSD[j]){m.d[j]={s:"on",c:0,o:0};if(j==="kabsa"||j==="mandi"){m.main=j;m.d[j].v=m.meat?0:1;m.meat=0;}s=j==="kabsa"?(m.d[j].v?"ركّبوا كبسة بدون لحم":"ركّبوا قدر الكبسة"):j==="mandi"?"دفنوا المندي في الحفرة":j==="qurs"?"دفنوا قرص الجمر":"حطّوا الشوي على الجمر";}
 else if(j.indexOf("t_")===0){var k=j.slice(2),D=KSD[k],d=m.d[k];p=d.s==="burnt"?D.b:D.p;if(d.v)p=Math.round(p*.6);var g=0;if(k==="qurs"&&d.s!=="burnt"&&ksHas(m,"samn"))p+=6;p=ksAdd(m,p,D.n);
  if(x.gu&&(k==="kabsa"||k==="mandi")&&!m.gd){m.gd=1;g=ksAdd(m,6,"عشا الضيف");}s="قدّموا "+D.n+(d.s==="burnt"?ksF(k," وهو محترق"," وهي محترقة"):g?" للضيف":"");d.b=d.s==="burnt"?1:0;d.s="ate";m.srv=1;p+=g;}
 else if(j==="cover"){m.cov=1;s="غطّوا أكلهم وأغراضهم";}
 else if(j==="gift"){m.gif=1;p=ksAdd(m,4,"ذوقة الجيران");s="ودّوا ذوقة لجيرانهم";}
 else if(j==="out"){m.out=1;m.h=0;p=ksAdd(m,8,"إطفاء النار");s="طفّوا النار بالموية";}
 else if(j==="trash"){m.tr=1;p=ksAdd(m,8,"نظافة المكان");s="لمّوا زبالتهم";}
 return {j:j,p:p,s:s};}
function ksCopy(m){return JSON.parse(JSON.stringify(m));}
/* ترتيب الشغل حسب أهميته الحين: يكمّل عن اللي ما اختار، ويرتّب الأزرار */
function ksPri(m,j){var x=G.ks,r=x.r,ev=x.ev[r],on=m.d.kabsa&&m.d.kabsa.s==="on",dn=m.main&&m.d[m.main]&&(m.d[m.main].s==="done"||m.d[m.main].s==="burnt");
 switch(j){
 case "t_qurs":case "t_shawi":return 100;case "t_kabsa":return m.d.kabsa.o||x.gu?98:74;case "t_mandi":return x.gu||r>=8?97:73;
 case "pour":return x.gu?95:r>=8?95:36;case "out":return 90;case "trash":return 88;case "rug":return r>=8?20:86;case "fire":return r>=7&&m.cof>=4&&dn?20:85;
 case "cover":return ev==="wind"&&!(ksHas(m,"ruwaq")&&m.rug)?80:ev==="fox"&&m.meat&&!ksHas(m,"cool")?81:0;
 case "mandi":return 78;case "kabsa":return r>=4?77:r>=3?58:40;case "wood":return m.h<2&&(on||m.cof===3||(m.cof===4&&r>=5)||r===6)?83:m.h<2&&r<6?52:0;
 case "roast":return r>=5?79:66;case "pound":return r>=5?79:67;case "dal":return r>=5?82:68;case "qurs":return r>=6&&m.h===1?56:55;case "shawi":return 54;case "gift":return 45;}
 return 0;}
function ksJobs(m){return Object.keys(KSJ).filter(function(j){return !ksWhy(m,j);}).map(function(j){return [j,ksPri(m,j)];}).sort(function(a,b){return b[1]-a[1];});}
function ksBest(m){var a=ksJobs(m);return a.length&&a[0][1]>0?a[0][0]:"";}
/* اللي ما اختار نكمّل عنه، بس مو دايم بأحسن شغلة: اللي يختار بنفسه يستفيد أكثر */
function ksAuto(m){var a=ksJobs(m).filter(function(o){return o[1]>0;});if(!a.length)return "";if(a[0][1]>=85||Math.random()<.5)return a[0][0];return a[Math.floor(Math.random()*Math.min(3,a.length))][0];}
/* حالة الأسرة بعد شغلها اللي اختارته لين الحين. full: يكمّل الباقي بالمقترح */
function ksSim(t,full){var x=G.ks,m=ksCopy(x.tm[t]),n=ksBud(t),done=[];if(x.st!=="job")return {m:m,a:[],left:0};
 ksArr(ksVal(t),function(k){return !!KSJ[k];}).forEach(function(j){if(done.length>=n)return;var o=ksDo(m,j);if(o)done.push(o);});
 while(full&&done.length<n){var b=ksAuto(m);if(!b)break;var o2=ksDo(m,b);if(!o2)break;o2.au=1;done.push(o2);}
 return {m:m,a:done,left:n-done.length};}
/* ---- مراحل اللعبة ---- */
function ksStart(){var o=G.ks||{},x=ksFresh();x.qs=o.qs||"mix";x.on=true;x.st="pack";x.rk=ksKey();x.used={};x.tm=G.teams.map(ksTm);var a=Math.random()<.5?["wind","fox"]:["fox","wind"];x.ev={3:a[0],5:a[1],6:"guest"};x.fo=-1;playBase("kashta");G.ks=x;L.ksp=null;}
function ksPacked(){var x=G.ks;x.tm.forEach(function(m,t){var p=ksPack(t),r=shuf(KSX.map(function(e){return e[0];}));while(p.length<3){var k=r.pop();if(p.indexOf(k)<0)p.push(k);}m.x=p;m.w=p.indexOf("wood")>=0?6:3;});x.r=1;ksDraw();}
function ksRev(){var x=G.ks;ksAll().forEach(function(t){x.ok[t]=ksRight(t);});x.st="rev";}
function ksJob(){var x=G.ks,s=x.tm.map(function(m){return m.sc;}),mn=Math.min.apply(null,s),mx=Math.max.apply(null,s),lo=ksAll().filter(function(t){return s[t]===mn;}),any=0;
 ksAll().forEach(function(t){if(x.ok[t]){any=1;x.tm[t].rt++;addPts(t,1);}});if(x.q&&x.q.b!==undefined)qsAdd(x.q.b,!!any);
 x.fz=x.r>=4&&mx-mn>=6&&lo.length<=Math.max(1,Math.floor(G.teams.length/3))?lo:[];x.man={};x.rk=ksKey();x.st="job";x.fo=-1;x.tm.forEach(function(m){m.cov=0;});}
function ksCommit(){var x=G.ks,ev=x.ev[x.r],rep=[];
 var S=ksAll().map(function(t){return ksSim(t,true);});
 S.forEach(function(s,t){x.tm[t]=s.m;rep[t]={a:s.a,g:[],b:[]};if(s.a.some(function(o){return o.j==="gift";})){var n=(t+1)%G.teams.length;S[n].gf=(S[n].gf||0)+1;S[n].by=t;}});
 S.forEach(function(s,t){if(s.gf){ksAdd(x.tm[t],4,"ذوقة وصلتهم");rep[t].g.push("وصلتهم ذوقة من "+tname(s.by)+" +٤");}});
 x.tm.forEach(function(m,t){var R=rep[t],k,d;
  /* الطبخ */
  for(k in m.d){d=m.d[k];if(d.s==="done"){d.o++;if(d.o>=KSD[k].o){d.s="burnt";R.b.push(ksF(k,"احترق ","احترقت ")+KSD[k].n+"، "+ksF(k,"طوّل","طوّلت")+" على النار");m.lost.push([d.v?0:KSD[k].b-KSD[k].p,KSD[k].n+ksF(k," طوّل على النار واحترق"," طوّلت على النار واحترقت")]);}}
   else if(d.s==="on"){if(k==="mandi"||m.h>0)d.c++;else R.b.push("النار طفت و"+KSD[k].n+(k==="kabsa"?" وقفت":" وقف"));if(d.c>=KSD[k].t){d.s="done";R.g.push((k==="kabsa"?"استوت ":"استوى ")+KSD[k].n);}}}
  if(m.cof===3){if(m.h>0){m.cof=4;R.g.push("القهوة جاهزة");}else R.b.push("النار طفت والقهوة ما استوت");}
  /* النار: تهدا كل دور */
  if(m.h>0&&!m.out){m.h--;if(!m.h){if(x.r<KS_N)R.b.push("طفت النار");};else if(m.h===2)R.g.push("اللهب صار جمر");}
  if(ev==="wind"){if(ksHas(m,"ruwaq")&&m.rug)R.g.push("الرواق صد الهوا");else if(m.cov)R.g.push("غطّوا أكلهم وسلم من الرمل");else{if(m.h>0)m.h--;ksAdd(m,-4,"الهوا دخّل الرمل على الأكل");R.b.push("الهوا دخّل الرمل على الأكل −٤");}}
  if(ev==="fox"){if(!m.meat)R.g.push("اللحم في القدر، والحصني رجع فاضي");else if(ksHas(m,"cool"))R.g.push("الثلاجة حفظت اللحم من الحصني");else if(m.cov)R.g.push("غطّوا اللحم والحصني رجع فاضي");else{m.meat=0;m.lost.push([-8,"الحصني أخذ اللحم"]);m.nofox=1;R.b.push("الحصني أخذ اللحم");}}
  if(x.r===KS_N){if(ksHas(m,"bags")&&!m.tr){m.tr=1;ksAdd(m,8,"نظافة المكان");R.g.push("الأكياس جاهزة والمكان نظيف +٨");}
   if(m.f1&&!m.out){ksAdd(m,-6,"النار بدون موية");R.b.push("مشوا وما صبّوا موية على النار −٦");}if(!m.tr){ksAdd(m,-4,"الزبالة باقية في المكان");R.b.push("تركوا الزبالة وراهم −٤");}
   for(k in m.d)if(m.d[k].s==="on"||m.d[k].s==="done"||m.d[k].s==="burnt")R.b.push(KSD[k].n+(m.d[k].s==="on"?ksF(k," ما لحق يستوي"," ما لحقت تستوي"):ksF(k," بقى وما قدّموه"," بقت وما قدّموها")));}
 });
 x.rep=rep;x.hit=ev==="guest"?"":ev||"";x.seq++;x.st="res";x.fo=-1;fxSet(rep.some(function(r){return r.b.length;})?"":"conf",900);}
/* الضيف يجي بعد العشاء */
function ksGuest(){var x=G.ks;x.gu=1;x.hit="guest";x.tm.forEach(function(m,t){var R={a:[],g:[],b:[]};
 if(m.cof>=4&&m.h>0){ksAdd(m,10,"القهوة جاهزة للضيف");R.g.push("القهوة جاهزة للضيف +١٠");}else{m.lost.push([-10,m.cof>=4?"القهوة بردت قبل ما يجي الضيف":"الضيف جا والقهوة ما جهزت"]);R.b.push(m.cof>=4?"القهوة بردت قبل ما يجي":"القهوة ما جهزت");}
 if(m.rug){ksAdd(m,4,"مجلس الضيف");R.g.push("مجلسه مفروش +٤");}else R.b.push("ما لقى مجلس مفروش");
 if(ksHas(m,"lamp")){ksAdd(m,5,"الفانوس");R.g.push("شاف فانوسكم من بعيد +٥");}
 if(m.main&&m.d[m.main]&&m.d[m.main].s==="ate"){m.gd=1;ksAdd(m,6,"عشا الضيف");R.g.push("لقى العشا جاهز +٦");}
 x.rep[t]=R;});x.seq++;x.st="res";}
function ksNext(){var x=G.ks;x.hit="";x.rep=x.rep||[];if(x.r>=KS_N){ksFinish();return;}
 if(x.r===4&&!x.p1){x.p1=1;x.st="stop";return;}if(x.r===6&&!x.p2){x.p2=1;x.st="stop";return;}
 if(x.r===6&&!x.gu){ksGuest();return;}
 x.r++;ksDraw();}
function ksFinish(){var x=G.ks,b=-1e9;x.tm.forEach(function(m){b=Math.max(b,m.sc);});x.wins=ksAll().filter(function(t){return x.tm[t].sc===b;});x.wins.forEach(function(t){addPts(t,5);});settle(x.tm.map(function(m){return m.sc;}),"kashta");x.st="end";x.hit="";x.fo=x.wins[0];fxSet("conf");momentAdd(x.wins.map(tname).join(" و")+TV(" كشتته أكمل كشتة"," كشتتها أكمل كشتة"),"🏕️");}
/* وش نقصهم: يطلع في الختام مع نقاطه، عشان اللي ما فاز يعرف ليش */
function ksMiss(t){var m=G.ks.tm[t],o=[],d=m.main&&m.d[m.main],add=function(p,s){if(!o.some(function(e){return e[1]===s;}))o.push([p,s]);};
 m.lost.forEach(function(l){if(l[0]<0)add(-l[0],l[1]);});
 if(!m.main)add(30,"كبسة أو مندي");else if(d.s!=="ate")add(KSD[m.main].p,KSD[m.main].n+(d.s==="on"?ksF(m.main," ما لحق يستوي"," ما لحقت تستوي"):" بدون تقديم"));
 if(m.cof<5)add(m.cof<3?20:12,m.cof<3?"القهوة ما كملت":"صب القهوة");if(!m.rug)add(8,"فرش الجلسة");
 ["shawi","qurs"].forEach(function(k){if(!m.d[k]){if(k==="qurs")add(KSD[k].p,KSD[k].n);}else if(m.d[k].s!=="ate")add(KSD[k].p,KSD[k].n+" بدون تقديم");});
 if(m.main==="kabsa"&&d.s==="ate")add(10,"المندي بدل الكبسة");if(!m.gif&&G.teams.length>1)add(4,"ذوقة الجيران");if(!ksHas(m,"lamp"))add(5,"فانوس للضيف");
 return o.sort(function(a,b){return b[0]-a[0];}).slice(0,3).map(function(e){return e[1]+" "+ar(e[0]);});}
function ksPts(n){return (n<0?"−":"")+ar(Math.abs(n));}
/* ---- أجزاء الشاشة ---- */
function ksSt(m){var o=[],f=m.out?["💧","طافية"]:m.h>=3?["🔥","لهب"]:m.h>=1?["♨️","جمر"+(m.h===1?" ضعيف":"")]:["⚫","بدون نار"];o.push(f);
 o.push(["☕",["بدون قهوة","محموسة","مدقوقة","على النار","جاهزة","صبّوها"][m.cof]]);
 ["kabsa","mandi","qurs","shawi"].forEach(function(k){var d=m.d[k];if(d)o.push([{kabsa:"🍲",mandi:"🕳️",qurs:"🫓",shawi:"🍢"}[k],KSD[k].n+" "+(d.s==="on"?(k==="mandi"||k==="kabsa"?ar(d.c)+" من "+ar(KSD[k].t):"على الجمر"):d.s==="done"?ksF(k,"مستوي","مستوية"):d.s==="burnt"?ksF(k,"محترق","محترقة"):"✓")]);});
 o.push(["🪵",m.w?ar(m.w):"خلص"]);return o;}
function ksStH(m){return '<div class="kst">'+ksSt(m).map(function(s){return '<span><i>'+s[0]+'</i>'+s[1]+'</span>';}).join('')+'</div>';}
function ksEvH(){var x=G.ks,e=KSE[x.ev[x.r]];if(!e||(x.st!=="q"&&x.st!=="rev"&&x.st!=="job"))return '';return '<div class="ksev"><i>'+e[0]+'</i><span>'+e[2]+'</span></div>';}
function ksOpts(rev){var x=G.ks;return '<div class="ksop">'+x.op.map(function(o,i){return '<div class="'+(rev?i===x.ci?'ok':'no':'')+'"><i>'+KSH[i]+'</i><span>'+esc(o)+'</span></div>';}).join('')+'</div>';}
function ksTabs(cls,f){var x=G.ks;return '<div class="kstabs k'+G.teams.length+(G.teams.length>4?' many':'')+'">'+ksAll().map(function(t){var e=L.tv?'div':'button';return '<'+e+' class="'+(L.tv?'kstb':cls)+(x.fo===t?' on':'')+'" style="--c:'+COL[t%8]+';--ci:'+inkOn(COL[t%8])+'" data-a="ksfo" data-t="'+t+'">'+emb(t)+'<b>'+esc(tname(t))+'</b>'+f(t)+'</'+e+'>';}).join('')+'</div>';}
function ksPackH(t,act,cls){var p=ksPack(t);return '<div class="kspk">'+KSX.map(function(e){var on=p.indexOf(e[0])>=0;return '<button class="'+cls+(on?' on':'')+'" aria-pressed="'+on+'" data-a="'+act+'" data-t="'+t+'" data-k="'+e[0]+'"'+(!on&&p.length>=3?' disabled':'')+'><i>'+e[1]+'</i><b>'+e[2]+'</b><small>'+e[3]+'</small></button>';}).join('')+'</div>';}
/* أزرار الشغل: اللي يقدرون عليه أول، وتحته اللي ما يقدرون عليه مع السبب */
function ksJobP(m,j){var x=G.ks,c=ksCopy(m),o=ksDo(c,j);if(o&&o.p)return '+'+ar(o.p);if(KSD[j])return "لين "+ar(m.meat||j==="qurs"?KSD[j].p+(j==="qurs"&&ksHas(m,"samn")?6:0):Math.round(KSD[j].p*.6));return '';}
function ksJobS(j){return {fire:"لهب، وبعد دورين جمر",wood:"ترجع النار لهب",roast:"أول خطوة في القهوة",dal:"تستوي آخر الدور",kabsa:"تاخذ دورين على النار",mandi:"يحتاج جمر، ٣ أدوار",qurs:"يحتاج جمر، طلّعوه الدور الجاي",shawi:"يحتاج جمر، نزّلوه الدور الجاي",cover:"تحميكم من الهوا والحصني هالدور",gift:"٤ نقاط لكم و٤ لهم"}[j]||"";}
function ksJobH(t,act,cls){var s=ksSim(t),m=s.m,A=ksJobs(m),no=Object.keys(KSJ).filter(function(j){return ksWhy(m,j)&&!/^t_/.test(j)&&!/مفروشة|محموس|مدقوق|الدلة على النار|صبّيتوها|بدأتوا|سوّيتوه|آخر دور|وصلتهم|وقت الختام|النار شابّة|النار مليانة|مغطّاة|طافية|طفّيتوها|نظيف|قدّموا أكلكم|عندكم|ما حولكم/.test(ksWhy(m,j));}),h='';
 h+=s.a.length?'<div class="ksdn">'+s.a.map(function(o,i){return '<span>'+KSJ[o.j][0]+' '+o.s+(o.p?' <b>+'+ar(o.p)+'</b>':'')+(i===s.a.length-1?'<button data-a="'+act+'" data-t="'+t+'" data-k="-" title="تراجعوا عنها" aria-label="تراجعوا عنها">↩</button>':'')+'</span>';}).join('')+'</div>':'';
 if(!s.left||!A.length)return h+'<p class="ksok">'+(s.left?'ما بقى لكم شغل هالدور':'✓ خلصتوا شغل هالدور')+'</p>';
 h+='<div class="ksjb">'+A.map(function(a){var j=a[0],p=ksJobP(m,j),sb=ksJobS(j);return '<button class="'+cls+'" data-a="'+act+'" data-t="'+t+'" data-k="'+j+'"><i>'+KSJ[j][0]+'</i><b>'+KSJ[j][1]+'</b>'+(sb?'<small>'+sb+'</small>':'')+(p?'<em>'+p+'</em>':'')+'</button>';}).join('')+'</div>';
 if(no.length)h+='<div class="ksno">'+no.map(function(j){return '<span>'+KSJ[j][0]+' '+KSJ[j][1]+': '+ksWhy(m,j)+'</span>';}).join('')+'</div>';
 return h;}
function ksOrd(){var x=G.ks;return ksAll().sort(function(a,b){return x.tm[b].sc-x.tm[a].sc||a-b;});}
function ksLines(t){var r=(G.ks.rep||[])[t];if(!r)return '';return r.a.map(function(o){return '<li>'+KSJ[o.j][0]+' '+o.s+(o.p?' <b>+'+ar(o.p)+'</b>':'')+'</li>';}).join('')+r.g.map(function(s){return '<li class="g">✓ '+esc(s)+'</li>';}).join('')+r.b.map(function(s){return '<li class="b">✗ '+esc(s)+'</li>';}).join('');}
function ksHitH(){var x=G.ks,e=KSE[x.hit];return e?'<div class="kshit"><i>'+e[0]+'</i><b>'+{wind:"هبّ الهوا على العزبة!",fox:"جا الحصني يدوّر لحم!",guest:"يا هلا بالضيف!"}[x.hit]+'</b></div>':'';}
function ksStopT(){var x=G.ks;return x.gu||x.r>=6?["وقت العشاء","وقّفوا الشغل وشيلوا الأكل عن النار لين نصلي العشاء. ما فيه شي يحترق وأنتم تصلّون."]:["وقت المغرب","وقّفوا الشغل وشيلوا الأكل عن النار لين نصلي المغرب. ما فيه شي يحترق وأنتم تصلّون."];}
function ksRules(){return [["🎒","كل "+TW()+TV(" يختار"," تختار")+" ٣ أغراض زيادة للعزبة"],["❓","سؤال واحد للكل: الصح شغلتين، والخطأ شغلة"],["🔥","النار تبدأ لهب وبعدها جمر: الكبسة على أي نار، والمندي والقرص على الجمر"],["☕","احمسوا القهوة ودقّوها قبل ما يجي الضيف"],["👀","قبل كل مفاجأة إشارة، تجهّزوا لها"],["🏆","أكمل كشتة تفوز بـ٥ نقاط"]];}
function ksQsH(cls){return '<div class="kstg">'+[["mix","منوّعة"],["kashta","كشتات وبر"],["bank","أسئلة الموقع"]].map(function(o){return '<button class="'+cls+((G.ks.qs||"mix")===o[0]?' on':'')+'" data-a="ksqs" data-k="'+o[0]+'">'+o[1]+'</button>';}).join('')+'</div>';}
function ksWait(f){return ksAll().filter(f).length;}
function ksInN(){return ksWait(function(t){return ksVal(t)!==undefined;});}
/* الجزء المشترك بين العرضين: وش يطلع تحت حسب المرحلة. b صنف الأزرار، g صنف الزر الكبير */
function ksBody(b,g){var x=G.ks,n=G.teams.length,h='',q=ksQ(),big=function(a,t){return '<button class="'+g+'" data-a="'+a+'">'+t+'</button>';};
 if(x.st==="pack"){var k=ksWait(function(t){return ksPack(t).length===3;}),t0=x.fo>=0?x.fo:0;
  h+='<div class="ksh1"><b>🎒 جهّزوا العزبة</b><span>كل '+TW()+' ٣ أغراض، واللي تنسونه بتحتاجونه</span></div>'+ksTabs(b,function(t){return '<em>'+(ksPack(t).length===3?'✓':ar(ksPack(t).length)+'/٣')+'</em>';})+(L.tv?'':ksPackH(t0,"kspk",b));
  return h+'<div class="ksact">'+big("ksgo2",k===n?'🚙 توكّلنا على الله':'🚙 امشوا، والباقين نجهّز لهم ('+ar(n-k)+')')+'</div>';}
 if(x.st==="q"||x.st==="rev"){var rv=x.st==="rev";
  h+='<div class="ksh1"><b>سؤال للكل</b><span>الصح شغلتين، والخطأ شغلة</span>'+genTimer()+'</div><h2>'+esc(q?q.q:'')+'</h2>'+(q&&q.id?qPicH(q.id,rv):'')+ksOpts(rv)+(rv?(q&&q.x?'<p class="ksx">'+esc(q.x)+(q.s?' <small>('+esc(q.s)+')</small>':'')+'</p>':''):(q?peekBox(esc(q.a)):''));
  h+=rv?'<div class="kswho">'+(L.tv?'':'<small>✓ شغلتين، ✗ شغلة. تغيّر الحكم؟ اضغطوا على اسم '+TV('اللاعب','الأسرة')+'</small>')+ksTabs2(b)+'</div><div class="ksact">'+big("ksjob","🛠️ يلا الشغل")+'</div>':'<div class="ksgot">'+ksAll().map(function(t){var ok=ksVal(t)!==undefined;return '<span class="'+(ok?'ok':'')+'" style="--c:'+COL[t%8]+'">'+esc(tname(t))+(ok?' ✓':'')+'</span>';}).join('')+'</div><div class="ksact">'+big("ksrev","👀 اعرض الجواب")+'<button class="'+b+'" data-a="kschg">🔁 غيّر السؤال</button></div>';
  return h;}
 if(x.st==="job"){var lf=ksWait(function(t){return ksSim(t).left>0&&ksBest(ksSim(t).m);});
  h+='<div class="ksh1"><b>🛠️ وقت الشغل</b><span>'+(lf?'باقي '+ar(lf)+' ما خلصوا، ولو مشيتوا نكمّل عنهم':'الكل خلّص شغله')+'</span></div>'+ksTabs(b,function(t){var s=ksSim(t),n2=ksBud(t),o='';for(var i=0;i<n2;i++)o+=i<s.a.length?'●':'○';return '<em>'+o+'</em>'+(x.fz.indexOf(t)>=0?'<small>فزعة الجيران: شغلة زيادة</small>':'');});
  if(!L.tv&&x.fo>=0)h+='<div class="ksone" style="--c:'+COL[x.fo%8]+'">'+ksStH(ksSim(x.fo).m)+ksJobH(x.fo,"ksjb",b)+'</div>';
  else if(!L.tv||ROOM)h+='<p class="kshint">'+(L.tv?'اختاروا من جوالاتكم':ROOM?'اختاروا من جوالاتكم، أو يضغط المقدم على اسم '+TV('اللاعب','الأسرة')+' ويختار '+TV('عنه','عنها'):'اضغطوا على اسم '+TV('اللاعب','الأسرة')+' عشان تختارون '+TV('شغله','شغلها'))+'</p>';
  return h+'<div class="ksact">'+big("kscm",lf?'▶️ امشوا، وكمّلوا عن الباقين':'▶️ شوفوا وش صار')+'</div>';}
 if(x.st==="res"){h+=ksHitH()+'<div class="ksres'+(n>4?' many':'')+'">'+ksAll().map(function(t){return '<div style="--c:'+COL[t%8]+'"><b>'+esc(tname(t))+'</b><ul>'+ksLines(t)+'</ul></div>';}).join('')+'</div>';
  return h+'<div class="ksact">'+big("ksnx",x.r>=KS_N?'🏁 نتيجة الكشتة':x.r===4&&!x.p1?'🕌 وقت المغرب':x.r===6&&!x.p2?'🕌 وقت العشاء':x.r===6&&!x.gu?'🚙 وصل الضيف':'الدور الجاي ⬅️')+'</div>';}
 if(x.st==="stop"){var s=ksStopT();return '<div class="ksstop"><i>🕌</i><b>'+s[0]+'</b><p>'+s[1]+'</p></div><div class="ksact">'+big("ksnx",'نكمّل الكشتة ⬅️')+'</div>';}
 return h;}
function ksTabs2(b){var x=G.ks;return '<div class="kstabs k'+G.teams.length+(G.teams.length>4?' many':'')+'">'+ksAll().map(function(t){var ok=x.ok[t];var e=L.tv?'div':'button';return '<'+e+' class="'+(L.tv?'kstb':b)+(ok?' yes':' nope')+'" style="--c:'+COL[t%8]+'" data-a="kstg" data-t="'+t+'">'+emb(t)+'<b>'+esc(tname(t))+'</b><em>'+(ok?'✓':'✗')+'</em></'+e+'>';}).join('')+'</div>';}
function ksEndH(){var x=G.ks;return '<div class="ksfin'+(G.teams.length>4?' many':'')+'">'+ksOrd().map(function(t,i){var m=x.tm[t],w={},o=[];m.won.forEach(function(p){w[p[1]]=(w[p[1]]||0)+p[0];});o=Object.keys(w).sort(function(a,b){return w[b]-w[a];}).slice(0,3);var ms=ksMiss(t);
  return '<div style="--c:'+COL[t%8]+'"><b><i>'+ar(i+1)+'</i>'+esc(tname(t))+'<small>صح '+ar(m.rt)+' من '+ar(KS_N)+'</small><em>'+ksPts(m.sc)+'</em></b><p class="g">ضبطوا: '+(o.length?o.map(function(k){return k+' '+ar(w[k]);}).join('، '):'ما كمل شي')+'</p>'+(ms.length?'<p class="b">نقصهم: '+ms.map(esc).join('، ')+'</p>':'<p class="g">كشتة كاملة ما نقصها شي</p>')+'</div>';}).join('')+'</div>';}
/* ---- العرض ثلاثي الأبعاد ---- */
function ksFSon(){return G.v==="xks"&&!REMOTE&&!window.WOFFILE&&njGL()&&!L.ks2d;}
function ksTod(){var x=G.ks;if(!ksOn())return .9;if(x.st==="end")return 2;if(x.st==="pack")return 0;if(x.st==="stop")return x.r>=6?2:1.3;return x.gu?2:KSR[Math.max(0,Math.min(7,x.r-1))][0];}
function ksCamp(m){return {x:m.x,h:m.out?0:m.h,out:!!m.out,rug:!!m.rug,cof:m.cof,d:["kabsa","mandi","qurs","shawi"].reduce(function(o,k){if(m.d[k])o[k]=m.d[k].s==="ate"?(m.d[k].b?"ateb":"ate"):m.d[k].s;return o;},{}),meat:!!m.meat,cov:!!m.cov,tr:!!m.tr,w:m.w,gif:!!m.gif};}
function ksState(){var x=G.ks,on=ksOn(),st={mode:!on?"title":x.st==="end"?"end":x.st,r:x.r,tod:ksTod(),hit:x.st==="res"?x.hit:"",hint:x.ev&&(x.st==="q"||x.st==="job"||x.st==="rev")?x.ev[x.r]||"":"",seq:x.seq||0,gu:!!x.gu,fo:x.fo,win:(x.wins||[])[0],run:x.rk||"",cols:ksAll().map(function(t){return COL[t%8];}),names:ksAll().map(tname),camps:[]};
 if(on)st.camps=ksAll().map(function(t){var s=x.st==="job"?ksSim(t):{m:x.tm[t],a:[]};var c=ksCamp(s.m);c.acts=x.st==="job"?s.a.map(function(o){return o.j;}):((x.rep||[])[t]||{a:[]}).a.map(function(o){return o.j;});c.bad=x.st==="res"&&!!((x.rep||[])[t]||{b:[]}).b.length;c.txt=(x.st==="job"?s.a:((x.rep||[])[t]||{a:[]}).a).map(function(o){return o.s+(o.p>0?" +"+ar(o.p):"");});c.pick=x.st==="pack"?ksPack(t):null;return c;});
 return st;}
function ksSync(shown){
 var on=!!shown&&ksFSon(),host=document.getElementById("ks3d");
 if(!on){if(host)host.style.display="none";if(window.KS3D)KS3D.unmount();g3Sync();return;}
 document.documentElement.classList.add("njfs");
 if(!host){host=document.createElement("div");host.id="ks3d";document.body.insertBefore(host,document.body.firstChild);}
 host.style.display="";
 if(!window.KS3D){if(window.NJ3D){L.ks2d=true;setTimeout(render,0);return;}if(!NJL){NJL=document.createElement("script");NJL.src="enjad3d.js";NJL.onload=function(){render();};NJL.onerror=function(){njGL.v=false;render();};document.head.appendChild(NJL);}return;}
 if(!g3Wait(host,"ks","نجهّز العزبة…","linear-gradient(#3b2a4a,#c77b4a)"))return;
 try{KS3D.mount(host);KS3D.setState(ksState());KS3D.freeCam(!!L.ksfc);}catch(e){window.WERR&&WERR(e);L.ks2d=true;render();}}
function ksTop(sub){var x=G.ks,c=ksOn()&&x.st!=="end"&&x.r?KSR[x.r-1]:null;return '<div class="njh-top"><div class="njh-brand"><b>مطبخ الكشتة</b><span>'+sub+'</span></div>'+(c?'<div class="njh-clock '+(x.r>4?'night':'day')+'"><i>'+c[2]+'</i><b>'+c[1]+'</b><span>الدور '+ar(x.r)+' من '+ar(KS_N)+'</span></div>':'')+'<div class="sp"></div>'+(!L.tv&&!REMOTE&&CANEDIT!==false?'<button class="njb ghost" data-a="rmt">📱<i class="njtx"> تحكم من الجوال</i></button>':'')+'<button class="njb ghost" data-a="ksmute" title="الصوت" aria-label="الصوت">'+(window.KS3D&&KS3D.muted()?'🔇':'🔊')+'</button><button class="njb ghost" data-a="ks2d">🗺️<i class="njtx"> عرض مبسّط</i></button><button class="njb ghost" data-a="home">✕<i class="njtx"> خروج</i></button></div>';}
function vKSFS(){var x=G.ks,on=ksOn(),n=G.teams.length,h='<div class="njh ksh'+(on?' s-'+x.st:'')+(n>4?' many':'')+(L.tv?' ontv':'')+'">';
 if(!window.KS3D)h+='<div class="njh-load"><div class="njspin"></div><b>نجهّز لكم النفود…</b><span>أول مرة ياخذ ثواني</span></div>';
 if(!on){h+=ksTop("كشتة سعودية في النفود")+'<div class="njh-title"><small>🏕️ نار وقهوة ومندي وضيف</small><h1>مطبخ الكشتة</h1><p>كل '+TW()+TV(' له عزبة',' لها عزبة')+' في النفود من العصر لين آخر الليل. جاوبوا واشتغلوا، وأكمل كشتة تفوز.</p><div class="njh-rules">'+ksRules().map(function(r){return '<div><span class="mdri">'+r[0]+'</span><span>'+r[1]+'</span></div>';}).join('')+'</div><div class="njh-goal"><span>الأسئلة</span>'+ksQsH("njb")+'</div>'+ksBadN()+'<button class="njb big go" data-a="ksgo"'+(n<1||n>KS_MAX?' disabled':'')+'>🎒 جهّزوا العزبة</button></div>';return h+'</div>';}
 h+=ksTop(ar(n)+" "+(n>2&&n<11?"عزب":"عزبة")+" في النفود");
 h+='<div class="njh-board'+(n>5?' many':'')+'">'+ksOrd().map(function(t,i){var m=x.st==="job"?ksSim(t).m:x.tm[t];return '<div class="njr ksr'+(x.fo===t?' cur':'')+'" style="--c:'+COL[t%8]+';--p:'+COL[t%8]+'"><em>'+ar(i+1)+'</em><div class="njr-n"><b>'+esc(tname(t))+'</b><small>'+ksSt(m).slice(0,x.st==="pack"?0:5).map(function(s){return s[0];}).join(' ')+'</small></div><div class="njr-k"><b>'+ksPts(m.sc)+'</b><small>نقطة</small></div></div>';}).join('')+'</div>';
 if(x.st==="end"){var w=x.wins||[];h+='<div class="njh-end ksend"><small>🏆 أكمل كشتة</small><h2>'+w.map(function(t){return esc(tname(t));}).join(' و')+'</h2>'+ksEndH()+'<div><button class="njb go" data-a="finish">🏁 أعلن الفائز</button><button class="njb ghost" data-a="ksnew">🔄 كشتة ثانية</button><button class="njb ghost'+(L.ksfc?' on':'')+'" data-a="ksfc">🎥 '+(L.ksfc?'رجّع الكاميرا':'تجوّل بالكاميرا')+'</button></div></div>';return h+'</div>';}
 h+=ksEvH()?'<div class="njh-evt ksevt">'+ksEvH()+'</div>':'';
 h+='<div class="njh-bottom" style="--c:'+(x.fo>=0?COL[x.fo%8]:'#f2a93b')+'"><div class="njh-q">'+ksBody("njb","njb go")+'</div></div>';
 return h+'</div>';}
function ksBadN(){var n=G.teams.length;return n>KS_MAX?'<p class="muted">هذي اللعبة لين ٨ أسر. اضغطوا «قسّمنا أسر» فوق عشان تلعبونها.</p>':'';}
/* ---- العرض المبسّط ---- */
function vKS(){if(ksFSon())return vKSFS();
 var x=G.ks,n=G.teams.length,h=topbar()+'<h1>🏕️ مطبخ الكشتة</h1>'+(L.ks2d&&!REMOTE&&njGL()&&!window.WOFFILE?'<button class="sm g" data-a="ks3d">🎮 العرض ثلاثي الأبعاد</button>':'');
 if(!ksOn())return h+'<div class="card"><h2>الفكرة</h2><p>كل '+TW()+TV(' له عزبة',' لها عزبة')+' في النفود من العصر لين آخر الليل. جاوبوا واشتغلوا، وأكمل كشتة تفوز.</p><ul class="njrules">'+ksRules().map(function(r){return '<li><span class="mdri">'+r[0]+'</span>'+r[1]+'</li>';}).join('')+'</ul></div><div class="card"><h2>الأسئلة</h2><div class="chips">'+ksQsH("")+'</div></div>'+ksBadN()+'<button class="g" style="width:100%;padding:14px" data-a="ksgo"'+(n<1||n>KS_MAX?' disabled':'')+'>🎒 جهّزوا العزبة</button><div style="height:80px"></div>';
 if(x.st==="end")return h+'<div class="win"><span>🏆 أكمل كشتة</span><b>'+(x.wins||[]).map(function(t){return esc(tname(t));}).join(' و')+'</b><span>+٥ نقاط</span></div>'+ksEndH()+bigBtn("finish","🏁 أعلن الفائز")+'<button style="width:100%" data-a="ksnew">🔄 كشتة ثانية</button><div style="height:80px"></div>';
 var c=x.r?KSR[x.r-1]:null;
 if(c)h+='<div class="njhud"><span>'+c[2]+' '+c[1]+'</span><span>الدور <b>'+ar(x.r)+'</b> من '+ar(KS_N)+'</span></div>';
 h+=ksEvH()+'<div class="card ks2">'+ksBody("sm","g ksbig")+'</div>';
 if(x.st!=="pack")h+='<div class="mdgrid">'+ksOrd().map(function(t){var m=x.st==="job"?ksSim(t).m:x.tm[t];return '<div class="card mdcard" style="--c:'+COL[t%8]+'"><div class="mdch"><b>'+emb(t)+esc(tname(t))+'</b><span>'+ksPts(m.sc)+' نقطة</span></div>'+ksStH(m)+'</div>';}).join('')+'</div>';
 return h+'<div style="height:80px"></div>';}
/* ---- جوال الأسرة ---- */
function ksMyV(){var x=G.ks;return L.ksp&&L.ksp.r===x.rk?L.ksp.v:ksVal(L.myTeam);}
function ksSend(v){var x=G.ks;L.ksp={r:x.rk,v:v};if(ROOM)ROOM.presence({cid:myCid(),team:L.myTeam,ks:x.rk,ksv:v,name:L.pname||null}).then(function(){render();},function(){toast("ما وصل، تأكدوا من النت وجربوا مرة ثانية");});if(navigator.vibrate)try{navigator.vibrate(30);}catch(_){}render();}
function vPlayerKS(){var x=G.ks,t=L.myTeam,h='',c;if(!ksOn())return '<div class="card pvwait" style="text-align:center"><div style="font-size:3rem">🏕️</div><h2>مطبخ الكشتة</h2><p class="muted">ننتظر المقدم يبدأ</p></div>';
 var m=x.tm[t],ov=x.man[t]!==undefined;if(!m)return '';
 /* اختياري يطلع عندي على طول قبل ما يوصل */
 if(!ov&&L.ksp&&L.ksp.r===x.rk){ksGot()[t]={v:L.ksp.v,at:Date.now(),by:""};}
 c=x.r?KSR[x.r-1]:null;if(x.st==="end"){var i=ksOrd().indexOf(t),ms=ksMiss(t);return '<div class="card" style="text-align:center"><div style="font-size:2.4rem">🏕️</div><h2>'+((x.wins||[]).indexOf(t)>=0?'أكمل كشتة لكم 🏆':'المركز '+ar(i+1))+'</h2><p><b>'+ksPts(m.sc)+'</b> نقطة، وجوابكم صح '+ar(m.rt)+' من '+ar(KS_N)+'</p>'+(ms.length?'<p class="muted">نقصكم: '+ms.map(esc).join('، ')+'</p>':'<p class="muted">كشتة كاملة ما نقصها شي</p>')+'</div>';}
 if(x.st==="pack")return '<div class="card ks2"><h2 style="text-align:center">🎒 اختاروا ٣ أغراض</h2><p class="muted" style="text-align:center">'+(ov?'المقدم اختار لكم':'واللي تنسونه بتحتاجونه')+'</p>'+ksPackH(t,"kspp","")+'<p class="ksok">'+(ksPack(t).length===3?'✓ عزبتكم جاهزة، وتقدرون تغيّرون لين نمشي':'اخترتوا '+ar(ksPack(t).length)+' من ٣')+'</p></div>';
 h=(c?'<div class="ksph"><span>'+c[2]+' '+c[1]+'</span><span>الدور '+ar(x.r)+' من '+ar(KS_N)+'</span><b>'+ksPts((x.st==="job"?ksSim(t).m:m).sc)+' نقطة</b></div>':'');
 if(x.st==="q"){var q=ksQ(),v=ksMyV();return h+'<div class="card ks2"><h2 style="text-align:center">'+esc(q?q.q:'')+'</h2><div class="ksans">'+x.op.map(function(o,k){return '<button class="'+(v===k?'on':'')+'" style="--kc:'+KCL[k]+'" data-a="kspa" data-v="'+k+'"><i>'+KSH[k]+'</i><span>'+esc(o)+'</span></button>';}).join('')+'</div>'+(v!=null?'<p class="ksok">✓ وصل جوابكم، وتقدرون تغيّرونه لين يعرض المقدم الجواب</p>':'')+'</div>'+ksEvH();}
 if(x.st==="rev"){var ok=x.ok[t],q2=ksQ();return h+'<div class="win smres '+(ok?'ok':'no')+'"><span>'+(ok?'✓ جواب صح':'✗ الجواب: '+esc(q2?q2.a:''))+'</span><b>'+(ok?'لكم شغلتين':'لكم شغلة وحدة')+'</b></div>'+ksEvH()+ksStH(m);}
 if(x.st==="job"){var s=ksSim(t);return h+ksEvH()+'<div class="card ks2"><h2 style="text-align:center">'+(s.left?'اختاروا '+(s.left===1?'شغلة':s.left===2?'شغلتين':ar(s.left)+' شغلات'):'شوفوا الشاشة 👀')+'</h2>'+(x.fz.indexOf(t)>=0?'<p class="ksok">🤝 جيرانكم فزعوا لكم: شغلة زيادة</p>':'')+ksStH(s.m)+(ov?'<p class="ksok">المقدم اختار لكم</p>':'')+ksJobH(t,"kspj","")+'</div>';}
 if(x.st==="res")return h+ksHitH()+'<div class="card ks2"><ul class="kspl">'+(ksLines(t)||'<li>ما تغيّر شي</li>')+'</ul>'+ksStH(m)+'</div>';
 if(x.st==="stop"){var s2=ksStopT();return h+'<div class="card" style="text-align:center"><div style="font-size:3rem">🕌</div><h2>'+s2[0]+'</h2><p class="muted">'+s2[1]+'</p></div>';}
 return h;}
/* ---- الأزرار ---- */
function ksSnd(n){try{if(window.KS3D)KS3D.sfx(n);}catch(e){}}
function ksTog(p,k){var i=p.indexOf(k);p=p.slice();if(i>=0)p.splice(i,1);else if(p.length<3)p.push(k);return p;}
function ksEdit(t,k){var a=ksSim(t).a.map(function(o){return o.j;});if(k==="-")a.pop();else a.push(k);return a;}
function ksAct(a,el,v,t){if(a.slice(0,2)!=="ks"||!G.ks)return false;var x=G.ks,k=el.dataset.k;
 if(a==="kspp"){if(x.st==="pack"&&x.man[L.myTeam]===undefined)ksSend(ksTog(ksPack(L.myTeam),k));return "local";}
 if(a==="kspa"){if(x.st==="q")ksSend(v);return "local";}
 if(a==="kspj"){if(x.st==="job"&&x.man[L.myTeam]===undefined)ksSend(ksEdit(L.myTeam,k));return "local";}
 if(L.mode==="player")return "local";
 if(a==="ksmute"){if(window.KS3D)KS3D.mute();render();return "local";}
 if(a==="ks2d"){L.ks2d=true;render();return "local";}if(a==="ks3d"){L.ks2d=false;render();return "local";}
 if(a==="ksfc"){L.ksfc=!L.ksfc;try{if(window.KS3D)KS3D.freeCam(L.ksfc);}catch(e){}render();return "local";}
 ksSnd("tick");
 if(a==="ksqs"){x.qs=k;return true;}
 if(a==="ksgo"){if(G.teams.length>=1&&G.teams.length<=KS_MAX)ksStart();return true;}
 if(a==="ksnew"){L.ksfc=false;try{if(window.KS3D)KS3D.freeCam(false);}catch(e){}ksReset();return true;}
 if(!ksOn())return true;
 if(a==="ksfo"){x.fo=x.fo===t&&x.st!=="pack"?-1:t;return true;}
 if(a==="kspk"){if(x.st==="pack")x.man[t]=ksTog(ksPack(t),k);return true;}
 if(a==="ksgo2"){if(x.st==="pack")ksPacked();return true;}
 if(a==="kschg"){if(x.st==="q")ksDraw();return true;}
 if(a==="ksrev"){if(x.st==="q")ksRev();return true;}
 if(a==="kstg"){if(x.st==="rev")x.ok[t]=!x.ok[t];return true;}
 if(a==="ksjob"){if(x.st==="rev")ksJob();return true;}
 if(a==="ksjb"){if(x.st==="job"){x.man[t]=ksEdit(t,k);var s=ksSim(t);if(k!=="-"&&!s.left){var nx=ksAll().map(function(i){return (t+1+i)%G.teams.length;}).filter(function(i){return ksVal(i)===undefined&&ksSim(i).left>0;})[0];x.fo=nx===undefined?-1:nx;}else x.fo=t;}return true;}
 if(a==="kscm"){if(x.st==="job")ksCommit();return true;}
 if(a==="ksnx"){if(x.st==="res"||x.st==="stop")ksNext();return true;}
 return false;}
