/* ===== فيود بقوانين البرنامج =====
   ثلاث طرق للإجابة (G.fd.ph): ٠ بالكلام مثل أول، ١ من الجوال، ٢ بالكلام مع الأدوار.
   المراحل (G.fd.st): face المواجهة، chance فرصة الخصم يجيب أعلى، pick صاحب أعلى إجابة يأخذ السؤال أو يعطيه خصمه،
   turn أسرة وحدة تجيب بالتناوب، steal بعد ٣ أخطاء فرصة وحدة للخصم، tie سؤال التعادل (nihaya.js)، end خلصت الجولة.
   الجوال يرسل إجابته بالحضور مع رمز المحاولة (fdTok)، وجهاز المقدم وحده هو اللي يحكم. وكل شي يقدر المقدم يسويه بيده من اللوحة */
var FDSEE={},FDSN=0,FDT=0,FDSHOW=1100,FDGR=1500;
/* بعد كم ثانية يقدر زميل صاحب الدور يكتب مكانه: أكثر من نصف الوقت بقليل */
function fdMine(){var t=tmGet("feud")*(G.tmul||1);return t>0?Math.min(15,Math.max(5,Math.round(t*.55))):15;}
/* شرح كل طريقة في صفحة «كيف نلعب؟» (الطريقة ٠ شرحها في HOW) */
var FDH1="يطلع سؤال إجاباته مغطّاة ومرتّبة، والمركز الأول أشهر إجابة.",FDH3="الأسرة اللي معها السؤال تكمّل القائمة، كل مرة واحد منها. وبعد ثلاثة أخطاء يجاوب الخصم إجابة وحدة: إذا كانت صحيحة أخذ الرصيد.",
 FDHOW={1:[["📱","","يكفي جوال واحد من كل أسرة، والموقع يحكم. وتقدر ترجع للكلام في أي وقت."],[FDH1,"المواجهة: واحد يمثّل كل أسرة، ويتغير كل جولة. أول إجابة من القائمة تفتح السؤال، وإذا ما كانت المركز الأول يجاوب الخصم مرة وحدة، وصاحب المركز الأعلى ياخذ السؤال أو يعطيه خصمه.",FDH3]],
 2:[["💻","","تكفي شاشة وحدة. المقدم يضغط على الإجابة إذا سمعها، والموقع يقول الدور على مين."],[FDH1,"المواجهة: يتقدم واحد من كل أسرة. أول إجابة من القائمة تفتح السؤال، وإذا ما كانت المركز الأول يجاوب الخصم مرة وحدة، وصاحب المركز الأعلى ياخذ السؤال أو يعطيه خصمه.",FDH3]]};
function fdOn(){var p=G.fd.ph;return p===2||fdPh();}
function fdPh(){return G.fd.ph===1&&!!ROOM;}
function fdTok(){return (G.fd.rid||"")+"."+(G.fd.sq||0);}
function fdRid(){G.fd.rid="f"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);G.fd.q=null;}
function fdNew(){var f=G.fd;fdRid();f.sq=0;f.st=f.tie?"tie":"face";f.tn=-1;f.who="";f.wn="";f.tr={};f.fa=null;f.ls=null;f.rj=[];f.strikes=0;L.fdPk=null;L.fdFx=null;f.rx=0;fdReps();}
function fdAll(){return G.teams.map(function(_,i){return i;});}
/* جوالات الأسرة المتصلة، بترتيب ثابت عشان يتناوبون */
function fdMem(t){var m={},a=[];players().forEach(function(p){var k=pid(p);if(p.presence.team!==t||m[k])return;m[k]=1;a.push({c:k,n:pname(p)});});return a.sort(function(x,y){return x.c<y.c?-1:1;});}
/* هل هذي الأسرة لها تجاوب الحين؟ */
function fdMay(t){var f=G.fd;if(!(t>=0)||!G.teams[t]||f.paid!=null)return false;if(f.tie)return f.st==="tie"&&f.tie.indexOf(t)>=0;return f.st==="face"?true:f.st==="chance"?!f.tr[t]:f.st==="pick"||f.st==="turn"?t===f.tn:f.st==="steal"?t!==f.tn&&!f.tr[t]:false;}
/* ممثل كل أسرة في المواجهة وفرصة الخصم وسؤال التعادل: يتغير كل جولة، وإذا انقطع جواله يكتب أي واحد من أسرته */
function fdRepS(){return /^(face|chance|tie)$/.test(G.fd.st);}
function fdRepN(t,m){var k=-1,l=(G.fd.rl||{})[t],x;m.forEach(function(y,i){if(y.c<=l)k=i;});x=m[(k+1)%m.length];G.fd.rp[t]=x;G.fd.rl[t]=x.c;}
function fdReps(){var f=G.fd,k=(f.n||0)+(f.tie?"t":""),same=f.rk===k,o=f.rp||{};f.rk=k;f.rp={};f.rl=f.rl||{};if(!fdPh())return;
 G.teams.forEach(function(_,t){var m=fdMem(t);if(!m.length)return;if(same&&o[t]&&m.some(function(y){return y.c===o[t].c;}))f.rp[t]=o[t];else fdRepN(t,m);});}
