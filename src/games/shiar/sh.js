/* ===== شعارات الأسر التفاعلية =====
   الشعارات صور مجسّمة في src/crests: <الاسم>.webp الصورة، a-<الاسم>.webp لوحة الحركة: الشعار يدور دورة كاملة (٣٦ إطار، ٦ في ٦)، s-<الاسم>.webp الأيقونة الصغيرة، snd/ الأصوات.
   الشعار يتحرك إذا ضغطه أحد، وإذا ضغطه لاعب من جواله، وبعد الجواب الصحيح، وبعد الفوز. ينسحب بالإصبع يمين ويسار فيلف.
   كل شعار على الشاشة له data-cr: "t0" شعار أسرة، "s0" في تجهيز الأسر، "p:falcon" في صفحة الاختيار. لوحة الحركة تنزل وقت الحاجة بس. */
/* SHM: [الاسم، مدة الدورة، الرذاذ]. وصوت كل شعار ملف باسمه: crests/<الاسم>.mp3 */
var SHM={shield:["درع",2400,"gold"],star:["نجمة",2220,"gold"],moon:["هلال",2400,"gold"],flame:["لهب",2400,"fire"],mount:["جبل",2400,"snow"],gem:["جوهرة",2400,"gold"],anchor:["مرساة",2400,"drop"],tent:["خيمة",2400,"dust"],sword:["سيف",2220,"gold"],drop:["قطرة",2220,"drop"],crown:["تاج",2400,"gold"],palm:["نخلة",2400,"leaf"],bolt:["برق",2220,"gold"],planet:["كوكب",2400,"gold"],
 patrol:["باترول",2520,"dust"],lc:["لاند كروزر",2520,"dust"],hiluxth:["هايلكس تايلندي",2520,"dust"],hiluxjp:["هايلكس ياباني",2520,"dust"],prado:["برادو",2520,"dust"],fortuner:["فورتشنر",2520,"dust"],dargo:["دارجو",2520,"dust"],pathfinder:["باتفايندر",2520,"dust"],tahoe:["تاهو",2520,"dust"],yukon:["يوكن",2520,"dust"],sierra:["سييرا",2520,"dust"],silverado:["سلفرادو",2520,"dust"],
 falcon:["صقر",2400,"leaf0"],horse:["حصان",2400,"dust"],camel:["جمل",2700,"dust"],asad:["أسد",2400,""],namir:["نمر",2400,"dust"],fahad:["فهد",2400,"dust"],wolf:["ذئب",2640,""],oryx:["مها",2400,"dust"],reem:["ريم",2400,"dust"],waal:["وعل",2400,"dust"],dab:["ضب",2400,"dust"],jerboa:["جربوع",2400,"dust"],
 dallah:["دلة",2640,""],fanous:["فانوس",2400,"fire"],qalah:["قلعة",2700,""],boum:["سفينة",2700,"drop"],kas:["كأس",2400,"gold"],hadaf:["هدف",2400,""],bosla:["بوصلة",2400,""],mintad:["منطاد",2700,""],tayyara:["طائرة",2400,""],saroukh:["صاروخ",2400,"fire"],shihab:["شهاب",2400,"fire"],shams:["شمس",2400,"gold"]};
var SHG=[["رموز","shield"],["سيارات","patrol"],["حيوانات","falcon"],["منوّعة","dallah"]];
function shGrp(k){var g=0;SHG.forEach(function(x,i){if(EMB.indexOf(k)>=EMB.indexOf(x[1]))g=i;});return g;}
/* صفحة الاختيار: أقسام، وتحت كل شعار اسمه */
function shPick(act,cur,col){var k0=EMB[emI(cur)],g=L.emg==null?shGrp(k0):L.emg,a=EMB.indexOf(SHG[g][1]),b=g+1<SHG.length?EMB.indexOf(SHG[g+1][1]):EMB.length;
 return '<div class="shtabs" role="tablist">'+SHG.map(function(x,i){return '<button role="tab" aria-selected="'+(i===g)+'" class="sm'+(i===g?' on':'')+'" data-a="emtab" data-v="'+i+'">'+x[0]+'</button>';}).join('')+'</div><div class="pickgrid shgrid">'+EMB.slice(a,b).map(function(e,j){var k=a+j;return '<button class="embb'+(e===k0?' on':'')+'" style="'+crVars(col)+'" data-a="'+act+'" data-v="'+emV(k)+'" aria-label="'+SHM[e][0]+'">'+crIm(e,"p:"+e)+'<i>'+SHM[e][0]+'</i></button>';}).join('')+'</div>';}

