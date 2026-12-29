/* ===== نهاية فيود: عدد جولات يختاره المقدم (٤ إذا ما اختار)، ثم سؤال التعادل إذا تعادلت الصدارة =====
   G.fd.n كم جولة انتهت، G.fd.tie الأسر المتعادلة وقت سؤال التعادل، G.fd.fin انتهت اللعبة.
   الجولة تُحسب إذا أخذت أسرة رصيدها، وغير ذلك تُعاد بسؤال آخر. النتيجة من نقاط اللعبة نفسها، فتعديل المقدم بيده يدخل فيها */
/* اختيار المقدم: G.fd.r عدد الجولات، G.fd.ru بلا عدد محدد، G.fd.dm المضاعفة (٠ بدون، ١ آخر جولة ×٢، ٢ آخر جولتين ×٢ ثم ×٣)، G.fd.mm غيّر مضاعفة هذه الجولة بيده */
var FDRX=20,FDRW=["","جولة واحدة","جولتان","ثلاث جولات","أربع جولات","خمس جولات","ست جولات","سبع جولات","ثماني جولات","تسع جولات","عشر جولات"];
function fdR(){var f=G.fd;return f.ru?Infinity:f.r||4;}
function fdD(){var d=G.fd.dm;return d==null?2:d;}
/* مضاعفة الجولة رقم n (تبدأ من ٠) حسب العدد والاختيار */
function fdMul(n){var N=fdR(),d=fdD(),k=N-1-n;if(N===Infinity||N<2||!d)return 1;return d===1?(k?1:2):k?(k===1?2:1):3;}
function fdHowR(){var N=fdR(),d=fdD(),t='وإذا تعادلت الصدارة يحسمها سؤال واحد.';
 if(N===Infinity)return 'الجولات بلا عدد محدد: تستمر اللعبة حتى يعلن المقدم الفائز. '+t;
 return 'اللعبة '+(FDRW[N]||ar(N)+' جولة')+(N<2||!d?'':d===1?': نقاط الجولة الأخيرة مضاعفة':N===4?': نقاط الثالثة مضاعفة، ونقاط الرابعة ثلاثة أضعاف':': نقاط الجولة قبل الأخيرة مضاعفة، ونقاط الأخيرة ثلاثة أضعاف')+'. '+t;}
FDHOW[1][1].push(fdHowR);FDHOW[2][1].push(fdHowR);HOW.feud[1].push(fdHowR);
/* أقل عدد مسموح: ما لُعب من الجولات مع الجولة الحالية */
function fdLoR(){var f=G.fd;return f.fin?1:(f.n||0)+1;}
function fdSetR(a,v){var f=G.fd,lo=fdLoR(),r=f.r||4;
 if(a==="fdd"){f.dm=v;f.mm=0;}
 else if(!v)f.ru=f.ru?0:1;
 else if(f.ru)f.ru=0;
 else r+=v;
 f.r=Math.max(lo,Math.min(FDRX,Math.max(1,r)));
 if(f.paid==null&&!f.tie&&!f.fin&&!f.mm)f.mult=fdMul(f.n||0);}
