/* ===== السم المدسوس =====
   سؤال أو معلومة ناقصة كلمة: كل أسرة تدس جواب مزيّف (سم)، وبعدها يختارون الجواب الصحيح (العسل) من بين السموم.
   الأجوبة والاختيارات توصل من الجوالات بالحضور، وكل جهاز مقدم يحفظها عنده أول بأول (L.smC) عشان ما تضيع إذا انقفل جوال. */
var SM_MAX=8,SM_MIN=5;
function smFresh(){return {on:false,mode:"",qs:"mix",n:8,t:90,vt:45,pk:20,pb:10,st:"set",k:0,cur:-1,deck:[],round:"",qAt:0,man:{},rej:{},op:[],tw:[],mv:{},vo:{},ord:[],rk:0,pts:{},fool:{},know:{},tot:{}};}
function smReset(){var o=G.sm||{},f=smFresh();["mode","qs","n","t","vt","pk","pb","deck"].forEach(function(k){if(o[k]!==undefined)f[k]=o[k];});G.sm=f;L.smP=null;}
function smMode(){var x=G.sm;return x.mode||(ROOM?"phones":"pass");}
/* السؤال الحالي بشكل واحد: [النص، الجواب، أجوبة ثانية تُقبل، سموم الموقع، الشرح، المصدر، وحدة الرقم إذا الجواب رقم، من بنك الأسئلة؟] */
function smQ(){return smAt(G.sm.cur);}
function smStrip(s){return String(s||"").replace(/[ً-ْٰـ]/g,"").replace(/\s*\([^)]*\)/g,"").replace(/\s+رضي الله عنه(ا|م|ما)?/g,"").trim();}
var SMAT=null;
function smAt(c){if(!(c>=0))return null;if(c<1000)return SEMQ[c]||null;var e=SEMB[c-1000],r=e&&Q("b"+e[0]);if(!r)return null;
 var ed=ovrOf(e[0]),sg=r[1]+"|"+r[2]+"|"+(ed&&ed.w||"");if(SMAT&&SMAT.c===c&&SMAT.s===sg)return SMAT.r;
 var x=String(e[2]||""),b=BANK[e[0]],a=x.charAt(0)==="="&&r[2]===b[2]?x.slice(1):smStrip(r[2]),un=null,W=((ed&&ed.w)||WRONG[r[1]+"\u2016"+String(r[2]).trim()]||WRONG[b[1]+"\u2016"+String(b[2]).trim()]||[]).map(smStrip);
 if(x.charAt(0)==="#"){var n=smNum(r[2]);if(n!==null){un=x.slice(1);a=smFmt(n,un);W=W.map(function(w){var k=smNum(w);return k===null?"":smFmt(k,un);});}}
 var o=[r[1],a,[smStrip(r[2])],[],"",catNm(r[0])||"",un,1];W.forEach(function(w){if(w&&!smTrue(w,o)&&o[3].indexOf(w)<0)o[3].push(w);});SMAT={c:c,s:sg,r:o};return o;}
/* الأرقام: «٤٠» و«أربعين سنة» و«السنة الثانية» كلها تنفهم رقم، وتنعرض بشكل واحد عشان ما ينكشف الصحيح من طريقة كتابته */
var SMNW={},SMDU=/^(مرتان|مرتين|سنتان|سنتين|عامان|عامين|يومان|يومين|ليلتان|ليلتين|ساعتان|ساعتين|قلبان|قلبين|عمرتان|عمرتين|شهران|شهرين)$/;
[["واحد واحده اول اولي احدي احد حادي حاديه",1],["اثنان اثنين اثنتان اثنتين اثنا اثني اثنتا اثنتي ثنتين ثاني ثانيه",2],["ثلاث ثلاثه ثالث ثالثه",3],["اربع اربعه رابع رابعه",4],["خمس خمسه خامس خامسه",5],["ست سته سادس سادسه",6],["سبع سبعه سابع سابعه",7],["ثمان ثماني ثمانيه ثامن ثامنه",8],["تسع تسعه تاسع تاسعه",9],["عشر عشره عاشر عاشره",10],["عشرون عشرين",20],["ثلاثون ثلاثين",30],["اربعون اربعين",40],["خمسون خمسين",50],["ستون ستين",60],["سبعون سبعين",70],["ثمانون ثمانين",80],["تسعون تسعين",90],["ميه مءه مايه",100],["ميتان ميتين ميتا ميتي مايتان مايتين",200]].forEach(function(p){p[0].split(" ").forEach(function(w){SMNW[w]=p[1];});});
[["ثلاث",3],["اربع",4],["خمس",5],["ست",6],["سبع",7],["ثمان",8],["ثماني",8],["تسع",9]].forEach(function(p){["ميه","مايه"].forEach(function(m){SMNW[p[0]+m]=p[1]*100;});});
function smNum(s){s=String(s||"").replace(/[ً-ْٰـ]/g,"").replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);}).replace(/(\d)[,٬،](?=\d{3})/g,"$1").replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/[ئؤ]/g,"ي").replace(/ة/g,"ه");
 var m=s.match(/\d+(?:[.٫]\d+)?/),tot=0,cur=0,hit=false;
 if(m){var v=parseFloat(m[0].replace("٫",".")),af=s.slice(s.indexOf(m[0])+m[0].length);if(/^\s*(الف|الاف)(\s|$)/.test(af))v*=1e3;else if(/^\s*(مليون|ملايين)/.test(af))v*=1e6;else if(/^\s*مليار/.test(af))v*=1e9;return v;}
 s.replace(/[^\u0621-\u064A ]/g," ").split(/\s+/).forEach(function(w){if(!w)return;var v=w.replace(/^و/,""),c=[w,v,w.replace(/^ال/,""),w.replace(/^وال/,""),v.replace(/ا$/,""),w.replace(/ا$/,"")],i,n;
  if(SMDU.test(w)){cur+=2;hit=true;return;}
  for(i=0;i<c.length;i++){n=SMNW[c[i]];if(n!==undefined){if(n===100&&cur%100>0&&cur%100<10)cur=cur-cur%100+(cur%100)*100;else cur+=n;hit=true;return;}
   if(/^(الف|الفا|الاف)$/.test(c[i])){tot+=(cur||1)*1e3;cur=0;hit=true;return;}if(/^(الفين|الفان|الفي)$/.test(c[i])){tot+=2e3;hit=true;return;}
   if(/^(مليون|مليونا|ملايين)$/.test(c[i])){tot+=(cur||1)*1e6;cur=0;hit=true;return;}if(/^مليارا?$/.test(c[i])){tot+=(cur||1)*1e9;cur=0;hit=true;return;}}});
 return hit?tot+cur:null;}