/* ---------- الحركة ---------- */
var CRP={},CRL={},CRDL=0,CRW=null,CRTO=0;
/* لوحة الحركة: مع الموقع ملف ينزل وقت الحاجة، وفي نسخة الملف الواحد ما هي موجودة فيقفز الشعار بدالها */
function crStrip(k,f){var o=CRL[k],u=window.CREST&&CREST["a-"+k];if(!u)return f(null);if(o&&o.ok)return f(u);if(o&&!o.bad){o.f.push(f);return;}
 o=CRL[k]={f:[f]};var im=new Image(),end=function(ok){if(o.ok||o.bad)return;o[ok?"ok":"bad"]=1;var q=o.f;o.f=[];q.forEach(function(g){g(ok?u:null);});};im.onload=function(){if(im.decode)im.decode().then(function(){end(1);},function(){end(1);});else end(1);};im.onerror=function(){end(0);};setTimeout(function(){end(0);if(!o.ok)CRL[k]=null;},9000);im.src=u;o.im=im;}
function crEls(id){return [].filter.call(document.querySelectorAll('[data-cr="'+id+'"]'),function(e){return e.offsetWidth>0||e.__x;});}
function crKey(id){if(id.charAt(0)==="p")return id.slice(2);var i=+id.slice(1);if(id.charAt(0)==="s")return EMB[emI(L.embs[i]!=null?L.embs[i]:i)];return G.teams[i]?EMB[embIx(i)]:null;}
function crBox(im){var x=im.__x;if(x&&x.isConnected)return x;x=document.createElement("cr-x");x.className="crx";x.setAttribute("aria-hidden","true");x.style.cssText="left:"+im.offsetLeft+"px;top:"+im.offsetTop+"px;width:"+im.offsetWidth+"px;height:"+im.offsetHeight+"px";im.parentNode.insertBefore(x,im.nextSibling);im.__x=x;return x;}
function crOff(im){var x=im.__x;if(x){x.remove();im.__x=null;}im.style.visibility="";im.classList.remove("crhop");}
/* يحط لوحة الحركة فوق الصورة من نفس اللحظة، فلو انرسمت الصفحة من جديد تكمل الحركة من مكانها */
function crShow(im,P){var el=Date.now()-P.t0;if(el>=P.ms*P.n)return crOff(im);
 if(!P.u){if(!im.classList.contains("crhop")){im.style.animationDelay=-el+"ms";im.style.animationIterationCount=P.n;im.classList.add("crhop");}return;}
 if(im.complete===false){if(im.__w!==P){im.__w=P;im.addEventListener("load",function(){if(im.isConnected)crShow(im,P);},{once:true});}return;}
 var x=crBox(im);if(x.__p===P)return;x.__p=P;x.style.backgroundImage='url("'+P.u+'")';x.style.backgroundPosition="";x.style.animation="crx "+P.ms/6+"ms steps(6) "+(-el)+"ms "+P.n*6+",cry "+P.ms+"ms steps(6) "+(-el)+"ms "+P.n;im.style.visibility="hidden";}