function fdRep(t){var x=(G.fd.rp||{})[t];return x&&fdMem(t).some(function(y){return y.c===x.c;})?x:null;}
function fdRepOk(t,c){var x=fdRepS()?fdRep(t):null;return !x||x.c===c;}
/* ---- مطابقة الكتابة ---- */
var FDLEAD=" شرب اشرب يشرب يشربون اكل اكله ياكل ياكلون لبس البس يلبس اخذ ياخذ شراء يشتري اشتري لون حيوان طير طاير فاكهه مدينه وجبه حشره رياضه لعبه لعب العب يلعب مهنه مكان جهاز اروح رحله ذهاب استخدام صوت اسوي افتح يفتح فتح ",
 FDWEAK=FDLEAD+"غسل غسيل اعداد ترتيب تفقد زياره صلاه بيت رجل كره ركوب كتاب اذكار تفريش اطفاء حل تجهيز غرفه قاعه زيت حامل الم فرشاه دفتر رمي طي مسح نط شاشه علبه عطل ضرف ملابس سله شركه قراءه قراه اول عدم انتضار تاخر ضياع نسيان نسي نسيت نوم خارج داخل كثير كبير صغير شديد ",
 FDSTOP=" في من على عن الى مع او ثم يا هو هي شي اي كل ال ";
function fdWords(s){return String(s||"").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640\u200c-\u200f]/g,"").replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ئ/g,"ي").replace(/ؤ/g,"و").replace(/[ةۀ]/g,"ه").replace(/ک/g,"ك").replace(/ڤ/g,"ف").replace(/ظ/g,"ض").replace(/ء/g,"")
 .replace(/[^\u0621-\u064Aa-z0-9٠-٩ ]/g," ").replace(/(.)\1{2,}/g,"$1").split(/\s+/).map(function(w){return w.replace(/^(?:وال|بال|فال|كال|ال)(?=.{2})/,"");}).filter(function(w){return w&&FDSTOP.indexOf(" "+w+" ")<0;});}
/* ٢ = نفس الكلمة، ١ = قريبة منها */
function fdGr(a,b){if(a===b)return 2;var x=a.length>=b.length?a:b,y=x===a?b:a,m=y.length,r=x.replace(/(?:ات|ين|ون)$/,"");
 if(r!==x&&r.length>=3&&(r===y||r+"ه"===y))return 2;if(m>=3&&(x.replace(/تي$/,"ه")===y||(m>=4&&x===y+"ي")))return 2;if(m<3)return 0;
 if(x===y+"ه"||(x.slice(1)===y&&/^[ايتن]/.test(x)))return 1;
 var d=m>=4&&x.length-m<=2&&(m>5||a.charAt(0)===b.charAt(0))?smLev(a,b):9;return d===1&&(m>=8||(m>=6&&x.length>m))?2:d===1||(m>=8&&d===2)?1:0;}
function fdCmp(X,A){if(!X.length||!A.length)return 0;var i,g=function(w,L0){var q=0;L0.forEach(function(v){q=Math.max(q,fdGr(w,v));});return q;},ga=A.map(function(w){return g(w,X);}),gx=X.map(function(w){return g(w,A);}),mn=function(q){return Math.min.apply(null,q);};
 if(mn(ga)>1&&mn(gx)>1)return A.join(" ")===X.join(" ")?4:3;
 if(mn(ga)>0&&mn(gx)>0)return 1;
 var Y=X.slice();while(Y.length>1&&FDLEAD.indexOf(" "+Y[0]+" ")>=0&&fdGr(Y[0],A[0])<2)Y.shift();
 if(mn(ga)>1)return X.length-A.length<=3&&fdGr(Y[0],A[0])>1?2:1;
 if(mn(gx)>1)return gx.length&&g(A[0],X)>1&&FDWEAK.indexOf(" "+A[0]+" ")<0?2:1;
 for(i=0;i<X.length;i++)if(gx[i]>1&&X[i].length>=3&&FDWEAK.indexOf(" "+X[i]+" ")<0)return 1;
 return 0;}
var FDPC={};
function fdPhr(q,i){var a=q[1][i][0],k=q[0]+"|"+a;if(FDPC[k])return FDPC[k];var by=(FDALTQ[q[0]]||{})[a],s=[a].concat(a.split(/ أو | و(?=ال)/)).concat(String(by!==undefined?by:FDALT[a]||"").split("|"));
 return FDPC[k]=s.map(function(x){var w=fdWords(x);w.lo=x.charAt(0)==="~";return w;}).filter(function(w){return w.length;});}
/* k: yes تُحسب، near قريبة والمقدم يحكم، dup مكشوفة من قبل، no ليست في القائمة */
function fdMatch(w){var f=G.fd,q=FEUD[f.cur],X=fdWords(w),b=[],lx=-1;if(!q||!X.length)return {k:"no",i:-1};
 q[1].forEach(function(a,i){var g=0,d=9;fdPhr(q,i).forEach(function(A){var c=fdCmp(X,A),z=Math.abs(A.length-X.length);if(A.lo&&c>1){if(c>2&&(lx<0||f.rev[lx]))lx=i;c=c>2?1.5:1;}if(c>g||(c===g&&z<d)){g=c;d=z;}});if(g)b.push({i:i,g:g,d:d,o:f.rev[i]?1:0});});
 b.sort(function(x,y){return y.g-x.g||x.d-y.d||x.o-y.o||x.i-y.i;});var t=b[0];if(!t)return {k:"no",i:-1};
 if(lx>=0&&t.g<3)return {k:f.rev[lx]?"dup":"near",i:lx};
 if(t.g>=2)return {k:t.o?"dup":"yes",i:t.i};
 var h=b.filter(function(x){return !x.o;})[0];return h?{k:"near",i:h.i}:{k:"dup",i:t.i};}
/* ---- القوانين ---- */
function fdBankAll(){var f=G.fd;return FEUD[f.cur][1].every(function(_,i){return f.rev[i];});}
/* نسخة من الجولة قبل الخطأ، عشان المقدم يقدر يحسبها إذا كانت صحيحة */
function fdSnap(){var f=G.fd;return JSON.stringify({st:f.st,tn:f.tn,strikes:f.strikes,tr:f.tr,rev:f.rev,fa:f.fa,who:f.who,wn:f.wn});}
function fdTurn(){var f=G.fd,m=fdPh()?fdMem(f.tn):[],l=(f.mi||{})[f.tn],k=-1,x;f.st="turn";f.sq++;f.q=null;f.at=Date.now();f.who="";f.wn="";if(!m.length)return;
 m.forEach(function(y,i){if(y.c<=l)k=i;});x=m[(k+1)%m.length];f.mi=f.mi||{};f.mi[f.tn]=x.c;f.who=x.c;f.wn=x.n;}