function smFmt(n,un){return String(n).replace(".","٫").replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩".charAt(+d);})+(un||"");}
/* الكلمات المهمة بالجواب: «تبوك» = «غزوة تبوك»، و«خالد» = «خالد بن الوليد» */
var SMGEN=" غزوه معركه موقعه سنه عام مدينه دوله جبل جبال نهر بحر بحيره صحراء جزيره مضيق خليج وادي قناه هضبه الملك ملك الامام امام الشيخ القايد قايد الصحابي الخليفه السلطان بنو بني قبيله لغه غده مرض داء في من عند ابن بن بنت ابو ابي ابا ام عبد كتاب شركه حي سوق جامع قصر حجر حرب ";
function smTok(s){return smStrip(s).toLowerCase().replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ئ/g,"ي").replace(/ؤ/g,"و").replace(/[ةۀ]/g,"ه").replace(/ء/g,"").replace(/[^\u0621-\u064Aa-z0-9٠-٩ ]/g," ").split(/\s+/).filter(function(w){return w&&SMGEN.indexOf(" "+w+" ")<0;}).map(function(w){return w.length>4&&w.indexOf("ال")===0?w.slice(2):w;});}
function smIn(a,b){return a.length>0&&a.every(function(w){return b.some(function(v){return v===w||smSame(v,w);});});}
/* هل كلمة اللاعب s هي نفسها الجواب a ولو كتب جزء منه */
function smNear(s,a){var x=smTok(s),y=smTok(a);if(!x.length||!y.length)return false;if(smIn(y,x))return x.length<=y.length+2;
 return smIn(x,y)&&(smIn([y[0]],x)||/^\s*ابن\s/.test(smStrip(s))||(x.length===1&&/(^|\s)ال\S+$/.test(smStrip(a))&&smIn([y[y.length-1]],x)));}
/* مفتاح المقارنة: نفس الكلمة لو اختلفت الهمزات أو التاء المربوطة أو «ال» أو التشكيل أو الأرقام */
function smKey(s){s=String(s||"").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640\u200c-\u200f]/g,"").replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ئ/g,"ي").replace(/ؤ/g,"و").replace(/[ةۀ]/g,"ه").replace(/ک/g,"ك").replace(/ء/g,"")
 .replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);}).replace(/[^\u0621-\u064Aa-z0-9 ]/g," ");
 return s.split(/\s+/).map(function(w){return w.length>4&&w.indexOf("ال")===0?w.slice(2):w;}).join("");}
function smLev(a,b){var i,j,p=[],c;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[b.length];}
function smSame(a,b){if(!a||!b)return false;if(a===b)return true;return a.length>=6&&b.length>=6&&!/\d/.test(a+b)&&smLev(a,b)<=1;}
function smTrue(s,q){if(q[6]!=null){var n=smNum(s);return n!==null&&n===smNum(q[1]);}if(q[7]&&smNear(s,q[1]))return true;var k=smKey(s);return [q[1]].concat(q[2]).some(function(t){return smSame(k,smKey(t));});}
function smClean(s){return String(s||"").replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").replace(/^[\s"'«»“”.،,؛:!؟?\-]+|[\s"'«»“”.،,؛:!؟?\-]+$/g,"").slice(0,32).trim();}
/* جواب اللاعب مثل ما ينعرض: بدون تشكيل، وإذا السؤال جوابه رقم ينكتب رقم */
function smAns(s){var q=smQ(),w=smClean(s);if(q&&q[6]!=null){var n=smNum(w);return n===null?"":smFmt(n,q[6]);}return q&&q[7]?smClean(smStrip(w)||w):w;}
function smCache(){var x=G.sm;if(!L.smC||L.smC.r!==x.round)L.smC={r:x.round,f:{},v:{}};return L.smC;}
function smScan(){var x=G.sm,c=smCache();if(!x.round)return c;
 peersAt("sm",x.round).forEach(function(p){var t=p.presence.team,w=smAns(p.presence.smf),o=c.f[t];if(!w||(x.rej[t]||[]).indexOf(smKey(w))>=0)return;if(!o||p.updatedAt>=o.at)c.f[t]={w:w,by:pname(p),at:p.updatedAt};});
 peersAt("smr",x.round).forEach(function(p){var t=p.presence.team,i=p.presence.smv,o=c.v[t];if(typeof i!=="number"||!x.op[i])return;if(!o||p.updatedAt>=o.at)c.v[t]={i:i,by:pname(p),at:p.updatedAt};});
 Object.keys(c.f).forEach(function(t){if((x.rej[t]||[]).indexOf(smKey(c.f[t].w))>=0)delete c.f[t];});
 return c;}
