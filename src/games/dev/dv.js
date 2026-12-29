/* ===== زر «وضع المطور» في كل مكان =====
   لسان صغير على طرف الشاشة، يطلع بس في الجهاز اللي انفتح فيه وضع المطور بالرمز السري (devOn)، في كل الصفحات والألعاب.
   ما يطلع في شاشة العرض (L.tv) لأن الطلاب يشوفونها. ضغطة تفتح اللوحة، والسحب ينقله، والضغط المطوّل يصغّره.
   اللوحة نفسها ترتسم خارج #app عشان تحديث اللعبة كل لحظة ما يمسح اللي ينكتب فيها، وعشان تفتح فوق الألعاب ثلاثية الأبعاد. */
var DVK=BR.sp+"dvb",DVS=null,DVR=null,DVH="",DVB=null,DVC=null,DVV="",DVAH=null,DVT=[],DVD=null,DVNO=0;
function dvGet(){if(!DVS){try{DVS=JSON.parse(localStorage.getItem(DVK)||"null");}catch(e){}if(!DVS||typeof DVS!=="object")DVS={};DVS.s=DVS.s==="r"?"r":"l";DVS.y=DVS.y>=0&&DVS.y<=1?+DVS.y:.42;}return DVS;}
function dvSave(){try{localStorage.setItem(DVK,JSON.stringify(DVS));}catch(e){}}
function dvLand(){return !!(window.WSHIM&&WSHIM.landing);}
/* في لعبة الحين؟ (والأجوبة تختفي في اللوحة لين يطلبها، إلا إذا الجهاز أصلًا يعرض الأجوبة للمقدم) */
function dvGame(){return !dvLand()&&!(L.myq||L.hist||L.league||L.print||L.daily||L.prac)&&!!rpGame();}
function dvMask(){return dvGame()&&!L.presenter&&!L.dAns;}
function dvOpen(){L.dev=true;L.devErr="";L.dAns=false;L.dFr=false;L.csS=null;L.csA=null;if(dvGame()){L.dTab=rpQs().length?"now":"gen";L.dE=null;L.dG=null;}else if(L.dTab==="now")L.dTab="gen";}
function dvAnsBtn(){return dvGame()&&!L.presenter?'<button class="sm" data-a="dv_ans">'+(L.dAns?'🙈 أخفِ الأجوبة':'👁️ أظهر الأجوبة')+'</button>':'';}
function dvNote(){return dvGame()?'<p class="dvn">⏱️ اللعبة ما توقف وأنت هنا، والوقت يمشي.'+(dvMask()?' وأجوبة الأسئلة مخفية عشان اللي يشوفون شاشتك.':'')+'</p>':'';}
function dvBox(){var t=dvGet().t;return '<h3 style="margin:14px 0 6px">🛠️ زر وضع المطور</h3><p class="muted" style="margin:0 0 6px">يطلع في كل صفحة ولعبة على هذا الجهاز وحده، وما يطلع في شاشة العرض. اسحبه لأي مكان على الطرف، واضغطه مطوّلًا يصغر ويصير خطًا، واضغط الخط يرجع.</p><button class="sm" data-a="dv_tuck">'+(t?'↔️ كبّر الزر':'🤏 صغّر الزر')+'</button>';}
function dvAct(a,el,v,t){
 var r=/^dv_cs/.test(a)?csAct(a,el,v):/^dv_st/.test(a)?stAct(a,el,v):/^dv_tj/.test(a)?tjAct(a,el,v):/^dv_sn/.test(a)?snDv(a,el):false;if(r)return r;
 if(a==="dv_ans"){L.dAns=!L.dAns;render();return "local";}
 if(a==="dv_tuck"){dvGet().t=DVS.t?0:1;dvSave();render();return "local";}
 return false;}