function fdPlay(t){var f=G.fd;f.tn=t;f.strikes=0;f.tr={};f.ls=null;if(fdBankAll())fdPay(t);else fdTurn();}
function fdPick(){var f=G.fd;f.tn=f.fa.t;f.tr={};f.st="pick";f.sq++;f.q=null;if(fdBankAll())fdPay(f.tn);}
function fdPay(t){var f=G.fd,b=fdBank();f.st="end";f.q=null;if(b>0&&G.teams[t]){addPts(t,b);f.paid=t;fxSet("conf");}fdShow();}
function fdLeftT(){var f=G.fd;return fdAll().filter(fdMay);}
function fdClose(){var f=G.fd;if(f.st==="chance"&&f.fa)fdPick();else if(f.st==="steal")fdPay(f.tn);}
function fdHit(i,t,w,by){var f=G.fd;L.fdPk=null;L.fdFx=null;f.q=null;if(f.rev[i]||f.paid!=null||!G.teams[t]||(f.tie&&(i||f.st!=="tie")))return;f.rev[i]=1;f.ls={t:t,w:w||"",by:by||"",ok:1,i:i};if(by)psAdd(by,"c");
 if(f.tie){fdPay(t);return;}
 if(f.st==="face"||f.st==="chance"){if(!f.fa||i<f.fa.i)f.fa={t:t,i:i};f.tr[t]=1;
  if(f.st==="face"){f.st="chance";f.sq++;}if(i===0||!fdLeftT().length)fdPick();}
 else if(f.st==="steal")fdPay(t);
 else if(f.st==="turn"){if(fdBankAll())fdPay(f.tn);else fdTurn();}}
function fdMiss(t,w,by,x){var f=G.fd,pv=fdSnap();f.q=null;if(f.paid!=null)return;
 if(f.st==="face"||f.st==="tie"){if(w)f.rj.push(smKey(w));return;}
 f.ls={t:t,w:w||"",by:by||"",ok:0,x:x||"",pv:pv};
 if(f.st==="turn"){f.strikes++;fxSet("shake");if(f.strikes>=3){f.st="steal";f.tr={};f.sq++;f.who="";f.wn="";}else fdTurn();}
 else{f.tr[t]=1;if(!fdLeftT().length)fdClose();}}
/* المقدم يقول الإجابة صحيحة: ترجع الجولة لما قبل الخطأ، ويختار الإجابة من اللوحة */
function fdFix(){var f=G.fd,s=f.ls;if(!s||!s.pv)return false;if(f.paid!=null){addPts(f.paid,-fdBank());f.paid=null;}var o=JSON.parse(s.pv);Object.keys(o).forEach(function(k){f[k]=o[k];});f.ls=null;fdRid();L.fdFx={t:s.t,w:s.w,by:s.by,r:f.rid};return true;}
/* المقدم يضغط على إجابة في اللوحة */
function fdTap(i){var f=G.fd,x=L.fdFx&&L.fdFx.r===f.rid?L.fdFx:null,q=f.q;if(f.rev[i]||f.paid!=null||(f.tie&&i))return true;
 if(f.st==="end"){f.rev[i]=1;return true;}
 if(x){fdHit(i,x.t,x.w,x.by);return true;}
 if(q){fdHit(i,q.t,q.w,q.by);return true;}
 if(f.st==="pick")return true;
 if(f.st==="turn"){fdHit(i,f.tn);return true;}
 var l=fdLeftT();if(l.length===1){fdHit(i,l[0]);return true;}L.fdPk=i;render();return "local";}