function smFakes(){var x=G.sm,c=smScan(),o={};G.teams.forEach(function(_,t){if(c.f[t])o[t]=c.f[t];if(x.man[t])o[t]={w:x.man[t],by:""};});return o;}
function smMine(t){return G.sm.op.map(function(o){return (o.o||[]).indexOf(t)>=0;}).indexOf(true);}
function smTi(){return G.sm.op.map(function(o){return o.k;}).indexOf("t");}
function smVotes(){var x=G.sm,c=smScan(),o={},ti=smTi();G.teams.forEach(function(_,t){var v=x.mv[t]!==undefined?{i:x.mv[t],by:""}:c.v[t];if(x.tw.indexOf(t)>=0)v={i:ti,by:""};if(v&&x.op[v.i]&&x.op[v.i].o.indexOf(t)<0)o[t]=v;});return o;}
function smT(){var x=G.sm;return smMode()!=="phones"?0:x.st==="write"?x.t:x.st==="vote"?x.vt:0;}
function smTick(){return G.sm.on&&smT()>0;}
function smRound(){var x=G.sm;x.round="s"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);x.man={};x.rej={};x.op=[];x.tw=[];x.mv={};x.vo={};x.ord=[];x.rk=0;x.pts={};x.qAt=Date.now();x.st="write";L.smP=null;L.smE=null;L.smR=false;}
/* أنواع الأسئلة: منوّع يمزج الثلاثة بالتساوي */
var SMQS=[["mix","🎲","منوّع"],["hist","🕌","سيرة وتاريخ"],["gen","🌍","أسئلة عامة"],["fact","🤯","معلومات غريبة"]];
function smK(c){return c<1000?"sm"+hq(SEMQ[c][0]):qkey("b"+SEMB[c-1000][0]);}
function smPool(g){if(g==="fact")return SEMQ.map(function(_,i){return i;});var h=g==="hist"?1:0,o=[];SEMB.forEach(function(e,j){if(e[1]===h&&!isHidden(e[0]))o.push(1000+j);});return o;}
function smCount(g){return g==="mix"?smCount("fact")+smCount("gen")+smCount("hist"):smPool(g).length;}
function smFill(){var x=G.sm,qs=x.qs||"mix",tk=function(g,n){var p=smPool(g),f=p.filter(function(c){return c<1000||!grpUsed(smK(c));});if(f.length>=n)p=f;return freshDeck(p.length,function(i){return smK(p[i]);}).slice(-n).map(function(i){return p[i];});};
 if(qs!=="mix"){x.deck=tk(qs,30);if(!x.deck.length)x.deck=tk("fact",30);return;}
 var A=["fact","gen","hist"].map(function(g){return tk(g,12);}).filter(function(a){return a.length;}),d=[],i;for(i=0;i<12;i++)d=shuf(A.filter(function(a){return a.length>i;}).map(function(a){return a[a.length-1-i];})).concat(d);x.deck=d;}
function smPick(){var x=G.sm,q=null,g=0,c;while(g++<80){if(!x.deck.length)smFill();c=x.cur=x.deck.pop();q=smQ();if(q&&(c<1000||(!isHidden(SEMB[c-1000][0])&&q[3].length>1&&(g>40||!grpUsed(smK(c))))))break;}markSeen(smK(x.cur),x.cur<1000?SEMQ[x.cur]:"b"+SEMB[x.cur-1000][0]);smRound();}
/* خلط الأجوبة: المتشابهة تندمج، واللي كتب الصحيح ينحسب له، والموقع يكمّل العدد بسموم من عنده */
function smMix(){var x=G.sm,q=smQ(),F=smFakes(),op=[],tw=[];
 G.teams.forEach(function(_,t){var f=F[t];if(!f)return;if(smTrue(f.w,q)){tw.push(t);return;}var k=smKey(f.w),e=op.filter(function(o){return smKey(o.w)===k;})[0];if(e)e.o.push(t);else op.push({w:f.w,o:[t],k:"f"});});
 shuf(q[3].slice()).forEach(function(w){if(op.length+1>=SM_MIN)return;var k=smKey(w);if(op.some(function(o){return smSame(smKey(o.w),k)||(q[7]&&q[6]==null&&smNear(o.w,w));}))return;op.push({w:w,o:[],k:"s"});});
 op.push({w:q[1],o:[],k:"t"});x.op=shuf(op);x.tw=tw;x.mv={};x.st="vote";x.qAt=Date.now();L.smP=null;L.smE=null;L.smR=false;}
function smRev(){var x=G.sm,V=smVotes(),n=function(i){return smWho(i).length;};x.vo={};Object.keys(V).forEach(function(t){x.vo[t]=V[t].i;if(V[t].by&&x.op[V[t].i].k==="t")psAdd(V[t].by,"c");});
 var a=x.op.map(function(_,i){return i;}).filter(function(i){return x.op[i].k!=="t";}).sort(function(p,q){return n(p)-n(q)||(x.op[p].k==="s"?0:1)-(x.op[q].k==="s"?0:1);});
 x.ord=a.concat([smTi()]);x.rk=a.filter(function(i){return x.op[i].k==="s"&&!n(i);}).length;x.st="rev";L.smP=null;L.smE=null;}
