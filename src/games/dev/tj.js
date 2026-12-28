/* ===== وضع المطور: التجربة السريعة =====
   تفتح في صفحة ثانية (tj0.js يعزل ذاكرتها)، بأسر وهمية، ولاعب آلي (tjbot.js) يمشي باللعبة خطوة أو لنهايتها */
var TJR=null,TJE=null,TJT=0;
function tjInd(g){return SOLOG.indexOf(g)>=0;}
function tjOpen(g,s){var n=Math.max(tjInd(g)?6:2,L.tjN||4);try{window.open(location.href.split("#")[0]+"#solo&tj="+g+"."+n+"."+s,"_blank");}catch(e){}}
function vDevTj(){if(TJ)return '<p>أنت الحين في تجربة «'+esc(gname(TJ.g))+'». ما يُحسب منها شي ولا تتأثر جلستكم.</p>'+tjPick();return '<p class="muted">تفتح في صفحة ثانية بأسر وهمية، وما تتأثر جلستكم ولا تُحسب في الإحصاءات.</p>'+tjPick();}
function tjPick(){var g=L.tjG||(dvGame()?rpGame():"")||"sj",n=L.tjN||4;if(!GAMES.some(function(x){return x.id===g;}))g=GAMES[0].id;
 return '<div class="opt"><span class="n">🎮 اللعبة</span><select data-tjg="1" style="flex:1;min-width:0">'+GAMES.map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===g?' selected':'')+'>'+esc(x.name)+'</option>';}).join("")+'</select></div>'
 +'<div class="opt"><span class="n">'+(tjInd(g)?'🙋 اللاعبون':'👥 الأسر')+'</span><div class="step" style="margin:0"><button class="sm" data-a="dv_tjn" data-v="-1" aria-label="أقل">−</button><b>'+ar(tjInd(g)?Math.max(6,n):n)+'</b><button class="sm" data-a="dv_tjn" data-v="1" aria-label="أكثر">+</button></div></div>'
 +'<div class="top" style="gap:6px;flex-wrap:wrap;margin-top:10px"><button class="sm g" data-a="dv_tj" data-k="'+esc(g)+'" data-v="0">▶️ من البداية</button><button class="sm g" data-a="dv_tj" data-k="'+esc(g)+'" data-v="1">⏩ من وسطها</button><button class="sm g" data-a="dv_tj" data-k="'+esc(g)+'" data-v="2">🏆 شاشة الفائز</button></div><p class="muted" style="margin-top:10px">أجوبة اللاعبين من جوالاتهم ما تظهر في التجربة، لأنها على جهاز واحد.</p>';}
function tjAct(a,el,v){if(a==="dv_tj"){tjOpen(el.dataset.k,v||0);return "local";}if(a==="dv_tjn"){L.tjN=Math.max(2,Math.min(8,(L.tjN||4)+v));render();return "local";}return false;}
/* ---------- داخل التجربة ---------- */
function tjSync(){if(!TJ||!devOn())return;if(!TJ.on){TJ.on=1;setTimeout(tjStart,60);return;}
 if(!TJE){TJE=document.createElement("div");TJE.id="tjb";document.body.appendChild(TJE);TJE.addEventListener("click",function(e){var b=e.target.closest("[data-t]");if(b)tjBtn(b.dataset.t);});
  /* إذا لعب بيده يصغر الشريط لحاله، عشان ما يغطي أزرار اللعبة */
  document.addEventListener("pointerdown",function(e){if(TJ.min||TJR||!e.target.closest||e.target.closest("#tjb,#dvb,#dvr"))return;TJ.min=true;setTimeout(tjSync,350);},true);}
 var run=TJR&&TJR.id,h=TJ.min?'<button class="sm" data-t="min" aria-label="أظهر أزرار التجربة">🧪</button>':'<b>🧪 تجربة</b>'+(run?'<button class="sm" data-t="stop">⏸️ وقّف</button>'+(TJR.mid?'<span>نوصل لوسط اللعبة…</span>':''):'<button class="sm" data-t="step">⏭️ خطوة</button><button class="sm" data-t="auto">▶️ تلعب لحالها</button><button class="sm" data-t="win">🏆 الفائز</button><button class="sm" data-t="again">🔁 من البداية</button><button class="sm" data-t="other">🎮 لعبة ثانية</button>')+'<button class="sm" data-t="min" aria-label="صغّر">−</button>';
 if(TJE._h!==h){TJE._h=h;TJE.innerHTML=h;}TJE.classList.toggle("m",!!TJ.min);}
function tjStart(){if(!GAMES.some(function(x){return x.id===TJ.g;})){TJ.g="sj";}G.indiv=tjInd(TJ.g);L.nTeams=G.indiv?Math.max(6,TJ.n):Math.min(8,TJ.n);L.names=[];L.embs=[];L.cols=null;mk();resetGames();L.mode="host";if(TJ.g==="saalu"){L.saNames=G.teams.map(function(_,i){return "اللاعب "+ar(i+1);}).join("\n");G.sa.mode="pass";}G.v="home";startGame(TJ.g);
 TJB.on(TJ.st={id:TJ.g,n:0,log:[]});render();if(TJ.s===1)tjRun({mid:1,tick:70});else if(TJ.s===2)tjWin();}
function tjStop(){if(TJR){clearInterval(TJR.id);TJR=null;}tjSync();}
function tjWin(){tjStop();G.teams.forEach(function(t){t.s=(1+Math.floor(Math.random()*12))*100;});G.v="win";fxSet("conf");commit();render();}
/* o.mid: يوقف بعد ٤ أسئلة أو ٣٠ ضغطة. o.one: خطوة وحدة. غيرها يكمل لين النهاية */
function tjRun(o){tjStop();var st=TJ.st,n0=st.n,rv=RV.length,t0=Date.now(),last=st.n,at=Date.now(),R={mid:o.mid};TJR=R;
 R.id=setInterval(function(){if(TJR!==R)return;var r=null,hb=G.hwo?app.querySelector('button[data-a="howx"]'):G.v==="how"?app.querySelector('[data-a="howgo"]'):null;if(hb){st.n++;hb.click();}else try{var f=TJB.P[TJ.g];r=f?f({q:6}):"end";}catch(e){r="stuck";}
  if(st.n!==last){last=st.n;at=Date.now();}
  if(r==="end"){tjStop();if(!o.mid&&!o.one&&G.v!=="win"){G.v="win";fxSet("conf");commit();render();}else if(o.one&&G.v!=="win")toast("🧪 انتهت اللعبة، اضغط «الفائز»");return;}
  if(o.one&&st.n>n0||o.mid&&(RV.length-rv>=4||st.n-n0>=30)){tjStop();return;}
  if(r==="stuck"||Date.now()-at>(o.one?6000:20000)){tjStop();toast("🧪 وقفت هنا، كمّلها بيدك");}},o.tick);tjSync();}
function tjBtn(k){if(k==="min"){TJ.min=!TJ.min;tjSync();}else if(k==="stop")tjStop();else if(k==="step")tjRun({one:1,tick:90});else if(k==="auto")tjRun({tick:900});else if(k==="win")tjWin();else if(k==="again"){location.reload();}else if(k==="other"){tjStop();dvOpen();L.dTab="tj";render();}}