/* ---------- الأقسام ---------- */
function dvTabs(){var n=eDraftN(),l=[["gen","📊 عام"],["q","❓ الأسئلة"],["cat","📁 الفئات"],["g","🎮 الألعاب"],["sn","⏳ قريبًا"],["cs","🗂️ المسابقات"],["st","📈 الإحصاءات"],["tj","🧪 التجربة"],["fl","🚩 البلاغات"+(DVN?" ("+ar(DVN)+")":"")],["pub","📤 النشر"+(n?" ("+ar(n)+")":"")]];if(dvGame())l.unshift(["now","🎯 السؤال"]);return l;}
/* السؤال اللي قدامك: آخر سؤال طلع في هذه اللعبة، وتحته اللي قبله */
function vDevNow(){var l=rpQs(),on=false;if(!l.length)return '<p>ما طلع سؤال في هذه اللعبة للحين.</p>';try{on=!!bellKey()||(/^(bl|ka|nj|md|rh|ld|au|xsv|xbm|xsm|ct|tb|fq)$/.test(G.v)&&!RV[l[0]].p);}catch(e){}
 var ab=dvAnsBtn();return (ab?'<div class="top" style="margin:0 0 8px">'+ab+'</div>':'')+'<h3 style="margin:4px 0 6px">'+(on?'🎯 السؤال اللي قدامك':'🎯 آخر سؤال طلع')+'</h3>'+dvNowRow(l[0])+(l.length>1?'<h3 style="margin:14px 0 6px">اللي قبله</h3>'+l.slice(1).map(dvNowRow).join(""):'');}
function dvNowRow(n){var x=RV[n],b=x.id&&x.id.charAt(0)==="b"?+x.id.slice(1):-1,q=b>=0&&BANK[b]?ovrApply(b,BANK[b]):null,hid=q&&dHidden(b),lk=q&&dLocked(b);
 return '<div class="opt" style="display:block'+(hid?';opacity:.6':'')+'"><div><b>'+esc(q?q[1]:x.q)+'</b></div><div>✅ '+(dvMask()?'•••':esc(q?q[2]:x.a))+'</div>'+(q?'<div class="muted" style="font-size:.88em">'+esc(CATN[q[0]]||q[0])+' · '+ar(q[5])+(hid?' · <b>مخفي، ما يطلع مرة ثانية</b>':'')+'</div>':'')
 +'<div class="top" style="gap:6px;flex-wrap:wrap;margin:8px 0 0">'+(q&&!lk?'<button class="sm g" data-a="dv_dedit" data-v="'+b+'">✏️ عدّل</button><button class="sm" data-a="dv_dhide" data-v="'+b+'">'+(hid?'↩️ رجّعه':'🙈 أخفِه')+'</button>':'<span class="muted" style="font-size:.88em">'+(lk?'🔒 من ملف '+esc(BR.name)+'، ما يتعدّل.':'هذا السؤال داخل اللعبة نفسها، ما يتعدّل من هنا.')+'</span>')+'<button class="sm" data-a="rpo" data-v="'+n+'">🚩 علّمه للإصلاح</button></div></div>';}
