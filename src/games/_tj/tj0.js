/* ===== التجربة السريعة (وضع المطور) =====
   الرابط آخره #solo&tj=اللعبة.العدد.المرحلة ويفتح بس في جهاز انفتح فيه وضع المطور.
   ذاكرة الصفحة في التجربة مؤقتة: تقرأ إعدادات الجهاز، وما تكتب على الجلسة المحفوظة ولا السجل ولا الأسئلة المستعملة.
   أول ملف في الترتيب عشان يسبق أي شي يقرأ الذاكرة. */
var TJ=(function(){var m=/(?:^#|&)tj=(\w+)\.(\d+)\.(\d)/.exec(location.hash);if(!m)return null;
 try{var R=window.localStorage;if((R.getItem(BR.sp+"dev")||"").length!==16)return null;
  var mem={},blank=function(k){return k.indexOf(BR.hub)===0||[BR.sp+"tv",BR.sp+"rv_"+BR.id,BR.sp+"rep_"+BR.id,BR.sp+"st_"+BR.id].indexOf(k)>=0;},
   keep=function(k){return [BR.sp+"dev",BR.sp+"dvb",BR.sp+"ghk",BR.sp+"draft_"+BR.id,BR.sp+"pub_"+BR.id,BR.sp+"cs_"+BR.id].indexOf(k)>=0;},
   S={getItem:function(k){k=String(k);return keep(k)?R.getItem(k):Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:blank(k)?null:R.getItem(k);},
    setItem:function(k,v){k=String(k);if(keep(k))R.setItem(k,v);else mem[k]=String(v);},removeItem:function(k){k=String(k);if(keep(k))R.removeItem(k);else mem[k]=null;},clear:function(){mem={};},key:function(i){return R.key(i);}};
  Object.defineProperty(S,"length",{get:function(){return R.length;}});
  Object.defineProperty(window,"localStorage",{value:S,configurable:true});if(window.localStorage!==S)return null;
 }catch(e){return null;}
 return {g:m[1],n:Math.max(2,Math.min(12,+m[2])),s:+m[3]};})();
