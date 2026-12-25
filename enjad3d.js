(()=>{var Vp=0,zu=1,Wp=2;var Go=1,Xs=2,Ma=3,Yi=0,tn=1,Ht=2,wr=0,Ea=1,mi=2,Gu=3,Vu=4,qp=5;var Rr=100,Xp=101,jp=102,Kp=103,Yp=104,Jp=200,Zp=201,$p=202,Qp=203,Wu=204,qu=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,am=212,om=213,cm=214,Zc=0,$c=1,Qc=2,aa=3,el=4,tl=5,nl=6,il=7,Rl=0,lm=1,hm=2,Ji=0,Xu=1,ju=2,Ku=3,Zi=4,Yu=5,Ju=6,Zu=7,Tu="attached",um="detached",$u=300,Ar=301,Sa=302,Al=303,Cl=304,an=1e3,Xn=1001,oa=1002,on=1003,Pl=1004;var Cr=1005;var fn=1006,Ta=1007;var gi=1008;var $n=1009,Qu=1010,ed=1011,wa=1012,Il=1013,Pi=1014,hi=1015,Ii=1016,Ll=1017,Dl=1018,Pr=1020,td=35902,nd=35899,id=1021,sd=1022,bi=1023,fs=1026,vs=1027,Nl=1028,Fl=1029,js=1030,Ul=1031;var Ol=1033,Vo=33776,Wo=33777,qo=33778,Xo=33779,kl=35840,Bl=35841,Hl=35842,zl=35843,Gl=36196,Vl=37492,Wl=37496,ql=37488,Xl=37489,jo=37490,jl=37491,Kl=37808,Yl=37809,Jl=37810,Zl=37811,$l=37812,Ql=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,ch=36492,lh=36494,hh=36495,uh=36283,dh=36284,Ko=36285,fh=36286;var fr=2300,pr=2301,Yc=2302,wu=2303,Ru=2400,Au=2401,Cu=2402,dm=2500;var rd=0,Yo=1,Ra=2,fm=3200;var Jo=0,pm=1,xi="",rt="srgb",Hn="srgb-linear",fo="linear",Ut="srgb";var Jc=7680;var mm=519,gm=512,bm=513,xm=514,ad=515,ym=516,_m=517,od=518,cd=519,ld=35044,hd=35048;var ud="300 es",fi=2e3,ca=2001;function Cg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vm(){let i=la("canvas");return i.style.display="block",i}var jf={},ha=null;function po(...i){let e="THREE."+i.shift();ha?ha("log",e,...i):console.log(e,...i)}function Mm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Mm(i);let e="THREE."+i.shift();if(ha)ha("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Mm(i);let e="THREE."+i.shift();if(ha)ha("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){let e=i.join(" ");e in jf||(jf[e]=!0,Ke(...i))}function Em(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sm={[Zc]:Zc,[Qc]:nl,[el]:el,[aa]:tl,[$c]:$c,[nl]:Qc,[il]:il,[tl]:aa},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kf=1234567,co=Math.PI/180,mr=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function dd(i,e){return(i%e+e)%e}function Ig(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lg(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function Dg(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function Ng(i,e=1){return e-Math.abs(dd(i,e*2)-e)}function Fg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Og(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kg(i,e){return i+Math.random()*(e-i)}function Bg(i){return i*(.5-Math.random())}function Hg(i){i!==void 0&&(Kf=i);let e=Kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zg(i){return i*co}function Gg(i){return i*mr}function Vg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ph(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,e){if(e.constructor===Float32Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function md(i,e){if(e.constructor===Float32Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var yi={DEG2RAD:co,RAD2DEG:mr,generateUUID:Li,clamp:_t,euclideanModulo:dd,mapLinear:Ig,inverseLerp:Lg,lerp:lo,damp:Dg,pingpong:Ng,smoothstep:Fg,smootherstep:Ug,randInt:Og,randFloat:kg,randFloatSpread:Bg,seededRandom:Hg,degToRad:zg,radToDeg:Gg,isPowerOfTwo:Vg,ceilPowerOfTwo:Wg,floorPowerOfTwo:fd,setQuaternionFromProperEuler:qg,normalize:md,denormalize:pd},ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*b;g<0&&(d=-d,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zh=new I,Yf=new Kt,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=s[0],g=s[3],m=s[6],x=s[1],_=s[4],y=s[7],E=s[2],M=s[5],v=s[8];return r[0]=a*b+o*x+l*E,r[3]=a*g+o*_+l*M,r[6]=a*m+o*y+l*v,r[1]=c*b+h*x+u*E,r[4]=c*g+h*_+u*M,r[7]=c*m+h*y+u*v,r[2]=d*b+f*x+p*E,r[5]=d*g+f*_+p*M,r[8]=d*m+f*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$h=new lt,Jf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xg(){let i={enabled:!0,workingColorSpace:Hn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hn]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:Jf,fromXYZ:Zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Jf,fromXYZ:Zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}}),i}var vt=Xg();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=la("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jg=0,ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qh(s[a].image)):r.push(Qh(s[a]))}else r=Qh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Kg=0,eu=new I,pn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=fn,a=gi,o=bi,l=$n,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Li(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=$u;pn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,E=(m+1)/2,M=(h+d)/4,v=(u+b)/4,S=(p+g)/4;return _>y&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ua(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),a=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yg,e,Jg)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ds.crossVectors(n,ti),Ds.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ds.crossVectors(n,ti)),Ds.normalize(),yc.crossVectors(ti,Ds),s[0]=Ds.x,s[4]=yc.x,s[8]=ti.x,s[1]=Ds.y,s[5]=yc.y,s[9]=ti.y,s[2]=Ds.z,s[6]=yc.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],x=n[3],_=n[7],y=n[11],E=n[15],M=s[0],v=s[4],S=s[8],D=s[12],C=s[1],A=s[5],F=s[9],q=s[13],O=s[2],N=s[6],G=s[10],H=s[14],Q=s[3],Y=s[7],L=s[11],k=s[15];return r[0]=a*M+o*C+l*O+c*Q,r[4]=a*v+o*A+l*N+c*Y,r[8]=a*S+o*F+l*G+c*L,r[12]=a*D+o*q+l*H+c*k,r[1]=h*M+u*C+d*O+f*Q,r[5]=h*v+u*A+d*N+f*Y,r[9]=h*S+u*F+d*G+f*L,r[13]=h*D+u*q+d*H+f*k,r[2]=p*M+b*C+g*O+m*Q,r[6]=p*v+b*A+g*N+m*Y,r[10]=p*S+b*F+g*G+m*L,r[14]=p*D+b*q+g*H+m*k,r[3]=x*M+_*C+y*O+E*Q,r[7]=x*v+_*A+y*N+E*Y,r[11]=x*S+_*F+y*G+E*L,r[15]=x*D+_*q+y*H+E*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],x=l*f-c*d,_=o*f-c*u,y=o*d-l*u,E=a*f-c*h,M=a*d-l*h,v=a*u-o*h;return t*(b*x-g*_+m*y)-n*(p*x-g*E+m*M)+s*(p*_-b*E+m*v)-r*(p*y-b*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],x=t*o-n*a,_=t*l-s*a,y=t*c-r*a,E=n*l-s*o,M=n*c-r*o,v=s*c-r*l,S=h*b-u*p,D=h*g-d*p,C=h*m-f*p,A=u*g-d*b,F=u*m-f*b,q=d*m-f*g,O=x*q-_*F+y*A+E*C-M*D+v*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/O;return e[0]=(o*q-l*F+c*A)*N,e[1]=(s*F-n*q-r*A)*N,e[2]=(b*v-g*M+m*E)*N,e[3]=(d*M-u*v-f*E)*N,e[4]=(l*C-a*q-c*D)*N,e[5]=(t*q-s*C+r*D)*N,e[6]=(g*y-p*v-m*_)*N,e[7]=(h*v-d*y+f*_)*N,e[8]=(a*F-o*C+c*S)*N,e[9]=(n*C-t*F-r*S)*N,e[10]=(p*M-b*y+m*x)*N,e[11]=(u*y-h*M-f*x)*N,e[12]=(o*D-a*A-l*S)*N,e[13]=(t*A-n*D+s*S)*N,e[14]=(b*_-p*E-g*x)*N,e[15]=(h*E-u*_+d*x)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,g=a*u,m=o*u,x=l*c,_=l*h,y=l*u,E=n.x,M=n.y,v=n.z;return s[0]=(1-(b+m))*E,s[1]=(f+y)*E,s[2]=(p-_)*E,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+m))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(p+_)*v,s[9]=(g-x)*v,s[10]=(1-(d+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),l=Gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,h=1/o,u=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===fi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ca)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===fi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===ca)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gr=new I,Ti=new We,Yg=new I(0,0,0),Jg=new I(1,1,1),Ds=new I,yc=new I,ti=new I,$f=new We,Qf=new Kt,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $f.makeRotationFromQuaternion(e),this.setFromRotationMatrix($f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zg=0,ep=new I,Vr=new Kt,rs=new We,_c=new I,Ya=new I,$g=new I,Qg=new Kt,tp=new I(1,0,0),np=new I(0,1,0),ip=new I(0,0,1),sp={type:"added"},eb={type:"removed"},Wr={type:"childadded",child:null},tu={type:"childremoved",child:null},qt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new jn,n=new Kt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new lt}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(tp,e)}rotateY(e){return this.rotateOnAxis(np,e)}rotateZ(e){return this.rotateOnAxis(ip,e)}translateOnAxis(e,t){return ep.copy(e).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tp,e)}translateY(e){return this.translateOnAxis(np,e)}translateZ(e){return this.translateOnAxis(ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_c.copy(e):_c.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Ya,_c,this.up):rs.lookAt(_c,Ya,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(rs),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sp),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eb),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sp),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,Qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qt.DEFAULT_UP=new I(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tb={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},vc={h:0,s:0,l:0};function nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=dd(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nu(a,r,e+1/3),this.g=nu(a,r,e),this.b=nu(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=rt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=Tm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return vt.workingToColorSpace(Ln.copy(this),e),Math.round(_t(Ln.r*255,0,255))*65536+Math.round(_t(Ln.g*255,0,255))*256+Math.round(_t(Ln.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=rt){vt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(vc);let n=lo(Ns.h,vc.h,t),s=lo(Ns.s,vc.s,t),r=lo(Ns.l,vc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ce;Ce.NAMES=Tm;var gr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},go=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zn=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new I,as=new I,iu=new I,os=new I,qr=new I,Xr=new I,rp=new I,su=new I,ru=new I,au=new I,ou=new Bt,cu=new Bt,lu=new Bt,us=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),as.subVectors(n,t),iu.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(as),l=wi.dot(iu),c=as.dot(as),h=as.dot(iu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ou.setScalar(0),cu.setScalar(0),lu.setScalar(0),ou.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,n),lu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ou,r.x),a.addScaledVector(cu,r.y),a.addScaledVector(lu,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),as.subVectors(e,t),wi.cross(as).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),wi.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qr.subVectors(s,n),Xr.subVectors(r,n),su.subVectors(e,n);let l=qr.dot(su),c=Xr.dot(su);if(l<=0&&c<=0)return t.copy(n);ru.subVectors(e,s);let h=qr.dot(ru),u=Xr.dot(ru);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(qr,a);au.subVectors(e,r);let f=qr.dot(au),p=Xr.dot(au);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Xr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return rp.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(rp,o);let m=1/(g+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(qr,a).addScaledVector(Xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mc.copy(n.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),Ec.subVectors(this.max,Ja),jr.subVectors(e.a,Ja),Kr.subVectors(e.b,Ja),Yr.subVectors(e.c,Ja),Fs.subVectors(Kr,jr),Us.subVectors(Yr,Kr),cr.subVectors(jr,Yr);let t=[0,-Fs.z,Fs.y,0,-Us.z,Us.y,0,-cr.z,cr.y,Fs.z,0,-Fs.x,Us.z,0,-Us.x,cr.z,0,-cr.x,-Fs.y,Fs.x,0,-Us.y,Us.x,0,-cr.y,cr.x,0];return!hu(t,jr,Kr,Yr,Ec)||(t=[1,0,0,0,1,0,0,0,1],!hu(t,jr,Kr,Yr,Ec))?!1:(Sc.crossVectors(Fs,Us),t=[Sc.x,Sc.y,Sc.z],hu(t,jr,Kr,Yr,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new I,new I,new I,new I,new I,new I,new I,new I],Ri=new I,Mc=new si,jr=new I,Kr=new I,Yr=new I,Fs=new I,Us=new I,cr=new I,Ja=new I,Ec=new I,Sc=new I,lr=new I;function hu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){lr.fromArray(i,r);let o=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ln=new I,Tc=new ae,nb=0,Ot=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ld,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tc.fromBufferAttribute(this,t),Tc.applyMatrix3(e),this.setXY(t,Tc.x,Tc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):md(e,this.array)}};var bo=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},ib=new si,Za=new I,uu=new I,Kn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ib.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Za,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(uu)),this.expandByPoint(Za.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sb=0,di=new We,du=new qt,Jr=new I,ni=new si,$a=new si,vn=new I,Tt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cg(e)?xo:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(ni.min,$a.min),ni.expandByPoint(vn),vn.addVectors(ni.max,$a.max),ni.expandByPoint(vn)):(ni.expandByPoint($a.min),ni.expandByPoint($a.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vn.fromBufferAttribute(o,c),l&&(Jr.fromBufferAttribute(e,c),vn.add(Jr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new I,l[D]=new I;let h=new I,u=new I,d=new I,f=new ae,p=new ae,b=new ae,g=new I,m=new I;function x(D,C,A){c[D]=c[C]=c[A]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),b.fromBufferAttribute(r,A),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let F=1/(p.x*b.y-b.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(F),o[D].add(g),o[C].add(g),o[A].add(g),l[D].add(m),l[C].add(m),l[A].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,C=_.length;D<C;++D){let A=_[D],F=A.start,q=A.count;for(let O=F,N=F+q;O<N;O+=3)x(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new I,E=new I,M=new I,v=new I;function S(D){M.fromBufferAttribute(s,D),v.copy(M);let C=o[D];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),E.crossVectors(v,C);let F=E.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,F)}for(let D=0,C=n.count;D<C;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ot(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ld,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ap(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new I,Bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):md(e,this.data.array)}},fu=new I,rb=new I,ab=new lt,Ai=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fu.subVectors(n,t).cross(rb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ab.getNormalMatrix(e),s=this.coplanarPoint(fu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ob=0,Dn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Ea,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=qu,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jc,this.stencilZFail=Jc,this.stencilZPass=Jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pa=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zr,Qa=new I,$r=new I,Qr=new I,ea=new ae,eo=new ae,wm=new We,wc=new I,to=new I,Rc=new I,op=new ae,pu=new ae,cp=new ae,yo=class extends qt{constructor(e=new pa){if(super(),this.isSprite=!0,this.type="Sprite",Zr===void 0){Zr=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new br(t,5);Zr.setIndex([0,1,2,0,2,3]),Zr.setAttribute("position",new Bs(n,3,0,!1)),Zr.setAttribute("uv",new Bs(n,2,3,!1))}this.geometry=Zr,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),wm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Qr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ac(wc.set(-.5,-.5,0),Qr,a,$r,s,r),Ac(to.set(.5,-.5,0),Qr,a,$r,s,r),Ac(Rc.set(.5,.5,0),Qr,a,$r,s,r),op.set(0,0),pu.set(1,0),cp.set(1,1);let o=e.ray.intersectTriangle(wc,to,Rc,!1,Qa);if(o===null&&(Ac(to.set(-.5,.5,0),Qr,a,$r,s,r),pu.set(0,1),o=e.ray.intersectTriangle(wc,Rc,to,!1,Qa),o===null))return;let l=e.ray.origin.distanceTo(Qa);l<e.near||l>e.far||t.push({distance:l,point:Qa.clone(),uv:us.getInterpolation(Qa,wc,to,Rc,op,pu,cp,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ac(i,e,t,n,s,r){ea.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*ea.x-s*ea.y,eo.y=s*ea.x+r*ea.y):eo.copy(ea),i.copy(e),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(wm)}var ls=new I,mu=new I,Cc=new I,Pc=new I,Hs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mu.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Pc.copy(this.origin).sub(mu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cc),o=Pc.dot(this.direction),l=-Pc.dot(Cc),c=Pc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mu).addScaledVector(Cc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,x=n.y-a.y,_=n.z-a.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(h),v,S,D,C,A,F,q,O,N,G,H,Q;if(y>=E&&y>=M?(D=l,F=u,N=p,Q=m,l>=0?(v=c,S=h,C=d,A=f,q=b,O=g,G=x,H=_):(v=h,S=c,C=f,A=d,q=g,O=b,G=_,H=x)):E>=M?(D=c,F=d,N=b,Q=x,c>=0?(v=h,S=l,C=f,A=u,q=g,O=p,G=_,H=m):(v=l,S=h,C=u,A=f,q=p,O=g,G=m,H=_)):(D=h,F=f,N=g,Q=_,h>=0?(v=l,S=c,C=u,A=d,q=p,O=b,G=m,H=x):(v=c,S=l,C=d,A=u,q=b,O=p,G=x,H=m)),D===0)return null;let Y=v/D,L=S/D,k=1/D,K=C-Y*F,Z=A-L*F,z=q-Y*N,te=O-L*N,de=G-Y*Q,pe=H-L*Q,ge=de*te-pe*z,Oe=K*pe-Z*de,at=z*Z-te*K;if(s){if(ge<0||Oe<0||at<0)return null}else if((ge<0||Oe<0||at<0)&&(ge>0||Oe>0||at>0))return null;let Te=ge+Oe+at;if(Te===0)return null;let Qe=k*(ge*F+Oe*N+at*Q);return(Te>0?Qe<0:Qe>0)?null:this.at(Qe/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lp=new We,hr=new Hs,Ic=new Kn,hp=new I,Lc=new I,Dc=new I,Nc=new I,gu=new I,Fc=new I,up=new I,Uc=new I,se=class extends qt{constructor(e=new Tt,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(gu.fromBufferAttribute(u,e),a?Fc.addScaledVector(gu,h):Fc.addScaledVector(gu.sub(t),h))}t.add(Fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(Ic.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Ic,hp)===null||hr.origin.distanceToSquared(hp)>(e.far-e.near)**2))&&(lp.copy(r).invert(),hr.copy(e.ray).applyMatrix4(lp),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=_;y<E;y+=3){let M=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=Oc(this,m,e,n,c,h,u,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let x=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=Oc(this,a,e,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=_;y<E;y+=3){let M=y,v=y+1,S=y+2;s=Oc(this,m,e,n,c,h,u,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let x=g,_=g+1,y=g+2;s=Oc(this,a,e,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function cb(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Yi,o),l===null)return null;Uc.copy(o),Uc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uc);return c<t.near||c>t.far?null:{distance:c,point:Uc.clone(),object:i}}function Oc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Lc),i.getVertexPosition(l,Dc),i.getVertexPosition(c,Nc);let h=cb(i,e,t,n,Lc,Dc,Nc,up);if(h){let u=new I;us.getBarycoord(up,Lc,Dc,Nc,u),s&&(h.uv=us.getInterpolatedAttribute(s,o,l,c,u,new ae)),r&&(h.uv1=us.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.normal=us.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};us.getNormal(Lc,Dc,Nc,d.normal),h.face=d,h.barycoord=u}return h}var no=new Bt,dp=new Bt,fp=new Bt,lb=new Bt,pp=new We,kc=new I,bu=new Kn,mp=new We,xu=new Hs,_o=class extends se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingBox.expandByPoint(kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingSphere.expandByPoint(kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(s),e.ray.intersectsSphere(bu)!==!1&&(mp.copy(s).invert(),xu.copy(e.ray).applyMatrix4(mp),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dp.fromBufferAttribute(s.attributes.skinIndex,e),fp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(no.copy(t),t.set(0,0,0,0)):(no.set(t.x,t.y,t.z,1),t.set(0,0,0)),no.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fp.getComponent(r);if(a!==0){let o=dp.getComponent(r);pp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(lb.copy(no).applyMatrix4(pp),a)}}return t.isVector4&&(t.w=no.w),t.applyMatrix4(this.bindMatrixInverse)}},ma=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ga=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=on,h=on,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gp=new We,hb=new We,vo=class i{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:hb;gp.multiplyMatrices(o,t[r]),gp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ga(t,e,e,bi,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new ma),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ps=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new We,bp=new We,Bc=[],xp=new si,ub=new We,io=new se,so=new Kn,Gn=class extends se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ub)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),xp.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),so.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),bp.multiplyMatrices(n,ta),io.matrixWorld=bp,io.raycast(e,Bc);for(let a=0,o=Bc.length;a<o;a++){let l=Bc[a];l.instanceId=r,l.object=this,t.push(l)}Bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,Nl,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new Kn,db=new ae(.5,.5),Hc=new I,zs=class{constructor(e=new Ai,t=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],g=r[10],m=r[11],x=r[12],_=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-p,E-x).normalize(),s[1].setComponents(c+a,f+h,m+p,E+x).normalize(),s[2].setComponents(c+o,f+u,m+b,E+_).normalize(),s[3].setComponents(c-o,f-u,m-b,E-_).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,E-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,E-y).normalize(),t===fi)s[5].setComponents(c+l,f+d,m+g,E+y).normalize();else if(t===ca)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=db.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hc.x=s.normal.x>0?e.max.x:e.min.x,Hc.y=s.normal.y>0?e.max.y:e.min.y,Hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yp=new We,ol=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(yp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gs=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new I,ll=new I,_p=new We,ro=new Hs,zc=new Kn,yu=new I,vp=new I,xr=class extends qt{constructor(e=new Tt,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cl.fromBufferAttribute(t,s-1),ll.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cl.distanceTo(ll);e.setAttribute("lineDistance",new tt(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(s),zc.radius+=r,e.ray.intersectsSphere(zc)===!1)return;_p.copy(s).invert(),ro.copy(e.ray).applyMatrix4(_p);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=h.getX(b),x=h.getX(b+1),_=Gc(this,e,ro,l,m,x,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(f),m=Gc(this,e,ro,l,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=Gc(this,e,ro,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Gc(this,e,ro,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(cl.fromBufferAttribute(o,s),ll.fromBufferAttribute(o,r),t.distanceSqToSegment(cl,ll,yu,vp)>n)return;yu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yu);if(!(c<e.near||c>e.far))return{distance:c,point:vp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mp=new I,Ep=new I,yr=class extends xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),Ep.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mp.distanceTo(Ep);e.setAttribute("lineDistance",new tt(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vs=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sp=new We,Pu=new Hs,Vc=new Kn,Wc=new I,Ws=class extends qt{constructor(e=new Tt,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(s),Vc.radius+=r,e.ray.intersectsSphere(Vc)===!1)return;Sp.copy(s).invert(),Pu.copy(e.ray).applyMatrix4(Sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let g=c.getX(p);Wc.fromBufferAttribute(u,g),Tp(Wc,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Wc.fromBufferAttribute(u,p),Tp(Wc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tp(i,e,t,n,s,r,a){let o=Pu.distanceSqToPoint(i);if(o<t){let l=new I;Pu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Eo=class extends pn{constructor(e=[],t=Ar,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ft=class extends pn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends pn{constructor(e,t,n=Pi,s,r,a,o=on,l=on,c,h=fs,u=1){if(h!==fs&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},So=class extends ms{constructor(e,t=Pi,n=Ar,s,r,a=on,o=on,l,c=fs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qe=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function p(b,g,m,x,_,y,E,M,v,S,D){let C=y/v,A=E/S,F=y/2,q=E/2,O=M/2,N=v+1,G=S+1,H=0,Q=0,Y=new I;for(let L=0;L<G;L++){let k=L*A-q;for(let K=0;K<N;K++){let Z=K*C-F;Y[b]=Z*x,Y[g]=k*_,Y[m]=O,c.push(Y.x,Y.y,Y.z),Y[b]=0,Y[g]=0,Y[m]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(K/v),u.push(1-L/S),H+=1}}for(let L=0;L<S;L++)for(let k=0;k<v;k++){let K=d+k+N*L,Z=d+k+N*(L+1),z=d+(k+1)+N*(L+1),te=d+(k+1)+N*L;l.push(K,Z,te),l.push(Z,z,te),Q+=6}o.addGroup(f,Q,D),f+=Q,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vi=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$e=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],g=n/2,m=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function x(){let y=new I,E=new I,M=0,v=(t-e)/n;for(let S=0;S<=r;S++){let D=[],C=S/r,A=C*(t-e)+e;for(let F=0;F<=s;F++){let q=F/s,O=q*l+o,N=Math.sin(O),G=Math.cos(O);E.x=A*N,E.y=-C*n+g,E.z=A*G,u.push(E.x,E.y,E.z),y.set(N,v,G).normalize(),d.push(y.x,y.y,y.z),f.push(q,1-C),D.push(p++)}b.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let C=b[D][S],A=b[D+1][S],F=b[D+1][S+1],q=b[D][S+1];(e>0||D!==0)&&(h.push(C,A,q),M+=3),(t>0||D!==r-1)&&(h.push(A,F,q),M+=3)}c.addGroup(m,M,0),m+=M}function _(y){let E=p,M=new ae,v=new I,S=0,D=y===!0?e:t,C=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let A=p;for(let F=0;F<=s;F++){let O=F/s*l+o,N=Math.cos(O),G=Math.sin(O);v.x=D*G,v.y=g*C,v.z=D*N,u.push(v.x,v.y,v.z),d.push(0,C,0),M.x=N*.5+.5,M.y=G*.5*C+.5,f.push(M.x,M.y),p++}for(let F=0;F<s;F++){let q=E+F,O=A+F;y===!0?h.push(O,O+1,q):h.push(O+1,O,q),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nn=class i extends $e{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hl=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new I,y=new I,E=new I;for(let M=0;M<t.length;M+=3)f(t[M+0],_),f(t[M+1],y),f(t[M+2],E),l(_,y,E,x)}function l(x,_,y,E){let M=E+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let D=x.clone().lerp(y,S/M),C=_.clone().lerp(y,S/M),A=M-S;for(let F=0;F<=A;F++)F===0&&S===M?v[S][F]=D:v[S][F]=D.clone().lerp(C,F/A)}for(let S=0;S<M;S++)for(let D=0;D<2*(M-S)-1;D++){let C=Math.floor(D/2);D%2===0?(d(v[S][C+1]),d(v[S+1][C]),d(v[S][C])):(d(v[S][C+1]),d(v[S+1][C+1]),d(v[S+1][C]))}}function c(x){let _=new I;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new I;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;a.push(y,1-E)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],E=a[x+4],M=Math.max(_,y,E),v=Math.min(_,y,E);M>.9&&v<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let x=new I,_=new I,y=new I,E=new I,M=new ae,v=new ae,S=new ae;for(let D=0,C=0;D<r.length;D+=9,C+=6){x.set(r[D+0],r[D+1],r[D+2]),_.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),M.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),E.copy(x).add(_).add(y).divideScalar(3);let A=g(E);b(M,C+0,x,A),b(v,C+2,_,A),b(S,C+4,y,A)}}function b(x,_,y,E){E<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new We;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(_t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends ba{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var wp=new I,Rp=new I,_u=new gd,vu=new gd,Mu=new gd,ai=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rp.subVectors(s[0],s[1]).add(s[0]),c=Rp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),_u.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,g),vu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,g),Mu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Mu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_u.calc(l),vu.calc(l),Mu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ap(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function fb(i,e){let t=1-i;return t*t*e}function pb(i,e){return 2*(1-i)*i*e}function mb(i,e){return i*i*e}function ho(i,e,t,n){return fb(i,e)+pb(i,t)+mb(i,n)}function gb(i,e){let t=1-i;return t*t*t*e}function bb(i,e){let t=1-i;return 3*t*t*i*e}function xb(i,e){return 3*(1-i)*i*i*e}function yb(i,e){return i*i*i*e}function uo(i,e,t,n,s){return gb(i,e)+bb(i,t)+xb(i,n)+yb(i,s)}var wo=class extends ri{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(uo(e,s.x,r.x,a.x,o.x),uo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends ri{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(uo(e,s.x,r.x,a.x,o.x),uo(e,s.y,r.y,a.y,o.y),uo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends ri{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends ri{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends ri{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(e,s.x,r.x,a.x),ho(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends ri{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(e,s.x,r.x,a.x),ho(e,s.y,r.y,a.y),ho(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ap(o,l.x,c.x,h.x,u.x),Ap(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:ai,CubicBezierCurve:wo,CubicBezierCurve3:dl,EllipseCurve:ba,LineCurve:Ro,LineCurve3:fl,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Co,SplineCurve:Po}),ml=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new pl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Io=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ao(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wo(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ba(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class extends Io{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Io().fromJSON(s))}return this}};function _b(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Rm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Tb(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Lo(r,a,t,o,l,c,0),a}function Rm(i,e,t,n,s){let r;if(s===Ub(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Cp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Cp(a/n|0,i[a],i[a+1],r);return r&&xa(r,r.next)&&(No(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xa(t,t.next)||$t(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Pb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mb(i,n,s,r):vb(i)){e.push(l.i,i.i,c.i),No(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Eb(_r(i),e),Lo(i,e,t,n,s,r,2)):a===2&&Sb(i,e,t,n,s,r):Lo(_r(i),e,t,n,s,r,1);break}}}function vb(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ao(s,o,r,l,a,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mb(i,e,t,n){let s=i.prev,r=i,a=i.next;if($t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),b=Math.max(o,l,c),g=Math.max(h,u,d),m=Iu(f,p,e,t,n),x=Iu(b,g,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&ao(o,h,l,u,c,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ao(o,h,l,u,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&ao(o,h,l,u,c,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ao(o,h,l,u,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Eb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!xa(n,s)&&Cm(n,t,t.next,s)&&Do(n,s)&&Do(s,n)&&(e.push(n.i,t.i,s.i),No(t),No(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function Sb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Db(a,o)){let l=Pm(a,o);a=_r(a,a.next),l=_r(l,l.next),Lo(a,e,t,n,s,r,0),Lo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Rm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lb(c))}s.sort(wb);for(let r=0;r<s.length;r++)t=Rb(s[r],t);return t}function wb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Rb(i,e){let t=Ab(i,e);if(!t)return e;let n=Pm(t,i);return _r(n,n.next),_r(t,t.next)}function Ab(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(xa(i,t))return t;do{if(xa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Am(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Do(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Cb(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Cb(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Pb(i,e,t,n){let s=i;do s.z===0&&(s.z=Iu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ib(s)}function Ib(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Iu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Am(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ao(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Am(i,e,t,n,s,r,a,o)}function Db(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nb(i,e)&&(Do(i,e)&&Do(e,i)&&Fb(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||xa(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xa(i,e){return i.x===e.x&&i.y===e.y}function Cm(i,e,t,n){let s=Xc($t(i,e,t)),r=Xc($t(i,e,n)),a=Xc($t(t,n,i)),o=Xc($t(t,n,e));return!!(s!==r&&a!==o||s===0&&qc(i,t,e)||r===0&&qc(i,n,e)||a===0&&qc(t,i,n)||o===0&&qc(t,e,n))}function qc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xc(i){return i>0?1:i<0?-1:0}function Nb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Fb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pm(i,e){let t=Lu(i.i,i.x,i.y),n=Lu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cp(i,e,t,n){let s=Lu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ub(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Du=class{static triangulate(e,t,n=2){return _b(e,t,n)}},Hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pp(e),Ip(n,e);let a=e.length;t.forEach(Pp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ip(n,t[l]);let o=Du.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ip(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wi=class i extends Tt{constructor(e=new oi([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ob,_,y=!1,E,M,v,S;if(m){_=m.getSpacedPoints(h),y=!0,d=!1;let ce=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,ce),M=new I,v=new I,S=new I}d||(g=0,f=0,p=0,b=0);let D=o.extractPoints(c),C=D.shape,A=D.holes;if(!Hi.isClockWise(C)){C=C.reverse();for(let ce=0,me=A.length;ce<me;ce++){let be=A[ce];Hi.isClockWise(be)&&(A[ce]=be.reverse())}}function q(ce){let be=10000000000000001e-36,Ie=ce[0];for(let ye=1;ye<=ce.length;ye++){let nt=ye%ce.length,Ve=ce[nt],xt=Ve.x-Ie.x,ut=Ve.y-Ie.y,mt=xt*xt+ut*ut,W=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Ie.x),Math.abs(Ie.y)),Jt=be*W*W;if(mt<=Jt){ce.splice(nt,1),ye--;continue}Ie=Ve}}q(C),A.forEach(q);let O=A.length,N=C;for(let ce=0;ce<O;ce++){let me=A[ce];C=C.concat(me)}function G(ce,me,be){return me||st("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(me,be)}let H=C.length;function Q(ce,me,be){let Ie,ye,nt,Ve=ce.x-me.x,xt=ce.y-me.y,ut=be.x-ce.x,mt=be.y-ce.y,W=Ve*Ve+xt*xt,Jt=Ve*mt-xt*ut;if(Math.abs(Jt)>Number.EPSILON){let dt=Math.sqrt(W),Ft=Math.sqrt(ut*ut+mt*mt),ne=me.x-xt/dt,Be=me.y+Ve/dt,Fe=be.x-mt/Ft,ke=be.y+ut/Ft,P=((Fe-ne)*mt-(ke-Be)*ut)/(Ve*mt-xt*ut);Ie=ne+Ve*P-ce.x,ye=Be+xt*P-ce.y;let T=Ie*Ie+ye*ye;if(T<=2)return new ae(Ie,ye);nt=Math.sqrt(T/2)}else{let dt=!1;Ve>Number.EPSILON?ut>Number.EPSILON&&(dt=!0):Ve<-Number.EPSILON?ut<-Number.EPSILON&&(dt=!0):Math.sign(xt)===Math.sign(mt)&&(dt=!0),dt?(Ie=-xt,ye=Ve,nt=Math.sqrt(W)):(Ie=Ve,ye=xt,nt=Math.sqrt(W/2))}return new ae(Ie/nt,ye/nt)}let Y=[];for(let ce=0,me=N.length,be=me-1,Ie=ce+1;ce<me;ce++,be++,Ie++)be===me&&(be=0),Ie===me&&(Ie=0),Y[ce]=Q(N[ce],N[be],N[Ie]);let L=[],k,K=Y.concat();for(let ce=0,me=O;ce<me;ce++){let be=A[ce];k=[];for(let Ie=0,ye=be.length,nt=ye-1,Ve=Ie+1;Ie<ye;Ie++,nt++,Ve++)nt===ye&&(nt=0),Ve===ye&&(Ve=0),k[Ie]=Q(be[Ie],be[nt],be[Ve]);L.push(k),K=K.concat(k)}let Z;if(g===0)Z=Hi.triangulateShape(N,A);else{let ce=[],me=[];for(let be=0;be<g;be++){let Ie=be/g,ye=f*Math.cos(Ie*Math.PI/2),nt=p*Math.sin(Ie*Math.PI/2)+b;for(let Ve=0,xt=N.length;Ve<xt;Ve++){let ut=G(N[Ve],Y[Ve],nt);Oe(ut.x,ut.y,-ye),Ie===0&&ce.push(ut)}for(let Ve=0,xt=O;Ve<xt;Ve++){let ut=A[Ve];k=L[Ve];let mt=[];for(let W=0,Jt=ut.length;W<Jt;W++){let dt=G(ut[W],k[W],nt);Oe(dt.x,dt.y,-ye),Ie===0&&mt.push(dt)}Ie===0&&me.push(mt)}}Z=Hi.triangulateShape(ce,me)}let z=Z.length,te=p+b;for(let ce=0;ce<H;ce++){let me=d?G(C[ce],K[ce],te):C[ce];y?(v.copy(E.normals[0]).multiplyScalar(me.x),M.copy(E.binormals[0]).multiplyScalar(me.y),S.copy(_[0]).add(v).add(M),Oe(S.x,S.y,S.z)):Oe(me.x,me.y,0)}for(let ce=1;ce<=h;ce++)for(let me=0;me<H;me++){let be=d?G(C[me],K[me],te):C[me];y?(v.copy(E.normals[ce]).multiplyScalar(be.x),M.copy(E.binormals[ce]).multiplyScalar(be.y),S.copy(_[ce]).add(v).add(M),Oe(S.x,S.y,S.z)):Oe(be.x,be.y,u/h*ce)}for(let ce=g-1;ce>=0;ce--){let me=ce/g,be=f*Math.cos(me*Math.PI/2),Ie=p*Math.sin(me*Math.PI/2)+b;for(let ye=0,nt=N.length;ye<nt;ye++){let Ve=G(N[ye],Y[ye],Ie);Oe(Ve.x,Ve.y,u+be)}for(let ye=0,nt=A.length;ye<nt;ye++){let Ve=A[ye];k=L[ye];for(let xt=0,ut=Ve.length;xt<ut;xt++){let mt=G(Ve[xt],k[xt],Ie);y?Oe(mt.x,mt.y+_[h-1].y,_[h-1].x+be):Oe(mt.x,mt.y,u+be)}}}de(),pe();function de(){let ce=s.length/3;if(d){let me=0,be=H*me;for(let Ie=0;Ie<z;Ie++){let ye=Z[Ie];at(ye[2]+be,ye[1]+be,ye[0]+be)}me=h+g*2,be=H*me;for(let Ie=0;Ie<z;Ie++){let ye=Z[Ie];at(ye[0]+be,ye[1]+be,ye[2]+be)}}else{for(let me=0;me<z;me++){let be=Z[me];at(be[2],be[1],be[0])}for(let me=0;me<z;me++){let be=Z[me];at(be[0]+H*h,be[1]+H*h,be[2]+H*h)}}n.addGroup(ce,s.length/3-ce,0)}function pe(){let ce=s.length/3,me=0;ge(N,me),me+=N.length;for(let be=0,Ie=A.length;be<Ie;be++){let ye=A[be];ge(ye,me),me+=ye.length}n.addGroup(ce,s.length/3-ce,1)}function ge(ce,me){let be=ce.length;for(;--be>=0;){let Ie=be,ye=be-1;ye<0&&(ye=ce.length-1);for(let nt=0,Ve=h+g*2;nt<Ve;nt++){let xt=H*nt,ut=H*(nt+1),mt=me+Ie+xt,W=me+ye+xt,Jt=me+ye+ut,dt=me+Ie+ut;Te(mt,W,Jt,dt)}}}function Oe(ce,me,be){l.push(ce),l.push(me),l.push(be)}function at(ce,me,be){Qe(ce),Qe(me),Qe(be);let Ie=s.length/3,ye=x.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);ot(ye[0]),ot(ye[1]),ot(ye[2])}function Te(ce,me,be,Ie){Qe(ce),Qe(me),Qe(Ie),Qe(me),Qe(be),Qe(Ie);let ye=s.length/3,nt=x.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);ot(nt[0]),ot(nt[1]),ot(nt[3]),ot(nt[1]),ot(nt[2]),ot(nt[3])}function Qe(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function ot(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,e.options)}},Ob={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-u),new ae(d,1-p),new ae(b,1-m)]:[new ae(o,1-l),new ae(h,1-u),new ae(f,1-p),new ae(g,1-m)]}};function kb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vr=class i extends hl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ci=class i extends Tt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new ae,f=new I,p=new I,b=new I,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(p)}for(let x=0;x<=t;x++){let _=n+x*h*s,y=Math.sin(_),E=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*E,a.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let v=l[3*M+0]*y,S=l[3*M+1],D=l[3*M+0]*E;c.push(v,S,D)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,E=y,M=y+e.length,v=y+e.length+1,S=y+1;r.push(E,M,S),r.push(v,S,M)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pt=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-x,0),b.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+c*m,y=x+c*(m+1),E=x+1+c*(m+1),M=x+1+c*m;f.push(_,y,M),f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fo=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new I,p=new ae;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<s;b++){let g=b*(n+1);for(let m=0;m<n;m++){let x=m+g,_=x,y=x+n+1,E=x+n+2,M=x+1;o.push(_,y,M),o.push(y,E,M)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mr=class i extends Tt{constructor(e=new oi([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Hi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];Hi.isClockWise(x)===!0&&(p[g]=x.reverse())}let b=Hi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){let x=f[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,m=b.length;g<m;g++){let x=b[g],_=x[0]+u,y=x[1]+u,E=x[2]+u;n.push(_,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Bb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Bb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var pi=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let x=[],_=m/n,y=a+_*o,E=e*Math.cos(y),M=Math.sqrt(e*e-E*E),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let D=S/t,C=s+D*r;u.x=-M*Math.cos(C),u.y=E,u.z=M*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(D+v,1-_),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let _=h[m][x+1],y=h[m][x],E=h[m+1][x],M=h[m+1][x+1];(m!==0||a>0)&&f.push(_,y,M),(m!==n-1||l<Math.PI)&&f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yn=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let m=(s+1)*b+g-1,x=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,y=(s+1)*b+g;l.push(m,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var qi=class i extends Tt{constructor(e=new Co(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ae,h=new I,u=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function b(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),m()}function g(_){h=e.getPointAt(_/t,h);let y=a.normals[_],E=a.binormals[_];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,S=Math.sin(v),D=-Math.cos(v);l.x=D*y.x+S*E.x,l.y=D*y.y+S*E.y,l.z=D*y.z+S*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let E=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),v=(s+1)*_+y,S=(s+1)*(_-1)+y;p.push(E,M,S),p.push(M,v,S)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lp(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var mh={clone:Ir,merge:Fn},zb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zb,this.fragmentShader=Gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gl=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends ue{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Wb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Au:r=e,o=2*t-n;break;case Cu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Au:a=e,l=2*n-t;break;case Cu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,x=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*b+.5*p,y=f*g-f*b;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+x*a[c+E]+_*a[l+E]+y*a[u+E];return r}},_l=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},vl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=f*d+p*2,x=u[m],_=u[m+1],y=e*d+p*2,E=h[y],M=h[y+1],v=Xb(n,t,x,E,s);r[p]=Im(v,b,_,M,g)}return r}};function Im(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Im(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qb(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oo(e.settings)&&(n.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case Yc:t=this.InterpolantFactoryMethodSmooth;break;case wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return Yc;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oo(this.settings)&&(Np(this.settings.inTangents,e),Np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oo(this.settings)&&(Fp(this.settings.inTangents,e),Fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=pr;var gs=class extends Jn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=fr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="color";var bs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};bs.prototype.ValueTypeName="number";var El=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kt.slerpFlat(r,0,a,c-o,a,c,l);return r}},xs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Jn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=fr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="vector";var ko=class{constructor(e="",t=-1,n=[],s=dm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Kb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Vb(l);l=Dp(l,1,h),c=Dp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new bs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function jb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bs;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return Oo;case"quaternion":return xs;case"bool":case"boolean":return gs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Kb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jb(i.type);if(i.times===void 0){let n=[],s=[];Wb(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),oo(i.settings)&&(t.settings={inTangents:ks(i.settings.inTangents,Float32Array),outTangents:ks(i.settings.outTangents,Float32Array)}),t}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Up(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Up(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Up(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lm=new Sl,ji=class{constructor(e){this.manager=e!==void 0?e:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs={},Nu=class extends Error{constructor(e,t){super(e),this.response=t}},ya=class extends ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(hs[e]!==void 0){hs[e].push({onLoad:t,onProgress:n,onError:s});return}hs[e]=[],hs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=hs[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,g=new ReadableStream({start(m){x();function x(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{b+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let M=0,v=h.length;M<v;M++){let S=h[M];S.onProgress&&S.onProgress(E)}m.enqueue(y),x()}},_=>{m.error(_)})}}});return new Response(g)}else throw new Nu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{zi.add(`file:${e}`,c);let h=hs[e];delete hs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=hs[e];if(h===void 0)throw this.manager.itemError(e),c;delete hs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var na=new WeakMap,Tl=class extends ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=na.get(a);u===void 0&&(u=[],na.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=la("img");function l(){h(),t&&t(this);let u=na.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}na.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),zi.remove(`image:${e}`);let d=na.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}na.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Er=class extends ji{constructor(e){super(e)}load(e,t,n,s){let r=new pn,a=new Tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ci=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eu=new We,Op=new I,kp=new I,_a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ca||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jc=new I,Kc=new Kt,Bi=new I,Bo=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jc,Kc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(jc,Kc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new I,Bp=new ae,Hp=new ae,jt=class extends Bo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Bp,Hp),t.subVectors(Hp,Bp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fu=class extends _a{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},li=class extends Sr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uu=class extends _a{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tr=class extends Bo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends _a{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Su=new WeakMap,Ho=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Su.has(a)===!0?(s&&s(Su.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Su.set(l,c),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ia=-90,sa=1,va=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(ia,sa,e,t);s.layers=this.layers,this.add(s);let r=new jt(ia,sa,e,t);r.layers=this.layers,this.add(r);let a=new jt(ia,sa,e,t);a.layers=this.layers,this.add(a);let o=new jt(ia,sa,e,t);o.layers=this.layers,this.add(o);let l=new jt(ia,sa,e,t);l.layers=this.layers,this.add(l);let c=new jt(ia,sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xd="\\[\\]\\.:\\/",Yb=new RegExp("["+xd+"]","g"),yd="[^"+xd+"]",Jb="[^"+xd.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",yd),$b=/(WCOD+)?/.source.replace("WCOD",Jb),Qb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),tx=new RegExp("^"+Zb+$b+Qb+ex+"$"),nx=["material","materials","bones","map"],ku=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yb,"")}static parseTrackName(e){let t=tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=ku;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cS=new Float32Array(1);var zp=new We,zo=class{constructor(e,t,n=0,s=1/0){this.ray=new Hs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zp),this}intersectObject(e,t=!0,n=[]){return Bu(e,this,n,t),n.sort(Gp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bu(e[s],this,n,t);return n.sort(Gp),n}};function Gp(i,e){return i.distance-e.distance}function Bu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bu(r[a],e,t,!0)}}var Hu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function _d(i,e,t,n){let s=ix(n);switch(t){case id:return i*e;case Nl:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case js:return i*e*2/s.components*s.byteLength;case Ul:return i*e*2/s.components*s.byteLength;case sd:return i*e*3/s.components*s.byteLength;case bi:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:case zl:return Math.max(i,16)*Math.max(e,8)/4;case kl:case Hl:return Math.max(i,8)*Math.max(e,8)/2;case Gl:case Vl:case ql:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case jo:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ch:case lh:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(i){switch(i){case $n:case Qu:return{byteLength:1,components:1};case wa:case ed:case Ii:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Pi:case Il:case hi:return{byteLength:4,components:1};case td:case nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function e0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],b=u[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let b=u[f];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_x=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Px=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ny=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,iy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,my=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,by=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ky=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$y=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,e_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,d_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,f_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,p_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,S_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,P_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:cx,alphamap_pars_fragment:lx,alphatest_fragment:hx,alphatest_pars_fragment:ux,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:bx,bsdfs:xx,iridescence_fragment:yx,bumpmap_pars_fragment:_x,clipping_planes_fragment:vx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Sx,color_fragment:Tx,color_pars_fragment:wx,color_pars_vertex:Rx,color_vertex:Ax,common:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Lx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Nx,colorspace_fragment:Fx,colorspace_pars_fragment:Ux,envmap_fragment:Ox,envmap_common_pars_fragment:kx,envmap_pars_fragment:Bx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Zx,envmap_vertex:zx,fog_vertex:Gx,fog_pars_vertex:Vx,fog_fragment:Wx,fog_pars_fragment:qx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Jx,lights_toon_fragment:$x,lights_toon_pars_fragment:Qx,lights_phong_fragment:ey,lights_phong_pars_fragment:ty,lights_physical_fragment:ny,lights_physical_pars_fragment:iy,lights_fragment_begin:sy,lights_fragment_maps:ry,lights_fragment_end:ay,lightprobes_pars_fragment:oy,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:uy,map_fragment:dy,map_pars_fragment:fy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:by,morphinstance_vertex:xy,morphcolor_vertex:yy,morphnormal_vertex:_y,morphtarget_pars_vertex:vy,morphtarget_vertex:My,normal_fragment_begin:Ey,normal_fragment_maps:Sy,normal_pars_fragment:Ty,normal_pars_vertex:wy,normal_vertex:Ry,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Ly,opaque_fragment:Dy,packing:Ny,premultiplied_alpha_fragment:Fy,project_vertex:Uy,dithering_fragment:Oy,dithering_pars_fragment:ky,roughnessmap_fragment:By,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Gy,shadowmap_vertex:Vy,shadowmask_pars_fragment:Wy,skinbase_vertex:qy,skinning_pars_vertex:Xy,skinning_vertex:jy,skinnormal_vertex:Ky,specularmap_fragment:Yy,specularmap_pars_fragment:Jy,tonemapping_fragment:Zy,tonemapping_pars_fragment:$y,transmission_fragment:Qy,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:c_,cube_vert:l_,cube_frag:h_,depth_vert:u_,depth_frag:d_,distance_vert:f_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:b_,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:M_,meshmatcap_vert:E_,meshmatcap_frag:S_,meshnormal_vert:T_,meshnormal_frag:w_,meshphong_vert:R_,meshphong_frag:A_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:F_,shadow_frag:U_,sprite_vert:O_,sprite_frag:k_},De={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Qi={basic:{uniforms:Fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Fn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Fn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ce(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Fn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Fn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Fn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Fn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Fn([De.common,De.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Fn([De.lights,De.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Qi.physical={uniforms:Fn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var gh={r:0,b:0,g:0},B_=new We,t0=new lt;t0.set(-1,0,0,0,1,0,0,0,1);function H_(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let y=x.backgroundBlurriness>0;_=e.get(_,y)}return _}function p(x){let _=!1,y=f(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,_){let y=f(_);y&&y.isCubeTexture?(c===void 0&&(c=new se(new qe(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Ir(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(t0),c.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ut,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new se(new Pt(2,2),new Mn({name:"BackgroundMaterial",uniforms:Ir(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(gh,bd(i)),t.buffers.color.setClear(gh.r,gh.g,gh.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:b,dispose:m}}function z_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(A,F,q,O,N){let G=!1,H=u(A,O,q,F);r!==H&&(r=H,c(r.object)),G=f(A,O,q,N),G&&p(A,O,q,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(A,F,q,O),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,F,q,O){let N=O.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let H=A.isInstancedMesh===!0?A.id:0,Q=G[H];Q===void 0&&(Q={},G[H]=Q);let Y=Q[q.id];Y===void 0&&(Y={},Q[q.id]=Y);let L=Y[N];return L===void 0&&(L=d(l()),Y[N]=L),L}function d(A){let F=[],q=[],O=[];for(let N=0;N<t;N++)F[N]=0,q[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:O,object:A,attributes:{},index:null}}function f(A,F,q,O){let N=r.attributes,G=F.attributes,H=0,Q=q.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let k=N[Y],K=G[Y];if(K===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),k===void 0||k.attribute!==K||K&&k.data!==K.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function p(A,F,q,O){let N={},G=F.attributes,H=0,Q=q.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let k=G[Y];k===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(k=A.instanceColor));let K={};K.attribute=k,k&&k.data&&(K.data=k.data),N[Y]=K,H++}r.attributes=N,r.attributesNum=H,r.index=O}function b(){let A=r.newAttributes;for(let F=0,q=A.length;F<q;F++)A[F]=0}function g(A){m(A,0)}function m(A,F){let q=r.newAttributes,O=r.enabledAttributes,N=r.attributeDivisors;q[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),N[A]!==F&&(i.vertexAttribDivisor(A,F),N[A]=F)}function x(){let A=r.newAttributes,F=r.enabledAttributes;for(let q=0,O=F.length;q<O;q++)F[q]!==A[q]&&(i.disableVertexAttribArray(q),F[q]=0)}function _(A,F,q,O,N,G,H){H===!0?i.vertexAttribIPointer(A,F,q,N,G):i.vertexAttribPointer(A,F,q,O,N,G)}function y(A,F,q,O){b();let N=O.attributes,G=q.getAttributes(),H=F.defaultAttributeValues;for(let Q in G){let Y=G[Q];if(Y.location>=0){let L=N[Q];if(L===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(L=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(L=A.instanceColor)),L!==void 0){let k=L.normalized,K=L.itemSize,Z=e.get(L);if(Z===void 0)continue;let z=Z.buffer,te=Z.type,de=Z.bytesPerElement,pe=te===i.INT||te===i.UNSIGNED_INT||L.gpuType===Il;if(L.isInterleavedBufferAttribute){let ge=L.data,Oe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,at=L.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te,ge.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Te=0;Te<Y.locationSize;Te++)g(Y.location+Te);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Te=0;Te<Y.locationSize;Te++)_(Y.location+Te,K/Y.locationSize,te,k,Oe*de,(at+K/Y.locationSize*Te)*de,pe)}else{if(L.isInstancedBufferAttribute){for(let ge=0;ge<Y.locationSize;ge++)m(Y.location+ge,L.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ge=0;ge<Y.locationSize;ge++)g(Y.location+ge);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ge=0;ge<Y.locationSize;ge++)_(Y.location+ge,K/Y.locationSize,te,k,K*de,K/Y.locationSize*ge*de,pe)}}else if(H!==void 0){let k=H[Q];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(Y.location,k);break;case 3:i.vertexAttrib3fv(Y.location,k);break;case 4:i.vertexAttrib4fv(Y.location,k);break;default:i.vertexAttrib1fv(Y.location,k)}}}}x()}function E(){D();for(let A in n){let F=n[A];for(let q in F){let O=F[q];for(let N in O){let G=O[N];for(let H in G)h(G[H].object),delete G[H];delete O[N]}}delete n[A]}}function M(A){if(n[A.id]===void 0)return;let F=n[A.id];for(let q in F){let O=F[q];for(let N in O){let G=O[N];for(let H in G)h(G[H].object),delete G[H];delete O[N]}}delete n[A.id]}function v(A){for(let F in n){let q=n[F];for(let O in q){let N=q[O];if(N[A.id]===void 0)continue;let G=N[A.id];for(let H in G)h(G[H].object),delete G[H];delete N[A.id]}}}function S(A){for(let F in n){let q=n[F],O=A.isInstancedMesh===!0?A.id:0,N=q[O];if(N!==void 0){for(let G in N){let H=N[G];for(let Q in H)h(H[Q].object),delete H[Q];delete N[G]}delete q[O],Object.keys(q).length===0&&delete n[F]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function G_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function V_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==bi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==$n&&v!==hi&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:M}}function W_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ai,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,_=x*4,y=m.clippingState||null;l.value=y,y=h(p,d,_,f);for(let E=0;E!==_;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=f;_!==b;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Qo=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qe(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:wr});r.uniforms.tEquirect.value=t;let a=new se(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=fn),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Dm=256,q_=3,X_=20,n0=256,i0=16,j_=3,K_=new I,Y_=new Ce,Di=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new va(1,10,null),this._boxMesh=new se(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=K_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Y_));let g=new va(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dm,fd(e))}_fromTexture(e,t){e.mapping===Ar||e.mapping===Sa?this._setSize(e.image.length===0?Dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nm(e,!1,!1),n=Math.log2(e)-q_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ar||e.mapping===Sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J_(),this._integrationMaterial=Z_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/i0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-j_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(n0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Nm(i,e,t){return new Qo(i,{minFilter:gi,generateMipmaps:e,type:Ii,colorSpace:Hn,depthBuffer:t})}function ec(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:tn,blending:wr,depthTest:!1,depthWrite:!1})}function J_(){return ec("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z_(){return ec("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $_(){return ec("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fm(){return ec("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Um(){return ec("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Al||f===Cl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Qo(p.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Al||f===Cl,b=f===Ar||f===Sa;if(p||b){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Di(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Di(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Al?d.mapping=Ar:f===Cl&&(d.mapping=Sa),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=b!==null?b.array.length:g.array.length/3-1,_=g.count>=65535?xo:bo,y=new _(Math.ceil(x/3)*6,1),E=y.array;if(b!==null){let v=b.array;m=b.version;for(let S=0,D=0;S<x;S+=3){let C=v[S+0],A=v[S+1],F=v[S+2];E[D++]=C,E[D++]=A,E[D++]=A,E[D++]=F,E[D++]=F,E[D++]=C}}else{m=g.version;for(let v=0,S=0;v<x;v+=3){let D=v+0,C=v+1,A=v+2;E[S++]=D,E[S++]=C,E[S++]=C,E[S++]=A,E[S++]=A,E[S++]=D}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function d(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function nv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*u),v=new mo(M,y,E,u);v.type=hi,v.needsUpdate=!0;let S=_*4;for(let C=0;C<u;C++){let A=g[C],F=m[C],q=x[C],O=y*E*4*C;for(let N=0;N<A.count;N++){let G=N*S;f===!0&&(s.fromBufferAttribute(A,N),M[O+G+0]=s.x,M[O+G+1]=s.y,M[O+G+2]=s.z,M[O+G+3]=0),p===!0&&(s.fromBufferAttribute(F,N),M[O+G+4]=s.x,M[O+G+5]=s.y,M[O+G+6]=s.z,M[O+G+7]=0),b===!0&&(s.fromBufferAttribute(q,N),M[O+G+8]=s.x,M[O+G+9]=s.y,M[O+G+10]=s.z,M[O+G+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new ae(y,E)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var av={[Xu]:"LINEAR_TONE_MAPPING",[ju]:"REINHARD_TONE_MAPPING",[Ku]:"CINEON_TONE_MAPPING",[Zi]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[Yu]:"CUSTOM_TONE_MAPPING"};function ov(i,e,t,n,s,r){let a=new ii(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Tt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new se(h,u),f=new Tr(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,x=null,_=[],y=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),l!==null&&l.setSize(E,M);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(E,M)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;let M=a.width,v=a.height;_.length>0&&o===null&&(o=new ii(M,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new ii(M,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ms(M,v),r===!0&&(c.format=vs,c.type=Pr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<_.length;D++){let C=_[D];C.setSize&&C.setSize(M,v),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,M){if(g||E.toneMapping===Ji&&_.length===0)return!1;if(x=M,M!==null){let v=M.width,S=M.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return y===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Ji,!0},this.hasRenderPass=function(){return y},this.end=function(E,M){E.toneMapping=m,g=!0;let v=a,S=o;for(let D=0;D<_.length;D++){let C=_[D];C.enabled!==!1&&(C.render(E,S,v,M),C.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==E.outputColorSpace||b!==E.toneMapping){p=E.outputColorSpace,b=E.toneMapping,u.defines={},vt.getTransfer(p)===Ut&&(u.defines.SRGB_TRANSFER="");let D=av[b];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var s0=new pn,r0=new ms(1,1),a0=new So(1),o0=new mo,c0=new al,l0=new Eo,Om=[],km=[],Bm=new Float32Array(16),Hm=new Float32Array(9),zm=new Float32Array(4);function Ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Om[s];if(r===void 0&&(r=new Float32Array(s),Om[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xh(i,e){let t=km[e];t===void 0&&(t=new Int32Array(e),km[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;zm.set(n),i.uniformMatrix2fv(this.addr,!1,zm),gn(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Hm.set(n),i.uniformMatrix3fv(this.addr,!1,Hm),gn(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Bm.set(n),i.uniformMatrix4fv(this.addr,!1,Bm),gn(t,n)}}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function yh(i){return i.version===0&&(i.compareFunction=cd,i.needsUpdate=!0),i}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yh(r0):r=s0,t.setTexture2D(e||r,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||c0,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yh(a0):r=l0,t.setTextureCube(e||r,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||o0,s)}function Rv(i){switch(i){case 5126:return cv;case 35664:return lv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return bv;case 35669:case 35673:return xv;case 5125:return yv;case 36294:return _v;case 36295:return vv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return wv}}function Av(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){let t=Ca(e,this.size,2);i.uniform2fv(this.addr,t)}function Pv(i,e){let t=Ca(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){let t=Ca(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=Ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dv(i,e){let t=Ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=Ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fv(i,e){i.uniform1iv(this.addr,e)}function Uv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function kv(i,e){i.uniform4iv(this.addr,e)}function Bv(i,e){i.uniform1uiv(this.addr,e)}function Hv(i,e){i.uniform2uiv(this.addr,e)}function zv(i,e){i.uniform3uiv(this.addr,e)}function Gv(i,e){i.uniform4uiv(this.addr,e)}function Vv(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yh(r0):a=s0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wv(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||c0,r[a])}function qv(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yh(a0):a=l0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||o0,r[a])}function jv(i){switch(i){case 5126:return Av;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return Uv;case 35668:case 35672:return Ov;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return Hv;case 36295:return zv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}var Ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}},Sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}},Td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function Gm(i,e){i.seq.push(e),i.map[e.id]=e}function Kv(i,e,t){let n=i.name,s=n.length;for(vd.lastIndex=0;;){let r=vd.exec(n),a=vd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gm(t,c===void 0?new Ed(o,i,e):new Sd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Td(o),Gm(t,u)),t=u}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Kv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yv=37297,Jv=0;function Zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wm=new lt;function $v(i){vt._getMatrix(Wm,vt.workingColorSpace,i);let e=`mat3( ${Wm.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case fo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zv(i.getShaderSource(e),o)}else return r}function Qv(i,e){let t=$v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eM={[Xu]:"Linear",[ju]:"Reinhard",[Ku]:"Cineon",[Zi]:"ACESFilmic",[Ju]:"AgX",[Zu]:"Neutral",[Yu]:"Custom"};function tM(i,e){let t=eM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bh=new I;function nM(){vt.getLuminanceCoefficients(bh);let i=bh.x.toFixed(4),e=bh.y.toFixed(4),t=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function sM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $o(i){return i!==""}function Xm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(i){return i.replace(aM,oM)}function oM(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wd(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(i){return i.replace(cM,lM)}function lM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ym(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hM={[Go]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function uM(i){return hM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[Sa]:"ENVMAP_MODE_REFRACTION"};function fM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[lm]:"ENVMAP_BLENDING_MIX",[hm]:"ENVMAP_BLENDING_ADD"};function mM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pM[i.combine]||"ENVMAP_BLENDING_NONE"}function gM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=uM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fM(t),u=mM(t),d=iM(t),f=sM(r),p=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),g.length>0&&(g+=`
`)):(b=[Ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),g=[Ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),a=wd(a),a=Xm(a,t),a=jm(a,t),o=wd(o),o=Xm(o,t),o=jm(o,t),a=Km(a),o=Km(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+b+a,_=m+g+o,y=Vm(s,s.VERTEX_SHADER,x),E=Vm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",q=s.getShaderInfoLog(E)||"",O=A.trim(),N=F.trim(),G=q.trim(),H=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let Y=qm(s,y,"vertex"),L=qm(s,E,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Y+`
`+L)}else O!==""?Ke("WebGLProgram: Program Info Log:",O):(N===""||G==="")&&(Q=!1);Q&&(C.diagnostics={runnable:H,programLog:O,vertexShader:{log:N,prefix:b},fragmentShader:{log:G,prefix:g}})}s.deleteShader(y),s.deleteShader(E),v=new Aa(s,p),S=rM(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,Yv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var bM=0,Rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ad(e),t.set(e,n)),n}},Ad=class{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}};function xM(i){return i===js||i===jo||i===Ko}function yM(i,e,t,n,s,r){let a=new da,o=new Rd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,D,C,A,F){let q=C.fog,O=A.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||N,G),Q=d[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let L=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,k=L!==void 0?L.length:0,K=0;O.morphAttributes.position!==void 0&&(K=1),O.morphAttributes.normal!==void 0&&(K=2),O.morphAttributes.color!==void 0&&(K=3);let Z,z,te,de;if(Q){let Le=Qi[Q];Z=Le.vertexShader,z=Le.fragmentShader}else{Z=v.vertexShader,z=v.fragmentShader;let Le=o.getVertexShaderStage(v),kt=o.getFragmentShaderStage(v);o.update(v,Le,kt),te=Le.id,de=kt.id}let pe=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Oe=A.isInstancedMesh===!0,at=A.isBatchedMesh===!0,Te=!!v.map,Qe=!!v.matcap,ot=!!H,ce=ot&&H.isPMREMTexture===!0,me=!!v.aoMap,be=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,ye=!!v.normalMap,nt=!!v.displacementMap,Ve=!!v.emissiveMap,xt=!!v.metalnessMap,ut=!!v.roughnessMap,mt=v.anisotropy>0,W=v.clearcoat>0,Jt=v.diffuseRoughness>0,dt=v.dispersion>0,Ft=v.retroreflectivity>0,ne=v.iridescence>0,Be=v.sheen>0,Fe=v.transmission>0,ke=mt&&!!v.anisotropyMap,P=W&&!!v.clearcoatMap,T=W&&!!v.clearcoatNormalMap,j=W&&!!v.clearcoatRoughnessMap,fe=Jt&&!!v.diffuseRoughnessMap,he=ne&&!!v.iridescenceMap,Me=ne&&!!v.iridescenceThicknessMap,Ee=Be&&!!v.sheenColorMap,re=Be&&!!v.sheenRoughnessMap,oe=!!v.specularMap,we=!!v.specularColorMap,B=!!v.specularIntensityMap,le=Fe&&!!v.transmissionMap,ie=Fe&&!!v.thicknessMap,Re=!!v.gradientMap,ve=!!v.alphaMap,Se=v.alphaTest>0,Ye=!!v.alphaHash,yt=!!v.extensions,xe=Ji;v.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ze=ce?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,gt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:z,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:at,batchingColor:at&&A._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&A.instanceColor!==null,instancingMorph:Oe&&A.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:Qe,envMap:ot,envMapMode:ot&&H.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ze.length-1:null,envMapSize:ce?Ze[0].width:null,aoMap:me,lightMap:be,bumpMap:Ie,normalMap:ye,displacementMap:nt,emissiveMap:Ve,normalMapObjectSpace:ye&&v.normalMapType===pm,normalMapTangentSpace:ye&&v.normalMapType===Jo,packedNormalMap:ye&&v.normalMapType===Jo&&xM(v.normalMap.format),metalnessMap:xt,roughnessMap:ut,anisotropy:mt,anisotropyMap:ke,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Jt,diffuseRoughnessMap:fe,dispersion:dt,retroreflection:Ft,iridescence:ne,iridescenceMap:he,iridescenceThicknessMap:Me,sheen:Be,sheenColorMap:Ee,sheenRoughnessMap:re,specularMap:oe,specularColorMap:we,specularIntensityMap:B,transmission:Fe,transmissionMap:le,thicknessMap:ie,gradientMap:Re,opaque:v.transparent===!1&&v.blending===Ea&&v.alphaToCoverage===!1,alphaMap:ve,alphaTest:Se,alphaHash:Ye,combine:v.combine,mapUv:Te&&f(v.map.channel),aoMapUv:me&&f(v.aoMap.channel),lightMapUv:be&&f(v.lightMap.channel),bumpMapUv:Ie&&f(v.bumpMap.channel),normalMapUv:ye&&f(v.normalMap.channel),displacementMapUv:nt&&f(v.displacementMap.channel),emissiveMapUv:Ve&&f(v.emissiveMap.channel),metalnessMapUv:xt&&f(v.metalnessMap.channel),roughnessMapUv:ut&&f(v.roughnessMap.channel),anisotropyMapUv:ke&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(v.sheenRoughnessMap.channel),specularMapUv:oe&&f(v.specularMap.channel),specularColorMapUv:we&&f(v.specularColorMap.channel),specularIntensityMapUv:B&&f(v.specularIntensityMap.channel),transmissionMapUv:le&&f(v.transmissionMap.channel),thicknessMapUv:ie&&f(v.thicknessMap.channel),alphaMapUv:ve&&f(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||mt),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(Te||ve),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:Ve&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ht,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:yt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&v.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function b(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let S=d[v.type],D;if(S){let C=Qi[S];D=mh.clone(C.uniforms)}else D=v.uniforms;return D}function _(v,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new gM(i,S,v,s),c.push(D),h.set(S,D)),D}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function _M(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,g,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=g,x.group=m),e++,x}function l(d,f,p,b,g,m,x){x.reversedDepth===!0&&(g=-g);let _=o(d,f,p,b,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(d,f,p,b,g,m){let x=o(d,f,p,b,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||vM),n.length>1&&n.sort(f||Jm),s.length>1&&s.sort(f||Jm)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function MM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zm,i.set(n,[a])):s>=r.length?(a=new Zm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function SM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var TM=0;function wM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function RM(i){let e=new EM,t=SM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new We,a=new We;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,b=0,g=0,m=0,x=0,_=0,y=0,E=0,M=0,v=0,S=0,D=0,C=0;c.sort(wM);for(let F=0,q=c.length;F<q;F++){let O=c[F],N=O.color,G=O.intensity,H=O.distance,Q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===js?Q=O.shadow.map.texture:Q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=N.r*G,u+=N.g*G,d+=N.b*G;else if(O.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(O.sh.coefficients[Y],G);C++}else if(O.isSunLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let L=O.shadow,k=t.get(O);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[p]=k,n.sunShadowMap[p]=Q;let K=L.getViewportCount();for(let Z=0;Z<K;Z++)n.sunShadowMatrix[b+Z]=L.getMatrix(Z),n.sunShadowCascade[b+Z]=L._cascadeData[Z];b+=K,p++}n.sun[f]=Y,f++}else if(O.isDirectionalLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let L=O.shadow,k=t.get(O);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,n.directionalShadow[g]=k,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=O.shadow.matrix,E++}n.directional[g]=Y,g++}else if(O.isSpotLight){let Y=e.get(O);Y.position.setFromMatrixPosition(O.matrixWorld),Y.color.copy(N).multiplyScalar(G),Y.distance=H,Y.coneCos=Math.cos(O.angle),Y.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Y.decay=O.decay,n.spot[x]=Y;let L=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,L.updateMatrices(O),O.castShadow&&D++),n.spotLightMatrix[x]=L.matrix,O.castShadow){let k=t.get(O);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=Q,v++}x++}else if(O.isRectAreaLight){let Y=e.get(O);Y.color.copy(N).multiplyScalar(G),Y.halfWidth.set(O.width*.5,0,0),Y.halfHeight.set(0,O.height*.5,0),n.rectArea[_]=Y,_++}else if(O.isPointLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),Y.distance=O.distance,Y.decay=O.decay,O.castShadow){let L=O.shadow,k=t.get(O);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,k.shadowCameraNear=L.camera.near,k.shadowCameraFar=L.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=O.shadow.matrix,M++}n.point[m]=Y,m++}else if(O.isHemisphereLight){let Y=e.get(O);Y.skyColor.copy(O.color).multiplyScalar(G),Y.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[y]=Y,y++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=x,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=C,n.version=TM++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let y=c[x];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function $m(i){let e=new RM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function AM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $m(i),e.set(s,[o])):r>=a.length?(o=new $m(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,IM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],LM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Qm=new We,Zo=new I,Md=new I;function DM(i,e,t){let n=new zs,s=new ae,r=new ae,a=new Bt,o=new bl,l=new xl,c={},h=t.maxTextureSize,u={[Yi]:tn,[tn]:Yi,[Ht]:Ht},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:CM,fragmentShader:PM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Tt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new se(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let m=this.type;this.render=function(M,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Xs&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Go);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),F=i.state;F.setBlending(wr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let q=m!==this.type;q&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(N=>N.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,N=M.length;O<N;O++){let G=M[O],H=G.shadow;if(H===void 0){Ke("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ma){if(G.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ii(s.x,s.y,{format:js,type:Ii,minFilter:fn,magFilter:fn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new ms(s.x,s.y,hi),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=fs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else G.isPointLight?(H.map=new Qo(s.x),H.map.depthTexture=new So(s.x,Pi)):(H.map=new ii(s.x,s.y),H.map.depthTexture=new ms(s.x,s.y,Pi)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=fs,this.type===Go?(H.map.depthTexture.compareFunction=Y?od:ad,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let L=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,S);let k=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let K=0;K<L;K++){let Z=H.getCamera(K);if(G.isPointLight){let z=H.camera,te=H.matrix,de=G.distance||z.far;de!==z.far&&(z.far=de,z.updateProjectionMatrix()),Zo.setFromMatrixPosition(G.matrixWorld),z.position.copy(Zo),Md.copy(z.position),Md.add(IM[K]),z.up.copy(LM[K]),z.lookAt(Md),z.updateMatrixWorld(),te.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Qm.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Qm,z.coordinateSystem,z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,K),i.clear();else{K===0&&(i.setRenderTarget(H.map),i.clear());let z=H.getViewport(K);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),F.viewport(a)}n=H.getFrustum(K),y(v,S,Z,G,k,this.type)}H.isPointLightShadow!==!0&&this.type===Ma&&x(H,S),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,C,A)};function x(M,v){let S=e.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new ii(s.x,s.y,{format:js,type:Ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,d,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,f,b,null)}function _(M,v,S,D){let C=null,A=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)C=A;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,q=v.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let N=O[q];N===void 0&&(N=C.clone(),O[q]=N,v.addEventListener("dispose",E)),C=N}if(C.visible=v.visible,C.wireframe=v.wireframe,D===Ma?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=S}return C}function y(M,v,S,D,C,A){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Ma)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let O=e.update(M),N=M.material;if(Array.isArray(N)){let G=O.groups;for(let H=0,Q=G.length;H<Q;H++){let Y=G[H],L=N[Y.materialIndex];if(L&&L.visible){let k=_(M,L,D,A);M.onBeforeShadow(i,M,v,S,O,k,Y),i.renderBufferDirect(S,null,O,k,M,Y),M.onAfterShadow(i,M,v,S,O,k,Y)}}}else if(N.visible){let G=_(M,N,D,A);M.onBeforeShadow(i,M,v,S,O,G,null),i.renderBufferDirect(S,null,O,G,M,null),M.onAfterShadow(i,M,v,S,O,G,null)}}let q=M.children;for(let O=0,N=q.length;O<N;O++)y(q[O],v,S,D,C,A)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let D=c[S],C=M.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function NM(i,e){function t(){let B=!1,le=new Bt,ie=null,Re=new Bt(0,0,0,0);return{setMask:function(ve){ie!==ve&&!B&&(i.colorMask(ve,ve,ve,ve),ie=ve)},setLocked:function(ve){B=ve},setClear:function(ve,Se,Ye,yt,xe){xe===!0&&(ve*=yt,Se*=yt,Ye*=yt),le.set(ve,Se,Ye,yt),Re.equals(le)===!1&&(i.clearColor(ve,Se,Ye,yt),Re.copy(le))},reset:function(){B=!1,ie=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,ie=null,Re=null,ve=null;return{setReversed:function(Se){if(le!==Se){let Ye=e.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),le=Se;let yt=ve;ve=null,this.setClear(yt)}},getReversed:function(){return le},setTest:function(Se){Se?ge(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!B&&(i.depthMask(Se),ie=Se)},setFunc:function(Se){if(le&&(Se=Sm[Se]),Re!==Se){switch(Se){case Zc:i.depthFunc(i.NEVER);break;case $c:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Se}},setLocked:function(Se){B=Se},setClear:function(Se){ve!==Se&&(ve=Se,le&&(Se=1-Se),i.clearDepth(Se))},reset:function(){B=!1,ie=null,Re=null,ve=null,le=!1}}}function s(){let B=!1,le=null,ie=null,Re=null,ve=null,Se=null,Ye=null,yt=null,xe=null;return{setTest:function(Ze){B||(Ze?ge(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ze){le!==Ze&&!B&&(i.stencilMask(Ze),le=Ze)},setFunc:function(Ze,gt,Le){(ie!==Ze||Re!==gt||ve!==Le)&&(i.stencilFunc(Ze,gt,Le),ie=Ze,Re=gt,ve=Le)},setOp:function(Ze,gt,Le){(Se!==Ze||Ye!==gt||yt!==Le)&&(i.stencilOp(Ze,gt,Le),Se=Ze,Ye=gt,yt=Le)},setLocked:function(Ze){B=Ze},setClear:function(Ze){xe!==Ze&&(i.clearStencil(Ze),xe=Ze)},reset:function(){B=!1,le=null,ie=null,Re=null,ve=null,Se=null,Ye=null,yt=null,xe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,x=null,_=null,y=null,E=null,M=null,v=null,S=new Ce(0,0,0),D=0,C=!1,A=null,F=null,q=null,O=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=Q>=2);let L=null,k={},K=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),z=new Bt().fromArray(K),te=new Bt().fromArray(Z);function de(B,le,ie,Re){let ve=new Uint8Array(4),Se=i.createTexture();i.bindTexture(B,Se),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ie;Ye++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(le+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Se}let pe={};pe[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(aa),Ie(!1),ye(zu),ge(i.CULL_FACE),me(wr);function ge(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Oe(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function at(B,le){return d[B]!==le?(i.bindFramebuffer(B,le),d[B]=le,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Te(B,le){let ie=p,Re=!1;if(B){ie=f.get(le),ie===void 0&&(ie=[],f.set(le,ie));let ve=B.textures;if(ie.length!==ve.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ye=ve.length;Se<Ye;Se++)ie[Se]=i.COLOR_ATTACHMENT0+Se;ie.length=ve.length,Re=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ie)}function Qe(B){return b!==B?(i.useProgram(B),b=B,!0):!1}let ot={[Rr]:i.FUNC_ADD,[Xp]:i.FUNC_SUBTRACT,[jp]:i.FUNC_REVERSE_SUBTRACT};ot[Kp]=i.MIN,ot[Yp]=i.MAX;let ce={[Jp]:i.ZERO,[Zp]:i.ONE,[$p]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[sm]:i.SRC_ALPHA_SATURATE,[nm]:i.DST_COLOR,[em]:i.DST_ALPHA,[Qp]:i.ONE_MINUS_SRC_COLOR,[qu]:i.ONE_MINUS_SRC_ALPHA,[im]:i.ONE_MINUS_DST_COLOR,[tm]:i.ONE_MINUS_DST_ALPHA,[rm]:i.CONSTANT_COLOR,[am]:i.ONE_MINUS_CONSTANT_COLOR,[om]:i.CONSTANT_ALPHA,[cm]:i.ONE_MINUS_CONSTANT_ALPHA};function me(B,le,ie,Re,ve,Se,Ye,yt,xe,Ze){if(B===wr){g===!0&&(Oe(i.BLEND),g=!1);return}if(g===!1&&(ge(i.BLEND),g=!0),B!==qp){if(B!==m||Ze!==C){if((x!==Rr||E!==Rr)&&(i.blendEquation(i.FUNC_ADD),x=Rr,E=Rr),Ze)switch(B){case Ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",B);break}else switch(B){case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",B);break}_=null,y=null,M=null,v=null,S.set(0,0,0),D=0,m=B,C=Ze}return}ve=ve||le,Se=Se||ie,Ye=Ye||Re,(le!==x||ve!==E)&&(i.blendEquationSeparate(ot[le],ot[ve]),x=le,E=ve),(ie!==_||Re!==y||Se!==M||Ye!==v)&&(i.blendFuncSeparate(ce[ie],ce[Re],ce[Se],ce[Ye]),_=ie,y=Re,M=Se,v=Ye),(yt.equals(S)===!1||xe!==D)&&(i.blendColor(yt.r,yt.g,yt.b,xe),S.copy(yt),D=xe),m=B,C=!1}function be(B,le){B.side===Ht?Oe(i.CULL_FACE):ge(i.CULL_FACE);let ie=B.side===tn;le&&(ie=!ie),Ie(ie),B.blending===Ea&&B.transparent===!1?me(wr):me(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;o.setTest(Re),Re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ve(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(B){A!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),A=B)}function ye(B){B!==Vp?(ge(i.CULL_FACE),B!==F&&(B===zu?i.cullFace(i.BACK):B===Wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),F=B}function nt(B){B!==q&&(H&&i.lineWidth(B),q=B)}function Ve(B,le,ie){B?(ge(i.POLYGON_OFFSET_FILL),(O!==le||N!==ie)&&(O=le,N=ie,a.getReversed()&&(le=-le,ie=-ie),i.polygonOffset(le,ie))):Oe(i.POLYGON_OFFSET_FILL)}function xt(B){B?ge(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function ut(B){B===void 0&&(B=i.TEXTURE0+G-1),L!==B&&(i.activeTexture(B),L=B)}function mt(B,le,ie){ie===void 0&&(L===null?ie=i.TEXTURE0+G-1:ie=L);let Re=k[ie];Re===void 0&&(Re={type:void 0,texture:void 0},k[ie]=Re),(Re.type!==B||Re.texture!==le)&&(L!==ie&&(i.activeTexture(ie),L=ie),i.bindTexture(B,le||pe[B]),Re.type=B,Re.texture=le)}function W(){let B=k[L];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function Ft(){try{i.texSubImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function ne(){try{i.texSubImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function ke(){try{i.texStorage2D(...arguments)}catch(B){st("WebGLState:",B)}}function P(){try{i.texStorage3D(...arguments)}catch(B){st("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function j(){try{i.texImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function fe(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function he(B,le){u[B]!==le&&(i.pixelStorei(B,le),u[B]=le)}function Me(B){z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),z.copy(B))}function Ee(B){te.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),te.copy(B))}function re(B,le){let ie=c.get(le);ie===void 0&&(ie=new WeakMap,c.set(le,ie));let Re=ie.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(le,B.name),i.uniformBlockBinding(le,Re,Re),ie.set(B,Re))}function oe(B,le,ie){let ve=c.get(le).get(B);l[ve]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ie),l[ve]=ie)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},L=null,k={},d={},l={},f=new WeakMap,p=[],b=null,g=!1,m=null,x=null,_=null,y=null,E=null,M=null,v=null,S=new Ce(0,0,0),D=0,C=!1,A=null,F=null,q=null,O=null,N=null,z.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Oe,bindFramebuffer:at,drawBuffers:Te,useProgram:Qe,setBlending:me,setMaterial:be,setFlipSided:Ie,setCullFace:ye,setLineWidth:nt,setPolygonOffset:Ve,setScissorTest:xt,activeTexture:ut,bindTexture:mt,unbindTexture:W,compressedTexImage2D:Jt,compressedTexImage3D:dt,texImage2D:T,texImage3D:j,pixelStorei:he,getParameter:fe,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:ke,texStorage3D:P,texSubImage2D:Ft,texSubImage3D:ne,compressedTexSubImage2D:Be,compressedTexSubImage3D:Fe,scissor:Me,viewport:Ee,reset:we}}function FM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):la("canvas")}function x(P,T,j){let fe=1,he=ke(P);if((he.width>j||he.height>j)&&(fe=j/Math.max(he.width,he.height)),fe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Me=Math.floor(fe*he.width),Ee=Math.floor(fe*he.height);d===void 0&&(d=m(Me,Ee));let re=T?m(Me,Ee):d;return re.width=Me,re.height=Ee,re.getContext("2d").drawImage(P,0,0,Me,Ee),Ke("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Me+"x"+Ee+")."),re}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function _(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,j,fe,he,Me=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;fe&&(Ee=e.get("EXT_texture_norm16"),Ee||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===i.RED&&(j===i.FLOAT&&(re=i.R32F),j===i.HALF_FLOAT&&(re=i.R16F),j===i.UNSIGNED_BYTE&&(re=i.R8),j===i.UNSIGNED_SHORT&&Ee&&(re=Ee.R16_EXT),j===i.SHORT&&Ee&&(re=Ee.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.R8UI),j===i.UNSIGNED_SHORT&&(re=i.R16UI),j===i.UNSIGNED_INT&&(re=i.R32UI),j===i.BYTE&&(re=i.R8I),j===i.SHORT&&(re=i.R16I),j===i.INT&&(re=i.R32I)),T===i.RG&&(j===i.FLOAT&&(re=i.RG32F),j===i.HALF_FLOAT&&(re=i.RG16F),j===i.UNSIGNED_BYTE&&(re=i.RG8),j===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RG16_EXT),j===i.SHORT&&Ee&&(re=Ee.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RG8UI),j===i.UNSIGNED_SHORT&&(re=i.RG16UI),j===i.UNSIGNED_INT&&(re=i.RG32UI),j===i.BYTE&&(re=i.RG8I),j===i.SHORT&&(re=i.RG16I),j===i.INT&&(re=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RGB8UI),j===i.UNSIGNED_SHORT&&(re=i.RGB16UI),j===i.UNSIGNED_INT&&(re=i.RGB32UI),j===i.BYTE&&(re=i.RGB8I),j===i.SHORT&&(re=i.RGB16I),j===i.INT&&(re=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),j===i.UNSIGNED_INT&&(re=i.RGBA32UI),j===i.BYTE&&(re=i.RGBA8I),j===i.SHORT&&(re=i.RGBA16I),j===i.INT&&(re=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RGB16_EXT),j===i.SHORT&&Ee&&(re=Ee.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),T===i.RGBA){let oe=Me?fo:vt.getTransfer(he);j===i.FLOAT&&(re=i.RGBA32F),j===i.HALF_FLOAT&&(re=i.RGBA16F),j===i.UNSIGNED_BYTE&&(re=oe===Ut?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RGBA16_EXT),j===i.SHORT&&Ee&&(re=Ee.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(P,T){let j;return P?T===null||T===Pi||T===Pr?j=i.DEPTH24_STENCIL8:T===hi?j=i.DEPTH32F_STENCIL8:T===wa&&(j=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pi||T===Pr?j=i.DEPTH_COMPONENT24:T===hi?j=i.DEPTH_COMPONENT32F:T===wa&&(j=i.DEPTH_COMPONENT16),j}function S(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function D(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),b.register(P,T,T)}function C(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function A(P){q(P.target)}function F(P){O(P.target)}function q(P){P.removeEventListener("dispose",A),C(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function O(P){P.removeEventListener("dispose",F),C(P),Q(P)}function N(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):q(T))}p.clear(),u.clear()}function G(P){let T=n.get(P);if(T.__webglInit===void 0)return;let j=P.source,fe=f.get(j);if(fe){let he=fe[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&H(P),Object.keys(fe).length===0&&f.delete(j)}n.remove(P)}function H(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let j=P.source,fe=f.get(j);delete fe[T.__cacheKey],a.memory.textures--}function Q(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&q(j),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let Me=0;Me<T.__webglFramebuffer[he].length;Me++)i.deleteFramebuffer(T.__webglFramebuffer[he][Me]);else i.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)i.deleteFramebuffer(T.__webglFramebuffer[he]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let fe=P.textures;for(let he=0,Me=fe.length;he<Me;he++){let Ee=n.get(fe[he]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(fe[he])}n.remove(P)}let Y=0;function L(){Y=0}function k(){return Y}function K(P){Y=P}function Z(){let P=Y;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function te(P,T){let j=n.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let fe=P.image;if(fe===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{be(j,P,T);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function de(P,T){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){be(j,P,T);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function pe(P,T){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){be(j,P,T);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function ge(P,T){let j=n.get(P);if(P.version>0&&j.__version!==P.version){Ie(j,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let Oe={[an]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},at={[on]:i.NEAREST,[Pl]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Te={[gm]:i.NEVER,[cd]:i.ALWAYS,[bm]:i.LESS,[ad]:i.LEQUAL,[xm]:i.EQUAL,[od]:i.GEQUAL,[ym]:i.GREATER,[_m]:i.NOTEQUAL};function Qe(P,T){if(T.type===hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===Ta||T.magFilter===Cr||T.magFilter===gi||T.minFilter===fn||T.minFilter===Ta||T.minFilter===Cr||T.minFilter===gi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Oe[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Oe[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Oe[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,at[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==Cr&&T.minFilter!==gi||T.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ot(P,T){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A),D(T));let fe=T.source,he=f.get(fe);he===void 0&&(he={},f.set(fe,he));let Me=z(T);if(Me!==P.__cacheKey){he[Me]===void 0&&(he[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),he[Me].usedTimes++;let Ee=he[P.__cacheKey];Ee!==void 0&&(he[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&H(T)),P.__cacheKey=Me,P.__webglTexture=he[Me].texture}return j}function ce(P,T,j){return Math.floor(Math.floor(P/j)/T)}function me(P,T,j,fe){let Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,fe,T.data);else{Me.sort((B,le)=>B.start-le.start);let Ee=0;for(let B=1;B<Me.length;B++){let le=Me[Ee],ie=Me[B],Re=le.start+le.count,ve=ce(ie.start,T.width,4),Se=ce(le.start,T.width,4);ie.start<=Re+1&&ve===Se&&ce(ie.start+ie.count-1,T.width,4)===ve?le.count=Math.max(le.count,ie.start+ie.count-le.start):(++Ee,Me[Ee]=ie)}Me.length=Ee+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,le=Me.length;B<le;B++){let ie=Me[B],Re=Math.floor(ie.start/4),ve=Math.ceil(ie.count/4),Se=Re%T.width,Ye=Math.floor(Re/T.width),yt=ve,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Se,Ye,yt,xe,j,fe,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function be(P,T,j){let fe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=i.TEXTURE_3D);let he=ot(P,T),Me=T.source;t.bindTexture(fe,P.__webglTexture,i.TEXTURE0+j);let Ee=n.get(Me);if(Me.version!==Ee.__version||he===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xe=vt.getPrimaries(vt.workingColorSpace),Ze=T.colorSpace===xi?null:vt.getPrimaries(T.colorSpace),gt=T.colorSpace===xi||xe===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=x(T.image,!1,s.maxTextureSize);oe=Fe(T,oe);let we=r.convert(T.format,T.colorSpace),B=r.convert(T.type),le=M(T.internalFormat,we,B,T.normalized,T.colorSpace,T.isVideoTexture);Qe(fe,T);let ie,Re=T.mipmaps,ve=T.isVideoTexture!==!0,Se=Ee.__version===void 0||he===!0,Ye=Me.dataReady,yt=S(T,oe);if(T.isDepthTexture)le=v(T.format===vs,T.type),Se&&(ve?t.texStorage2D(i.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,we,B,null));else if(T.isDataTexture)if(Re.length>0){ve&&Se&&t.texStorage2D(i.TEXTURE_2D,yt,le,Re[0].width,Re[0].height);for(let xe=0,Ze=Re.length;xe<Ze;xe++)ie=Re[xe],ve?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,we,B,ie.data):t.texImage2D(i.TEXTURE_2D,xe,le,ie.width,ie.height,0,we,B,ie.data);T.generateMipmaps=!1}else ve?(Se&&t.texStorage2D(i.TEXTURE_2D,yt,le,oe.width,oe.height),Ye&&me(T,oe,we,B)):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,we,B,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,le,Re[0].width,Re[0].height,oe.depth);for(let xe=0,Ze=Re.length;xe<Ze;xe++)if(ie=Re[xe],T.format!==bi)if(we!==null)if(ve){if(Ye)if(T.layerUpdates.size>0){let gt=_d(ie.width,ie.height,T.format,T.type);for(let Le of T.layerUpdates){let kt=ie.data.subarray(Le*gt/ie.data.BYTES_PER_ELEMENT,(Le+1)*gt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Le,ie.width,ie.height,1,we,kt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,oe.depth,we,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,le,ie.width,ie.height,oe.depth,0,ie.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,oe.depth,we,B,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,le,ie.width,ie.height,oe.depth,0,we,B,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&Se&&t.texStorage2D(i.TEXTURE_2D,yt,le,Re[0].width,Re[0].height);for(let xe=0,Ze=Re.length;xe<Ze;xe++)ie=Re[xe],T.format!==bi?we!==null?ve?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,we,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,le,ie.width,ie.height,0,ie.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,we,B,ie.data):t.texImage2D(i.TEXTURE_2D,xe,le,ie.width,ie.height,0,we,B,ie.data)}else if(T.isDataArrayTexture)if(ve){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,le,oe.width,oe.height,oe.depth),Ye)if(T.layerUpdates.size>0){let xe=_d(oe.width,oe.height,T.format,T.type);for(let Ze of T.layerUpdates){let gt=oe.data.subarray(Ze*xe/oe.data.BYTES_PER_ELEMENT,(Ze+1)*xe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,oe.width,oe.height,1,we,B,gt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,B,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,we,B,oe.data);else if(T.isData3DTexture)ve?(Se&&t.texStorage3D(i.TEXTURE_3D,yt,le,oe.width,oe.height,oe.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,B,oe.data)):t.texImage3D(i.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,we,B,oe.data);else if(T.isFramebufferTexture){if(Se)if(ve)t.texStorage2D(i.TEXTURE_2D,yt,le,oe.width,oe.height);else{let xe=oe.width,Ze=oe.height;for(let gt=0;gt<yt;gt++)t.texImage2D(i.TEXTURE_2D,gt,le,xe,Ze,0,we,B,null),xe>>=1,Ze>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),oe.parentNode!==xe){xe.appendChild(oe),u.add(T),xe.onpaint=Ze=>{let gt=Ze.changedElements;for(let Le of u)gt.includes(Le.image)&&(Le.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let gt=i.RGBA,Le=i.RGBA,kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,Le,kt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(ve&&Se){let xe=ke(Re[0]);t.texStorage2D(i.TEXTURE_2D,yt,le,xe.width,xe.height)}for(let xe=0,Ze=Re.length;xe<Ze;xe++)ie=Re[xe],ve?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,we,B,ie):t.texImage2D(i.TEXTURE_2D,xe,le,we,B,ie);T.generateMipmaps=!1}else if(ve){if(Se){let xe=ke(oe);t.texStorage2D(i.TEXTURE_2D,yt,le,xe.width,xe.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,B,oe)}else t.texImage2D(i.TEXTURE_2D,0,le,we,B,oe);_(T)&&T.mipmapsAutoUpdate===!0&&y(fe),Ee.__version=Me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ie(P,T,j){if(T.image.length!==6)return;let fe=ot(P,T),he=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);let Me=n.get(he);if(he.version!==Me.__version||fe===!0){t.activeTexture(i.TEXTURE0+j);let Ee=vt.getPrimaries(vt.workingColorSpace),re=T.colorSpace===xi?null:vt.getPrimaries(T.colorSpace),oe=T.colorSpace===xi||Ee===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let we=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,le=[];for(let Le=0;Le<6;Le++)!we&&!B?le[Le]=x(T.image[Le],!0,s.maxCubemapSize):le[Le]=B?T.image[Le].image:T.image[Le],le[Le]=Fe(T,le[Le]);let ie=le[0],Re=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),Se=M(T.internalFormat,Re,ve,T.normalized,T.colorSpace),Ye=T.isVideoTexture!==!0,yt=Me.__version===void 0||fe===!0,xe=he.dataReady,Ze=S(T,ie);Qe(i.TEXTURE_CUBE_MAP,T);let gt;if(T.isDepthTexture){if(Se=v(T.format===vs,T.type),yt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,ie.width,ie.height,0,Re,ve,null)}else if(we){Ye&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Se,ie.width,ie.height);for(let Le=0;Le<6;Le++){gt=le[Le].mipmaps;for(let kt=0;kt<gt.length;kt++){let yn=gt[kt];T.format!==bi?Re!==null?Ye?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt,0,0,yn.width,yn.height,Re,yn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt,Se,yn.width,yn.height,0,yn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt,0,0,yn.width,yn.height,Re,ve,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt,Se,yn.width,yn.height,0,Re,ve,yn.data)}}}else{if(gt=T.mipmaps,Ye&&yt){gt.length>0&&Ze++;let Le=ke(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Se,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(B){Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,le[Le].width,le[Le].height,Re,ve,le[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,le[Le].width,le[Le].height,0,Re,ve,le[Le].data);for(let kt=0;kt<gt.length;kt++){let Is=gt[kt].image[Le].image;Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt+1,0,0,Is.width,Is.height,Re,ve,Is.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt+1,Se,Is.width,Is.height,0,Re,ve,Is.data)}}else{Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Re,ve,le[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,Re,ve,le[Le]);for(let kt=0;kt<gt.length;kt++){let yn=gt[kt];Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt+1,0,0,Re,ve,yn.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,kt+1,Se,Re,ve,yn.image[Le])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Me.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ye(P,T,j,fe,he,Me){let Ee=r.convert(j.format,j.colorSpace),re=r.convert(j.type),oe=M(j.internalFormat,Ee,re,j.normalized,j.colorSpace),we=n.get(T),B=n.get(j);if(B.__renderTarget=T,!we.__hasExternalTextures){let le=Math.max(1,T.width>>Me),ie=Math.max(1,T.height>>Me);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Me,oe,le,ie,T.depth,0,Ee,re,null):t.texImage2D(he,Me,oe,le,ie,0,Ee,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ne(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,he,B.__webglTexture,0,Ft(T)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,he,B.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(P,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let fe=T.depthTexture,he=fe&&fe.isDepthTexture?fe.type:null,Me=v(T.stencilBuffer,he),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(T),Me,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(T),Me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{let fe=T.textures;for(let he=0;he<fe.length;he++){let Me=fe[he],Ee=r.convert(Me.format,Me.colorSpace),re=r.convert(Me.type),oe=M(Me.internalFormat,Ee,re,Me.normalized,Me.colorSpace);ne(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(T),oe,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(T),oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,oe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(P,T,j){let fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(T.depthTexture);he.__renderTarget=T;let Me=fe?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),fe?ge(T.depthTexture,0):te(T.depthTexture,0);let Ee=he.__webglTexture,re=Ft(T),oe=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,we=T.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===fs)ne(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,oe,Ee,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,we,oe,Ee,0);else if(T.depthTexture.format===vs)ne(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,oe,Ee,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,we,oe,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(P){let T=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let fe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",he)};fe.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=fe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let fe=0;fe<6;fe++)Ve(T.__webglFramebuffer[fe],P,fe);else P.texture.mipmaps.length>0?Ve(T.__webglFramebuffer[0],P,0):Ve(T.__webglFramebuffer,P,0);else if(j){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=i.createRenderbuffer(),nt(T.__webglDepthbuffer[fe],P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),nt(T.__webglDepthbuffer,P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(P,T,j){let fe=n.get(P);T!==void 0&&ye(fe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&xt(P)}function mt(P){let T=P.texture,j=n.get(P),fe=n.get(T);P.addEventListener("dispose",F),D(P);let he=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=T.version,a.memory.textures++),Me){j.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){j.__webglFramebuffer[re]=[];for(let oe=0;oe<T.mipmaps.length;oe++)j.__webglFramebuffer[re][oe]=i.createFramebuffer()}else j.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)j.__webglFramebuffer[re]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let re=0,oe=he.length;re<oe;re++){let we=n.get(he[re]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ne(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){let oe=he[re];j.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[re]);let we=r.convert(oe.format,oe.colorSpace),B=r.convert(oe.type),le=M(oe.internalFormat,we,B,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ie=Ft(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,le,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,j.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)ye(j.__webglFramebuffer[re][oe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else ye(j.__webglFramebuffer[re],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let re=0,oe=he.length;re<oe;re++){let we=he[re],B=n.get(we),le=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,B.__webglTexture),Qe(le,we),ye(j.__webglFramebuffer,P,we,i.COLOR_ATTACHMENT0+re,le,0),_(we)&&y(le)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,fe.__webglTexture),Qe(re,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)ye(j.__webglFramebuffer[oe],P,T,i.COLOR_ATTACHMENT0,re,oe);else ye(j.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,re,0);_(T)?y(re):T.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&xt(P)}function W(P){let T=P.textures;for(let j=0,fe=T.length;j<fe;j++){let he=T[j];if(_(he)&&he.mipmapsAutoUpdate===!0){let Me=E(P),Ee=n.get(he).__webglTexture;t.bindTexture(Me,Ee),y(Me),t.unbindTexture()}}}let Jt=[];function dt(P){if(P.samples>0){if(ne(P)===!1){let T=P.textures,j=P.width,fe=P.height,he=i.COLOR_BUFFER_BIT,Me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),re=T.length>1;if(re)for(let we=0;we<T.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let we=0;we<T.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let B=n.get(T[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,j,fe,0,0,j,fe,he,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Jt.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<T.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let B=n.get(T[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ft(P){return Math.min(s.maxSamples,P.samples)}function ne(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Fe(P,T){let j=P.colorSpace,fe=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Hn&&j!==xi&&(vt.getTransfer(j)===Ut?(fe!==bi||he!==$n)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",j)),T}function ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=L,this.getTextureUnits=k,this.setTextureUnits=K,this.setTexture2D=te,this.setTexture2DArray=de,this.setTexture3D=pe,this.setTextureCube=ge,this.rebindTextures=ut,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ne,this.dispose=N}function UM(i,e){function t(n,s=xi){let r,a=vt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return i.BYTE;if(n===ed)return i.SHORT;if(n===wa)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===bi)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===qo||n===Xo)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Bl||n===Hl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===jo||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kl||n===Yl||n===Jl||n===Zl||n===$l||n===Ql||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ch||n===lh||n===hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ch)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===dh||n===Ko||n===fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:OM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new se(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new Cd,m={},x=t.getContextAttributes(),_=null,y=null,E=[],M=[],v=new ae,S=null,D=null,C=new jt;C.viewport=new Bt;let A=new jt;A.viewport=new Bt;let F=[C,A],q=new wl,O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let te=E[z];return te===void 0&&(te=new fa,E[z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(z){let te=E[z];return te===void 0&&(te=new fa,E[z]=te),te.getGripSpace()},this.getHand=function(z){let te=E[z];return te===void 0&&(te=new fa,E[z]=te),te.getHandSpace()};function G(z){let te=M.indexOf(z.inputSource);if(te===-1)return;let de=E[te];de!==void 0&&(de.update(z.inputSource,z.frame,c||a),de.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let z=0;z<E.length;z++){let te=M[z];te!==null&&(M[z]=null,E[z].disconnect(te))}O=null,N=null,g.reset();for(let z in m)delete m[z];if(e.setRenderTarget(_),f=null,d=null,u=null,s=null,y=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),D!==null){let z=D.camera;z.fov=D.fov,z.zoom=D.zoom,z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,pe=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?vs:fs,pe=x.stencil?Pr:Pi);let Oe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ii(d.textureWidth,d.textureHeight,{format:bi,type:$n,depthTexture:new ms(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ii(f.framebufferWidth,f.framebufferHeight,{format:bi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(z){for(let te=0;te<z.removed.length;te++){let de=z.removed[te],pe=M.indexOf(de);pe>=0&&(M[pe]=null,E[pe].disconnect(de))}for(let te=0;te<z.added.length;te++){let de=z.added[te],pe=M.indexOf(de);if(pe===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=M.length){M.push(de),pe=Oe;break}else if(M[Oe]===null){M[Oe]=de,pe=Oe;break}if(pe===-1)break}let ge=E[pe];ge&&ge.connect(de)}}function Y(z,te){te===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(te.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let te=z.near,de=z.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(de=g.depthFar)),q.near=A.near=C.near=te,q.far=A.far=C.far=de,(O!==q.near||N!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),O=q.near,N=q.far),q.layers.mask=z.layers.mask|6,C.layers.mask=q.layers.mask&-5,A.layers.mask=q.layers.mask&-3;let pe=z.parent,ge=q.cameras;Y(q,pe);for(let Oe=0;Oe<ge.length;Oe++)Y(ge[Oe],pe);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&z.isPerspectiveCamera&&(D={camera:z,fov:z.fov,zoom:z.zoom}),L(z,q,pe)};function L(z,te,de){de===null?z.matrix.copy(te.matrixWorld):(z.matrix.copy(de.matrixWorld),z.matrix.invert(),z.matrix.multiply(te.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=mr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(z){return m[z]};let k=null;function K(z,te){if(h=te.getViewerPose(c||a),p=te,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let pe=!1;de.length!==q.cameras.length&&(q.cameras.length=0,pe=!0);for(let Te=0;Te<de.length;Te++){let Qe=de[Te],ot=null;if(f!==null)ot=f.getViewport(Qe);else{let me=u.getViewSubImage(d,Qe);ot=me.viewport,Te===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let ce=F[Te];ce===void 0&&(ce=new jt,ce.layers.enable(Te),ce.viewport=new Bt,F[Te]=ce),ce.matrix.fromArray(Qe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Qe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ot.x,ot.y,ot.width,ot.height),Te===0&&(q.matrix.copy(ce.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),pe===!0&&q.cameras.push(ce)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Te=u.getDepthInformation(de[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,s.renderState)}if(ge&&ge.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Te=0;Te<de.length;Te++){let Qe=de[Te].camera;if(Qe){let ot=m[Qe];ot||(ot=new To,m[Qe]=ot);let ce=u.getCameraImage(Qe);ot.sourceTexture=ce}}}}for(let de=0;de<E.length;de++){let pe=M[de],ge=E[de];pe!==null&&ge!==void 0&&ge.update(pe,te,c||a)}k&&k(z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let Z=new e0;Z.setAnimationLoop(K),this.setAnimationLoop=function(z){k=z},this.dispose=function(){}}},BM=new We,h0=new lt;h0.set(-1,0,0,0,1,0,0,0,1);function HM(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,bd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(h0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zM(i,e,t,n){let s={},r={};function a(x,_){let y=_.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,_){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",g));let E=_.program;n.updateUBOMapping(x,E);let M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let _=i.createBuffer(),y=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,v=y.length;M<v;M++){let S=y[M];if(Array.isArray(S))for(let D=0,C=S.length;D<C;D++)h(S[D],M,D,E);else h(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,y,E){if(d(x,_,y,E)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let D=0;D<v.length;D++){let C=v[D],A=b(C,!0);u(C,x.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function u(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function d(x,_,y,E){let M=x.value,v=_+"_"+y;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let S=E[v],D=!1;for(let C=0;C<M.length;C++)f(M[C],S,C)===!0&&(D=!0);return D}return f(M,E,v)}function f(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{let E=_[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let _=x.uniforms,y=0,E=16;for(let v=0,S=_.length;v<S;v++){let D=Array.isArray(_[v])?_[v]:[_[v]];for(let C=0,A=D.length;C<A;C++){let F=D[C],q=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(_[v])||Array.isArray(F.value),N=y;for(let H=0,Q=q.length;H<Q;H++){let Y=q[H],L=b(Y,O),k=y%E,K=k%L.boundary,Z=k+K;y+=K,Z!==0&&E-Z<L.storage&&(y+=E-Z),H===0&&(N=y),y+=L.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((y-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let M=y%E;return M>0&&(y+=E-M),x.__size=y,x.__cache={},this}function b(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let _=x.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function VM(){return $i===null&&($i=new ga(GM,16,16,js,Ii),$i.name="DFG_LUT",$i.minFilter=fn,$i.magFilter=fn,$i.wrapS=Xn,$i.wrapT=Xn,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Ms=class{constructor(e={}){let{canvas:t=vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,g=new Set([Ol,Ul,Fl]),m=new Set([$n,Pi,wa,Pr,Ll,Dl]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,M=null,v=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,F=null,q=null,O=null,N=null;this._outputColorSpace=rt;let G=0,H=0,Q=null,Y=-1,L=null,k=new Bt,K=new Bt,Z=null,z=new Ce(0),te=0,de=t.width,pe=t.height,ge=1,Oe=null,at=null,Te=new Bt(0,0,de,pe),Qe=new Bt(0,0,de,pe),ot=!1,ce=new zs,me=new ol,be=!1,Ie=!1,ye=new We,nt=new I,Ve=new Bt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function mt(){return Q===null?ge:1}let W=n;function Jt(w,V){return t.getContext(w,V)}let dt,Ft,ne,Be,Fe,ke,P,T,j,fe,he,Me,Ee,re,oe,we,B,le,ie,Re,ve,Se,Ye;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Le,!1),W===null){let V="webgl2";if(W=Jt(V,w),W===null)throw Jt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(w){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),st("WebGLRenderer: "+w.message),w}function yt(){dt=new ev(W),dt.init(),ve=new UM(W,dt),Ft=new V_(W,dt,e,ve),ne=new NM(W,dt),Ft.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),q=W.createFramebuffer(),O=W.createFramebuffer(),N=W.createFramebuffer(),Be=new iv(W),Fe=new _M,ke=new FM(W,dt,ne,Fe,Ft,ve,Be),P=new Q_(C),T=new rx(W),Se=new z_(W,T),j=new tv(W,T,Be,Se),fe=new rv(W,j,T,Se,Be),le=new sv(W,Ft,ke),oe=new W_(Fe),he=new yM(C,P,dt,Ft,Se,oe),Me=new HM(C,Fe),Ee=new MM,re=new AM(dt),B=new H_(C,P,ne,fe,p,l),we=new DM(C,fe,Ft),Ye=new zM(W,Be,Ft,ne),ie=new G_(W,dt,Be),Re=new nv(W,dt,Be),Be.programs=he.programs,C.capabilities=Ft,C.extensions=dt,C.properties=Fe,C.renderLists=Ee,C.shadowMap=we,C.state=ne,C.info=Be}b!==$n&&(D=new ov(b,t.width,t.height,o,s,r));let xe=new Pd(C,W);this.xr=xe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(de,pe,!1))},this.getSize=function(w){return w.set(de,pe)},this.setSize=function(w,V,ee=!0){if(xe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}de=w,pe=V,t.width=Math.floor(w*ge),t.height=Math.floor(V*ge),ee===!0&&(t.style.width=w+"px",t.style.height=V+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(de*ge,pe*ge).floor()},this.setDrawingBufferSize=function(w,V,ee){de=w,pe=V,ge=ee,t.width=Math.floor(w*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(b===$n){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(k)},this.getViewport=function(w){return w.copy(Te)},this.setViewport=function(w,V,ee,J){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,V,ee,J),ne.viewport(k.copy(Te).multiplyScalar(mt()).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,V,ee,J){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,V,ee,J),ne.scissor(K.copy(Qe).multiplyScalar(mt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(w){ne.setScissorTest(ot=w)},this.setOpaqueSort=function(w){Oe=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,ee=!0){let J=0;if(w){let $=!1;if(Q!==null){let Pe=Q.texture.format;$=g.has(Pe)}if($){let Pe=Q.texture.type,He=m.has(Pe),Ae=B.getClearColor(),Ue=B.getClearAlpha(),je=Ae.r,ht=Ae.g,wt=Ae.b;He?(x[0]=je,x[1]=ht,x[2]=wt,x[3]=Ue,W.clearBufferuiv(W.COLOR,0,x)):(_[0]=je,_[1]=ht,_[2]=wt,_[3]=Ue,W.clearBufferiv(W.COLOR,0,_))}else J|=W.COLOR_BUFFER_BIT}V&&(J|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),B.dispose(),Ee.dispose(),re.dispose(),ke.dispose(),Fe.dispose(),P.dispose(),fe.dispose(),j.dispose(),Se.dispose(),Ye.dispose(),he.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Of),xe.removeEventListener("sessionend",kf),rr.stop()};function Ze(w){w.preventDefault(),po("WebGLRenderer: Context Lost."),A=!0}function gt(){po("WebGLRenderer: Context Restored."),A=!1;let w=Be.autoReset,V=we.enabled,ee=we.autoUpdate,J=we.needsUpdate,$=we.type;yt(),Be.autoReset=w,we.enabled=V,we.autoUpdate=ee,we.needsUpdate=J,we.type=$}function Le(w){st("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){let V=w.target;V.removeEventListener("dispose",kt),yn(V)}function yn(w){Is(w),Fe.remove(w)}function Is(w){let V=Fe.get(w).programs;V!==void 0&&(V.forEach(function(ee){he.releaseProgram(ee)}),w.isShaderMaterial&&he.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,ee,J,$,Pe){V===null&&(V=xt);let He=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ae=wg(w,V,ee,J,$);ne.setMaterial(J,He);let Ue=ee.index,je=1;if(J.wireframe===!0){if(Ue=j.getWireframeAttribute(ee),Ue===void 0)return;je=2}let ht=ee.drawRange,wt=ee.attributes.position,ze=ht.start*je,Rt=(ht.start+ht.count)*je;Pe!==null&&(ze=Math.max(ze,Pe.start*je),Rt=Math.min(Rt,(Pe.start+Pe.count)*je)),Ue!==null?(ze=Math.max(ze,0),Rt=Math.min(Rt,Ue.count)):wt!=null&&(ze=Math.max(ze,0),Rt=Math.min(Rt,wt.count));let cn=Rt-ze;if(cn<0||cn===1/0)return;Se.setup($,J,Ae,ee,Ue);let Xt,Vt=ie;if(Ue!==null&&(Xt=T.get(Ue),Vt=Re,Vt.setIndex(Xt)),$.isMesh)J.wireframe===!0?(ne.setLineWidth(J.wireframeLinewidth*mt()),Vt.setMode(W.LINES)):Vt.setMode(W.TRIANGLES);else if($.isLine){let Cn=J.linewidth;Cn===void 0&&(Cn=1),ne.setLineWidth(Cn*mt()),$.isLineSegments?Vt.setMode(W.LINES):$.isLineLoop?Vt.setMode(W.LINE_LOOP):Vt.setMode(W.LINE_STRIP)}else $.isPoints?Vt.setMode(W.POINTS):$.isSprite&&Vt.setMode(W.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Vt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Cn=$._multiDrawStarts,Ge=$._multiDrawCounts,kn=$._multiDrawCount,Lt=Ue?T.get(Ue).bytesPerElement:1,ar=Fe.get(J).currentProgram.getUniforms();for(let Pn=0;Pn<kn;Pn++)ar.setValue(W,"_gl_DrawID",Pn),Vt.render(Cn[Pn]/Lt,Ge[Pn])}else if($.isInstancedMesh)Vt.renderInstances(ze,cn,$.count);else if(ee.isInstancedBufferGeometry){let Cn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ge=Math.min(ee.instanceCount,Cn);Vt.renderInstances(ze,cn,Ge)}else Vt.render(ze,cn)};function Uf(w,V,ee,J){F!==null&&w.isNodeMaterial&&F.setObject(J,w),be===!0&&oe.setState(w,ee,!1),w.transparent===!0&&w.side===Ht&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,Ka(w,V,J),w.side=Yi,w.needsUpdate=!0,Ka(w,V,J),w.side=Ht):Ka(w,V,J)}this.compile=function(w,V,ee=null){ee===null&&(ee=w),F!==null&&F.renderStart(w,V,ee),M=re.get(ee),M.init(V),S.push(M),ee.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),w!==ee&&w.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Ie=this.localClippingEnabled,be=oe.init(this.clippingPlanes,Ie),be===!0&&oe.setGlobalState(this.clippingPlanes,V),F!==null&&we.render(M.state.shadowsArray,ee,V);let J=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pe=$.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let Ae=Pe[He];Uf(Ae,ee,V,$),J.add(Ae)}else Uf(Pe,ee,V,$),J.add(Pe)}),M=S.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(w,V,ee=null){let J=this.compile(w,V,ee);return new Promise($=>{function Pe(){if(J.forEach(function(He){let Ue=Fe.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&J.delete(He)}),J.size===0){$(w);return}setTimeout(Pe,10)}dt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Yh=null;function Sg(w){Yh&&Yh(w)}function Of(){rr.stop()}function kf(){rr.start()}let rr=new e0;rr.setAnimationLoop(Sg),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(w){Yh=w,xe.setAnimationLoop(w),w===null?rr.stop():rr.start()},xe.addEventListener("sessionstart",Of),xe.addEventListener("sessionend",kf),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;F!==null&&F.renderStart(w,V);let ee=xe.enabled===!0&&xe.isPresenting===!0,J=D!==null&&(Q===null||ee)&&D.begin(C,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(V),V=xe.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,V,Q),M=re.get(w,S.length),M.init(V),M.state.textureUnits=ke.getTextureUnits(),S.push(M),ye.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?me.setFromArrayCamera(V):ce.setFromProjectionMatrix(ye,fi,V.reversedDepth),Ie=this.localClippingEnabled,be=oe.init(this.clippingPlanes,Ie),E=Ee.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let He=C.xr.getDepthSensingMesh();He!==null&&Jh(He,V,-1/0,C.sortObjects)}Jh(w,V,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(Oe,at),ut=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ut&&B.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),be===!0&&oe.beginShadows();let $=M.state.shadowsArray;if(we.render($,w,V),be===!0&&oe.endShadows(),(J&&D.hasRenderPass())===!1){let He=E.opaque,Ae=E.transmissive;if(M.setupLights(),V.isArrayCamera){let Ue=V.cameras;if(Ae.length>0)for(let je=0,ht=Ue.length;je<ht;je++){let wt=Ue[je];Hf(He,Ae,w,wt)}ut&&B.render(w);for(let je=0,ht=Ue.length;je<ht;je++){let wt=Ue[je];Bf(E,w,wt,wt.viewport)}}else Ae.length>0&&Hf(He,Ae,w,V),ut&&B.render(w),Bf(E,w,V)}Q!==null&&H===0&&(ke.updateMultisampleRenderTarget(Q),ke.updateRenderTargetMipmap(Q)),J&&D.end(C),w.isScene===!0&&w.onAfterRender(C,w,V),Se.resetDefaultState(),Y=-1,L=null,S.pop(),S.length>0?(M=S[S.length-1],ke.setTextureUnits(M.state.textureUnits),be===!0&&oe.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,F!==null&&F.renderEnd()};function Jh(w,V,ee,J){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let He=V.isArrayCamera?me:ce;if(!w.frustumCulled||w.intersectsFrustum(He)){J&&Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let Ae=fe.update(w),Ue=w.material;Ue.visible&&E.push(w,Ae,Ue,ee,Ve.z,null,V)}}else if(w.isMesh||w.isLine||w.isPoints){let He=V.isArrayCamera?me:ce;if(!w.frustumCulled||w.intersectsFrustum(He)){let Ae=fe.update(w),Ue=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ve.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ve.copy(Ae.boundingSphere.center)),Ve.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(Ue)){let je=Ae.groups;for(let ht=0,wt=je.length;ht<wt;ht++){let ze=je[ht],Rt=Ue[ze.materialIndex];Rt&&Rt.visible&&E.push(w,Ae,Rt,ee,Ve.z,ze,V)}}else Ue.visible&&E.push(w,Ae,Ue,ee,Ve.z,null,V)}}}let Pe=w.children;for(let He=0,Ae=Pe.length;He<Ae;He++)Jh(Pe[He],V,ee,J)}function Bf(w,V,ee,J){let{opaque:$,transmissive:Pe,transparent:He}=w;M.setupLightsView(ee),be===!0&&oe.setGlobalState(C.clippingPlanes,ee),J&&ne.viewport(k.copy(J)),$.length>0&&bc($,V,ee),Pe.length>0&&bc(Pe,V,ee),He.length>0&&bc(He,V,ee),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Hf(w,V,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let ze=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new ii(1,1,{generateMipmaps:!0,type:ze?Ii:$n,minFilter:gi,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Pe=M.state.transmissionRenderTarget[J.id],He=J.viewport||k;Pe.setSize(He.z*C.transmissionResolutionScale,He.w*C.transmissionResolutionScale);let Ae=C.getRenderTarget(),Ue=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(z),te=C.getClearAlpha(),te<1&&C.setClearColor(16777215,.5),C.clear(),ut&&B.render(ee);let ht=C.toneMapping;C.toneMapping=Ji;let wt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),be===!0&&oe.setGlobalState(C.clippingPlanes,J),bc(w,ee,J),ke.updateMultisampleRenderTarget(Pe),ke.updateRenderTargetMipmap(Pe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Rt=0,cn=V.length;Rt<cn;Rt++){let Xt=V[Rt],{object:Vt,geometry:Cn,material:Ge,group:kn}=Xt;if(Ge.side===Ht&&Vt.layers.test(J.layers)){let Lt=Ge.side;Ge.side=tn,Ge.needsUpdate=!0,zf(Vt,ee,J,Cn,Ge,kn),Ge.side=Lt,Ge.needsUpdate=!0,ze=!0}}ze===!0&&(ke.updateMultisampleRenderTarget(Pe),ke.updateRenderTargetMipmap(Pe))}C.setRenderTarget(Ae,Ue,je),C.setClearColor(z,te),wt!==void 0&&(J.viewport=wt),C.toneMapping=ht}function bc(w,V,ee){let J=V.isScene===!0?V.overrideMaterial:null;for(let $=0,Pe=w.length;$<Pe;$++){let He=w[$],{object:Ae,geometry:Ue,group:je}=He,ht=He.material;ht.allowOverride===!0&&J!==null&&(ht=J),Ae.layers.test(ee.layers)&&zf(Ae,V,ee,Ue,ht,je)}}function zf(w,V,ee,J,$,Pe){F!==null&&$.isNodeMaterial&&F.setObject(w,$),w.onBeforeRender(C,V,ee,J,$,Pe),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(C,V,ee,J,w,Pe),$.transparent===!0&&$.side===Ht&&$.forceSinglePass===!1?($.side=tn,$.needsUpdate=!0,C.renderBufferDirect(ee,V,J,$,w,Pe),$.side=Yi,$.needsUpdate=!0,C.renderBufferDirect(ee,V,J,$,w,Pe),$.side=Ht):C.renderBufferDirect(ee,V,J,$,w,Pe),w.onAfterRender(C,V,ee,J,$,Pe)}function Gf(w){let V=0;for(let ee of w)ee.texture!==null&&V++;return V}function Ka(w,V,ee){V.isScene!==!0&&(V=xt);let J=Fe.get(w),$=M.state.lights,Pe=M.state.shadowsArray,He=$.state.version,Ae=he.getParameters(w,$.state,Pe,V,ee,M.state.lightProbeGridArray),Ue=he.getProgramCacheKey(Ae),je=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;let ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=P.get(w.envMap||J.environment,ht),J.envMapRotation=J.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",kt),je=new Map,J.programs=je,J.programVariants=new Map);let wt=je.get(Ue);if(wt!==void 0){if(J.currentProgram===wt&&J.lightsStateVersion===He)return Wf(w,Ae),wt}else Ae.uniforms=he.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,ee,Ae),w.onBeforeCompile(Ae,C),wt=he.acquireProgram(Ae,Ue),je.set(Ue,wt),J.uniforms=Ae.uniforms;let ze=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=oe.uniform),Wf(w,Ae),J.needsLights=Ag(w),J.lightsStateVersion=He,J.needsLights&&(ze.ambientLightColor.value=$.state.ambient,ze.lightProbe.value=$.state.probe,ze.sunLights.value=$.state.sun,ze.sunLightShadows.value=$.state.sunShadow,ze.directionalLights.value=$.state.directional,ze.directionalLightShadows.value=$.state.directionalShadow,ze.spotLights.value=$.state.spot,ze.spotLightShadows.value=$.state.spotShadow,ze.rectAreaLights.value=$.state.rectArea,ze.ltc_1.value=$.state.rectAreaLTC1,ze.ltc_2.value=$.state.rectAreaLTC2,ze.pointLights.value=$.state.point,ze.pointLightShadows.value=$.state.pointShadow,ze.hemisphereLights.value=$.state.hemi,ze.sunShadowMatrix.value=$.state.sunShadowMatrix,ze.sunShadowCascade.value=$.state.sunShadowCascade,ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ze.spotLightMatrix.value=$.state.spotLightMatrix,ze.spotLightMap.value=$.state.spotLightMap,ze.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=Gf(M.state.lightProbeGridArray),J.currentProgram=wt,J.uniformsList=null,wt}function Tg(w,V,ee,J,$){let Pe=Fe.get(w),He=Pe.currentProgram.id+","+J+","+$,Ae=Pe.programVariants.get(He);return Ae===void 0?(Ae=Ka(w,V,ee),Pe.programVariants.set(He,Ae)):(Pe.currentProgram=Ae,Pe.uniformsList=null,Pe.outputColorSpace=J,Pe.toneMapping=$),Ae}function Vf(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=Aa.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Wf(w,V){let ee=Fe.get(w);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function wg(w,V,ee,J,$){V.isScene!==!0&&(V=xt),ke.resetTextureUnits();let Pe=V.fog,He=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,Ae=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:vt.workingColorSpace,Ue=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,je=P.get(J.envMap||He,Ue),ht=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,wt=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!ee.morphAttributes.position,Rt=!!ee.morphAttributes.normal,cn=!!ee.morphAttributes.color,Xt=Ji;J.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=C.toneMapping);let Vt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Cn=Vt!==void 0?Vt.length:0,Ge=Fe.get(J),kn=M.state.lights;if(be===!0&&(Ie===!0||w!==L)){let Zt=w===L&&J.id===Y;oe.setState(J,w,Zt)}let Lt=!1,ar=!1;J.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==kn.state.version||$.isBatchedMesh&&Ge.batching===!1||!$.isBatchedMesh&&Ge.batching===!0||$.isBatchedMesh&&Ge.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ge.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ge.instancing===!1||!$.isInstancedMesh&&Ge.instancing===!0||$.isSkinnedMesh&&Ge.skinning===!1||!$.isSkinnedMesh&&Ge.skinning===!0||$.isInstancedMesh&&Ge.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ge.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ge.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ge.instancingMorph===!1&&$.morphTexture!==null||Ge.envMap!==je||J.fog===!0&&Ge.fog!==Pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==ht||Ge.vertexTangents!==wt||Ge.morphTargets!==ze||Ge.morphNormals!==Rt||Ge.morphColors!==cn||Ge.morphTargetsCount!==Cn||Ge.numLightProbeGrids!==Gf(M.state.lightProbeGridArray)?Lt=!0:(Ge.outputColorSpace!==Ae||Ge.toneMapping!==Xt)&&(ar=!0):(Lt=!0,Ge.__version=J.version);let Pn=Ge.currentProgram;(Lt===!0||ar===!0)&&(Pn=ar===!0?Tg(J,V,$,Ae,Xt):Ka(J,V,$),F&&J.isNodeMaterial&&F.onUpdateProgram(J,Pn,Ge));let xc=!1,Ls=!1,or=!1,Ct=Pn.getUniforms(),Rn=Ge.uniforms;if(ne.useProgram(Pn.program)&&(xc=!0,Ls=!0,or=!0),J.id!==Y&&(Y=J.id,Ls=!0),xc||L!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ct.setValue(W,"projectionMatrix",w.projectionMatrix),Ct.setValue(W,"viewMatrix",w.matrixWorldInverse);let _n=Ct.map.cameraPosition;_n!==void 0&&_n.setValue(W,nt.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&Ct.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ct.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),L!==w&&(L=w,Ls=!0,or=!0)}if(Ge.needsLights&&(kn.state.sunShadowMap.length>0&&Ct.setValue(W,"sunShadowMap",kn.state.sunShadowMap,ke),kn.state.directionalShadowMap.length>0&&Ct.setValue(W,"directionalShadowMap",kn.state.directionalShadowMap,ke),kn.state.spotShadowMap.length>0&&Ct.setValue(W,"spotShadowMap",kn.state.spotShadowMap,ke),kn.state.pointShadowMap.length>0&&Ct.setValue(W,"pointShadowMap",kn.state.pointShadowMap,ke)),$.isSkinnedMesh){Ct.setOptional(W,$,"bindMatrix"),Ct.setOptional(W,$,"bindMatrixInverse");let Zt=$.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Ct.setValue(W,"boneTexture",Zt.boneTexture,ke))}$.isBatchedMesh&&(Ct.setOptional(W,$,"batchingTexture"),Ct.setValue(W,"batchingTexture",$._matricesTexture,ke),Ct.setOptional(W,$,"batchingIdTexture"),Ct.setValue(W,"batchingIdTexture",$._indirectTexture,ke),Ct.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&Ct.setValue(W,"batchingColorTexture",$._colorsTexture,ke));let Si=ee.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&le.update($,ee,Pn),(Ls||Ge.receiveShadow!==$.receiveShadow)&&(Ge.receiveShadow=$.receiveShadow,Ct.setValue(W,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(Rn.envMapIntensity.value=V.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=VM()),Ls){if(Ct.setValue(W,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&Rg(Rn,or),Pe&&J.fog===!0&&Me.refreshFogUniforms(Rn,Pe),Me.refreshMaterialUniforms(Rn,J,ge,pe,M.state.transmissionRenderTarget[w.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Zt=y,_n=0;for(let ss of M.state.lightProbeGridArray)ss.texture!==null&&(Zt.textures[_n]=ss.texture,Zt.min[_n]=ss.boundingBox.min,Zt.max[_n]=ss.boundingBox.max,Zt.resolution[_n]=ss.resolution,_n++);for(let ss in Zt)Zt[ss].length=_n;Rn.probesSH.value=Zt.textures,Rn.probesMin.value=Zt.min,Rn.probesMax.value=Zt.max,Rn.probesResolution.value=Zt.resolution}Aa.upload(W,Vf(Ge),Rn,ke)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Aa.upload(W,Vf(Ge),Rn,ke),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ct.setValue(W,"center",$.center),Ct.setValue(W,"modelViewMatrix",$.modelViewMatrix),Ct.setValue(W,"normalMatrix",$.normalMatrix),Ct.setValue(W,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Zt=J.uniformsGroups;for(let _n=0,ss=Zt.length;_n<ss;_n++){let Xf=Zt[_n];Ye.update(Xf,Pn),Ye.bind(Xf,Pn)}}return Pn}function Rg(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.sunLights.needsUpdate=V,w.sunLightShadows.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Ag(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,V,ee){let J=Fe.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=V,Fe.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let ee=Fe.get(w);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,ee=0){Q=w,G=V,H=ee;let J=null,$=!1,Pe=!1;if(w){let Ae=Fe.get(w);if(Ae.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(W.FRAMEBUFFER,Ae.__webglFramebuffer),k.copy(w.viewport),K.copy(w.scissor),Z=w.scissorTest,ne.viewport(k),ne.scissor(K),ne.setScissorTest(Z),Y=-1;return}else if(Ae.__webglFramebuffer===void 0)ke.setupRenderTarget(w);else if(Ae.__hasExternalTextures)ke.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ht=w.depthTexture;if(Ae.__boundDepthTexture!==ht){if(ht!==null&&Fe.has(ht)&&(w.width!==ht.image.width||w.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Pe=!0);let je=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[V])?J=je[V][ee]:J=je[V],$=!0):w.samples>0&&ke.useMultisampledRTT(w)===!1?J=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?J=je[ee]:J=je,k.copy(w.viewport),K.copy(w.scissor),Z=w.scissorTest}else k.copy(Te).multiplyScalar(ge).floor(),K.copy(Qe).multiplyScalar(ge).floor(),Z=ot;if(ee!==0&&(J=q),ne.bindFramebuffer(W.FRAMEBUFFER,J)&&ne.drawBuffers(w,J),ne.viewport(k),ne.scissor(K),ne.setScissorTest(Z),$){let Ae=Fe.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ae.__webglTexture,ee)}else if(Pe){let Ae=V;for(let Ue=0;Ue<w.textures.length;Ue++){let je=Fe.get(w.textures[Ue]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ue,je.__webglTexture,ee,Ae)}}else if(w!==null&&ee!==0){let Ae=Fe.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ae.__webglTexture,ee)}Y=-1};function qf(w){let V=Fe.get(w);return(V.__readFormat!==w.format||V.__readType!==w.type)&&(V.__readFormat=w.format,V.__readType=w.type,V.__formatReadable=Ft.textureFormatReadable(w.format),V.__typeReadable=Ft.textureTypeReadable(w.type)),V}this.readRenderTargetPixels=function(w,V,ee,J,$,Pe,He,Ae=0){if(!(w&&w.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){ne.bindFramebuffer(W.FRAMEBUFFER,Ue);try{let je=w.textures[Ae],ht=je.format,wt=je.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ae);let ze=qf(je);if(ze.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-J&&ee>=0&&ee<=w.height-$&&W.readPixels(V,ee,J,$,ve.convert(ht),ve.convert(wt),Pe)}finally{let je=Q!==null?Fe.get(Q).__webglFramebuffer:null;ne.bindFramebuffer(W.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,V,ee,J,$,Pe,He,Ae=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(V>=0&&V<=w.width-J&&ee>=0&&ee<=w.height-$){ne.bindFramebuffer(W.FRAMEBUFFER,Ue);let je=w.textures[Ae],ht=je.format,wt=je.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ae);let ze=qf(je);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Rt),W.bufferData(W.PIXEL_PACK_BUFFER,Pe.byteLength,W.STREAM_READ),W.readPixels(V,ee,J,$,ve.convert(ht),ve.convert(wt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let cn=Q!==null?Fe.get(Q).__webglFramebuffer:null;ne.bindFramebuffer(W.FRAMEBUFFER,cn);let Xt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Em(W,Xt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Rt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Rt),W.deleteSync(Xt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,ee=0){let J=Math.pow(2,-ee),$=Math.floor(w.image.width*J),Pe=Math.floor(w.image.height*J),He=V!==null?V.x:0,Ae=V!==null?V.y:0;ke.setTexture2D(w,0),W.copyTexSubImage2D(W.TEXTURE_2D,ee,0,0,He,Ae,$,Pe),ne.unbindTexture()},this.copyTextureToTexture=function(w,V,ee=null,J=null,$=0,Pe=0){let He,Ae,Ue,je,ht,wt,ze,Rt,cn,Xt=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(ee!==null)He=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,Ue=ee.isBox3?ee.max.z-ee.min.z:1,je=ee.min.x,ht=ee.min.y,wt=ee.isBox3?ee.min.z:0;else{let Ct=Math.pow(2,-$);He=Math.floor(Xt.width*Ct),Ae=Math.floor(Xt.height*Ct),w.isDataArrayTexture?Ue=Xt.depth:w.isData3DTexture?Ue=Math.floor(Xt.depth*Ct):Ue=1,je=0,ht=0,wt=0}J!==null?(ze=J.x,Rt=J.y,cn=J.z):(ze=0,Rt=0,cn=0);let Vt=ve.convert(V.format),Cn=ve.convert(V.type),Ge;V.isData3DTexture?(ke.setTexture3D(V,0),Ge=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ke.setTexture2DArray(V,0),Ge=W.TEXTURE_2D_ARRAY):(ke.setTexture2D(V,0),Ge=W.TEXTURE_2D),ne.activeTexture(W.TEXTURE0),ne.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),ne.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ne.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let kn=ne.getParameter(W.UNPACK_ROW_LENGTH),Lt=ne.getParameter(W.UNPACK_IMAGE_HEIGHT),ar=ne.getParameter(W.UNPACK_SKIP_PIXELS),Pn=ne.getParameter(W.UNPACK_SKIP_ROWS),xc=ne.getParameter(W.UNPACK_SKIP_IMAGES);ne.pixelStorei(W.UNPACK_ROW_LENGTH,Xt.width),ne.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Xt.height),ne.pixelStorei(W.UNPACK_SKIP_PIXELS,je),ne.pixelStorei(W.UNPACK_SKIP_ROWS,ht),ne.pixelStorei(W.UNPACK_SKIP_IMAGES,wt);let Ls=w.isDataArrayTexture||w.isData3DTexture,or=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let Ct=Fe.get(w),Rn=Fe.get(V),Si=Fe.get(Ct.__renderTarget),Zt=Fe.get(Rn.__renderTarget);ne.bindFramebuffer(W.READ_FRAMEBUFFER,Si.__webglFramebuffer),ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let _n=0;_n<Ue;_n++)Ls&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,$,wt+_n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Fe.get(V).__webglTexture,Pe,cn+_n)),W.blitFramebuffer(je,ht,je+He,ht+Ae,ze,Rt,ze+He,Rt+Ae,W.DEPTH_BUFFER_BIT,W.NEAREST);ne.bindFramebuffer(W.READ_FRAMEBUFFER,null),ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Fe.has(w)){let Ct=Fe.get(w),Rn=Fe.get(V);ne.bindFramebuffer(W.READ_FRAMEBUFFER,O),ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let Si=0;Si<Ue;Si++)Ls?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.__webglTexture,$,wt+Si):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ct.__webglTexture,$),or?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rn.__webglTexture,Pe,cn+Si):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rn.__webglTexture,Pe),$!==0?W.blitFramebuffer(je,ht,je+He,ht+Ae,ze,Rt,ze+He,Rt+Ae,W.COLOR_BUFFER_BIT,W.NEAREST):or?W.copyTexSubImage3D(Ge,Pe,ze,Rt,cn+Si,je,ht,He,Ae):W.copyTexSubImage2D(Ge,Pe,ze,Rt,je,ht,He,Ae);ne.bindFramebuffer(W.READ_FRAMEBUFFER,null),ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else or?w.isDataTexture||w.isData3DTexture?W.texSubImage3D(Ge,Pe,ze,Rt,cn,He,Ae,Ue,Vt,Cn,Xt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Ge,Pe,ze,Rt,cn,He,Ae,Ue,Vt,Xt.data):W.texSubImage3D(Ge,Pe,ze,Rt,cn,He,Ae,Ue,Vt,Cn,Xt):w.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pe,ze,Rt,He,Ae,Vt,Cn,Xt.data):w.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pe,ze,Rt,Xt.width,Xt.height,Vt,Xt.data):W.texSubImage2D(W.TEXTURE_2D,Pe,ze,Rt,He,Ae,Vt,Cn,Xt);ne.pixelStorei(W.UNPACK_ROW_LENGTH,kn),ne.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt),ne.pixelStorei(W.UNPACK_SKIP_PIXELS,ar),ne.pixelStorei(W.UNPACK_SKIP_ROWS,Pn),ne.pixelStorei(W.UNPACK_SKIP_IMAGES,xc),Pe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Ge),ne.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ke.setTextureCube(w,0):w.isData3DTexture?ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ke.setTexture2DArray(w,0):ke.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){G=0,H=0,Q=null,ne.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Es=class i extends se{constructor(){let e=i.SkyShader,t=new Mn({name:e.name,uniforms:mh.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:tn,depthWrite:!1});super(new qe(1,1,1),t),this.isSky=!0}};Es.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Lr=class extends zn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new qe;e.deleteAttribute("uv");let t=new ue({side:tn}),n=new ue,s=new Zn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new se(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Gn(e,n,6),o=new qt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new se(e,Pa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new se(e,Pa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new se(e,Pa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new se(e,Pa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new se(e,Pa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new se(e,Pa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Pa(i){return new Uo({color:0,emissive:16777215,emissiveIntensity:i})}var et=null,Fi=null,Ss=!1,Da=null,Qn=null,bn=null,En=null,La=null,Ni=null,es=null,Ts=null,Ys=null,Na=null,nc=null,d0=null,vh="",Mh=6,Id=0,f0=1e3,Dt={rpm:780,gear:0,shift:0,shiftTo:0,ev:null,evT:0};try{Ss=localStorage.getItem("njMute")==="1"}catch{}var Ui=()=>Math.random()*2-1;function WM(i,e){let t=et.sampleRate,n=Math.round(t*i),s=Math.round(t*.06),r=new Float32Array(n+s);e(r,t);let a=et.createBuffer(1,n,t),o=a.getChannelData(0);for(let l=0;l<n;l++)o[l]=l<s?r[l]*(l/s)+r[n+l]*(1-l/s):r[l];return a}function Sh(i,e){let t=et.sampleRate,n=Math.round(t*i),s=new Float32Array(n);e((c,h)=>{s[(c%n+n)%n]+=h},t,n);let r=0;for(let c=0;c<n;c++)r=Math.max(r,Math.abs(s[c]));let a=et.createBuffer(1,n,t),o=a.getChannelData(0),l=r>0?.9/r:1;for(let c=0;c<n;c++)o[c]=s[c]*l;return a}function Ld(i){return WM(4,e=>{let t=0,n=0,s=0,r=0;for(let a=0;a<e.length;a++){let o=Ui();i===1?(t=.997*t+o*.0555,n=.985*n+o*.0507,s=.95*s+o*.1,e[a]=(t+n+s+o*.18)*1.6):i===2?(r=(r+o*.02)/1.02,e[a]=r*3.5):e[a]=o}})}function qM(){let t=120/f0,n=t/8,s=[1,.74,1.12,.68,.97,.8,1.07,.71];return Sh(t*12,(r,a)=>{let o=0;for(let l=0;l<12;l++)for(let c=0;c<8;c++){let h=(l*8+c+Ui()*.035)*n,u=s[c]*(1+.13*Ui()),d=Math.round(h*a),f=Math.round(a*n*.95),p=9e-4+Math.random()*4e-4,b=.0026;for(let g=0;g<f;g++){let m=g/a,x=m-.0017;o+=(Ui()-o)*.3;let _=m/p*Math.exp(1-m/p);x>0&&(_-=.55*(x/b)*Math.exp(1-x/b)),_+=o*.55*Math.exp(-m/.0045),r(d+g,u*_)}}})}function XM(){return Sh(3,(i,e,t)=>{let n=t/e,s=.5;for(let r=0;r<n*60;r++){s=Math.min(1,Math.max(.15,s+Ui()*.35));let a=Math.round(2600/60*s*1.6);for(let o=0;o<a;o++){let l=Math.round((r/60+Math.random()/60)*e),c=Math.pow(Math.random(),1.7)*(.4+s),h=Math.round(e*(3e-4+Math.random()*.0013)),u=0;for(let d=0;d<h;d++){let f=Ui()*Math.exp(-d/(h*.35));i(l+d,c*(f-u)),u=f}}}})}function jM(){return Sh(5,(i,e,t)=>{let n=Math.round(t/e*1150);for(let s=0;s<n;s++){let r=Math.floor(Math.random()*t),a=Math.pow(Math.random(),2.3),o=Math.random();if(o<.7){let l=Math.round(e*(4e-4+Math.random()*.0014)),c=Math.exp(-1/(l*.3)),h=0,u=a;for(let d=0;d<l;d++){let f=Ui()*u;i(r+d,f-h),h=f,u*=c}}else{let l=o<.93?0:o<.985?1:2,c=l===0?1700+Math.random()*4300:l===1?1100+Math.random()*2300:320+Math.random()*500,h=l===0?.0015+Math.random()*.005:l===1?.005+Math.random()*.012:.006+Math.random()*.01,u=l===2?.5+Math.random()*.5:a*(l?.45:.55),d=Math.round(e*h*5),f=Math.exp(-1/(e*h)),p=l===1?Math.pow(1.12,1/(e*h)):1,b=6.2832*c/e,g=Math.cos(b),m=Math.sin(b),x=0,_=1,y=u,E=l===2?1:0,M=0;for(let v=0;v<d;v++){let S=x*y;if(E>.01){let C=Ui()*E;S=.6*S+.5*(C-M),M=C,E*=.97}i(r+v,S);let D=x*g+_*m;_=_*g-x*m,x=D,y*=f,p!==1&&(v&15)===0&&(b*=Math.pow(p,16),g=Math.cos(b),m=Math.sin(b))}}}})}function KM(){let i=[{f:4420,per:.75,np:3,a:.5},{f:4870,per:.6,np:4,a:.32},{f:5230,per:1,np:3,a:.22}];return Sh(6,(e,t)=>{i.forEach(n=>{let s=Math.random()*n.per,r=Math.round(6/n.per);for(let a=0;a<r;a++){let o=n.a*(.75+Math.random()*.25),l=s+a*n.per;for(let c=0;c<n.np;c++){let h=Math.round((l+c*.029)*t),u=Math.round(t*.017);for(let d=0;d<u;d++){let f=d/u,p=d/t,b=Math.pow(Math.sin(Math.PI*f),2),g=n.f*(1-.025*f);e(h+d,o*b*(Math.sin(6.2832*g*p)+.14*Math.sin(12.566*g*p)))}}}})})}function p0(i){let e=et.sampleRate,t=5+i*3,n=Math.round(e*t),s=new Float32Array(n),r=64,a=[],o=.05+i*.5,l=4+Math.floor(Math.random()*4);for(let M=0;M<l;M++)a.push([o,.04+Math.random()*(M?.3:.12),.5+Math.random()*1.5,M?.35+Math.random()*.75:1]),o+=.2+Math.random()*.9*(1+i);let c=330-i*200,h=1-Math.exp(-6.2832*c/e),u=i<.35,d=Math.round(e*.5),f=M=>{let v=0;for(let[S,D,C,A]of a){let F=M-S;F>0&&(v+=A*(F<D?F/D:Math.exp(-(F-D)/C)))}return v*Math.min(1,(t-M)/1.2)},p=0,b=0,g=0,m=0,x=f(0);for(let M=0;M<n;M+=r){let v=f((M+r)/e),S=(v-x)/r,D=x;for(let C=M;C<M+r&&C<n;C++){let A=Ui();p=(p+A*.02)/1.02,b+=(p*3.5-b)*h,g+=(b-g)*h;let F=g*D*2.2;if(D+=S,u&&C<d){let q=C/e,O=A-m;F+=O*.55*Math.exp(-q/.045)+(q>.09?O*.25*Math.exp(-(q-.09)/.03):0)}m=A,s[C]=F}x=v}let _=0;for(let M=0;M<n;M++)_=Math.max(_,Math.abs(s[M]));let y=et.createBuffer(1,n,e),E=y.getChannelData(0);for(let M=0;M<n;M++)E[M]=s[M]*(.9/(_||1));return y}function Sn(i,e){let t=et.createBufferSource();return t.buffer=i,t.loop=!0,e&&(t.playbackRate.value=e),t.start(0,Math.random()*i.duration*.9),t}function xn(i,e,t){let n=i;return e.forEach(s=>{n.connect(s),n=s}),n.connect(t||Fi),n}function Gt(i){let e=et.createGain();return e.gain.value=i,e}function It(i,e,t,n){let s=et.createBiquadFilter();return s.type=i,s.frequency.value=e,t!=null&&(s.Q.value=t),n!=null&&(s.gain.value=n),s}function Vn(i,e,t){let n=et.createOscillator();n.frequency.value=i;let s=Gt(e);return n.connect(s),s.connect(t),n.start(),n}function u0(i){let e=et.createWaveShaper(),t=new Float32Array(512);for(let n=0;n<512;n++){let s=n/256-1;t[n]=Math.tanh(s*i)/Math.tanh(i)}return e.curve=t,e}function Js(i){if(et){et.state==="suspended"&&et.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;et=new e,Fi=et.createGain(),Fi.gain.value=Ss?0:.9;let t=et.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,Fi.connect(t),t.connect(et.destination),Da=Ld(0),Qn=Ld(1),bn=Ld(2),En=XM();let n=Gt(0),s=Gt(1),r=It("bandpass",380,.6);Vn(.07,160,r.frequency),Vn(.093,.3,s.gain),Vn(.21,.18,s.gain),xn(Sn(Qn),[r,s,n]);let a=It("bandpass",1650,7),o=Gt(.06);Vn(.05,260,a.frequency),xn(Sn(Da),[a,o],s);let l=It("bandpass",5200,.6),c=Gt(0),h=Gt(.6);Vn(.11,.4,h.gain),Vn(.29,.2,h.gain),Vn(.06,900,l.frequency),xn(Sn(Da),[l,h,c]);let u=It("bandpass",520,.9),d=Gt(0),f=Gt(1);Vn(.43,190,u.frequency),Vn(.31,.35,f.gain),xn(Sn(Qn),[u,f,d]);let p=Gt(0);xn(Sn(En,.9),[It("bandpass",3800,.5),p]),Ni={wg:n,hg:c,sg:d,sgr:p},i||YM(),et.state==="suspended"&&et.resume(),document.addEventListener("visibilitychange",()=>{et&&(document.hidden?et.suspend():et.resume())})}function YM(){let i=Sn(qM(),.78),e=Gt(1),t=u0(2.4),n=It("highpass",32,.7),s=It("peaking",105,1.1,8),r=It("peaking",330,2,4),a=It("peaking",760,1.4,3),o=It("lowpass",600,.8),l=Gt(0);xn(i,[e,t,n,s,r,a,o,l]);let c=It("bandpass",650,.8),h=Gt(0);xn(Sn(Qn),[c,h]),es={es:i,drive:e,elp:o,eg:l,rg:h,roar:c};let u=Gt(0);xn(Sn(bn),[It("lowpass",240,.7),u]);let d=Gt(0);xn(Sn(En,.8),[It("highpass",1500),It("lowpass",6500),d]);let f=Gt(0);xn(Sn(En),[It("bandpass",2400,.5),f]);let p=Gt(0),b=Gt(1);Vn(6.5,.45,b.gain),xn(Sn(bn),[It("lowpass",190,.9),b,p]),Ts={rollG:u,crG:d,sprG:f,digG:p};let g=Gt(0);xn(Sn(bn),[It("lowpass",420,.7),g]),nc={fg:g};let m=Gt(1);xn(m,[u0(3),It("bandpass",1500,.7),It("peaking",2900,2,5)]),d0={hin:m}}function m0(){if(Ys)return Ys;let i=Gt(0);xn(Sn(jM()),[It("highpass",380),It("lowpass",9e3),i]);let e=Gt(0);xn(Sn(Qn),[It("highpass",110),It("lowpass",1e3,.6),e]);let t=Gt(0);return xn(Sn(Da),[It("highpass",2500),It("lowpass",7e3),t]),La=[],[.15,.5,.85].forEach((n,s)=>setTimeout(()=>{La[s]=p0(n)},400+s*900)),Ys={rg:i,rg2:e,rg3:t}}function g0(){if(Na)return Na;let i=Gt(0);return xn(Sn(KM()),[It("highpass",3e3),i]),Na={cg:i}}function Fa(i){Ss=i==null?!Ss:!!i;try{localStorage.setItem("njMute",Ss?"1":"0")}catch{}return et&&Fi.gain.setTargetAtTime(Ss?0:.9,et.currentTime,.05),Ss}function Ua(){return Ss}function zt(i,e,t){i.setTargetAtTime(e,et.currentTime,t||.25)}function b0(i,e,t,n,s,r){i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(t,e+n),i.gain.setValueAtTime(t,e+Math.max(n,s-r)),i.gain.linearRampToValueAtTime(0,e+s)}function Nr(i,e,t,n,s,r){let a=et.currentTime+(s||0),o=et.createOscillator(),l=et.createGain();o.type=t||"sine",o.frequency.setValueAtTime(i,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+e),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(Fi),o.start(a),o.stop(a+e+.05)}function Xe(i,e,t,n,s,r,a,o){let l=et.currentTime+(r||0),c=et.createBufferSource();c.buffer=o||Da;let h=It(t,n,s),u=et.createGain();a&&h.frequency.exponentialRampToValueAtTime(a,l+i),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(e,l+Math.min(.03,i/3)),u.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h),h.connect(u),u.connect(Fi),c.start(l,Math.random()*2),c.stop(l+i+.05)}function _i(i,e,t,n,s){let r=et.currentTime+(s||0);i.forEach((a,o)=>{let l=et.createOscillator(),c=et.createGain();l.frequency.value=a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(n*t[o],r+.002),c.gain.exponentialRampToValueAtTime(1e-4,r+e[o]),l.connect(c),c.connect(Fi),l.start(r),l.stop(r+e[o]+.05)})}function Dr(i,e,t,n,s){let r=et.currentTime+i,a=et.createGain();b0(a,r,s,.012,e,.04),a.connect(d0.hin),[t,n].forEach(o=>{let l=et.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(o*.97,r),l.frequency.linearRampToValueAtTime(o,r+.03),l.connect(a),l.start(r),l.stop(r+e+.05)})}function JM(i,e,t,n,s){let r=et.createBufferSource(),a=Gt(e);if(r.buffer=i,r.playbackRate.value=t||1,n){let o=It(n,s,.7);r.connect(o),o.connect(a)}else r.connect(a);a.connect(Fi),r.start()}var ZM={start:i=>i<.95?{rpm:190+25*Math.sin(i*40),thr:.3,vol:.13,k:12}:i<1.3?{rpm:1750,thr:.9,vol:.2,k:9}:i<2.6?{rpm:860,thr:.1,vol:.1,k:2.2}:null,stuck:i=>i<1.5?{rpm:3300+900*Math.abs(Math.sin(i*4.2)),thr:1,vol:.2,spray:1,k:5}:i<2.3?{rpm:950,thr:.15,vol:.1,spray:.25,k:3}:null,free:i=>i<3.1?{rpm:1500+2300*Math.pow(Math.abs(Math.sin(i*3.42)),1.5),thr:.25+.75*Math.abs(Math.sin(i*3.42)),vol:.19,spray:.15+.75*Math.abs(Math.sin(i*3.42)),k:9}:i<4?{rpm:4400,thr:1,vol:.22,spray:1,k:7}:i<5.6?{rpm:2300,thr:.5,vol:.15,roll:1,k:4}:null,dig:i=>i<1.2?{rpm:800,thr:.08,vol:.08,k:4}:i<3?{rpm:1300+1500*Math.abs(Math.sin(i*5.2)),thr:.7,vol:.17,spray:.5*Math.abs(Math.sin(i*5.2)),k:8}:null,tow:i=>i<3.1?{rpm:1700+520*i,thr:.95,vol:.21,spray:.45,k:3}:i<4?{rpm:3500,thr:.8,vol:.2,spray:.5,k:6}:i<5.6?{rpm:2e3,thr:.4,vol:.14,roll:1,k:4}:null,win:i=>{let e=[[.3,3300,1],[.6,1100,0],[.9,3700,1],[1.25,1e3,0],[1.6,4e3,1],[2.6,880,.05]];for(let[t,n,s]of e)if(i<t)return{rpm:n,thr:s,vol:s>.5?.2:.1,k:s>.5?7:4};return null}};function Ia(i){Dt.ev=ZM[i],Dt.evT=0}function tc(i,e){e*=4,Xe(.3,e,"bandpass",2600,.8,i,1300,En),Xe(.09,e*.5,"bandpass",3400,3,i),Xe(.55,e*.55,"highpass",2600,.6,i+.42,1500,En),Xe(.12,e*.5,"lowpass",260,.8,i+.45,120,bn)}function Eh(i,e,t,n){let s=Math.round(e*34),r=i;t*=6;for(let a=0;a<s;a++){let o=a/s,l=n*(1+o*.7)*(1+Ui()*.06);Xe(.028,t*(.35+.65*Math.random())*Math.sin(Math.PI*Math.min(1,o*1.1+.08)),"bandpass",l,9,r),r+=e/s*(1.35-o*.7)*(1+Ui()*.3)}}function $M(i){i*=3;let e=520+Math.random()*500,t=.07+Math.random()*.1;Xe(t,i,"bandpass",e,14,0,e*(1.15+Math.random()*.3)),Xe(.1,i*1.4,"lowpass",150,.8,.02,80,bn)}function x0(i,e){e*=2;let t=700+Math.random()*900;Nr(t,.06,"sine",e,i,t*1.7)}function At(i){if(!(!et||Ss))switch(i){case"tick":Xe(.025,.16,"bandpass",3200,1.4),Nr(1900,.03,"sine",.05);break;case"ok":_i([1580,4361,8532],[.9,.45,.2],[1,.35,.12],.13),Xe(.05,.05,"highpass",6e3,.7);break;case"bad":Nr(150,.34,"sawtooth",.13,0,85),Xe(.3,.08,"lowpass",400,.7);break;case"buy":_i([2870,4410,6080],[.28,.2,.12],[1,.55,.3],.08),_i([3260,5020,6930],[.24,.17,.1],[1,.5,.3],.07,.075),Xe(.04,.06,"highpass",5e3,1,.07);break;case"deny":Nr(170,.14,"sine",.28,0,110),Xe(.08,.12,"lowpass",700,.8),Nr(160,.14,"sine",.22,.14,105),Xe(.08,.1,"lowpass",650,.8,.14);break;case"start":{let e=et.currentTime,t=et.createOscillator(),n=et.createGain(),s=It("bandpass",1100,1.2);t.type="sawtooth",t.frequency.setValueAtTime(120,e),t.frequency.linearRampToValueAtTime(175,e+.3),t.frequency.setValueAtTime(175,e+.85),b0(n,e,.05,.05,.95,.08),t.connect(s),s.connect(n),n.connect(Fi),t.start(e),t.stop(e+1),Xe(.04,.2,"bandpass",2200,1.5),Ia("start");break}case"stuck":Xe(.45,.35,"lowpass",160,.9,0,70,bn),Xe(1.2,.14,"bandpass",1800,.6,.05,700,En),Xe(.3,.2,"lowpass",130,.9,1.55,60,bn),Xe(1.6,.07,"highpass",2400,.6,1.7,1200,En),Ia("stuck");break;case"dig":tc(0,.15),tc(.85,.13),Ia("dig");break;case"rope":_i([1240,2710,4630],[.16,.1,.06],[1,.6,.35],.16,.05),_i([1410,3050,5210],[.2,.12,.07],[1,.6,.3],.15,.32),Eh(.6,.8,.1,420);break;case"free":tc(0,.1),Eh(.4,2.5,.1,360),Xe(.35,.3,"lowpass",220,.8,3.1,90,bn),Xe(1,.13,"bandpass",2e3,.6,3.1,900,En),Ia("free");break;case"tow":Dr(0,.13,372,447,.05),Dr(.2,.2,372,447,.05),_i([1240,2710,4630],[.16,.1,.06],[1,.6,.35],.16,.55),Eh(.8,2.3,.13,330),Xe(.35,.32,"lowpass",220,.8,3.1,90,bn),Xe(1,.13,"bandpass",2e3,.6,3.1,900,En),Ia("tow");break;case"storm":Xe(3.4,.2,"bandpass",350,.7,0,900,Qn),Xe(3,.09,"highpass",2800,.6,.3,4200,En);break;case"well":{Eh(0,.7,.07,620),Xe(.35,.22,"bandpass",700,.8,.8,1500,Qn),Xe(.5,.1,"highpass",2200,.7,.85);for(let e=0;e<9;e++)x0(.95+e*.11+Math.random()*.09,.09*(1-e/12));break}case"gold":for(let e=0;e<9;e++){let t=2600+Math.random()*1500;_i([t,t*1.54,t*2.13],[.22,.15,.09],[1,.55,.3],.09+Math.random()*.05,e*.06+Math.random()*.05)}break;case"barrel":_i([210,487,913,1610],[.4,.3,.18,.1],[1,.7,.5,.3],.3),Xe(.12,.5,"lowpass",400,.8,0,160,bn),At("fuel");break;case"fuel":{Xe(1.5,.07,"bandpass",900,.7,.05);let e=.05;for(let t=0;t<8;t++){let n=160+Math.random()*120;Nr(n,.07,"sine",.16,e,n*2.3),Xe(.04,.05,"lowpass",1400,.8,e),e+=.12+Math.random()*.1}break}case"night":[[0,.42],[.75,.3],[1.12,.55]].forEach(([e,t])=>{Nr(318,t,"sine",.07,e+.5,292),Xe(t,.025,"bandpass",320,5,e+.5)});break;case"rainstart":Xe(2.2,.12,"bandpass",500,.6,0,1200,Qn);break;case"thunder":{m0();let e=Math.floor(Math.random()*3);La[e]||(e=La.findIndex(t=>t)),e<0&&(e=1,La[1]=p0(.5)),JM(La[e],.75-e*.15,.88+Math.random()*.22,"lowpass",e?900:6e3);break}case"win":Dr(0,.16,415,498,.07),Dr(.24,.16,415,498,.07),Dr(.48,.7,415,498,.07),Dr(.35,.5,372,447,.05),Ia("win");break;case"pad":Xe(.1,.5,"lowpass",240,.8,0,110,bn),Xe(.13,.6,"bandpass",1900+Math.random()*700,.7,.015,1100,En),Math.random()<.3&&Xe(.09,.12,"bandpass",430+Math.random()*160,12,.05,520);break;case"mud":for(let e=0;e<5;e++){let t=e*.24+Math.random()*.04;Xe(.16,.95-e*.05,"lowpass",210,.9,t,90,bn),Xe(.1,.418,"bandpass",900+Math.random()*400,.8,t,420,Qn)}tc(.5,.095);break;case"wood":for(let e=0;e<4;e++){let t=e*.26+Math.random()*.05;Xe(.045,1.3,"bandpass",780+Math.random()*160,5,t),Xe(.05,.78,"lowpass",300,.8,t,140,bn)}break;case"chisel":for(let e=0;e<6;e++){let t=e*.17+Math.random()*.04,n=2300+Math.random()*500;_i([n,n*1.63,n*2.41],[.07,.05,.03],[1,.5,.3],.16,t),Xe(.05,.308,"bandpass",1700,1.5,t,900,En)}Xe(.7,.352,"bandpass",1500,.6,.9,600,En);break;case"plant":tc(0,.168),Xe(1.1,.72,"highpass",2600,.6,.35,4200,En),Xe(.8,.528,"bandpass",3400,.7,.9,2400,En);break;case"crumble":Xe(1.5,.35,"lowpass",420,.7,0,90,bn),Xe(1.7,.21,"bandpass",1500,.6,.05,500,En);for(let e=0;e<9;e++)Xe(.09,.21,"lowpass",500+Math.random()*500,.8,.1+Math.random()*1.1,160,Qn);break;case"bid":Xe(.05,1,"bandpass",640,4),Xe(.06,.6,"lowpass",260,.8,0,120,bn);break;case"sold":[0,.22].forEach(e=>{Xe(.06,1.35,"bandpass",560,4,e),Xe(.09,.9,"lowpass",240,.8,e,100,bn)}),setTimeout(()=>At("gold"),420);break;case"camels":for(let e=0;e<9;e++)setTimeout(()=>At("pad"),e*380+Math.random()*90);break;case"fireworks":for(let e=0;e<6;e++){let t=e*.55+Math.random()*.2;Xe(.4,.06,"bandpass",1300,5,t,2600),Xe(.5,.85,"lowpass",260,.8,t+.4,70,bn);for(let n=0;n<14;n++)Xe(.03,.119*Math.random(),"highpass",3e3,.7,t+.5+Math.random()*.7)}break;case"card":Xe(.09,.3,"highpass",2600,.7,0,5200),Xe(.05,.22,"bandpass",1500,1.4,.05);break;case"flip":Xe(.42,.26,"bandpass",700,.8,0,2600,Qn),Xe(.05,.5,"bandpass",1900,1.6,.38);break;case"land":Xe(.05,.5,"bandpass",900,1.6),Xe(.08,.4,"lowpass",260,.8,0,120,bn);break;case"dbl":_i([1580,4361,8532],[.7,.4,.2],[1,.35,.12],.12),_i([2100,5790,9100],[.9,.45,.2],[1,.35,.12],.12,.2);break;case"swipe":Xe(.3,.5,"bandpass",600,.7,0,3400,Qn),Xe(.26,.4,"bandpass",3e3,.8,.22,700,Qn);break;case"shield":_i([410,1130,2210,3650],[1.1,.7,.4,.2],[1,.7,.45,.3],.2),Xe(.05,.4,"bandpass",2400,1.5);break;case"horn":Dr(0,.45,415,498,.07);break}}function QM(i,e){if(Dt.ev){Dt.evT+=i;let t=Dt.ev(Dt.evT);if(t)return t;Dt.ev=null}if(e.spinning)return Dt.gear=0,{rpm:3900+700*(Math.sin(e.t*2.3)*.55+Math.sin(e.t*5.3+1)*.3),thr:.8+.2*Math.sin(e.t*3.7),vol:.2,spray:1,k:5};if(e.moving){if(Dt.gear===0&&(Dt.gear=1,Dt.shift=0),Dt.shift>0)return Dt.shift-=i,{rpm:Dt.shiftTo,thr:.1,vol:.12,roll:1,k:9};let t=[0,3300,3150,2950][Dt.gear]||0;if(t&&Dt.rpm>=t-40)return Dt.shiftTo=Dt.rpm*[0,.56,.64,.7][Dt.gear],Dt.gear++,Dt.shift=.3,{rpm:Dt.shiftTo,thr:.1,vol:.12,roll:1,k:9};if(Dt.gear>=4){let n=Math.sin(e.t*.55)*.6+Math.sin(e.t*1.4)*.4;return{rpm:2450+320*n,thr:.55+.3*n,vol:.16,roll:1,k:2}}return{rpm:t,thr:.9,vol:.17,roll:1,lin:[0,1750,1050,650][Dt.gear]}}return Dt.gear=0,{rpm:790+25*Math.sin(e.t*1.7),thr:.08,vol:e.mode==="race"?.07:0,k:1.8}}var Ks=null;function Dd(i,e){if(!et||et.state!=="running")return;Dt.ev=null,es&&[es.eg,es.rg,Ts.rollG,Ts.crG,Ts.sprG,Ts.digG,nc.fg].forEach(s=>zt(s.gain,0,.1)),Ys&&[Ys.rg,Ys.rg2,Ys.rg3].forEach(s=>zt(s.gain,0,.3)),Na&&zt(Na.cg.gain,0,.3);let t=e.storm||0,n=e.oasis||0;if(zt(Ni.wg.gain,.075*(1-n*.5)+t*.1,.8),zt(Ni.hg.gain,.016*(1-n)+t*.03,.6),zt(Ni.sg.gain,t*.26,.4),zt(Ni.sgr.gain,t*.06,.4),n>0&&!Ks){let s=Gt(0),r=Gt(.6),a=It("bandpass",620,.8);Vn(.37,.35,r.gain),Vn(.23,.25,r.gain),Vn(.31,180,a.frequency),xn(Sn(Qn),[a,r,s]);let o=Gt(0),l=Gt(.55);Vn(.17,.3,l.gain),Vn(.41,.2,l.gain),xn(Sn(En,.7),[It("highpass",2600),It("lowpass",8e3),l,o]),Ks={lap:s,lf:o,t:0}}Ks&&(zt(Ks.lap.gain,n*.16,.6),zt(Ks.lf.gain,n*.09,.6),Ks.t-=i,Ks.t<0&&(Ks.t=.3+Math.random()*1.6,n>.2&&x0(0,.02*n)))}function y0(i,e){if(Id-=i,Id<0&&(Id=.04+Math.random()*.2,e>0)){let t=et.currentTime,n=et.createBufferSource();n.buffer=Da;let s=It("bandpass",1800+Math.random()*3500,3),r=et.createGain();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.05*e*Math.random(),t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.03+Math.random()*.05),n.connect(s),s.connect(r),r.connect(Fi),n.start(t,Math.random()*2),n.stop(t+.12)}}function _0(i){!et||et.state!=="running"||(Dd(i,{storm:0,oasis:0}),zt(Ni.wg.gain,.03,.8),zt(Ni.hg.gain,0,.6),nc&&zt(nc.fg.gain,.03,.5),zt(g0().cg.gain,.03,1.5),y0(i,.9))}function v0(i,e){if(!et||et.state!=="running")return;i=Math.min(i,.1);let t=e.env,n=et.currentTime;t!==vh&&(vh==="day"&&t==="night"&&At("night"),t==="rain"&&vh!=="rain"&&At("rainstart"),vh=t),zt(Ni.wg.gain,(t==="night"?.07:t==="rain"?.12:.06)*(e.title?.7:1),.8);let s=e.storm||0;if(zt(Ni.hg.gain,(t==="rain"?0:.012)+s*.03,.6),zt(Ni.sg.gain,s*.26,.4),zt(Ni.sgr.gain,s*.06,.4),t==="rain"||Ys){let u=m0(),d=t==="rain"?1:0;zt(u.rg.gain,.22*d,1),zt(u.rg2.gain,.09*d,1.2),zt(u.rg3.gain,.015*d,1)}if(t==="night"||Na){let u=g0();zt(u.cg.gain,t==="night"?.045:0,1.5)}t==="rain"?(Mh-=i,Mh<0&&(Mh=10+Math.random()*18,At("thunder"))):Mh=3+Math.random()*4;let r=QM(i,e);r.lin?Dt.rpm=Math.min(r.rpm,Dt.rpm+r.lin*i):Dt.rpm+=(r.rpm-Dt.rpm)*(1-Math.exp(-i*(r.k||3)));let a=[1,.86,1.14,.93,1.07,.8,1.2,.98][(e.eng||0)%8],o=Dt.rpm,l=r.thr;es.es.playbackRate.setTargetAtTime(Math.max(.15,o/f0*a),n,.04),es.drive.gain.setTargetAtTime(.7+l*1.6,n,.08),es.elp.frequency.setTargetAtTime(Math.min(5500,850+l*1500+Math.max(0,o-750)*.5),n,.08),zt(es.eg.gain,r.vol,.15),zt(es.rg.gain,r.vol?l*Math.min(1,o/4e3)*.05:0,.12),es.roar.frequency.setTargetAtTime(500+o*.12,n,.1);let c=r.spray||0,h=r.roll?1:0;zt(Ts.sprG.gain,c*.17,.1),zt(Ts.digG.gain,c*.14,.12),zt(Ts.rollG.gain,h*.07,.3),zt(Ts.crG.gain,h*.025,.3),h&&Math.random()<i*.9&&$M(.02+Math.random()*.025),zt(nc.fg.gain,e.campNear>0&&t!=="rain"?.035*e.campNear:0,.5),y0(i,t!=="rain"?e.campNear:0)}function An(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=M0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let p=M0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function M0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ot(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let b=h.getComponent(d,p);o.setComponent(d+u,p,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Nd(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),b=d*p;for(let m=0;m<r;m++){let x=n?n.getX(m):m,_="";for(let y=0,E=o.length;y<E;y++){let M=o[y],v=i.getAttribute(M),S=v.itemSize;for(let D=0;D<S;D++)_+=`${Math.trunc(v[u[D]](x)*p+b)},`}_ in t?h.push(t[_]):(l.push(x),t[_]=a,h.push(a),a++)}let g=i.clone();for(let m in i.attributes)g.setAttribute(m,E0(i.attributes[m],l,c));for(let m in i.morphAttributes)g.morphAttributes[m]=i.morphAttributes[m].map(x=>E0(x,l,c));return g.setIndex(h),g}function Fd(i,e){if(e===rd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ra||e===Yo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ra)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function E0(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function S0(i){let e=new Map,t=new Map,n=i.clone();return T0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function T0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)T0(i.children[n],e.children[n],t)}var Th=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new wh(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new wh(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=_s.extractUrlBase(e);a=_s.resolveURL(c,this.path)}else a=_s.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ya(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===P0){try{a[Mt.KHR_BINARY_GLTF]=new sf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new uf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Mt.KHR_MATERIALS_UNLIT:a[u]=new Hd;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[u]=new rf(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[u]=new af;break;case Mt.KHR_MESH_QUANTIZATION:a[u]=new of;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function e1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bd=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Hn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ki(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zn(h),c.distance=u;break;case"spot":c=new li(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ts(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Hd=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,rt))}return Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Hn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Hn),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Hn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,rt)),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ef=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},tf=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},wh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},nf=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let b=new We,g=new I,m=new Kt,x=new I(1,1,1),_=new Gn(p.geometry,p.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,E),l.SCALE&&x.fromBufferAttribute(l.SCALE,E),_.setMatrixAt(E,b.compose(g,m,x));let y=null;for(let E in l)if(E==="_COLOR_0"){let M=l[E];_.instanceColor=new ps(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){let v=_.geometry;y=new Tt,y.name=v.name;for(let S in v.attributes)y.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)y.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)y.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),_.geometry=y}let M=l[E];y.setAttribute(E,new ps(M.array,M.itemSize,M.normalized))}qt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},P0="glTF",ic=12,w0={JSON:1313821514,BIN:5130562},sf=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ic),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==P0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ic,r=new DataView(e,ic),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===w0.JSON){let c=new Uint8Array(e,ic+a,o);this.content=n.decode(c)}else if(l===w0.BIN){let c=ic+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=lf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=lf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Oa[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(f)},o,c,Hn,d)})})}},af=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},of=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Rh=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,g=-2*f+3*d,m=f-d,x=1-g,_=m-d+u;for(let y=0;y!==o;y++){let E=a[b+y+o],M=a[b+y+l]*h,v=a[p+y+o],S=a[p+y]*h;r[y]=x*E+_*M+g*v+m*S}return r}},t1=new Kt,cf=class extends Rh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return t1.fromArray(r).normalize().toArray(r),r}},vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},R0={9728:on,9729:fn,9984:Pl,9985:Ta,9986:Cr,9987:gi},A0={33071:Xn,33648:oa,10497:an},Ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},n1={CUBICSPLINE:void 0,LINEAR:pr,STEP:fr},Od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function i1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ue({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi})),i.DefaultMaterial}function Fr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ts(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function s1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function r1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function a1(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kd(t.attributes):e=i.indices+":"+kd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+kd(i.targets[n]);return e}function kd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function hf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function o1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var c1=new We,uf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Er(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ho(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ya(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Fr(r,o,s),ts(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ud[s.type],o=Oa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ot(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ud[s.type],c=Oa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,g;if(f&&f!==u){let m=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(x);_||(b=new c(o,m*f,s.count*f/h),_=new br(b,f/h),t.cache.add(x,_)),g=new Bs(_,l,d%f/h,p)}else o===null?b=new c(s.count*l):b=new c(o,d,s.count*l),g=new Ot(b,l,p);if(s.sparse!==void 0){let m=Ud.SCALAR,x=Oa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new x(a[1],_,s.sparse.count*m),M=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,S=E.length;v<S;v++){let D=E[v];if(g.setX(D,M[v*l]),l>=2&&g.setY(D,M[v*l+1]),l>=3&&g.setZ(D,M[v*l+2]),l>=4&&g.setW(D,M[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=R0[d.magFilter]||fn,h.minFilter=R0[d.minFilter]||gi,h.wrapS=A0[d.wrapS]||an,h.wrapT=A0[d.wrapT]||an,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==fn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new pn(g);m.needsUpdate=!0,f(m)}),t.load(_s.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),ts(d,a),d.userData.mimeType=a.mimeType||o1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vs,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Gs,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ue}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Mt.KHR_MATERIALS_UNLIT]){let u=s[Mt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Hn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,rt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ht);let h=r.alphaMode||Od.OPAQUE;if(h===Od.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Od.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Qt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qt){let u=r.emissiveFactor;o.emissive=new Ce().setRGB(u[0],u[1],u[2],Hn)}return r.emissiveTexture!==void 0&&a!==Qt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,rt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ts(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fr(s,u,r),u})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return C0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=a1(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=C0(new Tt,c,t),c.mode===vi.TRIANGLE_STRIP?d=d.then(f=>Fd(f,Yo)):c.mode===vi.TRIANGLE_FAN&&(d=d.then(f=>Fd(f,Ra))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?i1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],g=a[f],m,x=c[f];if(g.mode===vi.TRIANGLES||g.mode===vi.TRIANGLE_STRIP||g.mode===vi.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&y?new _o(b,x):new se(b,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===vi.LINES)m=new yr(b,x);else if(g.mode===vi.LINE_STRIP)m=new xr(b,x);else if(g.mode===vi.LINE_LOOP)m=new Mo(b,x);else if(g.mode===vi.POINTS)m=new Ws(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&r1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ts(m,r),g.extensions&&Fr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Fr(s,u[0],r),u[0];let d=new Je;r.extensions&&Fr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(yi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ts(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new We;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new vo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],b=f.target,g=b.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let _=0,y=d.length;_<y;_++){let E=d[_],M=f[_],v=p[_],S=b[_],D=g[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let C=n._createAnimationTracks(E,M,v,S,D);if(C)for(let A=0;A<C.length;A++)m.push(C[A])}let x=new ko(r,void 0,m);return ts(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,c1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ma:c.length>1?h=new Je:c.length===1?h=c[0]:h=new qt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ts(h,r),r.extensions&&Fr(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Je;n.name&&(r.name=s.createUniqueName(n.name)),ts(r,n),n.extensions&&Fr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(S0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Dn||d instanceof pn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Zs[r.path]===Zs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Zs[r.path]){case Zs.weights:h=bs;break;case Zs.rotation:h=xs;break;case Zs.translation:case Zs.scale:h=qs;break;default:n.itemSize===1?h=bs:h=qs;break}let u=s.interpolation!==void 0?n1[s.interpolation]:pr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let b=new h(l[f]+"."+Zs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xs?cf:Rh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function l1(i,e,t){let n=e.attributes,s=new si;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=hf(Oa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=hf(Oa[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Kn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function C0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=lf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return vt.workingColorSpace!==Hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),ts(i,e),l1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?s1(i,e.targets,t):i})}function Ne(i,e){let t=Math.imul(i|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function h1(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Ne(t,n),c=Ne(t+1,n),h=Ne(t,n+1),u=Ne(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function Yt(i,e,t){let n=0,s=.5,r=1;for(let a=0;a<t;a++)n+=s*h1(i*r,e*r),r*=2.03,s*=.5;return n}var bt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function u1(i,e){let t=i*.86+e*.5,n=-i*.5+e*.86,s=Yt(i*.0042+3,e*.0042-7,4)*3.4,r=t*.0046+s+Math.sin(n*.0041)*1.3,a=r-Math.floor(r),o=.74+Yt(i*.003,e*.003,2)*.14,l=a<o?Math.pow(bt(0,o,a),1.25):1-bt(o,1,a),c=Math.max(0,Yt(i*.0021+5,e*.0021+1,4)*1.9-.35);return Yt(i*.0015-9,e*.0015+4,5)*42+l*24*c+Yt(i*.035,e*.035,2)*.55-24}var St=[.864,.503];function sc(i,e){let t=i*St[0]+e*St[1],n=-i*St[1]+e*St[0],s=t*.0105+Yt(i*.006+11,e*.006+2,3)*2.6+Math.sin(n*.011)*.8,r=s-Math.floor(s),a=r<.72?Math.pow(r/.72,1.5):Math.pow(1-(r-.72)/.28,1.15),o=bt(.42,.7,Yt(i*.0034+21,e*.0034+9,3));return u1(i,e)+a*17*o}function Ah(i,e){i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=position;vWN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform float uT,uWind,uGl;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
float sDist=length(vWP-cameraPosition),slip=smoothstep(.93,.85,normalize(vWN).y);
vec2 wq=vec2(dot(vWP.xz,vec2(${St[0]},${St[1]})),dot(vWP.xz,vec2(${-St[1]},${St[0]})));
diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.88,.8),slip);
diffuseColor.rgb*=.94+.12*n21(vWP.xz*.8)*smoothstep(160.,20.,sDist)+.05*h21(floor(vWP.xz*28.))*smoothstep(16.,4.,sDist);
float snake=smoothstep(.6,.88,n21(vec2(wq.x*.16-uT*1.5,wq.y*1.1+n21(wq*.12+uT*.12)*3.)))*n21(vec2(wq.x*.03-uT*.35,wq.y*.05));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.72,.46),snake*.28*uWind*smoothstep(110.,12.,sDist)*(1.-slip));`).replace("#include <normal_fragment_maps>",pt.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",`vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;vec3 mapB=texture2D(normalMap,vNormalMapUv.yx*.137+.31).xyz*2.-1.;
mapN.xy=(mapN.xy*mix(.45,1.15,n21(vWP.xz*.07))+mapB.xy*.8)*(1.-slip*.85)*mix(1.,.3,smoothstep(18.,170.,sDist));`)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(sDist<30.){vec2 gc=floor(vWP.xz*24.);float gh=h21(gc);if(gh>.965){float gp=sin(gh*917.+dot(normalize(cameraPosition-vWP),vec3(h21(gc+7.),h21(gc+13.),h21(gc+19.))-.5)*70.);totalEmissiveRadiance+=vec3(1.,.86,.62)*smoothstep(.93,1.,gp)*.9*uGl*smoothstep(30.,8.,sDist);}}`)}}function Et(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function ka(){let e=new Float32Array(262144);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let a=r/512,o=s/512,l=Math.sin((o*14+Math.sin(a*6.283*2)*.35+Math.sin(a*6.283*5+o*9)*.08)*6.283);e[s*512+r]=Math.pow((l+1)/2,1.6)+(Math.random()-.5)*.18}let t=Et(512,512,s=>{let r=s.createImageData(512,512),a=r.data;for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=e[o*512+(l+1)%512]-e[o*512+(l+512-1)%512],h=e[(o+1)%512*512+l]-e[(o+512-1)%512*512+l],u=-c*1.6,d=-h*1.6,f=1,p=Math.hypot(u,d,f),b=(o*512+l)*4;a[b]=(u/p*.5+.5)*255,a[b+1]=(d/p*.5+.5)*255,a[b+2]=(f/p*.5+.5)*255,a[b+3]=255}s.putImageData(r,0,0)}),n=new ft(t);return n.wrapS=n.wrapT=an,n.repeat.set(620,620),n.anisotropy=8,n.colorSpace=xi,n}function Ch(){let i=Et(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});return new ft(i)}function hn(i,e,t,n,s,r){i.fillStyle=r||"#f4e6cf",i.fillRect(e,t,n,s);let a=Math.max(2,Math.round(n/s)),o=n/a;for(let l=0;l<a;l++){let c=e+l*o;i.fillStyle="#c8432b",i.beginPath(),i.moveTo(c,t),i.lineTo(c+o,t),i.lineTo(c+o/2,t+s*.5),i.fill(),i.fillStyle="#1b1a4b",i.beginPath(),i.moveTo(c,t+s),i.lineTo(c+o,t+s),i.lineTo(c+o/2,t+s*.5),i.fill(),i.fillStyle="#f2a93b",i.beginPath(),i.moveTo(c,t+s*.3),i.lineTo(c+o*.18,t+s*.5),i.lineTo(c,t+s*.7),i.lineTo(c-o*.18,t+s*.5),i.fill()}}function $s(i,e,t,n,s){let r=Et(t,n,o=>{let l=Math.round(n*.19);o.fillStyle=e,o.fillRect(0,0,t,n),hn(o,0,0,t,l),hn(o,0,n-l,t,l),o.fillStyle="#f2a93b",o.fillRect(0,l,t,4),o.fillRect(0,n-l-4,t,4),o.fillStyle="#fff6e4",o.font="400 "+s+'px Lalezar,"Readex Pro",Tahoma,sans-serif',o.textAlign="center",o.textBaseline="middle",o.direction="rtl",o.fillText(i,t/2,n/2+s*.06)}),a=new ft(r);return a.colorSpace=rt,a.anisotropy=8,a}function rc(i){let e=Et(256,256,(n,s,r)=>{n.fillStyle="#231d1b",n.fillRect(0,0,s,r);for(let a=0;a<r;a+=3)n.fillStyle="rgba(255,240,215,"+Math.random()*.06+")",n.fillRect(0,a,s,1);n.fillStyle="#e9dcc0",n.fillRect(0,60,s,9),n.fillRect(0,190,s,9),hn(n,0,104,s,50)}),t=new ft(e);return t.colorSpace=rt,t.wrapS=t.wrapT=an,t.repeat.set(i,1),t.anisotropy=8,t}function Ph(i,e,t){let n=[];for(let s=0;s<i;s++){let r=new Nn(.04,e*(.8+Ne(s,1)*.8),3);r.translate(0,e*.5,0),r.rotateZ((Ne(s,2)-.5)*1.4*t),r.rotateY(s*2.4),r.translate((Ne(s,3)-.5)*.4,0,(Ne(s,4)-.5)*.4),n.push(r)}return An(n)}function I0(){let e=Et(256,256,n=>{let s=n.createImageData(256,256),r=s.data;for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=o/256*6.283,c=a/256*6.283,h=Math.cos(l*3+c)*.5+Math.cos(l*5-c*2)*.3,u=Math.cos(c*4+l)*.5+Math.cos(c*2-l*3)*.3,d=-h*.35,f=-u*.35,p=Math.hypot(d,f,1),b=(a*256+o)*4;r[b]=(d/p*.5+.5)*255,r[b+1]=(f/p*.5+.5)*255,r[b+2]=(1/p*.5+.5)*255,r[b+3]=255}n.putImageData(s,0,0)}),t=new ft(e);return t.wrapS=t.wrapT=an,t.colorSpace=xi,t}function L0(){let i=new ft(Et(256,256,e=>{let t=e.createRadialGradient(128,128,20,128,128,128);t.addColorStop(0,"rgba(10,66,78,.97)"),t.addColorStop(.5,"rgba(20,104,110,.94)"),t.addColorStop(.7,"rgba(64,150,140,.8)"),t.addColorStop(.8,"rgba(130,180,150,.5)"),t.addColorStop(1,"rgba(150,180,140,.25)"),e.fillStyle=t,e.fillRect(0,0,256,256)}));return i.colorSpace=rt,i}var ns=(i,e)=>i>e&&i>=540&&e<=520;var D0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);x[_]=y>96?y-97:y>64?y-39:y+4}for(var E=0,_=0;_<m.length;++_)x[E++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,E)}function l(m,x,_,y,E,M,v){var S=m.exports.sbrk,D=y+3&-4,C=S(D*E),A=S(M.length),F=new Uint8Array(m.exports.memory.buffer);F.set(M,A);var q=x(C,y,E,A,M.length);if(q==0&&v&&v(C,D,E),_.set(F.subarray(C,C+y*E)),S(C-S(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(_){var y=_.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(_),E=u.length;E<m;++E)u[E]=f(y);for(var E=m;E<u.length;++E)u[E].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function b(m,x,_,y,E){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(S,D){var C=new Uint8Array(_),A=++d;M.pending+=m,M.requests[A]={resolve:S,reject:D},M.object.postMessage({id:A,count:m,size:x,source:C,mode:y,filter:E},[C.buffer])})}function g(m){var x=m.data;self.ready.then(function(_){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],y,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,_,y,E){l(r,r.exports.meshopt_decodeVertexBuffer,m,x,_,y,r.exports[c[E]])},decodeIndexBuffer:function(m,x,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,x,_,y)},decodeIndexSequence:function(m,x,_,y){l(r,r.exports.meshopt_decodeIndexSequence,m,x,_,y)},decodeGltfBuffer:function(m,x,_,y,E,M){l(r,r.exports[h[E]],m,x,_,y,r.exports[c[M]])},decodeGltfBufferAsync:function(m,x,_,y,E){return u.length>0?b(m,x,_,h[y],c[E]):a.then(function(){var M=new Uint8Array(m*x);return l(r,r.exports[h[y]],M,m,x,_,r.exports[c[E]]),M})}}})();var Dh=i=>String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),d1=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),B0='"Readex Pro",Tahoma,sans-serif',f1=1200,p1=-700,m1=[[0,40],[0,0],[-16,-30],[-8,-62],[16,-86],[30,-120],[14,-152],[-16,-170],[-30,-204],[-14,-236],[12,-256],[24,-290],[16,-322]].map(i=>[i[0]*.62,i[1]*.62]),Ur=new ai(m1.map(i=>new I(i[0],0,i[1])),!1,"centripetal"),ei=900,Un=[],ws=[],Ih=[];for(let i=0;i<=ei;i++){let e=i/ei;Un.push(Ur.getPointAt(e)),ws.push(Ur.getTangentAt(e))}var er=Ur.getLength(),tr=(()=>{let i=0,e=1e9;return Un.forEach((t,n)=>{let s=Math.hypot(t.x,t.z);s<e&&(e=s,i=n)}),i/ei})(),As=1-14/er,H0=(i,e)=>sc(i+f1,e+p1)*.8,Nh=9;function g1(){if(Ih.length)return;let i=Un.map(e=>H0(e.x,e.z));for(let e=0;e<=ei;e++){let t=0,n=0;for(let s=-70;s<=70;s++){let r=Math.min(ei,Math.max(0,e+s));t+=i[r],n++}Ih.push(t/n*.55+.1)}cc=Ih[Math.round(As*ei)]}var Fh=16,Lh=new Map;Un.forEach((i,e)=>{let t=Math.floor(i.x/Fh)+","+Math.floor(i.z/Fh);Lh.has(t)||Lh.set(t,[]),Lh.get(t).push(e)});function oc(i,e){let t=Math.floor(i/Fh),n=Math.floor(e/Fh),s=1e9,r=-1;for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++){let l=Lh.get(t+a+","+(n+o));if(l)for(let c of l){let h=(Un[c].x-i)**2+(Un[c].z-e)**2;h<s&&(s=h,r=c)}}return[Math.sqrt(s),r]}var Or=(()=>{let i=Ur.getPointAt(As),e=Ur.getTangentAt(As);return new I(i.x+e.x*12,0,i.z+e.z*12)})(),cc=0,sn=new I(Or.x+9,0,Or.z+4);function Tn(i,e){let t=H0(i,e),[n,s]=oc(i,e);if(s>=0){let l=bt(20,6,n);t=t*(1-l)+(Ih[s]-n*n*.0015)*l;let c=(i-Un[s].x)*-ws[s].z+(e-Un[s].z)*ws[s].x,h=s/ei,u=bt(tr+.02,tr+.07,h)*bt(As-.06,As-.12,h);c>3&&u>0&&(t+=Math.exp(-(((c-Nh)/2.9)**2))*(1.1+Math.sin(s*.045)*.8)*u)}let r=Math.hypot(i-Or.x,e-Or.z),a=bt(46,18,r);t=t*(1-a)+cc*a;let o=Math.hypot(i-sn.x,e-sn.z);return t-=1.6*bt(9.5,4,o),t}function N0(){let i=Et(256,512,(t,n,s)=>{t.clearRect(0,0,n,s);let r=t.createLinearGradient(0,0,n,0);r.addColorStop(0,"rgba(150,100,55,0)"),r.addColorStop(.14,"rgba(140,88,45,.5)"),r.addColorStop(.86,"rgba(140,88,45,.5)"),r.addColorStop(1,"rgba(150,100,55,0)"),t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<60;a++){let o=n*(.28+Math.random()*.44),l=Math.random()*s;t.fillStyle="rgba(95,60,30,"+(.18+Math.random()*.2)+")",t.beginPath(),t.ellipse(o,l,7,9,0,0,7),t.fill(),t.fillStyle="rgba(95,60,30,.12)",t.fillRect(o-1,l-9,2,18)}}),e=new ft(i);return e.wrapS=Xn,e.wrapT=an,e.anisotropy=8,e.colorSpace=rt,e}function b1(i,e,t,n,s){i.beginPath();for(let r=0;r<10;r++){let a=-Math.PI/2+r*Math.PI/5,o=r%2?s:n;i.lineTo(e+Math.cos(a)*o,t+Math.sin(a)*o)}i.closePath()}function z0(i,e,t,n){i.beginPath(),i.moveTo(e-n,t-n),i.lineTo(e,t),i.lineTo(e-n,t+n),i.lineTo(e-n*.55,t+n),i.lineTo(e+n*.45,t),i.lineTo(e-n*.55,t-n),i.closePath()}function x1(i,e,t){let n=Et(512,512,r=>{let a=e==="gold"?"#f2a93b":e==="boost"?"#c8432b":e==="mkt"?"#8c1f24":e==="sur"?"#4a3a86":t?"#1f7a5d":"#f0dfc0",o=e&&e!=="gold"||t?"#fff6e4":"#2a1a4b";r.translate(256,256);let l=(u,d)=>{r.fillStyle=d,r.beginPath(),r.arc(0,0,u,0,7),r.fill()};l(250,"#1b1a4b"),l(238,"#f4e6cf");let c=32;for(let u=0;u<c;u++)r.save(),r.rotate(u/c*6.2832),r.fillStyle=u%2?"#c8432b":"#1b1a4b",r.beginPath(),r.moveTo(-22,-236),r.lineTo(22,-236),r.lineTo(0,-194),r.fill(),r.fillStyle="#f2a93b",r.beginPath(),r.arc(23,-201,5,0,7),r.fill(),r.restore();l(188,"#f2a93b"),l(180,"#1b1a4b"),l(170,a),r.strokeStyle="rgba(255,255,255,.14)",r.lineWidth=2;for(let u=-170;u<170;u+=7){let d=Math.sqrt(28900-u*u);r.beginPath(),r.moveTo(-d,u),r.lineTo(d,u),r.stroke()}r.fillStyle=o,r.textAlign="center",r.textBaseline="middle",r.direction="rtl";let h=(u,d,f)=>{r.font="400 "+d+"px Lalezar,"+B0,r.fillText(u,0,f)};e==="gold"?(b1(r,0,-26,92,40),r.fillStyle="#fff6cf",r.fill(),r.lineWidth=7,r.strokeStyle="#8a4a00",r.stroke(),r.fillStyle="#4a2600",h("\u0645\u0636\u0627\u0639\u0641\u0629",56,106)):e==="boost"?([-60,0,60].forEach(u=>{z0(r,18+u,-30,40),r.fill()}),h("\u062F\u0641\u0639\u0629 +\u0662",66,92)):e==="mkt"?h("\u0633\u0648\u0642",150,12):e==="sur"?h("\u061F",230,16):t?h("\u0627\u0644\u0648\u0627\u062D\u0629",116,10):h(i?Dh(i):"\u0627\u0644\u0628\u062F\u0627\u064A\u0629",i?190:96,14)}),s=new ft(n);return s.colorSpace=rt,s.anisotropy=8,s}function y1(i,e){let t=Et(128,96,(s,r,a)=>{s.fillStyle=e,s.fillRect(0,0,r,a),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(0,a-12,r,5),s.fillStyle="#fff",s.font="900 54px "+B0,s.textAlign="center",s.textBaseline="middle",s.lineWidth=6,s.strokeStyle="rgba(0,0,0,.35)",s.strokeText(Dh(i),r*.4,a*.46),s.fillText(Dh(i),r*.4,a*.46)}),n=new ft(t);return n.colorSpace=rt,n}function _1(){let i=Et(128,512,(t,n,s)=>{t.clearRect(0,0,n,s),t.save(),t.translate(n/2,0),t.rotate(0);for(let r=40;r<s;r+=128)t.save(),t.translate(0,r),t.rotate(-Math.PI/2),t.fillStyle="rgba(255,255,255,1)",z0(t,0,0,46),t.fill(),t.restore();t.restore()}),e=new ft(i);return e.wrapS=e.wrapT=an,e}function v1(){let i=Et(256,64,(t,n,s)=>{t.clearRect(0,0,n,s),t.strokeStyle="#4f6b22",t.lineWidth=4,t.beginPath(),t.moveTo(0,s/2),t.lineTo(n,s/2),t.stroke();for(let r=6;r<n-6;r+=5){let a=(s/2-2)*Math.sin(Math.PI*Math.min(1,r/n*1.15)),o=90+Math.random()*50|0;t.strokeStyle="rgb("+(50+Math.random()*30|0)+","+o+","+(25+Math.random()*15|0)+")",t.lineWidth=2.4,t.beginPath(),t.moveTo(r,s/2),t.lineTo(r+9,s/2-a),t.moveTo(r,s/2),t.lineTo(r+9,s/2+a),t.stroke()}}),e=new ft(i);return e.colorSpace=rt,e.anisotropy=4,e}function M1(){let i=Et(64,128,(t,n,s)=>{t.fillStyle="#7a5a36",t.fillRect(0,0,n,s);for(let r=0;r<s;r+=10)t.fillStyle="rgba(50,32,15,.55)",t.fillRect(0,r,n,3),t.fillStyle="rgba(160,120,70,.35)",t.fillRect(0,r+4,n,2)}),e=new ft(i);return e.wrapS=e.wrapT=an,e.colorSpace=rt,e}function ac(i,e,t,n,s){let r=new ai(i.map(h=>new I(h[0],h[1],h[2]||0)));n=n||12,s=s||10;let a=new qi(r,n,1,s,!1),o=a.attributes.position,l=new I,c=new I;for(let h=0;h<o.count;h++){let u=Math.floor(h/(s+1)),d=u/n;r.getPointAt(d,l),c.fromBufferAttribute(o,h).sub(l).multiplyScalar(e+(t-e)*d).add(l),o.setXYZ(h,c.x,c.y,c.z)}return a.computeVertexNormals(),a}function un(i,e,t,n,s,r,a,o){let l=new se(new pi(1,o||20,Math.max(8,(o||20)*.7|0)),i);return l.scale.set(e,t,n),l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function it(i,e,t){let n=new se(i,e);return n.castShadow=t!==!1,n.receiveShadow=!0,n}var ct={};function G0(){ct.fur||(ct.fur=new ue({color:11039807,roughness:.93}),ct.fur2=new ue({color:9396019,roughness:.95}),ct.pad=new ue({color:6176807,roughness:.95}),ct.dark=new ue({color:2759956,roughness:.8}),ct.eye=new ue({color:722950,roughness:.2}),ct.rope=new ue({color:5914146,roughness:1}),ct.wood=new ue({color:7031338,roughness:.9}),ct.white=new ue({color:15920868,roughness:.8}),ct.gold=new ue({color:16762411,metalness:.85,roughness:.25,emissive:7029504,emissiveIntensity:.7}))}function E1(i){let e=new Ce(i);return new ue({color:e,roughness:.7,emissive:e,emissiveIntensity:.18})}function V0(i,e,t){let n=new oi;for(let r=0;r<10;r++){let a=Math.PI/2+r*Math.PI/5,o=r%2?e:i;r?n.lineTo(Math.cos(a)*o,Math.sin(a)*o):n.moveTo(Math.cos(a)*o,Math.sin(a)*o)}n.closePath();let s=new Wi(n,{depth:t,bevelEnabled:!0,bevelThickness:t*.35,bevelSize:t*.35,bevelSegments:2});return s.center(),s}function S1(i,e,t){G0();let n=t?ct.fur2:ct.fur,s=E1(i),r=new Je,a=new Je;r.add(a),a.add(un(n,1,.54,.46,0,1.52,0,28),un(n,.48,.52,.4,.55,1.45,0),un(n,.44,.46,.37,-.62,1.5,0),un(n,.52,.52,.35,-.06,1.84,0,24)),a.add(un(n,.28,.38,.2,-.62,1.25,.2),un(n,.28,.38,.2,-.62,1.25,-.2),un(n,.2,.3,.16,.58,1.2,.2),un(n,.2,.3,.16,.58,1.2,-.2));let o=new Je;o.position.set(.78,1.55,0),a.add(o),o.add(it(ac([[0,0],[.38,-.2],[.7,.02],[.86,.5],[.92,.82]],.23,.11,16,12),n));let l=new Je;l.position.set(.94,.86,0),o.add(l),l.add(un(n,.2,.15,.13,.04,0,0),un(n,.21,.11,.1,.26,-.06,0),un(ct.dark,.05,.04,.07,.44,-.06,0),un(n,.07,.03,.085,.4,-.13,0)),[-1,1].forEach(D=>{let C=un(ct.eye,.028,.028,.028,.1,.05,.11*D,10);l.add(C);let A=it(new Nn(.04,.12,8),n);A.position.set(-.08,.15,.08*D),A.rotation.x=-.5*D,l.add(A)});let c=it(new Yn(.13,.018,6,20),s);c.position.set(.24,-.05,0),c.rotation.y=Math.PI/2,l.add(c);let h=it(new Yn(.2,.035,8,24),s);h.position.set(.84,.42,0),h.rotation.set(Math.PI/2,-.35,0),o.add(h),[-1,0,1].forEach(D=>{let C=it(new Nn(.03,.14,6),D?ct.white:s);C.position.set(.9+D*.02,.26,D*.12),C.rotation.z=Math.PI,o.add(C)});let u=new Je;u.position.set(-1.02,1.62,0),a.add(u),u.add(it(ac([[0,0],[-.1,-.25],[-.06,-.55]],.045,.025,8,6),n),un(ct.dark,.05,.1,.05,-.06,-.6,0,8));let d=[];[[.58,1],[.58,-1],[-.62,1],[-.62,-1]].forEach(([D,C],A)=>{let F=new Je;F.position.set(D,1.32,.21*C),a.add(F),F.add(it(ac([[0,0],[A>1?-.05:.02,-.35],[0,-.7]],.17,.085,8,8),n));let q=new Je;q.position.set(0,-.7,0),F.add(q),q.add(un(n,.095,.1,.095,0,0,0,10),it(ac([[0,0],[0,-.3],[.01,-.55]],.08,.06,6,8),n),un(ct.pad,.14,.06,.12,.04,-.57,0,12)),d.push({hip:F,knee:q,side:C,back:A>1})});let f=new Je;f.position.set(-.06,2.24,0),a.add(f),f.add(un(s,.44,.14,.4,0,.02,0,20),un(ct.white,.45,.03,.41,0,-.04,0,20));let p=it(new Yn(.34,.03,6,16,Math.PI),ct.wood);p.position.set(.3,.02,0),p.rotation.y=Math.PI/2,f.add(p);let b=p.clone();b.position.x=-.3,f.add(b),[-1,1].forEach(D=>{let C=it(new qe(.62,.5,.14,2,2,1),s);C.position.set(0,-.6,.46*D),C.rotation.x=-.18*D,f.add(C);let A=it(new qe(.64,.07,.15),ct.white);A.position.set(0,-.5,.47*D),A.rotation.x=-.18*D,f.add(A);for(let F=0;F<4;F++){let q=it(new Nn(.035,.16,6),F%2?ct.white:s);q.position.set(-.24+F*.16,-.92,.52*D),q.rotation.z=Math.PI,f.add(q)}});let g=new Je;f.add(g);let m=it(new $e(.018,.022,1.5,6),ct.wood);m.position.set(-.38,.72,0),f.add(m);let x=new Pt(.62,.44,10,4);x.translate(-.31,0,0);let _=it(x,new ue({map:y1(e,i),roughness:.8,side:Ht}));_.position.set(-.38,1.25,0),f.add(_);let y=x.attributes.position,E=Float32Array.from(y.array),M=it(V0(.26,.11,.07),ct.gold,!1);M.position.set(-.06,3.55,0),M.visible=!1,r.add(M);let v=new se(new Fo(1.25,1.55,40).rotateX(-Math.PI/2),new Qt({color:new Ce(i),transparent:!0,opacity:.8,depthWrite:!1}));v.position.y=.06,v.visible=!1,r.add(v);let S=new se(new Pt(3.2,1.6).rotateX(-Math.PI/2),new Qt({map:w1(),transparent:!0,depthWrite:!1,opacity:.55}));return S.position.y=.04,r.add(S),r.userData={body:a,neck:o,head:l,tail:u,legs:d,flag:_,fp:y,f0:E,gstar:M,ring:v,cargo:g,phase:Math.random()*6},r}var Oi={};function mf(i,e){if(!Oi.jute){let n=(s,r)=>new ue({color:s,roughness:r||.95});Object.assign(Oi,{jute:n(12160341),date:n(5909012,.45),rim:n(9397298),spice:[n(12728858),n(15049244),n(10112796)],cloth:[n(1776203),n(13124395),n(15903035),n(2062957)],white:n(16049871)})}let t=new Je;if(i===0){t.add(it(new $e(.3,.22,.42,16),Oi.jute));let n=it(new Yn(.3,.035,8,20).rotateX(Math.PI/2),Oi.rim);n.position.y=.21,t.add(n),[-.1,.04].forEach(s=>{let r=it(new Yn(.262+s*.1,.016,6,20).rotateX(Math.PI/2),Oi.rim);r.position.y=s,t.add(r)});for(let s=0;s<16;s++){let r=s*2.4,a=Math.sqrt(s/16)*.24,o=un(Oi.date,.07,.045,.045,Math.cos(r)*a,.24+(.24-a)*.35,Math.sin(r)*a,8);o.rotation.y=r*3,t.add(o)}}else if(i===1){t.add(un(Oi.jute,.28,.27,.25,0,0,0,16));let n=it(new $e(.24,.2,.14,16,1,!0),Oi.jute);n.material.side=Ht,n.position.y=.22,t.add(n);let s=it(new Nn(.21,.24,18),Oi.spice[e%3]);s.position.y=.33,t.add(s)}else for(let n=0;n<3;n++){let s=it(new $e(.125,.125,.72,14).rotateZ(Math.PI/2),Oi.cloth[(n+e)%4]);s.position.set(0,n===2?.12:-.1,n===2?0:n?.13:-.13),t.add(s),[-.2,.2].forEach(r=>{let a=it(new $e(.129,.129,.05,14).rotateZ(Math.PI/2),Oi.white);a.position.copy(s.position),a.position.x=r,t.add(a)})}return t}function T1(i,e,t){let n=i.userData,s=e+":"+t;n.ck!==s&&(n.ck=s,n.cargo.clear(),[[.02,-.5,.74],[.02,-.5,-.74],[-.72,-.1,0]].slice(0,t).forEach((r,a)=>{let o=mf(e,a);o.position.set(...r),n.cargo.add(o)}))}var df;function w1(){if(df)return df;let i=Et(128,64,e=>{let t=e.createRadialGradient(64,32,4,64,32,62);t.addColorStop(0,"rgba(40,20,5,.7)"),t.addColorStop(1,"rgba(40,20,5,0)"),e.fillStyle=t,e.save(),e.scale(1,.5),e.fillRect(0,0,128,128),e.restore()});return df=new ft(i)}function R1(i,e,t,n){let s=i.userData,r=t>.05;s.phase+=e*(r?5.2*Math.min(1.4,.6+t):0);let a=s.phase,o=r?.42:0;s.walk=(s.walk||0)+((r?1:0)-(s.walk||0))*Math.min(1,e*6);let l=s.walk;s.legs.forEach(u=>{let d=a+(u.side>0?0:Math.PI);u.hip.rotation.z=Math.sin(d)*o*l,u.knee.rotation.z=-Math.max(0,Math.cos(d))*.85*l}),s.body.position.y=Math.abs(Math.sin(a))*.06*l,s.body.rotation.x=Math.sin(a)*.05*l,s.neck.rotation.z=Math.sin(a*2)*.06*l+Math.sin(n*.7+s.f0[0])*.05*(1-l),s.neck.rotation.y=Math.sin(n*.4+s.phase*.01)*.25*(1-l),s.head.rotation.z=Math.sin(n*1.3)*.05,s.tail.rotation.x=Math.sin(n*2.2+s.f0[1])*.25;let c=s.fp.array,h=s.f0;for(let u=0;u<c.length;u+=3){let d=-h[u];c[u+2]=h[u+2]+Math.sin(n*7-d*9)*.05*d*2}if(s.fp.needsUpdate=!0,s.gstar.visible&&(s.gstar.rotation.y+=e*2.2,s.gstar.position.y=3.55+Math.sin(n*2.5)*.1),s.ring.visible){let u=1+Math.sin(n*4)*.06;s.ring.scale.set(u,1,u),s.ring.material.opacity=.55+Math.sin(n*4)*.25}}var X=null;function bf(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t&&t.appendChild(n),n}function Ba(i,e){return tr+(As-tr)*(i/e)}function Rs(i,e){let t=Ur.getPointAt(Math.min(1,Math.max(0,i))),n=Ur.getTangentAt(Math.min(1,Math.max(0,i))),s=t.x-n.z*e,r=t.z+n.x*e;return{x:s,z:r,y:Tn(s,r),t:n,yaw:Math.atan2(-n.z,n.x)}}function A1(i){let n=new Pt(1500,1500,360,360);n.rotateX(-Math.PI/2);{let L=n.attributes.position,k=n.attributes.uv,K=Z=>Z*(.3+.7*Z*Z);for(let Z=0;Z<L.count;Z++){let z=K(L.getX(Z)/1500*2)*1500/2,te=K(L.getZ(Z)/1500*2)*1500/2;L.setX(Z,z),L.setZ(Z,te-105),k.setXY(Z,z/1500,te/1500)}}let s=n.attributes.position;for(let L=0;L<s.count;L++)s.setY(L,Tn(s.getX(L),s.getZ(L)));n.computeVertexNormals();let r=n.attributes.normal,a=new Float32Array(s.count*3),o=new Ce(12874812),l=new Ce(14917468),c=new Ce(10245161),h=new Ce(11039295),u=new Ce(7306547),d=new Ce(9071172),f=new Ce;for(let L=0;L<s.count;L++){let k=s.getX(L),K=s.getZ(L),Z=s.getY(L),z=r.getY(L),[te]=oc(k,K);f.copy(o).lerp(l,bt(-4,16,Z)*.7).lerp(c,bt(.985,.9,z)*.55),te<8&&f.lerp(h,bt(8,2.5,te)*.45);let de=Math.hypot(k-sn.x,K-sn.z);f.lerp(u,bt(26,12,de+Yt(k*.2,K*.2,2)*6)*.85),f.lerp(d,bt(10.5,8,de)*.8),f.multiplyScalar(.93+Yt(k*.05,K*.05,2)*.14),a[L*3]=f.r,a[L*3+1]=f.g,a[L*3+2]=f.b}n.setAttribute("color",new Ot(a,3));let p=ka();p.repeat.set(560,560);let b=new se(n,new ue({vertexColors:!0,roughness:.97,metalness:0,normalMap:p,normalScale:new ae(.5,.5),envMapIntensity:.45}));X.SU={uT:{value:0},uWind:{value:1},uGl:{value:1}},Ah(b.material,X.SU),b.receiveShadow=!0,b.castShadow=!0,i.add(b);let g=[],m=[],x=[],_=2.3,y=0,E=0;for(let L=Math.max(0,Math.floor(tr*ei)-30);L<=ei;L++){let k=Un[L],K=ws[L];if(E&&(y+=k.distanceTo(Un[L-1])),[-1,1].forEach(Z=>{let z=k.x-K.z*_*Z,te=k.z+K.x*_*Z;g.push(z,Tn(z,te)+.06,te),m.push(Z<0?0:1,y/7)}),E){let Z=(E-1)*2;x.push(Z,Z+2,Z+1,Z+1,Z+2,Z+3)}E++}{let L=[],k=[],K=[],Z=0,z=0,te=Math.floor((tr+.02)*ei),de=Math.floor((As-.05)*ei);for(let Te=te;Te<=de;Te++){let Qe=Un[Te],ot=ws[Te],ce=Nh*bt(te,te+45,Te)*bt(de,de-45,Te);if(z&&(Z+=Qe.distanceTo(Un[Te-1])),[-1,1].forEach(me=>{let be=ce+me*1.3,Ie=Qe.x-ot.z*be,ye=Qe.z+ot.x*be;L.push(Ie,Tn(Ie,ye)+.07,ye),k.push(me<0?0:1,Z/7)}),z){let me=(z-1)*2;K.push(me,me+2,me+1,me+1,me+2,me+3)}z++}let pe=new Tt;pe.setAttribute("position",new tt(L,3)),pe.setAttribute("uv",new tt(k,2)),pe.setIndex(K),pe.computeVertexNormals(),X.cutG=new Je,i.add(X.cutG);let ge=new se(pe,new ue({map:N0(),transparent:!0,opacity:.75,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));ge.receiveShadow=!0,X.cutG.add(ge);let Oe=new ue({color:13124395,roughness:.9,side:Ht}),at=new Tt;at.setAttribute("position",new tt([0,0,0,0,.34,0,.52,.17,0],3)),at.computeVertexNormals();for(let Te=te+50;Te<de-40;Te+=42){let Qe=Un[Te],ot=ws[Te],ce=Nh+1.9,me=Qe.x-ot.z*ce,be=Qe.z+ot.x*ce,Ie=Tn(me,be),ye=it(new $e(.03,.04,1.7,6),ct.wood);ye.position.set(me,Ie+.8,be),X.cutG.add(ye);let nt=it(at,Oe);nt.position.set(me,Ie+1.25,be),nt.rotation.y=-Math.atan2(St[1],St[0]),X.cutG.add(nt)}}let M=new Tt;M.setAttribute("position",new tt(g,3)),M.setAttribute("uv",new tt(m,2)),M.setIndex(x),M.computeVertexNormals();let v=new se(M,new ue({map:N0(),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));v.receiveShadow=!0,i.add(v);let S=gf(2).scale(.16,.16,.16),D=new Gn(S,new ue({color:11108442,roughness:1,envMapIntensity:.3}),900),C=new We,A=new Kt,F=new I,q=0;for(let L=Math.floor(tr*ei)-20;L<=Math.floor(As*ei)&&q<898;L+=3){let k=Un[L],K=ws[L];[-1,1].forEach(Z=>{let z=_+.35+Ne(L,Z+5)*.3,te=k.x-K.z*z*Z,de=k.z+K.x*z*Z,pe=.6+Ne(L,Z+9)*.9;F.set(pe*1.3,pe*.7,pe),A.setFromEuler(new jn(Ne(L,2),Ne(L,3)*6,0)),C.compose(new I(te,Tn(te,de)+.05,de),A,F),D.setMatrixAt(q++,C)})}D.count=q,D.castShadow=!0,D.receiveShadow=!0,i.add(D);let O=new ue({color:11893066,roughness:1,envMapIntensity:.25});for(let L=0;L<14;L++){let k=L/14*Math.PI*2+Ne(L,31)*.3,K=620+Ne(L,37)*120,Z=35+Ne(L,39)*80,z=gf(12),te=z.attributes.position;for(let pe=0;pe<te.count;pe++){let ge=te.getX(pe),Oe=te.getY(pe),at=te.getZ(pe),Te=.75+Yt(ge*2+L,at*2,4)*.6;te.setXYZ(pe,ge*Te,Math.max(-.2,Oe)*Te*(.55+Ne(L,1)*.5),at*Te)}z.computeVertexNormals();let de=new se(z,O);de.scale.set(Z*(1.4+Ne(L,4)),Z,Z),de.position.set(Math.cos(k)*K,-8,-150+Math.sin(k)*K),i.add(de)}let N=new Gn(Ph(16,.7,1),new ue({color:10129228,roughness:1}),360),G=new We,H=new Kt,Q=new I,Y=0;for(let L=0;Y<360&&L<5e3;L++){let k=(Ne(L,41)-.5)*(L%3?130:600),K=-105+(Ne(L,42)-.5)*(L%3?270:700),[Z]=oc(k,K);if(Z<7||Math.hypot(k-sn.x,K-sn.z)<12)continue;let z=.45+Ne(L,43)*1.2;Q.set(z*1.3,z*.7,z*1.1),H.setFromAxisAngle(new I(0,1,0),Ne(L,44)*6),G.compose(new I(k,Tn(k,K)-.04,K),H,Q),N.setMatrixAt(Y++,G)}return N.count=Y,N.castShadow=!0,N.receiveShadow=!0,i.add(N),b}var Qs;function C1(){if(Qs)return Qs;let i=Et(256,128,(e,t,n)=>{e.fillStyle="#6f5a40",e.fillRect(0,0,t,n);for(let s=0;s<5;s++)for(let r=-1;r<9;r++){let a=150+Math.random()*70|0;e.fillStyle="rgb("+a+","+(a*.87|0)+","+(a*.7|0)+")",e.beginPath(),e.roundRect(r*30+s%2*15+2,s*26+2,26,22,6),e.fill()}});return Qs=new ft(i),Qs.wrapS=Qs.wrapT=an,Qs.repeat.set(2,1),Qs.colorSpace=rt,Qs}function F0(i){let e=new ue({color:10257510,roughness:1,map:C1()}),t=it(new ci([new ae(.68,0),new ae(.98,0),new ae(.95,.78),new ae(.68,.78)],14),e);i.add(t);let n=new se(new Vi(.68,20).rotateX(-Math.PI/2),new ue({color:1389628,roughness:.1,metalness:.3}));n.position.y=.5,i.add(n),[-1,1].forEach(o=>{let l=it(new $e(.06,.07,1.9,6),ct.wood);l.position.set(0,.95,.85*o),i.add(l)});let s=it(new $e(.05,.05,1.85,6),ct.wood);s.rotation.x=Math.PI/2,s.position.y=1.82,i.add(s);let r=it(new $e(.012,.012,.9,4),ct.rope);r.position.y=1.37,i.add(r);let a=it(new $e(.16,.12,.24,10),ct.wood);a.position.y=.85,i.add(a)}var ff;function W0(){if(ff)return ff;let i=new ft(Et(512,256,(e,t,n)=>{e.fillStyle="#8c1f24",e.fillRect(0,0,t,n);for(let s=0;s<4;s++)hn(e,0,14+s*64,t,34,s%2?"#8c1f24":"#f4e6cf")}));return i.colorSpace=rt,i.anisotropy=8,ff={wool:new ue({color:2761504,roughness:1,side:Ht}),wall:new ue({map:rc(2),roughness:1,side:Ht}),rug:new ue({map:i,roughness:1}),rope:new ue({color:14272936,roughness:1}),cush:[1776203,13124395].map(e=>new ue({color:e,roughness:1}))}}function U0(i,e){let t=W0(),n=7,s=2,r=new Je;r.scale.setScalar(e),i.add(r);let a=new Pt(n+.6,5,28,12),o=a.attributes.position;for(let u=0;u<o.count;u++){let d=o.getX(u),f=o.getY(u)/2.5,p=Math.abs(Math.cos(d/n*Math.PI*s));o.setZ(u,1.9+(1-Math.pow(Math.abs(f),1.4))*(.8+p*.5)-.1*Math.abs(f))}a.computeVertexNormals(),a.rotateX(-Math.PI/2),r.add(it(a,t.wool));let l=it(new Pt(n,1.95),t.wall);l.position.set(0,.97,-2.3),r.add(l),[-1,1].forEach(u=>{let d=it(new Pt(4.6,1.95).rotateY(Math.PI/2),t.wall);d.position.set(u*n/2,.97,0),r.add(d)});for(let u=0;u<=s;u++){let d=-n/2+u*n/s,f=it(new $e(.05,.06,1.95,6),ct.wood);f.position.set(d,.97,2.35),r.add(f);let p=it(new $e(.015,.015,3.1,4),t.rope);p.position.set(d,.95,3.5),p.rotation.x=-.92,r.add(p)}let c=new se(new Pt(n-.8,3.8).rotateX(-Math.PI/2),t.rug);c.position.y=.07,c.receiveShadow=!0,r.add(c);for(let u=0;u<4;u++){let d=it(new qe(1.2,.36,.55),t.cush[u%2]);d.position.set(-n/2+(u+.5)*n/4,.25,-1.8),r.add(d)}let h=it(new ci([[0,0],[.16,0],[.2,.1],[.12,.26],[.08,.34],[.13,.42],[0,.44]].map(u=>new ae(u[0],u[1])),16),new ue({color:13214247,metalness:.8,roughness:.3}));h.position.set(1.2,.08,.6),r.add(h)}function P1(i){let e=W0(),t=new ft(Et(512,256,(c,h,u)=>{for(let d=0;d<8;d++)c.fillStyle=d%2?"#f4e6cf":"#c8432b",c.fillRect(d*h/8,0,h/8+1,u);hn(c,0,u-52,h,52),hn(c,0,0,h,40)}));t.colorSpace=rt,t.anisotropy=8;let n=new Pt(5.4,3.4,20,8),s=n.attributes.position;for(let c=0;c<s.count;c++)s.setZ(c,2.75-s.getY(c)*-.16-Math.abs(Math.sin(s.getX(c)/5.4*Math.PI*3))*.1);n.computeVertexNormals(),n.rotateX(-Math.PI/2),i.add(it(n,new ue({map:t,roughness:1,side:Ht}))),[[-2.6,1.6,2.4],[2.6,1.6,2.4],[-2.6,-1.6,2.95],[2.6,-1.6,2.95]].forEach(([c,h,u])=>{let d=it(new $e(.06,.07,u,6),ct.wood);d.position.set(c,u/2,h),i.add(d)});let r=new se(new Pt(5,3).rotateX(-Math.PI/2),e.rug);r.position.y=.06,r.receiveShadow=!0,i.add(r);let a=it(new qe(4.6,.12,1.1),ct.wood);a.position.set(0,.72,.3),i.add(a),[-2,2].forEach(c=>{let h=it(new qe(.14,.7,.9),ct.wood);h.position.set(c,.35,.3),i.add(h)});for(let c=0;c<6;c++){let h=mf(c%3,c);h.position.set(-1.95+c*.78,1.02,.3),c%3===2&&(h.rotation.y=Math.PI/2),i.add(h)}for(let c=0;c<5;c++){let h=mf([1,0,2,1,0][c],c+1);h.position.set(-1.9+c*.95,.3,-1),h.scale.setScalar(1.3),i.add(h)}let o=new ue({color:12105912,map:$s("\u0633\u0648\u0642 \u0627\u0644\u0642\u0648\u0627\u0641\u0644","#8c1f24",1024,200,100),roughness:.8}),l=it(new qe(3.4,.68,.08),[ct.wood,ct.wood,ct.wood,ct.wood,o,o]);l.position.set(0,3.15,1.5),i.add(l),[-1.4,1.4].forEach(c=>{let h=it(new $e(.05,.05,1,6),ct.wood);h.position.set(c,2.8,1.46),i.add(h)})}function I1(i){let e=new ue({map:(()=>{let o=new ft(Et(256,160,(l,c,h)=>{l.fillStyle="#7a4a22",l.fillRect(0,0,c,h),l.strokeStyle="rgba(40,20,5,.5)",l.lineWidth=3;for(let u=0;u<h;u+=32)l.beginPath(),l.moveTo(0,u),l.lineTo(c,u),l.stroke();hn(l,0,58,c,44)}));return o.colorSpace=rt,o})(),roughness:.85}),t=it(new qe(1.5,.85,.95),e);t.position.set(-.3,.43,.3),t.rotation.y=.25,i.add(t);let n=new ue({color:11888956,roughness:.9});[[1.1,.2,1],[1.7,-.3,.75],[-1.6,-.2,.85]].forEach(([o,l,c])=>{let h=it(new ci([[0,0],[.22,0],[.4,.35],[.36,.65],[.17,.85],[.22,.98]].map(u=>new ae(u[0]*c,u[1]*c)),18),n);h.position.set(o,0,l),i.add(h)});let s=it(new $e(.06,.08,3,6),ct.wood);s.position.set(0,1.5,-.8),i.add(s);let r=new ue({color:12105912,map:$s("\u061F","#4a3a86",256,256,170),roughness:.8}),a=it(new qe(1.25,1.25,.1),[ct.wood,ct.wood,ct.wood,ct.wood,r,r]);a.position.set(0,2.7,-.7),i.add(a)}function pf(i,e,t,n){n=n||7.5,[-1,1].forEach(a=>{let o=it(new $e(.13,.18,5.5,8),ct.wood);o.position.set(0,2.75,n/2*a),i.add(o)});let s=new ue({color:11842740,map:$s(e,t,1280,192,112),roughness:.8});X.arches.push(i);let r=it(new qe(.12,1.1,n+.4),[s,s,ct.wood,ct.wood,ct.wood,ct.wood]);return r.position.y=5,i.add(r),r}function O0(i,e,t,n,s,r){let a=Tn(e,t),o=new Je;o.position.set(e,a-.1,t),o.rotation.y=Ne(r,3)*6.28,i.add(o);let l=[[0,0],[s*.3,n*.35],[s*.7,n*.7],[s,n]],c=M1();c.repeat.set(1,n*1.6);let h=it(ac(l,.3,.17,14,9),new ue({map:c,roughness:.95}));o.add(h);let u=new Je;u.position.set(s,n,0),o.add(u);let d=new ue({map:X.leaf,alphaTest:.45,side:Ht,roughness:.85}),f=20;for(let b=0;b<f;b++){let g=3.2+Ne(r,b)*.9,m=new Pt(g,.95,10,2);m.translate(g/2,0,0),m.rotateX(-Math.PI/2);let x=m.attributes.position;for(let y=0;y<x.count;y++){let E=x.getX(y);x.setY(y,-E*E*(.085+Ne(r,b+9)*.05)-Math.abs(x.getZ(y))*.45)}m.computeVertexNormals();let _=new se(m,d);_.castShadow=!0,_.rotation.order="YXZ",_.rotation.y=b*2.4+Ne(r,b+20)*.3,_.rotation.z=(b<7?.95:b<14?.5:0)+Ne(r,b+30)*.3,_.rotation.x=(Ne(r,b+40)-.5)*.9,u.add(_)}let p=new ue({color:12607516,roughness:.6});for(let b=0;b<3;b++){let g=it(new pi(.28,8,6),p),m=b*2.1;g.position.set(Math.cos(m)*.35,-.45,Math.sin(m)*.35),g.scale.set(1,1.5,1),u.add(g)}return u}function L1(i,e){X.stations&&X.scene.remove(X.stations);let t=new Je;X.scene.add(t),X.stations=t,X.arches=[],X.stars=[],X.chevs=[];for(let n=0;n<=i;n++){let s=e[n]||"",r=n===i,a=Rs(Ba(n,i),0),o=new se(new Vi(r?2.6:1.9,40).rotateX(-Math.PI/2),new ue({map:x1(n,s,r),roughness:.8,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4}));o.position.set(a.x,a.y+.08,a.z),o.rotation.y=a.yaw-Math.PI/2,o.receiveShadow=!0,t.add(o);let l=-1,c=s==="mkt"?5.4:6.6,h=a.x-a.t.z*c*l,u=a.z+a.t.x*c*l,d=new Je;if(d.position.set(h,Tn(h,u),u),d.rotation.y=a.yaw+(l>0?Math.PI:0),t.add(d),n===0){let f=new Je;f.position.set(a.x,a.y,a.z),f.rotation.y=a.yaw,t.add(f),pf(f,"\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0631\u062D\u0644\u0629","#b5331d");continue}if(r){let f=new Je,p=Rs(Ba(n,i)-4/er,0);f.position.set(p.x,p.y,p.z),f.rotation.y=p.yaw,t.add(f),pf(f,"\u0627\u0644\u0648\u0627\u062D\u0629","#1f6e55",9);continue}if(s==="mkt")P1(d);else if(s==="sur")I1(d);else if(s==="gold"){let f=it(V0(.95,.42,.22),ct.gold,!1);f.position.set(a.x,a.y+3.4,a.z),t.add(f);let p=Et(4,64,m=>{let x=m.createLinearGradient(0,0,0,64);x.addColorStop(0,"rgba(255,210,80,0)"),x.addColorStop(1,"rgba(255,210,80,1)"),m.fillStyle=x,m.fillRect(0,0,4,64)}),b=new se(new $e(.8,1.1,5,28,1,!0),new Qt({map:new ft(p),transparent:!0,opacity:.2,blending:mi,depthWrite:!1,side:Ht}));b.position.set(a.x,a.y+2.5,a.z),t.add(b);let g=new Zn(16760896,6,12,1.6);g.position.set(a.x,a.y+3,a.z),t.add(g),X.stars.push({m:f,y:a.y+3.4,ph:n}),F0(d)}else if(s==="boost"){let f=new Je;f.position.set(a.x,a.y,a.z),f.rotation.y=a.yaw,t.add(f);let p=pf(f,"\u062F\u0641\u0639\u0629 +\u0662","#1b1a4b",6.4),b=_1();b.repeat.set(1,2);let g=new se(new Pt(2.2,9).rotateX(-Math.PI/2),new Qt({map:b,color:16758344,transparent:!0,opacity:.6,blending:mi,depthWrite:!1})),m=Rs(Ba(n,i)+5.5/er,0);g.position.set(m.x,m.y+.12,m.z),g.rotation.y=m.yaw-Math.PI/2,t.add(g),X.chevs.push(b),U0(d,.9)}else n%2?F0(d):U0(d,.75)}}function D1(i){let e=new se(new Vi(9.5,64).rotateX(-Math.PI/2),new en({map:L0(),roughness:.05,metalness:0,envMapIntensity:.9,normalMap:I0(),normalScale:new ae(.3,.3),transparent:!0}));e.position.set(sn.x,cc-.55,sn.z),e.receiveShadow=!0,i.add(e),e.material.normalMap.repeat.set(7,7);let t=[];for(let c=0;c<11;c++){let h=c/11*Math.PI*2+Ne(c,5)*.4,u=10.5+Ne(c,6)*6,d=sn.x+Math.cos(h)*u,f=sn.z+Math.sin(h)*u;oc(d,f)[0]<4||t.push(O0(i,d,f,6+Ne(c,7)*4,(Ne(c,8)-.5)*1.8,c))}[[-14,-10],[-18,6],[20,-16],[-10,20]].forEach((c,h)=>t.push(O0(i,Or.x+c[0],Or.z+c[1],7+h,.6,40+h)));let n=new We,s=new Kt,r=new I,a=new I(0,1,0),o=new Ce,l=(c,h,u,d,f,p,b,g,m,x)=>{let _=new Gn(c,new ue({color:16777215,roughness:1}),h),y=new Ce(g),E=new Ce(m),M=0;for(let v=0;M<h&&v<h*4;v++){let S=Ne(v,b)*6.283,D=u+Math.pow(Ne(v,b+1),x)*(d-u),C=sn.x+Math.cos(S)*D,A=sn.z+Math.sin(S)*D;if(oc(C,A)[0]<2.7)continue;let F=f+Ne(v,b+2)*(p-f);r.set(F,F,F),s.setFromAxisAngle(a,Ne(v,b+3)*6),n.compose(new I(C,Tn(C,A)-.05,A),s,r),_.setMatrixAt(M,n),_.setColorAt(M++,o.copy(y).lerp(E,Ne(v,b+4)))}_.count=M,_.receiveShadow=!0,_.castShadow=!0,_.frustumCulled=!1,i.add(_)};return l(Ph(14,.42,1),1300,7.8,23,.6,1.5,51,5208612,10133564,1.5),l(Ph(9,1.5,.35),90,7.1,8.2,.7,1.25,71,6130222,8822846,1),{water:e,tops:t}}function N1(i){if(X)return X.host!==i&&(i.appendChild(X.renderer.domElement),i.appendChild(X.labels),X.host=i),X.paused=!1,X;let e=new Ms({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.outputColorSpace=rt,e.toneMapping=Zi,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=Xs,i.appendChild(e.domElement);let t=bf("div","nj3l",i),n=new zn,s=new jt(50,1,.3,5e3);G0(),g1(),X={host:i,renderer:e,labels:t,scene:n,camera:s,camels:[],state:null,t:0,last:performance.now(),paused:!1,leaf:v1(),camPos:new I(80,70,90),camLook:new I(0,0,-140),moving:-1,celebrate:0,len:0,spKey:""};let r=new Es;r.scale.setScalar(4500),n.add(r);let a=r.material.uniforms;a.turbidity.value=1.6,a.rayleigh.value=2.1,a.mieCoefficient.value=.003,a.mieDirectionalG.value=.86;let o=new I().setFromSphericalCoords(1,yi.degToRad(69),yi.degToRad(235));a.sunPosition.value.copy(o);let l=new Ci(10273778,10116917,.45);n.add(l);let c=new Ki(16765594,2.5);c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:400}),c.shadow.bias=-4e-4,c.shadow.normalBias=.03,n.add(c,c.target),X.sun=c,X.sunDir=o,n.fog=new gr(14465420,.0019);let h=new Di(e),u=new zn,d=new Es;d.scale.setScalar(1e3),Object.keys(a).forEach(b=>{d.material.uniforms[b]&&(d.material.uniforms[b].value=a[b].value)}),u.add(d),n.environment=h.fromScene(u,0).texture,A1(n),X.oasis=D1(n),X.sand=ui(n,700,1300,15252870,.2),X.stormT=0,X.crests=[],X.near=[],X.nearT=0,X.fogC=n.fog.color.clone();for(let b=0;b<ei;b+=14)for(let g=-80;g<=80;g+=9){if(Math.abs(g)<14)continue;let m=Un[b].x-ws[b].z*g,x=Un[b].z+ws[b].x*g,_=Tn(m,x);_-(Tn(m+St[0]*6,x+St[1]*6)+Tn(m-St[0]*6,x-St[1]*6))/2>1.1&&X.crests.push(new I(m,_,x))}X.dust=ui(n,600,900,13280378,.45),X.conf=[16731469,16765773,4449244,8115034,16747050].map(b=>ui(n,160,260,b,1)),X.spark=ui(n,300,320,16765773,1);let f=new ResizeObserver(()=>k0());f.observe(i),X.ro=f,k0(),e.domElement.addEventListener("pointerdown",()=>{try{Js()}catch{}});let p=()=>{if(X.raf=requestAnimationFrame(p),X.paused||document.hidden){X.last=performance.now();return}let b=performance.now(),g=Math.min(.1,(b-X.last)/1e3);X.last=b,X.t+=g,B1(g),X.t>4&&(X.fa=(X.fa||.02)*.97+g*.03,X.fw=(X.fw||0)+g,X.fa>.042&&X.fw>4&&(X.fq||0)<3&&(X.fw=0,X.fq=(X.fq||0)+1,X.fq===3?X.sun.castShadow=!1:e.setPixelRatio(Math.min(e.getPixelRatio(),X.fq===1?1:.75))))};return p(),X}function k0(){if(!X)return;let i=X.host.clientWidth||innerWidth,e=X.host.clientHeight||innerHeight;X.renderer.setSize(i,e,!1),X.renderer.domElement.style.width="100%",X.renderer.domElement.style.height="100%",X.camera.aspect=i/e,X.camera.fov=i/e<.8?62:50,X.camera.updateProjectionMatrix()}function F1(){let i=X.state,e=i.teams,t=i.len;for(;X.camels.length>e.length;){let s=X.camels.pop();X.scene.remove(s.obj),s.lab.remove(),s.pop&&s.pop.d.remove()}e.forEach((s,r)=>{let a=X.camels[r];if(!a||a.col!==s.col||a.num!==r+1){a&&(X.scene.remove(a.obj),a.lab.remove(),a.pop&&a.pop.d.remove());let o=S1(s.col,r+1,r%3===2);X.scene.add(o),a=X.camels[r]={obj:o,col:s.col,num:r+1,df:s.pos,tf:s.pos,lane:0,along:0,lab:bf("div","nj3lab",X.labels),gold:!!s.gold,walkT:0,s0:s.pos,cut:0,fxn:s.fx?s.fx.n:0}}if(s.pos>a.tf+1e-6&&i.mode==="race"){X.moving=r;try{At("ok")}catch{}}Math.abs(s.pos-a.tf)>1e-6&&(a.s0=a.df,a.cut=s.cut?1:0),s.pos<a.tf-1e-6&&(i.mode==="race"&&a.tf-s.pos<=1.01?X.moving=r:a.df=a.s0=s.pos),T1(a.obj,s.g||0,s.l||0),s.fx&&s.fx.n!==a.fxn&&(a.fxn=s.fx.n,a.fxq=s.fx),a.tf=s.pos,s.gold&&!a.gold&&a.df>=a.tf-.01&&q0(a),a.gold=!!s.gold,a.lab.innerHTML='<b style="--c:'+s.col+'">'+d1(s.name)+"</b><span>"+(s.pos>=t?"\u{1F3C1} \u0641\u064A \u0627\u0644\u0648\u0627\u062D\u0629":s.pos?"\u0627\u0644\u0645\u062D\u0637\u0629 "+Dh(s.pos):"\u0627\u0644\u0628\u062F\u0627\u064A\u0629")+(s.gold?" \xB7 \u2B50":"")+"</span>",a.lab.classList.toggle("cur",i.mode==="race"&&i.focus===r)});let n={};e.forEach((s,r)=>{(n[s.pos]=n[s.pos]||[]).push(r)}),Object.keys(n).forEach(s=>{let r=n[s],a=r.length;r.forEach((o,l)=>{let c=X.camels[o];c.laneT=a>1?(l-(a-1)/2)*1.9:0,c.alongT=a>2?l%2?-1.4:.6:0})})}function q0(i){let e=i.obj.position;X.spark.emit(e.x,e.y+3,e.z,0,2.5,0,5,60,1.4);try{At("buy")}catch{}}function U1(i){if(!X)return;let e=X.state;X.state=i;let t=i.len+JSON.stringify(i.sp||{});X.cutG&&(X.cutG.visible=!!i.fork),t!==X.spKey&&(X.spKey=t,X.len=i.len,L1(i.len,i.sp||{})),F1(),i.mode==="end"&&(!e||e.mode!=="end")&&(X.celebrate=6,X.endT=X.t),i.mode!=="end"&&(X.celebrate=0),i.mode==="title"&&(!e||e.mode!=="title")&&X.camels.forEach(n=>{n.df=n.tf})}var Wn=new I,O1=new I,k1=new Ce(13209429);function B1(i){let e=X.state,t=X.t;if(!e){X.renderer.render(X.scene,X.camera);return}let n=e.len||20,s=-1;if(X.camels.forEach((c,h)=>{let u=c.tf-c.df,d=0;if(u>.001){d=Math.min(1.5,.55+u*.5);let C=Math.floor(c.df+1e-6);c.df=Math.min(c.tf,c.df+d*i);let A=Math.floor(c.df+1e-6);if(A>C){try{At("tick")}catch{}e.sp&&e.sp[A]==="boost"&&A<n&&X.spark.emit(c.obj.position.x,c.obj.position.y+1,c.obj.position.z,0,2,0,6,50,1)}s=h,c.df>=c.tf&&c.gold&&q0(c)}u<-.001&&(d=.75,c.df=Math.max(c.tf,c.df-d*i),s=h);let f=Math.abs(c.tf-c.s0),p=f>.01?Math.min(1,Math.abs(c.df-c.s0)/f):1,b=c.cut&&p<1?Nh*Math.min(1,Math.sin(Math.PI*p)*1.6):0;c.cx=(c.cx||0)+(b-(c.cx||0))*Math.min(1,i*3),c.lane+=((c.laneT||0)-c.lane)*Math.min(1,i*2.5),c.along+=((c.alongT||0)-c.along)*Math.min(1,i*2.5);let g=Ba(c.df,n)+c.along/er,m=c.lane+c.cx,x=Rs(g,m),_=c.obj;_.position.set(x.x,x.y,x.z);let y=e.mode==="end"&&h===e.win&&c.df>=n-.01;if(c.ox=y?Math.min(1,(c.ox||0)+i*.45):0,c.ox>0){let C=c.ox*c.ox*(3-2*c.ox),A=x.x-sn.x,F=x.z-sn.z,q=Math.hypot(A,F)||1,O=sn.x+A/q*10.6,N=sn.z+F/q*10.6,G=x.x+(O-x.x)*C,H=x.z+(N-x.z)*C;_.position.set(G,Tn(G,H),H),c.ox<1&&(d=Math.max(d,.8))}let E=Rs(g+1.2/er,m),M=Rs(g-1.2/er,m),v=x.yaw+(u<-.001?Math.PI:0)-(u>.001&&c.lx!=null?Math.atan2(m-c.lx,Math.max(.02,d*i*er*(As-tr)/n)):0);c.lx=m,e.mode==="end"&&c.df>=n-.01&&(v=Math.atan2(-(sn.z-x.z),sn.x-x.x));let S=_.rotation.y,D=v-S;for(;D>Math.PI;)D-=Math.PI*2;for(;D<-Math.PI;)D+=Math.PI*2;if(_.rotation.set(0,S+D*Math.min(1,i*4),Math.atan2(E.y-M.y,2.4)*.8*(u<-.001?-1:1),"YZX"),d>0){let C=Math.floor(_.userData.phase/Math.PI);if(C!==c.stp){c.stp=C;try{At("pad")}catch{}}}_.userData.gstar.visible=c.gold,_.userData.ring.visible=e.mode==="race"&&e.focus===h&&s<0,R1(_,i,d,t+h),d>0&&Math.random()<i*14&&X.dust.emit(x.x-x.t.x*.8,x.y+.15,x.z-x.t.z*.8,-x.t.x*.5,.5,-x.t.z*.5,1.2,3,1.4)}),s<0&&(X.moving=-1),X.camels.forEach((c,h)=>{if(c.fxq&&s<0){let u=c.fxq;c.fxq=null,c.pop&&c.pop.d.remove();let d=bf("div","nj3fx",X.labels);d.textContent=u.i,c.pop={d,t:0},u.k==="storm"&&(X.stormT=5),(u.k==="gold"||u.k==="sell")&&X.spark.emit(c.obj.position.x,c.obj.position.y+3,c.obj.position.z,0,2.5,0,4,40,1.2);try{At({storm:"storm",well:"well",skin:"well",gold:"gold",sell:"gold"}[u.k]||"tick")}catch{}}if(c.pop){c.pop.t+=i,Wn.copy(c.obj.position),Wn.y+=4.8+c.pop.t*.7,Wn.project(X.camera);let u=c.pop.t;c.pop.d.style.opacity=Wn.z<1?Math.max(0,Math.min(1,3-u)):0,c.pop.d.style.transform="translate("+(Wn.x*.5+.5)*(X.host.clientWidth||innerWidth)+"px,"+(-Wn.y*.5+.5)*(X.host.clientHeight||innerHeight)+"px) translate(-50%,-50%) scale("+Math.min(1.2,.4+u*2.4)+")",u>3&&(c.pop.d.remove(),c.pop=null)}}),X.SU.uT.value=t,X.nearT-=i,X.nearT<0){X.nearT=.5;let c=X.camera.position;X.near=X.crests.filter(h=>(h.x-c.x)**2+(h.z-c.z)**2<16e3).slice(0,34)}X.near.forEach(c=>{Math.random()<i*4&&X.sand.emit(c.x+(Math.random()-.5)*6,c.y+.2,c.z+(Math.random()-.5)*6,St[0]*6,1.5,St[1]*6,1.4,1,2)}),X.stormT=Math.max(0,X.stormT-i);let r=Math.min(1,X.stormT/1.5)*Math.min(1,(5-X.stormT)/.8);if(X.scene.fog.density=.0019+.03*r,X.scene.fog.color.copy(X.fogC).lerp(k1,r*.85),r>.05)for(let c=0;c<5;c++)X.sand.emit(X.camLook.x-St[0]*14+(Math.random()-.5)*26,X.camLook.y+Math.random()*6,X.camLook.z-St[1]*14+(Math.random()-.5)*26,St[0]*20,1.4,St[1]*20,3,1,1.6);X.sand.step(i);try{Dd(i,{storm:r,oasis:bt(45,14,Math.hypot(X.camLook.x-sn.x,X.camLook.z-sn.z))})}catch{}if(X.stars&&X.stars.forEach(c=>{c.m.rotation.y+=i*1.6,c.m.position.y=c.y+Math.sin(t*2+c.ph)*.18,c.m.visible=c.m.position.distanceTo(X.camera.position)>7.5}),X.arches&&X.arches.forEach(c=>{c.visible=Math.hypot(c.position.x-X.camera.position.x,c.position.z-X.camera.position.z)>7}),X.chevs&&X.chevs.forEach(c=>{c.offset.y-=i*.9}),X.oasis&&(X.oasis.water.material.normalMap.offset.set(t*.015,t*.01),X.oasis.tops.forEach((c,h)=>{c.rotation.z=Math.sin(t*.8+h)*.03,c.rotation.x=Math.sin(t*.6+h*2)*.02})),e.mode==="end"&&e.win>=0&&X.camels[e.win]){let c=X.camels[e.win].obj.position;Math.random()<i*6&&X.conf[Math.random()*X.conf.length|0].emit(c.x+(Math.random()-.5)*4,c.y+5,c.z+(Math.random()-.5)*4,0,3,0,6,25,2.2)}X.dust.step(i),X.conf.forEach(c=>c.step(i)),X.spark.step(i),H1(i,n);let a=X.camLook;X.sun.position.set(a.x+X.sunDir.x*150,a.y+X.sunDir.y*150,a.z+X.sunDir.z*150),X.sun.target.position.copy(a),X.renderer.render(X.scene,X.camera);let o=X.host.clientWidth||innerWidth,l=X.host.clientHeight||innerHeight;X.camels.forEach(c=>{Wn.copy(c.obj.position),Wn.y+=4.2,Wn.project(X.camera);let h=Wn.z<1&&Math.abs(Wn.x)<1.15&&Math.abs(Wn.y)<1.15,u=X.camera.position.distanceTo(c.obj.position);c.lab.style.opacity=h?u>120?0:u>60?.7:1:0,c.lab.style.transform="translate("+(Wn.x*.5+.5)*o+"px,"+(-Wn.y*.5+.5)*l+"px) translate(-50%,-100%) scale("+Math.max(.7,Math.min(1.1,30/u))+")"})}function H1(i,e){let t=X.state,n=X.camera,s=X.t,r=Wn,a=O1,o=2.2;if(t.dbg&&X.camels[t.dbg.i]){let u=X.camels[t.dbg.i].obj.position,d=t.dbg.a;r.set(u.x+Math.cos(d)*t.dbg.d,u.y+t.dbg.h,u.z+Math.sin(d)*t.dbg.d),a.set(u.x,u.y+1.4,u.z),X.camPos.copy(r),X.camLook.copy(a)}else if(t.mode==="title"){let u=s*.06,d=Rs(Ba(e*.35,e),0),f=X.oasis?sn:d;r.set(f.x+Math.cos(u)*34,cc+13,f.z+Math.sin(u)*34);let p=Tn(r.x,r.z)+4;r.y<p&&(r.y=p),a.set(f.x,cc+3,f.z),o=1.2}else if(t.mode==="end"&&!(X.camels[t.win]&&X.camels[t.win].df<X.camels[t.win].tf-.02)){let u=X.camels[t.win]?X.camels[t.win].obj.position:Or,d=Math.atan2(sn.z-u.z,sn.x-u.x)+Math.sin(s*.22)*.6,f=X.camera.aspect<.8,p=f?17:14,b=f?9.5:6;r.set(u.x+Math.cos(d)*p,u.y+b,u.z+Math.sin(d)*p),a.set(u.x,u.y+(f?-3.2:1.2),u.z);let g=Tn(r.x,r.z)+2;r.y<g&&(r.y=g),o=1.6}else{let u=t.mode==="end"?t.win:X.moving>=0?X.moving:t.focus,d=X.camels[u]||X.camels[0];if(!d)return;let f=Ba(d.df,e),p=Rs(f,d.lane+(d.cx||0)),b=p.t,g=new I(-b.z,0,b.x),m=X.camera.aspect<.8,x=m?15:13.5,_=m?8.4:6;if(t.mkt&&X.moving<0){let E=m?1.35:1;r.set(p.x+b.x*4.5+g.x*9.5*E,p.y+4.2*E,p.z+b.z*4.5+g.z*9.5*E),a.set(p.x-g.x*1.5,p.y+(m?-.4:.6),p.z-g.z*1.5)}else{r.set(p.x-b.x*x+g.x*4,p.y+_,p.z-b.z*x+g.z*4);let E=Rs(f+3.5/er,d.lane+(d.cx||0));a.set(E.x,E.y+(m?.2:1.5),E.z)}let y=Tn(r.x,r.z)+2;r.y<y&&(r.y=y);for(let E=.3;E<.95;E+=.16){let M=Tn(a.x+(r.x-a.x)*E,a.z+(r.z-a.z)*E)+.8,v=a.y+(r.y-a.y)*E;v<M&&(r.y+=(M-v)/E)}o=X.moving>=0?2.8:2}let l=1-Math.exp(-i*o);X.camPos.lerp(r,l),X.camLook.lerp(a,l),n.position.copy(X.camPos),n.lookAt(X.camLook);let c=X.host.clientWidth,h=X.host.clientHeight;ns(c,h)?n.setViewOffset(c,h,c*(t.mode==="title"?.27:.22),0,c,h):n.view&&n.view.enabled&&n.clearViewOffset()}function z1(){X&&(X.paused=!0)}window.RH3D={mount:N1,setState:U1,unmount:z1,sfx:i=>{try{At(i)}catch{}},mute:Fa,muted:Ua};var lc=new I;function Mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;lc.copy(e),lc[n]=0,lc.normalize();let c=.5*a/(a+o),h=1-lc.angleTo(i)/l;return Math.sign(lc[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ha=class i extends qe{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,b=new I,g=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:b.set(1,0,0),f[x+0]=Mi(b,c,"z","y",r,n),f[x+1]=1-Mi(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[x+0]=1-Mi(b,c,"z","y",r,n),f[x+1]=1-Mi(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[x+0]=1-Mi(b,c,"x","z",r,e),f[x+1]=Mi(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),f[x+0]=1-Mi(b,c,"x","z",r,e),f[x+1]=1-Mi(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),f[x+0]=1-Mi(b,c,"x","y",r,e),f[x+1]=1-Mi(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[x+0]=Mi(b,c,"x","y",r,e),f[x+1]=1-Mi(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hc=i=>String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),_f=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&t.appendChild(n),n},On=new I,X0=new I,Ga=new Kt,xf=new Kt,J0=new I(1,0,0),Uh=new I(0,1,0),G1=new Kt().setFromAxisAngle(J0,-Math.PI/2),Oh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,kr=(i,e,t)=>Math.min(t,Math.max(e,i)),Bh=.46,dc=.64,fc=.014,Z0=.54,$0=.72,ki=.62,V1=.62,u2=new I,U=null,Va={g:{a:"#2fae74",b:"#0e5a3c",ink:"#fff",glow:4906624,cap:"\u0644\u0643\u0645"},r:{a:"#d8502f",b:"#7a1d14",ink:"#fff",glow:16738890,cap:"\u0639\u0644\u0649 \u062E\u0635\u0645"},b:{a:"#34336f",b:"#0d0c26",ink:"#f2c46a",glow:15903035,cap:""},d:{a:"#f7c566",b:"#c9780f",ink:"#2a1204",glow:16765802,cap:"\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062C\u0627\u064A\u0629"},s:{a:"#8a3f7d",b:"#3f1540",ink:"#ffe6f6",glow:14715606,cap:"\u062A\u0627\u062E\u0630\u0648\u0646\u0647\u0627 \u0645\u0646 \u062E\u0635\u0645"},h:{a:"#3f8fb0",b:"#123f58",ink:"#f1fbff",glow:8377599,cap:"\u064A\u062D\u0645\u064A\u0643\u0645 \u0645\u0631\u0629"}},W1=i=>i.k==="d"?"\xD7\u0662":i.k==="s"?hc(i.v):i.k==="h"?"\u062F\u0631\u0639":i.k==="r"?"\u2212"+hc(i.v):i.v>0?"+"+hc(i.v):"\u2212"+hc(-i.v),q1=i=>i.k==="b"?i.v>0?"\u062D\u0638 \u062D\u0644\u0648":"\u062D\u0638 \u0639\u0627\u062B\u0631":Va[i.k].cap,X1=i=>({g:"\u062E\u0636\u0631\u0627\u0621",r:"\u062D\u0645\u0631\u0627\u0621",b:"\u0633\u0648\u062F\u0627\u0621",d:"\u062F\u0628\u0644",s:"\u0633\u0631\u0642\u0629 \u0646\u0642\u0627\u0637",h:"\u062D\u0645\u0627\u064A\u0629"})[i.k],kh=i=>"400 "+i+'px Lalezar,"Readex Pro",Tahoma,sans-serif';function uc(i,e,t,n,s,r){i.beginPath();for(let a=0;a<s*2;a++){let o=a*Math.PI/s-Math.PI/2,l=a%2?n*r:n;i.lineTo(e+Math.cos(o)*l,t+Math.sin(o)*l)}i.closePath()}function j1(i,e,t,n){i.beginPath(),i.moveTo(e,t-n),i.quadraticCurveTo(e+n*.5,t-n*.72,e+n*.85,t-n*.7),i.quadraticCurveTo(e+n*.9,t+n*.45,e,t+n),i.quadraticCurveTo(e-n*.9,t+n*.45,e-n*.85,t-n*.7),i.quadraticCurveTo(e-n*.5,t-n*.72,e,t-n),i.closePath()}function K1(i,e,t,n,s){i.save(),i.fillStyle=i.strokeStyle=Va[e.k].ink,i.lineWidth=s*.16,i.lineJoin=i.lineCap="round",e.k==="g"?(uc(i,t,n,s,8,.55),i.fill()):e.k==="r"?(i.beginPath(),i.moveTo(t,n-s*.8),i.lineTo(t,n+s*.7),i.moveTo(t-s*.6,n+s*.1),i.lineTo(t,n+s*.75),i.lineTo(t+s*.6,n+s*.1),i.stroke()):e.k==="b"?(i.beginPath(),i.arc(t,n,s*.85,.55,Math.PI*2-.55),i.arc(t+s*.42,n,s*.66,Math.PI*2-.75,.75,!0),i.closePath(),i.fill(),uc(i,t+s*.6,n,s*.32,5,.45),i.fill()):e.k==="d"?[[-.32,-.1,-.2],[.32,.1,.16]].forEach(r=>{i.save(),i.translate(t+r[0]*s,n+r[1]*s),i.rotate(r[2]),i.fillStyle=r[0]<0?"#7a4207":"#2a1204",i.beginPath(),i.roundRect(-s*.42,-s*.62,s*.84,s*1.24,s*.14),i.fill(),i.restore()}):e.k==="s"?[[-1,-.36],[1,.36]].forEach(r=>{let a=n+r[1]*s;i.beginPath(),i.moveTo(t-r[0]*s*.8,a),i.lineTo(t+r[0]*s*.8,a),i.moveTo(t+r[0]*s*.42,a-s*.32),i.lineTo(t+r[0]*s*.82,a),i.lineTo(t+r[0]*s*.42,a+s*.32),i.stroke()}):e.k==="h"&&(j1(i,t,n,s),i.fill(),i.fillStyle=Va.h.b,uc(i,t,n-s*.08,s*.42,8,.55),i.fill()),i.restore()}function Q0(i,e,t,n){let s=Va[n.k],r=40;i.fillStyle="#f4e6cf",i.fillRect(0,0,e,t),i.save(),i.beginPath(),i.roundRect(14,14,e-28,t-28,26),i.clip();let a=i.createRadialGradient(e/2,t*.42,20,e/2,t*.5,t*.62);a.addColorStop(0,s.a),a.addColorStop(1,s.b),i.fillStyle=a,i.fillRect(0,0,e,t),i.strokeStyle="rgba(255,255,255,.055)",i.lineWidth=6;for(let o=-t;o<e+t;o+=34)i.beginPath(),i.moveTo(o,0),i.lineTo(o+t,t),i.moveTo(o+t,0),i.lineTo(o,t),i.stroke();hn(i,14,14,e-28,r),hn(i,14,t-14-r,e-28,r),i.fillStyle="#f2a93b",i.fillRect(14,14+r,e-28,5),i.fillRect(14,t-19-r,e-28,5),i.restore(),K1(i,n,e/2,t*.255,38),i.textAlign="center",i.textBaseline="middle",i.direction="rtl",i.shadowColor="rgba(0,0,0,.4)",i.shadowOffsetY=n.k==="d"?0:6,i.fillStyle=s.ink,i.font=kh(n.k==="h"?128:176),i.fillText(W1(n),e/2,t*.53),i.shadowOffsetY=0,i.font=kh(50),i.fillText(X1(n),e/2,t*.725),i.globalAlpha=.9,i.font=kh(33),i.fillText(q1(n),e/2,t*.815),i.globalAlpha=1}var yf={};function Y1(i){let e=i.k+i.v;if(!yf[e]){let t=yf[e]=new ft(Et(384,534,(n,s,r)=>Q0(n,s,r,i)));t.colorSpace=rt,t.anisotropy=8}return yf[e]}function J1(){let t=new ft(Et(2200,1836,n=>{for(let s=0;s<60;s++){n.save(),n.translate(s%10*220,(s/10|0)*306),n.beginPath(),n.rect(0,0,220,306),n.clip(),n.fillStyle="#f4e6cf",n.fillRect(0,0,220,306),n.beginPath(),n.roundRect(8,8,204,290,15),n.clip();let r=n.createRadialGradient(220/2,306/2,10,220/2,306/2,306*.6);r.addColorStop(0,"#3a389a"),r.addColorStop(1,"#1a1950"),n.fillStyle=r,n.fillRect(0,0,220,306),n.strokeStyle="rgba(242,169,59,.3)",n.lineWidth=2.5;for(let a=50;a<266;a+=26)for(let o=8+(a/26&1)*13;o<220;o+=26)n.beginPath(),n.moveTo(o,a-9),n.lineTo(o+9,a),n.lineTo(o,a+9),n.lineTo(o-9,a),n.closePath(),n.stroke();hn(n,8,8,204,26),hn(n,8,272,204,26),n.fillStyle="#f2a93b",n.fillRect(8,34,204,3),n.fillRect(8,269,204,3),uc(n,110,153,78,8,.78),n.fillStyle="#c8432b",n.fill(),uc(n,110,153,68,8,.8),n.fillStyle="#f2a93b",n.fill(),n.beginPath(),n.arc(110,153,50,0,7),n.fillStyle="#fff3d9",n.fill(),n.fillStyle="#1b1a4b",n.font=kh(s>8?72:82),n.textAlign="center",n.textBaseline="middle",n.fillText(hc(s+1),110,158),n.restore()}}));return t.colorSpace=rt,t.anisotropy=8,t}function eg(i,e,t){let n=new oi,s=-i/2,r=-e/2;return n.moveTo(s+t,r),n.lineTo(s+i-t,r),n.absarc(s+i-t,r+t,t,-Math.PI/2,0),n.lineTo(s+i,r+e-t),n.absarc(s+i-t,r+e-t,t,0,Math.PI/2),n.lineTo(s+t,r+e),n.absarc(s+t,r+e-t,t,Math.PI/2,Math.PI),n.lineTo(s,r+t),n.absarc(s+t,r+t,t,Math.PI,Math.PI*1.5),n}function tg(i,e,t,n){let s=new Mr(eg(Bh,dc,.035),5),r=s.attributes.position,a=s.attributes.uv;for(let o=0;o<a.count;o++)a.setXY(o,i+(r.getX(o)/Bh+.5)*t,e+(r.getY(o)/dc+.5)*n);return s.translate(0,0,fc/2+.0012),s}function j0(i){let e=U.ck,t=new Je,n=new se(e.body,e.edge);n.castShadow=!0,n.receiveShadow=!0;let s=new se(tg(i%10/10,1-((i/10|0)+1)/6,1/10,1/6).rotateY(Math.PI),e.back),r=new se(e.front,new ue({color:9075302,roughness:.55}));return s.receiveShadow=r.receiveShadow=!0,t.add(n,s,r),t.userData={fr:r,bk:s},t}function ng(i,e){let t=i.userData.fr.material;i.userData.key!==e.k+e.v&&(i.userData.key=e.k+e.v,t.map=t.emissiveMap=Y1(e),t.color.set(11842740),t.emissive.set(16777215),t.emissiveIntensity=.03,t.needsUpdate=!0)}function Z1(i,e){let n=new ft(Et(Math.round(i*220),Math.round(e*220),(s,r,a)=>{s.fillStyle="#2a1216",s.fillRect(0,0,r,a);let o=Math.round(r*a/60);for(let h=0;h<o;h++)s.fillStyle=h%2?"rgba(255,220,190,.05)":"rgba(0,0,0,.08)",s.fillRect(Math.random()*r,Math.random()*a,3,1);let l=26,c=8;hn(s,c,c,r-c*2,l),hn(s,c,a-c-l,r-c*2,l),s.save(),s.translate(c,a-c),s.rotate(-Math.PI/2),hn(s,0,0,a-c*2,l),s.restore(),s.save(),s.translate(r-c,c),s.rotate(Math.PI/2),hn(s,0,0,a-c*2,l),s.restore(),s.strokeStyle="#f2a93b",s.lineWidth=4,s.strokeRect(c+l+3,c+l+3,r-(c+l+3)*2,a-(c+l+3)*2)}));return n.colorSpace=rt,n.anisotropy=8,n}function $1(i,e){let t=i%U.cols,n=i/U.cols|0,s=Math.min(U.cols,U.n-n*U.cols);return e.set(((s-1)/2-t)*Z0,ki+fc/2+.004,(n-(U.rows-1)/2)*$0)}function ig(){let i=U.host.clientWidth||innerWidth,e=U.host.clientHeight||innerHeight,t=ns(i,e),n=U.state||{},s=n.n||30,r=s>50?12:10,a=n.dir==="w"?r:n.dir==="t"?s>50?6:5:t?s>40?10:s>30?8:6:i/e>1.25?r:6;if(U.cols===a&&U.n===s)return;U.cols=a,U.n=s,U.wide=a>9&&!t,U.rows=Math.ceil(s/U.cols);let o=U.tw=U.cols*Z0+.42,l=U.td=U.rows*$0+.42;U.table.traverse(u=>{u.isMesh&&(u.geometry.dispose(),u.material.map&&u.material!==U.woodM&&(u.material.map.dispose(),u.material.dispose()))}),U.table.clear();let c=new se(new Ha(o+.16,.13,l+.16,3,.05),U.woodM);c.position.y=ki-.072,c.castShadow=c.receiveShadow=!0;let h=new se(new Pt(o,l).rotateX(-Math.PI/2),new ue({map:Z1(o,l),roughness:1}));h.position.y=ki,h.receiveShadow=!0,U.table.add(c,h),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(u=>{let d=new se(new $e(.1,.065,ki-.2,12),U.woodM);d.position.set(u[0]*(o/2-.12),(ki-.13)/2+.1,u[1]*(l/2-.12)),d.castShadow=!0,U.table.add(d)}),U.sc=Math.min(1,6.4/Math.hypot(o,l)),U.tb.scale.setScalar(U.sc),U.cards.forEach((u,d)=>{d<s&&$1(d,u.slot)}),sg()}function Q1(){let i=new Je,e=new ue({color:14263361,metalness:1,roughness:.28}),t=new ue({color:16446438,roughness:.35}),n=(o,l,c,h,u)=>{let d=new se(o,l);return d.position.set(c,h,u),d.castShadow=!0,i.add(d),d},s=(o,l)=>new ci(o.map(c=>new ae(c[0],c[1])),l||28);n(s([[0,0],[.52,0],[.56,.05],[.53,.05],[.5,.02],[0,.02]],40),e,0,.14,0),n(s([[0,0],[.17,0],[.2,.05],[.19,.16],[.11,.29],[.085,.36],[.12,.43],[.125,.45],[.06,.5],[.03,.54],[.025,.6],[0,.64]]),e,-.12,.17,-.08);let r=new ai([[.12,.32,0],[.22,.4,0],[.3,.42,0],[.36,.37,0]].map(o=>new I(...o))),a=new ai([[-.1,.42,0],[-.27,.42,0],[-.3,.28,0],[-.18,.12,0]].map(o=>new I(...o)));return n(new qi(r,14,.024,8),e,-.12,.17,-.08),n(new qi(a,16,.018,8),e,-.12,.17,-.08),[[.26,.1],[.1,.28],[.3,-.16],[-.14,.32]].forEach(o=>n(s([[0,0],[.035,0],[.07,.09],[.064,.09],[.03,.012],[0,.012]],18),t,o[0],.17,o[1])),i}function eE(){let i=new Je,e=new ue({color:5911576,roughness:.6}),t=new ue({color:14263361,metalness:1,roughness:.3}),n=(r,a,o,l)=>{let c=new se(r,a);return c.position.y=o,l&&(c.rotation.y=l),c.castShadow=!0,i.add(c),c};n(new $e(.08,.19,.2,4),e,.22,Math.PI/4),n(new $e(.2,.08,.2,4),e,.42,Math.PI/4),n(new $e(.21,.205,.03,4),t,.53,Math.PI/4),n(new $e(.095,.095,.025,4),t,.32,Math.PI/4);let s=n(new pi(.07,10,8),new ue({color:3805702,emissive:16734746,emissiveIntensity:2}),.52);return s.castShadow=!1,i}function tE(i){let e=new ft(Et(256,128,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.fillStyle="rgba(0,0,0,.14)";for(let r=0;r<s;r+=4)t.fillRect(0,r,n,1);hn(t,0,40,n,48),t.fillStyle="#f4e6cf",t.fillRect(0,34,n,5),t.fillRect(0,89,n,5)}));return e.colorSpace=rt,e}function nE(i){let e=new Je,t=new ue({map:tE(i),roughness:1,emissive:new Ce(i),emissiveIntensity:0}),n=new se(new Ha(.98,.2,.6,4,.09),t),s=new se(new Ha(.98,.5,.2,4,.09),t);n.position.set(0,.22,-.42),s.position.set(0,.46,-.76),s.rotation.x=-.16;let r=new se(new ci([[0,0],[.13,0],[.2,.07],[.185,.07],[.12,.015],[0,.015]].map(a=>new ae(a[0],a[1])),24),U.brass);return r.position.set(0,.13,.12),[n,s,r].forEach(a=>{a.castShadow=a.receiveShadow=!0}),e.add(n,s,r),e.userData={m:t,col:i},e}function sg(){let i=U.seats.length;if(!i)return;let e=U.tw/2+.95,t=U.td/2+.85;U.seats.forEach((n,s)=>{let r=Math.PI*(i===1?.5:.06+.88*s/(i-1));n.g.position.set(Math.cos(r)*e*1.02,0,-Math.sin(r)*t-.1),n.g.rotation.y=Math.atan2(Math.cos(r)*e,-Math.sin(r)*t)+Math.PI})}function iE(){let i=U.state.teams;for(;U.seats.length>i.length;){let e=U.seats.pop();U.tb.remove(e.g),e.lab.remove()}i.forEach((e,t)=>{let n=U.seats[t];n&&n.col!==e.col&&(U.tb.remove(n.g),n.lab.remove(),n=null),n||(n=U.seats[t]={g:nE(e.col),col:e.col,lab:_f("div","nj3lab lk3lab",U.labels)},U.tb.add(n.g),n.lab.style.setProperty("--c",e.col),_f("b","",n.lab));let s=e.name+(e.sh?" \u{1F6E1}\uFE0F":"")+(e.db?" \xD7\u0662":"");n.tx!==s&&(n.tx=s,n.lab.firstChild.textContent=s),n.lab.classList.toggle("cur",U.state.turn===t)}),sg()}function za(i,e){let t=U.seats[i];return t?t.g.localToWorld(e.set(0,.22,.12)):e.set(0,ki,0)}function sE(i,e){if(U)return U.onPick=e,U.host!==i&&(i.appendChild(U.renderer.domElement),i.appendChild(U.labels),U.host=i),U.paused=!1,U;let t=new Ms({antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),t.outputColorSpace=rt,t.toneMapping=Zi,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Xs,i.appendChild(t.domElement);let n=_f("div","nj3l",i),s=new zn,r=new jt(40,1,.1,6e3),a=new Je;s.environment=new Di(t).fromScene(new Lr,.04).texture,s.environmentIntensity=.24,U={host:i,renderer:t,labels:n,scene:s,camera:r,tb:a,onPick:e,cards:[],seats:[],state:null,t:0,last:performance.now(),paused:!1,table:new Je,cam:null,view:[0,0],hov:-1,coins:[],fl:null,big:null,free:null,freeT:0,glow:0,n:0,sc:1},U.fire=vf(s),a.rotation.y=Math.PI/2-V1,a.position.y=.12,s.add(a),a.add(U.table),U.woodM=new ue({color:5911062,roughness:.5}),U.brass=new ue({color:14263361,metalness:1,roughness:.3}),U.ck={body:new Wi(eg(Bh,dc,.035),{depth:fc,bevelEnabled:!1,curveSegments:5}).translate(0,0,-fc/2),edge:new ue({color:12102024,roughness:.8}),back:new ue({color:12895428,map:J1(),roughness:.5}),front:tg(0,0,1,1)},U.ck.back.emissive.set(16777215),U.ck.back.emissiveMap=U.ck.back.map,U.ck.back.emissiveIntensity=.07;for(let _=0;_<60;_++){let y=j0(_);a.add(y),U.cards.push({o:y,slot:new I,open:0,up:0,deal:-1,back:-1,from:new I,fq:new Kt})}U.fan=[{k:"r",v:2},{k:"h",v:0},{k:"d",v:0},{k:"s",v:2},{k:"g",v:5}].map((_,y)=>{let E=j0(y);return ng(E,_),a.add(E),E});let o=new li(16767396,58,22,.5,.9,1.5);o.position.set(-1.6,6.4,2.6),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.01,o.shadow.camera.near=1,o.shadow.camera.far=14,o.shadow.radius=5,a.add(o,o.target),U.key=o;let l=new li(9414399,26,30,.7,.8,1.5);l.position.set(3,6,-7),a.add(l,l.target),s.add(new Ci(5003432,2759188,.55)),U.cl=new Zn(16777215,0,7,1.6),s.add(U.cl);let c=Q1(),h=eE();a.add(c,h),U.cf=c,U.mb=h;let u=(_,y)=>{let E=new se(new Pt(1,1),new Qt({map:_,transparent:!0,opacity:0,blending:mi,depthWrite:!1,fog:!1,toneMapped:!1}));return E.renderOrder=y,s.add(E),E};U.halo=u(Ch(),5),U.rays=u(new ft(Et(512,512,_=>{_.translate(256,256);for(let y=0;y<16;y++){_.rotate(Math.PI/8);let E=_.createLinearGradient(0,0,0,-250);E.addColorStop(0,"rgba(255,255,255,.75)"),E.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=E,_.beginPath(),_.moveTo(-5,0),_.lineTo(-24,-250),_.lineTo(24,-250),_.lineTo(5,0),_.fill()}})),6),U.sp=ui(s,420,46,16777215,1),U.smoke=ui(s,120,260,12170440,.1),U.dust=ui(s,160,60,16767392,.35);let d=new $e(.062,.062,.016,20);U.cm=new Gn(d,new ue({color:16762954,metalness:1,roughness:.25,emissive:8014336,emissiveIntensity:.5}),28),U.cm.frustumCulled=!1,U.cm.castShadow=!0,U.cm.count=0,s.add(U.cm),U.dome=new se(new pi(.8,28,18,0,Math.PI*2,0,Math.PI/2),new Mn({transparent:!0,depthWrite:!1,blending:mi,uniforms:{o:{value:0}},vertexShader:"varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);f=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz))),2.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float f;uniform float o;void main(){gl_FragColor=vec4(vec3(.35,.75,1.)*(.08+f)*o,1.);}"})),s.add(U.dome),U.domeT=0,new ResizeObserver(()=>K0()).observe(i),K0();let f=t.domElement,p=new zo,b=_=>{let y=f.getBoundingClientRect();p.setFromCamera({x:(_.clientX-y.left)/y.width*2-1,y:1-(_.clientY-y.top)/y.height*2},U.camera);let E=-1,M=1e9;return U.cards.forEach((v,S)=>{if(v.open||S>=U.n)return;let D=p.intersectObject(v.o.children[0],!1)[0];D&&D.distance<M&&(M=D.distance,E=S)}),E},g=()=>U.state&&U.state.st==="pick",m=null;f.addEventListener("pointerdown",_=>{try{Js()}catch{}m=[_.clientX,_.clientY]}),f.addEventListener("pointermove",_=>{_.pointerType!=="touch"&&(U.hov=g()?b(_):-1,f.style.cursor=U.hov>=0?"pointer":"")}),f.addEventListener("pointerleave",()=>{U.hov=-1}),f.addEventListener("pointerup",_=>{if(!m||Math.hypot(_.clientX-m[0],_.clientY-m[1])>14||!g())return;let y=b(_);y>=0&&U.onPick&&U.onPick(y)}),document.addEventListener("pointerdown",()=>{if(!U.paused)try{Js()}catch{}});let x=()=>{if(U.raf=requestAnimationFrame(x),U.paused||document.hidden){U.last=performance.now();return}let _=performance.now(),y=Math.min(.1,(_-U.last)/1e3);U.last=_,U.t+=y,oE(y),U.t>4&&(U.fa=(U.fa||.02)*.97+y*.03,U.fw=(U.fw||0)+y,U.fa>.042&&U.fw>4&&(U.fq||0)<3&&(U.fw=0,U.fq=(U.fq||0)+1,U.fq===3?U.key.castShadow=!1:t.setPixelRatio(Math.min(t.getPixelRatio(),U.fq===1?1:.75))))};return x(),U}function K0(){if(!U)return;let i=U.host.clientWidth||innerWidth,e=U.host.clientHeight||innerHeight;U.renderer.setSize(i,e,!1),U.renderer.domElement.style.width=U.renderer.domElement.style.height="100%",U.camera.aspect=i/e,U.camera.updateProjectionMatrix(),U.freeT=0,ig(),rg()}function rg(){let i=U.wide?1:.8;U.cf.position.set(-(U.tw/2+.85),.02,U.wide?.75:.2),U.cf.scale.setScalar(i*1.15),U.mb.position.set(U.tw/2+.7,.02,U.wide?.7:.2),U.mb.scale.setScalar(i*1.3)}function rE(i){if(!U)return;let e=U.state;if(U.state=i,ig(),rg(),iE(),i.mode==="play"){let t=e&&i.bd&&i.bd!==U.bd;if(U.bd=i.bd,i.cards.forEach((a,o)=>{let l=U.cards[o];l&&(a.o?(ng(l.o,a),l.open||(l.open=1,l.flip=e&&!t&&i.fl&&i.fl.i===o?0:1)):l.open&&(l.open=0,l.flip=0,l.o.userData.key=""),t&&(l.deal=-o*.045))}),t){U.big=null;for(let a=0;a<7;a++)setTimeout(()=>At("card"),a*190)}let n=(i.st==="res"||i.st==="tgt")&&i.fl?i.fl.i:-1,s=i.fl&&i.fl.id!==U.fl;if(U.fl=i.fl?i.fl.id:null,n>=0&&(!U.big||U.big.i!==n)){let a=U.cards[n];U.big={i:n,t:e&&s?0:9,c:i.cards[n]},a.from.copy(a.o.position),a.fq.copy(a.o.quaternion),e&&s&&At("card")}else if(n<0&&U.big){let a=U.cards[U.big.i];a.back=0,a.from.copy(a.o.position),a.fq.copy(a.o.quaternion),U.big=null,At("card")}let r=i.ev;r&&r.id!==U.ev&&(U.ev=r.id,e&&(U.pend={t:U.big&&U.big.t<1?1.55:.15,ev:r}))}else U.big=null,U.cards.forEach(t=>{t.open=0,t.flip=0,t.o.userData.key=""})}function aE(){let i=U.host.clientWidth||innerWidth,e=U.host.clientHeight||innerHeight,t={l:0,t:0,r:i,b:e},n=ns(i,e);document.querySelectorAll(".lkh .njh-top,.lkh .njh-board,.lkh .njh-bottom,.lkh .njh-title,.lkh .njh-evt").forEach(s=>{let r=s.getBoundingClientRect();if(!r.width||!r.height||r.right<=t.l||r.left>=t.r||r.bottom<=t.t||r.top>=t.b)return;if(n&&r.height>44){r.left>i/2||r.right>i*.9?t.r=r.left:t.l=r.right;return}let a=[[t.l,t.t,r.left,t.b],[r.right,t.t,t.r,t.b],[t.l,t.t,t.r,r.top],[t.l,r.bottom,t.r,t.b]].map(o=>({a:o,s:Math.max(0,o[2]-o[0])*Math.max(0,o[3]-o[1])})).sort((o,l)=>l.s-o.s)[0].a;t.l=a[0],t.t=a[1],t.r=a[2],t.b=a[3]}),t.b-t.t<e*.24&&(t.b=t.t+e*.24),t.r-t.l<i*.3&&(t.l=0,t.r=i),U.free=t}function oE(i){let e=U.state;if(!e)return;let t=U.t,n=U.camera,s=U.host.clientWidth||innerWidth,r=U.host.clientHeight||innerHeight;((U.freeT-=i)<=0||!U.free)&&(U.freeT=.25,aE());let a=U.free,o=(a.r-a.l)/s,l=(a.b-a.t)/r,c=e.mode==="title",h=e.st==="pick",u=c?.5:h?1.02:e.st==="q"||e.st==="rev"?.66:.72,d=Math.tan(yi.degToRad(n.fov/2)),f=c?1.12:h?1.04:1.16,p=kr(Math.max(U.tw*f/2/(d*n.aspect*o)+U.td/2*Math.cos(u),(U.td*Math.sin(u)+(c?1.1:h?.1:.5))*f/2/(d*l)),3,34),b=c?0:U.td*U.td/4*Math.cos(u)/p,g=Math.sin(t*.16)*(c?.16:h?.01:.025),m=[Math.sin(g)*Math.cos(u)*p,ki+Math.sin(u)*p+0,Math.cos(g)*Math.cos(u)*p+b,c?.42:h?0:.12,(a.l+a.r)/2/s-.5,(a.t+a.b)/2/r-.5,o,l,b];U.cam||(U.cam=m.slice());let x=1-Math.exp(-i*2.6);U.cam=U.cam.map((N,G)=>N+(m[G]-N)*x);let _=U.cam;n.position.copy(U.tb.localToWorld(On.set(_[0],_[1],_[2]))),n.lookAt(U.tb.localToWorld(X0.set(0,ki+_[3],_[8]))),n.setViewOffset(s,r,-_[4]*s,-_[5]*r,s,r),n.updateMatrixWorld();let y=U.sc*Math.max(dc/(2*d*_[7]*.74),Bh/(2*d*n.aspect*_[6]*.7),.5),E=_[4]*2,M=-_[5]*2,v=new I(E,M,.5).unproject(n).sub(n.position).normalize(),S=n.getWorldDirection(X0);v.multiplyScalar(y/v.dot(S)).add(n.position);let D=Ga.copy(U.tb.quaternion).invert().clone(),C=n.quaternion.clone().premultiply(D),A=U.tb.worldToLocal(v.clone());U.cards.forEach((N,G)=>{let H=N.o,Q=U.big&&U.big.i===G?U.big:null;if(H.visible=G<U.n,!H.visible)return;let Y=N.open?0:Math.PI,L=xf.setFromAxisAngle(Uh,Y).premultiply(G1);if(H.userData.fr.material.emissiveIntensity=Q?.28:.03,Q){Q.t+=i;let K=kr(Q.t/1.15,0,1),Z=Oh(K);if(H.position.lerpVectors(N.from,A,Z),H.position.y+=Math.sin(K*Math.PI)*.35,K>=1&&(H.position.y+=Math.sin(t*1.5)*.008),H.quaternion.slerpQuaternions(N.fq,Ga.copy(C).multiply(xf.setFromAxisAngle(Uh,Math.PI)),Z).multiply(xf.setFromAxisAngle(Uh,K<1?Math.PI*Oh(kr((K-.5)/.5,0,1)):Math.PI+Math.sin(t*.9)*.1)),!Q.snd&&Q.t>.65&&(Q.snd=1,Q.t<2&&At("flip")),!Q.boom&&Q.t>1.05&&(Q.boom=1,Q.t<2)){U.glow=1.6;let z=Va[Q.c.k].glow;U.sp.mat.uniforms.color.value.set(z),U.sp.emit(v.x,v.y,v.z,0,.5,0,2.6,110,1.3),At({g:"ok",r:"bad",b:Q.c.v>0?"ok":"crumble",d:"dbl",s:"swipe",h:"shield"}[Q.c.k])}return}let k=0;if(N.deal>-9&&N.deal<1){if(N.deal+=i*1.5,N.deal<1){let K=Oh(kr(N.deal,0,1));H.position.set(0,ki+.1+G*fc,0).lerp(N.slot,K),H.position.y+=Math.sin(K*Math.PI)*.5,H.quaternion.copy(L).premultiply(Ga.setFromAxisAngle(Uh,(1-K)*5));return}N.deal=9}if(N.back>=0){N.back+=i*1.3;let K=Oh(kr(N.back,0,1));H.position.lerpVectors(N.from,N.slot,K),H.position.y+=Math.sin(K*Math.PI)*.25,H.quaternion.slerpQuaternions(N.fq,L,K),N.back>=1&&(N.back=-1,At("land"));return}h&&!N.open&&(k=.02+.02*Math.sin(t*2.4-G%U.cols*.5-(G/U.cols|0)*.7)),N.up+=((h&&U.hov===G?.16:k)-N.up)*(1-Math.exp(-i*10)),H.position.copy(N.slot),H.position.y+=N.up,H.quaternion.copy(L),N.up>.05&&H.quaternion.premultiply(Ga.setFromAxisAngle(J0,N.up*1.6))}),U.fan.forEach((N,G)=>{if(N.visible=c,!c)return;let H=G-2;N.scale.setScalar(1.7),N.position.set(H*.66,ki+1.02-Math.abs(H)*.09+Math.sin(t*1.3+G)*.03,.35-Math.abs(H)*.12),N.rotation.set(-.12,Math.sin(t*.7+G*.8)*.32,-H*.13)}),U.glow=Math.max(0,U.glow-i*.8);let F=U.big&&U.big.t>.9?Math.min(1,(U.big.t-.9)*2.5):0,q=F?Va[U.big.c.k].glow:16777215,O=dc*2.6*U.sc;if([U.halo,U.rays].forEach((N,G)=>{N.visible=F>0,F&&(N.position.copy(v).addScaledVector(S,.16),N.quaternion.copy(n.quaternion),G&&N.rotateZ(t*.22),N.scale.setScalar(O*(G?1.05:1.3)*(.6+F*.4)),N.material.color.set(q),N.material.opacity=F*(G?.2:.26)+U.glow*.12)}),U.cl.position.copy(v).addScaledVector(S,-.35),U.cl.position.y+=.3,U.cl.color.set(F?q:16777215),U.cl.intensity=F*.4+U.glow*1.6,U.key.intensity+=((F?24:c?48:58)*Math.pow(U.sc,1.5)-U.key.intensity)*x,U.seats.forEach((N,G)=>{N.g.userData.m.emissiveIntensity=e.turn===G&&!c?.3+.14*Math.sin(t*3.2):.03,N.g.localToWorld(On.set(0,.95,-.7)),On.project(n);let H=(On.x*.5+.5)*s,Q=(-On.y*.5+.5)*r,Y=!c&&!U.big&&On.z<1&&s>860&&l>.5&&H>a.l+50&&H<a.r-50&&Q>a.t+24&&Q<a.b;N.lab.style.opacity=Y?1:0,N.lab.style.transform="translate("+H+"px,"+Q+"px) translate(-50%,-100%)"}),U.pend&&(U.pend.t-=i)<=0){let N=U.pend.ev;U.pend=null,cE(N,v)}if(uE(i),U.domeT>0){U.domeT-=i;let N=1-U.domeT/1.8;U.dome.material.uniforms.o.value=.95*Math.sin(Math.min(1,N*1.2)*Math.PI),U.dome.scale.setScalar(.8+N*.5)}U.dome.visible=U.domeT>0,U.fire.flames.forEach((N,G)=>N.scale.set(1+Math.sin(t*9+G*2)*.15,1+Math.sin(t*13+G)*.22,1)),U.fire.light.intensity=30+Math.sin(t*17)*4+Math.sin(t*7.3)*3,U.mb.localToWorld(On.set(0,.56,0)),Math.random()<i*9&&U.smoke.emit(On.x,On.y,On.z,.05,.75,.02,.09,1,2.6),Math.random()<i*9&&U.dust.emit((Math.random()-.5)*6,ki+.4+Math.random()*1.6,(Math.random()-.5)*6,.1,.25,.05,.1,1,2),U.sp.step(i),U.smoke.step(i),U.dust.step(i);try{_0(i)}catch{}U.renderer.render(U.scene,n)}function cE(i,e){let t=new I,n=new I,s=kr(Math.abs(i.v)*2,4,26);if(i.blk||i.k==="h"){za(i.blk?i.tg:i.t,t),U.dome.position.copy(t).y-=.15,U.domeT=1.8,At("shield");return}if(i.k==="d")return;i.k==="s"?(za(i.tg,t),za(i.t,n)):i.k==="r"?(za(i.tg,t),n.copy(t).add(On.set(0,-.12,0))):i.v>0?(t.copy(e),za(i.t,n)):(za(i.t,t),n.copy(t).add(On.set(0,-.12,0)));let r=n.y<t.y&&t.distanceTo(n)<.2;for(let a=0;a<s;a++)U.coins.push({a:t.clone(),b:n.clone().add(On.set((Math.random()-.5)*(r?1.7:.2),r?0:a*.004,(Math.random()-.5)*(r?1.7:.2))),t:-a*.045,h:r?.7:1+Math.random()*.4,r:Math.random()*6,spill:r});U.coins.length>28&&U.coins.splice(0,U.coins.length-28),setTimeout(()=>At("gold"),r?350:650)}var lE=new We,Y0=new I,hE=new jn;function uE(i){U.coins=U.coins.filter(e=>(e.t+=i)<2.4),U.cm.count=U.coins.length,U.coins.forEach((e,t)=>{let n=kr(e.t/.85,0,1);On.lerpVectors(e.a,e.b,n),On.y+=Math.sin(n*Math.PI)*e.h,Ga.setFromEuler(hE.set(n<1?e.r+e.t*13:.06,e.r,n<1?e.t*9:0)),Y0.setScalar(e.t<0?1e-4:e.t>1.9?Math.max(1e-4,1-(e.t-1.9)*2):1),U.cm.setMatrixAt(t,lE.compose(On,Ga,Y0))}),U.cm.instanceMatrix.needsUpdate=!0}function dE(){U&&(U.paused=!0)}window.LK3D={mount:sE,setState:rE,unmount:dE,sfx:i=>{try{At(i)}catch{}},mute:Fa,muted:Ua,face:i=>Et(192,267,t=>{t.scale(.5,.5),Q0(t,384,534,i)}).toDataURL(),_r:()=>U};function gf(i){let e=new vr(1,i);return e.deleteAttribute("normal"),e.deleteAttribute("uv"),Nd(e)}var fE=[[400,250],[330,262],[250,230],[190,160],[200,80],[140,10],[40,-20],[-50,10],[-130,-30],[-170,-110],[-240,-165],[-320,-205],[-390,-240]],gc=new ai(fE.map(i=>new I(i[0],0,i[1])),!1,"centripetal"),rn=700,dn=[],Xa=[],wn=[];for(let i=0;i<=rn;i++){let e=gc.getPointAt(i/rn);dn.push(e),wn.push(gc.getTangentAt(i/rn))}(()=>{let i=dn.map(e=>sc(e.x,e.z));for(let e=0;e<=rn;e++){let t=0,n=0;for(let s=-40;s<=40;s++){let r=Math.min(rn,Math.max(0,e+s));t+=i[r],n++}Xa.push(t/n+.2)}})();var nr=(()=>{let i=dn[0],e=wn[0];return new I(i.x+e.x*-26+e.z*6,0,i.z+e.z*-26-e.x*6)})(),Af=dn[rn].clone(),ir=dn[rn].clone().addScaledVector(wn[rn],18),Mf=new Map,ag=24;dn.forEach((i,e)=>{let t=Math.floor(i.x/ag)+","+Math.floor(i.z/ag);Mf.has(t)||Mf.set(t,[]),Mf.get(t).push(e)});function pE(i,e){let t=i*St[0]+e*St[1],n=-i*St[1]+e*St[0],s=t*.024+Yt(i*.013+31,e*.013-5,3)*2.2+Math.sin(n*.026)*.55,r=s-Math.floor(s);return(r<.68?bt(0,.68,r):1-bt(.68,1,r))*4.4*bt(.36,.6,Yt(i*.011-13,e*.011+17,2))}var Br=null,Ei=null,is=null;function jh(i,e){let t=0,n=i.length-1;if(e<=i[0]||e>=i[n])return-1;for(;n-t>1;){let s=t+n>>1;i[s]<=e?t=s:n=s}return t}function Nt(i,e){if(!Br)return Cf(i,e);let t=jh(Ei,i),n=jh(is,e);if(t<0||n<0)return Cf(i,e);let s=Ei.length,r=(i-Ei[t])/(Ei[t+1]-Ei[t]),a=(e-is[n])/(is[n+1]-is[n]),o=Br[n*s+t],l=Br[n*s+t+1],c=Br[(n+1)*s+t],h=Br[(n+1)*s+t+1];return r+a<=1?o+(l-o)*r+(c-o)*a:h+(c-h)*(1-r)+(l-h)*(1-a)}function Cf(i,e){let t=sc(i,e)+pE(i,e),n=Math.hypot(i-nr.x,e-nr.z),s=Xa[0],r=bt(42,14,n);t=t*(1-r)+(s-1.6*Math.exp(-(n*n)/338)+Yt(i*.25,e*.25,3)*.7)*r;let a=Math.hypot(i-ir.x,e-ir.z),o=bt(58,30,a);return t=t*(1-o)+Xa[rn]*o,t}function mE(){let i=Et(512,512,(e,t,n)=>{e.clearRect(0,0,t,n);for(let r=0;r<26;r++){let a=t/2+(Math.random()-.5)*160,o=n/2+(Math.random()-.5)*160,l=60+Math.random()*170,c=Math.random()*6.3,h=c+1+Math.random()*2.5;[-9,9].forEach(u=>{e.beginPath(),e.arc(a,o,l+u,c,h),e.strokeStyle="rgba(80,45,18,"+(.12+Math.random()*.16)+")",e.lineWidth=9,e.stroke()})}let s=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t/2);s.addColorStop(0,"rgba(90,50,20,.25)"),s.addColorStop(.6,"rgba(90,50,20,.08)"),s.addColorStop(1,"rgba(90,50,20,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)});return new ft(i)}function gE(){let i=Et(128,128,(e,t,n)=>{let s=e.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(70,38,14,.75)"),s.addColorStop(.55,"rgba(110,62,26,.45)"),s.addColorStop(1,"rgba(110,62,26,0)"),e.fillStyle=s,e.fillRect(0,0,t,n);for(let r=0;r<220;r++)e.fillStyle="rgba(60,30,10,"+Math.random()*.3+")",e.fillRect(Math.random()*t,Math.random()*n,2,2)});return new ft(i)}function y2(i,e,t,n,s,r){let a=Et(n||256,s||128,(l,c,h)=>{l.fillStyle=e,l.fillRect(0,0,c,h),l.strokeStyle="rgba(255,255,255,.9)",l.lineWidth=8,l.strokeRect(8,8,c-16,h-16),l.fillStyle=t,l.font="900 "+(r||64)+'px "Readex Pro",Tahoma,sans-serif',l.textAlign="center",l.textBaseline="middle",l.direction="rtl",l.fillText(i,c/2,h/2+4)}),o=new ft(a);return o.colorSpace=rt,o.anisotropy=4,o}function bE(){let i=Et(64,256,(t,n,s)=>{t.fillStyle="#1a1a1a",t.fillRect(0,0,n,s),t.fillStyle="#0b0b0b";for(let r=0;r<s;r+=16)t.fillRect(4,r,24,8),t.fillRect(36,r+8,24,8)}),e=new ft(i);return e.wrapS=e.wrapT=an,e}var _e={};function gg(i,e,t){let n="p"+i+(e?"g":"")+(t?"m":"");if(_e[n])return _e[n];let s=new Ce(i),r=s.getHSL({}).l,a=new en(t?{color:s,metalness:.2,roughness:.58,clearcoat:.2,clearcoatRoughness:.4,envMapIntensity:.85}:{color:s,metalness:r>.8?.2:.4,roughness:.4,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1});return a.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vLy;`+(e?`
attribute float carY;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vLy = `+(e?"carY":"position.y")+";"),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vLy;`).replace("#include <color_fragment>",`#include <color_fragment>
float dust = smoothstep(.72, .28, vLy) * `+(t?".07":".2")+`;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.45,.29), dust);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .95, smoothstep(.72, .28, vLy) * .5);`).replace("#include <clearcoat_normal_fragment_begin>","#include <clearcoat_normal_fragment_begin>")},a.customProgramCacheKey=()=>(e?"dustg":"dust")+(t?"m":""),_e[n]=a}function Kh(){if(_e.glass)return;_e.glass=new en({color:725270,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,side:Ht}),_e.black=new ue({color:1579291,roughness:.75,metalness:.05}),_e.trim=new ue({color:2500393,roughness:.55,metalness:.2}),_e.chrome=new ue({color:14672872,roughness:.12,metalness:1,envMapIntensity:1.4}),_e.alloy=new ue({color:11120051,roughness:.3,metalness:.9});let i=bE();i.repeat.set(1,6),_e.tire=new ue({color:1776411,roughness:.95,map:i}),_e.tireSide=new ue({color:1447446,roughness:.9}),_e.rubber=new ue({color:1907998,roughness:.86,envMapIntensity:.5}),_e.rimIn=new ue({color:2829616,roughness:.6,metalness:.6,side:Ht}),_e.rimSil=new ue({color:11843773,roughness:.34,metalness:.85}),_e.rimGun=new ue({color:6119782,roughness:.36,metalness:.85}),_e.rimBlk=new ue({color:2369066,roughness:.38,metalness:.7}),_e.tailR=new en({color:8194830,emissive:5899528,emissiveIntensity:.35,roughness:.22,clearcoat:1,clearcoatRoughness:.05}),_e.lens=new en({color:14673642,metalness:0,roughness:.04,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.3,transparent:!0,opacity:.22,depthWrite:!1}),_e.disc=new ue({color:5593180,roughness:.45,metalness:.85}),_e.head=new ue({color:16052710,emissive:16773828,emissiveIntensity:.25,roughness:.1,metalness:.3}),_e.tail=new ue({color:9047312,emissive:16718362,emissiveIntensity:.35,roughness:.2}),_e.amber=new ue({color:14256666,emissive:16751130,emissiveIntensity:.2,roughness:.2}),_e.can=new ue({color:12066330,roughness:.45,metalness:.3}),_e.canvas=new ue({color:7035454,roughness:.95}),_e.white=new en({color:15987695,roughness:.3,clearcoat:1,metalness:.2}),_e.sand=new ue({color:14264424,roughness:1})}var ja=[{id:"patrol",glb:"enjad-cars/patrol.glb",mats:{"@mesh_0":"chrome"},whl:{s:"six",ri:.62},W:1.85,r:.43,wx:[-1.4,1.45],ar:.5,front:2.4,rear:-2.4,wcut:{"@mesh_8":"alloy"}},{id:"pajero",glb:"enjad-cars/pajero.glb",whl:{s:"six2",ri:.66},W:1.88,r:.415,wx:[-1.095,1.63],ar:.5,front:2.4,rear:-2.4},{id:"lc",glb:"enjad-cars/lc200.glb",whl:{s:"five2",ri:.62},W:1.95,r:.42,wx:[-1.27,1.49],ar:.5,front:2.4,rear:-2.4},{id:"fortuner",glb:"enjad-cars/fortuner.glb",std:1,W:1.88,r:.35,wx:[-1.355,1.4],ar:.5,front:2.4,rear:-2.4},{id:"hilux",glb:"enjad-cars/hilux.glb",whl:{s:"six2",ri:.66},W:1.85,r:.4,wx:[-1.4,1.6],ar:.5,front:2.55,rear:-2.55},{id:"fj",glb:"enjad-cars/fj.glb",W:1.95,r:.46,wx:[-1.44,1.49],ar:.5,front:2.3,rear:-2.3},{id:"tacoma",glb:"enjad-cars/tacoma.glb",whl:{s:"six2",ri:.63,m:"rimBlk"},W:1.9,r:.4,wx:[-1.38,1.72],ar:.5,front:2.5,rear:-2.5},{id:"gclass",glb:"enjad-cars/gclass.glb",W:1.95,r:.43,wx:[-1.33,1.6],ar:.5,front:2.4,rear:-2.4},{id:"prado",glb:"enjad-cars/prado.glb",whl:{s:"six",ri:.63},W:1.95,r:.38,wx:[-1.3,1.45],ar:.5,front:2.4,rear:-2.4},{id:"tahoe",glb:"enjad-cars/tahoe.glb",whl:{s:"five2",ri:.63,z:.8},W:1.9,r:.38,wx:[-1.31,1.45],ar:.5,front:2.4,rear:-2.4},{id:"raptor",glb:"enjad-cars/raptor.glb",W:1.95,r:.355,wx:[-1.37,1.63],ar:.5,front:2.4,rear:-2.4},{id:"yukon",glb:"enjad-cars/yukon.glb",mats:{tire_01:"rubber"},W:1.96,r:.335,wx:[-1.27,1.605],ar:.5,front:2.4,rear:-2.4},{id:"suburban",glb:"enjad-cars/suburban.glb",whl:{s:"five",ri:.6},W:1.7,r:.345,wx:[-1.23,1.6],ar:.5,front:2.4,rear:-2.4},{id:"sierra",glb:"enjad-cars/sierra.glb",W:1.64,r:.33,wx:[-1.53,1.6],ar:.5,front:2.4,rear:-2.4},{id:"silverado",glb:"enjad-cars/silverado.glb",whl:{s:"five2",ri:.62,m:"rimGun",z:.73},W:1.72,r:.36,wx:[-1.44,1.63],ar:.5,front:2.4,rear:-2.4},{id:"defender",glb:"enjad-cars/defender.glb",W:1.89,r:.39,wx:[-1.3,1.57],ar:.5,front:2.4,rear:-2.4},{id:"dargo",glb:"enjad-cars/dargo.glb",W:1.93,r:.38,wx:[-1.4,1.425],ar:.5,front:2.4,rear:-2.4},{id:"pathfinder",glb:"enjad-cars/pathfinder.glb",whl:{s:"six",ri:.64},W:1.9,r:.41,wx:[-1.29,1.6],ar:.5,front:2.4,rear:-2.4},{id:"hiluxth",glb:"enjad-cars/hiluxth.glb",std:1,whl:{s:"steel",ri:.6},W:1.75,r:.358,wx:[-1.1855,1.5645],ar:.5,front:2.41,rear:-2.41},{id:"hiluxjp",glb:"enjad-cars/hiluxjp.glb",std:1,whl:{s:"steel2",ri:.58},W:1.7,r:.36,wx:[-1.185,1.485],ar:.5,front:2.4,rear:-2.38}],Hh=null,og=null,sr={};function Lf(i){if(sr[i.id])return sr[i.id].p;let e=new Th;e.setMeshoptDecoder(D0);let t=sr[i.id]={scene:null,p:null};return t.p=e.loadAsync(i.glb).then(n=>(t.scene=n.scene,n.scene.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!1)}),window.dispatchEvent(new Event("njmodels")),t)).catch(n=>(t.err=n,console.warn("glb",i.id,n),t)),t.p}function xE(i,e){let t=i.geometry;if(t.attributes.carY)return;e.updateMatrixWorld(!0);let n=new We().copy(e.matrixWorld).invert().multiply(i.matrixWorld),s=t.attributes.position,r=new Float32Array(s.count),a=new I;for(let o=0;o<s.count;o++)a.fromBufferAttribute(s,o).applyMatrix4(n),r[o]=a.y;t.setAttribute("carY",new Ot(r,1))}function yE(i,e){let t=i.geometry;if(t.userData.cr){i.geometry=t.userData.cr;return}let n=t;t.index&&(t=t.toNonIndexed());let s=t.attributes.position,r=s.count,a=new Float32Array(r*3),o=new Map,l=p=>Math.round(p*2e3),c=new I,h=new I,u=new I,d=Math.cos(e*Math.PI/180);for(let p=0;p<r-2;p+=3){c.fromBufferAttribute(s,p),h.fromBufferAttribute(s,p+1),u.fromBufferAttribute(s,p+2),u.sub(h),c.sub(h),u.cross(c).normalize();for(let b=0;b<3;b++){a.set([u.x,u.y,u.z],(p+b)*3);let g=l(s.getX(p+b))+","+l(s.getY(p+b))+","+l(s.getZ(p+b)),m=o.get(g);m||o.set(g,m=[]),m.push(p+b)}}let f=new Float32Array(r*3);for(let p of o.values())for(let b of p){let g=0,m=0,x=0;for(let y of p)a[b*3]*a[y*3]+a[b*3+1]*a[y*3+1]+a[b*3+2]*a[y*3+2]>=d&&(g+=a[y*3],m+=a[y*3+1],x+=a[y*3+2]);let _=Math.hypot(g,m,x)||1;f[b*3]=g/_,f[b*3+1]=m/_,f[b*3+2]=x/_}t.setAttribute("normal",new Ot(f,3)),n.userData.cr=t,i.geometry=t}function _E(i,e,t,n){let s=i.geometry;if(!s.userData.sz){let r=s.attributes.position,a=s.index?s.index.array:null,o=a?a.length:r.count,l=[],c=[];for(let h=0;h<o;h+=3){let u=a?a[h]:h,d=a?a[h+1]:h+1,f=a?a[h+2]:h+2;((Math.abs(r.getZ(u))+Math.abs(r.getZ(d))+Math.abs(r.getZ(f)))/3<e?c:l).push(u,d,f)}s.setIndex(l.concat(c)),s.clearGroups(),s.addGroup(0,l.length,0),s.addGroup(l.length,c.length,1),s.userData.sz=1}i.material=[_e[t],_e[n]]}function vE(i,e,t,n,s){let r=i.geometry;if(!r.userData.sw){e.updateMatrixWorld(!0);let a=new We().copy(e.matrixWorld).invert().multiply(i.matrixWorld),o=r.attributes.position,l=r.index?r.index.array:null,c=l?l.length:o.count,h=[],u=[],d=new I,f=new I;for(let p=0;p<c;p+=3){let b=l?l[p]:p,g=l?l[p+1]:p+1,m=l?l[p+2]:p+2;f.set(0,0,0);for(let x of[b,g,m])f.add(d.fromBufferAttribute(o,x));f.multiplyScalar(1/3).applyMatrix4(a),(t.wx.some(x=>Math.hypot(f.x-x,f.y-t.r)<t.r*.82)?u:h).push(b,g,m)}r.setIndex(h.concat(u)),r.clearGroups(),r.addGroup(0,h.length,0),r.addGroup(h.length,u.length,1),r.userData.sw=1}i.material=[n,_e[s]]}function ME(i,e,t){Kh();let n=t&&t.mats||{};i.traverse(s=>{if(!s.isMesh)return;t&&t.sm&&yE(s,t.sm);let r=s.material&&s.material.name,a=n[r]||n["@"+s.name]||(t&&t.std&&(r==="paint"||_e[r])?r:void 0);if(a==="paint"||!a&&r==="paint"){xE(s,i),s.material=gg(e,!0,t&&t.mt);let o=t&&t.wcut&&t.wcut["@"+s.name];o&&vE(s,i,t,s.material,o)}else if(a&&_e[a]){s.material=_e[a];let o=t.cut&&t.cut["@"+s.name];o&&_E(s,o[0],a,o[1])}else if(r==="glass")s.material=_e.glass;else if(r==="tire")s.material=_e.rubber;else if(r==="tail")s.material=_e.tailR;else if(s.material){let o=s.material;o.transmission&&(o.transmission=0),o.opacity<1&&o.transparent&&(o.depthWrite=!1),"envMapIntensity"in o&&(o.envMapIntensity=1)}})}function EE(i,e){let t=i.geometry,n=t.attributes.position,s=n.count,r=new Int32Array(s),a=new Float32Array(s*3),o=new I,l=new Map,c=p=>{for(;r[p]!==p;)r[p]=r[r[p]],p=r[p];return p};for(let p=0;p<s;p++){r[p]=p,o.fromBufferAttribute(n,p).applyMatrix4(e),a.set([o.x,o.y,o.z],p*3);let b=Math.round(o.x*1e3)+","+Math.round(o.y*1e3)+","+Math.round(o.z*1e3),g=l.get(b);g==null?l.set(b,p):r[p]=g}let h=t.index?t.index.array:null,u=h?h.length:s,d=p=>h?h[p]:p;for(let p=0;p<u;p+=3){let b=c(d(p)),g=c(d(p+1)),m=c(d(p+2));r[g]=b,r[c(m)]=c(b)}let f=new Map;for(let p=0;p<s;p++){let b=c(p),g=f.get(b);g||f.set(b,g=[9,9,9,-9,-9,-9]);for(let m=0;m<3;m++){let x=a[p*3+m];x<g[m]&&(g[m]=x),x>g[m+3]&&(g[m+3]=x)}}return{o:i,m:e,V:a,N:u,at:d,find:c,n:s,box:f}}function SE(i,e){i.updateMatrixWorld(!0);let t=new We().copy(i.matrixWorld).invert(),n=[],s=[];if(i.traverse(r=>{r.isMesh&&n.push(r)}),e.wh===void 0){let r=n.map(o=>EE(o,new We().multiplyMatrices(t,o.matrixWorld))),a=[];e.wh=null,e.wx.forEach(o=>[1,-1].forEach(l=>{let c=null;r.forEach(h=>h.box.forEach(u=>{let d=u[3]-u[0],f=u[4]-u[1],p=(u[0]+u[3])/2,b=(u[1]+u[4])/2,g=(u[2]+u[5])/2;g*l>e.W*.25&&d>e.r*1.5&&d<e.r*2.5&&Math.abs(d-f)<d*.08&&Math.hypot(p-o,b-e.r)<e.r*.4&&u[5]-u[2]<.7&&(!c||d>c.R*2)&&(c={x:p,y:b,z:g,R:d/2,sg:l,front:o>0})})),c&&a.push(c)})),a.length===4&&(e.wh=a,r.forEach(o=>{let l=new Map,c=o.o.geometry;for(let f=0;f<o.n;f++){let p=o.find(f),b=l.get(p)||[0,0,0,0];a.forEach((g,m)=>{let x=o.V[f*3+2]*g.sg<g.sg*g.z-.42?9:Math.hypot(o.V[f*3]-g.x,o.V[f*3+1]-g.y);x>b[m]&&(b[m]=x)}),l.set(p,b)}let h=new Map;l.forEach((f,p)=>{let b=o.box.get(p),g=-1;a.forEach((m,x)=>{(f[x]<m.R*.8||f[x]<m.R*1.03&&Math.hypot((b[0]+b[3])/2-m.x,(b[1]+b[4])/2-m.y)<m.R*.08)&&(g=x)}),h.set(p,g)});let u=c.groups.length?c.groups:[{start:0,count:o.N,materialIndex:0}],d=[0,1,2,3,4].map(()=>({ix:[],gr:[]}));u.forEach(f=>{let p=d.map(b=>b.ix.length);for(let b=f.start;b<Math.min(o.N,f.start+f.count);b+=3)d[h.get(o.find(o.at(b)))+1].ix.push(o.at(b),o.at(b+1),o.at(b+2));d.forEach((b,g)=>{b.ix.length>p[g]&&b.gr.push([p[g],b.ix.length-p[g],f.materialIndex])})}),c.userData.wh=d.map(f=>{if(!f.ix.length)return null;let p=new Tt;return Object.keys(c.attributes).forEach(b=>p.setAttribute(b,c.attributes[b])),p.setIndex(f.ix),c.groups.length&&f.gr.forEach(b=>p.addGroup(...b)),p})}))}return e.wh&&(e.wh.forEach(r=>{let a=new Je,o=new Je;a.position.set(r.x,r.y,e.whl&&e.whl.z?e.whl.z*r.sg:r.z),a.add(o),s.push({st:a,sp:o,front:r.front}),e.whl&&o.add(RE(e,r))}),n.forEach(r=>{let a=r.geometry.userData.wh;if(!a||!a.slice(1).some(Boolean))return;let o=new We().multiplyMatrices(t,r.matrixWorld);if(!e.whl){for(let l=0;l<4;l++)if(a[l+1]){let c=new se(a[l+1],r.material),h=e.wh[l];c.castShadow=r.castShadow,c.matrixAutoUpdate=!1,c.matrix.makeTranslation(-h.x,-h.y,-h.z).multiply(o),s[l].sp.add(c)}}a[0]?r.geometry=a[0]:r.visible=!1})),s}var zh={};function TE(i,e,t){let n=[],r=e-.02,a=Math.PI*2,o=(c,h,u,d)=>{let f=new oi,p=Math.cos(d)*r,b=Math.sin(d)*r,g=Math.hypot(p-.1,b),m=(p-.1)/g,x=b/g,_=(E,M)=>[.1+m*E-x*M,x*E+m*M];f.moveTo(..._(0,-h)),f.lineTo(..._(g*.55,-(h*.55+u*.45)*.86)),f.lineTo(..._(g,-u)),f.lineTo(..._(g,u)),f.lineTo(..._(g*.55,(h*.55+u*.45)*.86)),f.lineTo(..._(0,h)),f.closePath();let y=new Wi(f,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.015,bevelSegments:3,steps:1});y.deleteAttribute("uv"),y.translate(0,0,t-.071),y.applyMatrix4(new We().makeShear(0,.1,0,0,0,0)),y.rotateZ(c),y.computeVertexNormals(),n.push(y.index?y.toNonIndexed():y)},l=i==="five"||i==="five2"?5:6;for(let c=0;c<l;c++){let h=c*a/l+a/4;i==="five2"?(o(h,.036,.036,.2),o(h,.036,.036,-.2)):i==="six2"?(o(h,.032,.032,.16),o(h,.032,.032,-.16)):i==="five"?o(h,.075,.115,0):o(h,.06,.085,0)}return n}function wE(i,e){let t=i+e;if(zh[t])return zh[t];let n=ae,s=(g,m)=>new ci(g.map(x=>new n(x[0],x[1])),m).rotateX(Math.PI/2),r=.31,a=g=>{let m=g.index?g.toNonIndexed():g;return Object.keys(m.attributes).forEach(x=>{x!=="position"&&x!=="normal"&&m.deleteAttribute(x)}),m},o=[[e-.015,-r*.8],[e+.03,-r*.92],[e+(1-e)*.45,-r],[.93,-r*.97],[.975,-r*.86],[.99,-r*.72]];[-.36,.02,.4].forEach(g=>o.push([.992,g*r-.02-r*.03],[.965,g*r-.015-r*.03],[.965,g*r+.015-r*.03],[.992,g*r+.02-r*.03])),o.push([.99,r*.72],[.975,r*.86],[.93,r*.97],[e+(1-e)*.45,r],[e+.03,r*.92],[e-.015,r*.8]);let l=[a(s(o,56))];for(let g=0;g<44;g++)[1,-1].forEach(m=>{let x=new qe(.05,.085,r*.34);x.translate(.957,0,m*r*.8),x.rotateZ((g+(m>0?0:.5))*Math.PI*2/44),l.push(a(x))});let c=a(s([[e-.075,r*.66],[e-.035,r*.8],[e-.02,r*.93],[e+.012,r*.95],[e+.018,r*.86],[e-.01,r*.8]].reverse(),56)),h=a(s([[e-.01,r*.85],[e-.06,r*.6],[e-.08,-r*.1],[e-.05,-r*.85]],40)),u=a(new Vi(e-.06,40).translate(0,0,-r*.35));if(i==="steel"||i==="steel2"){let g=i==="steel"?16:8,m=i==="steel"?.031:.05,x=e-.15,_=r*.42,y=r*.78,E=C=>_+(y-_)*(x+.075-C)/.15,M=a(s([[0,r*.66],[.15,r*.66],[.17,r*.6],[.24,r*.6],[.27,y-.012],[x-.085,y+.004],[x-.07,y-.008],[x+.075,_],[e-.055,_+.006],[e-.035,r*.7]].reverse(),64)),v=[];for(let C=0;C<g;C++)v.push(a(new Vi(m,18).scale(1,i==="steel"?1:1.35,1).rotateY(Math.atan2(y-_,.15)*.98).translate(x,0,E(x)+.004).rotateZ((C+.5)*Math.PI*2/g)));let S=a(s([[0,r*.66+.055],[.06,r*.66+.05],[.085,r*.66+.03],[.09,r*.6]].reverse(),32)),D=[];for(let C=0;C<6;C++){let A=C*Math.PI/3;D.push(a(new $e(.017,.02,.035,6).rotateX(Math.PI/2).translate(Math.cos(A)*.125,Math.sin(A)*.125,r*.66+.012)))}return zh[t]={tyre:An(l),dark:An([h,u,S,...v]),rim:An([c,M]),chrome:An(D),disc:An([a(new $e(e*.5,e*.5,.03,24).rotateX(Math.PI/2))])}}let d=TE(i,e,r*.62),f=a(s([[0,r*.62+.062],[.075,r*.62+.06],[.095,r*.62+.045],[.1,r*.62+.02],[.17,r*.62+.016],[.195,r*.62-.005],[.2,r*.3]].reverse(),36)),p=[];for(let g=0;g<6;g++){let m=g*Math.PI/3+.5;p.push(a(new $e(.017,.02,.03,6).rotateX(Math.PI/2).translate(Math.cos(m)*.138,Math.sin(m)*.138,r*.62+.028)))}let b=[a(new $e(e*.72,e*.72,.03,40).rotateX(Math.PI/2).translate(0,0,r*.02))];return zh[t]={tyre:An(l),dark:An([h,u]),rim:An([c,...d,f]),chrome:An(p),disc:An(b)}}function RE(i,e){let t=i.whl,n=wE(t.s,t.ri||.64),s=new Je,r=t.r||e.R;return s.scale.set(r,r,r*(t.w||1)),e.sg<0&&(s.rotation.y=Math.PI),[["tyre","rubber"],["dark","rimIn"],["rim",t.m||"rimSil"],["chrome","chrome"],["disc","disc"]].forEach(([a,o])=>{let l=new se(n[a],_e[o]);l.castShadow=a==="tyre"||a==="rim",s.add(l)}),s}function AE(i,e,t){let n=()=>{let s=sr[e.id];if(!s||!s.scene)return;let r=s.scene.clone(!0);ME(r,t,e);let a=SE(r,e);i.add(r),a.forEach(o=>i.parent.add(o.st)),i.userData.gw=a};sr[e.id]&&sr[e.id].scene?n():Lf(e).then(n)}function cg(i,e,t,n,s){let r=new oi;if(n){let o=i[0][1],[l,c]=n.wx,h=n.ar;r.moveTo(i[0][0],o),[l,c].forEach(u=>{r.lineTo(u-h,o),r.lineTo(u-h,s+.02),r.absarc(u,s+.02,h,Math.PI,0,!0),r.lineTo(u+h,o)});for(let u=1;u<i.length;u++)r.lineTo(i[u][0],i[u][1]);r.closePath()}else{r.moveTo(i[0][0],i[0][1]);for(let o=1;o<i.length;o++)r.lineTo(i[o][0],i[o][1]);r.closePath()}let a=new Wi(r,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:5,curveSegments:20});return a.translate(0,0,-e/2),a}function lg(i,e,t,n,s){let r=new Tt;return r.setAttribute("position",new tt([...i,...e,...t,...i,...t,...n],3)),r.computeVertexNormals(),new se(r,s)}function Ef(i,e){let t=new Je,n=[],s=i,r=i*.6;for(let f=0;f<=12;f++){let p=f/12,b=p*Math.PI;n.push(new ae(r+(s-r)*Math.sin(b)*1+(Math.sin(b)>.98,0),(p-.5)*e))}let a=[new ae(r,-e/2),new ae(s-.05,-e/2),new ae(s,-e/2+.05),new ae(s,e/2-.05),new ae(s-.05,e/2),new ae(r,e/2)],o=new ci(a,40);o.rotateX(Math.PI/2);let l=new se(o,_e.tire);l.castShadow=!0,t.add(l);let c=new $e(r*.98,r*.98,e*.7,28);c.rotateX(Math.PI/2);let h=new se(c,_e.trim);t.add(h);let u=new se(new $e(r*.92,r*.92,.02,28).rotateX(Math.PI/2),_e.alloy);u.position.z=e*.36,t.add(u);for(let f=0;f<6;f++){let p=new se(new qe(r*1.5,.055,.04),_e.alloy);p.rotation.z=f*Math.PI/6,p.position.z=e*.38,t.add(p)}let d=new se(new $e(.07,.07,.06,16).rotateX(Math.PI/2),_e.chrome);return d.position.z=e*.4,t.add(d),t}function Df(i,e){Kh();let t=ja[i]||ja[0],n=gg(e),s=new Je,r=new Je;s.add(r);let a=t.W,o=t.r*1.06,l=!!t.glb,c=[],h=t.front||0,u=t.rear||0;if(l)AE(r,t,e);else{let N=new se(cg(t.lower,a-.16,.08,{wx:t.wx,ar:t.ar},o),n);N.castShadow=!0,r.add(N);let G=new se(cg(t.cab,a-.24,.09),t.whiteRoof?_e.white:n);G.castShadow=!0,r.add(G);let H=(a-.24)/2+.092;t.win.forEach(ne=>{let Be=new oi(ne.map(ke=>new ae(ke[0],ke[1]))),Fe=new Mr(Be);[1,-1].forEach(ke=>{let P=new se(Fe,_e.glass);P.position.z=ke*H,r.add(P)})});let Q=t.cab,Y=Q[0],L=Q[1],k=Q[2],K=Q[3],Z=(a-.2)/2-.05,z=(ne,Be,Fe)=>[ne[0]+(Be[0]-ne[0])*Fe,ne[1]+(Be[1]-ne[1])*Fe],te=z(Y,L,.06),de=z(L,Y,.05),pe=L[1]-Y[1],ge=-(L[0]-Y[0]),Oe=Math.hypot(pe,ge),at=pe/Oe*.065,Te=ge/Oe*.065;r.add(lg([te[0]+at,te[1]+Te,Z],[de[0]+at,de[1]+Te,Z],[de[0]+at,de[1]+Te,-Z],[te[0]+at,te[1]+Te,-Z],_e.glass));let Qe=z(k,K,.1),ot=z(K,k,.25),ce=-(K[1]-k[1]),me=K[0]-k[0],be=Math.hypot(ce,me),Ie=-ce/be*.065,ye=-me/be*.065;r.add(lg([Qe[0]+Ie,Qe[1]+ye,-Z],[ot[0]+Ie,ot[1]+ye,-Z],[ot[0]+Ie,ot[1]+ye,Z],[Qe[0]+Ie,Qe[1]+ye,Z],_e.glass)),h=Math.max(...t.lower.map(ne=>ne[0])),u=Math.min(...t.lower.map(ne=>ne[0]));let nt=new se(new qe(.22,.26,a+.04),t.chromeBelt?_e.trim:_e.black);nt.position.set(h+.06,.6,0),nt.castShadow=!0,r.add(nt);let Ve=new se(new qe(.2,.24,a+.02),_e.black);Ve.position.set(u-.05,.6,0),r.add(Ve);let xt=new se(new qe(.04,.3,a*.5),_e.black);xt.position.set(h+.055,.92,0),r.add(xt);for(let ne=0;ne<(t.chromeBelt?5:3);ne++){let Be=new se(new qe(.03,.035,a*.5),t.chromeBelt?_e.chrome:_e.trim);Be.position.set(h+.07,.8+ne*(t.chromeBelt?.06:.1),0),r.add(Be)}if(c=[],[1,-1].forEach(ne=>{let Be;if(t.head==="round"){Be=new se(new $e(.11,.11,.06,24).rotateZ(Math.PI/2),_e.head),Be.position.set(h+.05,.95,ne*a*.36);let j=new se(new Yn(.115,.018,8,24).rotateY(Math.PI/2),_e.chrome);j.position.copy(Be.position),j.position.x+=.02,r.add(j)}else Be=new se(new qe(.06,.1,.34),_e.head),Be.position.set(h+.02,.98,ne*a*.33);r.add(Be),c.push(Be);let Fe=new se(new qe(.05,.05,.1),_e.amber);Fe.position.set(h+.05,.72,ne*a*.4),r.add(Fe);let ke=new se(new qe(.05,.26,.12),_e.tail);ke.position.set(u-.01,1,ne*(a/2-.1)),r.add(ke);let P=new se(new qe(.12,.14,.2),t.chromeBelt?_e.chrome:_e.black);P.position.set(Q[0][0]-.2,Q[0][1]+.12,ne*(a/2+.08)),r.add(P);let T=new se(new qe(.14,.025,.02),_e.trim);T.position.set(-.05,1.18,ne*(a/2+.01)),r.add(T)}),[1,-1].forEach(ne=>{let Be=new se(new qe(h-u-.3,.05,.03),n);Be.position.set((h+u)/2,Q[0][1]-.14,ne*(a/2+.005)),r.add(Be)}),[1,-1].forEach(ne=>{let Be=new se(new qe(Q[0][0]-Q[3][0],.03,.02),t.chromeBelt?_e.chrome:_e.black);Be.position.set((Q[0][0]+Q[3][0])/2,Q[0][1]+.01,ne*H),r.add(Be)}),t.flare&&t.wx.forEach(ne=>[1,-1].forEach(Be=>{let Fe=new se(new Yn(t.ar+.03,.07,6,22,Math.PI),_e.black);Fe.position.set(ne,o+.02,Be*(a/2-.02)),Fe.scale.z=1.6,r.add(Fe)})),t.snorkel){let ne=new se(new $e(.05,.05,.95,12),_e.black);ne.position.set(Q[0][0]-.08,1.55,a/2+.03),ne.rotation.z=.12,r.add(ne);let Be=new se(new qe(.18,.1,.1),_e.black);Be.position.set(Q[0][0]-.14,2.04,a/2+.03),r.add(Be)}if(t.spare){let ne=Ef(o*.95,.26);ne.rotation.y=Math.PI/2,ne.position.set(u-.2,1.05,0),r.add(ne)}if(t.bar){let ne=new se(new Yn(.4,.035,8,20,Math.PI),_e.trim);ne.rotation.y=Math.PI/2,ne.position.set(h+.2,.55,0),ne.scale.set(1,1,1.8),r.add(ne)}let ut=Math.max(...Q.map(ne=>ne[1])),mt=[Math.min(Q[1][0],Q[2][0]),Math.max(Q[1][0],Q[2][0])];if(t.rack){let ne=mt[1]-mt[0]-.3,Be=(mt[0]+mt[1])/2-.05;[1,-1].forEach(T=>{let j=new se(new qe(ne,.05,.05),_e.trim);j.position.set(Be,ut+.18,T*(a/2-.2)),r.add(j)});for(let T=0;T<5;T++){let j=new se(new qe(.04,.04,a-.4),_e.trim);j.position.set(Be-ne/2+T*ne/4,ut+.18,0),r.add(j)}for(let T=0;T<4;T++){let j=new se(new qe(.05,.18,.05),_e.trim);j.position.set(Be+(T<2?-1:1)*ne*.45,ut+.09,(T%2?1:-1)*(a/2-.2)),r.add(j)}let Fe=new se(new qe(.36,.26,.16),_e.can);Fe.position.set(Be-ne*.3,ut+.33,.45),r.add(Fe);let ke=Fe.clone();ke.position.z=.25,r.add(ke);let P=new se(new qe(.7,.22,.6),_e.canvas);P.position.set(Be+ne*.15,ut+.31,-.2),P.castShadow=!0,r.add(P)}if(t.rails&&[1,-1].forEach(ne=>{let Be=new se(new qe(mt[1]-mt[0]-.2,.04,.05),_e.chrome);Be.position.set((mt[0]+mt[1])/2,ut+.1,ne*(a/2-.2)),r.add(Be)}),t.bed){let Fe=1.7200000000000002,ke=1.22,P=new se(new qe(Fe,.04,a-.2),_e.black);P.position.set((-.98+-2.7)/2,.95,0),r.add(P),[1,-1].forEach(Me=>{let Ee=new se(new qe(Fe,.42,.05),n);Ee.position.set((-.98+-2.7)/2,ke+.2,Me*(a/2-.03)),Ee.castShadow=!0,r.add(Ee);let re=new se(new qe(Fe,.03,.09),_e.black);re.position.set((-.98+-2.7)/2,ke+.42,Me*(a/2-.03)),r.add(re)});let T=new se(new qe(.05,.42,a-.06),n);T.position.set(-2.7+.02,ke+.2,0),r.add(T);let j=new se(new qe(.05,.42,a-.06),n);j.position.set(-.98-.02,ke+.2,0),r.add(j);let fe=new se(new qe(.36,.3,.18),_e.can);fe.position.set(-1.3,1.12,.5),r.add(fe);let he=Ef(o*.95,.26);he.rotation.x=Math.PI/2,he.position.set(-2.1,1.12,-.3),r.add(he)}let W=t.wx[1]-t.wx[0]-2*t.ar-.1;[1,-1].forEach(ne=>{let Be=new se(new qe(W,.06,.2),_e.trim);Be.position.set((t.wx[0]+t.wx[1])/2,.46,ne*(a/2+.02)),Be.castShadow=!0,r.add(Be),(t.bed?[-.12,-.9]:[-.37,-1.34]).concat([Q[0][0]-.02]).forEach(ke=>{let P=new se(new qe(.012,.72,.01),_e.black);P.position.set(ke,.9,ne*(a/2-.045+.05)),r.add(P)}),t.win.forEach(ke=>{let P=ke.map(fe=>fe[0]),T=ke.map(fe=>fe[1]),j=new se(new qe(Math.max(...P)-Math.min(...P)+.06,.035,.012),_e.black);j.position.set((Math.max(...P)+Math.min(...P))/2,Math.min(...T)-.02,ne*(H+.004)),r.add(j)})}),t.wx.forEach(ne=>{let Be=new se(new $e(t.ar-.01,t.ar-.01,a-.14,20,1,!0,-Math.PI/2,Math.PI).rotateX(Math.PI/2).rotateZ(0),new ue({color:789516,roughness:1,side:tn}));Be.position.set(ne,o+.02,0),Be.rotation.z=Math.PI/2,r.add(Be)});let Jt=new ue({map:CE(),roughness:.4}),dt=new se(new qe(.02,.15,.5),[Jt,Jt,_e.black,_e.black,_e.black,_e.black]);dt.position.set(h+.18,.62,0),r.add(dt);let Ft=dt.clone();Ft.position.set(u-.16,.82,0),r.add(Ft)}let d=new Je;d.visible=!1;let f=new Pt(9.6,5.2,72,42).rotateX(-Math.PI/2),p=f.attributes.position,b=f.attributes.uv,g=(N,G)=>Math.exp(-(N*N+G*G));for(let N=0;N<p.count;N++){let G=p.getX(N)-.4,H=p.getZ(N),Q=Yt(G*1.7+t.W*9,H*1.7+4,3),Y=-.3+g(G/2.6,H/1)*.2+g((G-h-.15)/.55,H/1.15)*.42;for(let L of t.wx)for(let k of[-1,1])Y+=g((G-L-.1)/.85,(H-k*(a/2+.16))/.5)*.56;for(let L of[-1,1])Y+=g((G-t.wx[0]+1.75)/.95,(H-L*(a/2+.02))/.55)*.78-g((G-t.wx[0]+.62)/.4,(H-L*(a/2-.15))/.3)*.34;p.setXYZ(N,G,Y*(.72+Q*.62)-(Y>0?0:.06),H),b.setXY(N,G/1900,H/1900)}{let N=new Float32Array(p.count*4);for(let G=0;G<p.count;G++)N.set([1,1,1,bt(-.16,.1,p.getY(G))*bt(2.6,2.1,Math.abs(p.getZ(G)))],G*4);f.setAttribute("color",new Ot(N,4))}f.computeVertexNormals();let m=new se(f,PE());m.receiveShadow=m.castShadow=!0,d.add(m);let x=new Je,_=IE();x.visible=!1,[-1,1].forEach(N=>{let G=new se(new qe(1.9,.05,.42),_);G.position.set(t.wx[0]+1.2,.1,N*(a/2+.02)),G.rotation.z=.07,G.castShadow=!0,x.add(G)});let y=new ue({color:8016432,roughness:.8}),E=new Je,M=new se(new $e(.025,.028,1.25,8),y),v=new se(new $e(.022,.022,.24,8).rotateX(Math.PI/2),y),S=new se(new qe(.05,.42,.3),_e.trim);M.position.y=.85,v.position.y=1.48,S.position.y=.12,E.add(M,v,S),E.children.forEach(N=>{N.castShadow=!0}),E.position.set(t.wx[0]-.3,.05,a/2+1.05),E.rotation.set(.22,.4,-.16),x.add(E),d.add(x);let D=new Qt({map:gE(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});t.wx.forEach((N,G)=>[1,-1].forEach(H=>{let Q=new se(new Pt(G?1.6:2.6,1.1).rotateX(-Math.PI/2),D);Q.position.set(N-(G?0:.5),.02,H*(a/2-.12)),Q.name="dig",d.add(Q)})),s.add(d);let C=new se(new qi(new ai([new I(h+.2,.62,0),new I(h+4,.55,0),new I(h+8.5,.62,0)]),24,.05,6),new ue({color:15901467,roughness:.7})),A=new se(new Yn(.38,.14,8,20),_e.tire);A.position.set(h+8.7,.5,0),A.rotation.x=Math.PI/2-.3;let F=new Je;F.add(C,A),F.visible=!1,s.add(F);let q=[];l||t.wx.forEach(N=>[1,-1].forEach(G=>{let H=Ef(o,.3);H.position.set(N,o,G*(a/2-.12)),G<0&&(H.rotation.y=Math.PI),s.add(H),q.push(H)}));let O=new se(new Pt(5.2,2.4).rotateX(-Math.PI/2),new Qt({map:LE(),transparent:!0,depthWrite:!1,opacity:.55}));O.position.y=.03,O.renderOrder=1,s.add(O);{Hh||(Hh=new Er().load("enjad-cars/ao.png"),Hh.colorSpace=rt,og=new Qt({map:Hh,transparent:!0,opacity:.8,depthWrite:!1,color:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));let N=new se(new Pt(a*1.9,(h-u)*1.16),og);N.rotation.x=-Math.PI/2,N.rotation.z=Math.PI/2,N.position.y=.04,N.renderOrder=3,s.add(N)}return s.userData={body:r,wheels:q,heads:c,M:t,front:h,rear:u,mounds:d,ropeG:F,berm:m,kit:x},s}var pc;function CE(){if(pc)return pc;let i=Et(256,80,(e,t,n)=>{e.fillStyle="#f4f4f0",e.fillRect(0,0,t,n),e.strokeStyle="#222",e.lineWidth=6,e.strokeRect(3,3,t-6,n-6),e.fillStyle="#1a1a1a",e.font="900 40px Tahoma,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u0664\u0665\u0666\u0667  \u0646 \u062C \u062F",t/2,n/2+2)});return pc=new ft(i),pc.colorSpace=rt,pc}var hg;function PE(){return hg||(hg=new ue({color:14196840,vertexColors:!0,transparent:!0,roughness:1,normalMap:ka(),normalScale:new ae(.5,.5),envMapIntensity:.22}))}var Sf;function IE(){if(Sf)return Sf;let i=Et(256,64,(t,n,s)=>{t.fillStyle="#d9641c",t.fillRect(0,0,n,s),t.fillStyle="#7c3208";for(let r=14;r<n;r+=22)for(let a=12;a<s;a+=20)t.beginPath(),t.arc(r,a,6,0,7),t.fill();t.fillStyle="rgba(205,140,80,.4)";for(let r=0;r<70;r++)t.fillRect(Math.random()*n,Math.random()*s,12,3)}),e=new ft(i);return e.colorSpace=rt,Sf=new ue({map:e,roughness:.7,envMapIntensity:.3})}var Tf;function LE(){if(Tf)return Tf;let i=Et(128,64,e=>{let t=e.createRadialGradient(64,32,4,64,32,62);t.addColorStop(0,"rgba(0,0,0,.8)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.save(),e.scale(1,.5),e.fillRect(0,0,128,128),e.restore(),e.fillStyle=t,e.fillRect(0,0,128,64)});return Tf=new ft(i)}var DE=12,Pf=gc.getLength(),NE=[-9,9,-22,22,-35,35,-48,48],FE=i=>NE[i%8]+(i>=8?4.5*(i%2?1:-1):0),bg=i=>5*Math.sin(i*18.8+.6);function xg(i,e){let t=bt(0,.05,e)*bt(1,.93,e);return FE(i)*(.3+.7*t)+(bg(e)+3.6*Math.sin(e*(44+i%8*5.3)+i*2.1)+1.3*Math.sin(e*(105+i%8*7)+i*4.3))*t}function Vh(i,e,t){e=Math.min(1,Math.max(0,e));let n=gc.getPointAt(e),s=gc.getTangentAt(e),r=xg(i,e)+(t||0);return{x:n.x-s.z*r,z:n.z+s.x*r}}var Wh=new Map;for(let i=0;i<8;i++)for(let e=0;e<=420;e++){let t=Vh(i,e/420),n=Math.floor(t.x/10)+","+Math.floor(t.z/10);Wh.has(n)||Wh.set(n,[]),Wh.get(n).push(t)}function UE(i,e){let t=Math.floor(i/10),n=Math.floor(e/10),s=99;for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)(Wh.get(t+r+","+(n+a))||[]).forEach(o=>{s=Math.min(s,Math.hypot(o.x-i,o.z-e))});return s}var R=null;function Nf(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t&&t.appendChild(n),n}var Cs=1e3,Gh=.45,qh=[[-.52,0,0],[-.36,.075,.75],[-.25,.06,1],[-.17,.012,1],[0,.004,1],[.17,.012,1],[.25,.06,1],[.36,.075,.75],[.52,0,0]],Ps=qh.length,wf;function OE(){if(wf)return wf;let i=128,e=512,t=new Float32Array(i*e),n=new Float32Array(i*e),s=(c,h,u)=>Yt(c*u,Math.cos(h/e*6.2832)*u*e/6.2832+40,3)*.5+Yt(c*u+9,Math.sin(h/e*6.2832)*u*e/6.2832+80,3)*.5;for(let c=0;c<e;c++)for(let h=0;h<i;h++){let u=(h+.5)/i*2-1,d=s(h,c,.06),f=s(h,c,.3),p=Math.abs(u)+(d-.5)*.22,b=bt(.46,.3,p),g=bt(.3,.44,p)*bt(.66,.5,p),m=(c/e*26+Math.abs(u)*2.2)%1,x=bt(.12,.3,m)*bt(.92,.74,m)*b*bt(.38,.6,d+.06);t[c*i+h]=x*.5+f*(.35+g*1.5)+g*.5,n[c*i+h]=1-b*(.2+x*.05)-g*(f<.5?.1:-.05)+(f-.5)*.16}let r=(c,h)=>{let u=Et(i,e,f=>{let p=f.createImageData(i,e);for(let b=0;b<e;b++)for(let g=0;g<i;g++)c(g,b,p.data,(b*i+g)*4);f.putImageData(p,0,0)}),d=new ft(u);return h&&(d.colorSpace=rt),d.wrapT=an,d.anisotropy=8,d},a=(c,h)=>t[(h+e)%e*i+Math.min(i-1,Math.max(0,c))],o=r((c,h,u,d)=>{let f=Math.min(255,Math.max(0,n[h*i+c]*232)),p=Math.abs((c+.5)/i*2-1);u[d]=f,u[d+1]=f*.985,u[d+2]=f*.96,u[d+3]=255*bt(1,.62,p+(s(c,h,.1)-.5)*.7)},!0),l=r((c,h,u,d)=>{let f=(a(c-1,h)-a(c+1,h))*1.5,p=(a(c,h-1)-a(c,h+1))*-1.5,b=Math.hypot(f,p,1);u[d]=(f/b*.5+.5)*255,u[d+1]=(p/b*.5+.5)*255,u[d+2]=(1/b*.5+.5)*255,u[d+3]=255});return wf=new ue({map:o,normalMap:l,normalScale:new ae(.9,.9),vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})}var mc=null,qa=[1,1,1];function kE(i,e){let t=jh(Ei,i),n=jh(is,e),s=Ei.length;if(t<0||n<0)return qa;let r=(i-Ei[t])/(Ei[t+1]-Ei[t]),a=(e-is[n])/(is[n+1]-is[n]),o=(n*s+t)*3,l=o+s*3;for(let c=0;c<3;c++)qa[c]=(mc[o+c]*(1-r)+mc[o+3+c]*r)*(1-a)+(mc[l+c]*(1-r)+mc[l+3+c]*r)*a;return qa}function ug(i){let e=Cs*Ps*2,t=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e*2),r=new Float32Array(e*4),a=[];for(let _=0;_<Cs;_++)for(let y=0;y<2;y++)for(let E=0;E<Ps-1;E++){let M=(_*2+y)*Ps+E,v=((_+1)%Cs*2+y)*Ps+E;a.push(M,M+1,v,M+1,v+1,v)}let o=new Tt,l=(_,y,E)=>{let M=new Ot(y,E);return M.setUsage(hd),o.setAttribute(_,M),M},c=[l("position",t,3),l("normal",n,3),l("uv",s,2),l("color",r,4)];o.setIndex(a);let h=new se(o,OE());h.frustumCulled=!1,h.receiveShadow=!0,h.visible=!1,i.add(h);let u=0,d=0,f=0,p=0,b=!1,g=0,m=(_,y,E,M,v,S,D)=>{_=(_+Cs)%Cs;let C=-v,A=M;kE(y,E);let F=qa[0],q=qa[1],O=qa[2],N=.5,G=(Nt(y-N,E)-Nt(y+N,E))/(2*N),H=(Nt(y,E-N)-Nt(y,E+N))/(2*N);for(let Q=0;Q<2;Q++)for(let Y=0;Y<Ps;Y++){let L=(_*2+Q)*Ps+Y,k=qh[Y],K=(Q?D:-D)+k[0],Z=y+C*K,z=E+A*K,te=qh[Math.max(0,Y-1)],de=qh[Math.min(Ps-1,Y+1)],pe=(te[1]-de[1])/(de[0]-te[0])*.9,ge=G+C*pe,Oe=H+A*pe,at=Math.hypot(ge,1,Oe);t[L*3]=Z,t[L*3+1]=Nt(Z,z)+.03+k[1],t[L*3+2]=z,n[L*3]=ge/at,n[L*3+1]=1/at,n[L*3+2]=Oe/at,s[L*2]=(k[0]/.52+1)/2,s[L*2+1]=d/2.6,r[L*4]=F,r[L*4+1]=q,r[L*4+2]=O,r[L*4+3]=S*k[2]}},x=(_,y)=>{_=(_+Cs)%Cs;for(let E=_*2*Ps;E<(_+1)*2*Ps;E++)r[E*4+3]*=y};return{m:h,reset(){r.fill(0),b=!1,h.visible=!1,c[3].needsUpdate=!0},lift(){b&&(g&&[0,.25,.5,.75].forEach((_,y)=>x(u-1-y,_)),b=!1,c[3].needsUpdate=!0)},step(_,y,E){b||(f=_,p=y);let M=Math.hypot(_-f,y-p),v=Math.min(12,Math.floor(M/Gh));if(!b){b=!0,g=0;return}if(!v)return;let S=(_-f)/M,D=(y-p)/M;g||(m(u,f,p,S,D,0,E),u=(u+1)%Cs);for(let C=1;C<=v;C++){g++,d+=Gh,f+=S*Gh,p+=D*Gh,m(u,f,p,S,D,Math.min(1,g/5),E);for(let A=1;A<40;A++)x(u+A+2,.93);u=(u+1)%Cs}m(u,f,p,S,D,0,E),x(u+1,0),h.visible=!0,c.forEach(C=>{C.needsUpdate=!0})}}}function BE(i){let n=new Pt(1900,1900,360,360);n.rotateX(-Math.PI/2);{let L=n.attributes.position,k=n.attributes.uv,K=(Z,z)=>Z*(z+(1-z)*Z*Z*Z*Z);for(let Z=0;Z<L.count;Z++){let z=K(L.getX(Z)/1900*2,.5)*1900/2,te=K(L.getZ(Z)/1900*2,.36)*1900/2;L.setX(Z,z),L.setZ(Z,te),k.setXY(Z,z/1900,te/1900)}}let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Ce(12874812),o=new Ce(14917468),l=new Ce(10245161),c=new Ce;for(let L=0;L<s.count;L++){let k=s.getX(L),K=s.getZ(L);s.setY(L,Cf(k,K))}{Ei=new Float64Array(361),is=new Float64Array(361),Br=new Float32Array(361*361);for(let k=0;k<361;k++)Ei[k]=s.getX(k),is[k]=s.getZ(k*361);for(let k=0;k<361*361;k++)Br[k]=s.getY(k)}n.computeVertexNormals();let h=n.attributes.normal;for(let L=0;L<s.count;L++){let k=s.getX(L),K=s.getZ(L),Z=s.getY(L),z=h.getY(L);c.copy(a).lerp(o,bt(-2,14,Z)*.7).lerp(l,bt(.985,.9,z)*.55);let te=.93+Yt(k*.05,K*.05,2)*.14;c.multiplyScalar(te),r[L*3]=c.r,r[L*3+1]=c.g,r[L*3+2]=c.b}n.setAttribute("color",new Ot(r,3)),mc=r;let u=ka(),d=new se(n,new ue({vertexColors:!0,roughness:.97,metalness:0,normalMap:u,normalScale:new ae(.85,.85),envMapIntensity:.45})),f={uT:{value:0},uWind:{value:1},uGl:{value:1}};Ah(d.material,f),d.receiveShadow=!0,d.castShadow=!0,i.add(d);let p=new ue({color:11893066,roughness:1,envMapIntensity:.25}),b=(L,k)=>{let K=new vr(L,k);return K.deleteAttribute("normal"),K.deleteAttribute("uv"),Nd(K)};for(let L=0;L<16;L++){let k=L/16*Math.PI*2+Ne(L,3)*.3,K=820+Ne(L,7)*160,Z=40+Ne(L,9)*90,z=b(1,12),te=z.attributes.position;for(let pe=0;pe<te.count;pe++){let ge=te.getX(pe),Oe=te.getY(pe),at=te.getZ(pe),Te=.75+Yt(ge*2+L,at*2,4)*.6;te.setXYZ(pe,ge*Te,Math.max(-.2,Oe)*Te*(.6+Ne(L,1)*.5),at*Te)}z.computeVertexNormals();let de=new se(z,p);de.scale.set(Z*(1.4+Ne(L,4)),Z,Z),de.position.set(Math.cos(k)*K,Nt(Math.cos(k)*K*.9,Math.sin(k)*K*.9)-6,Math.sin(k)*K),i.add(de)}let g=new We,m=new Kt,x=new I,_=new I(0,1,0),y=(L,k,K,Z)=>{let z=new Gn(L,k,K),te=0;return Z((de,pe,ge,Oe,at,Te,Qe)=>te>=K?!1:(x.set(Oe,at,Te),m.setFromAxisAngle(_,Qe),g.compose(E.set(de,pe,ge),m,x),z.setMatrixAt(te++,g),!0)),z.count=te,z.castShadow=z.receiveShadow=!0,z.frustumCulled=!1,i.add(z),z},E=new I,M=(L,k,K)=>UE(L,k)>K&&Math.hypot(L-nr.x,k-nr.z)>36&&Math.hypot(L-ir.x,k-ir.z)>40,v=[];for(let L=0;L<16;L++){let k=new Nn(.045,.7+Ne(L,1)*.6,3);k.translate(0,.4,0),k.rotateZ((Ne(L,2)-.5)*1.5),k.rotateY(L*2.4),k.translate((Ne(L,3)-.5)*.35,0,(Ne(L,4)-.5)*.35),v.push(k)}y(An(v),new ue({color:10129228,roughness:1}),700,L=>{for(let k=0;k<5e3;k++){let K=k%2,Z=Math.floor(Ne(k,21)*rn),z=(K?6.5+Ne(k,22)*34:0)*(Ne(k,23)>.5?1:-1),te=K?dn[Z].x-wn[Z].z*z:(Ne(k,11)-.5)*1300,de=K?dn[Z].z+wn[Z].x*z:(Ne(k,12)-.5)*1300;if(!M(te,de,1.8))continue;let pe=.45+Ne(k,13)*.6;if(!L(te,Nt(te,de)-.04,de,pe,pe,pe,Ne(k,14)*6))break}});let S=[],D=[];[[0,0,0],[.5,.7,.5],[-.55,.5,2.6]].forEach(([L,k,K],Z)=>{let z=new $e(.07,.17,3.1,6);z.translate(0,1.5,0),z.rotateZ(Z?.42:.08),z.rotateY(K),S.push(z)}),[[0,3.3,0,2.3],[1.5,3,.9,1.6],[-1.4,3.05,-.7,1.7],[.3,3.7,-1,1.4]].forEach(([L,k,K,Z],z)=>{let te=new vr(1,2),de=te.attributes.position;for(let pe=0;pe<de.count;pe++){let ge=de.getX(pe),Oe=de.getY(pe),at=de.getZ(pe),Te=.82+Yt(ge*3+z*5,at*3+Oe*2,3)*.42;de.setXYZ(pe,ge*Te*Z+L,Oe*Te*Z*.26+k,at*Te*Z+K)}te.computeVertexNormals(),D.push(te)});let C=[];for(let L=0;C.length<80&&L<3e3;L++){let k=L%3,K=Math.floor(Ne(L,31)*rn),Z=(24+Ne(L,32)*50)*(Ne(L,33)>.5?1:-1),z=k?dn[K].x-wn[K].z*Z:(Ne(L,34)-.5)*900,te=k?dn[K].z+wn[K].x*Z:(Ne(L,35)-.5)*900;M(z,te,6.5)&&!C.some(de=>Math.hypot(de[0]-z,de[1]-te)<14)&&C.push([z,te,.85+Ne(L,36)*.8,Ne(L,37)*6])}let A=L=>C.forEach(([k,K,Z,z])=>L(k,Nt(k,K)-.1,K,Z,Z,Z,z));y(An(S),new ue({color:5914672,roughness:1}),80,A),y(An(D),new ue({color:6713658,roughness:1,flatShading:!0}),80,A);let F=[];for(let L=0;L<46;L++){let k=new Nn(.035,.55+Ne(L,71)*.5,3),K=Ne(L,72)*1.25;k.translate(0,.3,0),k.rotateZ(K),k.rotateY(L*2.4),F.push(k)}y(An(F),new ue({color:8223298,roughness:1}),420,L=>{for(let k=0;k<2600;k++){let K=Math.floor(Ne(k,73)*rn),Z=(Ne(k,74)-.5)*190,z=dn[K].x-wn[K].z*Z,te=dn[K].z+wn[K].x*Z;if(!M(z,te,2.6))continue;let de=.8+Ne(k,75)*1.3;if(!L(z,Nt(z,te)-.05,te,de,de*.85,de,Ne(k,76)*6))break}});let q=b(1,4),O=q.attributes.position;for(let L=0;L<O.count;L++){let k=O.getX(L),K=O.getY(L),Z=O.getZ(L),z=.7+Yt(k*1.7+4,Z*1.7+K*1.3,4)*.7;O.setXYZ(L,k*z,K*z*.7,Z*z)}q.computeVertexNormals();let N=new ue({color:10252106,roughness:1,envMapIntensity:.3});y(q,N,260,L=>{for(let k=0;k<1500;k++){let K=Math.floor(k/5),Z=Math.floor(Ne(K,51)*rn),z=(13+Ne(K,52)*45)*(Ne(K,53)>.5?1:-1),te=dn[Z].x-wn[Z].z*z+(Ne(k,54)-.5)*5,de=dn[Z].z+wn[Z].x*z+(Ne(k,55)-.5)*5;if(!M(te,de,4.5))continue;let pe=.25+Math.pow(Ne(k,56),3)*1.7;if(!L(te,Nt(te,de)+pe*.1,de,pe*1.3,pe,pe,Ne(k,57)*6))break}});let G=new Pt(70,70,48,48);G.rotateX(-Math.PI/2);let H=G.attributes.position;for(let L=0;L<H.count;L++){let k=H.getX(L)+nr.x,K=H.getZ(L)+nr.z;H.setY(L,Nt(k,K)+.06),H.setX(L,k),H.setZ(L,K)}G.computeVertexNormals();let Q=new se(G,new ue({map:mE(),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-3}));Q.receiveShadow=!0,i.add(Q);let Y=[];for(let L=0;L<rn;L+=9)for(let k=-110;k<=110;k+=11){let K=dn[L].x-wn[L].z*k+(Ne(L,k)-.5)*8,Z=dn[L].z+wn[L].x*k,z=Nt(K,Z);z-(Nt(K+St[0]*7,Z+St[1]*7)+Nt(K-St[0]*7,Z-St[1]*7))/2>1.5&&Y.push(new I(K,z,Z))}return{terrain:d,SU:f,crests:Y}}function HE(i,e,t){let n=new Je;i.add(n);let s=new ue({color:5979428,roughness:.95}),r=new ue({color:9067056,roughness:.9}),a=new ue({color:16765562,emissive:16754746,emissiveIntensity:1.4}),o=t?new ue({map:$s("\u061F","#1b1a4b",256,256,150),roughness:.8}):r,l=(c,h,u,d,f)=>{let p=new se(c,h);return p.position.set(u,d,f),p.castShadow=p.receiveShadow=!0,p};for(let c=50;c<e;c+=50){let h=Math.round(c/e*rn),u=dn[h],d=wn[h],f=bg(h/rn),p=u.x-d.z*f,b=u.z+d.x*f,g=new Je;g.position.set(p,Nt(p,b),b),g.lookAt(p-d.x*20,g.position.y,b-d.z*20),[-1.5,1.5].forEach(y=>g.add(l(new $e(.08,.1,3.5,8),s,y,1.75,0)));let m=new ue({color:11579568,map:$s(Eg(c)+" \u0643\u0644\u0645","#b5331d",512,256,120),roughness:.8});g.add(l(new qe(3.2,1.6,.08),[s,s,s,s,m,m],0,2.7,0));let x=l(new qe(1,1,1),o,.75,.5,1.1),_=l(new qe(.75,.6,.7),r,-.45,.3,1);x.rotation.y=.3,_.rotation.y=-.4,g.add(x,_,l(new $e(.13,.16,.36,8),a,-.45,.78,1)),n.add(g)}return n}var Rf;function Ff(){if(Rf)return Rf;let i=new ft(Et(512,256,(e,t,n)=>{e.fillStyle="#8c1f24",e.fillRect(0,0,t,n);for(let s=0;s<4;s++)hn(e,0,14+s*64,t,34,s%2?"#8c1f24":"#f4e6cf")}));return i.colorSpace=rt,i.anisotropy=8,Rf={wool:new ue({color:2761504,roughness:1,side:Ht}),wood:new ue({color:7031338,roughness:.9}),lampM:new ue({color:16765562,emissive:16754746,emissiveIntensity:1.6}),ropeM:new ue({color:14272936,roughness:1}),rug:new ue({map:i,roughness:1})}}function If(i){let e=Ff(),t=new Je,n=new ue({map:rc(Math.round(i/3)),roughness:1,side:Ht}),s=new ue({map:rc(2),roughness:1,side:Ht}),r=Math.round(i/4.6),a=(c,h,u,d,f,p)=>{let b=new se(c,h);return b.position.set(u,d,f),b.castShadow=!!p,t.add(b),b},o=new Pt(i+.8,7.4,i*2,14),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c)/3.7,d=Math.abs(Math.cos(h/i*Math.PI*r));l.setZ(c,2.35+(1-Math.pow(Math.abs(u),1.4))*(1+d*.55)-.12*Math.abs(u))}o.computeVertexNormals(),o.rotateX(-Math.PI/2),a(o,e.wool,0,0,0,1).receiveShadow=!0,a(new Pt(i,2.4),n,0,1.2,-3.4,1),[-1,1].forEach(c=>a(new Pt(6.8,2.4).rotateY(Math.PI/2),s,c*i/2,1.2,0,1));for(let c=0;c<=r;c++){let h=-i/2+c*i/r;a(new $e(.06,.07,2.4,6),e.wood,h,1.2,3.5,1),a(new $e(.018,.018,4,4),e.ropeM,h,1.15,5).rotation.x=-.94,c<r&&a(new $e(.12,.15,.32,8),e.lampM,h+i/r/2,2.1,2.6)}a(new Pt(i-1,5.4).rotateX(-Math.PI/2),e.rug,0,.06,0).receiveShadow=!0;for(let c=0;c<r*2;c++)a(new qe(1.5,.45,.7),new ue({color:c%2?1776203:13124395,roughness:1}),-i/2+(c+.5)*i/r/2,.3,-2.6);return t}function yg(){let i=new Je,e=[];for(let n=0;n<5;n++){let s=new se(new $e(.08,.1,1.3,6),new ue({color:3810322}));s.rotation.z=Math.PI/2,s.rotation.y=n*Math.PI/5,s.position.y=.1,i.add(s)}for(let n=0;n<3;n++){let s=new se(new Nn(.28-n*.06,.9-n*.2,8),new Qt({color:[16742938,16756768,16769674][n],transparent:!0,opacity:.9,blending:mi,depthWrite:!1}));s.position.y=.5,i.add(s),e.push(s)}let t=new Zn(16747050,0,30,1.6);return t.position.y=1.4,i.add(t),{fire:i,flames:e,light:t}}function vf(i){let e=Ff(),t=new ue({color:5909512,emissive:16748324,emissiveIntensity:1.5});i.fog=new go(1644340,22,95),_g(i).visible=!0;let n=vg(i);n.s.visible=n.moon.visible=!0,n.moon.position.set(-3e3,620,-300),n.moon.scale.set(420,420,1);let s=new Pt(190,190,150,150).rotateX(-Math.PI/2),r=s.attributes.position;for(let b=0;b<r.count;b++){let g=r.getX(b),m=r.getZ(b),x=Math.hypot(g,m),_=g*.6+m*.8,y=_*.035+Yt(g*.02+4,m*.02,3)*2.4,E=y-Math.floor(y),M=E<.7?bt(0,.7,E):1-bt(.7,1,E);r.setY(b,bt(17,46,x)*(M*7+1.5)+Yt(g*.3,m*.3,2)*.22*bt(4,7,x)-.1)}s.computeVertexNormals();let a=s.attributes.uv;for(let b=0;b<a.count;b++)a.setXY(b,a.getX(b)*22,a.getY(b)*22);let o=ka().clone();o.wrapS=o.wrapT=an,o.repeat.set(1,1),o.needsUpdate=!0;let l=new se(s,new ue({color:6964527,roughness:1,normalMap:o,normalScale:new ae(.8,.8),envMapIntensity:.1}));l.receiveShadow=!0,i.add(l);let c=new ft(Et(1024,1024,(b,g)=>{let m=g/2;b.translate(m,m);let x=(y,E)=>{b.beginPath(),b.arc(0,0,y*m,0,7),b.fillStyle=E,b.fill()},_=(y,E,M,v)=>{b.fillStyle=v;for(let S=0;S<M;S++){b.save(),b.rotate(S/M*Math.PI*2);let D=Math.PI*y*m/M;b.beginPath(),b.moveTo(-D,-y*m),b.lineTo(D,-y*m),b.lineTo(0,-(y+E)*m),b.fill(),b.restore()}};x(1,"#f4e6cf"),_(.945,.05,72,"#1b1a4b"),x(.95,"#8c1f24"),_(.87,.055,60,"#f4e6cf"),x(.872,"#1b1a4b"),x(.85,"#f2a93b"),x(.835,"#8c1f24"),_(.66,.11,40,"#f4e6cf"),_(.66,.07,40,"#1b1a4b"),x(.662,"#f4e6cf"),x(.645,"#c8432b"),x(.6,"#7a1a20"),_(.42,.1,28,"#f2a93b"),x(.422,"#1b1a4b"),x(.4,"#7a1a20")}));c.colorSpace=rt,c.anisotropy=8;let h=new se(new $e(4.3,4.35,.1,72),[new ue({color:16049871,roughness:1}),new ue({map:c,roughness:1,envMapIntensity:.25}),e.wool]);h.position.y=.07,h.receiveShadow=!0,i.add(h);let u=If(16);u.position.set(-13.5,0,-6.5),u.rotation.y=1.02;let d=If(11);d.position.set(-4,0,-19),d.rotation.y=.35,i.add(u,d);let f=(b,g,m,x,_)=>{let y=new Zn(16752714,x,_,1.7);return y.position.set(b,g,m),i.add(y),y};f(-12.4,2.4,-5.8,34,17),f(-4,2.4,-17.6,26,15);let p=yg();return p.fire.position.set(-8.2,0,3.4),p.light.intensity=30,i.add(p.fire),[.05,1.15,2.2,3.1,4.15,5.2].forEach(b=>{let g=Math.cos(b)*5,m=Math.sin(b)*5,x=new se(new $e(.11,.14,.3,10),t);x.position.set(g,.24,m);let _=new se(new Nn(.15,.13,10),e.wood);_.position.set(g,.46,m),i.add(x,_)}),p}function zE(i){let e=new Je,t=Af,n=Xa[rn],s=wn[rn];e.position.set(t.x+s.x*22,n,t.z+s.z*22),e.rotation.y=Math.atan2(-s.z,s.x);let{wood:r,lampM:a}=Ff(),o=(m,x,_,y)=>{let E=If(m);E.position.set(x,0,_),E.rotation.y=y,e.add(E)};o(16,-3,-15,0),o(11,14,-8,-1.1),o(11,13,10,-2.1),[-7.4,7.4].forEach(m=>{let x=new se(new $e(.16,.22,7.4,10),r);x.position.set(-14,3.7,m),x.castShadow=!0,e.add(x);let _=new se(new $e(.22,.28,.6,8),a);_.position.set(-14,4.6,m*.93),e.add(_)});let l=new ue({color:11053224,map:$s("\u0646\u0642\u0637\u0629 \u0627\u0644\u0646\u062C\u0627\u0629","#b5331d",1536,192,112),roughness:.8}),c=new se(new qe(.16,1.9,14.8),[l,l,r,r,r,r]);c.position.set(-14,6.3,0),c.castShadow=!0,e.add(c);let h=new se(new $e(.08,.1,11,10),_e.chrome);h.position.set(4,5.5,-10),e.add(h);let u=new Pt(3.2,2,16,8);u.translate(1.6,0,0);let d=new se(u,new ue({color:13124395,roughness:.8,side:Ht}));d.position.set(4.08,9.8,-10),d.castShadow=!0,e.add(d);let{fire:f,flames:p,light:b}=yg();f.position.set(2,0,-3),e.add(f);let g=new ue({color:9071166,roughness:.9});return[[-2,-6],[-3,-5.6],[-2.4,-6.4]].forEach((m,x)=>{let _=new se(new qe(1,.7,.8),g);_.position.set(m[0],.35+(x===2?.7:0),m[1]),_.rotation.y=x*.4,_.castShadow=!0,e.add(_)}),i.add(e),{flag:d,flames:p,fireLight:b,grp:e}}function ui(i,e,t,n,s){let r=e||900,a=new Tt,o=new Float32Array(r*3),l=new Float32Array(r);a.setAttribute("position",new Ot(o,3)),a.setAttribute("alpha",new Ot(l,1));let c=new Mn({transparent:!0,depthWrite:!1,uniforms:{map:{value:Ch()},color:{value:new Ce(n||14263146)},scale:{value:t||150},op:{value:s||.75}},vertexShader:"attribute float alpha;varying float va;uniform float scale;void main(){va=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=scale*(.35+ (1.-alpha)*.9)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform sampler2D map;uniform vec3 color;uniform float op;varying float va;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(color,t.a*va*op);}"}),h=new Ws(a,c);h.frustumCulled=!1,i.add(h);let u=[];for(let f=0;f<r;f++)u.push({x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,max:1});let d=0;return{emit(f,p,b,g,m,x,_,y,E){for(let M=0;M<y;M++){let v=u[d=(d+1)%r];v.x=f,v.y=p,v.z=b,v.vx=g+(Math.random()-.5)*_,v.vy=m+Math.random()*_*.6,v.vz=x+(Math.random()-.5)*_,v.life=v.max=E*(.6+Math.random()*.6)}},step(f){for(let p=0;p<r;p++){let b=u[p];b.life>0?(b.life-=f,b.vy-=3.2*f,b.vx*=.985,b.vz*=.985,b.x+=b.vx*f,b.y+=b.vy*f,b.z+=b.vz*f,l[p]=Math.max(0,b.life/b.max)):l[p]=0,o[p*3]=b.x,o[p*3+1]=b.y,o[p*3+2]=b.z}a.attributes.position.needsUpdate=!0,a.attributes.alpha.needsUpdate=!0},mat:c}}function GE(i){let t=new Tt,n=new Float32Array(5e3*6);for(let r=0;r<5e3;r++){let a=(Math.random()-.5)*160,o=Math.random()*70,l=(Math.random()-.5)*160;n.set([a,o,l,a-.25,o-1.3,l],r*6)}t.setAttribute("position",new Ot(n,3));let s=new yr(t,new Gs({color:13621734,transparent:!0,opacity:.45}));return s.visible=!1,s.frustumCulled=!1,i.add(s),{m:s,step(r,a){if(!s.visible)return;s.position.set(a.x,0,a.z);let o=t.attributes.position.array;for(let l=0;l<5e3;l++){let c=l*6;o[c+1]-=46*r,o[c+4]-=46*r,o[c+1]<a.y-30&&(o[c+1]+=70,o[c+4]+=70)}t.attributes.position.needsUpdate=!0}}}function _g(i){let e=new se(new pi(4600,32,20),new Mn({side:tn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;void main(){float h=clamp(normalize(d).y,0.,1.);vec3 c=mix(vec3(.075,.07,.19),vec3(.035,.045,.16),smoothstep(0.,.32,h));c=mix(c,vec3(.01,.013,.06),smoothstep(.25,.9,h));c+=vec3(.12,.06,.05)*exp(-h*16.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));return e.renderOrder=-2,e.visible=!1,i.add(e),e}function VE(i){let e=new se(new pi(4400,32,16,0,Math.PI*2,0,Math.PI/2),new Mn({side:tn,transparent:!0,depthWrite:!1,uniforms:{c:{value:new Ce(16777215)},t:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 c;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.7;a*=.5;}return s;}void main(){vec3 e=normalize(d);vec2 p=e.xz/(e.y+.09);float f=fb(vec2(p.x*.55+t*.004,p.y*1.7)+fb(p*.8)*.9);float a=smoothstep(.46,.8,f)*smoothstep(.03,.16,e.y)*(1.-.45*smoothstep(.4,1.,e.y));gl_FragColor=vec4(c,a*.75);
#include <colorspace_fragment>
}`}));return e.renderOrder=-1,i.add(e),e}var dg;function WE(){return dg||(dg=new ft(Et(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#fff"),n.addColorStop(.5,"#444"),n.addColorStop(1,"#000"),i.fillStyle=n,i.fillRect(0,0,e,t)})))}function vg(i){let t=new Tt,n=new Float32Array(2500*3);for(let a=0;a<2500;a++){let o=Math.random(),l=Math.random()*.48+.02,c=o*Math.PI*2,h=Math.acos(1-l);n.set([Math.sin(h)*Math.cos(c)*4e3,Math.cos(h)*4e3,Math.sin(h)*Math.sin(c)*4e3],a*3)}t.setAttribute("position",new Ot(n,3));let s=new Ws(t,new Vs({color:16777215,size:2.8,sizeAttenuation:!1,transparent:!0,opacity:.9,fog:!1}));s.visible=!1,i.add(s);let r=new yo(new pa({map:(()=>{let a=Et(256,256,o=>{let l=o.createRadialGradient(128,128,30,128,128,128);l.addColorStop(0,"rgba(255,250,230,1)"),l.addColorStop(.28,"rgba(255,248,225,1)"),l.addColorStop(.32,"rgba(200,215,255,.35)"),l.addColorStop(1,"rgba(120,140,220,0)"),o.fillStyle=l,o.fillRect(0,0,256,256),o.fillStyle="rgba(200,195,175,.5)",[[110,110,9],[150,135,6],[125,150,5]].forEach(c=>{o.beginPath(),o.arc(c[0],c[1],c[2],0,7),o.fill()})});return new ft(a)})(),fog:!1,depthWrite:!1}));return r.scale.set(520,520,1),r.position.set(-1500,1300,-2400),r.visible=!1,i.add(r),{s,moon:r}}function qE(i){if(R)return R.host!==i&&(i.appendChild(R.renderer.domElement),i.appendChild(R.labels),R.host=i),R.paused=!1,R;let e=new Ms({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),e.outputColorSpace=rt,e.toneMapping=Zi,e.toneMappingExposure=.62,e.shadowMap.enabled=!0,e.shadowMap.type=Xs,i.appendChild(e.domElement);let t=Nf("div","nj3l",i),n=new zn,s=new jt(48,1,.3,6e3);Kh();let r=new Es;r.scale.setScalar(5e3),n.add(r);let a=r.material.uniforms;a.turbidity.value=6,a.rayleigh.value=1.6,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.86;let o=new Ci(13624319,12618325,.75);n.add(o);let l=new Ki(16773334,3.2);l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:600}),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,n.add(l),n.add(l.target),n.fog=new gr(15324338,.0014);let c=BE(n),h=zE(n);n.traverse(C=>{C.isMesh&&C!==c.terrain&&[].concat(C.material).forEach(A=>{A.isMeshStandardMaterial&&A!==_e.chrome&&(A.envMapIntensity=.3)})});let u=ui(n,1400,230,15118972,.85),d=ui(n,1300,1250,15716258,.5),f=GE(n),p=vg(n),b=_g(n),g=[13124395,15903035,16049871,2062957].map(C=>ui(n,160,260,C,1)),m=new Di(e),x=new zn;x.environment=m.fromScene(new Lr,.04).texture,x.environmentIntensity=.5;let _=vf(x),y=new li(16773340,150,40,.42,.8,1.6);y.position.set(4,11,6),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),x.add(y),y.target.position.set(0,0,0),x.add(y.target);let E=new li(16753226,70,40,.6,.7,1.6);E.position.set(-7,6,-6),x.add(E);let M=new li(9417983,30,40,.7,.8,1.6);M.position.set(-3,5,8),x.add(M),x.add(new Ci(5924016,3810328,.9));let v=new Je;v.position.y=.12,x.add(v),R={host:i,renderer:e,labels:t,scene:n,camera:s,sky:r,su:a,hemi:o,sun:l,world:c,camp:h,parts:u,dust:d,rain:f,stars:p,dome:b,clouds:VE(n),conf:g,spin:ui(n,900,1500,15252870,.2),stormT:0,near:[],nearT:0,pmrem:m,gscene:x,gfire:_,turn:v,cars:[],state:null,env:"",camPos:new I(300,120,380),camLook:new I(0,0,0),t:0,last:performance.now(),signGoal:0,signs:null,gcar:null,gkey:"",moving:-1,moveUntil:0,flash:0,paused:!1};let S=new ResizeObserver(()=>fg());S.observe(i),R.ro=S,fg(),Mg("day");let D=()=>{if(R.raf=requestAnimationFrame(D),R.paused||document.hidden){R.last=performance.now();return}let C=performance.now(),A=Math.min(.1,(C-R.last)/1e3);R.last=C,R.t+=A,ZE(A),JE(A)};return D(),R}function fg(){if(!R)return;let i=R.host.clientWidth||innerWidth,e=R.host.clientHeight||innerHeight;R.renderer.setSize(i,e,!1),R.renderer.domElement.style.width="100%",R.renderer.domElement.style.height="100%",R.camera.clearViewOffset(),R.camera.aspect=i/e,R.camera.updateProjectionMatrix()}function Mg(i){if(R.env===i)return;R.env=i;let{su:e,sun:t,hemi:n,scene:s,renderer:r,sky:a,stars:o}=R,l=32,c=210,h=i.indexOf("day")===0?+(i.charAt(3)||2):-1;if(h>=0&&(i="day"),i==="day"){l=21,e.turbidity.value=1.6,e.rayleigh.value=2.1,e.mieCoefficient.value=.003,t.color.set(16765594),t.intensity=2.5,n.color.set(10273778),n.groundColor.set(10116917),n.intensity=.4,s.fog.color.set(14465420),s.fog.density=9e-4,r.toneMappingExposure=.62,a.visible=!0;let b=[[8,128,2.6,2.6,16762778,2.4,12170470,.6,15316373,.0012],[36,165,1.4,1.9,16771528,2.35,10273778,.45,14468772,8e-4],null,[6,246,4.5,3,16754793,2.6,11115224,.65,14716770,.0013]][h];b&&(l=b[0],c=b[1],e.turbidity.value=b[2],e.rayleigh.value=b[3],t.color.set(b[4]),t.intensity=b[5],n.color.set(b[6]),n.intensity=b[7],s.fog.color.set(b[8]),s.fog.density=b[9])}R.clouds.visible=i==="day",i==="day"&&R.clouds.material.uniforms.c.value.set([16763302,16777215,16773852,16752504][h]),i==="rain"&&(l=25,e.turbidity.value=20,e.rayleigh.value=.2,e.mieCoefficient.value=.05,t.color.set(14081252),t.intensity=1.15,n.color.set(11845836),n.groundColor.set(7232072),n.intensity=.8,s.fog.color.set(9344927),s.fog.density=.0045,r.toneMappingExposure=.45,a.visible=!0),i==="night"&&(l=34,c=40,t.color.set(11847423),t.intensity=2.3,n.color.set(8163286),n.groundColor.set(3816016),n.intensity=1.25,s.fog.color.set(2039872),s.fog.density=.0016,r.toneMappingExposure=1,a.visible=!1);let u=yi.degToRad(90-l),d=yi.degToRad(c),f=new I().setFromSphericalCoords(1,u,d);e.sunPosition.value.copy(f),R.sunDir=f.clone(),s.background=null,R.dome.visible=i==="night",o.s.visible=o.moon.visible=i==="night",R.rain.m.visible=i==="rain";let p=new zn;if(i==="night")p.background=new Ce(2897510);else if(i==="rain")p.background=new Ce(6120813);else{let b=new Es;b.scale.setScalar(1e3),Object.keys(e).forEach(g=>{b.material.uniforms[g]&&(b.material.uniforms[g].value=e[g].value)}),p.add(b)}R.envTex&&R.envTex.dispose(),R.envTex=R.pmrem.fromScene(p,0).texture,s.environment=R.envTex,R.fogB=s.fog.density,R.fogC=s.fog.color.clone(),R.world.SU.uGl.value=i==="day"?.38:i==="night"?.35:0,R.world.SU.uWind.value=i==="rain"?.15:i==="night"?.5:1,R.world.terrain.material.normalScale.setScalar(h===0||h===3?.5:.85),R.camp.fireLight.intensity=i==="night"?26:0,R.world.terrain.material.envMapIntensity=i==="rain"||i==="night"?.3:.22,Object.keys(_e).forEach(b=>{(b.startsWith("p")||b==="glass")&&(_e[b].envMapIntensity=i==="night"?1.2:1.1)}),_e.tail.emissiveIntensity=i==="night"?2.2:.35}function XE(i,e,t){let n=Math.min(.9985,Math.max(.0015,e)),s=Vh(i,n-.0015,t),r=Vh(i,n+.0015,t),a=Vh(i,e,t);return{x:a.x,z:a.z,yaw:Math.atan2(-(r.z-s.z),r.x-s.x)}}function pg(i,e,t,n,s){let r=i.userData.M,a=Math.cos(n),o=-Math.sin(n),l=-o,c=a,h=r.W/2,u=(r.wx[1]-r.wx[0])/2,d=Nt(e+a*u,t+o*u),f=Nt(e-a*u,t-o*u),p=Nt(e+l*h,t+c*h),b=Nt(e-l*h,t-c*h);i.position.set(e,Math.max((d+f+p+b)/4,Nt(e,t)-.14)-(s||0),t),i.rotation.set(Math.atan2(b-p,r.W)*.9,n,Math.atan2(d-f,u*2),"YZX")}function jE(){let i=R.state,e=i.teams;for(;R.cars.length>e.length;){let t=R.cars.pop();R.scene.remove(t.obj),t.tr&&t.tr.forEach(n=>{R.scene.remove(n.m),n.m.geometry.dispose()}),t.spot&&R.scene.remove(t.spot,t.spot.target),t.lab.remove(),t.pop&&t.pop.d.remove()}e.forEach((t,n)=>{let s=R.cars[n],r=t.model+"|"+t.paint;if(!s||s.key!==r){s&&(R.scene.remove(s.obj),s.tr&&s.tr.forEach(l=>{R.scene.remove(l.m),l.m.geometry.dispose()}),s.spot&&R.scene.remove(s.spot,s.spot.target),s.lab.remove(),s.pop&&s.pop.d.remove());let o=Df(t.model,t.paint);R.scene.add(o),s=R.cars[n]={obj:o,key:r,df:t.frac,tf:t.frac,lane:0,lab:Nf("div","nj3lab",R.labels),lost:t.lost||0,spin:0,sink:t.stuck?.38:0,exitAnim:0,heave:0,off:0,tow:-1,held:0,ex:t.ex||0,stk:t.stuck,steer:0,wasStuck:!!t.stuck,slot:n,fxn:t.fx&&t.fx.n||0,v:0,air:0}}let a=o=>{let l=R.cars[R.moving];if(R.moving!==n&&l&&l.exitAnim>1&&R.t<R.moveUntil)return;let c=R.moving===n?R.moveUntil:0;R.moving=n,R.moveUntil=Math.max(c,R.t+o)};if((t.ex||0)>s.ex&&t.stuck?(s.heave=3,a(4.2),At("dig")):(t.lost||0)>s.lost&&t.stuck&&(s.spin=2.6,a(3.5)),s.lost=t.lost||0,t.stuck==="rope"&&s.stk==="sand"&&At("rope"),s.ex=t.ex||0,s.stk=t.stuck,s.wasStuck&&!t.stuck&&(s.exitAnim=Xh,s.spin=Xh-1,s.sink0=s.sink,s.tow=t.fx&&t.fx.k==="free"&&t.fx.n!==s.fxn&&t.fx.by!==n&&R.cars[t.fx.by]?t.fx.by:-1,a(Xh+2.2),At(s.tow>=0?"tow":"free")),s.wasStuck=!!t.stuck,t.frac>s.tf+1e-6){let o=(t.frac-s.df)*Pf;s.d0=s.df,s.vm=Math.min(55,Math.max(12,o/7)),a(Math.max(4,3.5+o/s.vm*1.5))}t.fx&&t.fx.n!==s.fxn&&(s.fxq=t.fx,a(6)),s.fxn=t.fx&&t.fx.n||0,s.tf=t.frac,s.lab.innerHTML='<b style="--c:'+t.col+'">'+KE(t.name)+"</b><span>"+(t.out?"\u{1F4A7} \u062E\u0627\u0631\u062C":t.stuck==="sand"?"\u{1F3DC}\uFE0F \u0645\u063A\u0631\u0632\u0629":t.stuck==="rope"?"\u{1FAA2} \u0645\u063A\u0631\u0632\u0629":Eg(Math.round(t.km))+" \u0643\u0645")+"</span>",s.lab.classList.toggle("cur",i.focus===n),s.lab.classList.toggle("out",!!t.out)})}function KE(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Eg(i){return String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e])}var YE=new Ce(13209429),Xh=5.6,Hr=1.8,_2=new I(1,1,1),v2=new I,M2=new We,qn=new I,E2=new I;function JE(i){R.t<4||(R.fa=(R.fa||.02)*.97+i*.03,R.fq=R.fq||0,R.fw=(R.fw||0)+i,!(R.fa<.042||R.fw<4||R.fq>2)&&(R.fw=0,R.fq++,R.fq===3?R.sun.castShadow=!1:R.renderer.setPixelRatio(Math.min(R.renderer.getPixelRatio(),R.fq===1?1:.75))))}function ZE(i){let e=R.state;if(!e){R.renderer.render(R.scene,R.camera);return}try{let a=0;if(R.camera){let o=Math.hypot(R.camera.position.x-Af.x,R.camera.position.z-Af.z);a=Math.max(0,1-o/90)}v0(i,{env:e.night?"night":e.rain?"rain":"day",moving:R.t<R.moveUntil&&e.mode==="race",storm:e.mode==="garage"?0:Math.min(1,R.stormT/2),spinning:R.cars.some(o=>o.spin>0)&&e.mode!=="garage",eng:e.teams[R.t<R.moveUntil&&R.moving>=0?R.moving:e.focus]?e.teams[R.t<R.moveUntil&&R.moving>=0?R.moving:e.focus].model:0,mode:e.mode,t:R.t,title:e.mode==="title",campNear:e.mode==="garage"?0:a})}catch{}if(e.mode==="garage")return sS(i);let t=e.night,n=e.teams;if(R.cars.forEach((a,o)=>{let l=n[o];if(!l)return;let c=a.exitAnim>Hr;a.held=Math.max(0,a.held-i);let h=!c&&a.held<=0&&a.df<a.tf-1e-5;if(h){let A=Math.sin(a.rz||0),F=(a.tf-a.df)*Pf,q=Math.min((a.vm||16)*Math.min(1.3,Math.max(.6,1-A*.95)),3+F*.9);a.v+=(q-a.v)*Math.min(1,i*2.2),a.df=Math.min(a.tf,a.df+i*Math.max(2,a.v)/Pf)}else a.v=0;!h&&!c&&a.df>a.tf&&(a.df=a.tf<.001||a.df-a.tf>.12?a.tf:Math.max(a.tf,a.df-i*.03));let u=c?1-(a.exitAnim-Hr)/(Xh-Hr):0,d=l.stuck&&!h?Math.min(.66,.36+(l.lost||0)*.05)*(1-(l.stuck==="rope"?(l.ex||0)/5*.5:0)):c?(a.sink0||.4)*(1-u*.55):0;a.sink+=(d-a.sink)*Math.min(1,i*(l.stuck?1:1.6));let f,p,b;if(a.df<=5e-4&&(l.stuck||c||a.tf<=5e-4)){let A=o,F=A*2.39996,q=7+Math.sqrt(A)*6.5;f=nr.x+Math.cos(F)*q*.9,p=nr.z+Math.sin(F)*q,b=Math.atan2(-(dn[4].z-p),dn[4].x-f)+Math.sin(A*1.7)*.35,a.pit={x:f,z:p,yaw:b}}else{let A=a.tf-(a.d0||0);h&&l.cut&&e.fork&&A>.002?a.cut=Math.sin(Math.PI*Math.min(1,Math.max(0,(a.df-a.d0)/A)))*DE*(o%2?1:-1):a.cut=(a.cut||0)*Math.exp(-i*2);let F=e.mode==="end"&&e.win===o?bt(.93,1,a.df):0,q=XE(o,a.df,(a.cut||0)-F*xg(o,a.df));if(f=q.x,p=q.z,b=q.yaw,!c&&a.exitAnim>0&&a.from){let N=Math.min(1,1-a.exitAnim/Hr),G=N*N*(3-2*N);f=a.from.x+(f-a.from.x)*G,p=a.from.z+(p-a.from.z)*G;let H=Math.atan2(Math.sin(b-a.from.yaw),Math.cos(b-a.from.yaw));b=a.from.yaw+H*G,a.off=0}else a.exitAnim<=0&&(a.pit=null);let O=e.mode==="end"&&e.win===o&&!h&&a.df>=.999;if(a.fin=O?Math.min(1,(a.fin||0)+i*.3):0,a.fin>0){let N=a.fin*(2-a.fin)*17,G=wn[rn];f+=G.x*N,p+=G.z*N}}let g=0;if(c){let A=Math.max(0,(u-.82)/.18);g=Math.sin(u*26)*(.18+u*.5)*(1-A),a.off=g+A*A*3.4}else if(a.heave>0){a.heave-=i;let A=1-Math.max(0,a.heave)/3;g=Math.sin(A*15.7)*.34*Math.sin(A*Math.PI),a.off=g,a.spin=Math.max(a.spin,.1)}else(l.stuck||h)&&(a.off*=Math.exp(-i*3));a.off&&(f+=Math.cos(b)*a.off,p-=Math.sin(b)*a.off),c&&(a.from={x:f,z:p,yaw:b}),a.exitAnim=Math.max(0,a.exitAnim-i),pg(a.obj,f,p,b,a.sink);{let A=a.obj,F=A.position.y,q=h&&a.sink<.05;if(q&&a.y!=null)if(a.vy-=30*i,a.y+=a.vy*i,a.y<=F){if(a.air>.22){a.land=1;for(let N=0;N<14;N++)R.dust.emit(f+(Math.random()-.5)*3,F+.3,p+(Math.random()-.5)*3,0,1.2,0,4,1,2)}a.air=0,a.vy=Math.min(5,Math.max(-14,(F-a.gy)/Math.max(.004,i))),a.y=F}else a.y-F>.16?a.air+=i:a.air=0;else a.y=F,a.vy=0,a.air=0;a.gy=F,A.position.y=a.y;let O=a.rz==null||!(q||h)&&!a.soft?1:1-Math.exp(-i*(a.air>.06?1.6:10));a.soft=h||a.soft&&Math.abs(A.rotation.z-a.rz)>.01,a.rx=O===1?A.rotation.x:a.rx+(A.rotation.x-a.rx)*O,a.rz=O===1?A.rotation.z:a.rz+(A.rotation.z-a.rz)*O,A.rotation.x=a.rx,A.rotation.z=a.rz,a.land=Math.max(0,(a.land||0)-i*3)}if(a.obj.userData.mounds.visible=a.sink>.05,a.obj.userData.mounds.position.set(-a.off,a.sink*.95,0),a.sink>.02&&(a.obj.rotation.z+=a.sink*.2+g*.07+(c?u*u*.1:0),a.obj.rotation.x+=a.sink*.11*(o%2?1:-1)),a.obj.userData.mounds.children.forEach(A=>{A.name==="dig"&&(A.visible=a.sink>.24)}),a.obj.userData.berm.scale.set(1,Math.max(.01,a.sink/.5),1),a.obj.userData.kit.visible=l.stuck==="rope"||c&&a.tow<0,a.obj.userData.ropeG.visible=l.stuck==="rope"||c,a.obj.userData.ropeG.children[1].visible=!(c&&a.tow>=0),a.obj.userData.ropeG.visible){let A=a.obj.userData.front+8.7,F=Nt(f+Math.cos(b)*A,p-Math.sin(b)*A)-a.obj.position.y;a.obj.userData.ropeG.rotation.z=Math.atan2(F+.1,A)-a.obj.rotation.z}let m=a.obj.userData,x=h||a.exitAnim>0&&!c||a.fin>0&&a.fin<1,_=a.spin>0,y=x?14:_?26:0;m.wheels.forEach((A,F)=>{A.children.forEach(q=>{}),A.rotation.z-=y*i*(F%2?-1:1)*(A.rotation.y?-1:1)});let E=m.body.userData.gw;if(E){let A=a.pyaw==null?0:Math.atan2(Math.sin(b-a.pyaw),Math.cos(b-a.pyaw))/Math.max(.001,i),F=x?Math.max(-.38,Math.min(.38,A*.5)):_||c?Math.sin(R.t*2.6)*.3:a.steer;a.steer+=(F-a.steer)*Math.min(1,i*5),E.forEach(q=>{q.sp.rotation.z-=y*i,q.front&&(q.st.rotation.y=a.steer)})}a.pyaw=b,h?a.last9=1:a.last9&&(a.last9=0,R.moving===o&&!a.fxq&&(R.moveUntil=Math.min(R.moveUntil,R.t+1.4)));let M=Math.cos(b),v=-Math.sin(b),S=m.M.wx[0];if(a.tr||(a.tr=[ug(R.scene),ug(R.scene)],a.tr[1].m.renderOrder=1),x&&a.air<.05){let A=m.M.wx[1],F=Math.sin(a.steer)*.32;a.tr[0].step(f+M*A+v*-F,p+v*A-M*-F,m.M.W*.415),a.tr[1].step(f+M*S,p+v*S,m.M.W*.41)}else a.air>=.05&&a.tr.forEach(A=>A.lift());if(m.body.position.y=(x?Math.sin(R.t*18+o)*.02+Math.sin(R.t*5.3+o)*.025:0)+(_?Math.sin(R.t*40)*.03:0)-Math.sin((a.land||0)*Math.PI)*.13,m.body.rotation.x=_?Math.sin(R.t*31)*.015:x?Math.sin(R.t*3.7+o)*.018:0,m.body.rotation.z=x?Math.sin(R.t*4.6+o*2)*.014:0,_){a.spin-=i;for(let A=-1;A<=1;A+=2){let F=f+M*S+v*A*.9,q=p+v*S-M*A*.9,O=a.obj.position.y+.25;R.parts.emit(F,O,q,-M*7.5,5.2,-v*7.5,3.4,4,1.3),R.dust.emit(F-M*1.2,O+.4,q-v*1.2,-M*1.6,1.1,-v*1.6,1.4,1,3.2)}}if(x&&a.air<.05){let A=Math.max(0,Math.sin(a.rz||0));for(a.em=(a.em||0)+i*(110+A*170),a.ed=(a.ed||0)+i*(t?14:52);a.em>1;){a.em--;let F=Math.random()<.5?-1:1,q=Math.random()<.7?S:m.M.wx[1];R.parts.emit(f+M*q+v*F*.85,a.obj.position.y+.15,p+v*q-M*F*.85,-M*(3+A*5)+v*F*1.6,1.8+A*3,-v*(3+A*5)-M*F*1.6,2,1,.9)}for(;a.ed>1;)a.ed--,R.dust.emit(f+M*(m.rear-.5)+(Math.random()-.5)*1.4,a.obj.position.y+.5,p+v*(m.rear-.5)+(Math.random()-.5)*1.4,M*a.v*.4+St[0]*1.4,1.9,v*a.v*.4+St[1]*1.4,2,1,2.2)}let D=t&&l.lamp&&!l.out;if(D&&!a.spot&&(a.spot=new li(16773576,140,70,.42,.55,1.3),a.spot.castShadow=!1,R.scene.add(a.spot,a.spot.target),a.cone=new se(new Nn(4.5,22,24,1,!0),new Qt({color:16774082,transparent:!0,opacity:.16,map:WE(),blending:mi,depthWrite:!1,side:Ht})),a.cone.geometry.translate(0,-11,0),a.cone.geometry.rotateZ(Math.PI/2),a.obj.add(a.cone),a.cone.position.set(m.front,.95,0)),a.spot&&(a.spot.visible=a.cone.visible=D,D&&(a.spot.position.set(f+M*(m.front+.2),a.obj.position.y+1,p+v*(m.front+.2)),a.spot.target.position.set(f+M*30,a.obj.position.y-1,p+v*30))),m.heads.forEach(A=>{A.material=D?tS():_e.head}),a.obj.visible=!0,a.fxq&&!h){let A=a.fxq;a.fxq=null,a.pop&&a.pop.d.remove();let F=Nf("div","nj3fx",R.labels);F.textContent=A.i,a.pop={d:F,t:0};let q=a.obj.position.y;A.k==="storm"&&(R.stormT=6),A.k==="dune"||A.k==="storm"?R.dust.emit(f,q+1,p,0,2,0,A.k==="storm"?16:8,70,3):R.conf[1].emit(f,q+2,p,0,3,0,6,45,1.6);try{At({storm:"storm",dune:"stuck",well:"well",gold:"gold",fuel:"barrel"}[A.k]||"tick")}catch{}}if(a.pop){a.pop.t+=i,qn.set(f,a.obj.position.y+4.6+a.pop.t*.7,p).project(R.camera);let A=a.pop.t,F=qn.z<1;a.pop.d.style.opacity=F?Math.max(0,Math.min(1,3-A)):0,a.pop.d.style.transform="translate(-50%,-100%) translate("+((qn.x*.5+.5)*R.host.clientWidth).toFixed(1)+"px,"+((-qn.y*.5+.5)*R.host.clientHeight).toFixed(1)+"px) scale("+Math.min(1,.3+A*3).toFixed(2)+")",A>3&&(a.pop.d.remove(),a.pop=null)}qn.set(f,a.obj.position.y+3.4,p).project(R.camera);let C=qn.z<1&&Math.abs(qn.x)<1.15&&Math.abs(qn.y)<(e.focus===o?1.6:1.15);if(a.lab.style.display=C?"":"none",C){a.lab.style.transform="translate(-50%,-100%) translate("+((qn.x*.5+.5)*R.host.clientWidth).toFixed(1)+"px,"+Math.max(e.focus===o&&!ns(R.host.clientWidth,R.host.clientHeight)?R.host.clientWidth<861?214:186:0,(-qn.y*.5+.5)*R.host.clientHeight).toFixed(1)+"px)";let A=R.camera.position.distanceTo(a.obj.position);a.lab.style.opacity=A>260?0:A>140?.55:1}}),R.cars.forEach(a=>{if(a.tow<0)return;let o=R.cars[a.tow];if(!o||a.exitAnim<=Hr||!a.from){a.tow=-1;return}let l=a.from,c=9.6,h=l.x+Math.cos(l.yaw)*c,u=l.z-Math.sin(l.yaw)*c;pg(o.obj,h,u,l.yaw,.06),o.held=.3,o.lab.style.display="none",o.obj.userData.mounds.visible=!1;let d=o.obj.userData.body.userData.gw;d&&d.forEach(f=>{f.sp.rotation.z-=i*7}),Math.random()<i*30&&R.parts.emit(h-Math.cos(l.yaw)*1.6,o.obj.position.y+.3,u+Math.sin(l.yaw)*1.6,-Math.cos(l.yaw)*4,2.6,Math.sin(l.yaw)*4,2,3,1.1)}),R.world.SU.uT.value=R.t,R.nearT-=i,R.nearT<0){R.nearT=.5;let a=R.camera.position;R.near=R.world.crests.filter(o=>(o.x-a.x)**2+(o.z-a.z)**2<24e3).slice(0,40)}e.mode!=="garage"&&!e.rain&&R.near.forEach(a=>{Math.random()<i*5&&R.spin.emit(a.x+(Math.random()-.5)*7,a.y+.2,a.z+(Math.random()-.5)*7,St[0]*7,1.7,St[1]*7,1.5,1,2.2)}),R.stormT=Math.max(0,R.stormT-i);let s=Math.min(1,R.stormT/1.6)*Math.min(1,(6-R.stormT)/1.2);if(R.fogB&&(R.scene.fog.density=R.fogB+.034*s,R.scene.fog.color.copy(R.fogC).lerp(YE,s*(e.night?.3:.85))),s>.05){let a=R.camLook;for(let o=0;o<5;o++)R.spin.emit(a.x-St[0]*18+(Math.random()-.5)*30,a.y+Math.random()*7,a.z-St[1]*18+(Math.random()-.5)*30,St[0]*22,1.5,St[1]*22,3,1,1.8)}R.spin.step(i);let r=R.camp.flag.geometry.attributes.position;R.flag0||(R.flag0=r.array.slice());for(let a=0;a<r.count;a++){let o=R.flag0[a*3];r.setZ(a,Math.sin(o*2.4-R.t*6)*.22*(o/3.2)+Math.sin(R.flag0[a*3+1]*3+R.t*4)*.05*(o/3.2))}if(r.needsUpdate=!0,R.camp.flag.geometry.computeVertexNormals(),R.camp.flames.forEach((a,o)=>{a.scale.set(1+Math.sin(R.t*13+o)*.12,1+Math.sin(R.t*9+o*2)*.25,1+Math.cos(R.t*11+o)*.12),a.visible=t}),t&&(R.camp.fireLight.intensity=22+Math.sin(R.t*17)*4+Math.sin(R.t*7.3)*3),e.mode==="end"&&e.win>=0&&R.cars[e.win]&&R.cars[e.win].fin>.5&&Math.random()<i*7){let a=R.cars[e.win].obj.position;R.conf[Math.random()*4|0].emit(a.x+(Math.random()-.5)*9,a.y+6,a.z+(Math.random()-.5)*9,0,3,0,6,25,2.4)}R.parts.step(i),R.dust.step(i),R.conf.forEach(a=>a.step(i)),R.dome.position.copy(R.camera.position),R.clouds.position.copy(R.camera.position),R.clouds.material.uniforms.t.value=R.t,iS(i),R.rain.step(i,R.camera.position),R.sun.target.position.copy(R.camLook),R.sun.position.copy(R.camLook).addScaledVector(R.sunDir,250),R.renderer.render(R.scene,R.camera)}function $E(i){if(!R)return!1;if(i=!!i,i===!!R.free)return i;let e=R.renderer.domElement;if(i){let t=new I().subVectors(R.camPos,R.camLook),n=Math.max(6,t.length());R.free={t:R.camLook.clone(),yaw:Math.atan2(t.x,t.z),pit:Math.asin(Math.min(.98,Math.max(.06,t.y/n))),dist:Math.min(n,400),p:new Map,pd:0,keys:{}},e.style.touchAction="none",e.style.cursor="grab",R.fcB||(R.fcB=1,QE(e))}else R.free=null,e.style.touchAction="",e.style.cursor="";return i}function Wa(i,e,t){let n=i.dist*.0017,s=Math.sin(i.yaw),r=Math.cos(i.yaw);i.t.x+=(-r*e-s*t)*n,i.t.z+=(s*e-r*t)*n}function QE(i){let e=()=>R&&R.free;i.addEventListener("pointerdown",s=>{let r=e();if(r){try{i.setPointerCapture(s.pointerId)}catch{}r.p.set(s.pointerId,{x:s.clientX,y:s.clientY,b:s.button,sh:s.shiftKey||s.ctrlKey||s.metaKey}),r.pd=0,i.style.cursor="grabbing"}}),i.addEventListener("pointermove",s=>{let r=e();if(!r||!r.p.has(s.pointerId))return;let a=r.p.get(s.pointerId),o=s.clientX-a.x,l=s.clientY-a.y;if(a.x=s.clientX,a.y=s.clientY,r.p.size>=2){let c=[...r.p.values()],h=Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y);r.pd>0&&h>0&&(r.dist=Math.min(700,Math.max(3,r.dist*r.pd/h))),r.pd=h,Wa(r,o/2,l/2)}else a.b===2||a.b===1||a.sh?Wa(r,o,l):(r.yaw-=o*.006,r.pit=Math.min(1.45,Math.max(.04,r.pit+l*.005)))});let t=s=>{let r=e();r&&(r.p.delete(s.pointerId),r.pd=0,r.p.size||(i.style.cursor="grab"))};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("wheel",s=>{let r=e();r&&(s.preventDefault(),r.dist=Math.min(700,Math.max(3,r.dist*Math.exp(s.deltaY*.0012))))},{passive:!1}),i.addEventListener("contextmenu",s=>{e()&&s.preventDefault()});let n={ArrowUp:"f",w:"f",W:"f",\u0635:"f",ArrowDown:"b",s:"b",S:"b",\u0633:"b",ArrowLeft:"l",a:"l",A:"l",\u0634:"l",ArrowRight:"r",d:"r",D:"r",\u064A:"r",q:"o",Q:"o","-":"o",e:"i",E:"i","+":"i","=":"i"};addEventListener("keydown",s=>{let r=e(),a=s.target;!r||!n[s.key]||a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)||(r.keys[n[s.key]]=1,s.key.indexOf("Arrow")===0&&s.preventDefault())}),addEventListener("keyup",s=>{let r=e();r&&n[s.key]&&(r.keys[n[s.key]]=0)}),addEventListener("blur",()=>{let s=e();s&&(s.keys={})})}function eS(i){let e=R.free,t=e.keys,n=e.dist*.9*i;t.f&&Wa(e,0,-n/(e.dist*.0017)),t.b&&Wa(e,0,n/(e.dist*.0017)),t.l&&Wa(e,-n/(e.dist*.0017),0),t.r&&Wa(e,n/(e.dist*.0017),0),t.o&&(e.dist=Math.min(700,e.dist*Math.exp(i*1.3))),t.i&&(e.dist=Math.max(3,e.dist*Math.exp(-i*1.3))),e.t.x=Math.max(-4e3,Math.min(4e3,e.t.x)),e.t.z=Math.max(-4e3,Math.min(4e3,e.t.z)),e.t.y+=(Nt(e.t.x,e.t.z)+1-e.t.y)*Math.min(1,i*6);let s=Math.cos(e.pit)*e.dist,r=new I(e.t.x+Math.sin(e.yaw)*s,e.t.y+Math.sin(e.pit)*e.dist,e.t.z+Math.cos(e.yaw)*s),a=Nt(r.x,r.z)+1.2;r.y<a&&(r.y=a);let o=1-Math.exp(-i*12);R.camPos.lerp(r,o),R.camLook.lerp(e.t,o);{let l=Nt(R.camPos.x,R.camPos.z)+1.3;R.camPos.y<l&&(R.camPos.y=l)}R.camera.position.copy(R.camPos),R.camera.lookAt(R.camLook)}var mg;function tS(){return mg||(mg=new ue({color:16777215,emissive:16774348,emissiveIntensity:3.2}))}function nS(i,e,t,n){if(i.ca!=null&&Math.hypot(i.cx-e.x,i.cz-e.z)<1)return i.ca;let s=1e9;return[2.3,-2.3,2.75,-2.75,1.8,-1.8,1.2,-1.2,.7,-.7].forEach((r,a)=>{let o=t+r,l=Math.cos(o),c=-Math.sin(o),h=a*.22,u=Math.max(e.y+2.9,Nt(e.x+l*n,e.z+c*n)+1.7);for(let d=.2;d<1;d+=.13)h+=Math.max(0,Nt(e.x+l*n*d,e.z+c*n*d)+.7-(e.y+1+(u-e.y-1)*d))*3;h+=Math.max(0,u-e.y-3.4)+Math.max(0,e.y-1.5-Nt(e.x+l*n,e.z+c*n))*.5,h<s&&(s=h,i.ca=o)}),i.cx=e.x,i.cz=e.z,i.ca}function iS(i){let e=R.state,t=e.mode;if(R.free&&t!=="title"){eS(i);return}let n,s,r=l=>R.cars[l]&&R.cars[l].obj.position,a=R.t*.06;if(t==="title"){let l=wn[rn],c=Math.sin(a*1.4)*.5+.35,h=R.camera.aspect<.8?62:44;s=new I(ir.x,Xa[rn]+3.5,ir.z),n=new I(ir.x+(-l.x*Math.cos(c)-l.z*Math.sin(c))*h,s.y+7,ir.z+(-l.z*Math.cos(c)+l.x*Math.sin(c))*h);let u=Nt(n.x,n.z)+3;n.y<u&&(n.y=u);let d=R.host.clientWidth,f=R.host.clientHeight;ns(d,f)?R.camera.setViewOffset(d,f,d*.27,0,d,f):d>860?R.camera.setViewOffset(d,f,d*.2,0,d,f):R.camera.clearViewOffset()}else{let l=e.mode==="end"&&e.win>=0?e.win:R.t<R.moveUntil&&R.moving>=0?R.moving:e.focus,c=r(l);if(c){let h=R.cars[l],u=h.obj.rotation.y,d=R.t<R.moveUntil&&R.moving===l;if(s=new I(c.x,c.y+1.2,c.z),e.mode==="end"&&h.fin>0){let p=wn[rn],b=.5+Math.sin(R.t*.22)*.28,g=R.camera.aspect<.8?15:11.5;s.y+=R.camera.aspect<.8?-2:1.1,n=new I(c.x+(p.x*Math.cos(b)-p.z*Math.sin(b))*g,c.y+3.1,c.z+(p.z*Math.cos(b)+p.x*Math.sin(b))*g)}else if(d&&(h.exitAnim>Hr||h.heave>0||h.spin>0&&e.teams[l]&&e.teams[l].stuck)){let p=h.exitAnim>Hr&&h.tow>=0,b=u+(p?R.camera.aspect<.8?2.72:1.35:2.45)-R.t%6*.02,g=(p?13.5:8.4)*(R.camera.aspect<.8?1.55:1);p&&(s.x+=Math.cos(u)*4,s.z-=Math.sin(u)*4),s.y-=.5,n=new I(s.x+Math.cos(b)*g,c.y+(p?R.camera.aspect<.8?5:3:2.3),s.z-Math.sin(b)*g)}else if(d||e.mode==="end"&&h.v>1){let p=R.camera.aspect<.8?1.25:1,b=u+Math.PI+Math.sin(R.t*.5)*.55-.35;n=new I(c.x+Math.cos(b)*9*p,c.y+3*p,c.z-Math.sin(b)*9*p)}else{let p=R.camera.aspect<.8?12.6:9.2,b=nS(h,c,u,p)+Math.sin(R.t*.15)*.22;n=new I(c.x+Math.cos(b)*p,c.y+2.9,c.z-Math.sin(b)*p)}let f=Nt(n.x,n.z)+1.7;n.y<f&&(n.y=f);for(let p=.3;p<.95;p+=.16){let b=Nt(s.x+(n.x-s.x)*p,s.z+(n.z-s.z)*p)+.7,g=s.y+(n.y-s.y)*p;g<b&&(n.y+=(b-g)/p)}}else{let h=dn[0];s=new I(h.x,Xa[0],h.z),n=s.clone().add(new I(40,30,40))}}let o=R.snap?1:1-Math.exp(-i*(t==="title"?.6:R.t<R.moveUntil?4.6:1.9));R.snap&&(R.snap=0,R.camLook.copy(s));{let l=t==="race"?R.t<R.moveUntil&&R.moving>=0?R.moving:e.focus:e.win>=0&&R.cars[e.win]&&!R.cars[e.win].fin?e.win:-1,c=l>=0&&r(l);c&&R.fpI===l&&R.fp&&(qn.subVectors(c,R.fp),qn.length()<12&&(qn.multiplyScalar(.93),R.camPos.add(qn),R.camLook.add(qn))),R.fpI=l,R.fp=c?(R.fp||new I).copy(c):null}{let l=R.camPos.distanceTo(n);t==="race"&&l>70&&R.camPos.lerp(n,1-45/l)}R.camPos.lerp(n,o),R.camLook.lerp(s,1-Math.exp(-i*(R.t<R.moveUntil?6:2.8)));{let l=Nt(R.camPos.x,R.camPos.z)+1.3;R.camPos.y<l&&(R.camPos.y=l)}if(R.camera.position.copy(R.camPos),R.camera.lookAt(R.camLook),t!=="title"){let l=R.host.clientWidth,c=R.host.clientHeight;ns(l,c)?R.camera.setViewOffset(l,c,l*.22,0,l,c):t==="race"?R.camera.setViewOffset(l,c,l>860?l*.05:0,c*(l>860?.1:.07),l,c):R.camera.view&&R.camera.view.enabled&&R.camera.clearViewOffset()}}function sS(i){let e=R.state,t=e.garage,n=t.model+"|"+t.paint;if(R.gkey!==n){R.gkey=n,R.turn.clear();let l=Df(t.model,t.paint);l.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),R.turn.add(l),R.gcar=l,R.flash=1}R.turn.rotation.y+=i*.35,R.labels.innerHTML="";let s=.62+Math.sin(R.t*.2)*.06,r=R.host.clientWidth,a=R.host.clientHeight,o=r/a<.8?14.5:9.4;R.camera.position.set(Math.cos(s)*o,o*.245,Math.sin(s)*o),R.camera.lookAt(0,.9,0),ns(r,a)?R.camera.setViewOffset(r,a,r*.22,0,r,a):r>860?R.camera.setViewOffset(r,a,r*.2,a*.04,r,a):R.camera.setViewOffset(r,a,0,a*.2,r,a),R.gfire.flames.forEach((l,c)=>{l.scale.set(1+Math.sin(R.t*9+c*2)*.15,1+Math.sin(R.t*13+c)*.22,1)}),R.gfire.light.intensity=30+Math.sin(R.t*17)*4+Math.sin(R.t*7.3)*3;{let l=R.gcar&&R.gcar.userData.body.userData.gw;l&&l.forEach(c=>{c.front&&(c.st.rotation.y=.32)})}R.renderer.toneMappingExposure=1,R.renderer.render(R.gscene,R.camera)}function rS(i){if(!R)return;let e=R.state;R.state=i;try{if(e&&(e.mode==="garage"&&i.mode==="race"&&At("start"),e.mode!=="end"&&i.mode==="end"&&At("win"),i.lgn!==e.lgn&&i.log)){let s=i.log.charAt(0);s==="\u2713"?(At("ok"),i.log.indexOf("\u0644\u062A\u0631")>-1&&setTimeout(()=>At("fuel"),600)):s==="\u2717"?At("bad"):i.log.indexOf("\u{1F6D2}")===0?At("buy"):i.log.indexOf("\u{1F4B0}")===0&&At("deny")}}catch{}if(i.mode==="garage"){R.cars.forEach(s=>s.lab.style.display="none");return}e&&e.mode==="garage"&&(R.env=""),i.mode!=="title"&&R.camera.clearViewOffset(),e&&e.mode==="garage"&&R.cars.forEach(s=>{s.tr&&s.tr.forEach(r=>r.reset())}),(!e||e.mode==="garage")&&(R.snap=1);let t=i.mode==="title"||i.mode==="end"?3:i.hr==null?2:i.hr;Mg(i.night?"night":i.rain?"rain":"day"+t),R.renderer.toneMappingExposure=i.night?1.25:i.rain?.95:[.62,.4,.5,.72][t];let n=i.goal+(i.sur?"s":"");R.signGoal!==n&&(R.signs&&R.scene.remove(R.signs),R.signs=HE(R.scene,i.goal,i.sur),R.signGoal=n),jE(),(!e||e.mode==="garage")&&R.cars.forEach(s=>{s.df=s.tf})}function aS(){R&&(R.paused=!0)}function oS(i,e,t,n){Kh();{let o=ja[i]||ja[0];if(o.glb&&!(sr[o.id]&&sr[o.id].scene))return Lf(o),""}if(!R||!R.thumbR){let o=new Ms({antialias:!0,preserveDrawingBuffer:!0,alpha:!0});o.setSize(t||360,n||220),o.outputColorSpace=rt,o.toneMapping=Zi,o.toneMappingExposure=1;let l=new zn,c=new Di(o);l.environment=c.fromScene(new Lr,.04).texture,l.add(new Ci(16777215,4473924,1.2));let h=new Ki(16777215,2.2);h.position.set(3,6,5),l.add(h);let u=new jt(30,(t||360)/(n||220),.1,100);u.position.set(7.5,2.6,8.5),u.lookAt(0,.9,0),window.__njT={tr:o,sc:l,cam:u},R&&(R.thumbR=window.__njT)}let s=R&&R.thumbR||window.__njT;s.sc.children.filter(o=>o.userData&&o.userData.M).forEach(o=>s.sc.remove(o));let r=Df(i,e);s.sc.add(r),s.tr.render(s.sc,s.cam);let a=s.tr.domElement.toDataURL("image/png");return s.sc.remove(r),a}window.addEventListener("pointerdown",()=>{try{Js()}catch{}},{once:!1,passive:!0});window.addEventListener("keydown",()=>{try{Js()}catch{}},{passive:!0});window.NJ3D={freeCam:$E,freeOn:()=>!!(R&&R.free),sfx:At,mute:Fa,muted:Ua,mount:qE,setState:rS,unmount:aS,thumb:oS,models:ja.length,preload:()=>Promise.all(ja.filter(i=>i.glb).map(Lf))};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