function smWho(i){var x=G.sm;return G.teams.map(function(_,t){return t;}).filter(function(t){return x.vo[t]===i;});}
function smDone(){var x=G.sm;return x.st==="rev"&&x.rk>=x.ord.length;}
function smNext(all){var x=G.sm;if(x.st!=="rev"||smDone())return;x.rk=all?x.ord.length:x.rk+1;if(!smDone())return;
 var ti=smTi();G.teams.forEach(function(_,t){var p=0;if(x.vo[t]===ti){p+=x.pk;x.know[t]=(x.know[t]||0)+1;}x.op.forEach(function(o,i){if(o.o.indexOf(t)>=0){var c=smWho(i).length;p+=c*x.pb;x.fool[t]=(x.fool[t]||0)+c;}});x.pts[t]=p;x.tot[t]=(x.tot[t]||0)+p;if(p)addPts(t,p);});
 fxSet(smWho(ti).length?"conf":"shake");}
/* ---- الرسم ---- */
function smFact(w,cls){var q=smQ(),p=q[0].split("____");if(p.length<2)return esc(q[0])+(!w&&G.sm.st==="vote"?'':'<span class="smgap ln'+(w?' on':'')+'">'+(w?esc(w):'؟؟؟')+'</span>');return esc(p[0])+'<span class="smgap'+(w?' on':'')+(cls?' '+cls:'')+'">'+(w?esc(w):'؟؟؟')+'</span>'+esc(p[1]);}
function smWhy(){var q=smQ();return q[7]?'<p class="smx" hidden></p>':'<p class="smx">'+esc(q[4])+' <small class="smsrc">(المصدر: '+esc(q[5])+')</small></p>';}
function smCard(w,ex){return '<div class="card smq" style="text-align:center"><h2>'+smFact(w)+'</h2>'+(ex||'')+'</div>';}
function smTm(t,ex){return '<span class="smt" style="--c:'+COL[t%8]+';--ci:'+inkOn(COL[t%8])+'">'+emb(t)+'<bdi>'+esc(tname(t))+'</bdi>'+(ex||'')+'</span>';}
function smStep(a,lbl,val){return '<div class="opt"><span class="n">'+lbl+'</span><button class="sm" data-a="'+a+'">'+val+'</button></div>';}
function smN(n,one,two,few,many){return n===1?one:n===2?two:ar(n)+' '+(n<=10?few:many);}
function smTimes(n){return smN(n,'مرة وحدة','مرتين','مرات','مرة');}
function smAll(){return G.teams.map(function(_,t){return t;});}
function vSM(){var x=G.sm;
 if(x.st==="set"||!x.on||!smQ())return vSMset();
 if(x.st==="end")return vSMend();
 var h=topbar()+'<h1>🍯 السم المدسوس</h1><p class="muted">السؤال '+ar(x.k)+(x.n?' من '+ar(x.n):'')+'</p>',pass=smMode()==="pass",all=smAll();
 if(x.st==="write"){var F=smFakes(),miss=all.filter(function(t){return !F[t];});
  h+=smCard("",tmActive1());
  if(pass&&miss.length)return h+smPassW(miss)+smWriteBtns(miss,true)+smOv(F)+'<div style="height:80px"></div>';
  h+='<div class="smrows">'+all.map(function(t){var f=F[t],rj=(x.rej[t]||[]).length;return '<div class="smrow'+(f?' ok':'')+'" style="--c:'+COL[t%8]+'">'+emb(t)+'<b><bdi>'+esc(tname(t))+'</bdi>'+(f&&L.presenter&&!L.tv?'<small>'+esc(f.w)+(smTrue(f.w,smQ())?' (الصحيح!)':'')+'</small>':'')+'</b><span class="smst">'+(f?'🧪 دسّوا':rj?'✍️ يكتبون غيره':'⏳ يكتبون')+'</span><button class="sm" data-a="smen" data-t="'+t+'" title="اكتب جواب '+esc(tname(t))+' من هنا" aria-label="اكتب جواب '+esc(tname(t))+' من هنا">✍️</button></div>';}).join('')+'</div>';
  return h+smWriteBtns(miss,false)+smOv(F)+'<div style="height:80px"></div>';}
 if(x.st==="vote"){var V=smVotes(),left=all.filter(function(t){return !V[t]&&x.tw.indexOf(t)<0;});
  h+=smCard("",tmActive1()+(pass?"":peekBox(esc(smQ()[1]))));/* في وضع التمرير الجهاز يمر على الأسر، فما يطلع الجواب عليه */
  if(pass&&left.length&&L.smP&&L.smP.open)return h+smPassV(left)+'<div style="height:80px"></div>';
  h+=smOpts(null);
  if(pass)h+=left.length?smPassV(left):'';
  else h+='<div class="smrows sv">'+all.map(function(t){var v=V[t],tw=x.tw.indexOf(t)>=0;return '<div class="smrow'+(v?' ok':'')+'" style="--c:'+COL[t%8]+'">'+emb(t)+'<b><bdi>'+esc(tname(t))+'</bdi></b><span class="smst">'+(v?'✓ اختاروا':'⏳')+'</span>'+(tw?'':'<button class="sm" data-a="smven" data-t="'+t+'" title="سجّل اختيار '+esc(tname(t))+'" aria-label="سجّل اختيار '+esc(tname(t))+'">✍️</button>')+'</div>';}).join('')+'</div>';
  h+=(left.length?'<button data-a="smrev">👀 اكشف بدون اللي ما اختار ('+ar(left.length)+')</button>':bigBtn("smrev","👀 اكشفوا السم"));
  return h+smVoteOv()+'<div style="height:80px"></div>';}
 /* الكشف */
 var dn=smDone();h+=smCard(dn?smQ()[1]:"",dn?smWhy():'');h+=smOpts(x.ord.slice(0,x.rk));
 if(!dn){var nx=x.rk===x.ord.length-1;h+=bigBtn("smnx",nx?"🍯 وين العسل؟ اكشف الصحيح":"🧪 اكشف اللي بعده")+(nx?'':'<button data-a="small">⏩ اكشف الكل</button>');}
 else{h+='<div class="smrows pts" style="--n:'+(all.length>4?Math.ceil(all.length/2):all.length)+'">'+all.slice().sort(function(a,b){return (x.pts[b]||0)-(x.pts[a]||0);}).map(function(t){return '<div class="smrow ok" style="--c:'+COL[t%8]+'">'+emb(t)+'<b><bdi>'+esc(tname(t))+'</bdi><small>'+(x.tw.indexOf(t)>=0?'كتبوا الصحيح من أول 👏 · ':'')+'المجموع '+ar(G.teams[t].s||0)+'</small></b><i>+'+ar(x.pts[t]||0)+'</i></div>';}).join('')+'</div>';
  h+=x.n&&x.k>=x.n?bigBtn("smend","🏁 نتيجة اللعبة"):bigBtn("smgo2","السؤال التالي ⬅️")+(x.n?'':'<button data-a="smend">🏁 نكتفي</button>');}
 return h+'<div style="height:80px"></div>';}