/* o: n كم مرة، s قوة الصوت، q بدون رذاذ */
function crPlay(id,o){o=o||{};var k=crKey(id);if(!k||!SHM[k])return false;var els=crEls(id),t=/^t\d/.test(id)?+id.slice(1):-1;if(t>=0)crHop(t);if(!els.length)return false;
 var c=CRP[id];if(c&&c.k===k&&(c.wait||Date.now()-c.t0<c.ms*c.n*.8))return true;if(c)clearTimeout(c.to);
 var P=CRP[id]={k:k,t0:Date.now(),ms:SHM[k][1],n:o.n||1,wait:1};if(o.s)crSnd(k,o.s);
 if(thCalm()){P.wait=0;P.t0=0;els.forEach(function(e){e.classList.remove("crlit");void e.offsetWidth;e.classList.add("crlit");});return true;}
 crStrip(k,function(u){if(CRP[id]!==P)return;P.wait=0;P.u=u;if(!u)P.ms=800;P.t0=Date.now();crEls(id).forEach(function(im){crOff(im);crShow(im,P);if(!o.q)crBurst(im,SHM[k][2]);});P.to=setTimeout(function(){if(CRP[id]===P){delete CRP[id];crEls(id).forEach(crOff);}},P.ms*P.n+30);});return true;}
/* الأيقونات الصغيرة داخل الألعاب: قفزة */
function crHop(t){if(thCalm())return;[].forEach.call(document.querySelectorAll('.ic[data-ct="'+t+'"]'),function(e){e.classList.remove("crhop");void e.offsetWidth;e.style.animationDelay="";e.classList.add("crhop");});}
var CRBC={gold:["#ffd36b","#ffb000","#fff3cf"],fire:["#ff7a1a","#ffc23a","#e8452c"],dust:["#d9b27a","#c8995a","#ead2a4"],drop:["#4fd0ee","#22a6d8","#d6f6ff"],leaf:["#2fb988","#7bc043"],leaf0:["#8a633c","#d9bf98"],snow:["#fff","#dfe9f5"]};
function crBurst(im,b){var c=CRBC[b];if(!c||!FX.on||!im.animate)return;var r=im.getBoundingClientRect();if(r.width<44||r.bottom<0||r.top>innerHeight)return;var f=document.createDocumentFragment(),n=b==="dust"?7:9,L0=[];
 for(var i=0;i<n;i++){var s=document.createElement("i"),z=r.width*(b==="dust"?.09:.05)*(.6+Math.random());s.className="crp"+(b==="gold"||b==="fire"?" sq":"");s.style.cssText="width:"+z+"px;height:"+z+"px;left:"+(r.left+r.width*(.2+.6*Math.random()))+"px;top:"+(r.top+r.height*(b==="dust"?.84:b==="snow"?.15:.35+.35*Math.random()))+"px;background:"+c[i%c.length];f.appendChild(s);L0.push(s);}
 document.body.appendChild(f);L0.forEach(function(s,i){var dx=(Math.random()-.5)*r.width*(b==="dust"?1.1:.95),dy=b==="dust"?-r.height*.12*Math.random():b==="snow"?r.height*.6:-r.height*(.2+.35*Math.random());var a=s.animate([{transform:"translate(0,0) scale(.4)",opacity:0},{transform:"translate("+dx*.5+"px,"+dy*.8+"px) scale(1)",opacity:.95,offset:.3},{transform:"translate("+dx+"px,"+(dy+r.height*(b==="gold"||b==="drop"?.35:0))+"px) scale(.5)",opacity:0}],{duration:900+Math.random()*500,delay:i*35,easing:"cubic-bezier(.2,.7,.4,1)",fill:"both"});a.onfinish=function(){s.remove();};setTimeout(function(){s.remove();},2200);});}
/* الصوت يتبع زر الصوت في الموقع، وملفه ينزل أول مرة بس */
var CRB={};
function crSnd(k,vol){if(!k||!L.snd||!window.CRSND||!CRSND[k])return;audioUnlock();if(!AC)return;var go=function(b){if(!b||!L.snd)return;try{var s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=vol;s.connect(g);g.connect(AC.destination);s.start();}catch(e){}};
 if(CRB[k])return go(CRB[k]);var t=Date.now();fetch(CRSND[k]).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();}).then(function(b){return new Promise(function(y,n){AC.decodeAudioData(b,y,n);});}).then(function(b){CRB[k]=b;if(Date.now()-t<1500)go(b);}).catch(function(){});}

