/* وسيط وهمي للتجربة فقط: يستبدل الاتصال الخارجي بقناة داخل المتصفح */
(function(){var BC=new BroadcastChannel("fakemqtt"),ALL=[],dec=new TextDecoder();
function b64(u){var s="";for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s);}
function ub(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function match(f,t){if(f===t)return true;if(f.slice(-1)==="#")return t.indexOf(f.slice(0,-1))===0;var a=f.split("/"),b=t.split("/");if(a.length!==b.length)return false;for(var i=0;i<a.length;i++)if(a[i]!=="+"&&a[i]!==b[i])return false;return true;}
function rd(u){var mul=1,len=0,i=1,ch;do{ch=u[i++];len+=(ch&127)*mul;mul*=128;}while(ch&128);return {p:u.slice(i,i+len),t:u[0]};}
function F(url){var w=this;w.readyState=0;w.subs=[];w.binaryType="arraybuffer";ALL.push(w);setTimeout(function(){w.readyState=1;w.onopen&&w.onopen({});},30+Math.random()*200);}
F.prototype.give=function(bytes){var w=this;if(w.readyState!==1)return;var c=bytes.slice();setTimeout(function(){if(w.readyState===1&&w.onmessage)w.onmessage({data:c.buffer});},0);};
F.prototype.got=function(topic,bytes){if(this.subs.some(function(f){return match(f,topic);}))this.give(bytes);};
F.prototype.send=function(d){var w=this,x=rd(new Uint8Array(d)),ty=x.t>>4,p=x.p;
 if(ty===1)w.give(new Uint8Array([0x20,2,0,0]));
 else if(ty===8){var tl=(p[2]<<8)|p[3],f=dec.decode(p.slice(4,4+tl));w.subs.push(f);w.give(new Uint8Array([0x90,3,p[0],p[1],0]));
  for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf("fkr:")===0&&match(f,k.slice(4)))w.give(ub(localStorage.getItem(k)));}}
 else if(ty===3){var tl2=(p[0]<<8)|p[1],topic=dec.decode(p.slice(2,2+tl2)),u=new Uint8Array(d),pay=p.length-2-tl2;
  if(x.t&1){try{if(pay>0)localStorage.setItem("fkr:"+topic,b64(u));else localStorage.removeItem("fkr:"+topic);}catch(e){}}
  var nb=u.slice();nb[0]=0x30;BC.postMessage({t:topic,b:nb});ALL.forEach(function(o){o.got(topic,nb);});}
 else if(ty===12)w.give(new Uint8Array([0xD0,0]));};
F.prototype.close=function(){if(this.readyState>1)return;this.readyState=3;var w=this;ALL=ALL.filter(function(o){return o!==w;});setTimeout(function(){w.onclose&&w.onclose({code:1000});},0);};
BC.onmessage=function(e){ALL.forEach(function(o){o.got(e.data.t,e.data.b);});};
window.WebSocket=F;})();