function tmActive1(){return smTick()?tmHtml():'';}
function vSMset(){var x=G.sm,pass=smMode()==="pass",n=G.teams.length,h=topbar()+'<h1>🍯 السم المدسوس</h1>';
 h+='<p class="muted">يطلع سؤال أو معلومة ناقصتها كلمة. كل أسرة تدس جواب مزيّف يقنع الباقين (السم)، وبعدها تنخلط الأجوبة وكل أسرة تدوّر الجواب الصحيح (العسل).</p>';
 h+='<div class="card smrule"><div><span>🍯</span><b>+'+ar(x.pk)+'</b>إذا اخترتوا الجواب الصحيح</div><div><span>🧪</span><b>+'+ar(x.pb)+'</b>عن كل أسرة صدّقت جوابكم</div></div>';
 h+='<div class="card"><div class="modes"><button class="'+(pass?'':'on')+'" data-a="smmode" data-k="phones"><span>📱</span><b>كل أسرة بجوالها</b><small>يحتاج نت</small></button><button class="'+(pass?'on':'')+'" data-a="smmode" data-k="pass"><span>🤲</span><b>مرّر الجوال</b><small>جهاز واحد، وبدون نت</small></button></div></div>';
 h+='<div class="card"><div class="smqs">'+SMQS.map(function(q){return '<button class="'+((x.qs||"mix")===q[0]?'on':'')+'" data-a="smqs" data-k="'+q[0]+'"><span>'+q[1]+'</span><b>'+q[2]+'</b><small>'+ar(smCount(q[0]))+' '+(q[0]==="fact"?'معلومة':'سؤال')+'</small></button>';}).join('')+'</div></div>';
 h+='<div class="card smst2">'+smStep("smn","🔢 عدد الأسئلة",x.n?ar(x.n):"مفتوح")+(pass?'':smStep("smt","✍️ وقت الكتابة",tLbl(x.t))+smStep("smvt","👆 وقت الاختيار",tLbl(x.vt)))+smStep("smpk","🍯 نقاط الجواب الصحيح",ar(x.pk))+smStep("smpb","🧪 نقاط كل أسرة تصدّقكم",ar(x.pb))+'</div>';
 if(!pass&&!ROOM)h+='<p class="muted">📵 الجوالات ما هي متصلة الحين. افتحوا غرفة من الصفحة الأولى، أو العبوا بتمرير الجوال.</p>';
 if(n>SM_MAX)h+='<p class="muted">هذي اللعبة لين ٨ فرق. اضغطوا «قسّمنا فرق» فوق عشان تلعبونها.</p>';
 return h+'<button class="g" style="width:100%;padding:14px" data-a="smgo" '+(n<2||n>SM_MAX?'disabled':'')+'>🧪 ابدأوا</button><div style="height:80px"></div>';}
function smWriteBtns(miss,pass){var n=G.teams.length,h='';
 if(!miss.length)h+=bigBtn("smmix","🍯 اخلطوا الأجوبة واعرضوها");
 else h+=(miss.length<n?'<button data-a="smmix">⏩ كمّل بدون اللي ما كتب ('+ar(miss.length)+')</button>':'');
 if(miss.length<n&&!(pass&&L.smP&&L.smP.open))h+='<button data-a="smrv">🕵️ راجع الأجوبة</button>';
 if(!(pass&&L.smP&&L.smP.open))h+='<button data-a="smsk">🔁 غيّر السؤال</button>';
 return h;}