/* عدد البلاغات اللي ما شافها: يتأكد أول ما يفتح الموقع، وكل عشر دقايق */
var DVN=0,DVNT=0;
function dvPoll(){if(!devOn()||L.tv||TJ||!rpCan()||navigator.onLine===false||document.hidden||navigator.webdriver||location.protocol==="file:"||window.WOFFILE||Date.now()-DVNT<10*60e3)return;DVNT=Date.now();rpFetch().then(function(o){dvCount(o.list);},function(){});}
function dvCount(l){var s=dvGet().rt||0,n=l.filter(function(r){return !r.x&&r.t>s;}).length;if(n!==DVN){DVN=n;render();}}
function dvRead(l){var m=l.reduce(function(a,r){return Math.max(a,r.t);},dvGet().rt||0);if(m>(DVS.rt||0)){DVS.rt=m;dvSave();}DVN=0;}
setTimeout(dvPoll,5000);setInterval(dvPoll,30000);
/* تعديل في صفحة ثانية من نفس الجهاز (مثل شاشة العرض) يوصل لهذه الصفحة على طول */
window.addEventListener("storage",function(e){if(!e||(e.key!==DRK&&e.key!==PUBK)||!devOn())return;try{PUB=eNorm(JSON.parse(localStorage.getItem(PUBK)||"null"));DRAFT=eNorm(JSON.parse(localStorage.getItem(DRK)||"null"));eApply();render();}catch(_){}});
/* ---------- اللوحة ---------- */
function dvPaint(){if(L.tv)L.dev=false;var h=L.dev?vDev():"";if(h===DVH)return;
 if(!DVR){DVR=document.createElement("div");DVR.id="dvr";document.body.appendChild(DVR);
  DVR.addEventListener("click",function(e){var el=e.target.closest("[data-a]");if(!el||(el.classList.contains("ov")&&e.target!==el))return;var a=el.dataset.a,v=el.dataset.v!==undefined?+el.dataset.v:0,t=el.dataset.t!==undefined?+el.dataset.t:0;
   if(a==="rpo"){L.dev=false;rpAct(a,el);return;}devAct(a,el,v,t);if(a==="dv_dhide"&&L.dev&&L.dTab==="now")toast(dHidden(v)?"🙈 أُخفي، وما يطلع مرة ثانية. انتقلوا للسؤال اللي بعده":"↩️ رجع السؤال");});
  DVR.addEventListener("input",function(e){if(e.target.dataset.tjg){L.tjG=e.target.value;render();return;}if(!csInput(e.target))devInput(e.target);});
  /* الكتابة هنا ما توصل لأزرار اللعبة اللي تشتغل من الكيبورد */
  ["keydown","keyup","keypress"].forEach(function(k){DVR.addEventListener(k,function(e){if(k==="keydown"&&e.key==="Enter"&&e.target.dataset&&e.target.dataset.devpin){e.preventDefault();var b=DVR.querySelector('[data-a="devgo"]');if(b)b.click();}e.stopPropagation();});});}
 var was=!!DVH,ae=document.activeElement,key=was&&ae&&DVR.contains(ae)?dvKey(ae):null,val=key?ae.value:null,s1=null,s2=null;if(key)try{s1=ae.selectionStart;s2=ae.selectionEnd;}catch(e){}
 var tab=DVR.dataset.tab,sc=[].map.call(DVR.querySelectorAll(".sheet,[data-keepscroll]"),function(e){return [e.getAttribute("data-keepscroll"),e.scrollTop];});
 DVH=h;DVR.innerHTML=h;DVR.dataset.tab=(L.dTab||"gen")+(L.dE?"e":"")+(L.dG?"g":"")+(L.csE?L.csE+L.csT:"");if(!h)return;
 var sh=DVR.querySelector(".sheet");if(!was)sh.classList.add("dvin");
 if(tab===DVR.dataset.tab)sc.forEach(function(k){var e=k[0]?DVR.querySelector('[data-keepscroll="'+k[0]+'"]'):sh;if(e)e.scrollTop=k[1];});
 if(key){var ne=DVR.querySelector(key);if(ne){if(ae.hasAttribute("data-keep")&&ne.value!==val)ne.value=val;try{ne.focus({preventScroll:true});if(s1!=null)ne.setSelectionRange(s1,s2);}catch(e){}}}
 else if(!was&&KBD){var b=DVR.querySelector("input,button");if(b)b.focus({preventScroll:true});}}