/* ---------- متى يتحرك لحاله ---------- */
/* الجواب الصحيح: نعرفه من زيادة رصيد الأسرة، فيشتغل في كل الألعاب وعلى كل الأجهزة. لو شعارها ما هو ظاهر يطلع كبير لحظة ثم يختفي */
function crScore(){var nj=G.v==="nj"&&G.nj&&G.nj.tm;return {g:G.game+"|"+G.teams.length,a:G.teams.map(function(t,i){return [t.s||0,nj&&nj[i]?nj[i].cash||0:0,t.w||0];})};}
function crWatch(){var n=crScore(),o=CRW;CRW=n;if(!o||o.g!==n.g||(window.WSHIM&&WSHIM.landing))return;var up=[];n.a.forEach(function(v,i){if(v[0]>o.a[i][0]||v[1]>o.a[i][1]||v[2]>o.a[i][2])up.push(i);});if(!up.length||up.length>6)return;
 if(L.mode==="player"){if(up.indexOf(L.myTeam)>=0)setTimeout(function(){crPlay("t"+L.myTeam);},60);return;}
 setTimeout(function(){var miss=[];up.slice(0,4).forEach(function(i,j){var v=j?0:.5;if(!crPlay("t"+i,{s:v}))miss.push(i);});if(miss.length)crPop(miss.slice(0,3));},60);}
/* شعار الأسرة يطلع كبير فوق الصفحة ثم يروح، وما يغطي على شي ينضغط */
function crPop(l){if(!FX.on||!window.CREST)return;var d=document.getElementById("crpop");if(d)d.remove();d=document.createElement("div");d.id="crpop";d.setAttribute("aria-hidden","true");d.innerHTML=l.map(function(i){return '<div class="crq" style="'+crVars(COL[i%8])+'"><span>'+crIm(EMB[embIx(i)],"q"+i)+'</span><b>'+esc(tname(i))+'</b></div>';}).join('');(document.fullscreenElement||document.body).appendChild(d);
 l.forEach(function(i,j){var k=EMB[embIx(i)];if(!j)crSnd(k,.5);crStrip(k,function(u){if(!u||!d.isConnected)return;var im=d.querySelector('[data-cr="q'+i+'"]');if(im)crShow(im,{k:k,t0:Date.now(),ms:SHM[k][1],n:1,u:u});});});
 setTimeout(function(){d.classList.add("out");},window.CRHOLD||2800);setTimeout(function(){d.remove();},(window.CRHOLD||2800)+450);}
/* بعد كل رسم للصفحة: نكمل الحركات الشغالة، ونشوف الجديد (دخول لاعب، فوز، جرس) */
var CRV="",CRN={};
function crSync(){Object.keys(CRP).forEach(function(id){var P=CRP[id];if(!P.wait&&P.t0)crEls(id).forEach(function(im){crShow(im,P);});});
 [].forEach.call(document.querySelectorAll(".fmc.new [data-cr]"),function(im){var id=im.getAttribute("data-cr");if(Date.now()-(CRN[id]||0)>4000){CRN[id]=Date.now();crPlay(id,{q:1});}});
 var me=L.mode==="player"&&document.querySelector(".pvme [data-cr]"),v=G.v==="win"&&document.querySelector(".wcr")?"win":me?"me"+L.myTeam+(G.teams[L.myTeam]||{}).em:document.querySelector(".lbwin [data-cr]")?"lb"+(window.LB||{}).at:"";
 if(v===CRV)return;CRV=v;clearInterval(CRTO);if(!v)return;
 if(v==="win"){var go=function(n){[].forEach.call(document.querySelectorAll(".wcr [data-cr]"),function(im,i){crPlay(im.getAttribute("data-cr"),{n:n,s:n>1&&!i&&L.mode!=="player"?.6:0});});};setTimeout(function(){go(3);},500);CRTO=setInterval(function(){if(G.v!=="win"||document.hidden)return;go(1);},10000);}
 else if(v.indexOf("lb")===0)[].forEach.call(document.querySelectorAll(".lbwin [data-cr]"),function(im){crPlay(im.getAttribute("data-cr"),{n:2});});
 else setTimeout(function(){crPlay("t"+L.myTeam);},700);}