/* مراجعة المقدم: يشيل جواب ما يناسب قبل ما يطلع للكل */
function smOv(F){if(L.tv)return '';
 if(L.smE!=null&&G.teams[L.smE]){var t=L.smE;return '<div class="ov" data-a="smex"><div class="sheet" data-stop="1"><h2>🧪 جواب '+esc(tname(t))+'</h2><p class="muted">اكتبوه بدون ما يشوفكم أحد. الحروف تطلع نقاط عشان ما تنقرى.</p><input type="password" autocomplete="off" data-keep="1" data-smin="1" maxlength="32" class="smin" '+smNumIn()+'placeholder="'+smPh()+'">'+smMsg()+'<button class="g" style="width:100%;padding:14px;margin-bottom:8px" data-a="smset" data-t="'+t+'">دسّ الجواب ✓</button><button style="width:100%" data-a="smex">إلغاء</button></div></div>';}
 if(!L.smR)return '';
 return '<div class="ov" data-a="smrx"><div class="sheet" data-stop="1"><div class="top"><h2 style="margin:0">🕵️ للمقدم بس</h2><div class="sp"></div><button class="sm" data-a="smrx">إغلاق</button></div><p class="muted">لفّ الشاشة عن الأسر. إذا فيه جواب ما يناسب شيله، والأسرة تكتب غيره.</p>'+(Object.keys(F).map(function(t){return '<div class="smrow ok" style="--c:'+COL[t%8]+'">'+emb(+t)+'<b><bdi>'+esc(tname(+t))+'</bdi><small>'+esc(F[t].w)+'</small></b><button class="sm" data-a="smrej" data-t="'+t+'">🗑️ شيله</button></div>';}).join('')||'<p class="muted">ما فيه أجوبة للحين.</p>')+'</div></div>';}
function smNumIn(){return smQ()[6]!=null?'inputmode="numeric" ':'';}
function smPh(){return smQ()[6]!=null?'رقم يقنع الباقين':'جواب يقنع الباقين';}
function smEmpty(){var e=document.querySelector("[data-smin]");return smQ()&&smQ()[6]!=null&&e&&smClean(e.value)?"الجواب هنا رقم، اكتبوا رقم مثل ٧ أو ١٥":"اكتبوا كلمة أول";}
function smMsg(){return L.smMsg?'<p class="smmsg">'+esc(L.smMsg)+'</p>':'';}
function smPassW(miss){var P=L.smP,t=miss[0];
 if(!P||P.r!==G.sm.round||P.t!==t||!P.open)return '<div class="card smpass" style="--c:'+COL[t%8]+'"><p class="muted">🤲 مرّروا الجهاز لـ</p><b>'+emb(t)+'<bdi>'+esc(tname(t))+'</bdi></b><button class="g" data-a="smpo" data-t="'+t+'">حنا '+esc(tname(t))+'، نبي نكتب</button></div>';
 return '<div class="card smpass" style="--c:'+COL[t%8]+'"><p class="muted">🤫 لا أحد يشوف غير <bdi>'+esc(tname(t))+'</bdi></p><input autocomplete="off" data-keep="1" data-smin="1" maxlength="32" class="smin" '+smNumIn()+'placeholder="'+smPh()+'">'+smMsg()+'<button class="g" data-a="smset" data-t="'+t+'">🧪 دسّوا الجواب</button></div>';}
function smPassV(left){var P=L.smP,t=left[0],x=G.sm,m=smMine(t);
 if(!P||P.r!==x.round||P.t!==t||!P.open)return '<div class="card smpass" style="--c:'+COL[t%8]+'"><p class="muted">🤲 شوفوا الأجوبة كلكم، وبعدها مرّروا الجهاز لـ</p><b>'+emb(t)+'<bdi>'+esc(tname(t))+'</bdi></b><button class="g" data-a="smpo" data-t="'+t+'">حنا '+esc(tname(t))+'، نبي نختار</button></div>';
 return '<div class="card smpass" style="--c:'+COL[t%8]+'"><p class="muted">🤫 <bdi>'+esc(tname(t))+'</bdi>: وين العسل؟</p>'+smPickH(t,"smvset",-1)+'</div>';}
function smPickH(t,act,sel){var x=G.sm,m=smMine(t);return '<div class="smpick">'+x.op.map(function(o,i){return '<button class="'+(sel===i?'on':'')+(m===i?' mine':'')+'" data-a="'+act+'" data-t="'+t+'" data-v="'+i+'" '+(m===i?'disabled':'')+'><i>'+ar(i+1)+'</i><span>'+esc(o.w)+'</span>'+(m===i?'<small>جوابكم</small>':sel===i?'<small>✓ اختياركم</small>':'')+'</button>';}).join('')+'</div>';}
function smVoteOv(){if(L.tv||L.smE==null||!G.teams[L.smE])return '';var t=L.smE;return '<div class="ov" data-a="smex"><div class="sheet" data-stop="1"><h2>🍯 اختيار '+esc(tname(t))+'</h2>'+smPickH(t,"smvset",G.sm.mv[t]!==undefined?G.sm.mv[t]:-1)+'<button style="width:100%;margin-top:8px" data-a="smex">إلغاء</button></div></div>';}
/* بطاقات الأجوبة: مقفلة وقت الاختيار، وتنكشف وحدة وحدة */
function smOpts(open){var x=G.sm,last=open&&open.length?open[open.length-1]:-1;return '<div class="smopts n'+x.op.length+'">'+x.op.map(function(o,i){var op=open&&open.indexOf(i)>=0,w=op?smWho(i):[],c='smo'+(op?(o.k==="t"?' honey':' poison'):'')+(op&&i===last?' new':'');
  return '<div class="'+c+'"'+(op&&o.o.length?' style="--c:'+COL[o.o[0]%8]+'"':'')+'><i>'+ar(i+1)+'</i><b>'+esc(o.w)+'</b>'+(op?'<em>'+(o.k==="t"?'🍯 العسل، هذا الصحيح':'🧪 سم '+(o.o.length?o.o.map(function(t){return '<bdi>'+esc(tname(t))+'</bdi>';}).join(' و '):'من الموقع'))+'</em><div class="smw'+(w.length>2?' many':'')+'">'+(w.length?(o.k==="t"?'':'<u>شربه:</u>')+w.map(function(t){return smTm(t);}).join(''):'<u>'+(o.k==="t"?'ما أحد عرفه!':'ما أحد صدّقه')+'</u>')+'</div>':'')+'</div>';}).join('')+'</div>';}