function dvKey(el){var s=el.tagName.toLowerCase()+(el.id?"#"+el.id:"");for(var i=0;i<el.attributes.length;i++){var at=el.attributes[i];if(at.name.indexOf("data-")===0&&at.name!=="data-keep")s+='['+at.name+'="'+String(at.value).replace(/"/g,'\\"')+'"]';}return s;}
/* ---------- الزر ---------- */
function dvSync(){csTick();dvPaint();tjSync();var on=devOn()&&!L.tv&&!L.dev;
 if(!DVB){if(!on)return;DVB=document.createElement("button");DVB.id="dvb";DVB.type="button";DVB.className="dvb";DVB.innerHTML='<span aria-hidden="true">🛠️</span><i hidden></i>';DVB.title="وضع المطور";document.body.appendChild(DVB);dvBind();
  window.addEventListener("resize",function(){dvLater(true);});document.addEventListener("scroll",function(){dvLater();},{passive:true,capture:true});}
 DVB.hidden=!on;dvHint(on);if(!on)return;
 var t=dvTuck();DVB.classList.toggle("t",t);DVB.setAttribute("aria-label",(t?"كبّر زر وضع المطور":"وضع المطور")+(DVN?"، بلاغات جديدة: "+ar(DVN):""));var nb=DVB.lastChild;nb.hidden=!DVN;nb.textContent=DVN>9?"+"+ar(9):ar(DVN);
 var k=fxKey();if(k!==DVV||DVAH!==APPH||!DVC){var nw=k!==DVV;DVV=k;DVAH=APPH;if(!DVC)dvPut(dvGet().s,dvHome());dvLater(nw);}}
/* جرس الطاولة: الجهاز في النص والكل يضغط بسرعة، فيصغر الزر من نفسه */
function dvTuck(){return !!dvGet().t||(!!L.lbz&&!L.dvu);}
function dvHint(on){var e=document.getElementById("dvh"),w=on&&dvLand()&&!dvGet().h;if(!w){if(e)e.remove();return;}if(e)return;
 e=document.createElement("div");e.id="dvh";e.innerHTML='<b>🛠️ زر وضع المطور</b><span>صار معك في كل صفحة ولعبة على هذا الجهاز. اسحبه لأي مكان، واضغطه مطوّلًا يصغر.</span><button type="button" class="sm g">تمام</button>';e.querySelector("button").onclick=function(){dvSeen();};document.body.appendChild(e);if(DVC)dvPut(DVC.s,DVC.y);}
function dvSeen(){if(dvGet().h)return;DVS.h=1;dvSave();var e=document.getElementById("dvh");if(e)e.remove();}
function dvVw(){return document.documentElement.clientWidth||innerWidth;}
function dvMax(){return Math.max(8,innerHeight-(DVB.offsetHeight||48)-8);}
function dvHome(){return 8+dvGet().y*(dvMax()-8);}
function dvPut(s,y){y=Math.round(Math.max(8,Math.min(dvMax(),y)));DVC={s:s,y:y};DVB.classList.toggle("r",s==="r");DVB.classList.toggle("l",s!=="r");DVB.style.left=DVB.style.right="";DVB.style.top=y+"px";
 var e=document.getElementById("dvh");if(e){e.className=s;e.style.top=Math.max(8,Math.min(innerHeight-e.offsetHeight-8,y-10))+"px";}}
/* يختار أقرب مكان على الطرف ما تحته زر ولا كلام. يتحرك بس إذا غطّى شي */
function dvLater(nw){if(nw)DVNO=1;DVT.forEach(clearTimeout);DVT=[140,620].map(function(ms){return setTimeout(function(){try{dvFit();}catch(e){}},ms);});}
function dvRects(W){var o=app.querySelectorAll(".ov,.njshp"),root=o.length?o[o.length-1]:app,vw=dvVw(),vh=innerHeight,out=[],els=root.querySelectorAll("*"),rg=document.createRange();
 for(var i=0;i<els.length;i++){var el=els[i],r=el.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>vh||(r.left>=W&&r.right<=vw-W))continue;
  var b=/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(el.tagName)||(el.hasAttribute("data-a")&&r.height<vh*.5&&r.width<vw*.7),tx=[];
  for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&/\S/.test(c.nodeValue))tx.push(c);
  if(!b&&!tx.length)continue;var cs=getComputedStyle(el);if(cs.visibility==="hidden"||+cs.opacity===0)continue;
  if(b)out.push([r,1]);tx.forEach(function(n){rg.selectNodeContents(n);[].forEach.call(rg.getClientRects(),function(q){out.push([q,4]);});});}
 return out;}
function dvCost(rs,s,y,W,H,vw){var x0=s==="r"?vw-W:0,x1=x0+W,y0=y-3,y1=y+H+3,c=0;rs.forEach(function(q){var r=q[0],w=Math.min(x1,r.right)-Math.max(x0,r.left),h=Math.min(y1,r.bottom)-Math.max(y0,r.top);if(w>0&&h>0)c+=w*h*q[1];});return c;}
function dvFit(){if(!DVB||DVB.hidden||DVD||!DVC)return;var W=DVB.offsetWidth+2,H=DVB.offsetHeight,vw=dvVw(),rs=dvRects(W),hs=dvGet().s,hy=Math.min(dvMax(),dvHome());
 if(DVNO)DVNO=0;else if(!dvCost(rs,DVC.s,DVC.y,W,H,vw)&&DVC.y<=dvMax())return;
 var best=null;[hs,hs==="r"?"l":"r"].forEach(function(s,k){for(var y=8,m=dvMax();y<=m+9;y+=10){var yy=Math.min(y,m),c=dvCost(rs,s,yy,W,H,vw)+Math.abs(yy-hy)*.05+k*25;if(!best||c<best.c)best={c:c,s:s,y:yy};}});
 var h0=dvCost(rs,hs,hy,W,H,vw);if(!h0||h0<=best.c)best={s:hs,y:hy};if(best.s!==DVC.s||Math.abs(best.y-DVC.y)>1)dvPut(best.s,best.y);}
function dvBind(){var sup=false,lt=0,b=DVB,end=function(){clearTimeout(lt);DVD=null;b.classList.remove("d");};
 b.addEventListener("pointerdown",function(e){if(e.button)return;sup=false;DVD={x:e.clientX,y:e.clientY,m:0};try{b.setPointerCapture(e.pointerId);}catch(_){}clearTimeout(lt);
  if(!dvTuck())lt=setTimeout(function(){if(!DVD||DVD.m)return;sup=true;dvGet().t=1;dvSeen();dvSave();end();try{navigator.vibrate&&navigator.vibrate(30);}catch(_){}dvSync();dvLater(true);},550);});
 b.addEventListener("pointermove",function(e){if(!DVD)return;var dx=e.clientX-DVD.x,dy=e.clientY-DVD.y;if(!DVD.m){if(dx*dx+dy*dy<49)return;DVD.m=1;clearTimeout(lt);dvSeen();b.classList.add("d");}
  b.style.right="auto";b.style.left=(e.clientX-b.offsetWidth/2)+"px";b.style.top=(e.clientY-b.offsetHeight/2)+"px";});
 b.addEventListener("pointerup",function(e){var d=DVD;end();if(!d||!d.m)return;sup=true;dvGet().s=e.clientX>dvVw()/2?"r":"l";dvPut(DVS.s,e.clientY-b.offsetHeight/2);DVS.y=Math.max(0,Math.min(1,(DVC.y-8)/Math.max(1,dvMax()-8)));dvSave();});
 b.addEventListener("pointercancel",function(){var d=DVD;end();if(d&&d.m)dvPut(DVC.s,DVC.y);});
 b.addEventListener("contextmenu",function(e){e.preventDefault();});
 b.addEventListener("click",function(){if(sup){sup=false;return;}dvSeen();if(dvTuck()){dvGet().t=0;L.dvu=true;dvSave();dvSync();dvLater(true);return;}dvOpen();render();});}