/* ---- جهاز المقدم يحكم على اللي وصل من الجوالات ---- */
function fdHost(){return G.v==="fd"&&L.mode!=="player"&&CANEDIT!==false&&!WATCH&&!DAILYP&&fdPh()&&G.fd.rid&&G.fd.cur>=0&&(!window.WSHIM||!!WSHIM.key);}
function fdSee(k,at){var s=FDSEE[k];if(!s){if(++FDSN>400){FDSEE={};FDSN=1;}s=FDSEE[k]={at:at||Date.now(),t0:Date.now()};}return s;}
/* اللي وصل بهذا الرمز، بترتيب الوصول. حضور الجوال يتجدد مع كل حركة، فنثبّت وقت أول مرة شفناه */
function fdIn(){return ansPeers("fdr",fdTok()).map(function(p){var r=p.presence,k=pid(p)+":"+r.fdn,s=fdSee(k,p.updatedAt);return {k:k,c:pid(p),t:r.team,by:pname(p),w:smClean(r.fda),ch:r.fdc,at:s.at,t0:s.t0};}).filter(function(x){return fdMay(x.t)&&fdRepOk(x.t,x.c);}).sort(function(a,b){return a.at-b.at;});}
function fdDone(fn){var q=G.fd.q,P;G.fd.q=null;P=JSON.stringify(G);G.fd.q=q;fn(q);undoPush(P,null);try{tmTouch();}catch(_){}commit();render();}
function fdScan(){clearTimeout(FDT);FDT=0;if(!fdHost())return;var f=G.fd,now=Date.now(),late=REMOTE?1800:0,q=f.q,l,x=null,m,n,op=f.st==="face"||f.st==="tie",wait=function(ms){FDT=setTimeout(fdScan,Math.max(30,ms));};
 if(f.paid!=null||f.st==="end")return;
 /* أسرة دخلت جوالاتها بعد بداية السؤال: لها ممثل من الحين */
 if(fdRepS()&&f.rp&&!q){m=0;G.teams.forEach(function(_,t){var y=fdMem(t);if(y.length&&!f.rp[t]){fdRepN(t,y);m=1;}});if(m){commit();render();return;}}
 if(q&&q.k==="in"){n=FDSHOW+late-(now-fdSee("in"+q.id).t0);if(n>0)return wait(n);fdDone(function(z){if(z.ok)fdHit(z.i,z.t,z.w,z.by);else fdMiss(z.t,z.w,z.by);});return;}
 if(q&&!op)return;/* قريبة من إجابة، والمقدم يحكم */
 l=fdIn();
 if(f.st==="pick"){l=l.filter(function(y){return typeof y.ch==="number";});if(l.length){if((n=late-(now-l[0].t0))>0)return wait(n);fdDone(function(){fdPlay(l[0].ch>=0&&G.teams[l[0].ch]?l[0].ch:f.tn);});}return;}
 l=l.filter(function(y){if(!y.w||typeof y.ch==="number")return false;y.m=fdMatch(y.w);if(f.tie&&y.m.i)return false;return y.m.k!=="dup"&&f.rj.indexOf(smKey(y.w))<0;});
 if(op){x=l.filter(function(y){return y.m.k==="yes";})[0]||(q?null:l.filter(function(y){return y.m.k==="near";})[0]);}else x=l[0];
 if(x){if((n=late-(now-x.t0))>0)return wait(n);m=x.m;f.q={id:x.k+":"+fdTok(),t:x.t,w:x.w,by:x.by,i:m.i,ok:m.k==="yes"?1:0,k:m.k==="near"?"near":"in"};try{tmTouch();}catch(_){}commit();render();return;}
 /* خلص الوقت: خطأ على صاحب الدور، أو تنتهي فرصة الخصم. وفي المواجهة يتقدم ممثلون غيرهم، لين يمرّ الدور على أكبر أسرة */
 if(!q&&genActive()&&(f.st!=="turn"||fdMem(f.tn).length)){n=Math.round(tmGet("feud")*(G.tmul||1))*1000-(hnow()-(G.tmat||0));if(n>0)return wait(n+40);
  if((n=FDGR+late-(now-fdSee("t"+fdTok()).t0))>0)return wait(n);/* اللي أرسل بآخر ثانية يلحق */
  if(op){l=fdAll().filter(fdMay).map(function(t){return [t,fdMem(t)];}).filter(function(y){return y[1].length;});m=Math.max.apply(null,[0].concat(l.map(function(y){return y[1].length;})));if((f.rx||0)+1<m){f.rx=(f.rx||0)+1;f.sq++;f.rl=f.rl||{};f.rp=f.rp||{};l.forEach(function(y){fdRepN(y[0],y[1]);});try{tmTouch();}catch(_){}commit();render();}return;}
  fdDone(function(){if(f.st==="turn")fdMiss(f.tn,"","","وقت");else fdClose();});}}
/* ---- شاشة المقدم ---- */
function fdModes(){fdShare();var f=G.fd,m=ROOM||f.ph!==1?f.ph||0:0;return '<div class="fdmode" role="group" aria-label="طريقة الإجابة">'+[[0,"🗣️","بالكلام"],[2,"🎙️","بالكلام مع الأدوار"],[1,"📱","من الجوال"]].map(function(x){return '<button class="'+(m===x[0]?'on':'')+'" aria-pressed="'+(m===x[0])+'" data-a="fdmode" data-v="'+x[0]+'"><span>'+x[1]+'</span>'+x[2]+'</button>';}).join('')+'</div>';}
function fdTm(t){return '<bdi>'+esc(tname(t))+'</bdi>';}
function fdRank(i){return i===0?'المركز الأول':'المركز '+(ORDW[i]||ar(i+1));}
function fdBan(t,big,sm){return '<div class="fdban" style="--c:'+(t>=0?COL[t%8]:'var(--pnk)')+'">'+(t>=0?emb(t):'')+'<div><b>'+big+'</b>'+(sm?'<small>'+sm+'</small>':'')+'</div></div>';}
function fdWho(x){return x.by?esc(x.by)+' · '+fdTm(x.t):fdTm(x.t);}
function fdLast(){var f=G.fd,q=f.q,s=f.ls,x=L.fdFx&&L.fdFx.r===f.rid?L.fdFx:null;
 if(x)return '<div class="fdsay wait"><span>'+(x.w?'«'+esc(x.w)+'»':'إجابة '+fdTm(x.t))+'</span><small>اضغط في اللوحة على الإجابة التي يقصدونها</small></div>';
 if(q&&q.k==="in")return '<div class="fdsay in"><small>'+fdWho(q)+'</small><span>'+esc(q.w)+'<i>…</i></span></div>';
 if(q)return '<div class="fdsay wait"><small>'+fdWho(q)+'</small><span>'+esc(q.w)+'</span><small>'+(L.presenter?'قريبة من «'+esc(FEUD[f.cur][1][q.i][0])+'». تُحسب؟':'قريبة من إجابة في القائمة، والمقدم يحكم')+'</small></div><div class="sjacts gact"><button class="g" data-a="fdy">✓ تُحسب</button><button data-a="fdz">✗ لا تُحسب</button></div>';
 if(!s)return '';
 return '<div class="fdsay '+(s.ok?'ok':'no')+'"><small>'+fdWho(s)+'</small><span>'+(s.ok?'✓ '+esc(FEUD[f.cur][1][s.i][0]):'✗ '+(s.w?esc(s.w):s.x?'انتهى الوقت':'خطأ'))+'</span>'+(!s.ok&&s.pv&&f.st!=="end"?'<button class="sm" data-a="fdfix">احسبها صحيحة</button>':'')+'</div>';}