/* اختيار الجولات والمضاعفة: في صفحة الشرح قبل اللعب، وفي نافذة وقت اللعب */
function fdSet(){var f=G.fd,N=fdR(),u=N===Infinity,d=fdD(),lo=fdLoR();
 return '<div class="fdset"><div class="fdsr" role="group" aria-label="عدد الجولات"><b>عدد الجولات</b><span class="fdstp"><button data-a="fdr" data-v="-1" aria-label="أقل"'+(!u&&N<=lo?' disabled':'')+'>−</button><i aria-live="polite">'+(u?'∞':ar(N))+'</i><button data-a="fdr" data-v="1" aria-label="أكثر"'+(!u&&N>=FDRX?' disabled':'')+'>+</button></span><button class="fdo'+(u?' on':'')+'" aria-pressed="'+u+'" data-a="fdr" data-v="0">غير محدد</button></div>'+
 (u?'<p class="muted">تستمر الجولات حتى تضغط «أعلن الفائز». والمضاعفة بيدك: ×٢ أو ×٣ داخل كل جولة</p>':N<2?'':'<div class="fdsr" role="group" aria-label="مضاعفة النقاط"><b>مضاعفة النقاط</b>'+[[0,'بدون'],[1,'آخر جولة ×٢'],[2,'آخر جولتين ×٢ ثم ×٣']].map(function(x){return '<button class="fdo'+(d===x[0]?' on':'')+'" aria-pressed="'+(d===x[0])+'" data-a="fdd" data-v="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div>')+'</div>';}
function fdStB(){return '<button class="sm" data-a="fdst">⚙️ الجولات</button>';}
function fdMulR(){var f=G.fd;return '<div class="top fdml" style="justify-content:center;align-items:center"><span class="muted">مضاعفة هذه الجولة:</span>'+[1,2,3].map(function(k){return '<button class="sm'+(f.mult===k?' g':'')+'" data-a="fdm" data-v="'+k+'">×'+ar(k)+'</button>';}).join('')+fdStB()+'</div>';}
function fdSetOv(){return L.fdSt&&!L.tv&&!G.fd.tie&&!G.fd.fin?'<div class="ov" data-a="fdst"><div class="sheet" data-stop="1" role="dialog" aria-label="الجولات والمضاعفة"><div class="top"><h2 style="margin:0">⚙️ الجولات والمضاعفة</h2><div class="sp"></div><button class="sm" data-a="fdst">تم</button></div>'+fdSet()+'</div></div>':'';}
/* أصحاب الصدارة الحين */
function fdTop(){var m=Math.max.apply(null,[0].concat(G.teams.map(function(t){return t.s||0;}))),a=[];if(m>0)G.teams.forEach(function(t,i){if((t.s||0)===m)a.push(i);});return a;}
function fdLastR(){var f=G.fd;return !!f.tie||(f.n||0)>=fdR()-1;}
/* سؤال التعادل: إجابته الأولى بعيدة عن الثانية، عشان ما يختلف عليها أحد */
function fdTieQ(){var d=G.fd.deck,k=d.length-1,j=k;while(j>=0){var a=FEUD[d[j]][1];if(a[0][1]-a[1][1]>=12)return d.splice(j,1)[0];j--;}return d.splice(k,1)[0];}
/* زر «التالي»: سؤال آخر لنفس الجولة، أو الجولة التالية، أو سؤال التعادل، أو الفائز */
function fdStep(end){var f=G.fd,w;if(f.fin)return;if(f.paid==null){if(!end)fdNext();return;}
 if(!f.tie){f.n=(f.n||0)+1;f.mm=0;if(!end&&f.n<fdR()){f.mult=fdMul(f.n);fdNext();return;}}
 w=fdTop();if(w.length>1){f.tie=w;f.mult=1;fdNext();return;}
 f.tie=null;if(G.grp)grpEnd();else f.fin=1;
 fxSet("conf");G.v="win";L.confirmNew=false;L.saved=false;}
function fdNxB(){var f=G.fd,p=f.paid!=null,l=fdLastR(),e=fdTop().length>1?'⚔️ سؤال التعادل':'🏁 أعلن الفائز';return bigBtn("fdn",!p?'سؤال آخر ⬅️':!l?'الجولة التالية ⬅️':e)+(!p||f.tie?'':(f.ru?'<button style="width:100%;margin-bottom:8px" data-a="fdend">'+e+'</button>':'')+'<div class="top fdml" style="justify-content:center">'+fdStB()+'</div>');}
/* لعبة جديدة: النقاط من الصفر، ونقاط السهرة تبقى محسوبة */
function fdNew4(){var f=G.fd,p=G.prog,s=p&&p.steps&&p.steps[p.i],b=p&&p.base&&s&&s.g==="feud"?p.base:null;G.teams.forEach(function(t,i){if(b)b[i]=(b[i]||0)-(t.s||0);t.s=0;});f.n=0;f.fin=0;f.tie=null;f.mm=0;f.mult=fdMul(0);fdNext();}
function fdNames(l){return l.map(function(t){return fdTm(t);}).join(' و');}
/* سطر الجولة فوق السؤال، في الشاشة والجوال */
function fdRnd(){var f=G.fd,m=f.mult,N=fdR(),n=f.n||0;if(f.tie)return '<div class="fdrnd up"><b>⚔️ سؤال التعادل</b></div>';
 return '<div class="fdrnd'+(m>1?' up':'')+'"><b>'+(N===1?'جولة واحدة':'الجولة '+ar(Math.min(n,N-1)+1)+(N===Infinity?'':' من '+ar(N)))+'</b>'+(m>1?'<em>· '+(m===2?'النقاط مضاعفة':'النقاط ثلاثة أضعاف')+'</em>':'')+'</div>';}
/* لوحة سؤال التعادل للطرق الثلاث */
function fdTieP(){var f=G.fd,ph=fdPh(),h;
 if(f.st==="end")return fdBan(-1,'لم يعرفها أحد','يبقى التعادل بين '+fdNames(f.tie))+fdNxB();
 h=fdBan(-1,'التعادل بين '+fdNames(f.tie),'لا تُحسب إلا إجابة المركز الأول، وأول من يأتي بها يفوز')+(f.ph===2?bzStrip():'')+(ph&&!G.indiv&&f.tie.some(function(t){return fdMem(t).length;})?fdVs(f.tie):'')+fdLast();
 if(ph&&!f.tie.some(function(t){return fdMem(t).length;}))h+='<p class="fdnote">لا يوجد جوال متصل من '+TV('المتعادلين','الأسر المتعادلة')+': أجيبوا بالكلام</p>';
 return h+'<p class="muted fdwh">من قال إجابة المركز الأول؟</p><div class="sjacts gaws">'+f.tie.map(function(t){return awB(t,'data-a="fdtw" data-v="'+t+'"','');}).join('')+'</div><div class="sjacts gact"><button data-a="fdall">👁️ لم يعرفها أحد</button><button data-a="fdn">سؤال آخر ⬅️</button></div>';}
/* بعد إعلان الفائز، إذا رجع المقدم للعبة */
function fdFinV(){var w=fdTop();return topbar()+'<h1>👨‍👩‍👧‍👦 '+BR.feud+'</h1><div class="win"><span>🏁 انتهت اللعبة'+(w.length?w.length>1?' بالتعادل':TV(' وفاز',' وفازت'):'')+'</span><b>'+(w.length?fdNames(w):'لم يسجّل أحد نقاطًا')+'</b>'+(w.length?'<span>'+cw(G.teams[w[0]].s,"نقطة")+'</span>':'')+'</div>'+bigBtn("fdnew","🔁 لعبة جديدة من الصفر")+'<button style="width:100%" data-a="finish">🏁 أعلن الفائز</button><div style="height:80px"></div>';}
function fdFinP(){var t=L.myTeam,w=fdTop();return fdCard(w.indexOf(t)>=0?'🏆':'🏁','انتهت اللعبة',w.indexOf(t)>=0?TV('أنت في الصدارة','أسرتكم في الصدارة'):w.length?TV('فاز ','فازت ')+fdNames(w):'');}
