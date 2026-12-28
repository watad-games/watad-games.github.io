/* مجلس الدخول: مسرح واحد لشاشة دخول الجوالات (على الشاشة الكبيرة وعلى جوال اللاعب)، وبطاقة الأسرة بشعارها المجسّم.
   الشعارات: src/crests (make.py يرسمها)، وتنزل وقت ظهورها فقط */
function mjMix(c,k){var h=String(c||"#2a62d0").replace("#",""),q=[0,2,4].map(function(p){return parseInt(h.substr(p,2),16);}),a=q[0]-q[2]>110?[46,16,10]:[13,9,32];return "#"+[0,2,4].map(function(p,i){var v=Math.round(q[i]*k+a[i]*(1-k));return ("0"+v.toString(16)).slice(-2);}).join("");}
function mjRug(){return window.CREST?'--rug:url('+CREST.rug+')':'';}
/* o: tag نوع العنصر، at خصائصه، sub السطر تحت الاسم، cls */
function famCard(i,o){o=o||{};var c=COL[i%8],k=EMB[embIx(i)],t=o.tag||"div";
 return '<'+t+' class="fmc'+(o.cls?' '+o.cls:'')+'"'+(o.at?' '+o.at:'')+' style="--c:'+c+';--n:'+mjMix(c,.58)+';--d:'+mjMix(c,.26)+'"><span class="fmv">'+(window.CREST&&CREST[k]?'<img src="'+CREST[k]+'" alt="" decoding="async" draggable="false">':emb(i,"emb xl"))+'</span><b>'+esc(tname(i))+'</b>'+(o.sub?'<small>'+o.sub+'</small>':'')+'</'+t+'>';}
function famGrid(n,cards){return '<div class="fmg'+(n>8?' fmsm':n>4?' fmmd':'')+'" style="--fn:'+(n>8?0:n>4?Math.ceil(n/2):n)+'">'+cards+'</div>';}
/* مين دخل قبل شوي؟ بطاقة أسرته تلمع مرة وحدة */
var MJC=null;
function mjNew(cnt){var now=Date.now(),o=MJC||{c:null,at:{}},room=(window.WSHIM&&WSHIM.room)||"";if(o.r!==room)o={c:null,at:{},r:room};
 if(o.c)Object.keys(cnt).forEach(function(k){if((cnt[k]||0)>(o.c[k]||0))o.at[k]=now;});o.c=cnt;MJC=o;return function(i){return now-(o.at[i]||0)<900;};}
function vLobby(){
 var lk=window.WSHIM&&WSHIM.room?WSHIM.links().player:"",pl=players(),cnt={},nx=G.nxg&&gname(G.nxg)!==G.nxg?G.nxg:"",n=G.teams.length;pl.forEach(function(p){cnt[p.presence.team]=(cnt[p.presence.team]||0)+1;});
 var nw=mjNew(cnt),go=nx?'🚀 ابدؤوا «'+esc(gname(nx))+'»':'🎮 اختر اللعبة';
 var h='<div class="mj mjl'+(lk?'':' mjx')+'" style="'+mjRug()+'"><div class="top">'+(L.tv?'':'<button class="sm" data-a="setup">👥 الأسر</button>')+'<div class="sp"></div>'+(lk&&CANEDIT&&!L.tv?'<button class="sm" data-a="share">🔗 أرسل الرابط</button>':'')+'</div>';
 if(lk)h+='<div class="mjq"><div class="mjqr">'+qrSvg(lk)+'</div><div class="mjs"><h1>ادخلوا من جوالاتكم</h1><ol class="howl"><li><b>صوّر الرمز</b> بكاميرا جوالك وافتح الرابط.<small>ما ضبطت الكاميرا؟ افتح موقع '+esc(BR.name)+' واكتب:</small><span class="mjc" dir="ltr" role="text" aria-label="'+esc(WSHIM.room)+'">'+String(WSHIM.room).split("").map(function(x){return '<i>'+esc(x)+'</i>';}).join('')+'</span></li><li><b>اكتب اسمك</b>'+(G.indiv?'.':' واختر أسرتك.')+'</li><li><b>خلّ الصفحة مفتوحة</b>، واللعب يطلع لك فيها.</li></ol></div></div>';
 else h+='<div class="mjh">'+logo()+'<h1>'+(ROOM?'ادخلوا من جوالاتكم واختاروا أسرتكم':'جهّزوا أنفسكم، الجلسة بتبدأ')+'</h1>'+(ROOM?'<p>📱 افتحوا نفس رابط الصفحة من جوالاتكم</p>':'')+'</div>';
 if(ROOM)h+='<p class="mjn"><b>'+(pl.length?'دخل '+ar(pl.length):'ما دخل أحد للحين')+'</b>'+(pl.length?'':'، وأول ما يدخلون يطلع عددهم هنا')+'</p>';
 h+=famGrid(n,G.teams.map(function(t,i){return famCard(i,{sub:ROOM?ar(cnt[i]||0)+' متصل':'',cls:(!ROOM||cnt[i]?'in':'')+(nw(i)?' new':'')});}).join(''));
 return h+(L.tv?'':'<button class="g lbgo" data-a="lbgo">'+go+'</button>')+'</div>';
}
/* شريط «أسرتك» فوق صفحة اللاعب */
function pvMe(){var i=L.myTeam,c=COL[i%8],k=EMB[embIx(i)];
 return '<div class="card pvme" style="--c:'+c+';--tc:'+c+';--n:'+mjMix(c,.58)+';--d:'+mjMix(c,.26)+'"><span class="fmv">'+(window.CREST&&CREST[k]?'<img src="'+CREST[k]+'" alt="" decoding="async">':emb(i,"emb xl"))+'</span><div class="muted">'+(G.indiv?'أنت':'أسرتك')+'</div><h2>'+esc(tname(i))+'</h2><div class="pvmb">'+(G.tlock?'<span class="muted">🔒 المقدم ثبّت الأسر</span>':'<button class="sm" data-a="'+(G.indiv&&!G.grp?'rename2">✏️ عدّل اسمك':'unpick">تغيير الأسرة')+'</button>')+'<button class="sm" data-a="ppick">🎨 '+(G.indiv?'لونك وشعارك':'لون وشعار أسرتك')+'</button></div></div>';}