function vSMend(){var x=G.sm,all=smAll(),h=topbar()+'<h1>🍯 السم المدسوس</h1>',mx=Math.max.apply(null,all.map(function(t){return x.tot[t]||0;})),W=all.filter(function(t){return (x.tot[t]||0)===mx;}),mf=Math.max.apply(null,all.map(function(t){return x.fool[t]||0;})),FL=all.filter(function(t){return (x.fool[t]||0)===mf;}),mk1=Math.max.apply(null,all.map(function(t){return x.know[t]||0;})),KN=all.filter(function(t){return (x.know[t]||0)===mk1;}),nm=function(a){return a.map(function(t){return '<bdi>'+esc(tname(t))+'</bdi>';}).join(' و ');};
 h+=mx>0?'<div class="win smwin"><span>🏆 '+(W.length>1?'تعادلوا في الصدارة':'الأولى في السم المدسوس')+'</span><b>'+nm(W)+'</b><span>'+ar(mx)+' نقطة</span></div>':'<div class="win"><b>ما أحد سجّل نقاط</b></div>';
 h+='<div class="smaw">'+(mf>0?'<div class="card"><span>🧪</span><small>أدهى من يدس السم</small><b>'+nm(FL)+'</b><em>خدعوا '+smTimes(mf)+'</em></div>':'')+(mk1>0?'<div class="card"><span>🍯</span><small>أعرفهم بالعسل</small><b>'+nm(KN)+'</b><em>عرفوا الصحيح '+smTimes(mk1)+'</em></div>':'')+'</div>';
 return h+'<button class="g" style="width:100%;padding:14px" data-a="finish">🏁 أعلن الفائز</button><button data-a="smagain">🔁 جولة جديدة</button><div style="height:80px"></div>';}
/* ---- جوال اللاعب ---- */
function vPlayerSM(){var x=G.sm,t=L.myTeam,h='';if(!x.on||x.st==="set"||!smQ())return '<div class="card pvwait" style="text-align:center"><div style="font-size:3rem">🍯</div><h2>السم المدسوس</h2><p class="muted">ننتظر المقدم يبدأ</p></div>';
 if(x.st==="end")return '<div class="card" style="text-align:center"><div style="font-size:2.4rem">🏁</div><h2>خلصت الجولة</h2><p class="muted">'+(x.fool[t]?'خدعتوا الباقين '+smTimes(x.fool[t]):'ما خدعتوا أحد')+'، و'+(x.know[t]?'عرفتوا العسل '+smTimes(x.know[t]):'ما لقيتوا العسل')+'</p></div>';
 var pass=smMode()==="pass",dn=smDone();h='<div class="card smq pvq" style="text-align:center"><h2>'+smFact(dn?smQ()[1]:"")+'</h2>'+(dn&&!smQ()[7]?'<p class="smx">'+esc(smQ()[4])+'</p>':'')+'</div>';
 if(pass)return h+(dn?'':'<p class="muted" style="text-align:center">تلعبونها من جهاز المقدم</p>');
 if(x.st==="write"){var f=smFakes()[t],rj=x.rej[t]||[],d=L.smd&&L.smd.r===x.round?L.smd.w:"";
  if(rj.length&&!f)h+='<p class="smmsg">المقدم شال جوابكم، اكتبوا جواب غيره</p>';
  h+='<div class="card"><h2 style="text-align:center">🧪 دسّوا جواب مزيّف</h2><p class="muted" style="text-align:center">'+(smQ()[6]!=null?'الجواب رقم، اكتبوا رقم يقنع الباقين 🤫':smQ()[7]?'جواب قصير يقنع الباقين 🤫':'كلمة أو كلمتين تركب مكان الفراغ وتقنع الباقين 🤫')+'</p><input data-keep="1" data-smin="1" data-smph="1" maxlength="32" autocomplete="off" class="smin" '+smNumIn()+'placeholder="اكتبوا هنا" value="'+esc(d)+'">'+smMsg()+'<button class="g" style="width:100%;padding:14px" data-a="smsend">'+(f?'غيّروا الجواب':'دسّوه')+' ✓</button>'+(f?'<p class="smgot">✓ وصل: <b>'+esc(f.w)+'</b>'+(f.by?' <small>(من '+esc(f.by)+')</small>':'')+'</p>':'')+'</div>';return h;}
 if(x.st==="vote"){if(x.tw.indexOf(t)>=0)return h+'<div class="win"><span>👏 الجواب اللي كتبتوه طلع هو الصحيح</span><b>'+esc(smQ()[1])+'</b><span>نقاطه لكم، ولا تعلّمون أحد 🤫</span></div>';
  var v=smVotes()[t],my=L.smv&&L.smv.r===x.round?L.smv.i:(v?v.i:-1);return h+'<div class="card"><h2 style="text-align:center">🍯 وين العسل؟</h2><p class="muted" style="text-align:center">واحد بس صحيح، والباقي سم. تقدرون تغيّرون لين يكشف المقدم.</p>'+smPickH(t,"smpv",my)+'</div>';}
 if(!dn)return h+'<div class="card pvwait" style="text-align:center"><div style="font-size:2.6rem">👀</div><h2>شوفوا الشاشة، ينكشف السم…</h2></div>';
 var fl=0;x.op.forEach(function(o,i){if(o.o.indexOf(t)>=0)fl+=smWho(i).length;});var kn=x.vo[t]===smTi(),vi=x.vo[t];
 return h+'<div class="win smres '+(kn?'ok':'no')+'"><span>'+(kn?'🍯 لقيتوا العسل':vi===undefined?'ما اخترتوا':'🧪 شربتوا سم '+(x.op[vi].o.length?x.op[vi].o.map(function(o){return esc(tname(o));}).join(' و '):'الموقع'))+'</span><b>+'+ar(x.pts[t]||0)+'</b><span>'+(fl?'صدّقكم '+smN(fl,'فريق واحد','فريقين','فرق','فريق'):'ما أحد صدّق جوابكم')+'</span></div>';}