function fdChips(){var f=G.fd,ph=fdPh();return '<div class="fdchips'+(G.teams.length===2?' two':'')+'">'+fdAll().filter(function(t){return f.st!=="steal"||t!==f.tn;}).map(function(t){var tr=f.tr[t],win=f.st==="chance"&&f.fa&&f.fa.t===t;return '<span class="fdchip'+(tr?' off':'')+(win?' fdhi':'')+'" style="--c:'+COL[t%8]+'">'+emb(t)+'<bdi>'+esc(tname(t).replace(/^أسرة /,''))+'</bdi><i>'+(win?fdRank(f.fa.i):tr?'أجابت':ph?(f.st==="chance"&&fdRep(t)&&fdRep(t).n?esc(fdRep(t).n):fdMem(t).length?'⏳':'📵'):'')+'</i>'+(tr?'':'<button class="sm" data-a="fdno" data-v="'+t+'" title="أجابت '+esc(tname(t))+' إجابة خاطئة" aria-label="أجابت '+esc(tname(t))+' إجابة خاطئة">✗</button>')+'</span>';}).join('')+'</div>';}
/* من يواجه من: اسم ممثل كل أسرة، وزر يغيّره إذا كان فيها غيره */
function fdVs(l){return '<div class="fdchips fdvs">'+l.map(function(t){var x=fdRep(t),m=fdMem(t).length;return '<span class="fdchip" style="--c:'+COL[t%8]+'">'+emb(t)+'<span><b>'+(x&&x.n?esc(x.n):m?'أي واحد منهم':'لا يوجد جوال')+'</b><small><bdi>'+esc(tname(t).replace(/^أسرة /,''))+'</bdi></small></span>'+(m>1?'<button class="sm" data-a="fdrp" data-v="'+t+'" title="ممثل آخر" aria-label="ممثل آخر من '+esc(tname(t))+'">🔄</button>':'')+'</span>';}).join('')+'</div>';}
function fdPanel(){var f=G.fd,ph=fdPh(),n=G.teams.length,tn=f.tn,h='',two=n===2,op=two?fdTm(1-Math.max(0,tn)):'';
 if(f.tie)return fdTieP();
 if(!f.rid)return '';
 if(f.st==="end"){var b=fdBank();h=fdLast()+(b?'<p class="muted">أعطِ رصيد الجولة لـ:</p><div class="sjacts gaws">'+G.teams.map(function(_,i){return awB(i,'data-a="fdg" data-v="'+i+'"','+'+ar(b));}).join('')+'</div>':'')+fdNxB();return h;}
 if(f.st==="face"){var c=players().length;h+=fdBan(-1,'المواجهة',ph?(G.indiv?'اكتبوا من جوالاتكم. أول إجابة من القائمة تفتح السؤال':f.rx?'لم يعرفها من قبلهم، والآن ممثلون غيرهم':'ممثل كل أسرة يكتب، وأول إجابة من القائمة تفتح السؤال'):(G.indiv?'':'يتقدم واحد من كل أسرة. ')+'أول من يجيب من القائمة يفتح السؤال')+(ph?'':bzStrip())+fdLast()+(ph?(c&&!G.indiv?fdVs(fdAll()):c?'<p class="fdnote">📱 '+(c===1?'جوال واحد متصل':c===2?'جوالان متصلان':ar(c)+(c<=10?' جوالات متصلة':' جوالًا متصلًا'))+'</p>':'<p class="fdnote">لا يوجد جوال متصل بعد</p><div class="sjacts gact"><button class="g" data-a="share">📲 رمز دخول الجوالات</button></div>'):'');}
 else if(f.st==="chance")h+=fdBan(f.fa.t,'إجابة '+fdTm(f.fa.t)+' في '+fdRank(f.fa.i),'للخصم فرصة واحدة: من يأتي بإجابة أعلى يختار')+fdLast()+fdChips();
 else if(f.st==="pick")h+=fdBan(tn,fdTm(tn)+' تختار','صاحبة أعلى إجابة: تأخذ السؤال أو تعطيه الخصم'.replace('صاحبة أعلى إجابة',TV('صاحب أعلى إجابة','صاحبة أعلى إجابة')).replace('تأخذ',TV('يأخذ','تأخذ')).replace('تعطيه',TV('يعطيه','تعطيه')))+fdLast()+'<div class="sjacts gact"><button class="g" data-a="fdgo" data-v="'+tn+'">✋ '+TV('يأخذ','تأخذ')+' السؤال</button>'+(two?'<button data-a="fdgo" data-v="'+(1-tn)+'">👉 '+TV('يعطيه','تعطيه')+' الخصم</button>':'')+'</div>'+(two?'':'<p class="muted">أو '+TV('يعطيه','تعطيه')+' لـ:</p><div class="sjacts gaws">'+fdAll().filter(function(t){return t!==tn;}).map(function(t){return awB(t,'data-a="fdgo" data-v="'+t+'"','');}).join('')+'</div>');
 else if(f.st==="turn"){var m=ph?fdMem(tn):[],w=m.filter(function(x){return x.c===f.who;})[0];
  h+=fdBan(tn,'الدور على '+fdTm(tn),ph?(w?'يكتب الآن: '+(esc(w.n)||'صاحب الدور'):m.length?'يكتب أي جوال من '+TV('جواله','الأسرة'):'لا يوجد جوال متصل: أجيبوا بالكلام، والمقدم يضغط على الإجابة'):'يجيبون واحدًا واحدًا، والمقدم يضغط على الإجابة')+fdLast();
  h+='<div class="sjacts gact"><button data-a="fdx">❌ خطأ</button>'+(m.length>1?'<button data-a="fdskip">⏭️ يكتب غيره</button>':'')+'</div>';}
 else if(f.st==="steal")h+=fdBan(tn,'ثلاثة أخطاء على '+fdTm(tn),(two?'فرصة '+op:'فرصة باقي '+TWS())+': إجابة واحدة صحيحة تأخذ الرصيد')+fdLast()+fdChips();
 h+='<div class="sjacts gact">'+(f.st==="chance"||f.st==="steal"?'<button data-a="fdcl">'+(f.st==="chance"?'⏭️ انتهت الفرصة':'⏭️ لم يعرفوها، يبقى الرصيد مع '+fdTm(tn))+'</button>':'')+'<button data-a="fdall">👁️ اكشف الباقي</button><button data-a="fdn">سؤال آخر ⬅️</button></div>';
 h+='<div class="top fdml" style="justify-content:center;align-items:center"><span class="muted">مضاعفة النقاط:</span>'+[1,2,3].map(function(k){return '<button class="sm'+(f.mult===k?' g':'')+'" data-a="fdm" data-v="'+k+'">×'+ar(k)+'</button>';}).join('')+'</div>';
 return h;}