/* ---------- الضغط والسحب ---------- */
/* نشوف وش الشعار اللي تحت الإصبع. الأزرار تبقى لشغلها: اللي داخل زر ما يتحرك بالضغط */
function crAt(e){var t=e.target;if(!t||!t.closest||t.closest('button,a,input,select,textarea,label,.gc'))return null;var sh=t.closest(".ov"),l=document.querySelectorAll("[data-cr],.ic[data-ct]"),b=null;
 for(var i=0;i<l.length;i++){var m=l[i];if(m.closest("button")||m.closest(".ov")!==sh)continue;var r=(m.__x||m).getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)b=m;}
 /* البطاقة كلها تنضغط، حتى اسم الأسرة تحت الشعار */
 if(!b){var cd=t.closest(".fmc,.pvme,.lbwin,.crt,.tstrip.tsc>span"),q=cd&&cd.querySelectorAll("[data-cr]");if(q&&q.length===1)b=q[0];}return b;}
function crTap(m){var id=m.getAttribute("data-cr");if(!id){crHop(+m.getAttribute("data-ct"));var k=crKey("t"+m.getAttribute("data-ct"));if(k)crSnd(k,.5);return;}audioUnlock();if(navigator.vibrate)try{navigator.vibrate(12);}catch(_){}crPlay(id,{s:.6});
 if(L.mode==="player"&&id==="t"+L.myTeam)crSend();}
/* جوال اللاعب: ضغطته تحرّك شعار أسرته على الشاشة الكبيرة */
var CRSL=0,CRSF=0;
function crSend(){if(!ROOM||Date.now()-CRSL<2500)return;CRSL=Date.now();ROOM.presence({cid:myCid(),rx:"@",rxa:Date.now()}).catch(function(){});if(!CRSF){CRSF=1;toast("تحرّك شعاركم على الشاشة الكبيرة");}}
var CRD=null,CRNC=0;
document.addEventListener("pointerdown",function(e){CRD=null;if(e.button)return;var m=crAt(e);if(m&&m.hasAttribute("data-cr")&&!thCalm())CRD={m:m,x:e.clientX,y:e.clientY,p:e.pointerId,f:0,id:m.getAttribute("data-cr")};if(CRD&&crKey(CRD.id))crStrip(crKey(CRD.id),function(){});});
document.addEventListener("pointermove",function(e){var d=CRD;if(!d||e.pointerId!==d.p)return;var dx=e.clientX-d.x;if(!d.on){if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(e.clientY-d.y)){if(Math.abs(e.clientY-d.y)>14)CRD=null;return;}d.on=1;d.k=crKey(d.id);if(d.k)crStrip(d.k,function(u){d.u=u;});}
 if(!d.u)return;var im=crEls(d.id).filter(function(q){return q===d.m;})[0]||crEls(d.id)[0];if(!im)return;var P=CRP[d.id];if(P){clearTimeout(P.to);delete CRP[d.id];}var x=crBox(im),w=Math.max(120,im.offsetWidth)*1.5,f=((Math.round(-dx/w*36)%36)+36)%36;d.f=f;x.__p=null;x.style.animation="none";x.style.backgroundImage='url("'+d.u+'")';x.style.backgroundPosition=(f%6)*20+"% "+(f/6|0)*20+"%";im.style.visibility="hidden";},{passive:true});
function crDrop(e){var d=CRD;CRD=null;if(!d||!d.on)return;CRNC=Date.now();if(!d.u){crPlay(d.id,{s:.6});return;}var ms=SHM[d.k][1],P=CRP[d.id]={k:d.k,u:d.u,ms:ms,n:1,t0:Date.now()-d.f/36*ms};crEls(d.id).forEach(function(im){if(im.__x)im.__x.__p=null;crShow(im,P);});P.to=setTimeout(function(){if(CRP[d.id]===P){delete CRP[d.id];crEls(d.id).forEach(crOff);}},Math.max(0,ms-d.f/36*ms)+30);if(L.mode==="player"&&d.id==="t"+L.myTeam)crSend();}
document.addEventListener("pointerup",crDrop);document.addEventListener("pointercancel",crDrop);
document.addEventListener("click",function(e){if(Date.now()-CRNC<350)return;var m=crAt(e);if(m)crTap(m);});