/* ---- الأزرار ---- */
function smVal(){var e=document.querySelector("[data-smin]");return smAns(e&&e.value);}
function smAct(a,el,v,t){if(a.indexOf("sm")!==0||!G.sm)return false;var x=G.sm;
 if(a==="smsend"){var w=smVal();L.smd={r:x.round,w:w};if(x.st!=="write")return "local";if(!smKey(w)){L.smMsg=smEmpty();render();return "local";}if((x.rej[L.myTeam]||[]).indexOf(smKey(w))>=0){L.smMsg="هذا الجواب شاله المقدم، اكتبوا غيره";render();return "local";}L.smMsg="";
  if(ROOM)ROOM.presence({cid:myCid(),team:L.myTeam,sm:x.round,smf:w,smr:null,smv:null,name:L.pname||null}).then(function(){render();},function(){toast("ما وصل، تأكدوا من النت وجربوا مرة ثانية");});if(navigator.vibrate)try{navigator.vibrate(40);}catch(_){}render();return "local";}
 if(a==="smpv"){if(x.st!=="vote"||smMine(L.myTeam)===v)return "local";L.smv={r:x.round,i:v};if(ROOM)ROOM.presence({cid:myCid(),team:L.myTeam,smr:x.round,smv:v,name:L.pname||null}).then(function(){render();},function(){toast("ما وصل، تأكدوا من النت وجربوا مرة ثانية");});if(navigator.vibrate)try{navigator.vibrate(40);}catch(_){}render();return "local";}
 if(L.mode==="player")return "local";
 if(a==="smen"||a==="smven"){L.smE=t;L.smMsg="";render();return "local";}
 if(a==="smex"){L.smE=null;L.smMsg="";render();return "local";}
 if(a==="smrv"){L.smR=true;render();return "local";}
 if(a==="smrx"){L.smR=false;render();return "local";}
 if(a==="smpo"){L.smP={r:x.round,t:t,open:true};L.smMsg="";render();setTimeout(function(){var i=document.querySelector("[data-smin]");if(i)i.focus();},50);return "local";}
 if(a==="smmode"){x.mode=el.dataset.k;return true;}
 if(a==="smqs"){if(x.qs!==el.dataset.k){x.qs=el.dataset.k;x.deck=[];}return true;}
 if(a==="smn"){x.n=cyc(x.n,[8,10,12,0,5]);return true;}
 if(a==="smt"){x.t=cyc(x.t,[90,120,0,45,60]);return true;}
 if(a==="smvt"){x.vt=cyc(x.vt,[45,60,0,30]);return true;}
 if(a==="smpk"){x.pk=cyc(x.pk,[20,30,40,10]);return true;}
 if(a==="smpb"){x.pb=cyc(x.pb,[10,15,20,5]);return true;}
 if(a==="smgo"){if(G.teams.length<2||G.teams.length>SM_MAX)return true;var md=smMode();smReset();x=G.sm;x.mode=md;x.on=true;x.k=1;smPick();return true;}
 if(a==="smagain"){smReset();return true;}
 if(!x.on)return true;
 if(a==="smsk"){if(x.st==="write")smPick();return true;}
 if(a==="smset"){if(x.st!=="write")return "local";var w2=smVal();if(!smKey(w2)){L.smMsg=smEmpty();render();return "local";}x.man[t]=w2;L.smE=null;L.smP=null;L.smMsg="";return true;}
 if(a==="smrej"){var f=smFakes()[t];if(f){(x.rej[t]=x.rej[t]||[]).push(smKey(f.w));delete x.man[t];smScan();}return true;}
 if(a==="smmix"){if(x.st==="write")smMix();return true;}
 if(a==="smvset"){if(x.st==="vote"&&smMine(t)!==v){x.mv[t]=v;L.smE=null;L.smP=null;}return true;}
 if(a==="smrev"){if(x.st==="vote")smRev();return true;}
 if(a==="smnx"){smNext(false);return true;}
 if(a==="small"){smNext(true);return true;}
 if(a==="smgo2"){if(smDone()){x.k++;smPick();}return true;}
 if(a==="smend"){if(smDone()){x.st="end";fxSet("conf");}return true;}
 return false;}
document.addEventListener("input",function(e){var d=e.target&&e.target.dataset;if(d&&d.smph)L.smd={r:G.sm.round,w:e.target.value};});
document.addEventListener("keydown",function(e){if(e.key!=="Enter"||!e.target||!e.target.dataset||!e.target.dataset.smin)return;e.preventDefault();var b=document.querySelector('[data-a="smsend"],[data-a="smset"]');if(b)b.click();});