function fdPkOv(){var i=L.fdPk,f=G.fd;if(i==null||L.tv||!(fdOn()||f.tie)||f.rev[i]||f.st==="end")return '';return '<div class="ov" data-a="fdpkx"><div class="sheet" data-stop="1"><div class="top"><h2 style="margin:0">من أجاب؟</h2><div class="sp"></div><button class="sm" data-a="fdpkx">إلغاء</button></div>'+fdLeftT().map(function(t){return awB(t,'data-a="fdpk" data-v="'+t+'"','');}).join('')+'</div></div>';}
/* ---- جوال اللاعب ---- */
function fdMeC(){var c=myCid();if(ROOM)ROOM.peers().forEach(function(p){if(p.isMe&&!(p.presence||{}).cid&&!L.fdCid){L.fdCid=1;ROOM.presence({cid:c}).catch(function(){});}});return c;}
function fdMsgP(x){return '<p class="smmsg">'+x+'</p>';}
function fdInput(t1,t2,btn){var f=G.fd,k=fdTok(),d=L.fdD&&L.fdD.r===f.cur?L.fdD.w:"",m=L.fdM&&L.fdM.k===k?L.fdM.x:"",hold=(L.fdH||0)-Date.now();if(hold>0){clearTimeout(L.fdHT);L.fdHT=setTimeout(render,hold+40);}
 return '<div class="card fdin"><h2>'+t1+'</h2>'+(t2?'<p class="muted">'+t2+'</p>':'')+'<input data-keep="1" data-fdin="1" maxlength="32" autocomplete="off" enterkeyhint="send" class="smin" placeholder="اكتب الإجابة هنا" value="'+esc(d)+'">'+(m?fdMsgP(m):'')+'<button class="g" style="width:100%;padding:14px" data-a="fdsend"'+(hold>0?' disabled':'')+'>'+(hold>0?'لحظة…':btn||'أرسل ✓')+'</button></div>';}
