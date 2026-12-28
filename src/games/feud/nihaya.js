/* ===== نهاية فيود: أربع جولات، ثم سؤال التعادل إذا تعادلت الصدارة =====
   G.fd.n كم جولة انتهت، G.fd.tie الأسر المتعادلة وقت سؤال التعادل، G.fd.fin انتهت اللعبة.
   الجولة تُحسب إذا أخذت أسرة رصيدها، وغير ذلك تُعاد بسؤال آخر. النتيجة من نقاط اللعبة نفسها، فتعديل المقدم بيده يدخل فيها */
var FDM=[1,1,2,3],FDN=FDM.length,FDH4="اللعبة أربع جولات: نقاط الثالثة مضاعفة، ونقاط الرابعة ثلاثة أضعاف. وإذا تعادلت الصدارة يحسمها سؤال واحد.";
FDHOW[1][1].push(FDH4);FDHOW[2][1].push(FDH4);HOW.feud[1].push(FDH4);
/* أصحاب الصدارة الحين */
function fdTop(){var m=Math.max.apply(null,[0].concat(G.teams.map(function(t){return t.s||0;}))),a=[];if(m>0)G.teams.forEach(function(t,i){if((t.s||0)===m)a.push(i);});return a;}
function fdLastR(){var f=G.fd;return !!f.tie||(f.n||0)>=FDN-1;}
/* سؤال التعادل: إجابته الأولى بعيدة عن الثانية، عشان ما يختلف عليها أحد */
function fdTieQ(){var d=G.fd.deck,k=d.length-1,j=k;while(j>=0){var a=FEUD[d[j]][1];if(a[0][1]-a[1][1]>=12)return d.splice(j,1)[0];j--;}return d.splice(k,1)[0];}
/* زر «التالي»: سؤال آخر لنفس الجولة، أو الجولة التالية، أو سؤال التعادل، أو الفائز */
function fdStep(){var f=G.fd,w;if(f.fin)return;if(f.paid==null){fdNext();return;}
 if(!f.tie){f.n=(f.n||0)+1;f.mult=FDM[f.n]||1;}
 if(f.n<FDN){f.tie=null;fdNext();return;}
 w=fdTop();if(w.length>1){f.tie=w;f.mult=1;fdNext();return;}
 f.tie=null;if(G.grp)grpEnd();else f.fin=1;
 fxSet("conf");G.v="win";L.confirmNew=false;L.saved=false;}
function fdNxB(){return bigBtn("fdn",G.fd.paid==null?'سؤال آخر ⬅️':!fdLastR()?'الجولة التالية ⬅️':fdTop().length>1?'⚔️ سؤال التعادل':'🏁 أعلن الفائز');}
/* لعبة جديدة: النقاط من الصفر، ونقاط السهرة تبقى محسوبة */
function fdNew4(){var f=G.fd,p=G.prog,s=p&&p.steps&&p.steps[p.i],b=p&&p.base&&s&&s.g==="feud"?p.base:null;G.teams.forEach(function(t,i){if(b)b[i]=(b[i]||0)-(t.s||0);t.s=0;});f.n=0;f.fin=0;f.tie=null;f.mult=1;fdNext();}
function fdNames(l){return l.map(function(t){return fdTm(t);}).join(' و');}
/* سطر الجولة فوق السؤال، في الشاشة والجوال */
function fdRnd(){var f=G.fd,m=f.mult;if(f.tie)return '<div class="fdrnd up"><b>⚔️ سؤال التعادل</b></div>';
 return '<div class="fdrnd'+(m>1?' up':'')+'"><b>الجولة '+ar(Math.min(f.n||0,FDN-1)+1)+' من '+ar(FDN)+'</b>'+(m>1?'<em>· '+(m===2?'النقاط مضاعفة':'النقاط ثلاثة أضعاف')+'</em>':'')+'</div>';}
/* لوحة سؤال التعادل للطرق الثلاث */
function fdTieP(){var f=G.fd,ph=fdPh(),h;
 if(f.st==="end")return fdBan(-1,'لم يعرفها أحد','يبقى التعادل بين '+fdNames(f.tie))+fdNxB();
 h=fdBan(-1,'التعادل بين '+fdNames(f.tie),'لا تُحسب إلا إجابة المركز الأول، وأول من يأتي بها يفوز')+(f.ph===2?bzStrip():'')+(ph&&!G.indiv&&f.tie.some(function(t){return fdMem(t).length;})?fdVs(f.tie):'')+fdLast();
 if(ph&&!f.tie.some(function(t){return fdMem(t).length;}))h+='<p class="fdnote">لا يوجد جوال متصل من '+TV('المتعادلين','الأسر المتعادلة')+': أجيبوا بالكلام</p>';
 return h+'<p class="muted fdwh">من قال إجابة المركز الأول؟</p><div class="sjacts gaws">'+f.tie.map(function(t){return awB(t,'data-a="fdtw" data-v="'+t+'"','');}).join('')+'</div><div class="sjacts gact"><button data-a="fdall">👁️ لم يعرفها أحد</button><button data-a="fdn">سؤال آخر ⬅️</button></div>';}
/* بعد إعلان الفائز، إذا رجع المقدم للعبة */
function fdFinV(){var w=fdTop();return topbar()+'<h1>👨‍👩‍👧‍👦 '+BR.feud+'</h1><div class="win"><span>🏁 انتهت اللعبة'+(w.length?w.length>1?' بالتعادل':TV(' وفاز',' وفازت'):'')+'</span><b>'+(w.length?fdNames(w):'لم يسجّل أحد نقاطًا')+'</b>'+(w.length?'<span>'+cw(G.teams[w[0]].s,"نقطة")+'</span>':'')+'</div>'+bigBtn("fdnew","🔁 لعبة جديدة من الصفر")+'<button style="width:100%" data-a="finish">🏁 أعلن الفائز</button><div style="height:80px"></div>';}
function fdFinP(){var t=L.myTeam,w=fdTop();return fdCard(w.indexOf(t)>=0?'🏆':'🏁','انتهت اللعبة',w.indexOf(t)>=0?TV('أنت في الصدارة','أسرتكم في الصدارة'):w.length?TV('فاز ','فازت ')+fdNames(w):'');}
