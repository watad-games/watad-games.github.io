/* مسرح الشاشات حول الألعاب (الصفحة الرئيسية، تجهيز الأسر، القوائم، السجل...): نفس ليل البر اللي في الألعاب.
   html.mst يشغّله، والشكل كله في ms.css. الألعاب ولوحة الدخول لها مسرحها فما يطلع معها */
function mstSet(h){var land=!!(window.WSHIM&&WSHIM.landing&&!L.prac);document.documentElement.classList.toggle("mst",!land&&!/<div class="(sjx|wnx|gx|pv|mj |njh )/.test(h));}
/* الشعار المجسّم وحده */
function crIm(k,id){return window.CREST&&CREST[k]?'<img'+(id?' data-cr="'+id+'"':'')+' src="'+CREST[k]+'" alt="" decoding="async" draggable="false">':icon(k,"ic emb xl");}
function crVars(c){return '--c:'+c+';--n:'+mjMix(c,.58)+';--d:'+mjMix(c,.26);}
/* الأسر ونقاطها فوق صفحة الألعاب */
function teamStrip(){var n=G.teams.length;if(!n)return '';
 return '<div class="tstrip'+(n<=8?' tsc" style="--tn:'+n+';--tm:'+(n>4?Math.ceil(n/2):n):'')+'">'+G.teams.map(function(t,i){var c=COL[i%8];return '<span style="'+crVars(c)+'">'+(n<=8?crIm(EMB[embIx(i)],"t"+i):emb(i))+'<b>'+esc(tname(i))+'</b><em>'+ar(t.s||0)+'</em></span>';}).join('')+'</div>';}
/* تجهيز الأسر: كل أسرة بطاقتها قدامك، تكتب اسمها وتغيّر شعارها ولونها عليها */
function setupCard(i,ind,rmp){var c=setupCol(i),k=EMB[emI(L.embs[i]!=null?L.embs[i]:i)],df=(ind?"اللاعب ":"الأسرة ")+ar(i+1);
 return '<div class="fmc sfm trow" style="'+crVars(c)+'"><span class="fmv">'+crIm(k,"s"+i)+'</span>'+(rmp?'':'<button class="sfe" data-a="tpick" data-k="emb" data-v="'+i+'" title="اختر الشعار" aria-label="اختر شعار '+esc((L.names[i]||"").trim()||df)+'"></button><button class="colb" data-a="tpick" data-k="col" data-v="'+i+'" title="اختر اللون" aria-label="اختر لون '+esc((L.names[i]||"").trim()||df)+'">🎨</button>')+(L.nTeams>2?'<button class="tdel" data-a="tdel" data-v="'+i+'" aria-label="احذف '+esc((L.names[i]||"").trim()||df)+'" title="احذف">✕</button>':'')+'<input data-n="'+i+'" placeholder="'+df+'" aria-label="اسم '+df+'" value="'+esc(L.names[i]||"")+'"></div>';}
function stepBox(t,a,v,s){return '<div class="card sst"><h2>'+t+'</h2><div class="step"><button data-a="'+a+'" data-v="-1" aria-label="أقل">−</button><b>'+ar(v)+'</b><button data-a="'+a+'" data-v="1" aria-label="أكثر">+</button></div><small class="muted">'+s+'</small></div>';}
function vSetup(){
 var ind=sInd(),RMP=!!(window.WSHIM&&WSHIM.room),n=L.nTeams,h='<div class="top">'+landBtn()+'<div class="sp"></div>'+(thK()!=="def"&&CANEDIT!==false?'<button class="sm" data-a="thpop">🎨 غيّر الثيم</button>':'')+'</div>';
 h+='<div class="msh">'+logo()+'<div><h1 data-a="devtap">'+BR.name+'</h1><p>جهّز الجلسة وابدأ</p></div></div>'+noticeBox();
 h+=(window.WSHIM&&CANEDIT?'<div class="bzstrip live"><span>'+(G.teams.length?'غرفتك: <b dir="ltr">'+esc(WSHIM.room)+'</b>':'<b>جهّز الأسر واضغط «ابدأ»</b>، وبعدها يطلع لك رمز كبير يدخل به الطلاب من جوالاتهم')+'</span><div class="sp"></div><button class="sm" data-a="share">🔗 روابط الغرفة</button></div>':'');
 h+='<div class="scs'+(ind?' ind':'')+'"><div class="card sst smd"><h2>🎮 طريقة اللعب</h2><div class="modes"><button class="'+(ind?'':'on')+'" data-a="indiv" data-v="0"><span>👥</span><b>أسر</b><small>كل مجموعة أسرة</small></button><button class="'+(ind?'on':'')+'" data-a="indiv" data-v="1"><span>🙋</span><b>فردي</b><small>كل شخص يلعب لنفسه</small></button></div></div>';
 h+=stepBox(ind?'🙋 عدد اللاعبين':'👥 عدد الأسر','nt',n,'من ٢ إلى '+(ind?'٥٠':'٨'));
 if(!ind)h+=stepBox('🙋 عدد اللاعبين كلهم','np',G.players,cw(Math.max(1,Math.round(G.players/n)),"لاعب")+' تقريباً بكل أسرة');
 h+='</div><div class="snm" style="'+mjRug()+'"><h2>'+(ind?'🏷️ أسماء اللاعبين':'🏷️ أسماء الأسر وشعاراتها')+'</h2><p>'+(ind?'اكتب الأسماء، أو خل اللاعبين يدخلون من جوالاتهم بأسمائهم ويُضافون هنا تلقائياً.':'اختر شعار ولون كل أسرة')+'</p>'+(ind&&ROOM?'<button class="sm g" data-a="addconn">📲 أضف المتصلين ('+ar(ROOM?ROOM.peers().filter(function(q){return pname(q);}).length:0)+')</button>':'');
 if(RMP)h+='<p>🎨 كل '+(ind?'لاعب يختار لونه وشعاره من جواله بعد ما يدخل':'أسرة تختار لونها وشعارها من جوالها بعد ما تدخل')+'.</p>';
 var l='';for(var i=0;i<n;i++)l+=setupCard(i,ind,RMP);
 h+=famGrid(n,l)+'</div>'+pickSheet()+(L.stAsk?vStAsk():'<button class="g bigo" data-a="start">🚀 ابدأ</button>');
 return h+(G.teams.length?'<button class="bback" data-a="home">رجوع بدون تغيير</button>':'')+wpkBox();
}
/* شاشة العرض بين الألعاب: الشعار والأسر بنقاطها */
function vTvWait(){var n=G.teams.length;
 return '<div class="msh tvm">'+logo()+'<div><h1>'+BR.name+'</h1></div></div>'+noticeBox()+evtBanner(1)+'<div class="tvw" style="'+mjRug()+'">'+famGrid(n,G.teams.map(function(t,i){return famCard(i,{sub:ar(t.s||0),cls:'in tvs'});}).join(''))+'</div>'+nightStrip()+'<div class="card tvwait"><b>📱 اختاروا اللعبة من جوال التحكم</b><span class="muted">أول ما تبدأ اللعبة تظهر هنا</span></div>';}
/* صفحة البداية قبل ما تبدأ اللعبة: إنجاد والمدينة والهجن وسين جيم تاخذ نفس صفحة بداية باقي الألعاب (gFrame) */
function gxStart(v){try{var n=G.teams.length,x;
 if(v==="nj"){x=G.nj;return !njFSon()&&(!x.on||!x.tm||x.tm.length!==n)?"enjad":"";}
 if(v==="md")return !mdFSon()&&!mdOn()?"madina":"";
 if(v==="rh"){x=G.rh;return !rhFSon()&&(!x.on||x.pos.length!==n)?"journey":"";}
 if(v==="sj"){x=G.sj;return !x.on||!x.tm||x.sc.length!==x.tm.length?"sj":"";}
}catch(e){}return "";}