function fdCard(e,t1,t2){return '<div class="card fdwait"><span>'+e+'</span><h2>'+t1+'</h2>'+(t2?'<p class="muted">'+t2+'</p>':'')+'</div>';}
/* فوق شاشة الجوال: اسم الأسرة في سطر، عشان خانة الكتابة تطلع بدون نزول. بطاقة الأسرة الكاملة تنزل تحت */
function fdMeBar(){var t=L.myTeam;return '<div class="fdme" style="--c:'+COL[t%8]+'">'+emb(t)+'<b>'+esc(tname(t))+'</b><span>'+ar(G.teams[t].s||0)+'</span></div>';}
function vPlayerFD(){var f=G.fd,q=FEUD[f.cur],t=L.myTeam,k=fdTok(),me=fdMeC(),S=L.fdS&&L.fdS.k===k?L.fdS:null,x='',hd='<div class="card pvq fdq">'+fdRnd()+'<h2>'+q[0]+'</h2>'+(f.tie?'':'<p>'+(f.strikes?'<b class="fdx">'+'❌'.repeat(f.strikes)+'</b> ':'')+'رصيد الجولة: <b>'+ar(fdBank())+'</b></p>')+'</div>';
 if(f.fin)return fdFinP();
 /* أرسل بنفس لحظة خصمه أو زميله وما لحق: كلمته تبقى مكتوبة ويرسلها إذا جاء دوره */
 if(L.fdS&&!S){var o=L.fdS;L.fdS=null;if(!o.c&&o.r===f.cur&&f.paid==null&&!(f.ls&&f.ls.t===t&&f.ls.w===o.w)&&f.rj.indexOf(smKey(o.w))<0){L.fdD={r:f.cur,w:o.w};L.fdM={k:k,x:'سبقك غيرك. أرسلها الآن أو غيّرها'};}}
 if(S&&Date.now()-S.at<7000){clearTimeout(L.fdST);L.fdST=setTimeout(render,7050-(Date.now()-S.at));}else if(S&&!(f.q&&f.q.t===t))S=null;
 if(S&&f.rj.indexOf(smKey(S.w))>=0){S=null;L.fdM={k:k,x:'لم يحسبها المقدم، اكتب غيرها'};}
 var my=f.q&&f.q.t===t&&f.st!=="face"&&f.st!=="tie"?f.q:null;
 if(f.paid!=null&&f.tie)x=fdCard(f.paid===t?'🏆':'🏁',f.paid===t?TV('حسمت التعادل','أسرتكم حسمت التعادل'):fdTm(f.paid)+TV(' حسم',' حسمت')+' التعادل','شاهد الشاشة');
 else if(f.paid!=null)x=fdCard(f.paid===t?'🏆':'🏁',f.paid===t?(G.indiv?'أخذت رصيد الجولة':'أسرتكم أخذت رصيد الجولة'):fdTm(f.paid)+TV(' أخذ',' أخذت')+' رصيد الجولة','+'+ar(fdBank())+' · انتظر السؤال التالي');
 else if(f.st==="end")x=fdCard('🏁','انتهت الجولة','انتظر السؤال التالي');
 else if(my||S)x=fdCard(my&&my.k==="near"?'⚖️':'📨','«'+esc((my||S).w)+'»',(my&&my.k==="near")||(S&&S.n)?'قريبة من إجابة في القائمة، والمقدم يحكم':'وصلت. شاهد الشاشة');
 else if(fdRepS()&&fdMay(t)&&!fdRepOk(t,me))x=fdCard('🙋','يمثّلكم الآن: '+(esc(fdRep(t).n)||'واحد من أسرتكم'),f.st==="chance"?'إجابة '+fdTm(f.fa.t)+' في '+fdRank(f.fa.i)+'، ولممثلكم إجابة واحدة':'كل جولة يمثّلكم واحد في المواجهة');
 else if(f.st==="tie")x=fdMay(t)?fdInput('سؤال التعادل','لا تُحسب إلا إجابة المركز الأول، وأول من يكتبها يفوز'):fdCard('👀','سؤال التعادل','بين '+fdNames(f.tie));
 else if(f.st==="face")x=fdInput(fdRep(t)&&fdMem(t).length>1?'أنت تمثّل أسرتك في المواجهة':'المواجهة',TV('أول إجابة من القائمة تفتح السؤال','أول إجابة من القائمة تفتح السؤال لأسرتها'));
 else if(f.st==="chance")x=fdMay(t)?fdInput('هاتوا إجابة أعلى'.replace('هاتوا',TV('هات','هاتوا')),'إجابة '+fdTm(f.fa.t)+' في '+fdRank(f.fa.i)+'. لكم إجابة واحدة، والأعلى يختار'.replace('لكم',TV('لك','لكم'))):fdCard('⏳',f.fa.t===t?TV('إجابتك','إجابتكم')+' في '+fdRank(f.fa.i):TV('أجبت','أجابت أسرتك'),'ننتظر الخصم');
 else if(f.st==="pick"){if(t!==f.tn)x=fdCard('⏳',fdTm(f.tn)+TV(' يختار',' تختار'),'يأخذ السؤال أو يعطيه الخصم'.replace(/يأخذ/,TV('يأخذ','تأخذ')).replace('يعطيه',TV('يعطيه','تعطيه')));
  else x='<div class="card fdin"><h2>🏅 '+TV('إجابتك','إجابتكم')+' هي الأعلى</h2><p class="muted">'+TV('خذ السؤال وأكمل القائمة، أو أعطه الخصم','خذوا السؤال وأكملوا القائمة، أو أعطوه الخصم')+'</p><button class="g" style="width:100%;padding:14px;margin-bottom:8px" data-a="fdch" data-v="-1">✋ '+TV('آخذ السؤال','نأخذ السؤال')+'</button>'+fdAll().filter(function(j){return j!==t;}).slice(0,12).map(function(j){return '<button class="fdgive" style="--c:'+COL[j%8]+'" data-a="fdch" data-v="'+j+'">👉 '+TV('أعطيه','نعطيه')+' '+fdTm(j)+'</button>';}).join('')+'</div>';}
 else if(f.st==="turn"){if(t!==f.tn)x=fdCard('👀','الدور على '+fdTm(f.tn),TV('استعد','استعدوا')+': بعد ثلاثة أخطاء تأتي '+TV('فرصتك','فرصتكم'));
  else{var on=ROOM&&ROOM.peers().some(function(p){return pid(p)===f.who||(p.isMe&&me===f.who);}),lf=fdMine()*1000-(hnow()-(f.at||0));
   if(f.who&&f.who!==me&&on&&lf>0){clearTimeout(L.fdOT);L.fdOT=setTimeout(render,lf+60);x=fdCard('🤝','يكتب الآن: '+(esc(f.wn)||'واحد من أسرتك'),'إذا تأخر '+ar(fdMine())+' ثانية تقدر تكتب مكانه');}
   else x=fdInput(f.who===me||!f.who?'دورك، اكتب إجابة واحدة':'اكتب مكان '+(esc(f.wn)||'صاحب الدور'),TV('','بعدك يأتي دور غيرك من أسرتك'));}}
 else if(f.st==="steal")x=t===f.tn?fdCard('😮','ثلاثة أخطاء','الفرصة الآن للخصم. إذا أخطأ فالرصيد '+TV('لك','لكم')):fdMay(t)?fdInput(TV('فرصتك','فرصتكم'),TV('إجابة واحدة صحيحة تأخذ الرصيد','تشاوروا أولًا: أول إجابة تُرسل من أسرتكم هي التي تُحسب')):fdCard('⏳',TV('أجبت','أجابت أسرتك'),'ننتظر الباقين');
 var h=hd+x+'<div class="card pvq fdlist"><div class="pvlist">';q[1].forEach(function(a,i){if(f.tie&&i)return;var o=f.rev[i];h+='<div class="pvli'+(o?' on':'')+'"><span class="no">'+ar(i+1)+'</span><span class="a">'+(o?'<b>'+a[0]+'</b>':'<span class="muted">؟</span>')+'</span><span class="p">'+(o?ar(a[1]):'')+'</span></div>';});
 return h+'</div></div>';}
function fdPost(o,ok){if(!ROOM)return;o.cid=myCid();o.team=L.myTeam;o.fdr=fdTok();o.fdn=Date.now().toString(36);o.name=L.pname||null;var bad=function(){L.fdS=null;L.fdM={k:o.fdr,x:"لم تصل. تأكد من الإنترنت وأرسلها مرة ثانية"};render();};
 try{sent(ROOM.presence(o)).then(function(){},bad);}catch(_){bad();}if(navigator.vibrate)try{navigator.vibrate(40);}catch(_){}}
function fdSend(){var e=document.querySelector("[data-fdin]"),w=smClean(e&&e.value),f=G.fd,k=fdTok(),m,say=function(x){L.fdM={k:k,x:x};L.fdD=null;if(e)e.value="";render();var n=document.querySelector("[data-fdin]");if(n)try{n.focus({preventScroll:true});}catch(_){}};
 if(!fdMay(L.myTeam)||f.st==="pick"||!fdRepOk(L.myTeam,myCid())||(L.fdH||0)>Date.now()){render();return;}
 if(!smKey(w)){L.fdM={k:k,x:"اكتب كلمة أولًا"};render();return;}
 m=fdMatch(w);if(m.k==="dup"){say("هذه الإجابة مكشوفة في اللوحة، اكتب غيرها");return;}
 if((f.st==="face"||f.tie)&&f.rj.indexOf(smKey(w))>=0){say("لم يحسبها المقدم، اكتب غيرها");return;}
 if(f.tie&&m.i){L.fdH=Date.now()+2000;say("«"+esc(w)+"» ليست المركز الأول، اكتب غيرها");return;}
 if(f.st==="face"&&m.k==="no"){L.fdH=Date.now()+2000;say("«"+esc(w)+"» ليست في القائمة، اكتب غيرها");return;}
 L.fdM=null;L.fdD=null;L.fdS={k:k,r:f.cur,w:w,at:Date.now(),n:m.k==="near"&&(f.st==="face"||!!f.tie)};fdPost({fda:w,fdc:null});render();}
/* ---- الأزرار ---- */
function fdRoom(){if(window.WOFFILE||!window.WSNEW||navigator.onLine===false){toast("الإجابة من الجوال تحتاج الإنترنت. افتح الموقع وأنت متصل");return;}
 WSNEW().then(function(hs){var c=(hs.match(/r=([A-Z0-9]+)/)||[])[1];G.fd.ph=1;fdNew();G.bz.open=false;try{localStorage.setItem(BR.hub+BR.id+"_"+c,JSON.stringify({G:G,myTeam:-1}));localStorage.setItem(BR.sp+"fdsh",c);}catch(_){}location.hash=hs;location.reload();},function(){toast("متصفحك لا يدعم الغرف، جرّب متصفحًا آخر");});}
var FDSH=0;function fdShare(){if(FDSH)return;FDSH=1;try{var c=localStorage.getItem(BR.sp+"fdsh");if(!c)return;localStorage.removeItem(BR.sp+"fdsh");if(window.WSHIM&&WSHIM.room===c&&WSHIM.key)L.share=true;}catch(_){}}
function fdAct(a,el,v,t){var f=G.fd;
 if(a==="fdsend"){fdSend();return "local";}
 if(a==="fdch"){if(f.st==="pick"&&L.myTeam===f.tn){L.fdS={k:fdTok(),w:v<0?TV("آخذ السؤال","نأخذ السؤال"):TV("أعطيه ","نعطيه ")+tname(v),at:Date.now(),c:1};fdPost({fda:null,fdc:v});render();}return "local";}
 if(L.mode==="player")return "local";
 if(a==="fdmode"){if(v===1&&!ROOM){fdRoom();return "local";}if((f.ph||0)===v)return "local";f.ph=v;if(f.tie)f.q=null;f.qon=false;if(v===1)G.bz.open=false;if(v&&f.paid==null)fdNew();return true;}
 if(a==="fdnew"){fdNew4();return true;}
 if(a==="fdtw"){if(f.tie&&f.tie.indexOf(v)>=0)fdHit(0,v,f.q&&f.q.t===v?f.q.w:"",f.q&&f.q.t===v?f.q.by:"");return true;}
 if(!fdOn()&&!f.tie)return false;
 if(a==="fdrv")return fdTap(v);
 if(a==="fdpk"){fdHit(L.fdPk,v);return true;}
 if(a==="fdpkx"){L.fdPk=null;render();return "local";}
 if(a==="fdy"){if(f.q&&f.q.k==="near")fdHit(f.q.i,f.q.t,f.q.w,f.q.by);return true;}
 if(a==="fdz"){if(f.q&&f.q.k==="near")fdMiss(f.q.t,f.q.w,f.q.by);return true;}
 if(a==="fdx"){if(f.st==="turn")fdMiss(f.tn);return true;}
 if(a==="fdno"){if(fdMay(v)&&(f.st==="chance"||f.st==="steal"))fdMiss(v);return true;}
 if(a==="fdgo"){if(f.st==="pick")fdPlay(v);return true;}
 if(a==="fdrp"){var rm=fdMem(v);if(fdRepS()&&rm.length>1&&f.rp){f.rl=f.rl||{};fdRepN(v,rm);}return true;}
 if(a==="fdskip"){if(f.st==="turn")fdTurn();return true;}
 if(a==="fdcl"){fdClose();return true;}
 if(a==="fdfix")return fdFix()||"local";
 if(a==="fdall"){f.q=null;fdShow();f.st="end";return true;}
 if(a==="fdg"){if(f.paid==null&&fdBank()>0)fdPay(v);return true;}
 return false;}
document.addEventListener("input",function(e){var d=e.target&&e.target.dataset;if(d&&d.fdin)L.fdD={r:G.fd.cur,w:e.target.value};});
document.addEventListener("keydown",function(e){if(e.key!=="Enter"||!e.target||!e.target.dataset||!e.target.dataset.fdin)return;e.preventDefault();var b=document.querySelector('[data-a="fdsend"]');if(b&&!b.disabled)b.click();});
