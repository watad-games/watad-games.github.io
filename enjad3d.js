(()=>{var Xp=0,hf=1,jp=2;var ps=1,jc=2,Ma=3,Hs=0,Jt=1,Pt=2,gr=0,_a=1,Vi=2,uf=3,ff=4,Yp=5;var br=100,Jp=101,Kp=102,Zp=103,$p=104,Qp=200,em=201,tm=202,nm=203,df=204,pf=205,im=206,sm=207,rm=208,am=209,om=210,lm=211,cm=212,hm=213,um=214,hc=0,uc=1,fc=2,ta=3,dc=4,pc=5,mc=6,gc=7,Yc=0,fm=1,dm=2,Wi=0,mf=1,gf=2,bf=3,ms=4,xf=5,vf=6,yf=7,Yu="attached",pm="detached",Mf=300,xr=301,Sa=302,Jc=303,Kc=304,Hn=1e3,ci=1001,bc=1002,En=1003,mm=1004;var Ho=1005;var An=1006,Zc=1007;var Ci=1008;var Kn=1009,_f=1010,Sf=1011,Ea=1012,$c=1013,Pi=1014,oi=1015,Ii=1016,Qc=1017,eh=1018,vr=1020,Ef=35902,wf=35899,Tf=1021,Af=1022,fi=1023,hs=1026,gs=1027,th=1028,nh=1029,Gs=1030,ih=1031;var sh=1033,Go=33776,Vo=33777,Wo=33778,qo=33779,rh=35840,ah=35841,oh=35842,lh=35843,ch=36196,hh=37492,uh=37496,fh=37488,dh=37489,Xo=37490,ph=37491,mh=37808,gh=37809,bh=37810,xh=37811,vh=37812,yh=37813,Mh=37814,_h=37815,Sh=37816,Eh=37817,wh=37818,Th=37819,Ah=37820,Rh=37821,Ch=36492,Ph=36494,Ih=36495,Dh=36283,Lh=36284,jo=36285,Fh=36286;var uo=2300,xc=2301,oc=2302,Ju=2303,Ku=2400,Zu=2401,$u=2402;var gm=3200;var Yo=0,bm=1,Di="",xt="srgb",fo="srgb-linear",po="linear",kt="srgb";var lc=7680;var xm=519,vm=512,ym=513,Mm=514,Rf=515,_m=516,Sm=517,Cf=518,Pf=519,If=35044,Jo=35048;var Df="300 es",hi=2e3,na=2001;function tb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Em(){let n=ia("canvas");return n.style.display="block",n}var Zd={},sa=null;function mo(...n){let e="THREE."+n.shift();sa?sa("log",e,...n):console.log(e,...n)}function wm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=wm(n);let e="THREE."+n.shift();if(sa)sa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=wm(n);let e="THREE."+n.shift();if(sa)sa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function or(...n){let e=n.join(" ");e in Zd||(Zd[e]=!0,$e(...n))}function Tm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Am={[hc]:hc,[fc]:mc,[dc]:dc,[ta]:pc,[uc]:uc,[mc]:fc,[gc]:gc,[pc]:ta},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,oo=Math.PI/180,lr=180/Math.PI;function qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function Lf(n,e){return(n%e+e)%e}function ib(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sb(n,e,t){return n!==e?(t-n)/(e-n):0}function lo(n,e,t){return(1-t)*n+t*e}function rb(n,e,t,i){return lo(n,e,1-Math.exp(-t*i))}function ab(n,e=1){return e-Math.abs(Lf(n,e*2)-e)}function ob(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function lb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function hb(n,e){return n+Math.random()*(e-n)}function ub(n){return n*(.5-Math.random())}function fb(n){n!==void 0&&($d=n);let e=$d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function db(n){return n*oo}function pb(n){return n*lr}function mb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function gb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ff(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bb(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*u,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(n,e){if(e.constructor===Float32Array)return n;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Uf(n,e){if(e.constructor===Float32Array)return n;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xi={DEG2RAD:oo,RAD2DEG:lr,generateUUID:qi,clamp:bt,euclideanModulo:Lf,mapLinear:ib,inverseLerp:sb,lerp:lo,damp:rb,pingpong:ab,smoothstep:ob,smootherstep:lb,randInt:cb,randFloat:hb,randFloatSpread:ub,seededRandom:fb,degToRad:db,radToDeg:pb,isPowerOfTwo:mb,ceilPowerOfTwo:gb,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:bb,normalize:Uf,denormalize:Nf},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(h!==b||l!==d||c!==f||u!==g){let p=l*d+c*f+u*g+h*b;p<0&&(d=-d,f=-f,g=-g,b=-b,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),y=Math.sin(x);m=Math.sin(m*x)/y,o=Math.sin(o*x)/y,l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+b*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+b*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mu.copy(this).projectOnVector(e),this.sub(Mu)}reflect(e){return this.sub(Mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mu=new G,Qd=new dn,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],b=s[0],p=s[3],m=s[6],x=s[1],y=s[4],v=s[7],_=s[2],E=s[5],M=s[8];return r[0]=a*b+o*x+l*_,r[3]=a*p+o*y+l*E,r[6]=a*m+o*v+l*M,r[1]=c*b+u*x+h*_,r[4]=c*p+u*y+h*E,r[7]=c*m+u*v+h*M,r[2]=d*b+f*x+g*_,r[5]=d*p+f*y+g*E,r[8]=d*m+f*v+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*c-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_u=new lt,ep=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xb(){let n={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fo]:{primaries:e,whitePoint:i,transfer:po,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),n}var wt=xb();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=ia("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vb=0,ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Su(s[a].image)):r.push(Su(s[a]))}else r=Su(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var yb=0,Eu=new G,Ln=class n extends Hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ci,s=ci,r=An,a=Ci,o=fi,l=Kn,c=n.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=qi(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eu).x}get height(){return this.source.getSize(Eu).y}get depth(){return this.source.getSize(Eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Mf;Ln.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,_=(m+1)/2,E=(u+d)/4,M=(h+b)/4,S=(g+p)/4;return y>v&&y>_?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=M/i):v>_?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=S/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=M/r,s=S/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-b)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends yc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},go=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,h,d,f,g,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,f,g,b,p)}set(e,t,i,s,r,a,o,l,c,u,h,d,f,g,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,b=c*h;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,b=c*h;t[0]=d-b*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+b,t[1]=l*h,t[5]=b*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mb,e,_b)}lookAt(e,t,i){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ws.crossVectors(i,ei),ws.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ws.crossVectors(i,ei)),ws.normalize(),Pl.crossVectors(ei,ws),s[0]=ws.x,s[4]=Pl.x,s[8]=ei.x,s[1]=ws.y,s[5]=Pl.y,s[9]=ei.y,s[2]=ws.z,s[6]=Pl.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],b=i[6],p=i[10],m=i[14],x=i[3],y=i[7],v=i[11],_=i[15],E=s[0],M=s[4],S=s[8],w=s[12],R=s[1],A=s[5],I=s[9],V=s[13],C=s[2],D=s[6],H=s[10],z=s[14],J=s[3],X=s[7],ne=s[11],T=s[15];return r[0]=a*E+o*R+l*C+c*J,r[4]=a*M+o*A+l*D+c*X,r[8]=a*S+o*I+l*H+c*ne,r[12]=a*w+o*V+l*z+c*T,r[1]=u*E+h*R+d*C+f*J,r[5]=u*M+h*A+d*D+f*X,r[9]=u*S+h*I+d*H+f*ne,r[13]=u*w+h*V+d*z+f*T,r[2]=g*E+b*R+p*C+m*J,r[6]=g*M+b*A+p*D+m*X,r[10]=g*S+b*I+p*H+m*ne,r[14]=g*w+b*V+p*z+m*T,r[3]=x*E+y*R+v*C+_*J,r[7]=x*M+y*A+v*D+_*X,r[11]=x*S+y*I+v*H+_*ne,r[15]=x*w+y*V+v*z+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],b=e[7],p=e[11],m=e[15],x=l*f-c*d,y=o*f-c*h,v=o*d-l*h,_=a*f-c*u,E=a*d-l*u,M=a*h-o*u;return t*(b*x-p*y+m*v)-i*(g*x-p*_+m*E)+s*(g*y-b*_+m*M)-r*(g*v-b*E+p*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],b=e[13],p=e[14],m=e[15],x=t*o-i*a,y=t*l-s*a,v=t*c-r*a,_=i*l-s*o,E=i*c-r*o,M=s*c-r*l,S=u*b-h*g,w=u*p-d*g,R=u*m-f*g,A=h*p-d*b,I=h*m-f*b,V=d*m-f*p,C=x*V-y*I+v*A+_*R-E*w+M*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=(o*V-l*I+c*A)*D,e[1]=(s*I-i*V-r*A)*D,e[2]=(b*M-p*E+m*_)*D,e[3]=(d*E-h*M-f*_)*D,e[4]=(l*R-a*V-c*w)*D,e[5]=(t*V-s*R+r*w)*D,e[6]=(p*v-g*M-m*y)*D,e[7]=(u*M-d*v+f*y)*D,e[8]=(a*I-o*R+c*S)*D,e[9]=(i*R-t*I-r*S)*D,e[10]=(g*E-b*v+m*x)*D,e[11]=(h*v-u*E-f*x)*D,e[12]=(o*w-a*A-l*S)*D,e[13]=(t*A-i*w+s*S)*D,e[14]=(b*y-g*_-p*x)*D,e[15]=(u*_-h*y+d*x)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,b=a*u,p=a*h,m=o*h,x=l*c,y=l*u,v=l*h,_=i.x,E=i.y,M=i.z;return s[0]=(1-(b+m))*_,s[1]=(f+v)*_,s[2]=(g-y)*_,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+m))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(g+y)*M,s[9]=(p-x)*M,s[10]=(1-(d+b))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let c=1/a,u=1/o,h=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=hi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===na)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=hi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===hi)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===na)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ur=new G,_i=new Qe,Mb=new G(0,0,0),_b=new G(1,1,1),ws=new G,Pl=new G,ei=new G,np=new Qe,ip=new dn,Gn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(np,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ip.setFromEuler(this),this.setFromQuaternion(ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sb=0,sp=new G,kr=new dn,is=new Qe,Il=new G,Ja=new G,Eb=new G,wb=new dn,rp=new G(1,0,0),ap=new G(0,1,0),op=new G(0,0,1),lp={type:"added"},Tb={type:"removed"},Or={type:"childadded",child:null},wu={type:"childremoved",child:null},jt=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new Gn,i=new dn,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new lt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(rp,e)}rotateY(e){return this.rotateOnAxis(ap,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return sp.copy(e).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rp,e)}translateY(e){return this.translateOnAxis(ap,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Il.copy(e):Il.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ja,Il,this.up):is.lookAt(Il,Ja,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(is),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lp),Or.child=e,this.dispatchEvent(Or),Or.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tb),wu.child=e,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lp),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,Eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,wb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new G(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ab={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,i),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ab)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function Tu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=Lf(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Tu(a,r,e+1/3),this.g=Tu(a,r,e),this.b=Tu(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function i(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=Rm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return wt.workingToColorSpace(Dn.copy(this),e),Math.round(bt(Dn.r*255,0,255))*65536+Math.round(bt(Dn.g*255,0,255))*256+Math.round(bt(Dn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=xt){wt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(Dl);let i=lo(Ts.h,Dl.h,t),s=lo(Ts.s,Dl.s,t),r=lo(Ts.l,Dl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ne;Ne.NAMES=Rm;var cr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},bo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yn=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new G,ss=new G,Au=new G,rs=new G,Br=new G,zr=new G,cp=new G,Ru=new G,Cu=new G,Pu=new G,Iu=new Ht,Du=new Ht,Lu=new Ht,ls=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Si.subVectors(s,t),ss.subVectors(i,t),Au.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(ss),l=Si.dot(Au),c=ss.dot(ss),u=ss.dot(Au),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Iu.setScalar(0),Du.setScalar(0),Lu.setScalar(0),Iu.fromBufferAttribute(e,t),Du.fromBufferAttribute(e,i),Lu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Iu,r.x),a.addScaledVector(Du,r.y),a.addScaledVector(Lu,r.z),a}static isFrontFacing(e,t,i,s){return Si.subVectors(i,t),ss.subVectors(e,t),Si.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Si.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,i),zr.subVectors(r,i),Ru.subVectors(e,i);let l=Br.dot(Ru),c=zr.dot(Ru);if(l<=0&&c<=0)return t.copy(i);Cu.subVectors(e,s);let u=Br.dot(Cu),h=zr.dot(Cu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Br,a);Pu.subVectors(e,r);let f=Br.dot(Pu),g=zr.dot(Pu);if(g>=0&&f<=g)return t.copy(r);let b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(zr,o);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return cp.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(cp,o);let m=1/(p+b+d);return a=b*m,o=d*m,t.copy(i).addScaledVector(Br,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),Fl.subVectors(this.max,Ka),Hr.subVectors(e.a,Ka),Gr.subVectors(e.b,Ka),Vr.subVectors(e.c,Ka),As.subVectors(Gr,Hr),Rs.subVectors(Vr,Gr),ir.subVectors(Hr,Vr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-ir.z,ir.y,As.z,0,-As.x,Rs.z,0,-Rs.x,ir.z,0,-ir.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-ir.y,ir.x,0];return!Fu(t,Hr,Gr,Vr,Fl)||(t=[1,0,0,0,1,0,0,0,1],!Fu(t,Hr,Gr,Vr,Fl))?!1:(Nl.crossVectors(As,Rs),t=[Nl.x,Nl.y,Nl.z],Fu(t,Hr,Gr,Vr,Fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new G,new G,new G,new G,new G,new G,new G,new G],Ei=new G,Ll=new ii,Hr=new G,Gr=new G,Vr=new G,As=new G,Rs=new G,ir=new G,Ka=new G,Fl=new G,Nl=new G,sr=new G;function Fu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){sr.fromArray(n,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),u=i.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var cn=new G,Ul=new ye,Rb=0,rt=class extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=If,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?Nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uf(e,this.array)}};var xo=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vo=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cb=new ii,Za=new G,Nu=new G,Fn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Nu)),this.expandByPoint(Za.copy(e.center).sub(Nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pb=0,li=new Qe,Uu=new jt,Wr=new G,ti=new ii,$a=new ii,Sn=new G,ht=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tb(e)?vo:xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return Uu.lookAt(e),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(ti.min,$a.min),ti.expandByPoint(Sn),Sn.addVectors(ti.max,$a.max),ti.expandByPoint(Sn)):(ti.expandByPoint($a.min),ti.expandByPoint($a.max))}ti.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Sn.fromBufferAttribute(o,c),l&&(Wr.fromBufferAttribute(e,c),Sn.add(Wr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)o[w]=new G,l[w]=new G;let u=new G,h=new G,d=new G,f=new ye,g=new ye,b=new ye,p=new G,m=new G;function x(w,R,A){c[w]=c[R]=c[A]=1,u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),b.fromBufferAttribute(r,A),h.sub(u),d.sub(u),g.sub(f),b.sub(f);let I=1/(g.x*b.y-b.x*g.y);isFinite(I)&&(p.copy(h).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(I),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(I),o[w].add(p),o[R].add(p),o[A].add(p),l[w].add(m),l[R].add(m),l[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,R=y.length;w<R;++w){let A=y[w],I=A.start,V=A.count;for(let C=I,D=I+V;C<D;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new G,_=new G,E=new G,M=new G;function S(w){E.fromBufferAttribute(s,w),M.copy(E);let R=o[w];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),_.crossVectors(M,R);let I=_.dot(l[w])<0?-1:1;a.setXYZW(w,v.x,v.y,v.z,I)}for(let w=0,R=i.count;w<R;++w)c[w]&&S(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new rt(d,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=If,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var zn=new G,la=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Nh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uf(e,this.data.array)}},ku=new G,Ib=new G,Db=new lt,wi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ku.subVectors(i,t).cross(Ib.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ku),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Db.getNormalMatrix(e),s=this.coplanarPoint(ku).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lb=0,ui=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=_a,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=df,this.blendDst=pf,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ca=class extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Qa=new G,Xr=new G,jr=new G,Yr=new ye,eo=new ye,Cm=new Qe,kl=new G,to=new G,Ol=new G,up=new ye,Ou=new ye,fp=new ye,Mo=class extends jt{constructor(e=new ca){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yo(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new la(i,3,0,!1)),qr.setAttribute("uv",new la(i,2,3,!1))}this.geometry=qr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),Cm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-jr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Bl(kl.set(-.5,-.5,0),jr,a,Xr,s,r),Bl(to.set(.5,-.5,0),jr,a,Xr,s,r),Bl(Ol.set(.5,.5,0),jr,a,Xr,s,r),up.set(0,0),Ou.set(1,0),fp.set(1,1);let o=e.ray.intersectTriangle(kl,to,Ol,!1,Qa);if(o===null&&(Bl(to.set(-.5,.5,0),jr,a,Xr,s,r),Ou.set(0,1),o=e.ray.intersectTriangle(kl,Ol,to,!1,Qa),o===null))return;let l=e.ray.origin.distanceTo(Qa);l<e.near||l>e.far||t.push({distance:l,point:Qa.clone(),uv:ls.getInterpolation(Qa,kl,to,Ol,up,Ou,fp,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Bl(n,e,t,i,s,r){Yr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(eo.x=r*Yr.x-s*Yr.y,eo.y=s*Yr.x+r*Yr.y):eo.copy(Yr),n.copy(e),n.x+=eo.x,n.y+=eo.y,n.applyMatrix4(Cm)}var os=new G,Bu=new G,zl=new G,Hl=new G,Ps=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bu.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Bu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zl),o=Hl.dot(this.direction),l=-Hl.dot(zl),c=Hl.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bu).addScaledVector(zl,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,b=t.y-a.y,p=t.z-a.z,m=i.x-a.x,x=i.y-a.y,y=i.z-a.z,v=Math.abs(l),_=Math.abs(c),E=Math.abs(u),M,S,w,R,A,I,V,C,D,H,z,J;if(v>=_&&v>=E?(w=l,I=h,D=g,J=m,l>=0?(M=c,S=u,R=d,A=f,V=b,C=p,H=x,z=y):(M=u,S=c,R=f,A=d,V=p,C=b,H=y,z=x)):_>=E?(w=c,I=d,D=b,J=x,c>=0?(M=u,S=l,R=f,A=h,V=p,C=g,H=y,z=m):(M=l,S=u,R=h,A=f,V=g,C=p,H=m,z=y)):(w=u,I=f,D=p,J=y,u>=0?(M=l,S=c,R=h,A=d,V=g,C=b,H=m,z=x):(M=c,S=l,R=d,A=h,V=b,C=g,H=x,z=m)),w===0)return null;let X=M/w,ne=S/w,T=1/w,B=R-X*I,Y=A-ne*I,O=V-X*D,te=C-ne*D,ie=H-X*J,U=z-ne*J,F=ie*te-U*O,j=B*U-Y*ie,Q=O*Y-te*B;if(s){if(F<0||j<0||Q<0)return null}else if((F<0||j<0||Q<0)&&(F>0||j>0||Q>0))return null;let se=F+j+Q;if(se===0)return null;let oe=T*(F*I+j*D+Q*J);return(se>0?oe<0:oe>0)?null:this.at(oe/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dp=new Qe,rr=new Ps,Gl=new Fn,pp=new G,Vl=new G,Wl=new G,ql=new G,zu=new G,Xl=new G,mp=new G,jl=new G,_e=class extends jt{constructor(e=new ht,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(zu.fromBufferAttribute(h,e),a?Xl.addScaledVector(zu,u):Xl.addScaledVector(zu.sub(t),u))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(Gl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Gl,pp)===null||rr.origin.distanceToSquared(pp)>(e.far-e.near)**2))&&(dp.copy(r).invert(),rr.copy(e.ray).applyMatrix4(dp),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,_=y;v<_;v+=3){let E=o.getX(v),M=o.getX(v+1),S=o.getX(v+2);s=Yl(this,m,e,i,c,u,h,E,M,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){let x=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);s=Yl(this,a,e,i,c,u,h,x,y,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,_=y;v<_;v+=3){let E=v,M=v+1,S=v+2;s=Yl(this,m,e,i,c,u,h,E,M,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){let x=p,y=p+1,v=p+2;s=Yl(this,a,e,i,c,u,h,x,y,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Fb(n,e,t,i,s,r,a,o){let l;if(e.side===Jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Hs,o),l===null)return null;jl.copy(o),jl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(jl);return c<t.near||c>t.far?null:{distance:c,point:jl.clone(),object:n}}function Yl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Vl),n.getVertexPosition(l,Wl),n.getVertexPosition(c,ql);let u=Fb(n,e,t,i,Vl,Wl,ql,mp);if(u){let h=new G;ls.getBarycoord(mp,Vl,Wl,ql,h),s&&(u.uv=ls.getInterpolatedAttribute(s,o,l,c,h,new ye)),r&&(u.uv1=ls.getInterpolatedAttribute(r,o,l,c,h,new ye)),a&&(u.normal=ls.getInterpolatedAttribute(a,o,l,c,h,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};ls.getNormal(Vl,Wl,ql,d.normal),u.face=d,u.barycoord=h}return u}var no=new Ht,gp=new Ht,bp=new Ht,Nb=new Ht,xp=new Qe,Jl=new G,Hu=new Fn,vp=new Qe,Gu=new Ps,hr=class extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jl),this.boundingBox.expandByPoint(Jl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jl),this.boundingSphere.expandByPoint(Jl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hu.copy(this.boundingSphere),Hu.applyMatrix4(s),e.ray.intersectsSphere(Hu)!==!1&&(vp.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(vp),!(this.boundingBox!==null&&Gu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;gp.fromBufferAttribute(s.attributes.skinIndex,e),bp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(no.copy(t),t.set(0,0,0,0)):(no.set(t.x,t.y,t.z,1),t.set(0,0,0)),no.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=bp.getComponent(r);if(a!==0){let o=gp.getComponent(r);xp.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Nb.copy(no).applyMatrix4(xp),a)}}return t.isVector4&&(t.w=no.w),t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends Ln{constructor(e=null,t=1,i=1,s,r,a,o,l,c=En,u=En,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yp=new Qe,Ub=new Qe,ha=class n{constructor(e=[],t=[]){this.uuid=qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ub;yp.multiplyMatrices(o,t[r]),yp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Is(t,e,e,fi,oi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new ur),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ua=class extends rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new Qe,Mp=new Qe,Kl=[],_p=new ii,kb=new Qe,io=new _e,so=new Fn,Ti=class extends _e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),_p.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(_p)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),so.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),Mp.multiplyMatrices(i,Jr),io.matrixWorld=Mp,io.raycast(e,Kl);for(let a=0,o=Kl.length;a<o;a++){let l=Kl[a];l.instanceId=r,l.object=this,t.push(l)}Kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,th,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new Fn,Ob=new ye(.5,.5),Zl=new G,Ds=class{constructor(e=new wi,t=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],b=r[9],p=r[10],m=r[11],x=r[12],y=r[13],v=r[14],_=r[15];if(s[0].setComponents(c-a,f-u,m-g,_-x).normalize(),s[1].setComponents(c+a,f+u,m+g,_+x).normalize(),s[2].setComponents(c+o,f+h,m+b,_+y).normalize(),s[3].setComponents(c-o,f-h,m-b,_-y).normalize(),i)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,m-p,_-v).normalize();else if(s[4].setComponents(c-l,f-d,m-p,_-v).normalize(),t===hi)s[5].setComponents(c+l,f+d,m+p,_+v).normalize();else if(t===na)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){ar.center.set(0,0,0);let t=Ob.distanceTo(e.center);return ar.radius=.7071067811865476+t,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zl.x=s.normal.x>0?e.max.x:e.min.x,Zl.y=s.normal.y>0?e.max.y:e.min.y,Zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sp=new Qe,_c=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ds),i[s].setFromProjectionMatrix(Sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Sc=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ec=new G,wc=new G,Ep=new Qe,ro=new Ps,$l=new Fn,Vu=new G,wp=new G,Tc=class extends jt{constructor(e=new ht,t=new Sc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ec.fromBufferAttribute(t,s-1),wc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ec.distanceTo(wc);e.setAttribute("lineDistance",new Je(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(s),$l.radius+=r,e.ray.intersectsSphere($l)===!1)return;Ep.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Ep);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,p=g-1;b<p;b+=c){let m=u.getX(b),x=u.getX(b+1),y=Ql(this,e,ro,l,m,x,b);y&&t.push(y)}if(this.isLineLoop){let b=u.getX(g-1),p=u.getX(f),m=Ql(this,e,ro,l,b,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,p=g-1;b<p;b+=c){let m=Ql(this,e,ro,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Ql(this,e,ro,l,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ql(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Ec.fromBufferAttribute(o,s),wc.fromBufferAttribute(o,r),t.distanceSqToSegment(Ec,wc,Vu,wp)>i)return;Vu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vu);if(!(c<e.near||c>e.far))return{distance:c,point:wp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Tp=new G,Ap=new G,_o=class extends Tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Tp.fromBufferAttribute(t,s),Ap.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tp.distanceTo(Ap);e.setAttribute("lineDistance",new Je(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fa=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rp=new Qe,Qu=new Ps,ec=new Fn,tc=new G,Ls=class extends jt{constructor(e=new ht,t=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;Rp.copy(s).invert(),Qu.copy(e.ray).applyMatrix4(Rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,b=f;g<b;g++){let p=c.getX(g);tc.fromBufferAttribute(h,p),Cp(tc,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,b=f;g<b;g++)tc.fromBufferAttribute(h,g),Cp(tc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cp(n,e,t,i,s,r,a){let o=Qu.distanceSqToPoint(n);if(o<t){let l=new G;Qu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var So=class extends Ln{constructor(e=[],t=xr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tt=class extends Ln{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Ln{constructor(e,t,i=Pi,s,r,a,o=En,l=En,c,u=hs,h=1){if(u!==hs&&u!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends us{constructor(e,t=Pi,i=xr,s,r,a=En,o=En,l,c=hs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lt=class n extends ht{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function g(b,p,m,x,y,v,_,E,M,S,w){let R=v/M,A=_/S,I=v/2,V=_/2,C=E/2,D=M+1,H=S+1,z=0,J=0,X=new G;for(let ne=0;ne<H;ne++){let T=ne*A-V;for(let B=0;B<D;B++){let Y=B*R-I;X[b]=Y*x,X[p]=T*y,X[m]=C,c.push(X.x,X.y,X.z),X[b]=0,X[p]=0,X[m]=E>0?1:-1,u.push(X.x,X.y,X.z),h.push(B/M),h.push(1-ne/S),z+=1}}for(let ne=0;ne<S;ne++)for(let T=0;T<M;T++){let B=d+T+D*ne,Y=d+T+D*(ne+1),O=d+(T+1)+D*(ne+1),te=d+(T+1)+D*ne;l.push(B,Y,te),l.push(Y,O,te),J+=6}o.addGroup(f,J,w),f+=J,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},da=class n extends ht{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,g=i*2+r,b=s+1,p=new G,m=new G;for(let x=0;x<=g;x++){let y=0,v=0,_=0,E=0;if(x<=i){let w=x/i,R=w*Math.PI/2;v=-u-e*Math.cos(R),_=e*Math.sin(R),E=-e*Math.cos(R),y=w*h}else if(x<=i+r){let w=(x-i)/r;v=-u+w*t,_=e,E=0,y=h+w*d}else{let w=(x-i-r)/i,R=w*Math.PI/2;v=u+e*Math.sin(R),_=e*Math.cos(R),E=e*Math.sin(R),y=h+d+w*h}let M=Math.max(0,Math.min(1,y/f)),S=0;x===0?S=.5/s:x===g&&(S=-.5/s);for(let w=0;w<=s;w++){let R=w/s,A=R*Math.PI*2,I=Math.sin(A),V=Math.cos(A);m.x=-_*V,m.y=v,m.z=_*I,o.push(m.x,m.y,m.z),p.set(-_*V,E,_*I),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+S,M)}if(x>0){let w=(x-1)*b;for(let R=0;R<s;R++){let A=w+R,I=w+R+1,V=x*b+R,C=x*b+R+1;a.push(A,I,V),a.push(I,C,V)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},pa=class n extends ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new G,u=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},at=class n extends ht{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,b=[],p=i/2,m=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function x(){let v=new G,_=new G,E=0,M=(t-e)/i;for(let S=0;S<=r;S++){let w=[],R=S/r,A=R*(t-e)+e;for(let I=0;I<=s;I++){let V=I/s,C=V*l+o,D=Math.sin(C),H=Math.cos(C);_.x=A*D,_.y=-R*i+p,_.z=A*H,h.push(_.x,_.y,_.z),v.set(D,M,H).normalize(),d.push(v.x,v.y,v.z),f.push(V,1-R),w.push(g++)}b.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){let R=b[w][S],A=b[w+1][S],I=b[w+1][S+1],V=b[w][S+1];(e>0||w!==0)&&(u.push(R,A,V),E+=3),(t>0||w!==r-1)&&(u.push(A,I,V),E+=3)}c.addGroup(m,E,0),m+=E}function y(v){let _=g,E=new ye,M=new G,S=0,w=v===!0?e:t,R=v===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let C=I/s*l+o,D=Math.cos(C),H=Math.sin(C);M.x=w*H,M.y=p*R,M.z=w*D,h.push(M.x,M.y,M.z),d.push(0,R,0),E.x=D*.5+.5,E.y=H*.5*R+.5,f.push(E.x,E.y),g++}for(let I=0;I<s;I++){let V=_+I,C=A+I;v===!0?u.push(C,C+1,V):u.push(C+1,C,V),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jn=class n extends at{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ac=class n extends ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new G,v=new G,_=new G;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],v),f(t[E+2],_),l(y,v,_,x)}function l(x,y,v,_){let E=_+1,M=[];for(let S=0;S<=E;S++){M[S]=[];let w=x.clone().lerp(v,S/E),R=y.clone().lerp(v,S/E),A=E-S;for(let I=0;I<=A;I++)I===0&&S===E?M[S][I]=w:M[S][I]=w.clone().lerp(R,I/A)}for(let S=0;S<E;S++)for(let w=0;w<2*(E-S)-1;w++){let R=Math.floor(w/2);w%2===0?(d(M[S][R+1]),d(M[S+1][R]),d(M[S][R])):(d(M[S][R+1]),d(M[S+1][R+1]),d(M[S+1][R]))}}function c(x){let y=new G;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let x=new G;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=p(x)/2/Math.PI+.5,_=m(x)/Math.PI+.5;a.push(v,1-_)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){let y=a[x+0],v=a[x+2],_=a[x+4],E=Math.max(y,v,_),M=Math.min(y,v,_);E>.9&&M<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),_<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){let v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let x=new G,y=new G,v=new G,_=new G,E=new ye,M=new ye,S=new ye;for(let w=0,R=0;w<r.length;w+=9,R+=6){x.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(a[R+0],a[R+1]),M.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),_.copy(x).add(y).add(v).divideScalar(3);let A=p(_);b(E,R+0,x,A),b(M,R+2,y,A),b(S,R+4,v,A)}}function b(x,y,v,_){_<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=_/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,s=[],r=[],a=[],o=new G,l=new Qe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(bt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(bt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends si{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rc=class extends ma{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kf(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Pp=new G,Ip=new G,Wu=new kf,qu=new kf,Xu=new kf,ri=class extends si{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ip.subVectors(s[0],s[1]).add(s[0]),c=Ip);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Pp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),g<1e-4&&(g=b),p<1e-4&&(p=b),Wu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,b,p),qu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,b,p),Xu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,b,p)}else this.curveType==="catmullrom"&&(Wu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),qu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Xu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Wu.calc(l),qu.calc(l),Xu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Bb(n,e){let t=1-n;return t*t*e}function zb(n,e){return 2*(1-n)*n*e}function Hb(n,e){return n*n*e}function co(n,e,t,i){return Bb(n,e)+zb(n,t)+Hb(n,i)}function Gb(n,e){let t=1-n;return t*t*t*e}function Vb(n,e){let t=1-n;return 3*t*t*n*e}function Wb(n,e){return 3*(1-n)*n*n*e}function qb(n,e){return n*n*n*e}function ho(n,e,t,i,s){return Gb(n,e)+Vb(n,t)+Wb(n,i)+qb(n,s)}var To=class extends si{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends si{constructor(e=new G,t=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y),ho(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ao=class extends si{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends si{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends si{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends si{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y),co(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Dp(o,l.x,c.x,u.x,h.x),Dp(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:ri,CubicBezierCurve:To,CubicBezierCurve3:Cc,EllipseCurve:ma,LineCurve:Ao,LineCurve3:Pc,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:Co,SplineCurve:Po}),Dc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ic[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Io=class extends Dc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ao(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ro(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new To(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Po(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ma(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ai=class extends Io{constructor(e){super(e),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Io().fromJSON(s))}return this}};function Xb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Pm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Zb(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Do(r,a,t,o,l,c,0),a}function Pm(n,e,t,i,s){let r;if(s===lx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Lp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Lp(a/i|0,n[a],n[a+1],r);return r&&ga(r,r.next)&&(Fo(r),r=r.next),r}function fr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ga(t,t.next)||nn(t.prev,t,t.next)===0)){if(Fo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Do(n,e,t,i,s,r,a){if(!n)return;!a&&r&&nx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Yb(n,i,s,r):jb(n)){e.push(l.i,n.i,c.i),Fo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Jb(fr(n),e),Do(n,e,t,i,s,r,2)):a===2&&Kb(n,e,t,i,s,r):Do(fr(n),e,t,i,s,r,1);break}}}function jb(n){let e=n.prev,t=n,i=n.next;if(nn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ao(s,o,r,l,a,c,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yb(n,e,t,i){let s=n.prev,r=n,a=n.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(u,h,d),b=Math.max(o,l,c),p=Math.max(u,h,d),m=ef(f,g,e,t,i),x=ef(b,p,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ao(o,u,l,h,c,d,y.x,y.y)&&nn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=b&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&ao(o,u,l,h,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=b&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ao(o,u,l,h,c,d,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&ao(o,u,l,h,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Jb(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ga(i,s)&&Dm(i,t,t.next,s)&&Lo(i,s)&&Lo(s,i)&&(e.push(i.i,t.i,s.i),Fo(t),Fo(t.next),t=n=s),t=t.next}while(t!==n);return fr(t)}function Kb(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rx(a,o)){let l=Lm(a,o);a=fr(a,a.next),l=fr(l,l.next),Do(a,e,t,i,s,r,0),Do(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Zb(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Pm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(sx(c))}s.sort($b);for(let r=0;r<s.length;r++)t=Qb(s[r],t);return t}function $b(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Qb(n,e){let t=ex(n,e);if(!t)return e;let i=Lm(t,n);return fr(i,i.next),fr(t,t.next)}function ex(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ga(n,t))return t;do{if(ga(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Im(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Lo(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&tx(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function tx(n,e){return nn(n.prev,n,e.prev)<0&&nn(e.next,n,n.next)<0}function nx(n,e,t,i){let s=n;do s.z===0&&(s.z=ef(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ix(s)}function ix(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ef(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Im(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ao(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Im(n,e,t,i,s,r,a,o)}function rx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ax(n,e)&&(Lo(n,e)&&Lo(e,n)&&ox(n,e)&&(nn(n.prev,n,e.prev)||nn(n,e.prev,e))||ga(n,e)&&nn(n.prev,n,n.next)>0&&nn(e.prev,e,e.next)>0)}function nn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ga(n,e){return n.x===e.x&&n.y===e.y}function Dm(n,e,t,i){let s=ic(nn(n,e,t)),r=ic(nn(n,e,i)),a=ic(nn(t,i,n)),o=ic(nn(t,i,e));return!!(s!==r&&a!==o||s===0&&nc(n,t,e)||r===0&&nc(n,i,e)||a===0&&nc(t,n,i)||o===0&&nc(t,e,i))}function nc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ic(n){return n>0?1:n<0?-1:0}function ax(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Dm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Lo(n,e){return nn(n.prev,n,n.next)<0?nn(n,e,n.next)>=0&&nn(n,n.prev,e)>=0:nn(n,e,n.prev)<0||nn(n,n.next,e)<0}function ox(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Lm(n,e){let t=tf(n.i,n.x,n.y),i=tf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lp(n,e,t,i){let s=tf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var nf=class{static triangulate(e,t,i=2){return Xb(e,t,i)}},zi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Fp(e),Np(i,e);let a=e.length;t.forEach(Fp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Np(i,t[l]);let o=nf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Np(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var fs=class n extends ht{constructor(e=new Ai([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:cx,y,v=!1,_,E,M,S;if(m){y=m.getSpacedPoints(u),v=!0,d=!1;let $=m.isCatmullRomCurve3?m.closed:!1;_=m.computeFrenetFrames(u,$),E=new G,M=new G,S=new G}d||(p=0,f=0,g=0,b=0);let w=o.extractPoints(c),R=w.shape,A=w.holes;if(!zi.isClockWise(R)){R=R.reverse();for(let $=0,ue=A.length;$<ue;$++){let ce=A[$];zi.isClockWise(ce)&&(A[$]=ce.reverse())}}function V($){let ce=10000000000000001e-36,ve=$[0];for(let fe=1;fe<=$.length;fe++){let ke=fe%$.length,Me=$[ke],je=Me.x-ve.x,tt=Me.y-ve.y,mt=je*je+tt*tt,Z=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(ve.x),Math.abs(ve.y)),qt=ce*Z*Z;if(mt<=qt){$.splice(ke,1),fe--;continue}ve=Me}}V(R),A.forEach(V);let C=A.length,D=R;for(let $=0;$<C;$++){let ue=A[$];R=R.concat(ue)}function H($,ue,ce){return ue||st("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ue,ce)}let z=R.length;function J($,ue,ce){let ve,fe,ke,Me=$.x-ue.x,je=$.y-ue.y,tt=ce.x-$.x,mt=ce.y-$.y,Z=Me*Me+je*je,qt=Me*mt-je*tt;if(Math.abs(qt)>Number.EPSILON){let dt=Math.sqrt(Z),Ut=Math.sqrt(tt*tt+mt*mt),Ce=ue.x-je/dt,$t=ue.y+Me/dt,Ke=ce.x-mt/Ut,it=ce.y+tt/Ut,W=((Ke-Ce)*mt-(it-$t)*tt)/(Me*mt-je*tt);ve=Ce+Me*W-$.x,fe=$t+je*W-$.y;let L=ve*ve+fe*fe;if(L<=2)return new ye(ve,fe);ke=Math.sqrt(L/2)}else{let dt=!1;Me>Number.EPSILON?tt>Number.EPSILON&&(dt=!0):Me<-Number.EPSILON?tt<-Number.EPSILON&&(dt=!0):Math.sign(je)===Math.sign(mt)&&(dt=!0),dt?(ve=-je,fe=Me,ke=Math.sqrt(Z)):(ve=Me,fe=je,ke=Math.sqrt(Z/2))}return new ye(ve/ke,fe/ke)}let X=[];for(let $=0,ue=D.length,ce=ue-1,ve=$+1;$<ue;$++,ce++,ve++)ce===ue&&(ce=0),ve===ue&&(ve=0),X[$]=J(D[$],D[ce],D[ve]);let ne=[],T,B=X.concat();for(let $=0,ue=C;$<ue;$++){let ce=A[$];T=[];for(let ve=0,fe=ce.length,ke=fe-1,Me=ve+1;ve<fe;ve++,ke++,Me++)ke===fe&&(ke=0),Me===fe&&(Me=0),T[ve]=J(ce[ve],ce[ke],ce[Me]);ne.push(T),B=B.concat(T)}let Y;if(p===0)Y=zi.triangulateShape(D,A);else{let $=[],ue=[];for(let ce=0;ce<p;ce++){let ve=ce/p,fe=f*Math.cos(ve*Math.PI/2),ke=g*Math.sin(ve*Math.PI/2)+b;for(let Me=0,je=D.length;Me<je;Me++){let tt=H(D[Me],X[Me],ke);j(tt.x,tt.y,-fe),ve===0&&$.push(tt)}for(let Me=0,je=C;Me<je;Me++){let tt=A[Me];T=ne[Me];let mt=[];for(let Z=0,qt=tt.length;Z<qt;Z++){let dt=H(tt[Z],T[Z],ke);j(dt.x,dt.y,-fe),ve===0&&mt.push(dt)}ve===0&&ue.push(mt)}}Y=zi.triangulateShape($,ue)}let O=Y.length,te=g+b;for(let $=0;$<z;$++){let ue=d?H(R[$],B[$],te):R[$];v?(M.copy(_.normals[0]).multiplyScalar(ue.x),E.copy(_.binormals[0]).multiplyScalar(ue.y),S.copy(y[0]).add(M).add(E),j(S.x,S.y,S.z)):j(ue.x,ue.y,0)}for(let $=1;$<=u;$++)for(let ue=0;ue<z;ue++){let ce=d?H(R[ue],B[ue],te):R[ue];v?(M.copy(_.normals[$]).multiplyScalar(ce.x),E.copy(_.binormals[$]).multiplyScalar(ce.y),S.copy(y[$]).add(M).add(E),j(S.x,S.y,S.z)):j(ce.x,ce.y,h/u*$)}for(let $=p-1;$>=0;$--){let ue=$/p,ce=f*Math.cos(ue*Math.PI/2),ve=g*Math.sin(ue*Math.PI/2)+b;for(let fe=0,ke=D.length;fe<ke;fe++){let Me=H(D[fe],X[fe],ve);j(Me.x,Me.y,h+ce)}for(let fe=0,ke=A.length;fe<ke;fe++){let Me=A[fe];T=ne[fe];for(let je=0,tt=Me.length;je<tt;je++){let mt=H(Me[je],T[je],ve);v?j(mt.x,mt.y+y[u-1].y,y[u-1].x+ce):j(mt.x,mt.y,h+ce)}}}ie(),U();function ie(){let $=s.length/3;if(d){let ue=0,ce=z*ue;for(let ve=0;ve<O;ve++){let fe=Y[ve];Q(fe[2]+ce,fe[1]+ce,fe[0]+ce)}ue=u+p*2,ce=z*ue;for(let ve=0;ve<O;ve++){let fe=Y[ve];Q(fe[0]+ce,fe[1]+ce,fe[2]+ce)}}else{for(let ue=0;ue<O;ue++){let ce=Y[ue];Q(ce[2],ce[1],ce[0])}for(let ue=0;ue<O;ue++){let ce=Y[ue];Q(ce[0]+z*u,ce[1]+z*u,ce[2]+z*u)}}i.addGroup($,s.length/3-$,0)}function U(){let $=s.length/3,ue=0;F(D,ue),ue+=D.length;for(let ce=0,ve=A.length;ce<ve;ce++){let fe=A[ce];F(fe,ue),ue+=fe.length}i.addGroup($,s.length/3-$,1)}function F($,ue){let ce=$.length;for(;--ce>=0;){let ve=ce,fe=ce-1;fe<0&&(fe=$.length-1);for(let ke=0,Me=u+p*2;ke<Me;ke++){let je=z*ke,tt=z*(ke+1),mt=ue+ve+je,Z=ue+fe+je,qt=ue+fe+tt,dt=ue+ve+tt;se(mt,Z,qt,dt)}}}function j($,ue,ce){l.push($),l.push(ue),l.push(ce)}function Q($,ue,ce){oe($),oe(ue),oe(ce);let ve=s.length/3,fe=x.generateTopUV(i,s,ve-3,ve-2,ve-1);pe(fe[0]),pe(fe[1]),pe(fe[2])}function se($,ue,ce,ve){oe($),oe(ue),oe(ve),oe(ue),oe(ce),oe(ve);let fe=s.length/3,ke=x.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);pe(ke[0]),pe(ke[1]),pe(ke[3]),pe(ke[1]),pe(ke[2]),pe(ke[3])}function oe($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function pe($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return hx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ic[s.type]().fromJSON(s)),new n(i,e.options)}},cx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],b=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-h),new ye(d,1-g),new ye(b,1-m)]:[new ye(o,1-l),new ye(u,1-h),new ye(f,1-g),new ye(p,1-m)]}};function hx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dr=class n extends Ac{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fs=class n extends ht{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=bt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new G,d=new ye,f=new G,g=new G,b=new G,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(g)}for(let x=0;x<=t;x++){let y=i+x*u*s,v=Math.sin(y),_=Math.cos(y);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*v,h.y=e[E].y,h.z=e[E].x*_,a.push(h.x,h.y,h.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let M=l[3*E+0]*v,S=l[3*E+1],w=l[3*E+0]*_;c.push(M,S,w)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let v=y+x*e.length,_=v,E=v+e.length,M=v+e.length+1,S=v+1;r.push(_,E,S),r.push(M,S,E)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var vt=class n extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],b=[],p=[];for(let m=0;m<u;m++){let x=m*d-a;for(let y=0;y<c;y++){let v=y*h-r;g.push(v,-x,0),b.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let y=x+c*m,v=x+c*(m+1),_=x+1+c*(m+1),E=x+1+c*m;f.push(y,v,E),f.push(v,_,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},No=class n extends ht{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new G,g=new ye;for(let b=0;b<=s;b++){for(let p=0;p<=i;p++){let m=r+p/i*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let b=0;b<s;b++){let p=b*(i+1);for(let m=0;m<i;m++){let x=m+p,y=x,v=x+i+1,_=x+i+2,E=x+1;o.push(y,v,E),o.push(v,_,E)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Uo=class n extends ht{constructor(e=new Ai([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;zi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];zi.isClockWise(x)===!0&&(g[p]=x.reverse())}let b=zi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=b.length;p<m;p++){let x=b[p],y=x[0]+h,v=x[1]+h,_=x[2]+h;i.push(y,v,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ux(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ux(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var an=class n extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new G,d=new G,f=[],g=[],b=[],p=[];for(let m=0;m<=i;m++){let x=[],y=m/i,v=a+y*o,_=e*Math.cos(v),E=Math.sqrt(e*e-_*_),M=0;m===0&&a===0?M=.5/t:m===i&&l===Math.PI&&(M=-.5/t);for(let S=0;S<=t;S++){let w=S/t,R=s+w*r;h.x=-E*Math.cos(R),h.y=_,h.z=E*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),p.push(w+M,1-y),x.push(c++)}u.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let y=u[m][x+1],v=u[m][x],_=u[m+1][x],E=u[m+1][x+1];(m!==0||a>0)&&f.push(y,v,E),(m!==i-1||l<Math.PI)&&f.push(v,_,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ns=class n extends ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new G,f=new G,g=new G;for(let b=0;b<=i;b++){let p=a+b/i*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(b/i)}}for(let b=1;b<=i;b++)for(let p=1;p<=s;p++){let m=(s+1)*b+p-1,x=(s+1)*(b-1)+p-1,y=(s+1)*(b-1)+p,v=(s+1)*b+p;l.push(m,x,v),l.push(x,y,v)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Us=class n extends ht{constructor(e=new Co(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new ye,u=new G,h=[],d=[],f=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function b(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),x(),m()}function p(y){u=e.getPointAt(y/t,u);let v=a.normals[y],_=a.binormals[y];for(let E=0;E<=s;E++){let M=E/s*Math.PI*2,S=Math.sin(M),w=-Math.cos(M);l.x=w*v.x+S*_.x,l.y=w*v.y+S*_.y,l.z=w*v.z+S*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let _=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),M=(s+1)*y+v,S=(s+1)*(y-1)+v;g.push(_,E,S),g.push(E,M,S)}}function x(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Up(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Up(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=yr(n[t]);for(let s in i)e[s]=i[s]}return e}function Up(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Of(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Uh={clone:yr,merge:Nn},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ks=class extends Se{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pn=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fc=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends Os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zu:r=e,o=2*t-i;break;case $u:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zu:a=e,l=2*i-t;break;case $u:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),b=g*g,p=b*g,m=-d*p+2*d*b-d*g,x=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*b+.5*g,v=f*p-f*b;for(let _=0;_!==o;++_)r[_]=m*a[u+_]+x*a[c+_]+y*a[l+_]+v*a[h+_];return r}},kc=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Oc=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bc=class extends Os{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),b=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let b=a[c+g],p=a[l+g],m=f*d+g*2,x=h[m],y=h[m+1],v=e*d+g*2,_=u[v],E=u[v+1],M=gx(i,t,x,_,s);r[g]=Fm(M,b,y,E,p)}return r}};function Fm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function mx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function gx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Fm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=mx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),sc(e.settings)&&(i.settings={inTangents:Kr(e.settings.inTangents,Array),outTangents:Kr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break;case Ju:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;sc(this.settings)&&(kp(this.settings.inTangents,e),kp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;sc(this.settings)&&(Op(this.settings.inTangents,e),Op(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&nb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Op(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=xc;var Bs=class extends ai{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=uo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};zc.prototype.ValueTypeName="color";var Hc=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="number";var Gc=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ko=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends ai{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=uo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};Vc.prototype.ValueTypeName="vector";var cc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Bp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Bp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nm=new Wc,ba=class{constructor(e){this.manager=e!==void 0?e:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=new WeakMap,qc=class extends ba{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=cc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Zr.get(a);h===void 0&&(h=[],Zr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ia("img");function l(){u(),t&&t(this);let h=Zr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Zr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),cc.remove(`image:${e}`);let d=Zr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var xa=class extends ba{constructor(e){super(e)}load(e,t,i,s){let r=new Ln,a=new qc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},pr=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gi=class extends pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ju=new Qe,zp=new G,Hp=new G,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zp.setFromMatrixPosition(e.matrixWorld),t.position.copy(zp),Hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ju,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===na||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=new G,ac=new dn,Bi=new G,Oo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,ac,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rc,ac,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new G,Gp=new ye,Vp=new ye,sn=class extends Oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Gp,Vp),t.subVectors(Vp,Gp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sf=class extends va{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=lr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ri=class extends pr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rf=class extends va{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},ds=class extends pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bo=class extends Oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends va{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $r=-90,Qr=1,ya=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn($r,Qr,e,t);s.layers=this.layers,this.add(s);let r=new sn($r,Qr,e,t);r.layers=this.layers,this.add(r);let a=new sn($r,Qr,e,t);a.layers=this.layers,this.add(a);let o=new sn($r,Qr,e,t);o.layers=this.layers,this.add(o);let l=new sn($r,Qr,e,t);l.layers=this.layers,this.add(l);let c=new sn($r,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Xc=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bf="\\[\\]\\.:\\/",bx=new RegExp("["+Bf+"]","g"),zf="[^"+Bf+"]",xx="[^"+Bf.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",zf),yx=/(WCOD+)?/.source.replace("WCOD",xx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zf),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zf),Sx=new RegExp("^"+vx+yx+Mx+_x+"$"),Ex=["material","materials","bones","map"],of=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(e){let t=Sx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ex.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=of;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BE=new Float32Array(1);var Wp=new Qe,zo=class{constructor(e,t,i=0,s=1/0){this.ray=new Ps(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wp),this}intersectObject(e,t=!0,i=[]){return lf(e,this,i,t),i.sort(qp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)lf(e[s],this,i,t);return i.sort(qp),i}};function qp(n,e){return n.distance-e.distance}function lf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)lf(r[a],e,t,!0)}}var cf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Hf(n,e,t,i){let s=wx(i);switch(t){case Tf:return n*e;case th:return n*e/s.components*s.byteLength;case nh:return n*e/s.components*s.byteLength;case Gs:return n*e*2/s.components*s.byteLength;case ih:return n*e*2/s.components*s.byteLength;case Af:return n*e*3/s.components*s.byteLength;case fi:return n*e*4/s.components*s.byteLength;case sh:return n*e*4/s.components*s.byteLength;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(n,16)*Math.max(e,8)/4;case rh:case oh:return Math.max(n,8)*Math.max(e,8)/2;case ch:case hh:case fh:case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uh:case Xo:case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dh:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jo:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wx(n){switch(n){case Kn:case _f:return{byteLength:1,components:1};case Ea:case Sf:case Ii:return{byteLength:2,components:1};case Qc:case eh:return{byteLength:2,components:4};case Pi:case $c:case oi:return{byteLength:4,components:1};case Ef:case wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function i0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Px(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],b=h[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let b=h[f];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e1=`#define PI 3.141592653589793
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
} // validated`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_1=`#ifdef USE_ENVMAP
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
#endif`,S1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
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
#endif`,R1=`uniform sampler2D dfgLUT;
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
}`,C1=`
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W1=`#if defined( USE_MORPHCOLORS )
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
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform float backgroundBlurriness;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`#define DISTANCE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,jv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Jv=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,ey=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ny=`#define TOON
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
}`,iy=`#define TOON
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
}`,sy=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ly=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Ix,alphahash_pars_fragment:Dx,alphamap_fragment:Lx,alphamap_pars_fragment:Fx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:kx,aomap_pars_fragment:Ox,batching_pars_vertex:Bx,batching_vertex:zx,begin_vertex:Hx,beginnormal_vertex:Gx,bsdfs:Vx,iridescence_fragment:Wx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Jx,color_fragment:Kx,color_pars_fragment:Zx,color_pars_vertex:$x,color_vertex:Qx,common:e1,defaultnormal_vertex:t1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:s1,emissivemap_pars_fragment:r1,colorspace_fragment:a1,colorspace_pars_fragment:o1,envmap_fragment:l1,envmap_common_pars_fragment:c1,envmap_pars_fragment:h1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:_1,envmap_vertex:f1,fog_vertex:d1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:b1,lightmap_pars_fragment:x1,lights_lambert_fragment:v1,lights_lambert_pars_fragment:y1,lights_pars_begin:M1,lights_toon_fragment:S1,lights_toon_pars_fragment:E1,lights_phong_fragment:w1,lights_phong_pars_fragment:T1,lights_physical_fragment:A1,lights_physical_pars_fragment:R1,lights_fragment_begin:C1,lights_fragment_maps:P1,lights_fragment_end:I1,lightprobes_pars_fragment:D1,logdepthbuf_fragment:L1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:U1,map_fragment:k1,map_pars_fragment:O1,map_particle_fragment:B1,map_particle_pars_fragment:z1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:G1,morphinstance_vertex:V1,morphcolor_vertex:W1,morphnormal_vertex:q1,morphtarget_pars_vertex:X1,morphtarget_vertex:j1,normal_fragment_begin:Y1,normal_fragment_maps:J1,normal_pars_fragment:K1,normal_pars_vertex:Z1,normal_vertex:$1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:av,project_vertex:ov,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:dv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:bv,skinning_vertex:xv,skinnormal_vertex:vv,specularmap_fragment:yv,specularmap_pars_fragment:Mv,tonemapping_fragment:_v,tonemapping_pars_fragment:Sv,transmission_fragment:Ev,transmission_pars_fragment:wv,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Rv,worldpos_vertex:Cv,background_vert:Pv,background_frag:Iv,backgroundCube_vert:Dv,backgroundCube_frag:Lv,cube_vert:Fv,cube_frag:Nv,depth_vert:Uv,depth_frag:kv,distance_vert:Ov,distance_frag:Bv,equirect_vert:zv,equirect_frag:Hv,linedashed_vert:Gv,linedashed_frag:Vv,meshbasic_vert:Wv,meshbasic_frag:qv,meshlambert_vert:Xv,meshlambert_frag:jv,meshmatcap_vert:Yv,meshmatcap_frag:Jv,meshnormal_vert:Kv,meshnormal_frag:Zv,meshphong_vert:$v,meshphong_frag:Qv,meshphysical_vert:ey,meshphysical_frag:ty,meshtoon_vert:ny,meshtoon_frag:iy,points_vert:sy,points_frag:ry,shadow_vert:ay,shadow_frag:oy,sprite_vert:ly,sprite_frag:cy},Be={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Yi={basic:{uniforms:Nn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Nn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Nn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Nn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Nn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Nn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Nn([Be.points,Be.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Nn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Nn([Be.common,Be.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Nn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Nn([Be.sprite,Be.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Nn([Be.common,Be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Nn([Be.lights,Be.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Yi.physical={uniforms:Nn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var kh={r:0,b:0,g:0},hy=new Qe,s0=new lt;s0.set(-1,0,0,0,1,0,0,0,1);function uy(n,e,t,i,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=e.get(y,v)}return y}function g(x){let y=!1,v=f(x);v===null?p(a,o):v&&v.isColor&&(p(v,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(x,y){let v=f(y);v&&v.isCubeTexture?(c===void 0&&(c=new _e(new Lt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:yr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(s0),c.material.toneMapped=wt.getTransfer(v.colorSpace)!==kt,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _e(new vt(2,2),new Qt({name:"BackgroundMaterial",uniforms:yr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=wt.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(kh,Of(n)),t.buffers.color.setClear(kh.r,kh.g,kh.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:b,dispose:m}}function fy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(A,I,V,C,D){let H=!1,z=h(A,C,V,I);r!==z&&(r=z,c(r.object)),H=f(A,C,V,D),H&&g(A,C,V,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(A,I,V,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,I,V,C){let D=C.wireframe===!0,H=i[I.id];H===void 0&&(H={},i[I.id]=H);let z=A.isInstancedMesh===!0?A.id:0,J=H[z];J===void 0&&(J={},H[z]=J);let X=J[V.id];X===void 0&&(X={},J[V.id]=X);let ne=X[D];return ne===void 0&&(ne=d(l()),X[D]=ne),ne}function d(A){let I=[],V=[],C=[];for(let D=0;D<t;D++)I[D]=0,V[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,I,V,C){let D=r.attributes,H=I.attributes,z=0,J=V.getAttributes();for(let X in J)if(J[X].location>=0){let T=D[X],B=H[X];if(B===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),T===void 0||T.attribute!==B||B&&T.data!==B.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(A,I,V,C){let D={},H=I.attributes,z=0,J=V.getAttributes();for(let X in J)if(J[X].location>=0){let T=H[X];T===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(T=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(T=A.instanceColor));let B={};B.attribute=T,T&&T.data&&(B.data=T.data),D[X]=B,z++}r.attributes=D,r.attributesNum=z,r.index=C}function b(){let A=r.newAttributes;for(let I=0,V=A.length;I<V;I++)A[I]=0}function p(A){m(A,0)}function m(A,I){let V=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;V[A]=1,C[A]===0&&(n.enableVertexAttribArray(A),C[A]=1),D[A]!==I&&(n.vertexAttribDivisor(A,I),D[A]=I)}function x(){let A=r.newAttributes,I=r.enabledAttributes;for(let V=0,C=I.length;V<C;V++)I[V]!==A[V]&&(n.disableVertexAttribArray(V),I[V]=0)}function y(A,I,V,C,D,H,z){z===!0?n.vertexAttribIPointer(A,I,V,D,H):n.vertexAttribPointer(A,I,V,C,D,H)}function v(A,I,V,C){b();let D=C.attributes,H=V.getAttributes(),z=I.defaultAttributeValues;for(let J in H){let X=H[J];if(X.location>=0){let ne=D[J];if(ne===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor)),ne!==void 0){let T=ne.normalized,B=ne.itemSize,Y=e.get(ne);if(Y===void 0)continue;let O=Y.buffer,te=Y.type,ie=Y.bytesPerElement,U=te===n.INT||te===n.UNSIGNED_INT||ne.gpuType===$c;if(ne.isInterleavedBufferAttribute){let F=ne.data,j=F.isInterleavedBuffer===!0?F.stride:F.itemSize,Q=ne.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)m(X.location+se,F.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let se=0;se<X.locationSize;se++)p(X.location+se);n.bindBuffer(n.ARRAY_BUFFER,O);for(let se=0;se<X.locationSize;se++)y(X.location+se,B/X.locationSize,te,T,j*ie,(Q+B/X.locationSize*se)*ie,U)}else{if(ne.isInstancedBufferAttribute){for(let F=0;F<X.locationSize;F++)m(X.location+F,ne.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let F=0;F<X.locationSize;F++)p(X.location+F);n.bindBuffer(n.ARRAY_BUFFER,O);for(let F=0;F<X.locationSize;F++)y(X.location+F,B/X.locationSize,te,T,B*ie,B/X.locationSize*F*ie,U)}}else if(z!==void 0){let T=z[J];if(T!==void 0)switch(T.length){case 2:n.vertexAttrib2fv(X.location,T);break;case 3:n.vertexAttrib3fv(X.location,T);break;case 4:n.vertexAttrib4fv(X.location,T);break;default:n.vertexAttrib1fv(X.location,T)}}}}x()}function _(){w();for(let A in i){let I=i[A];for(let V in I){let C=I[V];for(let D in C){let H=C[D];for(let z in H)u(H[z].object),delete H[z];delete C[D]}}delete i[A]}}function E(A){if(i[A.id]===void 0)return;let I=i[A.id];for(let V in I){let C=I[V];for(let D in C){let H=C[D];for(let z in H)u(H[z].object),delete H[z];delete C[D]}}delete i[A.id]}function M(A){for(let I in i){let V=i[I];for(let C in V){let D=V[C];if(D[A.id]===void 0)continue;let H=D[A.id];for(let z in H)u(H[z].object),delete H[z];delete D[A.id]}}}function S(A){for(let I in i){let V=i[I],C=A.isInstancedMesh===!0?A.id:0,D=V[C];if(D!==void 0){for(let H in D){let z=D[H];for(let J in z)u(z[J].object),delete z[J];delete D[H]}delete V[C],Object.keys(V).length===0&&delete i[I]}}}function w(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:p,disableUnusedAttributes:x}}function dy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function py(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==fi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let S=M===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Kn&&M!==oi&&!S&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:_,samples:E}}function my(n){let e=this,t=null,i=0,s=!1,r=!1,a=new wi,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let x=r?0:i,y=x*4,v=m.clippingState||null;l.value=v,v=u(g,d,y,f);for(let _=0;_!==y;++_)v[_]=t[_];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=l.value,g!==!0||p===null){let m=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=f;y!==b;++y,v+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var $o=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:gr});r.uniforms.tEquirect.value=t;let a=new _e(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=An),new ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Um=256,gy=3,by=20,r0=256,a0=16,xy=3,vy=new G,yy=new Ne,Ji=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ya(1,10,null),this._boxMesh=new _e(new Lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=vy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(yy));let p=new ya(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Um,Ff(e))}_fromTexture(e,t){e.mapping===xr||e.mapping===Sa?this._setSize(e.image.length===0?Um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=km(e,!1,!1),i=Math.log2(e)-gy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=km(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xr||e.mapping===Sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=My(),this._integrationMaterial=_y());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/a0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-xy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(r0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function km(n,e,t){return new $o(n,{minFilter:Ci,generateMipmaps:e,type:Ii,colorSpace:fo,depthBuffer:t})}function Qo(n,e,t){return new Qt({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Jt,blending:gr,depthTest:!1,depthWrite:!1})}function My(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r0}u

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
	`)}function _y(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function Sy(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${by}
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
	`)}function Om(){return Qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bm(){return Qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ey(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Jc||f===Kc)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new $o(g.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Jc||f===Kc,b=f===xr||f===Sa;if(g||b){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ji(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||b&&x&&l(x)?(i===null&&(i=new Ji(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Jc?d.mapping=xr:f===Kc&&(d.mapping=Sa),d}function l(d){let f=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function wy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function Ty(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){let b=g.attributes;for(let p in b)e.update(b[p],n.ARRAY_BUFFER)}function h(g){let b=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=b!==null?b.array.length:p.array.length/3-1,y=p.count>=65535?vo:xo,v=new y(Math.ceil(x/3)*6,1),_=v.array;if(b!==null){let M=b.array;m=b.version;for(let S=0,w=0;S<x;S+=3){let R=M[S+0],A=M[S+1],I=M[S+2];_[w++]=R,_[w++]=A,_[w++]=A,_[w++]=I,_[w++]=I,_[w++]=R}}else{m=p.version;for(let M=0,S=0;M<x;M+=3){let w=M+0,R=M+1,A=M+2;_[S++]=w,_[S++]=R,_[S++]=R,_[S++]=A,_[S++]=A,_[S++]=w}}v.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,v)}function d(g){let b=r.get(g);if(b){let p=g.index;p!==null&&b.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Ay(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let b=0;for(let p=0;p<f;p++)b+=d[p];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ry(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cy(n,e,t){let i=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let w=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let v=o.attributes.position.count*y,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*_*4*h),M=new go(E,v,_,h);M.type=oi,M.needsUpdate=!0;let S=y*4;for(let R=0;R<h;R++){let A=p[R],I=m[R],V=x[R],C=v*_*4*R;for(let D=0;D<A.count;D++){let H=D*S;f===!0&&(s.fromBufferAttribute(A,D),E[C+H+0]=s.x,E[C+H+1]=s.y,E[C+H+2]=s.z,E[C+H+3]=0),g===!0&&(s.fromBufferAttribute(I,D),E[C+H+4]=s.x,E[C+H+5]=s.y,E[C+H+6]=s.z,E[C+H+7]=0),b===!0&&(s.fromBufferAttribute(V,D),E[C+H+8]=s.x,E[C+H+9]=s.y,E[C+H+10]=s.z,E[C+H+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new ye(v,_)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Py(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Iy={[mf]:"LINEAR_TONE_MAPPING",[gf]:"REINHARD_TONE_MAPPING",[bf]:"CINEON_TONE_MAPPING",[ms]:"ACES_FILMIC_TONE_MAPPING",[vf]:"AGX_TONE_MAPPING",[yf]:"NEUTRAL_TONE_MAPPING",[xf]:"CUSTOM_TONE_MAPPING"};function Dy(n,e,t,i,s,r){let a=new ni(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ht;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));let h=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _e(u,h),f=new Bo(-1,1,1,-1,0,1),g=null,b=null,p=!1,m,x=null,y=[],v=!1;this.setSize=function(_,E){a.setSize(_,E),o!==null&&o.setSize(_,E),l!==null&&l.setSize(_,E);for(let M=0;M<y.length;M++){let S=y[M];S.setSize&&S.setSize(_,E)}},this.setEffects=function(_){y=_,v=y.length>0&&y[0].isRenderPass===!0;let E=a.width,M=a.height;y.length>0&&o===null&&(o=new ni(E,M,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new ni(E,M,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&y.some(w=>w.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new us(E,M),r===!0&&(c.format=gs,c.type=vr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let w=0;w<y.length;w++){let R=y[w];R.setSize&&R.setSize(E,M),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,E){if(p||_.toneMapping===Wi&&y.length===0)return!1;if(x=E,E!==null){let M=E.width,S=E.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return v===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=Wi,!0},this.hasRenderPass=function(){return v},this.end=function(_,E){_.toneMapping=m,p=!0;let M=a,S=o;for(let w=0;w<y.length;w++){let R=y[w];R.enabled!==!1&&(R.render(_,S,M,E),R.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(g!==_.outputColorSpace||b!==_.toneMapping){g=_.outputColorSpace,b=_.toneMapping,h.defines={},wt.getTransfer(g)===kt&&(h.defines.SRGB_TRANSFER="");let w=Iy[b];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(x),_.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var o0=new Ln,l0=new us(1,1),c0=new Eo(1),h0=new go,u0=new Mc,f0=new So,zm=[],Hm=[],Gm=new Float32Array(16),Vm=new Float32Array(9),Wm=new Float32Array(4);function Ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zm[s];if(r===void 0&&(r=new Float32Array(s),zm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bh(n,e){let t=Hm[e];t===void 0&&(t=new Int32Array(e),Hm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Wm.set(i),n.uniformMatrix2fv(this.addr,!1,Wm),gn(t,i)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Vm.set(i),n.uniformMatrix3fv(this.addr,!1,Vm),gn(t,i)}}function By(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Gm.set(i),n.uniformMatrix4fv(this.addr,!1,Gm),gn(t,i)}}function zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function Wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function zh(n){return n.version===0&&(n.compareFunction=Pf,n.needsUpdate=!0),n}function Yy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zh(l0):r=o0,t.setTexture2D(e||r,s)}function Jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||u0,s)}function Ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zh(c0):r=f0,t.setTextureCube(e||r,s)}function Zy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||h0,s)}function $y(n){switch(n){case 5126:return Ly;case 35664:return Fy;case 35665:return Ny;case 35666:return Uy;case 35674:return ky;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return Gy;case 35669:case 35673:return Vy;case 5125:return Wy;case 36294:return qy;case 36295:return Xy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Zy}}function Qy(n,e){n.uniform1fv(this.addr,e)}function eM(n,e){let t=Ta(e,this.size,2);n.uniform2fv(this.addr,t)}function tM(n,e){let t=Ta(e,this.size,3);n.uniform3fv(this.addr,t)}function nM(n,e){let t=Ta(e,this.size,4);n.uniform4fv(this.addr,t)}function iM(n,e){let t=Ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sM(n,e){let t=Ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rM(n,e){let t=Ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function aM(n,e){n.uniform1iv(this.addr,e)}function oM(n,e){n.uniform2iv(this.addr,e)}function lM(n,e){n.uniform3iv(this.addr,e)}function cM(n,e){n.uniform4iv(this.addr,e)}function hM(n,e){n.uniform1uiv(this.addr,e)}function uM(n,e){n.uniform2uiv(this.addr,e)}function fM(n,e){n.uniform3uiv(this.addr,e)}function dM(n,e){n.uniform4uiv(this.addr,e)}function pM(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zh(l0):a=o0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function mM(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||u0,r[a])}function gM(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zh(c0):a=f0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bM(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||h0,r[a])}function xM(n){switch(n){case 5126:return Qy;case 35664:return eM;case 35665:return tM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return aM;case 35667:case 35671:return oM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return bM}}var Wf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$y(t.type)}},qf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xM(t.type)}},Xf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Gf=/(\w+)(\])?(\[|\.)?/g;function qm(n,e){n.seq.push(e),n.map[e.id]=e}function vM(n,e,t){let i=n.name,s=i.length;for(Gf.lastIndex=0;;){let r=Gf.exec(i),a=Gf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qm(t,c===void 0?new Wf(o,n,e):new qf(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Xf(o),qm(t,h)),t=h}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Xm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yM=37297,MM=0;function _M(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var jm=new lt;function SM(n){wt._getMatrix(jm,wt.workingColorSpace,n);let e=`mat3( ${jm.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case po:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ym(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_M(n.getShaderSource(e),o)}else return r}function EM(n,e){let t=SM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wM={[mf]:"Linear",[gf]:"Reinhard",[bf]:"Cineon",[ms]:"ACESFilmic",[vf]:"AgX",[yf]:"Neutral",[xf]:"Custom"};function TM(n,e){let t=wM[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oh=new G;function AM(){wt.getLuminanceCoefficients(Oh);let n=Oh.x.toFixed(4),e=Oh.y.toFixed(4),t=Oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function CM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Zo(n){return n!==""}function Jm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Km(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jf(n){return n.replace(IM,DM)}function DM(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jf(t)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(n){return n.replace(LM,FM)}function FM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $m(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var NM={[ps]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function UM(n){return NM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kM={[Sa]:"ENVMAP_MODE_REFRACTION"};function OM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":kM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BM={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[fm]:"ENVMAP_BLENDING_MIX",[dm]:"ENVMAP_BLENDING_ADD"};function zM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":BM[n.combine]||"ENVMAP_BLENDING_NONE"}function HM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=UM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=OM(t),h=zM(t),d=RM(t),f=CM(r),g=s.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zo).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zo).join(`
`),p.length>0&&(p+=`
`)):(b=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),p=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Wi?TM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,EM("linearToOutputTexel",t.outputColorSpace),AM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),a=jf(a),a=Jm(a,t),a=Km(a,t),o=jf(o),o=Jm(o,t),o=Km(o,t),a=Zm(a),o=Zm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+b+a,y=m+p+o,v=Xm(s,s.VERTEX_SHADER,x),_=Xm(s,s.FRAGMENT_SHADER,y);s.attachShader(g,v),s.attachShader(g,_),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(v)||"",V=s.getShaderInfoLog(_)||"",C=A.trim(),D=I.trim(),H=V.trim(),z=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,_);else{let X=Ym(s,v,"vertex"),ne=Ym(s,_,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+X+`
`+ne)}else C!==""?$e("WebGLProgram: Program Info Log:",C):(D===""||H==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:C,vertexShader:{log:D,prefix:b},fragmentShader:{log:H,prefix:p}})}s.deleteShader(v),s.deleteShader(_),M=new wa(s,g),S=PM(s,g)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,yM)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=_,this}var GM=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jf(e),t.set(e,i)),i}},Jf=class{constructor(e){this.id=GM++,this.code=e,this.usedTimes=0}};function VM(n){return n===Gs||n===Xo||n===jo}function WM(n,e,t,i,s,r){let a=new aa,o=new Yf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,w,R,A,I){let V=R.fog,C=A.geometry,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,z=e.get(M.envMap||D,H),J=d[M.type],X=i.precision;M.precision!==null&&(X=i.getMaxPrecision(M.precision),X!==M.precision&&$e("WebGLProgram.getParameters:",M.precision,"not supported, using",X,"instead."));let ne=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,T=ne!==void 0?ne.length:0,B=0;C.morphAttributes.position!==void 0&&(B=1),C.morphAttributes.normal!==void 0&&(B=2),C.morphAttributes.color!==void 0&&(B=3);let Y,O,te,ie;if(J){let Oe=Yi[J];Y=Oe.vertexShader,O=Oe.fragmentShader}else{Y=M.vertexShader,O=M.fragmentShader;let Oe=o.getVertexShaderStage(M),zt=o.getFragmentShaderStage(M);o.update(M,Oe,zt),te=Oe.id,ie=zt.id}let U=n.getRenderTarget(),F=n.state.buffers.depth.getReversed(),j=A.isInstancedMesh===!0,Q=A.isBatchedMesh===!0,se=!!M.map,oe=!!M.matcap,pe=!!z,$=pe&&z.isPMREMTexture===!0,ue=!!M.aoMap,ce=!!M.lightMap,ve=!!M.bumpMap&&M.wireframe===!1,fe=!!M.normalMap,ke=!!M.displacementMap,Me=!!M.emissiveMap,je=!!M.metalnessMap,tt=!!M.roughnessMap,mt=M.anisotropy>0,Z=M.clearcoat>0,qt=M.diffuseRoughness>0,dt=M.dispersion>0,Ut=M.retroreflectivity>0,Ce=M.iridescence>0,$t=M.sheen>0,Ke=M.transmission>0,it=mt&&!!M.anisotropyMap,W=Z&&!!M.clearcoatMap,L=Z&&!!M.clearcoatNormalMap,ae=Z&&!!M.clearcoatRoughnessMap,Ee=qt&&!!M.diffuseRoughnessMap,xe=Ce&&!!M.iridescenceMap,Ae=Ce&&!!M.iridescenceThicknessMap,Le=$t&&!!M.sheenColorMap,me=$t&&!!M.sheenRoughnessMap,ge=!!M.specularMap,Pe=!!M.specularColorMap,K=!!M.specularIntensityMap,be=Ke&&!!M.transmissionMap,de=Ke&&!!M.thicknessMap,Ie=!!M.gradientMap,Te=!!M.alphaMap,Re=M.alphaTest>0,Ze=!!M.alphaHash,gt=!!M.extensions,we=Wi;M.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(we=n.toneMapping);let et=$?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,pt={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Y,fragmentShader:O,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:ie,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:X,batching:Q,batchingColor:Q&&A._colorsTexture!==null,instancing:j,instancingColor:j&&A.instanceColor!==null,instancingMorph:j&&A.morphTexture!==null,outputColorSpace:U===null?n.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:se,matcap:oe,envMap:pe,envMapMode:pe&&z.mapping,envMapPMREM:$,envMapMaxLod:$?et.length-1:null,envMapSize:$?et[0].width:null,aoMap:ue,lightMap:ce,bumpMap:ve,normalMap:fe,displacementMap:ke,emissiveMap:Me,normalMapObjectSpace:fe&&M.normalMapType===bm,normalMapTangentSpace:fe&&M.normalMapType===Yo,packedNormalMap:fe&&M.normalMapType===Yo&&VM(M.normalMap.format),metalnessMap:je,roughnessMap:tt,anisotropy:mt,anisotropyMap:it,clearcoat:Z,clearcoatMap:W,clearcoatNormalMap:L,clearcoatRoughnessMap:ae,diffuseRoughness:qt,diffuseRoughnessMap:Ee,dispersion:dt,retroreflection:Ut,iridescence:Ce,iridescenceMap:xe,iridescenceThicknessMap:Ae,sheen:$t,sheenColorMap:Le,sheenRoughnessMap:me,specularMap:ge,specularColorMap:Pe,specularIntensityMap:K,transmission:Ke,transmissionMap:be,thicknessMap:de,gradientMap:Ie,opaque:M.transparent===!1&&M.blending===_a&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:Re,alphaHash:Ze,combine:M.combine,mapUv:se&&f(M.map.channel),aoMapUv:ue&&f(M.aoMap.channel),lightMapUv:ce&&f(M.lightMap.channel),bumpMapUv:ve&&f(M.bumpMap.channel),normalMapUv:fe&&f(M.normalMap.channel),displacementMapUv:ke&&f(M.displacementMap.channel),emissiveMapUv:Me&&f(M.emissiveMap.channel),metalnessMapUv:je&&f(M.metalnessMap.channel),roughnessMapUv:tt&&f(M.roughnessMap.channel),anisotropyMapUv:it&&f(M.anisotropyMap.channel),clearcoatMapUv:W&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:L&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&f(M.sheenRoughnessMap.channel),specularMapUv:ge&&f(M.specularMap.channel),specularColorMapUv:Pe&&f(M.specularColorMap.channel),specularIntensityMapUv:K&&f(M.specularIntensityMap.channel),transmissionMapUv:be&&f(M.transmissionMap.channel),thicknessMapUv:de&&f(M.thicknessMap.channel),alphaMapUv:Te&&f(M.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(fe||mt),vertexNormals:!!C.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(se||Te),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||C.attributes.normal===void 0&&fe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:F,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:B,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:se&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===kt,decodeVideoTextureEmissive:Me&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===kt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:gt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&M.extensions.multiDraw===!0||Q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function b(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)S.push(w),S.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(p(S,M),m(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function p(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function m(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){let S=d[M.type],w;if(S){let R=Yi[S];w=Uh.clone(R.uniforms)}else w=M.uniforms;return w}function y(M,S){let w=u.get(S);return w!==void 0?++w.usedTimes:(w=new HM(n,S,M,s),c.push(w),u.set(S,w)),w}function v(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function _(M){o.remove(M)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:_,programs:c,dispose:E}}function qM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function XM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function e0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,b,p,m){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:m},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=p,x.group=m),e++,x}function l(d,f,g,b,p,m,x){x.reversedDepth===!0&&(p=-p);let y=o(d,f,g,b,p,m);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(d,f,g,b,p,m){let x=o(d,f,g,b,p,m);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||XM),i.length>1&&i.sort(f||Qm),s.length>1&&s.sort(f||Qm)}function h(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function jM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new e0,n.set(i,[a])):s>=r.length?(a=new e0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function YM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ne};break;case"SpotLight":t={position:new G,direction:new G,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function JM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var KM=0;function ZM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $M(n){let e=new YM,t=JM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Qe,a=new Qe;function o(c){let u=0,h=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,g=0,b=0,p=0,m=0,x=0,y=0,v=0,_=0,E=0,M=0,S=0,w=0,R=0;c.sort(ZM);for(let I=0,V=c.length;I<V;I++){let C=c[I],D=C.color,H=C.intensity,z=C.distance,J=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Gs?J=C.shadow.map.texture:J=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=D.r*H,h+=D.g*H,d+=D.b*H;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],H);R++}else if(C.isSunLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ne=C.shadow,T=t.get(C);T.shadowIntensity=ne.intensity,T.shadowBias=ne.bias,T.shadowNormalBias=ne.normalBias,T.shadowRadius=ne.radius,T.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[g]=T,i.sunShadowMap[g]=J;let B=ne.getViewportCount();for(let Y=0;Y<B;Y++)i.sunShadowMatrix[b+Y]=ne.getMatrix(Y),i.sunShadowCascade[b+Y]=ne._cascadeData[Y];b+=B,g++}i.sun[f]=X,f++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ne=C.shadow,T=t.get(C);T.shadowIntensity=ne.intensity,T.shadowBias=ne.bias,T.shadowNormalBias=ne.normalBias,T.shadowRadius=ne.radius,T.shadowMapSize=ne.mapSize,i.directionalShadow[p]=T,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=C.shadow.matrix,_++}i.directional[p]=X,p++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(D).multiplyScalar(H),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[x]=X;let ne=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,ne.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[x]=ne.matrix,C.castShadow){let T=t.get(C);T.shadowIntensity=ne.intensity,T.shadowBias=ne.bias,T.shadowNormalBias=ne.normalBias,T.shadowRadius=ne.radius,T.shadowMapSize=ne.mapSize,i.spotShadow[x]=T,i.spotShadowMap[x]=J,M++}x++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(D).multiplyScalar(H),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=X,y++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let ne=C.shadow,T=t.get(C);T.shadowIntensity=ne.intensity,T.shadowBias=ne.bias,T.shadowNormalBias=ne.normalBias,T.shadowRadius=ne.radius,T.shadowMapSize=ne.mapSize,T.shadowCameraNear=ne.camera.near,T.shadowCameraFar=ne.camera.far,i.pointShadow[m]=T,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=C.shadow.matrix,E++}i.point[m]=X,m++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(H),X.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[v]=X,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==y||A.hemiLength!==v||A.numSunShadows!==g||A.numDirectionalShadows!==_||A.numPointShadows!==E||A.numSpotShadows!==M||A.numSpotMaps!==S||A.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,A.sunLength=f,A.directionalLength=p,A.pointLength=m,A.spotLength=x,A.rectAreaLength=y,A.hemiLength=v,A.numSunShadows=g,A.numDirectionalShadows=_,A.numPointShadows=E,A.numSpotShadows=M,A.numSpotMaps=S,A.numLightProbes=R,i.version=KM++)}function l(c,u){let h=0,d=0,f=0,g=0,b=0,p=0,m=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let v=c[x];if(v.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isSpotLight){let _=i.spot[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let _=i.rectArea[b];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function t0(n){let e=new $M(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function QM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new t0(n),e.set(s,[o])):r>=a.length?(o=new t0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,n_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],i_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],n0=new Qe,Ko=new G,Vf=new G;function s_(n,e,t){let i=new Ds,s=new ye,r=new ye,a=new Ht,o=new Fc,l=new Nc,c={},u=t.maxTextureSize,h={[Hs]:Jt,[Jt]:Hs,[Pt]:Pt},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:e_,fragmentShader:t_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _e(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let m=this.type;this.render=function(E,M,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===jc&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let w=n.getRenderTarget(),R=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(gr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let V=m!==this.type;V&&M.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=E.length;C<D;C++){let H=E[C],z=H.shadow;if(z===void 0){$e("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ma){if(H.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ni(s.x,s.y,{format:Gs,type:Ii,minFilter:An,magFilter:An,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new us(s.x,s.y,oi),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=hs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En}else H.isPointLight?(z.map=new $o(s.x),z.map.depthTexture=new Eo(s.x,Pi)):(z.map=new ni(s.x,s.y),z.map.depthTexture=new us(s.x,s.y,Pi)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=hs,this.type===ps?(z.map.depthTexture.compareFunction=X?Cf:Rf,z.map.depthTexture.minFilter=An,z.map.depthTexture.magFilter=An):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ne=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,S);let T=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let B=0;B<ne;B++){let Y=z.getCamera(B);if(H.isPointLight){let O=z.camera,te=z.matrix,ie=H.distance||O.far;ie!==O.far&&(O.far=ie,O.updateProjectionMatrix()),Ko.setFromMatrixPosition(H.matrixWorld),O.position.copy(Ko),Vf.copy(O.position),Vf.add(n_[B]),O.up.copy(i_[B]),O.lookAt(Vf),O.updateMatrixWorld(),te.makeTranslation(-Ko.x,-Ko.y,-Ko.z),n0.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),z._frustum.setFromProjectionMatrix(n0,O.coordinateSystem,O.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,B),n.clear();else{B===0&&(n.setRenderTarget(z.map),n.clear());let O=z.getViewport(B);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),I.viewport(a)}i=z.getFrustum(B),v(M,S,Y,H,T,this.type)}z.isPointLightShadow!==!0&&this.type===Ma&&x(z,S),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(w,R,A)};function x(E,M){let S=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ni(s.x,s.y,{format:Gs,type:Ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,S,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,S,f,b,null)}function y(E,M,S,w){let R=null,A=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)R=A;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let I=R.uuid,V=M.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let D=C[V];D===void 0&&(D=R.clone(),C[V]=D,M.addEventListener("dispose",_)),R=D}if(R.visible=M.visible,R.wireframe=M.wireframe,w===Ma?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:h[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=n.properties.get(R);I.light=S}return R}function v(E,M,S,w,R,A){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Ma)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let C=e.update(E),D=E.material;if(Array.isArray(D)){let H=C.groups;for(let z=0,J=H.length;z<J;z++){let X=H[z],ne=D[X.materialIndex];if(ne&&ne.visible){let T=y(E,ne,w,A);E.onBeforeShadow(n,E,M,S,C,T,X),n.renderBufferDirect(S,null,C,T,E,X),E.onAfterShadow(n,E,M,S,C,T,X)}}}else if(D.visible){let H=y(E,D,w,A);E.onBeforeShadow(n,E,M,S,C,H,null),n.renderBufferDirect(S,null,C,H,E,null),E.onAfterShadow(n,E,M,S,C,H,null)}}let V=E.children;for(let C=0,D=V.length;C<D;C++)v(V[C],M,S,w,R,A)}function _(E){E.target.removeEventListener("dispose",_);for(let S in c){let w=c[S],R=E.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function r_(n,e){function t(){let K=!1,be=new Ht,de=null,Ie=new Ht(0,0,0,0);return{setMask:function(Te){de!==Te&&!K&&(n.colorMask(Te,Te,Te,Te),de=Te)},setLocked:function(Te){K=Te},setClear:function(Te,Re,Ze,gt,we){we===!0&&(Te*=gt,Re*=gt,Ze*=gt),be.set(Te,Re,Ze,gt),Ie.equals(be)===!1&&(n.clearColor(Te,Re,Ze,gt),Ie.copy(be))},reset:function(){K=!1,de=null,Ie.set(-1,0,0,0)}}}function i(){let K=!1,be=!1,de=null,Ie=null,Te=null;return{setReversed:function(Re){if(be!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),be=Re;let gt=Te;Te=null,this.setClear(gt)}},getReversed:function(){return be},setTest:function(Re){Re?F(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Re){de!==Re&&!K&&(n.depthMask(Re),de=Re)},setFunc:function(Re){if(be&&(Re=Am[Re]),Ie!==Re){switch(Re){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case ta:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=Re}},setLocked:function(Re){K=Re},setClear:function(Re){Te!==Re&&(Te=Re,be&&(Re=1-Re),n.clearDepth(Re))},reset:function(){K=!1,de=null,Ie=null,Te=null,be=!1}}}function s(){let K=!1,be=null,de=null,Ie=null,Te=null,Re=null,Ze=null,gt=null,we=null;return{setTest:function(et){K||(et?F(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(et){be!==et&&!K&&(n.stencilMask(et),be=et)},setFunc:function(et,pt,Oe){(de!==et||Ie!==pt||Te!==Oe)&&(n.stencilFunc(et,pt,Oe),de=et,Ie=pt,Te=Oe)},setOp:function(et,pt,Oe){(Re!==et||Ze!==pt||gt!==Oe)&&(n.stencilOp(et,pt,Oe),Re=et,Ze=pt,gt=Oe)},setLocked:function(et){K=et},setClear:function(et){we!==et&&(n.clearStencil(et),we=et)},reset:function(){K=!1,be=null,de=null,Ie=null,Te=null,Re=null,Ze=null,gt=null,we=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],b=null,p=!1,m=null,x=null,y=null,v=null,_=null,E=null,M=null,S=new Ne(0,0,0),w=0,R=!1,A=null,I=null,V=null,C=null,D=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let ne=null,T={},B=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),O=new Ht().fromArray(B),te=new Ht().fromArray(Y);function ie(K,be,de,Ie){let Te=new Uint8Array(4),Re=n.createTexture();n.bindTexture(K,Re),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<de;Ze++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(be+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Re}let U={};U[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(n.DEPTH_TEST),a.setFunc(ta),ve(!1),fe(hf),F(n.CULL_FACE),ue(gr);function F(K){u[K]!==!0&&(n.enable(K),u[K]=!0)}function j(K){u[K]!==!1&&(n.disable(K),u[K]=!1)}function Q(K,be){return d[K]!==be?(n.bindFramebuffer(K,be),d[K]=be,K===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=be),K===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=be),!0):!1}function se(K,be){let de=g,Ie=!1;if(K){de=f.get(be),de===void 0&&(de=[],f.set(be,de));let Te=K.textures;if(de.length!==Te.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ze=Te.length;Re<Ze;Re++)de[Re]=n.COLOR_ATTACHMENT0+Re;de.length=Te.length,Ie=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(de)}function oe(K){return b!==K?(n.useProgram(K),b=K,!0):!1}let pe={[br]:n.FUNC_ADD,[Jp]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};pe[Zp]=n.MIN,pe[$p]=n.MAX;let $={[Qp]:n.ZERO,[em]:n.ONE,[tm]:n.SRC_COLOR,[df]:n.SRC_ALPHA,[om]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[pf]:n.ONE_MINUS_SRC_ALPHA,[am]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[um]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(K,be,de,Ie,Te,Re,Ze,gt,we,et){if(K===gr){p===!0&&(j(n.BLEND),p=!1);return}if(p===!1&&(F(n.BLEND),p=!0),K!==Yp){if(K!==m||et!==R){if((x!==br||_!==br)&&(n.blendEquation(n.FUNC_ADD),x=br,_=br),et)switch(K){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vi:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",K);break}else switch(K){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uf:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ff:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",K);break}y=null,v=null,E=null,M=null,S.set(0,0,0),w=0,m=K,R=et}return}Te=Te||be,Re=Re||de,Ze=Ze||Ie,(be!==x||Te!==_)&&(n.blendEquationSeparate(pe[be],pe[Te]),x=be,_=Te),(de!==y||Ie!==v||Re!==E||Ze!==M)&&(n.blendFuncSeparate($[de],$[Ie],$[Re],$[Ze]),y=de,v=Ie,E=Re,M=Ze),(gt.equals(S)===!1||we!==w)&&(n.blendColor(gt.r,gt.g,gt.b,we),S.copy(gt),w=we),m=K,R=!1}function ce(K,be){K.side===Pt?j(n.CULL_FACE):F(n.CULL_FACE);let de=K.side===Jt;be&&(de=!de),ve(de),K.blending===_a&&K.transparent===!1?ue(gr):ue(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let Ie=K.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Me(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(K){A!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),A=K)}function fe(K){K!==Xp?(F(n.CULL_FACE),K!==I&&(K===hf?n.cullFace(n.BACK):K===jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),I=K}function ke(K){K!==V&&(z&&n.lineWidth(K),V=K)}function Me(K,be,de){K?(F(n.POLYGON_OFFSET_FILL),(C!==be||D!==de)&&(C=be,D=de,a.getReversed()&&(be=-be,de=-de),n.polygonOffset(be,de))):j(n.POLYGON_OFFSET_FILL)}function je(K){K?F(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function tt(K){K===void 0&&(K=n.TEXTURE0+H-1),ne!==K&&(n.activeTexture(K),ne=K)}function mt(K,be,de){de===void 0&&(ne===null?de=n.TEXTURE0+H-1:de=ne);let Ie=T[de];Ie===void 0&&(Ie={type:void 0,texture:void 0},T[de]=Ie),(Ie.type!==K||Ie.texture!==be)&&(ne!==de&&(n.activeTexture(de),ne=de),n.bindTexture(K,be||U[K]),Ie.type=K,Ie.texture=be)}function Z(){let K=T[ne];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function Ut(){try{n.texSubImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function it(){try{n.texStorage2D(...arguments)}catch(K){st("WebGLState:",K)}}function W(){try{n.texStorage3D(...arguments)}catch(K){st("WebGLState:",K)}}function L(){try{n.texImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function ae(){try{n.texImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function Ee(K){return h[K]!==void 0?h[K]:n.getParameter(K)}function xe(K,be){h[K]!==be&&(n.pixelStorei(K,be),h[K]=be)}function Ae(K){O.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),O.copy(K))}function Le(K){te.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),te.copy(K))}function me(K,be){let de=c.get(be);de===void 0&&(de=new WeakMap,c.set(be,de));let Ie=de.get(K);Ie===void 0&&(Ie=n.getUniformBlockIndex(be,K.name),n.uniformBlockBinding(be,Ie,Ie),de.set(K,Ie))}function ge(K,be,de){let Te=c.get(be).get(K);l[Te]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,de),l[Te]=de)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ne=null,T={},d={},l={},f=new WeakMap,g=[],b=null,p=!1,m=null,x=null,y=null,v=null,_=null,E=null,M=null,S=new Ne(0,0,0),w=0,R=!1,A=null,I=null,V=null,C=null,D=null,O.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:F,disable:j,bindFramebuffer:Q,drawBuffers:se,useProgram:oe,setBlending:ue,setMaterial:ce,setFlipSided:ve,setCullFace:fe,setLineWidth:ke,setPolygonOffset:Me,setScissorTest:je,activeTexture:tt,bindTexture:mt,unbindTexture:Z,compressedTexImage2D:qt,compressedTexImage3D:dt,texImage2D:L,texImage3D:ae,pixelStorei:xe,getParameter:Ee,updateUBOMapping:me,uniformBlockBinding:ge,texStorage2D:it,texStorage3D:W,texSubImage2D:Ut,texSubImage3D:Ce,compressedTexSubImage2D:$t,compressedTexSubImage3D:Ke,scissor:Ae,viewport:Le,reset:Pe}}function a_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,b=new FinalizationRegistry(W=>g.delete(W)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(W,L){return p?new OffscreenCanvas(W,L):ia("canvas")}function x(W,L,ae){let Ee=1,xe=it(W);if((xe.width>ae||xe.height>ae)&&(Ee=ae/Math.max(xe.width,xe.height)),Ee<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Ae=Math.floor(Ee*xe.width),Le=Math.floor(Ee*xe.height);d===void 0&&(d=m(Ae,Le));let me=L?m(Ae,Le):d;return me.width=Ae,me.height=Le,me.getContext("2d").drawImage(W,0,0,Ae,Le),$e("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Ae+"x"+Le+")."),me}else return"data"in W&&$e("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),W;return W}function y(W){return W.generateMipmaps}function v(W){n.generateMipmap(W)}function _(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(W,L,ae,Ee,xe,Ae=!1){if(W!==null){if(n[W]!==void 0)return n[W];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Le;Ee&&(Le=e.get("EXT_texture_norm16"),Le||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=L;if(L===n.RED&&(ae===n.FLOAT&&(me=n.R32F),ae===n.HALF_FLOAT&&(me=n.R16F),ae===n.UNSIGNED_BYTE&&(me=n.R8),ae===n.UNSIGNED_SHORT&&Le&&(me=Le.R16_EXT),ae===n.SHORT&&Le&&(me=Le.R16_SNORM_EXT)),L===n.RED_INTEGER&&(ae===n.UNSIGNED_BYTE&&(me=n.R8UI),ae===n.UNSIGNED_SHORT&&(me=n.R16UI),ae===n.UNSIGNED_INT&&(me=n.R32UI),ae===n.BYTE&&(me=n.R8I),ae===n.SHORT&&(me=n.R16I),ae===n.INT&&(me=n.R32I)),L===n.RG&&(ae===n.FLOAT&&(me=n.RG32F),ae===n.HALF_FLOAT&&(me=n.RG16F),ae===n.UNSIGNED_BYTE&&(me=n.RG8),ae===n.UNSIGNED_SHORT&&Le&&(me=Le.RG16_EXT),ae===n.SHORT&&Le&&(me=Le.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(ae===n.UNSIGNED_BYTE&&(me=n.RG8UI),ae===n.UNSIGNED_SHORT&&(me=n.RG16UI),ae===n.UNSIGNED_INT&&(me=n.RG32UI),ae===n.BYTE&&(me=n.RG8I),ae===n.SHORT&&(me=n.RG16I),ae===n.INT&&(me=n.RG32I)),L===n.RGB_INTEGER&&(ae===n.UNSIGNED_BYTE&&(me=n.RGB8UI),ae===n.UNSIGNED_SHORT&&(me=n.RGB16UI),ae===n.UNSIGNED_INT&&(me=n.RGB32UI),ae===n.BYTE&&(me=n.RGB8I),ae===n.SHORT&&(me=n.RGB16I),ae===n.INT&&(me=n.RGB32I)),L===n.RGBA_INTEGER&&(ae===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),ae===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),ae===n.UNSIGNED_INT&&(me=n.RGBA32UI),ae===n.BYTE&&(me=n.RGBA8I),ae===n.SHORT&&(me=n.RGBA16I),ae===n.INT&&(me=n.RGBA32I)),L===n.RGB&&(ae===n.UNSIGNED_SHORT&&Le&&(me=Le.RGB16_EXT),ae===n.SHORT&&Le&&(me=Le.RGB16_SNORM_EXT),ae===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),ae===n.UNSIGNED_INT_10F_11F_11F_REV&&(me=n.R11F_G11F_B10F)),L===n.RGBA){let ge=Ae?po:wt.getTransfer(xe);ae===n.FLOAT&&(me=n.RGBA32F),ae===n.HALF_FLOAT&&(me=n.RGBA16F),ae===n.UNSIGNED_BYTE&&(me=ge===kt?n.SRGB8_ALPHA8:n.RGBA8),ae===n.UNSIGNED_SHORT&&Le&&(me=Le.RGBA16_EXT),ae===n.SHORT&&Le&&(me=Le.RGBA16_SNORM_EXT),ae===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),ae===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function M(W,L){let ae;return W?L===null||L===Pi||L===vr?ae=n.DEPTH24_STENCIL8:L===oi?ae=n.DEPTH32F_STENCIL8:L===Ea&&(ae=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Pi||L===vr?ae=n.DEPTH_COMPONENT24:L===oi?ae=n.DEPTH_COMPONENT32F:L===Ea&&(ae=n.DEPTH_COMPONENT16),ae}function S(W,L){return y(W)===!0||W.isFramebufferTexture&&W.minFilter!==En&&W.minFilter!==An?Math.log2(Math.max(L.width,L.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?L.mipmaps.length:1}function w(W){let L=new WeakRef(W);i.get(W).__ref=L,g.add(L),b.register(W,L,L)}function R(W){let L=i.get(W).__ref;L!==void 0&&(g.delete(L),b.unregister(L))}function A(W){V(W.target)}function I(W){C(W.target)}function V(W){W.removeEventListener("dispose",A),R(W),H(W),W.isVideoTexture&&u.delete(W),W.isHTMLTexture&&h.delete(W)}function C(W){W.removeEventListener("dispose",I),R(W),J(W)}function D(){for(let W of g){let L=W.deref();L!==void 0&&(L.isRenderTarget===!0?C(L):V(L))}g.clear(),h.clear()}function H(W){let L=i.get(W);if(L.__webglInit===void 0)return;let ae=W.source,Ee=f.get(ae);if(Ee){let xe=Ee[L.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&z(W),Object.keys(Ee).length===0&&f.delete(ae)}i.remove(W)}function z(W){let L=i.get(W);n.deleteTexture(L.__webglTexture);let ae=W.source,Ee=f.get(ae);delete Ee[L.__cacheKey],a.memory.textures--}function J(W){let L=i.get(W);L.__depthDisposeCallback&&L.__depthDisposeCallback();let ae=W.depthTexture;if(ae&&ae.renderTarget===W&&V(ae),W.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(L.__webglFramebuffer[xe]))for(let Ae=0;Ae<L.__webglFramebuffer[xe].length;Ae++)n.deleteFramebuffer(L.__webglFramebuffer[xe][Ae]);else n.deleteFramebuffer(L.__webglFramebuffer[xe]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[xe])}else{if(Array.isArray(L.__webglFramebuffer))for(let xe=0;xe<L.__webglFramebuffer.length;xe++)n.deleteFramebuffer(L.__webglFramebuffer[xe]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let xe=0;xe<L.__webglColorRenderbuffer.length;xe++)L.__webglColorRenderbuffer[xe]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[xe]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Ee=W.textures;for(let xe=0,Ae=Ee.length;xe<Ae;xe++){let Le=i.get(Ee[xe]);Le.__webglTexture&&(n.deleteTexture(Le.__webglTexture),a.memory.textures--),i.remove(Ee[xe])}i.remove(W)}let X=0;function ne(){X=0}function T(){return X}function B(W){X=W}function Y(){let W=X;return W>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,W}function O(W){let L=[];return L.push(W.wrapS),L.push(W.wrapT),L.push(W.wrapR||0),L.push(W.magFilter),L.push(W.minFilter),L.push(W.anisotropy),L.push(W.internalFormat),L.push(W.format),L.push(W.type),L.push(W.generateMipmaps),L.push(W.mipmapsAutoUpdate),L.push(W.premultiplyAlpha),L.push(W.flipY),L.push(W.unpackAlignment),L.push(W.colorSpace),L.join()}function te(W,L){let ae=i.get(W);if(W.isVideoTexture&&$t(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ae.__version!==W.version){let Ee=W.image;if(Ee===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(ae,W,L);return}}else W.isExternalTexture&&(ae.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture,n.TEXTURE0+L)}function ie(W,L){let ae=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ae.__version!==W.version){ce(ae,W,L);return}else W.isExternalTexture&&(ae.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ae.__webglTexture,n.TEXTURE0+L)}function U(W,L){let ae=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ae.__version!==W.version){ce(ae,W,L);return}t.bindTexture(n.TEXTURE_3D,ae.__webglTexture,n.TEXTURE0+L)}function F(W,L){let ae=i.get(W);if(W.version>0&&ae.__version!==W.version){ve(ae,W,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture,n.TEXTURE0+L)}let j={[Hn]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},Q={[En]:n.NEAREST,[mm]:n.NEAREST_MIPMAP_NEAREST,[Ho]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},se={[vm]:n.NEVER,[Pf]:n.ALWAYS,[ym]:n.LESS,[Rf]:n.LEQUAL,[Mm]:n.EQUAL,[Cf]:n.GEQUAL,[_m]:n.GREATER,[Sm]:n.NOTEQUAL};function oe(W,L){if(L.type===oi&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===An||L.magFilter===Zc||L.magFilter===Ho||L.magFilter===Ci||L.minFilter===An||L.minFilter===Zc||L.minFilter===Ho||L.minFilter===Ci)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,j[L.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,j[L.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,j[L.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,Q[L.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,Q[L.minFilter]),L.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,se[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===En||L.minFilter!==Ho&&L.minFilter!==Ci||L.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(W,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function pe(W,L){let ae=!1;W.__webglInit===void 0&&(W.__webglInit=!0,L.addEventListener("dispose",A),w(L));let Ee=L.source,xe=f.get(Ee);xe===void 0&&(xe={},f.set(Ee,xe));let Ae=O(L);if(Ae!==W.__cacheKey){xe[Ae]===void 0&&(xe[Ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ae=!0),xe[Ae].usedTimes++;let Le=xe[W.__cacheKey];Le!==void 0&&(xe[W.__cacheKey].usedTimes--,Le.usedTimes===0&&z(L)),W.__cacheKey=Ae,W.__webglTexture=xe[Ae].texture}return ae}function $(W,L,ae){return Math.floor(Math.floor(W/ae)/L)}function ue(W,L,ae,Ee){let Ae=W.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,ae,Ee,L.data);else{Ae.sort((K,be)=>K.start-be.start);let Le=0;for(let K=1;K<Ae.length;K++){let be=Ae[Le],de=Ae[K],Ie=be.start+be.count,Te=$(de.start,L.width,4),Re=$(be.start,L.width,4);de.start<=Ie+1&&Te===Re&&$(de.start+de.count-1,L.width,4)===Te?be.count=Math.max(be.count,de.start+de.count-be.start):(++Le,Ae[Le]=de)}Ae.length=Le+1;let me=t.getParameter(n.UNPACK_ROW_LENGTH),ge=t.getParameter(n.UNPACK_SKIP_PIXELS),Pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let K=0,be=Ae.length;K<be;K++){let de=Ae[K],Ie=Math.floor(de.start/4),Te=Math.ceil(de.count/4),Re=Ie%L.width,Ze=Math.floor(Ie/L.width),gt=Te,we=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(n.TEXTURE_2D,0,Re,Ze,gt,we,ae,Ee,L.data)}W.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,me),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function ce(W,L,ae){let Ee=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ee=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Ee=n.TEXTURE_3D);let xe=pe(W,L),Ae=L.source;t.bindTexture(Ee,W.__webglTexture,n.TEXTURE0+ae);let Le=i.get(Ae);if(Ae.version!==Le.__version||xe===!0){if(t.activeTexture(n.TEXTURE0+ae),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let we=wt.getPrimaries(wt.workingColorSpace),et=L.colorSpace===Di?null:wt.getPrimaries(L.colorSpace),pt=L.colorSpace===Di||we===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}t.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let ge=x(L.image,!1,s.maxTextureSize);ge=Ke(L,ge);let Pe=r.convert(L.format,L.colorSpace),K=r.convert(L.type),be=E(L.internalFormat,Pe,K,L.normalized,L.colorSpace,L.isVideoTexture);oe(Ee,L);let de,Ie=L.mipmaps,Te=L.isVideoTexture!==!0,Re=Le.__version===void 0||xe===!0,Ze=Ae.dataReady,gt=S(L,ge);if(L.isDepthTexture)be=M(L.format===gs,L.type),Re&&(Te?t.texStorage2D(n.TEXTURE_2D,1,be,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,be,ge.width,ge.height,0,Pe,K,null));else if(L.isDataTexture)if(Ie.length>0){Te&&Re&&t.texStorage2D(n.TEXTURE_2D,gt,be,Ie[0].width,Ie[0].height);for(let we=0,et=Ie.length;we<et;we++)de=Ie[we],Te?Ze&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,de.width,de.height,Pe,K,de.data):t.texImage2D(n.TEXTURE_2D,we,be,de.width,de.height,0,Pe,K,de.data);L.generateMipmaps=!1}else Te?(Re&&t.texStorage2D(n.TEXTURE_2D,gt,be,ge.width,ge.height),Ze&&ue(L,ge,Pe,K)):t.texImage2D(n.TEXTURE_2D,0,be,ge.width,ge.height,0,Pe,K,ge.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Te&&Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,be,Ie[0].width,Ie[0].height,ge.depth);for(let we=0,et=Ie.length;we<et;we++)if(de=Ie[we],L.format!==fi)if(Pe!==null)if(Te){if(Ze)if(L.layerUpdates.size>0){let pt=Hf(de.width,de.height,L.format,L.type);for(let Oe of L.layerUpdates){let zt=de.data.subarray(Oe*pt/de.data.BYTES_PER_ELEMENT,(Oe+1)*pt/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,Oe,de.width,de.height,1,Pe,zt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,de.width,de.height,ge.depth,Pe,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,be,de.width,de.height,ge.depth,0,de.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,de.width,de.height,ge.depth,Pe,K,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,be,de.width,de.height,ge.depth,0,Pe,K,de.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Te&&Re&&t.texStorage2D(n.TEXTURE_2D,gt,be,Ie[0].width,Ie[0].height);for(let we=0,et=Ie.length;we<et;we++)de=Ie[we],L.format!==fi?Pe!==null?Te?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,de.width,de.height,Pe,de.data):t.compressedTexImage2D(n.TEXTURE_2D,we,be,de.width,de.height,0,de.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ze&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,de.width,de.height,Pe,K,de.data):t.texImage2D(n.TEXTURE_2D,we,be,de.width,de.height,0,Pe,K,de.data)}else if(L.isDataArrayTexture)if(Te){if(Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,be,ge.width,ge.height,ge.depth),Ze)if(L.layerUpdates.size>0){let we=Hf(ge.width,ge.height,L.format,L.type);for(let et of L.layerUpdates){let pt=ge.data.subarray(et*we/ge.data.BYTES_PER_ELEMENT,(et+1)*we/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ge.width,ge.height,1,Pe,K,pt)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,K,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,ge.width,ge.height,ge.depth,0,Pe,K,ge.data);else if(L.isData3DTexture)Te?(Re&&t.texStorage3D(n.TEXTURE_3D,gt,be,ge.width,ge.height,ge.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,K,ge.data)):t.texImage3D(n.TEXTURE_3D,0,be,ge.width,ge.height,ge.depth,0,Pe,K,ge.data);else if(L.isFramebufferTexture){if(Re)if(Te)t.texStorage2D(n.TEXTURE_2D,gt,be,ge.width,ge.height);else{let we=ge.width,et=ge.height;for(let pt=0;pt<gt;pt++)t.texImage2D(n.TEXTURE_2D,pt,be,we,et,0,Pe,K,null),we>>=1,et>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in n){let we=n.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),ge.parentNode!==we){we.appendChild(ge),h.add(L),we.onpaint=et=>{let pt=et.changedElements;for(let Oe of h)pt.includes(Oe.image)&&(Oe.needsUpdate=!0)},we.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ge);else{let pt=n.RGBA,Oe=n.RGBA,zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pt,Oe,zt,ge)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Te&&Re){let we=it(Ie[0]);t.texStorage2D(n.TEXTURE_2D,gt,be,we.width,we.height)}for(let we=0,et=Ie.length;we<et;we++)de=Ie[we],Te?Ze&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Pe,K,de):t.texImage2D(n.TEXTURE_2D,we,be,Pe,K,de);L.generateMipmaps=!1}else if(Te){if(Re){let we=it(ge);t.texStorage2D(n.TEXTURE_2D,gt,be,we.width,we.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,K,ge)}else t.texImage2D(n.TEXTURE_2D,0,be,Pe,K,ge);y(L)&&L.mipmapsAutoUpdate===!0&&v(Ee),Le.__version=Ae.version,L.onUpdate&&L.onUpdate(L)}W.__version=L.version}function ve(W,L,ae){if(L.image.length!==6)return;let Ee=pe(W,L),xe=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+ae);let Ae=i.get(xe);if(xe.version!==Ae.__version||Ee===!0){t.activeTexture(n.TEXTURE0+ae);let Le=wt.getPrimaries(wt.workingColorSpace),me=L.colorSpace===Di?null:wt.getPrimaries(L.colorSpace),ge=L.colorSpace===Di||Le===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Pe=L.isCompressedTexture||L.image[0].isCompressedTexture,K=L.image[0]&&L.image[0].isDataTexture,be=[];for(let Oe=0;Oe<6;Oe++)!Pe&&!K?be[Oe]=x(L.image[Oe],!0,s.maxCubemapSize):be[Oe]=K?L.image[Oe].image:L.image[Oe],be[Oe]=Ke(L,be[Oe]);let de=be[0],Ie=r.convert(L.format,L.colorSpace),Te=r.convert(L.type),Re=E(L.internalFormat,Ie,Te,L.normalized,L.colorSpace),Ze=L.isVideoTexture!==!0,gt=Ae.__version===void 0||Ee===!0,we=xe.dataReady,et=S(L,de);oe(n.TEXTURE_CUBE_MAP,L);let pt;if(L.isDepthTexture){if(Re=M(L.format===gs,L.type),gt)if(Ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Re,de.width,de.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,de.width,de.height,0,Ie,Te,null)}else if(Pe){Ze&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Re,de.width,de.height);for(let Oe=0;Oe<6;Oe++){pt=be[Oe].mipmaps;for(let zt=0;zt<pt.length;zt++){let Mn=pt[zt];L.format!==fi?Ie!==null?Ze?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt,0,0,Mn.width,Mn.height,Ie,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt,Re,Mn.width,Mn.height,0,Mn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt,0,0,Mn.width,Mn.height,Ie,Te,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt,Re,Mn.width,Mn.height,0,Ie,Te,Mn.data)}}}else{if(pt=L.mipmaps,Ze&&gt){pt.length>0&&et++;let Oe=it(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Re,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(K){Ze?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,be[Oe].width,be[Oe].height,Ie,Te,be[Oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,be[Oe].width,be[Oe].height,0,Ie,Te,be[Oe].data);for(let zt=0;zt<pt.length;zt++){let Ss=pt[zt].image[Oe].image;Ze?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt+1,0,0,Ss.width,Ss.height,Ie,Te,Ss.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt+1,Re,Ss.width,Ss.height,0,Ie,Te,Ss.data)}}else{Ze?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Ie,Te,be[Oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,Ie,Te,be[Oe]);for(let zt=0;zt<pt.length;zt++){let Mn=pt[zt];Ze?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt+1,0,0,Ie,Te,Mn.image[Oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,zt+1,Re,Ie,Te,Mn.image[Oe])}}}y(L)&&L.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Ae.__version=xe.version,L.onUpdate&&L.onUpdate(L)}W.__version=L.version}function fe(W,L,ae,Ee,xe,Ae){let Le=r.convert(ae.format,ae.colorSpace),me=r.convert(ae.type),ge=E(ae.internalFormat,Le,me,ae.normalized,ae.colorSpace),Pe=i.get(L),K=i.get(ae);if(K.__renderTarget=L,!Pe.__hasExternalTextures){let be=Math.max(1,L.width>>Ae),de=Math.max(1,L.height>>Ae);xe===n.TEXTURE_3D||xe===n.TEXTURE_2D_ARRAY?t.texImage3D(xe,Ae,ge,be,de,L.depth,0,Le,me,null):t.texImage2D(xe,Ae,ge,be,de,0,Le,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,W),Ce(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,xe,K.__webglTexture,0,Ut(L)):(xe===n.TEXTURE_2D||xe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ee,xe,K.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(W,L,ae){if(n.bindRenderbuffer(n.RENDERBUFFER,W),L.depthBuffer){let Ee=L.depthTexture,xe=Ee&&Ee.isDepthTexture?Ee.type:null,Ae=M(L.stencilBuffer,xe),Le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(L),Ae,L.width,L.height):ae?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(L),Ae,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,W)}else{let Ee=L.textures;for(let xe=0;xe<Ee.length;xe++){let Ae=Ee[xe],Le=r.convert(Ae.format,Ae.colorSpace),me=r.convert(Ae.type),ge=E(Ae.internalFormat,Le,me,Ae.normalized,Ae.colorSpace);Ce(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(L),ge,L.width,L.height):ae?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(L),ge,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,ge,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(W,L,ae){let Ee=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,W),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=i.get(L.depthTexture);xe.__renderTarget=L;let Ae=Ee?L.depthTexture.image[0]:L.depthTexture.image;(!xe.__webglTexture||Ae.width!==L.width||Ae.height!==L.height)&&(Ae.width=L.width,Ae.height=L.height,L.depthTexture.needsUpdate=!0),Ee?F(L.depthTexture,0):te(L.depthTexture,0);let Le=xe.__webglTexture,me=Ut(L),ge=Ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+ae:n.TEXTURE_2D,Pe=L.depthTexture.format===gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===hs)Ce(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pe,ge,Le,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,Pe,ge,Le,0);else if(L.depthTexture.format===gs)Ce(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pe,ge,Le,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,Pe,ge,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(W){let L=i.get(W),ae=W.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==W.depthTexture){let Ee=W.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Ee){let xe=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Ee.removeEventListener("dispose",xe)};Ee.addEventListener("dispose",xe),L.__depthDisposeCallback=xe}L.__boundDepthTexture=Ee}if(W.depthTexture&&!L.__autoAllocateDepthBuffer)if(ae)for(let Ee=0;Ee<6;Ee++)Me(L.__webglFramebuffer[Ee],W,Ee);else W.texture.mipmaps.length>0?Me(L.__webglFramebuffer[0],W,0):Me(L.__webglFramebuffer,W,0);else if(ae){L.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[Ee]),L.__webglDepthbuffer[Ee]===void 0)L.__webglDepthbuffer[Ee]=n.createRenderbuffer(),ke(L.__webglDepthbuffer[Ee],W,!1);else{let xe=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=L.__webglDepthbuffer[Ee];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,Ae)}}else if(W.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),ke(L.__webglDepthbuffer,W,!1);else{let xe=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(W,L,ae){let Ee=i.get(W);L!==void 0&&fe(Ee.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ae!==void 0&&je(W)}function mt(W){let L=W.texture,ae=i.get(W),Ee=i.get(L);W.addEventListener("dispose",I),w(W);let xe=W.textures,Ae=W.isWebGLCubeRenderTarget===!0,Le=xe.length>1;if(Le||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture()),Ee.__version=L.version,a.memory.textures++),Ae){ae.__webglFramebuffer=[];for(let me=0;me<6;me++)if(L.mipmaps.length>0){ae.__webglFramebuffer[me]=[];for(let ge=0;ge<L.mipmaps.length;ge++)ae.__webglFramebuffer[me][ge]=n.createFramebuffer()}else ae.__webglFramebuffer[me]=n.createFramebuffer()}else{if(L.mipmaps.length>0){ae.__webglFramebuffer=[];for(let me=0;me<L.mipmaps.length;me++)ae.__webglFramebuffer[me]=n.createFramebuffer()}else ae.__webglFramebuffer=n.createFramebuffer();if(Le)for(let me=0,ge=xe.length;me<ge;me++){let Pe=i.get(xe[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(W.samples>0&&Ce(W)===!1){ae.__webglMultisampledFramebuffer=n.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let me=0;me<xe.length;me++){let ge=xe[me];ae.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Pe=r.convert(ge.format,ge.colorSpace),K=r.convert(ge.type),be=E(ge.internalFormat,Pe,K,ge.normalized,ge.colorSpace,W.isXRRenderTarget===!0),de=Ut(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,be,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(ae.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(ae.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,Ee.__webglTexture),oe(n.TEXTURE_CUBE_MAP,L);for(let me=0;me<6;me++)if(L.mipmaps.length>0)for(let ge=0;ge<L.mipmaps.length;ge++)fe(ae.__webglFramebuffer[me][ge],W,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,ge);else fe(ae.__webglFramebuffer[me],W,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);y(L)?v(n.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let me=0,ge=xe.length;me<ge;me++){let Pe=xe[me],K=i.get(Pe),be=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(be=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,K.__webglTexture),oe(be,Pe),fe(ae.__webglFramebuffer,W,Pe,n.COLOR_ATTACHMENT0+me,be,0),y(Pe)&&v(be)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(me=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Ee.__webglTexture),oe(me,L),L.mipmaps.length>0)for(let ge=0;ge<L.mipmaps.length;ge++)fe(ae.__webglFramebuffer[ge],W,L,n.COLOR_ATTACHMENT0,me,ge);else fe(ae.__webglFramebuffer,W,L,n.COLOR_ATTACHMENT0,me,0);y(L)?v(me):L.mipmaps.length>0&&n.texParameteri(me,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}W.depthBuffer&&je(W)}function Z(W){let L=W.textures;for(let ae=0,Ee=L.length;ae<Ee;ae++){let xe=L[ae];if(y(xe)&&xe.mipmapsAutoUpdate===!0){let Ae=_(W),Le=i.get(xe).__webglTexture;t.bindTexture(Ae,Le),v(Ae),t.unbindTexture()}}}let qt=[];function dt(W){if(W.samples>0){if(Ce(W)===!1){let L=W.textures,ae=W.width,Ee=W.height,xe=n.COLOR_BUFFER_BIT,Ae=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(W),me=L.length>1;if(me)for(let Pe=0;Pe<L.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<L.length;Pe++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(xe|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(xe|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let K=i.get(L[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,ae,Ee,0,0,ae,Ee,xe,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+Pe),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&qt.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Pe=0;Pe<L.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let K=i.get(L[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,K,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let L=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Ut(W){return Math.min(s.maxSamples,W.samples)}function Ce(W){let L=i.get(W);return W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function $t(W){let L=a.render.frame;u.get(W)!==L&&(u.set(W,L),W.update())}function Ke(W,L){let ae=W.colorSpace,Ee=W.format,xe=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ae!==fo&&ae!==Di&&(wt.getTransfer(ae)===kt?(Ee!==fi||xe!==Kn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",ae)),L}function it(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=ne,this.getTextureUnits=T,this.setTextureUnits=B,this.setTexture2D=te,this.setTexture2DArray=ie,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=tt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ce,this.dispose=D}function o_(n,e){function t(i,s=Di){let r,a=wt.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return n.BYTE;if(i===Sf)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===Tf)return n.ALPHA;if(i===Af)return n.RGB;if(i===fi)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===gs)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===Gs)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===Go||i===Vo||i===Wo||i===qo)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===ah||i===oh||i===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===hh||i===uh||i===fh||i===dh||i===Xo||i===ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===hh)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fh)return r.COMPRESSED_R11_EAC;if(i===dh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xo)return r.COMPRESSED_RG11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mh||i===gh||i===bh||i===xh||i===vh||i===yh||i===Mh||i===_h||i===Sh||i===Eh||i===wh||i===Th||i===Ah||i===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Th)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ah)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ch||i===Ph||i===Ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ch)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Lh||i===jo||i===Fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,Kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends Hi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,b=typeof XRWebGLBinding<"u",p=new Kf,m={},x=t.getContextAttributes(),y=null,v=null,_=[],E=[],M=new ye,S=null,w=null,R=new sn;R.viewport=new Ht;let A=new sn;A.viewport=new Ht;let I=[R,A],V=new Xc,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let te=_[O];return te===void 0&&(te=new oa,_[O]=te),te.getTargetRaySpace()},this.getControllerGrip=function(O){let te=_[O];return te===void 0&&(te=new oa,_[O]=te),te.getGripSpace()},this.getHand=function(O){let te=_[O];return te===void 0&&(te=new oa,_[O]=te),te.getHandSpace()};function H(O){let te=E.indexOf(O.inputSource);if(te===-1)return;let ie=_[te];ie!==void 0&&(ie.update(O.inputSource,O.frame,c||a),ie.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let O=0;O<_.length;O++){let te=E[O];te!==null&&(E[O]=null,_[O].disconnect(te))}C=null,D=null,p.reset();for(let O in m)delete m[O];if(e.setRenderTarget(y),f=null,d=null,h=null,s=null,v=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),w!==null){let O=w.camera;O.fov=w.fov,O.zoom=w.zoom,O.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,U=null,F=null;x.depth&&(F=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?gs:hs,U=x.stencil?vr:Pi);let j={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(j),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ni(d.textureWidth,d.textureHeight,{format:fi,type:Kn,depthTexture:new us(d.textureWidth,d.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ni(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(O){for(let te=0;te<O.removed.length;te++){let ie=O.removed[te],U=E.indexOf(ie);U>=0&&(E[U]=null,_[U].disconnect(ie))}for(let te=0;te<O.added.length;te++){let ie=O.added[te],U=E.indexOf(ie);if(U===-1){for(let j=0;j<_.length;j++)if(j>=E.length){E.push(ie),U=j;break}else if(E[j]===null){E[j]=ie,U=j;break}if(U===-1)break}let F=_[U];F&&F.connect(ie)}}function X(O,te){te===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(te.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let te=O.near,ie=O.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),V.near=A.near=R.near=te,V.far=A.far=R.far=ie,(C!==V.near||D!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,D=V.far),V.layers.mask=O.layers.mask|6,R.layers.mask=V.layers.mask&-5,A.layers.mask=V.layers.mask&-3;let U=O.parent,F=V.cameras;X(V,U);for(let j=0;j<F.length;j++)X(F[j],U);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),w===null&&O.isPerspectiveCamera&&(w={camera:O,fov:O.fov,zoom:O.zoom}),ne(O,V,U)};function ne(O,te,ie){ie===null?O.matrix.copy(te.matrixWorld):(O.matrix.copy(ie.matrixWorld),O.matrix.invert(),O.matrix.multiply(te.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(te.projectionMatrix),O.projectionMatrixInverse.copy(te.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=lr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(O){return m[O]};let T=null;function B(O,te){if(u=te.getViewerPose(c||a),g=te,u!==null){let ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let U=!1;ie.length!==V.cameras.length&&(V.cameras.length=0,U=!0);for(let se=0;se<ie.length;se++){let oe=ie[se],pe=null;if(f!==null)pe=f.getViewport(oe);else{let ue=h.getViewSubImage(d,oe);pe=ue.viewport,se===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let $=I[se];$===void 0&&($=new sn,$.layers.enable(se),$.viewport=new Ht,I[se]=$),$.matrix.fromArray(oe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(oe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(pe.x,pe.y,pe.width,pe.height),se===0&&(V.matrix.copy($.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),U===!0&&V.cameras.push($)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let se=h.getDepthInformation(ie[0]);se&&se.isValid&&se.texture&&p.init(se,s.renderState)}if(F&&F.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let se=0;se<ie.length;se++){let oe=ie[se].camera;if(oe){let pe=m[oe];pe||(pe=new wo,m[oe]=pe);let $=h.getCameraImage(oe);pe.sourceTexture=$}}}}for(let ie=0;ie<_.length;ie++){let U=E[ie],F=_[ie];U!==null&&F!==void 0&&F.update(U,te,c||a)}T&&T(O,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Y=new i0;Y.setAnimationLoop(B),this.setAnimationLoop=function(O){T=O},this.dispose=function(){}}},h_=new Qe,d0=new lt;d0.set(-1,0,0,0,1,0,0,0,1);function u_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Of(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),y=x.envMap,v=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(d0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f_(n,e,t,i){let s={},r={};function a(x,y){let v=y.program;i.uniformBlockBinding(x,v,s[x.id])}function o(x,y){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",p));let _=y.program;i.updateUBOMapping(x,_);let E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let y=n.createBuffer(),v=x.__size,_=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,_),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],v=x.uniforms,_=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,M=v.length;E<M;E++){let S=v[E];if(Array.isArray(S))for(let w=0,R=S.length;w<R;w++)u(S[w],E,w,_);else u(S,E,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,y,v,_){if(d(x,y,v,_)===!0){let E=x.__offset,M=x.value;if(Array.isArray(M)){let S=0;for(let w=0;w<M.length;w++){let R=M[w],A=b(R,!0);h(R,x.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function h(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function d(x,y,v,_){let E=x.value,M=y+"_"+v;if(Array.isArray(E)){_[M]===void 0&&(_[M]=[]);let S=_[M],w=!1;for(let R=0;R<E.length;R++)f(E[R],S,R)===!0&&(w=!0);return w}return f(E,_,M)}function f(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let _=y[v];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function g(x){let y=x.uniforms,v=0,_=16;for(let M=0,S=y.length;M<S;M++){let w=Array.isArray(y[M])?y[M]:[y[M]];for(let R=0,A=w.length;R<A;R++){let I=w[R],V=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(y[M])||Array.isArray(I.value),D=v;for(let z=0,J=V.length;z<J;z++){let X=V[z],ne=b(X,C),T=v%_,B=T%ne.boundary,Y=T+B;v+=B,Y!==0&&_-Y<ne.storage&&(v+=_-Y),z===0&&(D=v),v+=ne.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((v-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let E=v%_;return E>0&&(v+=_-E),x.__size=v,x.__cache={},this}function b(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let y=x.target;y.removeEventListener("dispose",p),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function p_(){return ji===null&&(ji=new Is(d_,16,16,Gs,Ii),ji.name="DFG_LUT",ji.minFilter=An,ji.magFilter=An,ji.wrapS=ci,ji.wrapT=ci,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Vs=class{constructor(e={}){let{canvas:t=Em(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Kn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let b=f,p=new Set([sh,ih,nh]),m=new Set([Kn,Pi,Ea,vr,Qc,eh]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},_=null,E=null,M=[],S=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,I=null,V=null,C=null,D=null;this._outputColorSpace=xt;let H=0,z=0,J=null,X=-1,ne=null,T=new Ht,B=new Ht,Y=null,O=new Ne(0),te=0,ie=t.width,U=t.height,F=1,j=null,Q=null,se=new Ht(0,0,ie,U),oe=new Ht(0,0,ie,U),pe=!1,$=new Ds,ue=new _c,ce=!1,ve=!1,fe=new Qe,ke=new G,Me=new Ht,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function mt(){return J===null?F:1}let Z=i;function qt(N,ee){return t.getContext(N,ee)}let dt,Ut,Ce,$t,Ke,it,W,L,ae,Ee,xe,Ae,Le,me,ge,Pe,K,be,de,Ie,Te,Re,Ze;try{let N={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),Z===null){let ee="webgl2";if(Z=qt(ee,N),Z===null)throw qt(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(N){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),st("WebGLRenderer: "+N.message),N}function gt(){dt=new wy(Z),dt.init(),Te=new o_(Z,dt),Ut=new py(Z,dt,e,Te),Ce=new r_(Z,dt),Ut.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),V=Z.createFramebuffer(),C=Z.createFramebuffer(),D=Z.createFramebuffer(),$t=new Ry(Z),Ke=new qM,it=new a_(Z,dt,Ce,Ke,Ut,Te,$t),W=new Ey(R),L=new Px(Z),Re=new fy(Z,L),ae=new Ty(Z,L,$t,Re),Ee=new Py(Z,ae,L,Re,$t),be=new Cy(Z,Ut,it),ge=new my(Ke),xe=new WM(R,W,dt,Ut,Re,ge),Ae=new u_(R,Ke),Le=new jM,me=new QM(dt),K=new uy(R,W,Ce,Ee,g,l),Pe=new s_(R,Ee,Ut),Ze=new f_(Z,$t,Ut,Ce),de=new dy(Z,dt,$t),Ie=new Ay(Z,dt,$t),$t.programs=xe.programs,R.capabilities=Ut,R.extensions=dt,R.properties=Ke,R.renderLists=Le,R.shadowMap=Pe,R.state=Ce,R.info=$t}b!==Kn&&(w=new Dy(b,t.width,t.height,o,s,r));let we=new Zf(R,Z);this.xr=we,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let N=dt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=dt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(N){N!==void 0&&(F=N,this.setSize(ie,U,!1))},this.getSize=function(N){return N.set(ie,U)},this.setSize=function(N,ee,he=!0){if(we.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=N,U=ee,t.width=Math.floor(N*F),t.height=Math.floor(ee*F),he===!0&&(t.style.width=N+"px",t.style.height=ee+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,N,ee)},this.getDrawingBufferSize=function(N){return N.set(ie*F,U*F).floor()},this.setDrawingBufferSize=function(N,ee,he){ie=N,U=ee,F=he,t.width=Math.floor(N*he),t.height=Math.floor(ee*he),this.setViewport(0,0,N,ee)},this.setEffects=function(N){if(b===Kn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let ee=0;ee<N.length;ee++)if(N[ee].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(T)},this.getViewport=function(N){return N.copy(se)},this.setViewport=function(N,ee,he,re){N.isVector4?se.set(N.x,N.y,N.z,N.w):se.set(N,ee,he,re),Ce.viewport(T.copy(se).multiplyScalar(mt()).round())},this.getScissor=function(N){return N.copy(oe)},this.setScissor=function(N,ee,he,re){N.isVector4?oe.set(N.x,N.y,N.z,N.w):oe.set(N,ee,he,re),Ce.scissor(B.copy(oe).multiplyScalar(mt()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(N){Ce.setScissorTest(pe=N)},this.setOpaqueSort=function(N){j=N},this.setTransparentSort=function(N){Q=N},this.getClearColor=function(N){return N.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(N=!0,ee=!0,he=!0){let re=0;if(N){let le=!1;if(J!==null){let Fe=J.texture.format;le=p.has(Fe)}if(le){let Fe=J.texture.type,We=m.has(Fe),De=K.getClearColor(),ze=K.getClearAlpha(),Ye=De.r,ct=De.g,St=De.b;We?(x[0]=Ye,x[1]=ct,x[2]=St,x[3]=ze,Z.clearBufferuiv(Z.COLOR,0,x)):(y[0]=Ye,y[1]=ct,y[2]=St,y[3]=ze,Z.clearBufferiv(Z.COLOR,0,y))}else re|=Z.COLOR_BUFFER_BIT}ee&&(re|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(re|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&Z.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),I=N},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),K.dispose(),Le.dispose(),me.dispose(),it.dispose(),Ke.dispose(),W.dispose(),Ee.dispose(),ae.dispose(),Re.dispose(),Ze.dispose(),xe.dispose(),we.dispose(),we.removeEventListener("sessionstart",Hd),we.removeEventListener("sessionend",Gd),er.stop()};function et(N){N.preventDefault(),mo("WebGLRenderer: Context Lost."),A=!0}function pt(){mo("WebGLRenderer: Context Restored."),A=!1;let N=$t.autoReset,ee=Pe.enabled,he=Pe.autoUpdate,re=Pe.needsUpdate,le=Pe.type;gt(),$t.autoReset=N,Pe.enabled=ee,Pe.autoUpdate=he,Pe.needsUpdate=re,Pe.type=le}function Oe(N){st("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function zt(N){let ee=N.target;ee.removeEventListener("dispose",zt),Mn(ee)}function Mn(N){Ss(N),Ke.remove(N)}function Ss(N){let ee=Ke.get(N).programs;ee!==void 0&&(ee.forEach(function(he){xe.releaseProgram(he)}),N.isShaderMaterial&&xe.releaseShaderCache(N))}this.renderBufferDirect=function(N,ee,he,re,le,Fe){ee===null&&(ee=je);let We=le.isMesh&&le.matrixWorld.determinantAffine()<0,De=$g(N,ee,he,re,le);Ce.setMaterial(re,We);let ze=he.index,Ye=1;if(re.wireframe===!0){if(ze=ae.getWireframeAttribute(he),ze===void 0)return;Ye=2}let ct=he.drawRange,St=he.attributes.position,qe=ct.start*Ye,Et=(ct.start+ct.count)*Ye;Fe!==null&&(qe=Math.max(qe,Fe.start*Ye),Et=Math.min(Et,(Fe.start+Fe.count)*Ye)),ze!==null?(qe=Math.max(qe,0),Et=Math.min(Et,ze.count)):St!=null&&(qe=Math.max(qe,0),Et=Math.min(Et,St.count));let ln=Et-qe;if(ln<0||ln===1/0)return;Re.setup(le,re,De,he,ze);let Xt,Vt=de;if(ze!==null&&(Xt=L.get(ze),Vt=Ie,Vt.setIndex(Xt)),le.isMesh)re.wireframe===!0?(Ce.setLineWidth(re.wireframeLinewidth*mt()),Vt.setMode(Z.LINES)):Vt.setMode(Z.TRIANGLES);else if(le.isLine){let Cn=re.linewidth;Cn===void 0&&(Cn=1),Ce.setLineWidth(Cn*mt()),le.isLineSegments?Vt.setMode(Z.LINES):le.isLineLoop?Vt.setMode(Z.LINE_LOOP):Vt.setMode(Z.LINE_STRIP)}else le.isPoints?Vt.setMode(Z.POINTS):le.isSprite&&Vt.setMode(Z.TRIANGLES);if(le.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Cn=le._multiDrawStarts,Xe=le._multiDrawCounts,Bn=le._multiDrawCount,Dt=ze?L.get(ze).bytesPerElement:1,tr=Ke.get(re).currentProgram.getUniforms();for(let Pn=0;Pn<Bn;Pn++)tr.setValue(Z,"_gl_DrawID",Pn),Vt.render(Cn[Pn]/Dt,Xe[Pn])}else if(le.isInstancedMesh)Vt.renderInstances(qe,ln,le.count);else if(he.isInstancedBufferGeometry){let Cn=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Xe=Math.min(he.instanceCount,Cn);Vt.renderInstances(qe,ln,Xe)}else Vt.render(qe,ln)};function zd(N,ee,he,re){I!==null&&N.isNodeMaterial&&I.setObject(re,N),ce===!0&&ge.setState(N,he,!1),N.transparent===!0&&N.side===Pt&&N.forceSinglePass===!1?(N.side=Jt,N.needsUpdate=!0,Ya(N,ee,re),N.side=Hs,N.needsUpdate=!0,Ya(N,ee,re),N.side=Pt):Ya(N,ee,re)}this.compile=function(N,ee,he=null){he===null&&(he=N),I!==null&&I.renderStart(N,ee,he),E=me.get(he),E.init(ee),S.push(E),he.traverseVisible(function(le){le.isLight&&le.layers.test(ee.layers)&&(E.pushLight(le),le.castShadow&&E.pushShadow(le))}),N!==he&&N.traverseVisible(function(le){le.isLight&&le.layers.test(ee.layers)&&(E.pushLight(le),le.castShadow&&E.pushShadow(le))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),ve=this.localClippingEnabled,ce=ge.init(this.clippingPlanes,ve),ce===!0&&ge.setGlobalState(this.clippingPlanes,ee),I!==null&&Pe.render(E.state.shadowsArray,he,ee);let re=new Set;return N.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Fe=le.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){let De=Fe[We];zd(De,he,ee,le),re.add(De)}else zd(Fe,he,ee,le),re.add(Fe)}),E=S.pop(),I!==null&&I.renderEnd(),re},this.compileAsync=function(N,ee,he=null){let re=this.compile(N,ee,he);return new Promise(le=>{function Fe(){if(re.forEach(function(We){let ze=Ke.get(We).currentProgram;(ze===void 0||ze.isReady())&&re.delete(We)}),re.size===0){le(N);return}setTimeout(Fe,10)}dt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let vu=null;function Kg(N){vu&&vu(N)}function Hd(){er.stop()}function Gd(){er.start()}let er=new i0;er.setAnimationLoop(Kg),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(N){vu=N,we.setAnimationLoop(N),N===null?er.stop():er.start()},we.addEventListener("sessionstart",Hd),we.addEventListener("sessionend",Gd),this.render=function(N,ee){if(ee!==void 0&&ee.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(N,ee);let he=we.enabled===!0&&we.isPresenting===!0,re=w!==null&&(J===null||he)&&w.begin(R,J);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(ee),ee=we.getCamera()),N.isScene===!0&&N.onBeforeRender(R,N,ee,J),E=me.get(N,S.length),E.init(ee),E.state.textureUnits=it.getTextureUnits(),S.push(E),fe.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?ue.setFromArrayCamera(ee):$.setFromProjectionMatrix(fe,hi,ee.reversedDepth),ve=this.localClippingEnabled,ce=ge.init(this.clippingPlanes,ve),_=Le.get(N,M.length),_.init(),M.push(_),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let We=R.xr.getDepthSensingMesh();We!==null&&yu(We,ee,-1/0,R.sortObjects)}yu(N,ee,0,R.sortObjects),_.finish(),I!==null&&I.updateLights(E.state.lightsArray),R.sortObjects===!0&&_.sort(j,Q),tt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,tt&&K.addToRenderList(_,N),this.info.autoReset===!0&&this.info.reset(),ce===!0&&ge.beginShadows();let le=E.state.shadowsArray;if(Pe.render(le,N,ee),ce===!0&&ge.endShadows(),(re&&w.hasRenderPass())===!1){let We=_.opaque,De=_.transmissive;if(E.setupLights(),ee.isArrayCamera){let ze=ee.cameras;if(De.length>0)for(let Ye=0,ct=ze.length;Ye<ct;Ye++){let St=ze[Ye];Wd(We,De,N,St)}tt&&K.render(N);for(let Ye=0,ct=ze.length;Ye<ct;Ye++){let St=ze[Ye];Vd(_,N,St,St.viewport)}}else De.length>0&&Wd(We,De,N,ee),tt&&K.render(N),Vd(_,N,ee)}J!==null&&z===0&&(it.updateMultisampleRenderTarget(J),it.updateRenderTargetMipmap(J)),re&&w.end(R),N.isScene===!0&&N.onAfterRender(R,N,ee),Re.resetDefaultState(),X=-1,ne=null,S.pop(),S.length>0?(E=S[S.length-1],it.setTextureUnits(E.state.textureUnits),ce===!0&&ge.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?_=M[M.length-1]:_=null,I!==null&&I.renderEnd()};function yu(N,ee,he,re){if(N.visible===!1)return;if(N.layers.test(ee.layers)){if(N.isGroup)he=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ee);else if(N.isLight)E.pushLight(N),N.castShadow&&E.pushShadow(N);else if(N.isSprite){let We=ee.isArrayCamera?ue:$;if(!N.frustumCulled||N.intersectsFrustum(We)){re&&Me.setFromMatrixPosition(N.matrixWorld).applyMatrix4(fe);let De=Ee.update(N),ze=N.material;ze.visible&&_.push(N,De,ze,he,Me.z,null,ee)}}else if(N.isMesh||N.isLine||N.isPoints){let We=ee.isArrayCamera?ue:$;if(!N.frustumCulled||N.intersectsFrustum(We)){let De=Ee.update(N),ze=N.material;if(re&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Me.copy(N.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Me.copy(De.boundingSphere.center)),Me.applyMatrix4(N.matrixWorld).applyMatrix4(fe)),Array.isArray(ze)){let Ye=De.groups;for(let ct=0,St=Ye.length;ct<St;ct++){let qe=Ye[ct],Et=ze[qe.materialIndex];Et&&Et.visible&&_.push(N,De,Et,he,Me.z,qe,ee)}}else ze.visible&&_.push(N,De,ze,he,Me.z,null,ee)}}}let Fe=N.children;for(let We=0,De=Fe.length;We<De;We++)yu(Fe[We],ee,he,re)}function Vd(N,ee,he,re){let{opaque:le,transmissive:Fe,transparent:We}=N;E.setupLightsView(he),ce===!0&&ge.setGlobalState(R.clippingPlanes,he),re&&Ce.viewport(T.copy(re)),le.length>0&&Rl(le,ee,he),Fe.length>0&&Rl(Fe,ee,he),We.length>0&&Rl(We,ee,he),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Wd(N,ee,he,re){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[re.id]===void 0){let qe=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[re.id]=new ni(1,1,{generateMipmaps:!0,type:qe?Ii:Kn,minFilter:Ci,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Fe=E.state.transmissionRenderTarget[re.id],We=re.viewport||T;Fe.setSize(We.z*R.transmissionResolutionScale,We.w*R.transmissionResolutionScale);let De=R.getRenderTarget(),ze=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Fe),R.getClearColor(O),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),tt&&K.render(he);let ct=R.toneMapping;R.toneMapping=Wi;let St=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),E.setupLightsView(re),ce===!0&&ge.setGlobalState(R.clippingPlanes,re),Rl(N,he,re),it.updateMultisampleRenderTarget(Fe),it.updateRenderTargetMipmap(Fe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Et=0,ln=ee.length;Et<ln;Et++){let Xt=ee[Et],{object:Vt,geometry:Cn,material:Xe,group:Bn}=Xt;if(Xe.side===Pt&&Vt.layers.test(re.layers)){let Dt=Xe.side;Xe.side=Jt,Xe.needsUpdate=!0,qd(Vt,he,re,Cn,Xe,Bn),Xe.side=Dt,Xe.needsUpdate=!0,qe=!0}}qe===!0&&(it.updateMultisampleRenderTarget(Fe),it.updateRenderTargetMipmap(Fe))}R.setRenderTarget(De,ze,Ye),R.setClearColor(O,te),St!==void 0&&(re.viewport=St),R.toneMapping=ct}function Rl(N,ee,he){let re=ee.isScene===!0?ee.overrideMaterial:null;for(let le=0,Fe=N.length;le<Fe;le++){let We=N[le],{object:De,geometry:ze,group:Ye}=We,ct=We.material;ct.allowOverride===!0&&re!==null&&(ct=re),De.layers.test(he.layers)&&qd(De,ee,he,ze,ct,Ye)}}function qd(N,ee,he,re,le,Fe){I!==null&&le.isNodeMaterial&&I.setObject(N,le),N.onBeforeRender(R,ee,he,re,le,Fe),N.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),le.onBeforeRender(R,ee,he,re,N,Fe),le.transparent===!0&&le.side===Pt&&le.forceSinglePass===!1?(le.side=Jt,le.needsUpdate=!0,R.renderBufferDirect(he,ee,re,le,N,Fe),le.side=Hs,le.needsUpdate=!0,R.renderBufferDirect(he,ee,re,le,N,Fe),le.side=Pt):R.renderBufferDirect(he,ee,re,le,N,Fe),N.onAfterRender(R,ee,he,re,le,Fe)}function Xd(N){let ee=0;for(let he of N)he.texture!==null&&ee++;return ee}function Ya(N,ee,he){ee.isScene!==!0&&(ee=je);let re=Ke.get(N),le=E.state.lights,Fe=E.state.shadowsArray,We=le.state.version,De=xe.getParameters(N,le.state,Fe,ee,he,E.state.lightProbeGridArray),ze=xe.getProgramCacheKey(De),Ye=re.programs;re.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?ee.environment:null,re.fog=ee.fog;let ct=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;re.envMap=W.get(N.envMap||re.environment,ct),re.envMapRotation=re.environment!==null&&N.envMap===null?ee.environmentRotation:N.envMapRotation,Ye===void 0&&(N.addEventListener("dispose",zt),Ye=new Map,re.programs=Ye,re.programVariants=new Map);let St=Ye.get(ze);if(St!==void 0){if(re.currentProgram===St&&re.lightsStateVersion===We)return Yd(N,De),St}else De.uniforms=xe.getUniforms(N),I!==null&&N.isNodeMaterial&&I.build(N,he,De),N.onBeforeCompile(De,R),St=xe.acquireProgram(De,ze),Ye.set(ze,St),re.uniforms=De.uniforms;let qe=re.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(qe.clippingPlanes=ge.uniform),Yd(N,De),re.needsLights=eb(N),re.lightsStateVersion=We,re.needsLights&&(qe.ambientLightColor.value=le.state.ambient,qe.lightProbe.value=le.state.probe,qe.sunLights.value=le.state.sun,qe.sunLightShadows.value=le.state.sunShadow,qe.directionalLights.value=le.state.directional,qe.directionalLightShadows.value=le.state.directionalShadow,qe.spotLights.value=le.state.spot,qe.spotLightShadows.value=le.state.spotShadow,qe.rectAreaLights.value=le.state.rectArea,qe.ltc_1.value=le.state.rectAreaLTC1,qe.ltc_2.value=le.state.rectAreaLTC2,qe.pointLights.value=le.state.point,qe.pointLightShadows.value=le.state.pointShadow,qe.hemisphereLights.value=le.state.hemi,qe.sunShadowMatrix.value=le.state.sunShadowMatrix,qe.sunShadowCascade.value=le.state.sunShadowCascade,qe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,qe.spotLightMatrix.value=le.state.spotLightMatrix,qe.spotLightMap.value=le.state.spotLightMap,qe.pointShadowMatrix.value=le.state.pointShadowMatrix),re.numLightProbeGrids=Xd(E.state.lightProbeGridArray),re.currentProgram=St,re.uniformsList=null,St}function Zg(N,ee,he,re,le){let Fe=Ke.get(N),We=Fe.currentProgram.id+","+re+","+le,De=Fe.programVariants.get(We);return De===void 0?(De=Ya(N,ee,he),Fe.programVariants.set(We,De)):(Fe.currentProgram=De,Fe.uniformsList=null,Fe.outputColorSpace=re,Fe.toneMapping=le),De}function jd(N){if(N.uniformsList===null){let ee=N.currentProgram.getUniforms();N.uniformsList=wa.seqWithValue(ee.seq,N.uniforms)}return N.uniformsList}function Yd(N,ee){let he=Ke.get(N);he.outputColorSpace=ee.outputColorSpace,he.batching=ee.batching,he.batchingColor=ee.batchingColor,he.instancing=ee.instancing,he.instancingColor=ee.instancingColor,he.instancingMorph=ee.instancingMorph,he.skinning=ee.skinning,he.morphTargets=ee.morphTargets,he.morphNormals=ee.morphNormals,he.morphColors=ee.morphColors,he.morphTargetsCount=ee.morphTargetsCount,he.numClippingPlanes=ee.numClippingPlanes,he.numIntersection=ee.numClipIntersection,he.vertexAlphas=ee.vertexAlphas,he.vertexTangents=ee.vertexTangents,he.toneMapping=ee.toneMapping}function $g(N,ee,he,re,le){ee.isScene!==!0&&(ee=je),it.resetTextureUnits();let Fe=ee.fog,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?ee.environment:null,De=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:wt.workingColorSpace,ze=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ye=W.get(re.envMap||We,ze),ct=re.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,St=!!he.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),qe=!!he.morphAttributes.position,Et=!!he.morphAttributes.normal,ln=!!he.morphAttributes.color,Xt=Wi;re.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xt=R.toneMapping);let Vt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Cn=Vt!==void 0?Vt.length:0,Xe=Ke.get(re),Bn=E.state.lights;if(ce===!0&&(ve===!0||N!==ne)){let tn=N===ne&&re.id===X;ge.setState(re,N,tn)}let Dt=!1,tr=!1;re.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Bn.state.version||le.isBatchedMesh&&Xe.batching===!1||!le.isBatchedMesh&&Xe.batching===!0||le.isBatchedMesh&&Xe.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Xe.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Xe.instancing===!1||!le.isInstancedMesh&&Xe.instancing===!0||le.isSkinnedMesh&&Xe.skinning===!1||!le.isSkinnedMesh&&Xe.skinning===!0||le.isInstancedMesh&&Xe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Xe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Xe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Xe.instancingMorph===!1&&le.morphTexture!==null||Xe.envMap!==Ye||re.fog===!0&&Xe.fog!==Fe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ge.numPlanes||Xe.numIntersection!==ge.numIntersection)||Xe.vertexAlphas!==ct||Xe.vertexTangents!==St||Xe.morphTargets!==qe||Xe.morphNormals!==Et||Xe.morphColors!==ln||Xe.morphTargetsCount!==Cn||Xe.numLightProbeGrids!==Xd(E.state.lightProbeGridArray)?Dt=!0:(Xe.outputColorSpace!==De||Xe.toneMapping!==Xt)&&(tr=!0):(Dt=!0,Xe.__version=re.version);let Pn=Xe.currentProgram;(Dt===!0||tr===!0)&&(Pn=tr===!0?Zg(re,ee,le,De,Xt):Ya(re,ee,le),I&&re.isNodeMaterial&&I.onUpdateProgram(re,Pn,Xe));let Cl=!1,Es=!1,nr=!1,Ct=Pn.getUniforms(),Tn=Xe.uniforms;if(Ce.useProgram(Pn.program)&&(Cl=!0,Es=!0,nr=!0),re.id!==X&&(X=re.id,Es=!0),Cl||ne!==N){Ce.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ct.setValue(Z,"projectionMatrix",N.projectionMatrix),Ct.setValue(Z,"viewMatrix",N.matrixWorldInverse);let _n=Ct.map.cameraPosition;_n!==void 0&&_n.setValue(Z,ke.setFromMatrixPosition(N.matrixWorld)),Ut.logarithmicDepthBuffer&&Ct.setValue(Z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ct.setValue(Z,"isOrthographic",N.isOrthographicCamera===!0),ne!==N&&(ne=N,Es=!0,nr=!0)}if(Xe.needsLights&&(Bn.state.sunShadowMap.length>0&&Ct.setValue(Z,"sunShadowMap",Bn.state.sunShadowMap,it),Bn.state.directionalShadowMap.length>0&&Ct.setValue(Z,"directionalShadowMap",Bn.state.directionalShadowMap,it),Bn.state.spotShadowMap.length>0&&Ct.setValue(Z,"spotShadowMap",Bn.state.spotShadowMap,it),Bn.state.pointShadowMap.length>0&&Ct.setValue(Z,"pointShadowMap",Bn.state.pointShadowMap,it)),le.isSkinnedMesh){Ct.setOptional(Z,le,"bindMatrix"),Ct.setOptional(Z,le,"bindMatrixInverse");let tn=le.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ct.setValue(Z,"boneTexture",tn.boneTexture,it))}le.isBatchedMesh&&(Ct.setOptional(Z,le,"batchingTexture"),Ct.setValue(Z,"batchingTexture",le._matricesTexture,it),Ct.setOptional(Z,le,"batchingIdTexture"),Ct.setValue(Z,"batchingIdTexture",le._indirectTexture,it),Ct.setOptional(Z,le,"batchingColorTexture"),le._colorsTexture!==null&&Ct.setValue(Z,"batchingColorTexture",le._colorsTexture,it));let Mi=he.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&be.update(le,he,Pn),(Es||Xe.receiveShadow!==le.receiveShadow)&&(Xe.receiveShadow=le.receiveShadow,Ct.setValue(Z,"receiveShadow",le.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&ee.environment!==null&&(Tn.envMapIntensity.value=ee.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=p_()),Es){if(Ct.setValue(Z,"toneMappingExposure",R.toneMappingExposure),Xe.needsLights&&Qg(Tn,nr),Fe&&re.fog===!0&&Ae.refreshFogUniforms(Tn,Fe),Ae.refreshMaterialUniforms(Tn,re,F,U,E.state.transmissionRenderTarget[N.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let tn=v,_n=0;for(let ns of E.state.lightProbeGridArray)ns.texture!==null&&(tn.textures[_n]=ns.texture,tn.min[_n]=ns.boundingBox.min,tn.max[_n]=ns.boundingBox.max,tn.resolution[_n]=ns.resolution,_n++);for(let ns in tn)tn[ns].length=_n;Tn.probesSH.value=tn.textures,Tn.probesMin.value=tn.min,Tn.probesMax.value=tn.max,Tn.probesResolution.value=tn.resolution}wa.upload(Z,jd(Xe),Tn,it)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(wa.upload(Z,jd(Xe),Tn,it),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ct.setValue(Z,"center",le.center),Ct.setValue(Z,"modelViewMatrix",le.modelViewMatrix),Ct.setValue(Z,"normalMatrix",le.normalMatrix),Ct.setValue(Z,"modelMatrix",le.matrixWorld),re.uniformsGroups!==void 0){let tn=re.uniformsGroups;for(let _n=0,ns=tn.length;_n<ns;_n++){let Kd=tn[_n];Ze.update(Kd,Pn),Ze.bind(Kd,Pn)}}return Pn}function Qg(N,ee){N.ambientLightColor.needsUpdate=ee,N.lightProbe.needsUpdate=ee,N.sunLights.needsUpdate=ee,N.sunLightShadows.needsUpdate=ee,N.directionalLights.needsUpdate=ee,N.directionalLightShadows.needsUpdate=ee,N.pointLights.needsUpdate=ee,N.pointLightShadows.needsUpdate=ee,N.spotLights.needsUpdate=ee,N.spotLightShadows.needsUpdate=ee,N.rectAreaLights.needsUpdate=ee,N.hemisphereLights.needsUpdate=ee}function eb(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(N,ee,he){let re=Ke.get(N);re.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ke.get(N.texture).__webglTexture=ee,Ke.get(N.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:he,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ee){let he=Ke.get(N);he.__webglFramebuffer=ee,he.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(N,ee=0,he=0){J=N,H=ee,z=he;let re=null,le=!1,Fe=!1;if(N){let De=Ke.get(N);if(De.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(Z.FRAMEBUFFER,De.__webglFramebuffer),T.copy(N.viewport),B.copy(N.scissor),Y=N.scissorTest,Ce.viewport(T),Ce.scissor(B),Ce.setScissorTest(Y),X=-1;return}else if(De.__webglFramebuffer===void 0)it.setupRenderTarget(N);else if(De.__hasExternalTextures)it.rebindTextures(N,Ke.get(N.texture).__webglTexture,Ke.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ct=N.depthTexture;if(De.__boundDepthTexture!==ct){if(ct!==null&&Ke.has(ct)&&(N.width!==ct.image.width||N.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(N)}}let ze=N.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Fe=!0);let Ye=Ke.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ye[ee])?re=Ye[ee][he]:re=Ye[ee],le=!0):N.samples>0&&it.useMultisampledRTT(N)===!1?re=Ke.get(N).__webglMultisampledFramebuffer:Array.isArray(Ye)?re=Ye[he]:re=Ye,T.copy(N.viewport),B.copy(N.scissor),Y=N.scissorTest}else T.copy(se).multiplyScalar(F).floor(),B.copy(oe).multiplyScalar(F).floor(),Y=pe;if(he!==0&&(re=V),Ce.bindFramebuffer(Z.FRAMEBUFFER,re)&&Ce.drawBuffers(N,re),Ce.viewport(T),Ce.scissor(B),Ce.setScissorTest(Y),le){let De=Ke.get(N.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De.__webglTexture,he)}else if(Fe){let De=ee;for(let ze=0;ze<N.textures.length;ze++){let Ye=Ke.get(N.textures[ze]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ze,Ye.__webglTexture,he,De)}}else if(N!==null&&he!==0){let De=Ke.get(N.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,De.__webglTexture,he)}X=-1};function Jd(N){let ee=Ke.get(N);return(ee.__readFormat!==N.format||ee.__readType!==N.type)&&(ee.__readFormat=N.format,ee.__readType=N.type,ee.__formatReadable=Ut.textureFormatReadable(N.format),ee.__typeReadable=Ut.textureTypeReadable(N.type)),ee}this.readRenderTargetPixels=function(N,ee,he,re,le,Fe,We,De=0){if(!(N&&N.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ke.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze){Ce.bindFramebuffer(Z.FRAMEBUFFER,ze);try{let Ye=N.textures[De],ct=Ye.format,St=Ye.type;N.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);let qe=Jd(Ye);if(qe.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=N.width-re&&he>=0&&he<=N.height-le&&Z.readPixels(ee,he,re,le,Te.convert(ct),Te.convert(St),Fe)}finally{let Ye=J!==null?Ke.get(J).__webglFramebuffer:null;Ce.bindFramebuffer(Z.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(N,ee,he,re,le,Fe,We,De=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ke.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze)if(ee>=0&&ee<=N.width-re&&he>=0&&he<=N.height-le){Ce.bindFramebuffer(Z.FRAMEBUFFER,ze);let Ye=N.textures[De],ct=Ye.format,St=Ye.type;N.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);let qe=Jd(Ye);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Et),Z.bufferData(Z.PIXEL_PACK_BUFFER,Fe.byteLength,Z.STREAM_READ),Z.readPixels(ee,he,re,le,Te.convert(ct),Te.convert(St),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let ln=J!==null?Ke.get(J).__webglFramebuffer:null;Ce.bindFramebuffer(Z.FRAMEBUFFER,ln);let Xt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Tm(Z,Xt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Et),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Fe),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Et),Z.deleteSync(Xt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ee=null,he=0){let re=Math.pow(2,-he),le=Math.floor(N.image.width*re),Fe=Math.floor(N.image.height*re),We=ee!==null?ee.x:0,De=ee!==null?ee.y:0;it.setTexture2D(N,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,he,0,0,We,De,le,Fe),Ce.unbindTexture()},this.copyTextureToTexture=function(N,ee,he=null,re=null,le=0,Fe=0){let We,De,ze,Ye,ct,St,qe,Et,ln,Xt=N.isCompressedTexture?N.mipmaps[Fe]:N.image;if(he!==null)We=he.max.x-he.min.x,De=he.max.y-he.min.y,ze=he.isBox3?he.max.z-he.min.z:1,Ye=he.min.x,ct=he.min.y,St=he.isBox3?he.min.z:0;else{let Ct=Math.pow(2,-le);We=Math.floor(Xt.width*Ct),De=Math.floor(Xt.height*Ct),N.isDataArrayTexture?ze=Xt.depth:N.isData3DTexture?ze=Math.floor(Xt.depth*Ct):ze=1,Ye=0,ct=0,St=0}re!==null?(qe=re.x,Et=re.y,ln=re.z):(qe=0,Et=0,ln=0);let Vt=Te.convert(ee.format),Cn=Te.convert(ee.type),Xe;ee.isData3DTexture?(it.setTexture3D(ee,0),Xe=Z.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(it.setTexture2DArray(ee,0),Xe=Z.TEXTURE_2D_ARRAY):(it.setTexture2D(ee,0),Xe=Z.TEXTURE_2D),Ce.activeTexture(Z.TEXTURE0),Ce.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ee.flipY),Ce.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Ce.pixelStorei(Z.UNPACK_ALIGNMENT,ee.unpackAlignment);let Bn=Ce.getParameter(Z.UNPACK_ROW_LENGTH),Dt=Ce.getParameter(Z.UNPACK_IMAGE_HEIGHT),tr=Ce.getParameter(Z.UNPACK_SKIP_PIXELS),Pn=Ce.getParameter(Z.UNPACK_SKIP_ROWS),Cl=Ce.getParameter(Z.UNPACK_SKIP_IMAGES);Ce.pixelStorei(Z.UNPACK_ROW_LENGTH,Xt.width),Ce.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Xt.height),Ce.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ye),Ce.pixelStorei(Z.UNPACK_SKIP_ROWS,ct),Ce.pixelStorei(Z.UNPACK_SKIP_IMAGES,St);let Es=N.isDataArrayTexture||N.isData3DTexture,nr=ee.isDataArrayTexture||ee.isData3DTexture;if(N.isDepthTexture){let Ct=Ke.get(N),Tn=Ke.get(ee),Mi=Ke.get(Ct.__renderTarget),tn=Ke.get(Tn.__renderTarget);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,Mi.__webglFramebuffer),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let _n=0;_n<ze;_n++)Es&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ke.get(N).__webglTexture,le,St+_n),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ke.get(ee).__webglTexture,Fe,ln+_n)),Z.blitFramebuffer(Ye,ct,Ye+We,ct+De,qe,Et,qe+We,Et+De,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(le!==0||N.isRenderTargetTexture||Ke.has(N)){let Ct=Ke.get(N),Tn=Ke.get(ee);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,C),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,D);for(let Mi=0;Mi<ze;Mi++)Es?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ct.__webglTexture,le,St+Mi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ct.__webglTexture,le),nr?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Tn.__webglTexture,Fe,ln+Mi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Tn.__webglTexture,Fe),le!==0?Z.blitFramebuffer(Ye,ct,Ye+We,ct+De,qe,Et,qe+We,Et+De,Z.COLOR_BUFFER_BIT,Z.NEAREST):nr?Z.copyTexSubImage3D(Xe,Fe,qe,Et,ln+Mi,Ye,ct,We,De):Z.copyTexSubImage2D(Xe,Fe,qe,Et,Ye,ct,We,De);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else nr?N.isDataTexture||N.isData3DTexture?Z.texSubImage3D(Xe,Fe,qe,Et,ln,We,De,ze,Vt,Cn,Xt.data):ee.isCompressedArrayTexture?Z.compressedTexSubImage3D(Xe,Fe,qe,Et,ln,We,De,ze,Vt,Xt.data):Z.texSubImage3D(Xe,Fe,qe,Et,ln,We,De,ze,Vt,Cn,Xt):N.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Fe,qe,Et,We,De,Vt,Cn,Xt.data):N.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Fe,qe,Et,Xt.width,Xt.height,Vt,Xt.data):Z.texSubImage2D(Z.TEXTURE_2D,Fe,qe,Et,We,De,Vt,Cn,Xt);Ce.pixelStorei(Z.UNPACK_ROW_LENGTH,Bn),Ce.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Dt),Ce.pixelStorei(Z.UNPACK_SKIP_PIXELS,tr),Ce.pixelStorei(Z.UNPACK_SKIP_ROWS,Pn),Ce.pixelStorei(Z.UNPACK_SKIP_IMAGES,Cl),Fe===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&Z.generateMipmap(Xe),Ce.unbindTexture()},this.initRenderTarget=function(N){Ke.get(N).__webglFramebuffer===void 0&&it.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?it.setTextureCube(N,0):N.isData3DTexture?it.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?it.setTexture2DArray(N,0):it.setTexture2D(N,0),Ce.unbindTexture()},this.resetState=function(){H=0,z=0,J=null,Ce.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var bs=class n extends _e{constructor(){let e=n.SkyShader,t=new Qt({name:e.name,uniforms:Uh.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Jt,depthWrite:!1});super(new Lt(1,1,1),t),this.isSky=!0}};bs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new G},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Ra=class extends Yn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Lt;e.deleteAttribute("uv");let t=new Se({side:Jt}),i=new Se,s=new ds(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new _e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ti(e,i,6),o=new jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new _e(e,Aa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new _e(e,Aa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new _e(e,Aa(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new _e(e,Aa(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new _e(e,Aa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new _e(e,Aa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Aa(n){return new pn({color:0,emissive:16777215,emissiveIntensity:n})}var Ve=null,qn=null,Ca=null,di=!1,qs={},js=null,Un=null,bn=null,xn=null,Pa=null,pi=null,Wn=null,Li=null,Xs=null,Ia=null,nl=null,g0=null,Hh="",Gh=6,$f=0,b0=1e3,Gt={rpm:780,gear:0,shift:0,shiftTo:0,ev:null,evT:0};try{di=localStorage.getItem("njMute")==="1"}catch{}var Zi={all:70,car:70,env:70,fx:70};try{let n=JSON.parse(localStorage.getItem("njVol")||"{}");Object.keys(Zi).forEach(e=>{n[e]>=0&&n[e]<=100&&(Zi[e]=+n[e])})}catch{}var td=n=>Math.pow(n/70,1.6),nd=()=>di?0:.9*td(Zi.all);function id(n,e){if(n&&e!=null){Zi[n]=Math.max(0,Math.min(100,Math.round(e))),n==="all"&&Zi.all>0&&di&&_r(!1);try{localStorage.setItem("njVol",JSON.stringify(Zi))}catch{}Ve&&(n==="all"?Ca.gain.setTargetAtTime(nd(),Ve.currentTime,.03):qs[n].gain.setTargetAtTime(td(Zi[n]),Ve.currentTime,.03))}return Object.assign({},Zi)}function qh(n,e){let t=qn;qn=qs[n];try{return e()}finally{qn=t}}var Xn=()=>Math.random()*2-1;function m_(n,e){let t=Ve.sampleRate,i=Math.round(t*n),s=Math.round(t*.06),r=new Float32Array(i+s);e(r,t);let a=Ve.createBuffer(1,i,t),o=a.getChannelData(0);for(let l=0;l<i;l++)o[l]=l<s?r[l]*(l/s)+r[i+l]*(1-l/s):r[l];return a}function Xh(n,e){let t=Ve.sampleRate,i=Math.round(t*n),s=new Float32Array(i);e((c,u)=>{s[(c%i+i)%i]+=u},t,i);let r=0;for(let c=0;c<i;c++)r=Math.max(r,Math.abs(s[c]));let a=Ve.createBuffer(1,i,t),o=a.getChannelData(0),l=r>0?.9/r:1;for(let c=0;c<i;c++)o[c]=s[c]*l;return a}function Qf(n){return m_(4,e=>{let t=0,i=0,s=0,r=0;for(let a=0;a<e.length;a++){let o=Xn();n===1?(t=.997*t+o*.0555,i=.985*i+o*.0507,s=.95*s+o*.1,e[a]=(t+i+s+o*.18)*1.6):n===2?(r=(r+o*.02)/1.02,e[a]=r*3.5):e[a]=o}})}function g_(){let t=120/b0,i=t/8,s=[1,.74,1.12,.68,.97,.8,1.07,.71];return Xh(t*12,(r,a)=>{let o=0;for(let l=0;l<12;l++)for(let c=0;c<8;c++){let u=(l*8+c+Xn()*.035)*i,h=s[c]*(1+.13*Xn()),d=Math.round(u*a),f=Math.round(a*i*.95),g=9e-4+Math.random()*4e-4,b=.0026;for(let p=0;p<f;p++){let m=p/a,x=m-.0017;o+=(Xn()-o)*.3;let y=m/g*Math.exp(1-m/g);x>0&&(y-=.55*(x/b)*Math.exp(1-x/b)),y+=o*.55*Math.exp(-m/.0045),r(d+p,h*y)}}})}function b_(){return Xh(3,(n,e,t)=>{let i=t/e,s=.5;for(let r=0;r<i*60;r++){s=Math.min(1,Math.max(.15,s+Xn()*.35));let a=Math.round(2600/60*s*1.6);for(let o=0;o<a;o++){let l=Math.round((r/60+Math.random()/60)*e),c=Math.pow(Math.random(),1.7)*(.4+s),u=Math.round(e*(3e-4+Math.random()*.0013)),h=0;for(let d=0;d<u;d++){let f=Xn()*Math.exp(-d/(u*.35));n(l+d,c*(f-h)),h=f}}}})}function x_(){return Xh(5,(n,e,t)=>{let i=Math.round(t/e*1150);for(let s=0;s<i;s++){let r=Math.floor(Math.random()*t),a=Math.pow(Math.random(),2.3),o=Math.random();if(o<.7){let l=Math.round(e*(4e-4+Math.random()*.0014)),c=Math.exp(-1/(l*.3)),u=0,h=a;for(let d=0;d<l;d++){let f=Xn()*h;n(r+d,f-u),u=f,h*=c}}else{let l=o<.93?0:o<.985?1:2,c=l===0?1700+Math.random()*4300:l===1?1100+Math.random()*2300:320+Math.random()*500,u=l===0?.0015+Math.random()*.005:l===1?.005+Math.random()*.012:.006+Math.random()*.01,h=l===2?.5+Math.random()*.5:a*(l?.45:.55),d=Math.round(e*u*5),f=Math.exp(-1/(e*u)),g=l===1?Math.pow(1.12,1/(e*u)):1,b=6.2832*c/e,p=Math.cos(b),m=Math.sin(b),x=0,y=1,v=h,_=l===2?1:0,E=0;for(let M=0;M<d;M++){let S=x*v;if(_>.01){let R=Xn()*_;S=.6*S+.5*(R-E),E=R,_*=.97}n(r+M,S);let w=x*p+y*m;y=y*p-x*m,x=w,v*=f,g!==1&&(M&15)===0&&(b*=Math.pow(g,16),p=Math.cos(b),m=Math.sin(b))}}}})}function v_(){let n=[{f:4420,per:.75,np:3,a:.5},{f:4870,per:.6,np:4,a:.32},{f:5230,per:1,np:3,a:.22}];return Xh(6,(e,t)=>{n.forEach(i=>{let s=Math.random()*i.per,r=Math.round(6/i.per);for(let a=0;a<r;a++){let o=i.a*(.75+Math.random()*.25),l=s+a*i.per;for(let c=0;c<i.np;c++){let u=Math.round((l+c*.029)*t),h=Math.round(t*.017);for(let d=0;d<h;d++){let f=d/h,g=d/t,b=Math.pow(Math.sin(Math.PI*f),2),p=i.f*(1-.025*f);e(u+d,o*b*(Math.sin(6.2832*p*g)+.14*Math.sin(12.566*p*g)))}}}})})}function x0(n){let e=Ve.sampleRate,t=5+n*3,i=Math.round(e*t),s=new Float32Array(i),r=64,a=[],o=.05+n*.5,l=4+Math.floor(Math.random()*4);for(let E=0;E<l;E++)a.push([o,.04+Math.random()*(E?.3:.12),.5+Math.random()*1.5,E?.35+Math.random()*.75:1]),o+=.2+Math.random()*.9*(1+n);let c=330-n*200,u=1-Math.exp(-6.2832*c/e),h=n<.35,d=Math.round(e*.5),f=E=>{let M=0;for(let[S,w,R,A]of a){let I=E-S;I>0&&(M+=A*(I<w?I/w:Math.exp(-(I-w)/R)))}return M*Math.min(1,(t-E)/1.2)},g=0,b=0,p=0,m=0,x=f(0);for(let E=0;E<i;E+=r){let M=f((E+r)/e),S=(M-x)/r,w=x;for(let R=E;R<E+r&&R<i;R++){let A=Xn();g=(g+A*.02)/1.02,b+=(g*3.5-b)*u,p+=(b-p)*u;let I=p*w*2.2;if(w+=S,h&&R<d){let V=R/e,C=A-m;I+=C*.55*Math.exp(-V/.045)+(V>.09?C*.25*Math.exp(-(V-.09)/.03):0)}m=A,s[R]=I}x=M}let y=0;for(let E=0;E<i;E++)y=Math.max(y,Math.abs(s[E]));let v=Ve.createBuffer(1,i,e),_=v.getChannelData(0);for(let E=0;E<i;E++)_[E]=s[E]*(.9/(y||1));return v}function wn(n,e){let t=Ve.createBufferSource();return t.buffer=n,t.loop=!0,e&&(t.playbackRate.value=e),t.start(0,Math.random()*n.duration*.9),t}function vn(n,e,t){let i=n;return e.forEach(s=>{i.connect(s),i=s}),i.connect(t||qn),i}function Ot(n){let e=Ve.createGain();return e.gain.value=n,e}function At(n,e,t,i){let s=Ve.createBiquadFilter();return s.type=n,s.frequency.value=e,t!=null&&(s.Q.value=t),i!=null&&(s.gain.value=i),s}function Vn(n,e,t){let i=Ve.createOscillator();i.frequency.value=n;let s=Ot(e);return i.connect(s),s.connect(t),i.start(),i}function p0(n){let e=Ve.createWaveShaper(),t=new Float32Array(512);for(let i=0;i<512;i++){let s=i/256-1;t[i]=Math.tanh(s*n)/Math.tanh(n)}return e.curve=t,e}function Js(n){if(Ve){Ve.state==="suspended"&&Ve.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Ve=new e,Ca=Ve.createGain(),Ca.gain.value=nd(),["car","env","fx"].forEach(b=>{qs[b]=Ot(td(Zi[b])),qs[b].connect(Ca)}),qn=qs.fx;let t=Ve.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,Ca.connect(t),t.connect(Ve.destination),js=Qf(0),Un=Qf(1),bn=Qf(2),xn=b_(),qn=qs.env;let i=Ot(0),s=Ot(1),r=At("bandpass",380,.6);Vn(.07,160,r.frequency),Vn(.093,.3,s.gain),Vn(.21,.18,s.gain),vn(wn(Un),[r,s,i]);let a=At("bandpass",1650,7),o=Ot(.06);Vn(.05,260,a.frequency),vn(wn(js),[a,o],s);let l=At("bandpass",5200,.6),c=Ot(0),u=Ot(.6);Vn(.11,.4,u.gain),Vn(.29,.2,u.gain),Vn(.06,900,l.frequency),vn(wn(js),[l,u,c]);let h=At("bandpass",520,.9),d=Ot(0),f=Ot(1);Vn(.43,190,h.frequency),Vn(.31,.35,f.gain),vn(wn(Un),[h,f,d]);let g=Ot(0);vn(wn(xn,.9),[At("bandpass",3800,.5),g]),pi={wg:i,hg:c,sg:d,sgr:g},n||qh("car",y_),qn=qs.fx,Ve.state==="suspended"&&Ve.resume(),document.addEventListener("visibilitychange",()=>{Ve&&(document.hidden?Ve.suspend():Ve.resume())})}function y_(){let n=wn(g_(),.78),e=Ot(1),t=p0(2.4),i=At("highpass",32,.7),s=At("peaking",105,1.1,8),r=At("peaking",330,2,4),a=At("peaking",760,1.4,3),o=At("lowpass",600,.8),l=Ot(0);vn(n,[e,t,i,s,r,a,o,l]);let c=At("bandpass",650,.8),u=Ot(0);vn(wn(Un),[c,u]),Wn={es:n,drive:e,elp:o,eg:l,rg:u,roar:c};let h=Ot(0);vn(wn(bn),[At("lowpass",240,.7),h]);let d=Ot(0);vn(wn(xn,.8),[At("highpass",1500),At("lowpass",6500),d]);let f=Ot(0);vn(wn(xn),[At("bandpass",2400,.5),f]);let g=Ot(0),b=Ot(1);Vn(6.5,.45,b.gain),vn(wn(bn),[At("lowpass",190,.9),b,g]),Li={rollG:h,crG:d,sprG:f,digG:g};let p=Ot(0);vn(wn(bn),[At("lowpass",420,.7),p],qs.env),nl={fg:p};let m=Ot(1);vn(m,[p0(3),At("bandpass",1500,.7),At("peaking",2900,2,5)]),g0={hin:m}}function v0(){return Xs||qh("env",M_)}function M_(){let n=Ot(0);vn(wn(x_()),[At("highpass",380),At("lowpass",9e3),n]);let e=Ot(0);vn(wn(Un),[At("highpass",110),At("lowpass",1e3,.6),e]);let t=Ot(0);return vn(wn(js),[At("highpass",2500),At("lowpass",7e3),t]),Pa=[],[.15,.5,.85].forEach((i,s)=>setTimeout(()=>{Pa[s]=x0(i)},400+s*900)),Xs={rg:n,rg2:e,rg3:t}}function y0(){return Ia||qh("env",__)}function __(){let n=Ot(0);return vn(wn(v_()),[At("highpass",3e3),n]),Ia={cg:n}}function _r(n){di=n==null?!di:!!n;try{localStorage.setItem("njMute",di?"1":"0")}catch{}return!di&&!Zi.all&&id("all",40),Ve&&Ca.gain.setTargetAtTime(nd(),Ve.currentTime,.05),di}function Da(){return di}function It(n,e,t){n.setTargetAtTime(e,Ve.currentTime,t||.25)}function M0(n,e,t,i,s,r){n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(t,e+i),n.gain.setValueAtTime(t,e+Math.max(i,s-r)),n.gain.linearRampToValueAtTime(0,e+s)}function Mr(n,e,t,i,s,r){let a=Ve.currentTime+(s||0),o=Ve.createOscillator(),l=Ve.createGain();o.type=t||"sine",o.frequency.setValueAtTime(n,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+e),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(i,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(qn),o.start(a),o.stop(a+e+.05)}function He(n,e,t,i,s,r,a,o){let l=Ve.currentTime+(r||0),c=Ve.createBufferSource();c.buffer=o||js;let u=At(t,i,s),h=Ve.createGain();a&&u.frequency.exponentialRampToValueAtTime(a,l+n),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(e,l+Math.min(.03,n/3)),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(u),u.connect(h),h.connect(qn),c.start(l,Math.random()*2),c.stop(l+n+.05)}function Zn(n,e,t,i,s){let r=Ve.currentTime+(s||0);n.forEach((a,o)=>{let l=Ve.createOscillator(),c=Ve.createGain();l.frequency.value=a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(i*t[o],r+.002),c.gain.exponentialRampToValueAtTime(1e-4,r+e[o]),l.connect(c),c.connect(qn),l.start(r),l.stop(r+e[o]+.05)})}function el(n,e,t,i,s){let r=Ve.currentTime+n,a=Ve.createGain();M0(a,r,s,.012,e,.04),a.connect(g0.hin),[t,i].forEach(o=>{let l=Ve.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(o*.97,r),l.frequency.linearRampToValueAtTime(o,r+.03),l.connect(a),l.start(r),l.stop(r+e+.05)})}function S_(n,e,t,i,s){let r=Ve.createBufferSource(),a=Ot(e);if(r.buffer=n,r.playbackRate.value=t||1,i){let o=At(i,s,.7);r.connect(o),o.connect(a)}else r.connect(a);a.connect(qn),r.start()}var E_={start:n=>n<.95?{rpm:190+25*Math.sin(n*40),thr:.3,vol:.13,k:12}:n<1.3?{rpm:1750,thr:.9,vol:.2,k:9}:n<2.6?{rpm:860,thr:.1,vol:.1,k:2.2}:null,stuck:n=>n<1.5?{rpm:3300+900*Math.abs(Math.sin(n*4.2)),thr:1,vol:.2,spray:1,k:5}:n<2.3?{rpm:950,thr:.15,vol:.1,spray:.25,k:3}:null,free:n=>n<3.1?{rpm:1500+2300*Math.pow(Math.abs(Math.sin(n*3.42)),1.5),thr:.25+.75*Math.abs(Math.sin(n*3.42)),vol:.19,spray:.15+.75*Math.abs(Math.sin(n*3.42)),k:9}:n<4?{rpm:4400,thr:1,vol:.22,spray:1,k:7}:n<5.6?{rpm:2300,thr:.5,vol:.15,roll:1,k:4}:null,dig:n=>n<1.2?{rpm:800,thr:.08,vol:.08,k:4}:n<3?{rpm:1300+1500*Math.abs(Math.sin(n*5.2)),thr:.7,vol:.17,spray:.5*Math.abs(Math.sin(n*5.2)),k:8}:null,tow:n=>n<3.1?{rpm:1700+520*n,thr:.95,vol:.21,spray:.45,k:3}:n<4?{rpm:3500,thr:.8,vol:.2,spray:.5,k:6}:n<5.6?{rpm:2e3,thr:.4,vol:.14,roll:1,k:4}:null,win:n=>{let e=[[.3,3300,1],[.6,1100,0],[.9,3700,1],[1.25,1e3,0],[1.6,4e3,1],[2.6,880,.05]];for(let[t,i,s]of e)if(n<t)return{rpm:i,thr:s,vol:s>.5?.2:.1,k:s>.5?7:4};return null}};function w_(n){Gt.ev=E_[n],Gt.evT=0}function tl(n,e){e*=4,He(.3,e,"bandpass",2600,.8,n,1300,xn),He(.09,e*.5,"bandpass",3400,3,n),He(.55,e*.55,"highpass",2600,.6,n+.42,1500,xn),He(.12,e*.5,"lowpass",260,.8,n+.45,120,bn)}function Vh(n,e,t,i){let s=Math.round(e*34),r=n;t*=6;for(let a=0;a<s;a++){let o=a/s,l=i*(1+o*.7)*(1+Xn()*.06);He(.028,t*(.35+.65*Math.random())*Math.sin(Math.PI*Math.min(1,o*1.1+.08)),"bandpass",l,9,r),r+=e/s*(1.35-o*.7)*(1+Xn()*.3)}}function T_(n){n*=3;let e=520+Math.random()*500,t=.07+Math.random()*.1;He(t,n,"bandpass",e,14,0,e*(1.15+Math.random()*.3)),He(.1,n*1.4,"lowpass",150,.8,.02,80,bn)}function _0(n,e){e*=2;let t=700+Math.random()*900;Mr(t,.06,"sine",e,n,t*1.7)}var m0={};function A_(n){let e=0,t=0,i=0,s=0,r=0;return{set(a,o){let l=Math.exp(-Math.PI*o/n);i=2*l*Math.cos(6.2832*a/n),s=-l*l,r=(1-l)*Math.sqrt(1-2*l*Math.cos(12.566*a/n)+l*l)},run(a){let o=r*a+i*e+s*t;return t=e,e=o,o}}}function S0(n,e){let t=0;for(let r=0;r<n.length;r++)t=Math.max(t,Math.abs(n[r]));let i=Ve.createBuffer(1,n.length,e),s=i.getChannelData(0);for(let r=0;r<n.length;r++)s[r]=n[r]*.9/(t||1);return i}function R_(n){let e=[{f:74,d:2.1,gur:.8,m:1},{f:92,d:1.5,gur:.35,m:1.06},{f:138,d:1.05,gur:.15,m:1.32},{f:82,d:.7,gur:.5,m:1}][n],t=22050,i=Math.round(t*e.d),s=new Float32Array(i),r=[0,1,2,3].map(()=>A_(t)),a=0,o=0,l=1,c=0,u=0,h=0,d=19,f=0,g=0;for(let b=0;b<i;b++){let p=b/i,m=Math.pow(Math.sin(Math.PI*Math.min(1,p*1.08)),.7);b&63||(u=Xn(),c+=(u-c)*.08,d+=(15+Math.random()*12-d)*.05,r[0].set((330+300*m)*e.m,95),r[1].set((840+330*m)*e.m,140),r[2].set(1950*e.m+c*260,230),r[3].set(2900*e.m,340));let x=e.f*(.84+.34*Math.sin(Math.PI*Math.pow(p,.75))+c*.35);a+=x/t,a>=1&&(a-=1,o++,l=(o&1?.58:1)*(.72+.5*Math.random()));let y=a<.62?Math.sin(Math.PI*a/.62)*.5:-1.5*Math.exp(-(a-.62)*17),v=Xn();f+=(v-f)*.45,h+=d/t;let _=1-e.gur*Math.pow(.5+.5*Math.sin(6.2832*h),2)*Math.min(1,p*5)*(p<.8?1:(1-p)*5),E=(y*l+f*(.16+.3*(1-m))*(a<.6?1:.3))*_,M=r[0].run(E)*1.15+r[1].run(E)*.85+r[2].run(E)*.42+r[3].run(E)*.22;M+=E*.02;let S=Math.min(1,p*e.d/.11)*Math.min(1,(1-p)*e.d/.34);g+=(M-g)*.012,s[b]=Math.tanh((M-g)*3.2)*S*S}return S0(s,t)}function C_(n){let t=n?[[0,.62,1]]:[0,1,2,3,4,5,6].map(l=>[l*.185+Math.random()*.02,.12,.65+.35*Math.sin(Math.PI*(l+1)/8)]),i=(n?.62:1.45)+1,s=Math.round(32e3*i),r=new Float32Array(s);t.forEach(([l,c,u])=>{let h=Math.round(l*32e3),d=Math.round(c*32e3),f=n?1:.96+Math.random()*.08,g=0,b=0,p=0;for(let m=0;m<d;m++){let x=m/d;m&15||(b+=(Xn()-b)*.25),p+=6.2832*(n?78:125)/32e3;let y=(n?1320-330*x+120*Math.sin(Math.PI*Math.min(1,x*5)):960+420*Math.sin(Math.PI*Math.pow(x,.7)))*f*(1+b*.05);g+=6.2832*y/32e3;let v=.62+.38*Math.sin(p+b*2),_=Math.min(1,x*c/.012)*Math.pow(Math.min(1,(1-x)*c/(n?.22:.05)),1.3);r[h+m]+=u*_*v*(.38*Math.sin(g)+.85*Math.sin(2*g+.6)+.6*Math.sin(3*g+1.1)+.32*Math.sin(4*g)+.16*Math.sin(5*g)+Xn()*.12)}});let a=0,o=r.slice();return[[.09,.2],[.21,.14],[.37,.09],[.58,.055]].forEach(([l,c])=>{let u=Math.round(l*32e3);a=0;for(let h=u;h<s;h++)a+=(o[h-u]-a)*.3,r[h]+=a*c}),S0(r,32e3)}function Ys(n,e,t,i){if(!Ve||di||Ve.state!=="running"||e<.004)return;let s=n==="falcon"?"f"+(Math.random()<.35?1:0):"c"+(n==="grunt"?3:n==="calf"?2:Math.random()<.5?0:1),r=m0[s]||(m0[s]=s[0]==="f"?C_(+s[1]):R_(+s[1])),a=Ve.createBufferSource(),o=Ot(e),l=At("lowpass",(s[0]==="f"?9e3:5200)*(1-.72*Math.min(1,i||0)),.5);if(a.buffer=r,a.playbackRate.value=.94+Math.random()*.12,a.connect(l),l.connect(o),Ve.createStereoPanner){let c=Ve.createStereoPanner();c.pan.value=Math.max(-.8,Math.min(.8,t||0)),o.connect(c),c.connect(qn)}else o.connect(qn);a.start()}function yt(n){if(!(!Ve||di))switch(n){case"tick":He(.025,.16,"bandpass",3200,1.4),Mr(1900,.03,"sine",.05);break;case"ok":Zn([1580,4361,8532],[.9,.45,.2],[1,.35,.12],.13),He(.05,.05,"highpass",6e3,.7);break;case"bad":Mr(150,.34,"sawtooth",.13,0,85),He(.3,.08,"lowpass",400,.7);break;case"buy":Zn([2870,4410,6080],[.28,.2,.12],[1,.55,.3],.08),Zn([3260,5020,6930],[.24,.17,.1],[1,.5,.3],.07,.075),He(.04,.06,"highpass",5e3,1,.07);break;case"deny":Mr(170,.14,"sine",.28,0,110),He(.08,.12,"lowpass",700,.8),Mr(160,.14,"sine",.22,.14,105),He(.08,.1,"lowpass",650,.8,.14);break;case"start":{let e=Ve.currentTime,t=Ve.createOscillator(),i=Ve.createGain(),s=At("bandpass",1100,1.2);t.type="sawtooth",t.frequency.setValueAtTime(120,e),t.frequency.linearRampToValueAtTime(175,e+.3),t.frequency.setValueAtTime(175,e+.85),M0(i,e,.05,.05,.95,.08),t.connect(s),s.connect(i),i.connect(qn),t.start(e),t.stop(e+1),He(.04,.2,"bandpass",2200,1.5),w_("start");break}case"stuck":He(.45,.35,"lowpass",160,.9,0,70,bn),He(1.2,.14,"bandpass",1800,.6,.05,700,xn),He(.3,.2,"lowpass",130,.9,1.55,60,bn),He(1.6,.07,"highpass",2400,.6,1.7,1200,xn);break;case"dig":tl(0,.15),tl(.85,.13);break;case"rope":Zn([1240,2710,4630],[.16,.1,.06],[1,.6,.35],.16,.05),Zn([1410,3050,5210],[.2,.12,.07],[1,.6,.3],.15,.32),Vh(.6,.8,.1,420);break;case"free":tl(0,.1),Vh(1.2,1.6,.1,360);break;case"tow":Zn([1240,2710,4630],[.16,.1,.06],[1,.6,.35],.12),Vh(.3,1.9,.12,330);break;case"air":He(3.3,.13,"highpass",4200,.7,.5,2300,js),He(3.3,.07,"bandpass",6800,1.4,.5,3600,js),Zn([3100,5200],[.05,.04],[1,.5],.06,.4),Zn([2700,4800],[.05,.04],[1,.5],.06,3.9);break;case"go":He(.5,.1,"bandpass",1500,.6,.1,800,xn);break;case"storm":He(3.4,.2,"bandpass",350,.7,0,900,Un),He(3,.09,"highpass",2800,.6,.3,4200,xn);break;case"well":{Vh(0,.7,.07,620),He(.35,.22,"bandpass",700,.8,.8,1500,Un),He(.5,.1,"highpass",2200,.7,.85);for(let e=0;e<9;e++)_0(.95+e*.11+Math.random()*.09,.09*(1-e/12));break}case"gold":for(let e=0;e<9;e++){let t=2600+Math.random()*1500;Zn([t,t*1.54,t*2.13],[.22,.15,.09],[1,.55,.3],.09+Math.random()*.05,e*.06+Math.random()*.05)}break;case"barrel":Zn([210,487,913,1610],[.4,.3,.18,.1],[1,.7,.5,.3],.3),He(.12,.5,"lowpass",400,.8,0,160,bn),yt("fuel");break;case"fuel":{He(1.5,.07,"bandpass",900,.7,.05);let e=.05;for(let t=0;t<8;t++){let i=160+Math.random()*120;Mr(i,.07,"sine",.16,e,i*2.3),He(.04,.05,"lowpass",1400,.8,e),e+=.12+Math.random()*.1}break}case"night":[[0,.42],[.75,.3],[1.12,.55]].forEach(([e,t])=>{Mr(318,t,"sine",.07,e+.5,292),He(t,.025,"bandpass",320,5,e+.5)});break;case"rainstart":He(2.2,.12,"bandpass",500,.6,0,1200,Un);break;case"thunder":{v0();let e=Math.floor(Math.random()*3);Pa[e]||(e=Pa.findIndex(t=>t)),e<0&&(e=1,Pa[1]=x0(.5)),S_(Pa[e],.75-e*.15,.88+Math.random()*.22,"lowpass",e?900:6e3);break}case"win":el(0,.16,415,498,.07),el(.24,.16,415,498,.07),el(.48,.7,415,498,.07),el(.35,.5,372,447,.05);break;case"pad":He(.1,.5,"lowpass",240,.8,0,110,bn),He(.13,.6,"bandpass",1900+Math.random()*700,.7,.015,1100,xn),Math.random()<.3&&He(.09,.12,"bandpass",430+Math.random()*160,12,.05,520);break;case"mud":for(let e=0;e<5;e++){let t=e*.24+Math.random()*.04;He(.16,.95-e*.05,"lowpass",210,.9,t,90,bn),He(.1,.418,"bandpass",900+Math.random()*400,.8,t,420,Un)}tl(.5,.095);break;case"wood":for(let e=0;e<4;e++){let t=e*.26+Math.random()*.05;He(.045,1.3,"bandpass",780+Math.random()*160,5,t),He(.05,.78,"lowpass",300,.8,t,140,bn)}break;case"chisel":for(let e=0;e<6;e++){let t=e*.17+Math.random()*.04,i=2300+Math.random()*500;Zn([i,i*1.63,i*2.41],[.07,.05,.03],[1,.5,.3],.16,t),He(.05,.308,"bandpass",1700,1.5,t,900,xn)}He(.7,.352,"bandpass",1500,.6,.9,600,xn);break;case"plant":tl(0,.168),He(1.1,.72,"highpass",2600,.6,.35,4200,xn),He(.8,.528,"bandpass",3400,.7,.9,2400,xn);break;case"crumble":He(1.5,.35,"lowpass",420,.7,0,90,bn),He(1.7,.21,"bandpass",1500,.6,.05,500,xn);for(let e=0;e<9;e++)He(.09,.21,"lowpass",500+Math.random()*500,.8,.1+Math.random()*1.1,160,Un);break;case"bid":He(.05,1,"bandpass",640,4),He(.06,.6,"lowpass",260,.8,0,120,bn);break;case"sold":[0,.22].forEach(e=>{He(.06,1.35,"bandpass",560,4,e),He(.09,.9,"lowpass",240,.8,e,100,bn)}),setTimeout(()=>yt("gold"),420);break;case"camels":for(let e=0;e<9;e++)setTimeout(()=>yt("pad"),e*380+Math.random()*90);break;case"fireworks":for(let e=0;e<6;e++){let t=e*.55+Math.random()*.2;He(.4,.06,"bandpass",1300,5,t,2600),He(.5,.85,"lowpass",260,.8,t+.4,70,bn);for(let i=0;i<14;i++)He(.03,.119*Math.random(),"highpass",3e3,.7,t+.5+Math.random()*.7)}break;case"card":He(.09,.3,"highpass",2600,.7,0,5200),He(.05,.22,"bandpass",1500,1.4,.05);break;case"flip":He(.42,.26,"bandpass",700,.8,0,2600,Un),He(.05,.5,"bandpass",1900,1.6,.38);break;case"land":He(.05,.5,"bandpass",900,1.6),He(.08,.4,"lowpass",260,.8,0,120,bn);break;case"dbl":Zn([1580,4361,8532],[.7,.4,.2],[1,.35,.12],.12),Zn([2100,5790,9100],[.9,.45,.2],[1,.35,.12],.12,.2);break;case"swipe":He(.3,.5,"bandpass",600,.7,0,3400,Un),He(.26,.4,"bandpass",3e3,.8,.22,700,Un);break;case"shield":Zn([410,1130,2210,3650],[1.1,.7,.4,.2],[1,.7,.45,.3],.2),He(.05,.4,"bandpass",2400,1.5);break;case"camera":He(.03,.5,"highpass",2600,.8),He(.05,.4,"bandpass",1400,1.2,.07);break;case"radio":He(.03,.5,"bandpass",1500,1.6),He(.3,.16,"bandpass",2100,.9,.04,1700);for(let e=0;e<5;e++)He(.02,.22*Math.random(),"bandpass",2600,2,.06+Math.random()*.25);He(.035,.4,"bandpass",1100,1.8,.36);break;case"wing":He(.17,.3,"bandpass",620,.8,0,240,Un),He(.09,.1,"highpass",2200,.7,.03,1500,Un);break;case"saffron":for(let e=0;e<5;e++){let t=1.35+e*.4+Math.random()*.05;He(.27,5,"bandpass",1500+Math.random()*500,.6,t,850,xn),He(.14,.5,"lowpass",300,.8,t,130,bn)}setTimeout(()=>Ys("grunt",.6,.1,.1),1900),setTimeout(()=>Ys("camel",.5,.1,.1),3300);break;case"horn":el(0,.45,415,498,.07);break}}var ed=[0,4.2,8,12.5,18,30];function P_(n,e){if(Gt.ev){Gt.evT+=n;let s=Gt.ev(Gt.evT);if(s)return s;Gt.ev=null}let t=e.car;if(!t)return Gt.gear=0,Gt.off=9,{rpm:780,thr:0,vol:0,k:3};t.on?Gt.off=0:Gt.off=(Gt.off||0)+n;let i=780+20*Math.sin(e.t*1.7);if(t.slip>8){Gt.gear=1;let s=Math.min(1,t.slip/22),r=Math.sin(e.t*2.3)*.5+Math.sin(e.t*5.3+1)*.3;return{rpm:1500+2200*s+350*r,thr:.45+.45*s,vol:.17*t.k,spray:s*t.k,k:5}}if(t.v>.15||t.slip>.8){let s=Math.max(1,Gt.gear);Gt.shift>0?Gt.shift-=n:s<5&&t.v>ed[s]?(s++,Gt.shift=.28):s>1&&t.v<ed[s-1]*.72&&(s--,Gt.shift=.15),Gt.gear=s;let r=Math.max(i+120,900+(t.v+t.slip*.35)/ed[s]*1750),a=Gt.shift>0?.1:Math.max(.06,Math.min(1,.28+t.acc*.3+Math.max(0,t.up)*1.6+(t.slip>.8?.25:0)));return{rpm:r+a*260,thr:a,vol:(.075+.085*a)*t.k,roll:Math.min(1,t.v/9)*t.k,spray:Math.min(.25,t.slip*.05)*t.k,k:6}}return Gt.gear=0,{rpm:i,thr:.06,vol:.055*t.k*Math.max(0,Math.min(1,1-(Gt.off-2.2)/1.2)),k:3.5}}var Ws=null;function E0(n,e){if(!Ve||Ve.state!=="running")return;Gt.ev=null,Wn&&[Wn.eg,Wn.rg,Li.rollG,Li.crG,Li.sprG,Li.digG,nl.fg].forEach(s=>It(s.gain,0,.1)),Xs&&[Xs.rg,Xs.rg2,Xs.rg3].forEach(s=>It(s.gain,0,.3)),Ia&&It(Ia.cg.gain,0,.3);let t=e.storm||0,i=e.oasis||0;It(pi.wg.gain,.075*(1-i*.5)+t*.1,.8),It(pi.hg.gain,.016*(1-i)+t*.03,.6),It(pi.sg.gain,t*.26,.4),It(pi.sgr.gain,t*.06,.4),i>0&&!Ws&&qh("env",()=>{let s=Ot(0),r=Ot(.6),a=At("bandpass",620,.8);Vn(.37,.35,r.gain),Vn(.23,.25,r.gain),Vn(.31,180,a.frequency),vn(wn(Un),[a,r,s]);let o=Ot(0),l=Ot(.55);Vn(.17,.3,l.gain),Vn(.41,.2,l.gain),vn(wn(xn,.7),[At("highpass",2600),At("lowpass",8e3),l,o]),Ws={lap:s,lf:o,t:0}}),Ws&&(It(Ws.lap.gain,i*.16,.6),It(Ws.lf.gain,i*.09,.6),Ws.t-=n,Ws.t<0&&(Ws.t=.3+Math.random()*1.6,i>.2&&_0(0,.02*i)))}var Wh=0;function w0(n,e){if(!Ve||Ve.state!=="running")return;E0(n,{storm:e.storm,oasis:0}),Wh=Math.max(0,Wh-n*26);let t=e.q?.4:1,i=Math.min(1,e.v/11);It(pi.wg.gain,.05*t+e.storm*.1+i*.025*t,.6),Wn&&(Wn.es.playbackRate.setTargetAtTime(1.5+i*.7,Ve.currentTime,.3),Wn.drive.gain.setTargetAtTime(.9,Ve.currentTime,.2),Wn.elp.frequency.setTargetAtTime(950,Ve.currentTime,.2),It(Wn.eg.gain,.05*e.car*i*t,.4),It(Li.rollG.gain,.045*e.car*i*t,.4),It(Li.crG.gain,.02*e.car*i*t,.4))}function T0(n){!Ve||di||Ve.state!=="running"||Wh>9||(Wh++,He(.09,.34*n,"lowpass",190+Math.random()*70,.8,0,85,bn),He(.07,.2*n,"bandpass",1500+Math.random()*900,.7,.008,900,xn))}function A0(n,e){if($f-=n,$f<0&&($f=.04+Math.random()*.2,e>0)){let t=Ve.currentTime,i=Ve.createBufferSource();i.buffer=js;let s=At("bandpass",1800+Math.random()*3500,3),r=Ve.createGain();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.05*e*Math.random(),t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.03+Math.random()*.05),i.connect(s),s.connect(r),r.connect(qn),i.start(t,Math.random()*2),i.stop(t+.12)}}function R0(n){!Ve||Ve.state!=="running"||(E0(n,{storm:0,oasis:0}),It(pi.wg.gain,.03,.8),It(pi.hg.gain,0,.6),nl&&It(nl.fg.gain,.03,.5),It(y0().cg.gain,.03,1.5),A0(n,.9))}function C0(n,e){if(!Ve||Ve.state!=="running")return;n=Math.min(n,.1);let t=e.env,i=Ve.currentTime;t!==Hh&&(Hh==="day"&&t==="night"&&yt("night"),t==="rain"&&Hh!=="rain"&&yt("rainstart"),Hh=t),It(pi.wg.gain,(t==="night"?.07:t==="rain"?.12:.06)*(e.title?.7:1),.8);let s=e.storm||0;if(It(pi.hg.gain,(t==="rain"?0:.012)+s*.03,.6),It(pi.sg.gain,s*.26,.4),It(pi.sgr.gain,s*.06,.4),t==="rain"||Xs){let h=v0(),d=t==="rain"?1:0;It(h.rg.gain,.22*d,1),It(h.rg2.gain,.09*d,1.2),It(h.rg3.gain,.015*d,1)}if(t==="night"||Ia){let h=y0();It(h.cg.gain,t==="night"?.045:0,1.5)}t==="rain"?(Gh-=n,Gh<0&&(Gh=10+Math.random()*18,yt("thunder"))):Gh=3+Math.random()*4;let r=P_(n,e);r.lin?Gt.rpm=Math.min(r.rpm,Gt.rpm+r.lin*n):Gt.rpm+=(r.rpm-Gt.rpm)*(1-Math.exp(-n*(r.k||3)));let a=[1,.86,1.14,.93,1.07,.8,1.2,.98][(e.car&&e.car.id||0)%8],o=Gt.rpm,l=r.thr;Wn.es.playbackRate.setTargetAtTime(Math.max(.15,o/b0*a),i,.04),Wn.drive.gain.setTargetAtTime(.7+l*1.6,i,.08),Wn.elp.frequency.setTargetAtTime(Math.min(5500,850+l*1500+Math.max(0,o-750)*.5),i,.08),It(Wn.eg.gain,r.vol,.12),It(Wn.rg.gain,r.vol?l*Math.min(1,o/4e3)*.05:0,.12),Wn.roar.frequency.setTargetAtTime(500+o*.12,i,.1);let c=r.spray||0,u=r.roll||0;It(Li.sprG.gain,c*.17,.1),It(Li.digG.gain,c*.14,.12),It(Li.rollG.gain,u*.08,.12),It(Li.crG.gain,u*.03,.12),u>.3&&Math.random()<n*.6&&T_(.02+Math.random()*.025),It(nl.fg.gain,e.campNear>0&&t!=="rain"?.035*e.campNear:0,.5),A0(n,t!=="rain"?e.campNear:0)}function Kt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ht;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=P0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let b=0;b<a[u].length;++b)f.push(a[u][b][d]);let g=P0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function P0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new rt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let b=u.getComponent(d,g);o.setComponent(d+h,g,b)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function sd(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,a=0,o=Object.keys(n.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),g=Math.pow(10,f),b=d*g;for(let m=0;m<r;m++){let x=i?i.getX(m):m,y="";for(let v=0,_=o.length;v<_;v++){let E=o[v],M=n.getAttribute(E),S=M.itemSize;for(let w=0;w<S;w++)y+=`${Math.trunc(M[h[w]](x)*g+b)},`}y in t?u.push(t[y]):(l.push(x),t[y]=a,u.push(a),a++)}let p=n.clone();for(let m in n.attributes)p.setAttribute(m,I0(n.attributes[m],l,c));for(let m in n.morphAttributes)p.morphAttributes[m]=n.morphAttributes[m].map(x=>I0(x,l,c));return p.setIndex(u),p}function I0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}function Ge(n,e){let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function I_(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Ge(t,i),c=Ge(t+1,i),u=Ge(t,i+1),h=Ge(t+1,i+1);return l+(c-l)*a+(u-l)*o+(l-c-u+h)*a*o}function Wt(n,e,t){let i=0,s=.5,r=1;for(let a=0;a<t;a++)i+=s*I_(n*r,e*r),r*=2.03,s*=.5;return i}var ft=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function D_(n,e){let t=n*.86+e*.5,i=-n*.5+e*.86,s=Wt(n*.0042+3,e*.0042-7,4)*3.4,r=t*.0046+s+Math.sin(i*.0041)*1.3,a=r-Math.floor(r),o=.74+Wt(n*.003,e*.003,2)*.14,l=a<o?Math.pow(ft(0,o,a),1.25):1-ft(o,1,a),c=Math.max(0,Wt(n*.0021+5,e*.0021+1,4)*1.9-.35);return Wt(n*.0015-9,e*.0015+4,5)*42+l*24*c+Wt(n*.035,e*.035,2)*.55-24}var Mt=[.864,.503];function il(n,e){let t=n*Mt[0]+e*Mt[1],i=-n*Mt[1]+e*Mt[0],s=t*.0105+Wt(n*.006+11,e*.006+2,3)*2.6+Math.sin(i*.011)*.8,r=s-Math.floor(s),a=r<.72?Math.pow(r/.72,1.5):Math.pow(1-(r-.72)/.28,1.15),o=ft(.42,.7,Wt(n*.0034+21,e*.0034+9,3));return D_(n,e)+a*17*o}var $i;function L_(){if($i)return $i;let n=256,e=new Uint8Array(n*n*4),t=64;for(let i=0;i<n;i++)for(let s=0;s<n;s++){let r=s/4,a=i/4,o=Math.floor(r),l=Math.floor(a),c=r-o,u=a-l,h=c*c*(3-2*c),d=u*u*(3-2*u),f=(y,v)=>Ge(y%t+7,v%t+3),g=f(o,l),b=f(o+1,l),p=f(o,l+1),m=f(o+1,l+1),x=(i*n+s)*4;e[x]=e[x+1]=e[x+2]=255*(g+(b-g)*h+(p-g)*d+(g-b-p+m)*h*d),e[x+3]=255}return $i=new Is(e,n,n),$i.wrapS=$i.wrapT=Hn,$i.magFilter=An,$i.minFilter=Ci,$i.generateMipmaps=!0,$i.needsUpdate=!0,$i}function jh(n,e,t){n.customProgramCacheKey=()=>"nafud"+(t?1:0),n.onBeforeCompile=i=>{if(Object.assign(i.uniforms,e,{uNz:{value:L_()}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=position;vWN=normal;`),t){i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <color_fragment>",`#include <color_fragment>
float sDist=length(vWP-cameraPosition);diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.88,.8),smoothstep(.93,.85,normalize(vWN).y));`).replace("#include <normal_fragment_maps>",ut.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;","vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;mapN.xy*=mix(.9,.2,smoothstep(14.,120.,sDist));"));return}i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform float uT,uWind,uGl;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
uniform sampler2D uNz;float n21(vec2 p){return texture2D(uNz,p*.015625).r;}`).replace("#include <color_fragment>",`#include <color_fragment>
float sDist=length(vWP-cameraPosition),slip=smoothstep(.93,.85,normalize(vWN).y);
vec2 wq=vec2(dot(vWP.xz,vec2(${Mt[0]},${Mt[1]})),dot(vWP.xz,vec2(${-Mt[1]},${Mt[0]})));
diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.88,.8),slip);
diffuseColor.rgb*=.94+.12*n21(vWP.xz*.8)*smoothstep(160.,20.,sDist)+.05*h21(floor(vWP.xz*28.))*smoothstep(16.,4.,sDist);
if(sDist<110.&&uWind>.01){float snake=smoothstep(.6,.88,n21(vec2(wq.x*.16-uT*1.5,wq.y*1.1+n21(wq*.12+uT*.12)*3.)))*n21(vec2(wq.x*.03-uT*.35,wq.y*.05));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.72,.46),snake*.1*uWind*smoothstep(110.,12.,sDist)*(1.-slip));}`).replace("#include <normal_fragment_maps>",ut.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",`vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;vec3 mapB=texture2D(normalMap,vNormalMapUv.yx*.137+.31).xyz*2.-1.;
mapN.xy=(mapN.xy*mix(.45,1.15,n21(vWP.xz*.07))+mapB.xy*.8)*(1.-slip*.85)*mix(1.,.3,smoothstep(18.,170.,sDist));`)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(sDist<30.){vec2 gc=floor(vWP.xz*24.);float gh=h21(gc);if(gh>.965){float gp=sin(gh*917.+dot(normalize(cameraPosition-vWP),vec3(h21(gc+7.),h21(gc+13.),h21(gc+19.))-.5)*70.);totalEmissiveRadiance+=vec3(1.,.86,.62)*smoothstep(.93,1.,gp)*.9*uGl*smoothstep(30.,8.,sDist);}}`)}}function _t(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function La(){let e=new Float32Array(262144);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let a=r/512,o=s/512,l=Math.sin((o*14+Math.sin(a*6.283*2)*.35+Math.sin(a*6.283*5+o*9)*.08)*6.283);e[s*512+r]=Math.pow((l+1)/2,1.6)+(Math.random()-.5)*.18}let t=_t(512,512,s=>{let r=s.createImageData(512,512),a=r.data;for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=e[o*512+(l+1)%512]-e[o*512+(l+512-1)%512],u=e[(o+1)%512*512+l]-e[(o+512-1)%512*512+l],h=-c*1.6,d=-u*1.6,f=1,g=Math.hypot(h,d,f),b=(o*512+l)*4;a[b]=(h/g*.5+.5)*255,a[b+1]=(d/g*.5+.5)*255,a[b+2]=(f/g*.5+.5)*255,a[b+3]=255}s.putImageData(r,0,0)}),i=new Tt(t);return i.wrapS=i.wrapT=Hn,i.repeat.set(620,620),i.anisotropy=8,i.colorSpace=Di,i}function Sr(){let n=_t(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});return new Tt(n)}function on(n,e,t,i,s,r){n.fillStyle=r||"#f4e6cf",n.fillRect(e,t,i,s);let a=Math.max(2,Math.round(i/s)),o=i/a;for(let l=0;l<a;l++){let c=e+l*o;n.fillStyle="#c8432b",n.beginPath(),n.moveTo(c,t),n.lineTo(c+o,t),n.lineTo(c+o/2,t+s*.5),n.fill(),n.fillStyle="#1b1a4b",n.beginPath(),n.moveTo(c,t+s),n.lineTo(c+o,t+s),n.lineTo(c+o/2,t+s*.5),n.fill(),n.fillStyle="#f2a93b",n.beginPath(),n.moveTo(c,t+s*.3),n.lineTo(c+o*.18,t+s*.5),n.lineTo(c,t+s*.7),n.lineTo(c-o*.18,t+s*.5),n.fill()}}function Fa(n,e,t,i,s){let r=_t(t,i,o=>{let l=Math.round(i*.19);o.fillStyle=e,o.fillRect(0,0,t,i),on(o,0,0,t,l),on(o,0,i-l,t,l),o.fillStyle="#f2a93b",o.fillRect(0,l,t,4),o.fillRect(0,i-l-4,t,4),o.fillStyle="#fff6e4",o.font="400 "+s+'px Lalezar,"Readex Pro",Tahoma,sans-serif',o.textAlign="center",o.textBaseline="middle",o.direction="rtl",o.fillText(n,t/2,i/2+s*.06)}),a=new Tt(r);return a.colorSpace=xt,a.anisotropy=8,a}function sl(n){let e=_t(256,256,(i,s,r)=>{i.fillStyle="#231d1b",i.fillRect(0,0,s,r);for(let a=0;a<r;a+=3)i.fillStyle="rgba(255,240,215,"+Math.random()*.06+")",i.fillRect(0,a,s,1);i.fillStyle="#e9dcc0",i.fillRect(0,60,s,9),i.fillRect(0,190,s,9),on(i,0,104,s,50)}),t=new Tt(e);return t.colorSpace=xt,t.wrapS=t.wrapT=Hn,t.repeat.set(n,1),t.anisotropy=8,t}function D0(n,e,t){let i=[];for(let s=0;s<n;s++){let r=new Jn(.04,e*(.8+Ge(s,1)*.8),3);r.translate(0,e*.5,0),r.rotateZ((Ge(s,2)-.5)*1.4*t),r.rotateY(s*2.4),r.translate((Ge(s,3)-.5)*.4,0,(Ge(s,4)-.5)*.4),i.push(r)}return Kt(i)}var xs=(n,e)=>n>e&&n>=540&&e<=520;var Fi=n=>String(n).replace(".","\u066B").replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),rl=(n,e)=>{n&&n.textContent!==e&&(n.textContent=e)};function Yh(n,e,t){let i=null,s={},r={},a=null,o=[],l=0,c=9,u=Math.floor(Math.random()*9),h=[],d=document.createElement("div");d.className="bck",e.appendChild(d);function f(){let y=document.querySelector(n+" .njh-board");if(!y)return i=null,null;let v=[...y.querySelectorAll(".njr")];if(!v.length)return null;if(i!==v[0]){i=v[0],s={},v.forEach(E=>{s[E.dataset.t]=E});let _=document.querySelector(n+" .njmap");return r=_?{m:_,b:_.querySelector(".bcr b"),u:_.querySelector(".bcr span"),sp:_.querySelector(".bcsp"),s:_.querySelector(".njmap-l s")}:{},h=_?[..._.querySelectorAll(".njmap-l>i")]:[],{fresh:!0,r:v}}return{fresh:!1,r:v}}function g(y,v,_){let E=f();if(!E||E.r.length!==y.length||!E.fresh&&!v)return;let M=E.fresh?null:E.r.map(S=>{let w=S.getBoundingClientRect();return[w.left,w.top]});y.forEach((S,w)=>{let R=s[S];R&&(R.style.order=w+1,rl(R.querySelector("em"),Fi(w+1)),R.classList.toggle("ld",w===0),R.classList.toggle("hjup",_(S)))}),M&&E.r.forEach((S,w)=>{let R=S.getBoundingClientRect(),A=M[w][0]-R.left,I=M[w][1]-R.top;(A||I)&&S.animate&&S.animate([{translate:A+"px "+I+"px"},{translate:"0 0"}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)"})})}function b(y){f()&&(y.order.forEach((v,_)=>{let E=s[v];E&&rl(E.querySelector(".bcg"),_?y.gap(v):"\u0627\u0644\u0635\u062F\u0627\u0631\u0629")}),y.order.forEach((v,_)=>{h[v]&&(h[v].style.zIndex=20-_)}),rl(r.b,Fi(y.rem)),rl(r.u,y.unit),y.sp!=null&&rl(r.sp,Fi(y.sp)),r.m&&r.m.classList.toggle("fin",!!y.fin),h.forEach((v,_)=>{y.x[_]!=null&&v.style.setProperty("--x",(y.x[_]*100).toFixed(2)+"%")}),r.s&&(r.s.style.width=((y.x[y.order[0]]||0)*100).toFixed(2)+"%"))}function p(y){a=y,t&&t(y),l=y.d||5,d.innerHTML="";let v=document.createElement("small"),_=document.createElement("b"),E=document.createElement("span");v.textContent=y.a,_.textContent=y.b,E.textContent=y.s||"",d.append(v,_,E),d.style.setProperty("--c",y.c||"#f2a93b"),d.classList.add("on")}function m(y,v,_,E){o.length<2&&o.push({a:y,b:v,s:_,c:E,d:4.2}),a&&a.fact&&(l=Math.min(l,.2))}function x(y,v,_){if(a){l-=y,v||(l=0),l<=0&&(a=null,d.classList.remove("on"),c=13);return}if(!v){c=Math.max(c,4),o.length=0;return}if(o.length)return p(o.shift());if(_&&(c-=y)<=0){let E=typeof _=="function"?_():_[u++%_.length];p({a:E[0],b:E[1],s:E[2],d:7,fact:1})}}return{order:g,live:b,say:m,tick:x,reset(){i=null,o.length=0}}}var L0=[["\u0645\u0646 \u0623\u0635\u0648\u0644 \u0627\u0644\u0628\u0631","\u0646\u0633\u0651\u0645 \u0627\u0644\u0643\u0641\u0631\u0627\u062A \u0627\u0644\u0623\u0631\u0628\u0639","\u0645\u0646 \u0663\u0665 \u0625\u0644\u0649 \u0661\u0665 \u0631\u0637\u0644\u060C \u064A\u0639\u0631\u0636 \u0627\u0644\u0643\u0641\u0631 \u0648\u064A\u0637\u0641\u062D \u0641\u0648\u0642 \u0627\u0644\u0631\u0645\u0644"],["\u0645\u0646 \u0623\u0635\u0648\u0644 \u0627\u0644\u0628\u0631","\u0648\u0642\u0651\u0641 \u0641\u064A \u0623\u0631\u0636 \u0645\u0633\u062A\u0648\u064A\u0629","\u0627\u0644\u0648\u0642\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0637\u0639\u0633 \u0623\u0648 \u062A\u062D\u062A\u0647 \u063A\u0631\u0627\u0632"],["\u0645\u0646 \u0623\u0635\u0648\u0644 \u0627\u0644\u0628\u0631","\u0644\u0627 \u062A\u0641\u0631\u0645\u0644 \u0628\u0642\u0648\u0629","\u062E\u0644\u0651\u0647\u0627 \u062A\u0647\u062F\u064A \u0644\u062D\u0627\u0644\u0647\u0627\u060C \u0627\u0644\u0641\u0631\u0627\u0645\u0644 \u062A\u0643\u0648\u0651\u0645 \u0627\u0644\u0631\u0645\u0644 \u0642\u062F\u0627\u0645 \u0627\u0644\u0643\u0641\u0631"],["\u0645\u0646 \u0623\u0635\u0648\u0644 \u0627\u0644\u0628\u0631","\u0627\u0637\u0644\u0639 \u0627\u0644\u0637\u0639\u0633 \u0639\u0650\u062F\u0650\u0644","\u0644\u0627 \u062A\u0642\u0637\u0639\u0647 \u0639\u0644\u0649 \u062C\u0646\u0628\u060C \u062A\u0646\u0642\u0644\u0628 \u0627\u0644\u0633\u064A\u0627\u0631\u0629"],["\u0645\u0646 \u0623\u0635\u0648\u0644 \u0627\u0644\u0628\u0631","\u062E\u0630 \u0639\u0632\u0645\u0643 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0639\u0629","\u0648\u062E\u0641\u0651\u0641 \u0642\u0628\u0644 \u0627\u0644\u0642\u0645\u0629\u060C \u0645\u0627 \u062A\u062F\u0631\u064A \u0648\u0634 \u0648\u0631\u0627\u0647\u0627"],["\u0625\u0630\u0627 \u063A\u0631\u0651\u0632\u062A","\u0627\u0631\u0641\u0639 \u0631\u062C\u0644\u0643 \u0639\u0644\u0649 \u0637\u0648\u0644","\u0643\u0644 \u0645\u0627 \u062F\u0639\u0633\u062A \u0646\u0632\u0644\u062A \u0623\u0643\u062B\u0631"],["\u0625\u0630\u0627 \u063A\u0631\u0651\u0632\u062A","\u0628\u0639\u0651\u062F \u0627\u0644\u0631\u0645\u0644 \u0642\u0628\u0644 \u0627\u0644\u0633\u062D\u0628","\u0645\u0646 \u0642\u062F\u0627\u0645 \u0627\u0644\u0643\u0641\u0631\u0627\u062A \u0648\u062A\u062D\u062A \u0627\u0644\u0633\u064A\u0627\u0631\u0629"],["\u0627\u0644\u0641\u0632\u0639\u0629","\u0627\u0644\u0648\u0627\u064A\u0631 \u0639\u0644\u0649 \u062E\u0637 \u0648\u0627\u062D\u062F","\u0627\u0644\u0633\u062D\u0628 \u0645\u0646 \u0627\u0644\u062C\u0646\u0628 \u064A\u0636\u0631 \u0627\u0644\u0633\u064A\u0627\u0631\u062A\u064A\u0646"],["\u0627\u0644\u0641\u0632\u0639\u0629","\u0627\u0633\u062D\u0628 \u0628\u0647\u062F\u0648\u0621","\u0648\u062D\u0637 \u0642\u0645\u0627\u0634\u0629 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u064A\u0631\u060C \u0648\u0623\u0628\u0639\u062F\u0648\u0627 \u0639\u0646\u0647"],["\u0628\u0639\u062F \u0627\u0644\u0646\u0641\u0648\u062F","\u0627\u0646\u0641\u062E \u0643\u0641\u0631\u0627\u062A\u0643","\u0642\u0628\u0644 \u0645\u0627 \u062A\u0637\u0644\u0639 \u0639\u0644\u0649 \u0627\u0644\u0632\u0641\u0644\u062A"],["\u0646\u0635\u064A\u062D\u0629 \u0646\u062C\u0627\u0629","\u062E\u0644\u0651\u0643 \u0639\u0646\u062F \u0627\u0644\u0633\u064A\u0627\u0631\u0629","\u0623\u0633\u0647\u0644 \u0644\u0647\u0645 \u064A\u0644\u0642\u0648\u0646\u0643"],["\u0627\u0644\u0642\u0627\u0631\u0645\u0646","\u064A\u062E\u062A\u0635\u0631 \u0627\u0644\u0637\u0631\u064A\u0642","\u0664\u0660 \u0643\u0644\u0645 \u0623\u0642\u0644 \u0639\u0644\u064A\u0643\u0645"],["\u0627\u0644\u0641\u0632\u0639\u0629","\u0627\u0633\u062D\u0628\u0648\u0627 \u0627\u0644\u0645\u063A\u0631\u0651\u0632","\u0648\u0644\u0643\u0645 \u0663\u0660 \u0631\u064A\u0627\u0644 \u0632\u064A\u0627\u062F\u0629"]],F0=[["\u0645\u0627 \u0646\u0634\u0648\u0641 \u0625\u0644\u0627 \u0637\u0639\u0648\u0633","\u0643\u0644 \u0627\u0644\u062F\u0631\u0648\u0628 \u0646\u0641\u0633 \u0627\u0644\u0634\u0643\u0644"],["\u0644\u0642\u064A\u0646\u0627 \u0623\u062B\u0631 \u0643\u0641\u0631\u0627\u062A","\u0648\u0637\u0644\u0639 \u0623\u062B\u0631\u0646\u0627 \u062D\u0646\u0627!"],["\u0648\u064A\u0646 \u0627\u0644\u0634\u0645\u0627\u0644\u061F","\u0627\u0644\u0628\u0648\u0635\u0644\u0629 \u062A\u0644\u0641 \u0648\u062A\u062F\u0648\u0631"],["\u0646\u0633\u0645\u0639 \u0647\u0648\u0627\u0621 \u0628\u0633","\u0645\u0627 \u062D\u0648\u0644\u0646\u0627 \u0623\u062D\u062F"]];function N0(n,e){let{height:t,TP:i,TT:s,TY:r,NS:a,TL:o,sfx:l,ar:c,esc:u,el:h,sideView:d}=e,f={fin:null,kmT:0,fto:0,tk:Math.floor(Math.random()*6),ck:Math.floor(Math.random()*4),pk:Math.floor(Math.random()*6)};n.ts=1;let g=h("div","nj3l",n.host),b=h("div","hjph",g),p=Yh(".nji",g,C=>{if(C.a.indexOf("\u{1F4FB}")===0)try{l("radio")}catch{}}),m=h("div","hjsk",g);g.classList.add("njbx"),m.textContent="\u0627\u0636\u063A\u0637 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u0644\u062A\u062E\u0637\u064A",n.host.addEventListener("pointerdown",()=>{f.fin&&!f.fin.done&&f.fin.t>.8&&A()});let x=C=>document.documentElement.classList.toggle("hjfin",C),y=(C,D,H)=>Math.max(0,Math.round((1-Math.min(1,D.df))*H)),v=C=>document.querySelector(".nji "+C),_=(C,D)=>{C&&C.textContent!==D&&(C.textContent=D)};function E(C){if(f.kmT-=C,f.kmT>0)return;f.kmT=.12;let D=n.state,H=D.goal,z=n.t<n.moveUntil&&n.moving>=0&&D.teams[n.moving]?n.moving:D.mode==="end"&&D.win>=0?D.win:D.focus,J=n.cars[z];if(!J||!v(".njmap"))return;n.cars.forEach((B,Y)=>{let O=D.teams[Y],te=v('.njr[data-t="'+Y+'"]'),ie=y(O,B,H);if(te&&!O.out){_(te.querySelector(".bcg"),ie?"\u0628\u0627\u0642\u064A "+Fi(ie)+" \u0643\u0644\u0645":"\u0648\u0635\u0644\u062A \u26FA"),_(te.querySelector(".njr-k b"),Fi(ie));let U=te.querySelector(".sig");U&&(U.dataset.s=Math.min(4,1+Math.floor(B.df*4)))}!O.out&&!O.stuck&&_(B.lab.querySelector("span"),ie?"\u0628\u0627\u0642\u064A "+Fi(ie)+" \u0643\u0645":"\u0648\u0635\u0644\u062A \u26FA")});let X=v(".njmap");X.style.setProperty("--fc",D.teams[z].col),_(X.querySelector(".bcw"),D.teams[z].name),_(X.querySelector(".bcr b"),Fi(y(D.teams[z],J,H))),X.querySelectorAll(".njmap-l>i").forEach((B,Y)=>{n.cars[Y]&&B.style.setProperty("--x",(Math.min(1,n.cars[Y].df)*100).toFixed(2)+"%")});let ne=X.querySelector(".njmap-l s");ne&&(ne.style.width=(Math.min(1,J.df)*100).toFixed(2)+"%");let T=X.querySelector(".ndl");if(T){let B=M(),Y=J.obj.position,O=Math.atan2(B.x-n.camera.position.x,B.z-n.camera.position.z)-Math.atan2(n.camLook.x-n.camera.position.x,n.camLook.z-n.camera.position.z);T.style.transform="rotate("+(-O*57.3+Math.sin(n.t*3.1)*5).toFixed(1)+"deg)"}}let M=()=>i[a];function S(){let C=n.state;if(C.mode==="race"){if(f.seen=f.seen||[],f.fc!==C.focus){f.fc=C.focus;let D=C.teams[C.focus];D&&D.stuck&&!D.out&&p.say("\u{1F4FB} \u0646\u062F\u0627\u0621 \u0645\u0646 "+D.name,"\u0645\u063A\u0631\u0651\u0632\u064A\u0646!",D.stuck==="sand"?"\u0646\u062D\u062A\u0627\u062C \u0648\u0627\u064A\u0631 \u0623\u0648 \u0641\u0632\u0639\u0629":"\u0645\u0639\u0646\u0627 \u0627\u0644\u0648\u0627\u064A\u0631\u060C \u0628\u0627\u0642\u064A \u0627\u0644\u0628\u0646\u0632\u064A\u0646",D.col)}n.cars.forEach((D,H)=>{let z=C.teams[H],J=Math.floor(D.df*C.goal/50+1e-6),X=(1-D.df)*C.goal<=45,ne=f.seen[H];if(f.seen[H]=[J,X],!ne||z.out||D.v<1)return;let T=y(z,D,C.goal);X&&!ne[1]&&T?p.say("\u{1F4FB} "+z.name,"\u0634\u0641\u0646\u0627 \u0646\u0648\u0631 \u0627\u0644\u0645\u062E\u064A\u0645!","\u0628\u0627\u0642\u064A \u0644\u0646\u0627 "+Fi(T)+" \u0643\u0644\u0645",z.col):J>ne[0]&&!X&&p.say("\u{1F4FB} "+z.name,"\u0644\u0642\u064A\u0646\u0627 \u0644\u0648\u062D\u0629 "+Fi(J*50),"\u0628\u0627\u0642\u064A \u0644\u0646\u0627 "+Fi(T)+" \u0643\u0644\u0645",z.col)})}}let w=()=>{let C=n.state,D=C.teams.filter(H=>!H.out);if(f.tk++%2&&D.length){let H=D[Math.floor(Math.random()*D.length)],z=F0[f.ck++%F0.length];return["\u{1F4FB} "+H.name,z[0],z[1]]}return L0[f.pk++%L0.length]};function R(C){f.fin={win:C,t:0,ph:0,pt:0,done:0},x(!0),clearTimeout(f.fto),f.fto=setTimeout(()=>A(),6e4);try{l("horn")}catch{}}function A(){let C=f.fin;if(!(!C||C.done)&&(C.done=1,clearTimeout(f.fto),n.ts=1,b.classList.remove("on"),m.classList.remove("on"),x(!1),C.ph<1)){n.drive.finish(C.win),n.snap=1;try{l("win")}catch{}}}function I(){f.fin&&!f.fin.done&&(f.fin.done=1,clearTimeout(f.fto),b.classList.remove("on"),m.classList.remove("on"),x(!1)),f.fin=null,n.ts=1}function V(C){let D=f.fin;if(!D||D.done)return;D.t+=C;let H=n.cars[D.win],z=n.state;if(!H)return A();if(D.ph===0){if(m.classList.toggle("on",D.t>1),n.ts=H.fin>.02&&H.fin<.2?.5:1,H.fin>=.2){D.ph=1,D.pt=0,n.ts=.6;let J=z.teams[D.win],X=z.day||1;b.innerHTML='<small>\u26FA \u0648\u0635\u0644\u0648\u0627 \u0627\u0644\u0645\u062E\u064A\u0645</small><b style="--c:'+J.col+'">'+u(J.name)+"</b><span>\u0631\u062C\u0639\u0648\u0627 \u0633\u0627\u0644\u0645\u064A\u0646 \u0628\u0639\u062F <u>"+(X===1?"\u064A\u0648\u0645":X===2?"\u064A\u0648\u0645\u064A\u0646":c(X)+(X<11?" \u0623\u064A\u0627\u0645":" \u064A\u0648\u0645"))+"</u> \u0641\u064A \u0627\u0644\u0628\u0631</span>",b.classList.add("on");try{l("win")}catch{}}}else D.ph===1?(D.pt+=C,D.pt>3.4&&(D.ph=2,D.pt=0,n.ts=1,b.classList.remove("on"))):(D.pt+=C,D.pt>1.4&&A())}return{T:f,startFin:R,endFin:A,reset:I,live:()=>!!(f.fin&&!f.fin.done),photo:()=>!!(f.fin&&!f.fin.done&&f.fin.ph<2),fresh:()=>{f.kmT=0,E(0)},clear:()=>{f.seen=null,f.fc=-1,p.reset()},step(C){V(C);let D=n.state;D&&D.teams.length&&D.teams.length===n.cars.length&&D.mode!=="title"&&D.mode!=="garage"&&(E(C),S(),p.tick(C,D.mode==="race"&&!D.q,w))}}}var cd=n=>String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),Ks=.185,Zs=.175,es=[["body",-1,0,1.5,0],["n1",0,.7,1.52,0],["n2",1,1.22,1.36,0],["n3",2,1.62,1.72,0],["tail",0,-.98,1.62,0],["fl0",0,.5,1.52,Ks],["fl1",5,.5,.7,Ks],["fl2",6,.5,.17,Ks],["fr0",0,.5,1.52,-Ks],["fr1",8,.5,.7,-Ks],["fr2",9,.5,.17,-Ks],["hl0",0,-.6,1.5,Zs],["hl1",11,-.82,.78,Zs],["hl2",12,-.77,.17,Zs],["hr0",0,-.6,1.5,-Zs],["hr1",14,-.82,.78,-Zs],["hr2",15,-.77,.17,-Zs]],ll=[],Rt=(n,e,t,i,s,r,a,o,l)=>ll.push({g:n,a:e,b:t,ra:i,rb:s,ba:r,bb:a??r,fz:o||1,k:l||.08});Rt(0,[.46,1.5,0],[.28,1.48,0],.31,.35,0,0,.7,.12);Rt(0,[.28,1.49,0],[-.3,1.61,0],.35,.27,0,0,.74,.14);Rt(0,[-.3,1.6,0],[-.7,1.6,0],.29,.28,0,0,.74,.14);Rt(0,[-.7,1.6,0],[-.9,1.55,0],.24,.14,0,0,.8,.1);Rt(0,[.2,1.78,0],[-.12,1.8,0],.19,.17,0,0,.66,.16);Rt(0,[.07,2,0],[0,2.03,0],.125,.1,0,0,.72,.16);Rt(0,[.42,1.17,0],[.3,1.14,0],.08,.07,0,0,.8,.1);Rt(0,[.66,1.52,0],[.98,1.37,0],.205,.15,0,1,.74,.16);Rt(1,[.96,1.37,0],[1.26,1.38,0],.165,.13,1,2,.8,.06);Rt(1,[1.26,1.38,0],[1.52,1.58,0],.128,.108,2,2,.82,.06);Rt(1,[1.52,1.58,0],[1.68,1.86,0],.106,.09,2,3,.85,.05);Rt(1,[1.68,1.9,0],[1.84,1.93,0],.108,.1,3,3,.86,.05);Rt(1,[1.84,1.92,0],[2.08,1.85,0],.088,.068,3,3,.82,.05);Rt(1,[2.08,1.85,0],[2.17,1.81,0],.07,.058,3,3,.95,.03);Rt(1,[1.8,1.83,0],[2.11,1.76,0],.062,.04,3,3,.8,.025);[1,-1].forEach(n=>{Rt(1,[1.8,1.985,.06*n],[1.87,1.98,.062*n],.034,.03,3,3,1,.03),Rt(1,[1.66,1.98,.065*n],[1.6,2.07,.095*n],.03,.012,3,3,1,.02)});[[2,Ks,5],[3,-Ks,8]].forEach(([n,e,t])=>{Rt(n,[.54,1.56,e*.82],[.42,1.2,e*.95],.16,.115,0,t,.62,.1),Rt(n,[.42,1.2,e*.95],[.5,.76,e],.1,.062,t,t,.9,.05),Rt(n,[.5,.73,e],[.505,.67,e],.068,.064,t,t+1,1,.035),Rt(n,[.5,.66,e],[.49,.24,e],.05,.04,t+1,t+1,1,.03),Rt(n,[.49,.2,e],[.5,.16,e],.05,.048,t+1,t+2,1,.03),Rt(n,[.51,.12,e],[.55,.055,e],.045,.055,t+2,t+2,1.15,.03),Rt(n,[.47,.045,e],[.6,.042,e],.05,.046,t+2,t+2,1.6,.03)});[[4,Zs,11],[5,-Zs,14]].forEach(([n,e,t])=>{Rt(n,[-.62,1.6,e*.7],[-.54,1.24,e*.95],.22,.15,0,t,.56,.1),Rt(n,[-.54,1.22,e],[-.76,.86,e],.125,.062,t,t,.8,.07),Rt(n,[-.8,.83,e],[-.82,.75,e],.056,.056,t,t+1,1,.03),Rt(n,[-.82,.75,e],[-.78,.26,e],.05,.038,t+1,t+1,1,.03),Rt(n,[-.775,.2,e],[-.77,.16,e],.047,.045,t+1,t+2,1,.03),Rt(n,[-.76,.12,e],[-.72,.055,e],.042,.052,t+2,t+2,1.15,.03),Rt(n,[-.8,.045,e],[-.67,.042,e],.047,.044,t+2,t+2,1.6,.03)});Rt(6,[-.97,1.62,0],[-1.08,1.4,0],.04,.028,0,4,1,.05);Rt(6,[-1.08,1.4,0],[-1.1,1.12,0],.026,.022,4,4,1,.02);Rt(6,[-1.1,1.12,0],[-1.09,.98,0],.045,.02,4,4,1,.03);ll.forEach(n=>{n.d=[n.b[0]-n.a[0],n.b[1]-n.a[1],n.b[2]-n.a[2]],n.l2=n.d[0]**2+n.d[1]**2+n.d[2]**2||1e-9,n.R=Math.max(n.ra,n.rb)});var B0=7;function z0(n,e,t,i){let s=n.fz,r=e-n.a[0],a=t-n.a[1],o=i-n.a[2],l=Math.min(1,Math.max(0,(r*n.d[0]+a*n.d[1]+o*n.d[2])/n.l2)),c=r-n.d[0]*l,u=a-n.d[1]*l,h=(o-n.d[2]*l)/s;n.t=l;let d=Math.sqrt(c*c+u*u+h*h),f=n.ra+(n.rb-n.ra)*l;if(s===1)return d-f;let g=Math.sqrt(c*c+u*u+h*h/(s*s))||1e-6;return(d-f)*d/g}var U0=(n,e,t)=>{let i=Math.max(t-Math.abs(n-e),0)/t;return Math.min(n,e)-i*i*t*.25},Na=new Float64Array(B0);function Qi(n,e,t){Na.fill(9);for(let s of ll){let r=z0(s,n,e,t);Na[s.g]=Na[s.g]>8?r:U0(Na[s.g],r,s.k)}let i=Na[0];for(let s=1;s<B0;s++)i=U0(i,Na[s],s===1?.1:s===6?.04:.07);return i}var Jh=new Float64Array(es.length);function H0(n,e,t){let i=ll.map(o=>[z0(o,n,e,t),o.t]),s=9;i.forEach(o=>{o[0]<s&&(s=o[0])}),Jh.fill(0),i.forEach((o,l)=>{let c=Math.exp(-(o[0]-s)/.028);if(c<.004)return;let u=ll[l],h=o[1]*o[1]*(3-2*o[1]);Jh[u.ba]+=c*(1-h),Jh[u.bb]+=c*h});let r=[...Jh].map((o,l)=>[o,l]).sort((o,l)=>l[0]-o[0]).slice(0,4),a=r.reduce((o,l)=>o+l[0],0);return r.map(o=>[o[0]/a,o[1]])}function F_(n){let s=Math.ceil(3.52/n),r=Math.ceil(2.24/n),a=Math.ceil(.72/n),o=s+1,l=o*(r+1),c=new Float32Array(l*(a+1)).fill(1),u=4;for(let p=0;p<=a;p+=u)for(let m=0;m<=r;m+=u)for(let x=0;x<=s;x+=u){let y=u*n/2,v=Qi(-1.24+x*n+y,-.03+m*n+y,-.36+p*n+y);if(Math.abs(v)>u*n*1.35){let _=v>0?1:-1;for(let E=p;E<Math.min(a+1,p+u);E++)for(let M=m;M<Math.min(r+1,m+u);M++)for(let S=x;S<Math.min(s+1,x+u);S++)c[S+M*o+E*l]=_;continue}for(let _=p;_<Math.min(a+1,p+u);_++)for(let E=m;E<Math.min(r+1,m+u);E++)for(let M=x;M<Math.min(s+1,x+u);M++)c[M+E*o+_*l]=Qi(-1.24+M*n,-.03+E*n,-.36+_*n)}let h=[],d=[],f=new Int32Array(c.length).fill(-1),g=[0,1,o,o+1,l,l+1,l+o,l+o+1],b=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let p=0;p<a;p++)for(let m=0;m<r;m++)for(let x=0;x<s;x++){let y=x+m*o+p*l,v=0;for(let w=0;w<8;w++)c[y+g[w]]<0&&v++;if(!v||v===8)continue;let _=0,E=0,M=0,S=0;for(let[w,R]of b){let A=c[y+g[w]],I=c[y+g[R]];if(A<0==I<0)continue;let V=A/(A-I);_+=(w&1)+((R&1)-(w&1))*V,E+=(w>>1&1)+((R>>1&1)-(w>>1&1))*V,M+=(w>>2)+((R>>2)-(w>>2))*V,S++}f[y]=h.length/3,h.push(-1.24+(x+_/S)*n,-.03+(m+E/S)*n,-.36+(p+M/S)*n)}for(let p=1;p<a;p++)for(let m=1;m<r;m++)for(let x=1;x<s;x++){let y=x+m*o+p*l,v=c[y]<0;[[1,o,l],[o,l,1],[l,1,o]].forEach(([_,E,M])=>{if(v===c[y+_]<0)return;let S=f[y],w=f[y-E],R=f[y-E-M],A=f[y-M];S<0||w<0||R<0||A<0||(v?d.push(S,w,R,S,R,A):d.push(S,R,w,S,A,R))})}return{V:new Float32Array(h),I:d}}var k0=(n,e,t)=>{let s=Qi(n+.006,e,t)-Qi(n-.006,e,t),r=Qi(n,e+.006,t)-Qi(n,e-.006,t),a=Qi(n,e,t+.006)-Qi(n,e,t-.006),o=Math.hypot(s,r,a)||1;return[s/o,r/o,a/o]},hn=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function G0(n,e){let t=n.attributes.position,i=t.count,s=new Uint8Array(i*4),r=new Float32Array(i*4);for(let a=0;a<i;a++)e(t.getX(a),t.getY(a),t.getZ(a)).forEach((o,l)=>{r[a*4+l]=o[0],s[a*4+l]=o[1]});return n.setAttribute("skinIndex",new rt(s,4)),n.setAttribute("skinWeight",new rt(r,4)),n}var rd={};function V0(n){if(rd[n])return rd[n];let{V:e,I:t}=F_(n),i=e.length/3,s=new Float32Array(i*3),r=new Float32Array(i*3),a=new Float32Array(i*2),o=new Ne(13806196),l=new Ne(15388836),c=new Ne(9067571),u=new Ne(3810840),h=new Ne;for(let f=0;f<i;f++){let g=e[f*3],b=e[f*3+1],p=e[f*3+2];for(let x=0;x<2;x++){let y=Qi(g,b,p),v=k0(g,b,p);g-=v[0]*y,b-=v[1]*y,p-=v[2]*y}e.set([g,b,p],f*3);let m=k0(g,b,p);s.set(m,f*3),h.copy(o).lerp(l,hn(1.35,1.12,b)*hn(.6,.9,b)*.7).lerp(c,hn(1.92,2.14,b)*hn(.5,.2,g)*.32).lerp(c,hn(.24,.06,b)*.45),[[.5,.7],[-.82,.79]].forEach(x=>h.lerp(c,hn(.1,.03,Math.hypot(g-x[0],b-x[1]))*.35)),h.lerp(c,hn(2,2.16,g)*.5),g<-1.02&&h.lerp(u,hn(1.2,1.06,b)*.85),b>1.98&&g>1.55&&g<1.72&&h.lerp(c,.4),h.lerp(u,hn(.045,.02,b)*.6),h.lerp(c,hn(1.5,.9,g)*hn(.7,.95,g)*hn(-.2,-.9,m[1])*.35),h.multiplyScalar(.95+.1*Math.abs(Math.sin(g*37.1+b*53.7+p*91.3))),r.set([h.r,h.g,h.b],f*3),a.set([g*1.7+p*.6,b*1.7+p*.6],f*2)}let d=new ht;return d.setAttribute("position",new rt(e,3)),d.setAttribute("normal",new rt(s,3)),d.setAttribute("color",new rt(r,3)),d.setAttribute("uv",new rt(a,2)),d.setIndex(t),d.boundingSphere=new Fn(new G(.5,1.1,0),3),rd[n]=G0(d,H0)}function N_(n,e,t,i,s,r,a){let o=a;for(let l=0;l<40;l++){let c=Qi(n+i*o,e+s*o,t+r*o);if(c<.002||(o-=Math.max(.002,c*.8),o<0))break}return o}function O0(n,e,t,i,s,r){let a=[],o=[],l=[],c=n.length;n.forEach((h,d)=>{let f=Math.cos(h[2]),g=Math.sin(h[2]);for(let b=0;b<=i;b++){let p=e+(t-e)*b/i,m=Math.cos(p),x=Math.sin(p),y=-g*m,v=f*m,_=N_(h[0],h[1],0,y,v,x,h[3]||.75)+s+(h[4]||0);if(a.push(h[0]+y*_,h[1]+v*_,x*_),o.push(...r(b/i,d/(c-1))),b<i&&d<c-1){let E=d*(i+1)+b;l.push(E,E+i+1,E+1,E+1,E+i+1,E+i+2)}}});let u=new ht;return u.setAttribute("position",new Je(a,3)),u.setAttribute("uv",new Je(o,2)),u.setIndex(l),u.computeVertexNormals(),G0(u,H0)}var ad=null;function U_(){if(ad)return ad;let n=(r,a,o)=>Array.from({length:o+1},(l,c)=>r+(a-r)*c/o),e=(r,a)=>[.02+r*.02,.01+a*.005],t=O0(n(-.86,-.2,14).map(r=>[r,1.52,0]),-1.95,1.95,36,.016,(r,a)=>[r,.07+a*.93]),i=(r,a,o,l,c,u,h,d)=>O0([-1,-.6,.6,1].map(f=>[r+Math.cos(o)*l*f,a+Math.sin(o)*l*f,o,c,Math.abs(f)===1?-.012:0]),u,h,d||30,.014,e),s=[i(.3,1.48,0,.03,.75,-Math.PI,Math.PI),i(2,1.83,-.3,.012,.3,-Math.PI,Math.PI,20),i(1.76,1.9,1.2,.012,.3,-Math.PI,Math.PI,20),i(1.12,1.37,.05,.035,.4,-Math.PI,Math.PI,24)];return ad=Kt([t,...s])}function k_(n,e){let t=new Tt(_t(512,256,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r);let a=i.createLinearGradient(0,0,s,0);a.addColorStop(0,"rgba(0,0,0,.18)"),a.addColorStop(.5,"rgba(255,255,255,.1)"),a.addColorStop(1,"rgba(0,0,0,.18)"),i.fillStyle=a,i.fillRect(0,0,s,r),[0,1].forEach(o=>{i.save(),i.translate(o?s:0,0),i.rotate(o?Math.PI/2:-Math.PI/2),o?on(i,0,0,r,34):on(i,-r,0,r,34),i.restore()}),i.fillStyle="rgba(255,255,255,.85)",i.fillRect(36,0,5,r),i.fillRect(s-41,0,5,r),[[.2,-1],[.8,1]].forEach(([o,l])=>{i.save(),i.translate(s*o,r*.5),i.rotate(l*-Math.PI/2),i.scale(1,1),i.fillStyle="#fff",i.beginPath(),i.roundRect(-58,-40,116,80,14),i.fill(),i.fillStyle="#17121b",i.font='700 74px "Readex Pro",Tahoma,sans-serif',i.textAlign="center",i.textBaseline="middle",i.scale(1.5,1),i.fillText(cd(e),0,4),i.lineWidth=3,i.strokeStyle="#17121b",i.strokeText(cd(e),0,4),i.restore()}),i.fillStyle=n,i.fillRect(0,r-14,s,14)}));return t.colorSpace=xt,t.anisotropy=8,t.wrapS=t.wrapT=ci,t}var Er;function O_(){return Er||(Er=new Tt(_t(256,256,n=>{n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let e=0;e<5200;e++){let t=Math.random()*256,i=Math.random()*256,s=Math.random()<.5?0:255;n.strokeStyle="rgba("+s+","+s+","+s+",.16)",n.lineWidth=1,n.beginPath(),n.moveTo(t,i),n.lineTo(t-7-Math.random()*5,i+2+Math.random()*4),n.stroke()}})),Er.wrapS=Er.wrapT=Hn,Er.anisotropy=4,Er)}var Kh={};function W0(){if(Kh.metal)return Kh;let n=(e,t,i)=>new Se({color:e,roughness:t,metalness:i||0});return Object.assign(Kh,{metal:n(12173511,.35,.8),dark:n(2106410,.55,.3),white:n(16053488,.35),visor:n(856342,.12,.6),led:new rn({color:5439386}),whip:n(7031338,.8),rope:n(2826263,1)}),Kh}var ot={};function od(n,e,t,i){let s=new Ai,r=n/2-i,a=e/2-i;s.absarc(r,a,i,0,Math.PI/2),s.absarc(-r,a,i,Math.PI/2,Math.PI),s.absarc(-r,-a,i,Math.PI,Math.PI*1.5),s.absarc(r,-a,i,Math.PI*1.5,Math.PI*2);let o=new fs(s,{depth:t-i,bevelEnabled:!0,bevelThickness:i*.5,bevelSize:i*.4,bevelSegments:2,curveSegments:5});return o.center(),o}function B_(n,e){let t=W0(),i=new nt,s=(x,y,v,_,E,M)=>{let S=new _e(x,y);return S.position.set(v,_,E),S.castShadow=!0,(M||i).add(S),S},r=new Ne(n),a=new Se({color:r,roughness:.55,emissive:r,emissiveIntensity:.12});ot.base=ot.base||od(.3,.1,.3,.03),ot.tor=ot.tor||od(.24,.34,.27,.05),ot.vest=ot.vest||od(.25,.2,.12,.03),ot.head=ot.head||new an(.105,20,14),ot.brim=ot.brim||new an(.112,20,8,0,Math.PI*2,0,Math.PI*.5),ot.vis=ot.vis||new at(.115,.113,.055,24,1,!1,Math.PI*.14,Math.PI*.72),ot.ant=ot.ant||new at(.005,.007,.34,5),ot.leg=ot.leg||new da(.035,.2,4,8),ot.arm=ot.arm||new da(.03,.22,4,8),ot.mot=ot.mot||new at(.045,.045,.06,14).rotateX(Math.PI/2),ot.whip=ot.whip||new at(.004,.011,.78,5).translate(0,.39,0),ot.dot=ot.dot||new an(.014,8,6),s(ot.base,t.dark,0,.05,0);let o=new nt;o.position.y=.1,o.rotation.z=-.32,i.add(o),s(ot.tor,a,0,.2,0,o);let l=new Tt(_t(64,64,x=>{x.fillStyle="#fff",x.fillRect(0,0,64,64),x.fillStyle="#17121b",x.font="400 50px Lalezar,Tahoma,sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText(cd(e),32,36)}));l.colorSpace=xt;let c=s(ot.plate=ot.plate||new vt(.17,.17),new Se({map:l,roughness:.6}),-.137,.22,0,o);c.rotation.y=-Math.PI/2,c.castShadow=!1;let u=new nt;u.position.set(.03,.47,0),o.add(u),s(ot.head,t.white,0,0,0,u);let h=s(ot.brim,a,0,.008,0,u);h.rotation.z=-.12;let d=s(ot.vis,t.visor,.004,-.012,0,u);d.castShadow=!1,[1,-1].forEach(x=>{s(ot.leg,t.metal,.06,.02,.17*x).rotation.set(.5*x,0,.5),s(ot.ant,t.dark,-.1,.52,.07*x,o).rotation.set(.12*x,0,.25)});let f=s(ot.dot,t.led,-.14,.69,.09,o);f.castShadow=!1;let g=s(ot.arm,a,.17,.25,.13,o);g.rotation.z=1.2;let b=new nt;b.position.set(.1,.3,-.18),o.add(b),s(ot.mot,t.metal,0,0,0,b);let p=new nt;b.add(p);let m=s(ot.whip,t.whip,0,0,-.03,p);return m.rotation.z=-.5,i.userData={up:o,head:u,spin:p,led:f,hand:new G(.31,.2,.13)},i}var Zh=[16777215,15785144,14262908,16775402,11770502],ld=null,al=new G,ol=new G,z_=new G(0,1,0);function q0(n,e,t,i){let s=V0(i?.04:.031),r=new nt,a=es.map(p=>{let m=new ur;return m.name=p[0],m});es.forEach((p,m)=>{let x=p[1]<0?[0,0,0]:es[p[1]].slice(2);a[m].position.set(p[2]-x[0],p[3]-x[1],p[4]-x[2]),p[1]>=0&&a[p[1]].add(a[m])}),r.add(a[0]),r.updateMatrixWorld(!0);let o=new ha(a),l=new Se({vertexColors:!0,color:Zh[t%Zh.length],roughness:.86,bumpMap:O_(),bumpScale:1.1,envMapIntensity:.7}),c={value:0};l.onBeforeCompile=p=>{p.uniforms.uSaf=c,p.vertexShader=`varying vec3 vBp;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBp=position;`),p.fragmentShader=`uniform float uSaf;varying vec3 vBp;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{float q=sin(vBp.x*31.+vBp.y*17.)*sin(vBp.y*43.-vBp.z*29.)*.5+.5;float m=max(smoothstep(.62,1.05,vBp.x+q*.16),smoothstep(1.86,1.98,vBp.y+q*.05)*step(vBp.x,.6));float n=m*smoothstep(0.,1.,uSaf*1.6-(1.-m)*.3-q*.35);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.86,.34,.02),vec3(.6,.15,.01),q*.7),n*.9);}`)},l.customProgramCacheKey=()=>"saf";let u=new hr(s,l);u.bind(o,new Qe),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,r.add(u);let h=new hr(U_(),new Se({map:k_(n,e),roughness:.8,side:Pt}));h.bind(o,new Qe),h.castShadow=!1,h.receiveShadow=!0,h.frustumCulled=!1,r.add(h),ld=ld||new Se({color:788486,roughness:.08}),[1,-1].forEach(p=>{let m=new _e(ot.eye=ot.eye||new an(.021,10,8),ld);m.position.set(1.855-1.62,1.955-1.72,.076*p),a[3].add(m)});let d=B_(n,e);d.position.set(-.45,1.865-1.5,0),a[0].add(d);let f=[1,-1].map(p=>{let m=new _e(ot.rein=ot.rein||new at(.006,.006,1,5).translate(0,.5,0),W0().rope);return m.frustumCulled=!1,a[0].add(m),{r:m,s:p}}),g=new _e(ot.ring=ot.ring||new No(1.32,1.45,48).scale(1.25,.62,1).rotateX(-Math.PI/2),new rn({color:new Ne(n),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6}));g.position.set(.3,.05,0),g.visible=!1,r.add(g);let b=new _e(ot.sh=ot.sh||new vt(3.4,1.5).rotateX(-Math.PI/2),new rn({map:Sr(),color:2757893,transparent:!0,depthWrite:!1,opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4}));return b.position.set(.1,.03,0),r.add(b),r.userData={saf:c,bones:a,rob:d,rein:f,ring:g,ph:Math.random(),foot:[0,0,0,0],w:0,spin:Math.random()*6},r}function X0(n,e){let t=new nt,i=es.map(a=>{let o=new ur;return o.name=a[0],o});es.forEach((a,o)=>{let l=a[1]<0?[0,0,0]:es[a[1]].slice(2);i[o].position.set(a[2]-l[0],a[3]-l[1],a[4]-l[2]),a[1]>=0&&i[a[1]].add(i[o])}),t.add(i[0]),t.updateMatrixWorld(!0);let s=new hr(V0(.055),new Se({vertexColors:!0,color:Zh[n%Zh.length],roughness:.9,envMapIntensity:.7}));s.bind(new ha(i),new Qe),s.castShadow=!0,s.frustumCulled=!1,t.add(s),t.scale.setScalar(e||1);let r=()=>new jt;return t.userData={bones:i,rob:{userData:{up:r(),head:r(),spin:r(),led:r()}},rein:[],ring:{visible:!1},ph:Math.random(),foot:[0,0,0,0],w:0,spin:Math.random()*6},t}var j0=[[11,0,0,-1],[14,.11,.5,-1],[5,.47,.13,1],[8,.59,.63,1]],H_=j0.map(([n])=>{let e=es[n],t=es[n+1],i=es[n+2],s=[t[2]-e[2],t[3]-e[3]],r=[i[2]-t[2],i[3]-t[3]];return{px:e[2],py:e[3],L1:Math.hypot(...s),L2:Math.hypot(...r),a1:Math.atan2(s[1],s[0]),a2:Math.atan2(r[1],r[0]),fx:i[2],fy:i[3]}});function $h(n,e,t,i,s){let r=n.userData,a=r.bones,o=Math.min(1,t/1.2),l=hn(3.4,6.5,t),c=.62-.35*hn(1,10,t),u=.62*(.55+.45*hn(1,7,t)),h=t<.05?0:t*c/(2*u);r.ph=(r.ph+e*h)%1,r.w+=(o-r.w)*Math.min(1,e*5);let d=r.w,f=Math.PI*2,g=r.ph,b=(Math.sin((g-.02)*f)*.075*l+.015*Math.sin(g*f*2)*(1-l))*d,p=(-.055+Math.sin((g+.1)*f)*.05)*l*d-.01*(1-l)*d,m=Math.sin(g*f)*.035*(1-l)*d;a[0].position.y=1.5+p,a[0].rotation.set(m,0,b);let x=Math.cos(b),y=Math.sin(b);j0.forEach(([M,S,w,R],A)=>{let I=H_[A],V=((g-(S*l+w*(1-l)))%1+1)%1,C,D,H=0;if(V<c){let oe=V/c;C=u*(1-2*oe),D=.07*l*hn(.72,1,oe)+.02*l*hn(.12,0,oe),H=-.55*hn(.6,1,oe)*l,r.foot[A]!==1&&(r.foot[A]=1,s&&d>.4&&s(n,I.fx+u,A))}else{r.foot[A]=0;let oe=(V-c)/(1-c),pe=oe*oe*(3-2*oe);C=-u+2*u*(pe*.92+oe*.08),D=(.12+.36*l)*Math.sin(Math.PI*Math.pow(oe,.8))+.07*l*(1-hn(0,.2,oe)),H=(R>0?-1.25:-.85)*Math.sin(Math.PI*Math.pow(oe,.75))*(.4+.6*l)+.25*l*hn(.75,1,oe)}let z=I.fx+C*d,J=I.fy+D*d,X=z,ne=J-(1.5+p),T=X*x+ne*y-I.px,B=-X*y+ne*x-(I.py-1.5),Y=Math.min(I.L1+I.L2-.004,Math.max(.35,Math.hypot(T,B))),O=Math.atan2(B,T),te=(I.L1*I.L1+Y*Y-I.L2*I.L2)/(2*I.L1*Y),ie=O+R*Math.acos(Math.min(1,Math.max(-1,te))),U=Math.cos(ie)*I.L1,F=Math.sin(ie)*I.L1,j=Math.atan2(Math.sin(O)*Y-F,Math.cos(O)*Y-U),Q=ie-I.a1,se=j-I.a2-Q;a[M].rotation.z=Q,a[M+1].rotation.z=se,a[M+2].rotation.z=-(Q+se)-b+H*d});let v=Math.sin((g-.1)*f)*d;a[1].rotation.z=-.05*l-b*.7+v*.055*l+.03*Math.sin(g*f*2)*(1-l)*d,a[2].rotation.z=-.1*l+v*.05*l+Math.sin(i*.9+r.spin)*.02,a[3].rotation.z=.13*l-v*.06*l,a[1].rotation.y=Math.sin(i*.5+r.spin)*.03,a[3].rotation.y=Math.sin(i*.7+r.spin*2)*.06,a[4].rotation.z=-.5*l*d+Math.sin(g*f*1)*.22*d,a[4].rotation.x=Math.sin(i*5+r.spin)*.16;let _=r.rob.userData,E=r.whip||0;if(_.up.rotation.z=-.32-b*.8+v*.07*l,_.head.rotation.z=.12-v*.05,_.sp=(_.sp||0)+((E?15:0)-(_.sp||0))*Math.min(1,e*5),_.spin.rotation.z-=_.sp*e,!E&&_.sp<1&&(_.spin.rotation.z+=(Math.sin(i*2+r.spin)*.15-_.spin.rotation.z%f)*Math.min(1,e*3)),_.led.visible=Math.sin(i*6+r.spin)>-.2,r.ring.visible){let M=1+Math.sin(i*5)*.05;r.ring.scale.set(M,1,M),r.ring.material.opacity=.6+Math.sin(i*5)*.22}}function Y0(n){let e=n.userData,t=e.bones;n.updateMatrixWorld(!0);let i=ot.im=ot.im||new Qe;i.copy(t[0].matrixWorld).invert(),e.rein.forEach(({r:s,s:r})=>{al.copy(e.rob.userData.hand),al.z+=.02*r,e.rob.userData.up.localToWorld(al).applyMatrix4(i),ol.set(1.99-1.62,1.83-1.72,.075*r),t[3].localToWorld(ol).applyMatrix4(i),s.position.copy(al),ol.sub(al),s.scale.set(1,ol.length(),1),s.quaternion.setFromUnitVectors(z_,ol.normalize())})}var hd=(n,e,t)=>Math.min(t,Math.max(e,n));function G_(){let n=new Tt(_t(128,64,(e,t,i)=>{let s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#6e4a2c"),s.addColorStop(.45,"#8a633c"),s.addColorStop(.62,"#a27c52"),s.addColorStop(1,"#4a3020"),e.fillStyle=s,e.fillRect(0,0,t,i),e.strokeStyle="rgba(35,20,10,.35)",e.lineWidth=2;for(let r=4;r<t;r+=9)e.beginPath(),e.moveTo(r,i*.42),e.lineTo(r+3,i),e.stroke()}));return n.colorSpace=xt,n}function V_(){let n=new nt,e=new Se({map:G_(),roughness:.9,side:Pt}),t=new Se({color:8017204,roughness:.9}),i=new Se({color:14270360,roughness:.9}),s=h=>{let d=new ht,f=[],g=[],b=[];h.forEach(p=>{f.push(p[0],0,p[1]),g.push(Math.abs(p[1])/.75,hd((p[0]+.28)/.5,0,1))});for(let p=1;p<h.length-1;p++)b.push(0,p,p+1);return d.setAttribute("position",new Je(f,3)),d.setAttribute("uv",new Je(g,2)),d.setIndex(b),d.computeVertexNormals(),d},r=new _e(new an(.1,12,8),t);r.scale.set(2.6,.85,.95),n.add(r);let a=new _e(new an(.09,12,8),i);a.scale.set(2.3,.75,.85),a.position.y=-.025,n.add(a);let o=new _e(new an(.068,12,8),t);o.position.set(.27,.02,0),o.scale.set(1.25,.95,.9),n.add(o);let l=new _e(new Jn(.02,.06,6),new Se({color:2760728}));l.rotation.z=-Math.PI/2-.35,l.position.set(.365,.008,0),n.add(l);let c=new _e(s([[-.18,-.05],[-.18,.05],[-.52,.13],[-.55,0],[-.52,-.13]]),e);n.add(c);let u=[1,-1].map(h=>{let d=new nt;d.position.set(.04,.03,.05*h),d.add(new _e(s([[.14,0],[.2,.3*h],[-.12,.32*h],[-.16,0]]),e));let f=new nt;return f.position.set(0,0,.31*h),f.add(new _e(s([[.2,0],[.1,.32*h],[-.12,.56*h],[-.17,.36*h],[-.12,0]]),e)),d.add(f),n.add(d),{a:d,c:f,s:h}});return n.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),n.scale.setScalar(2.1),n.userData.W=u,n}var W_="varying vec2 vu;varying float vd;varying vec3 vw;void main(){vu=uv;vec4 p=modelViewMatrix*vec4(position,1.);vd=-p.z;vw=position;gl_Position=projectionMatrix*p;}",q_=`uniform float t;uniform float k;uniform vec3 c1;uniform vec3 c2;varying vec2 vu;varying float vd;varying vec3 vw;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 q=vu*2.-1.;float e=1.-smoothstep(.45,1.,length(q)+(n(vu*9.+t*.25)-.5)*.5);float w=n(vec2(vw.x*.12+t*.9,vw.z*.55))*.6+n(vec2(vw.x*.3-t*1.3,vw.z*1.3))*.4;
vec3 c=mix(c1,c2,smoothstep(.3,.75,w));c+=vec3(.35)*smoothstep(.8,.95,w);float a=e*(.62+.38*w)*k*smoothstep(30.,70.,vd);gl_FragColor=vec4(c,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;function J0(n,{height:e,TP:t,TT:i,NS:s}){let r=Math.min(screen.width,screen.height)<600||(navigator.hardwareConcurrency||8)<5,a={herd:null,f:null,wait:5,cx:1e9,mt:0,ct:6,ft:11,sk:"",wt:0},o=new vt(90,34,48,18).rotateX(-Math.PI/2),l=new Qt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:0},c1:{value:new Ne(9418456)},c2:{value:new Ne(15003380)}},vertexShader:W_,fragmentShader:q_,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),c=new _e(o,l),u=o.attributes.position.array.slice();c.frustumCulled=!1,c.visible=!1,n.scene.add(c);let h=v=>{let _=1e9,E=0;for(let M=0;M<=s;M+=5){let S=(t[M].x-v.x)**2+(t[M].z-v.z)**2;S<_&&(_=S,E=M)}return E},d=(v,_,E)=>{v=hd(v,0,s);let M=t[v],S=i[v];return[M.x+S.x*_-S.z*E,M.z+S.z*_+S.x*E]},f=(v,_,E)=>{let M=e(v,_)+1.6,S=-9;for(let w=.1;w<.95;w+=.06)S=Math.max(S,e(E.x+(v-E.x)*w,E.z+(_-E.z)*w)-(E.y+3+(M-E.y-3)*w));return S};function g(v){let _=h(v),E=null;for(let C of[1,-1])for(let D of[30,55,10])for(let H of[36,48,62]){let[z,J]=d(_,D,H*C),X=f(z,J,v)*2+Math.abs(H-40)*.02;(!E||X<E[0])&&(E=[X,z,J])}a.hx=E[1],a.hz=E[2];let M=i[_],S=Math.atan2(-M.z,M.x)+(Math.random()-.5)*.9;a.herd&&a.herd.forEach((C,D)=>{C.x=a.hx+(D?Math.cos(D*2.4)*(4+D*2.2):0),C.z=a.hz+(D?Math.sin(D*2.4)*(4+D*2.2):0),C.yaw=C.ty=S+(D%2?.5:-.2)*D*.4,C.v=0,C.t=1+Math.random()*4}),E=null;let w=_;for(let C of[75,100,130])for(let D of[-45,-20,18,42]){let H=Math.min(s,w+Math.round(C*.72)),[z,J]=d(H,H===s?20:0,D),X=e(z,J)+Math.max(0,f(z,J,v)+1.2)*4+(Math.abs(e(z+24,J)-e(z-24,J))+Math.abs(e(z,J+24)-e(z,J-24))+Math.abs(e(z+12,J)+e(z-12,J)-2*e(z,J)))*2.5;(!E||X<E[0])&&(E=[X,z,J])}let R=o.attributes.position;c.rotation.y=0;let A=Math.atan2(E[2]-v.z,E[1]-v.x)+Math.PI/2,I=Math.cos(A),V=Math.sin(A);for(let C=0;C<R.count;C++){let D=u[C*3],H=u[C*3+2],z=E[1]+D*I-H*V,J=E[2]+D*V+H*I;R.setXYZ(C,z,e(z,J)+.22,J)}R.needsUpdate=!0}function b(){a.herd=Array.from({length:r?3:5},(v,_)=>{let E=X0(_,_===3?.62:.92+_%3*.05);return n.scene.add(E),{o:E,x:0,z:0,yaw:0,ty:0,v:0,t:1,g:0}}),a.f=V_(),n.scene.add(a.f),a.cx=1e9}let p=new G,m=(v,_,E)=>{let M=n.camera,S=p.copy(v).sub(M.position).length();p.normalize();let w=M.matrixWorld.elements;return[Math.max(0,E*Math.min(1,_/Math.max(_,S))),(p.x*w[0]+p.y*w[1]+p.z*w[2])*.8,hd((S-_)/90,0,1)]};function x(v,_){let E=n.tv.T.sh?n.tv.T.sh.k:"";E!==a.sk&&(a.sk=E,E==="herd"&&(a.ct=.5),E==="bird"&&(a.ft=.5));let M=_.q?.4:1;if(_.mode==="race"){if(a.ct-=v,a.ct<0&&a.herd.length){a.ct=(E==="herd"?2.6:11)+Math.random()*(E==="herd"?1.6:10);let S=Math.floor(Math.random()*a.herd.length),w=m(a.herd[S].o.position,15,.8);a.herd[S].w=0,Ys(S===3?"calf":"camel",w[0]*M,w[1],w[2])}if(a.f&&a.f.visible){if(a.ft-=v,a.ft<0){a.ft=(E==="bird"?4:15)+Math.random()*(E==="bird"?2:12);let S=m(a.f.position,12,.3);Ys("falcon",S[0]*M,S[1],S[2])}if(E==="bird"){let S=n.t%9;if(a.wt-=v,S<2&&a.wt<0){a.wt=.483;try{yt("wing")}catch{}}}}}}let y=v=>{a.herd&&a.herd.forEach(_=>{_.o.visible=v}),a.f&&(a.f.visible=v),v||(c.visible=!1)};return{L:a,step(v,_){let E=n.state;if(E.mode==="garage"||!_)return y(!1);if(!a.herd){if(a.wait-=v,a.wait>0)return;try{b()}catch{a.herd=[],a.f=null}}y(!0);let M=Math.hypot(_.x-a.hx,_.z-a.hz);if((a.cx>1e8||M>130)&&(g(_),a.cx=0),a.herd.forEach((w,R)=>{w.t-=v,w.t<0&&(w.t=4+Math.random()*7,w.w=w.w?0:Math.random()<.7?.9:0,w.ty=w.yaw+(Math.random()-.5)*1.2,Math.hypot(w.x-a.hx,w.z-a.hz)>14&&(w.ty=Math.atan2(w.z-a.hz,a.hx-w.x))),w.v+=((w.w||0)-w.v)*Math.min(1,v*1.4),w.v>.1&&(w.yaw+=Math.atan2(Math.sin(w.ty-w.yaw),Math.cos(w.ty-w.yaw))*Math.min(1,v*.7)),w.x+=Math.cos(w.yaw)*w.v*v,w.z-=Math.sin(w.yaw)*w.v*v;let A=w.o,I=.8,V=e(w.x+Math.cos(w.yaw)*I,w.z-Math.sin(w.yaw)*I),C=e(w.x-Math.cos(w.yaw)*I,w.z+Math.sin(w.yaw)*I);A.position.set(w.x,Math.min(C,V)+Math.abs(V-C)*.3-.05,w.z),A.rotation.set(0,w.yaw,Math.atan2(V-C,2*I)*.7,"YZX"),$h(A,v,w.v,n.t+R*3),w.g+=((w.w||R===1?0:1)-w.g)*Math.min(1,v*.8);let D=A.userData.bones;D[1].rotation.z-=w.g*.62,D[2].rotation.z-=w.g*.5,D[3].rotation.z+=w.g*.35+(1-w.g)*.1,w.w||(D[2].rotation.z+=(1-w.g)*.2)}),a.f){let w=a.f,R=n.t*.36,A=19+Math.sin(n.t*.11)*5,I=_.x+Math.sin(n.t*.05)*8,V=_.z+Math.cos(n.t*.05)*8,C=I+Math.cos(R)*A,D=V+Math.sin(R)*A;a.y=a.y==null?_.y+14:a.y+(Math.max(_.y+11,e(C,D)+8)+Math.sin(n.t*.23)*2.4-a.y)*Math.min(1,v*.5),w.position.set(C,a.y,D),w.rotation.set(-.42,-R-Math.PI/2,.03,"YXZ");let H=n.t%9,z=H<2.2?Math.sin(Math.PI*H/2.2):0,J=Math.sin(n.t*13)*z*.55;w.userData.W.forEach(X=>{X.a.rotation.x=-X.s*(.12+J),X.c.rotation.x=-X.s*(-.05+J*.8),X.c.rotation.y=X.s*.22}),w.visible=!E.rain}let S=!E.night&&!E.rain&&(E.hr===1||E.hr===2)&&E.mode==="race";l.uniforms.t.value=n.t,l.uniforms.k.value+=((S?.5:0)-l.uniforms.k.value)*Math.min(1,v*.6),c.visible=l.uniforms.k.value>.02;try{x(v,E)}catch{}}}}var ud=n=>{try{return localStorage.getItem(n)}catch{return null}},Qh=(n,e)=>{try{localStorage.setItem(n,e)}catch{}},X_=()=>{let n=navigator,e=n.hardwareConcurrency||4,t=n.deviceMemory||8,i=Math.min(screen.width,screen.height)<600;return e<=4||t<=4?0:i?e>=8?1:0:e>=12&&t>=8?2:1},Ue={mode:ud("njQ")||"auto",lv:1,dpr:1,cam:ud("njCam")||"mid",fa:0,bad:0,w:0,on:null},K0=()=>{let n=ud("njQa");return n==null||n===""?X_():+n};Ue.lv=Ue.mode==="auto"?K0():{lo:0,mid:1,hi:2}[Ue.mode]==null?1:{lo:0,mid:1,hi:2}[Ue.mode];Ue.maxDpr=()=>{let n=window.devicePixelRatio||1,e=(window.innerWidth||1280)*(window.innerHeight||720),t=[11e5,21e5,37e5][Ue.lv];return Math.max(.6,Math.min(n,[1,1.35,1.6][Ue.lv],Math.sqrt(t/e)))};Ue.set=n=>{Ue.mode=n,Qh("njQ",n),Ue.lv=n==="auto"?K0():{lo:0,mid:1,hi:2}[n],Ue.dpr=1,Ue.bad=0,Ue.fa=0,Ue.w=0,Ue.on&&Ue.on()};Ue.setCam=n=>{Ue.cam=n,Qh("njCam",n)};Ue.camK=()=>({near:.82,mid:1,far:1.38})[Ue.cam]||1;Ue.tune=(n,e)=>{if(Ue.mode!=="auto"||n>.4||(Ue.fa=Ue.fa?Ue.fa*.96+n*.04:n,Ue.w+=n,Ue.w<3))return!1;if(Ue.fa>(e?.052:.036)){if(Ue.w=0,Ue.fa=0,Ue.dpr>.75)Ue.dpr*=.8;else if(Ue.lv>0)Ue.lv--,Ue.dpr=1,Qh("njQa",Ue.lv);else if(Ue.dpr>.5)Ue.dpr*=.85;else return!1;return(Ue.lv===0||Ue.dpr<.8)&&Qh("njQa",Ue.lv),!0}return!1};var Ua=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),y=0;y<m.length;++y){var v=m.charCodeAt(y);x[y]=v>96?v-97:v>64?v-39:v+4}for(var _=0,y=0;y<m.length;++y)x[_++]=x[y]<60?i[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,_)}function l(m,x,y,v,_,E,M){var S=m.exports.sbrk,w=v+3&-4,R=S(w*_),A=S(E.length),I=new Uint8Array(m.exports.memory.buffer);I.set(E,A);var V=x(R,v,_,A,E.length);if(V==0&&M&&M(R,w,_),y.set(I.subarray(R,R+v*_)),S(R-S(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(y){var v=y.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function g(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),y=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(y),_=h.length;_<m;++_)h[_]=f(v);for(var _=m;_<h.length;++_)h[_].object.postMessage({});h.length=m,URL.revokeObjectURL(v)}function b(m,x,y,v,_){for(var E=h[0],M=1;M<h.length;++M)h[M].pending<E.pending&&(E=h[M]);return new Promise(function(S,w){var R=new Uint8Array(y),A=++d;E.pending+=m,E.requests[A]={resolve:S,reject:w},E.object.postMessage({id:A,count:m,size:x,source:R,mode:v,filter:_},[R.buffer])})}function p(m){var x=m.data;self.ready.then(function(y){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);l(y,y.exports[x.mode],v,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(_){self.postMessage({id:x.id,count:x.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,x,y,v,_){l(r,r.exports.meshopt_decodeVertexBuffer,m,x,y,v,r.exports[c[_]])},decodeIndexBuffer:function(m,x,y,v){l(r,r.exports.meshopt_decodeIndexBuffer,m,x,y,v)},decodeIndexSequence:function(m,x,y,v){l(r,r.exports.meshopt_decodeIndexSequence,m,x,y,v)},decodeGltfBuffer:function(m,x,y,v,_,E){l(r,r.exports[u[_]],m,x,y,v,r.exports[c[E]])},decodeGltfBufferAsync:function(m,x,y,v,_){return h.length>0?b(m,x,y,u[v],c[_]):a.then(function(){var E=new Uint8Array(m*x);return l(r,r.exports[u[v]],E,m,x,y,r.exports[c[_]]),E})}}})();var Z0;function bd(){return Z0||(Z0=La())}function j_(){let n=_t(128,128,(e,t,i)=>{let s=e.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(70,38,14,.75)"),s.addColorStop(.55,"rgba(110,62,26,.45)"),s.addColorStop(1,"rgba(110,62,26,0)"),e.fillStyle=s,e.fillRect(0,0,t,i);for(let r=0;r<220;r++)e.fillStyle="rgba(60,30,10,"+Math.random()*.3+")",e.fillRect(Math.random()*t,Math.random()*i,2,2)});return new Tt(n)}var Zt={},su=new Set,cl={t:null,k:1},ul=n=>(su.add(n),n.userData.ei=n.envMapIntensity,n.envMap=cl.t,n.envMapIntensity=n.userData.ei*cl.k,n);function ru(n,e){cl.t=n,cl.k=e||1,su.forEach(t=>{t.envMap=n,t.envMapIntensity=t.userData.ei*cl.k})}function Y_(n,e,t){let i="p"+n+(e?"g":"")+(t?"m":"");if(Zt[i])return Zt[i];let s=new Ne(n),r=s.getHSL({}).l,a=new ks(t?{color:s,metalness:.2,roughness:.58,clearcoat:.2,clearcoatRoughness:.4,envMapIntensity:.85}:{color:s,metalness:r>.8?.2:.4,roughness:.4,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1});return a.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vLy;`+(e?`
attribute float carY;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vLy = `+(e?"carY":"position.y")+";"),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vLy;`).replace("#include <color_fragment>",`#include <color_fragment>
float dust = smoothstep(.72, .28, vLy) * `+(t?".07":".2")+`;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.45,.29), dust);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .95, smoothstep(.72, .28, vLy) * .5);`).replace("#include <clearcoat_normal_fragment_begin>","#include <clearcoat_normal_fragment_begin>")},a.customProgramCacheKey=()=>(e?"dustg":"dust")+(t?"m":""),Zt[i]=ul(a)}function xd(){Zt.glass||(Zt.glass=new ks({color:725270,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,side:Pt}),Zt.black=new Se({color:1579291,roughness:.75,metalness:.05}),Zt.trim=new Se({color:2500393,roughness:.55,metalness:.2}),Zt.chrome=new Se({color:14672872,roughness:.12,metalness:1,envMapIntensity:1.4}),Zt.tire=new Se({color:1776411,roughness:.95}),Zt.rubber=new Se({color:1907998,roughness:.86,envMapIntensity:.5}),Zt.tailR=new ks({color:8194830,emissive:5899528,emissiveIntensity:.35,roughness:.22,clearcoat:1,clearcoatRoughness:.05}),Zt.white=new ks({color:15987695,roughness:.3,clearcoat:1,metalness:.2}),Zt.sand=new Se({color:14264424,roughness:1}),["glass","black","trim","chrome","rubber","tailR"].forEach(n=>ul(Zt[n])))}var $0={vp:"attribute vec4 cc;attribute vec4 mr;varying vec4 vCc;varying vec3 vMr;",vm:"vCc=vec4(pow(cc.rgb,vec3(2.2)),cc.a);vMr=mr.xyz;"};function fd(n,e,t){let i=new Se(Object.assign({roughness:1,metalness:1},n)),s=t?{uP:{value:new Ne(t)}}:null;return i.onBeforeCompile=r=>{s&&Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+$0.vp).replace("#include <begin_vertex>",`#include <begin_vertex>
`+$0.vm),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vCc;varying vec3 vMr;`+(s?"uniform vec3 uP;":"")).replace("#include <color_fragment>",(s?"diffuseColor.rgb*=mix(vCc.rgb,uP,vMr.z);":"diffuseColor.rgb*=vCc.rgb;")+(e?"diffuseColor.a*=vCc.a;":"")).replace("#include <roughnessmap_fragment>","float roughnessFactor=max(.05,vMr.y);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMr.x;")},i.customProgramCacheKey=()=>"cc"+(e?"x":"")+(s?"p":""),ul(i)}function J_(n,e){let t=new Se({color:1907998,roughness:.88,envMapIntensity:.5}),i={value:0},s={uA:i,uF:e,uR:{value:n}};return t.onBeforeCompile=r=>{Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uA,uF,uR;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
mat2 wR=mat2(cos(uA),sin(uA),-sin(uA),cos(uA));objectNormal.xy=wR*objectNormal.xy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xy=wR*transformed.xy;{float dn=clamp((-transformed.y/uR-.3)/.7,0.,1.),rr=length(transformed.xy)/uR,sw=smoothstep(.62,.8,rr);dn*=dn*(3.-2.*dn);
transformed.z*=1.+uF*2.7*dn*sw;transformed.x*=1.+uF*.55*dn*sw;float low=-(1.-uF)*uR;if(rr>.6&&transformed.y<low+.04*uR)transformed.y=max(transformed.y,low);}`)},t.customProgramCacheKey=()=>"tyre",t.userData.A=i,ul(t)}var vs=[{id:"patrol",whl:{s:"six",ri:.62},W:1.85,r:.43,wx:[-1.4,1.45],ar:.5,front:2.4,rear:-2.4},{id:"pajero",whl:{s:"six2",ri:.66},W:1.88,r:.415,wx:[-1.095,1.63],ar:.5,front:2.4,rear:-2.4},{id:"lc",whl:{s:"five2",ri:.62},W:1.95,r:.42,wx:[-1.27,1.49],ar:.5,front:2.4,rear:-2.4},{id:"fortuner",W:1.88,r:.35,wx:[-1.355,1.4],ar:.5,front:2.4,rear:-2.4},{id:"hilux",whl:{s:"six2",ri:.66},W:1.85,r:.4,wx:[-1.4,1.6],ar:.5,front:2.55,rear:-2.55},{id:"fj",W:1.95,r:.46,wx:[-1.44,1.49],ar:.5,front:2.3,rear:-2.3},{id:"tacoma",whl:{s:"six2",ri:.63,m:"rimBlk"},W:1.9,r:.4,wx:[-1.38,1.72],ar:.5,front:2.5,rear:-2.5},{id:"gclass",W:1.95,r:.43,wx:[-1.33,1.6],ar:.5,front:2.4,rear:-2.4},{id:"prado",whl:{s:"six",ri:.63},W:1.95,r:.38,wx:[-1.3,1.45],ar:.5,front:2.4,rear:-2.4},{id:"tahoe",whl:{s:"five2",ri:.63,z:.8},W:1.9,r:.38,wx:[-1.31,1.45],ar:.5,front:2.4,rear:-2.4},{id:"raptor",W:1.95,r:.355,wx:[-1.37,1.63],ar:.5,front:2.4,rear:-2.4},{id:"yukon",W:1.96,r:.335,wx:[-1.27,1.605],ar:.5,front:2.4,rear:-2.4},{id:"suburban",whl:{s:"five",ri:.6},W:1.7,r:.345,wx:[-1.23,1.6],ar:.5,front:2.4,rear:-2.4},{id:"sierra",W:1.64,r:.33,wx:[-1.53,1.6],ar:.5,front:2.4,rear:-2.4},{id:"silverado",whl:{s:"five2",ri:.62,m:"rimGun",z:.73},W:1.72,r:.36,wx:[-1.44,1.63],ar:.5,front:2.4,rear:-2.4},{id:"defender",W:1.89,r:.39,wx:[-1.3,1.57],ar:.5,front:2.4,rear:-2.4},{id:"dargo",W:1.93,r:.38,wx:[-1.4,1.425],ar:.5,front:2.4,rear:-2.4},{id:"pathfinder",whl:{s:"six",ri:.64},W:1.9,r:.41,wx:[-1.29,1.6],ar:.5,front:2.4,rear:-2.4},{id:"hiluxth",whl:{s:"steel",ri:.6},W:1.75,r:.358,wx:[-1.1855,1.5645],ar:.5,front:2.41,rear:-2.41},{id:"hiluxjp",whl:{s:"steel2",ri:.58},W:1.7,r:.36,wx:[-1.185,1.485],ar:.5,front:2.4,rear:-2.38}],wr={};function au(n){if(wr[n.id])return wr[n.id].p;let e=wr[n.id]={g:null,p:null};return e.p=Promise.all([fetch("enjad-cars/"+n.id+".bin").then(t=>{if(!t.ok&&t.status)throw new Error(t.status);return t.arrayBuffer()}),Ua.ready]).then(([t])=>(K_(n,e,t),window.dispatchEvent(new Event("njmodels")),e)).catch(t=>(console.warn("car",n.id,t),delete wr[n.id],e.bad=1,e)),e.p}var hl=n=>!!(wr[n.id]&&wr[n.id].g);function K_(n,e,t){let i=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),r=4+i,a=c=>new Uint8Array(t,r+c[0],c[1]),o={};s.parts.forEach(c=>{let u=new Uint8Array(c.n*8),h=new Uint8Array(c.n*12),d=new Uint8Array(c.t*c.b);Ua.decodeVertexBuffer(u,c.n,8,a(c.p)),Ua.decodeVertexBuffer(h,c.n,12,a(c.x)),Ua.decodeIndexBuffer(d,c.t,c.b,a(c.i));let f=new Int16Array(u.buffer),g=new Float32Array(c.n*3),b=new Int8Array(c.n*4),p=new Uint8Array(c.n*4),m=new Uint8Array(c.n*4);for(let y=0;y<c.n;y++){for(let v=0;v<3;v++)g[y*3+v]=f[y*4+v]/s.s,b[y*4+v]=h[y*12+v];for(let v=0;v<4;v++)p[y*4+v]=h[y*12+4+v];m[y*4]=h[y*12+8],m[y*4+1]=h[y*12+9],m[y*4+2]=h[y*12+10]}let x=new ht;if(x.setAttribute("position",new rt(g,3)),x.setAttribute("normal",new rt(b,4,!0)),c.k!=="p"&&c.k!=="g"&&c.k!=="t"&&c.k!=="m"&&(x.setAttribute("cc",new rt(p,4,!0)),x.setAttribute("mr",new rt(m,4,!0))),c.u){let y=new Uint8Array(c.n*8);Ua.decodeVertexBuffer(y,c.n,8,a(c.u)),x.setAttribute("uv",new rt(new Float32Array(y.buffer),2))}if(x.setIndex(new rt(c.b===4?new Uint32Array(d.buffer):new Uint16Array(d.buffer),1)),x.computeBoundingSphere(),o[c.k]=x,c.img){let y=URL.createObjectURL(new Blob([a(c.img)],{type:"image/png"})),v=new xa().load(y,()=>URL.revokeObjectURL(y));v.colorSpace=xt,v.flipY=!!c.fy,c.wr&&(v.wrapS=c.wr[0],v.wrapT=c.wr[1]),e.mm=new Se({map:v,roughness:.5,transparent:!!c.al,polygonOffset:!0,polygonOffsetFactor:-1}),ul(e.mm)}});let l=[o.lo];s.wh.forEach(c=>{[[1,.3,[28,28,29],0,230],[.6,.32,[150,153,157],120,110]].forEach(([u,h,d,f,g])=>{let b=new at(c.R*u,c.R*u,h,u===1?18:12).rotateX(Math.PI/2).translate(c.x,c.y,c.z),p=b.attributes.position.count,m=new Uint8Array(p*4),x=new Uint8Array(p*4),y=new Int8Array(p*4);b.deleteAttribute("uv");for(let v=0;v<p;v++){m.set([d[0],d[1],d[2],255],v*4),x.set([f,g,0,0],v*4);for(let _=0;_<3;_++)y[v*4+_]=Math.round(b.attributes.normal.getComponent(v,_)*127)}b.setAttribute("normal",new rt(y,4,!0)),b.setAttribute("cc",new rt(m,4,!0)),b.setAttribute("mr",new rt(x,4,!0)),l.push(b)})}),o.lo=Kt(l),o.lo.computeBoundingSphere(),e.g=o,e.wh=s.wh}var eu={};function Z_(n,e,t){let i=[],r=e-.02,a=Math.PI*2,o=(c,u,h,d)=>{let f=new Ai,g=Math.cos(d)*r,b=Math.sin(d)*r,p=Math.hypot(g-.1,b),m=(g-.1)/p,x=b/p,y=(_,E)=>[.1+m*_-x*E,x*_+m*E];f.moveTo(...y(0,-u)),f.lineTo(...y(p*.55,-(u*.55+h*.45)*.86)),f.lineTo(...y(p,-h)),f.lineTo(...y(p,h)),f.lineTo(...y(p*.55,(u*.55+h*.45)*.86)),f.lineTo(...y(0,u)),f.closePath();let v=new fs(f,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.015,bevelSegments:Ue.lv>1?3:1,steps:1});v.deleteAttribute("uv"),v.translate(0,0,t-.071),v.applyMatrix4(new Qe().makeShear(0,.1,0,0,0,0)),v.rotateZ(c),v.computeVertexNormals(),i.push(v.index?v.toNonIndexed():v)},l=n==="five"||n==="five2"?5:6;for(let c=0;c<l;c++){let u=c*a/l+a/4;n==="five2"?(o(u,.036,.036,.2),o(u,.036,.036,-.2)):n==="six2"?(o(u,.032,.032,.16),o(u,.032,.032,-.16)):n==="five"?o(u,.075,.115,0):o(u,.06,.085,0)}return i}function rg(n,e){let t=Ue.lv>1,i=n+e+(t?"h":"");if(eu[i])return eu[i];let s=ye,r=(m,x)=>new Fs(m.map(y=>new s(y[0],y[1])),x).rotateX(Math.PI/2),a=.31,o=m=>{let x=m.index?m.toNonIndexed():m;return Object.keys(x.attributes).forEach(y=>{y!=="position"&&y!=="normal"&&x.deleteAttribute(y)}),x},l=[[e-.015,-a*.8],[e+.03,-a*.92],[e+(1-e)*.45,-a],[.93,-a*.97],[.975,-a*.86],[.99,-a*.72]];[-.36,.02,.4].forEach(m=>l.push([.992,m*a-.02-a*.03],[.965,m*a-.015-a*.03],[.965,m*a+.015-a*.03],[.992,m*a+.02-a*.03])),l.push([.99,a*.72],[.975,a*.86],[.93,a*.97],[e+(1-e)*.45,a],[e+.03,a*.92],[e-.015,a*.8]);let c=[o(r(l,t?56:36))];for(let m=0;m<(t?44:30);m++)[1,-1].forEach(x=>{let y=new Lt(.05,.085,a*.34);y.translate(.957,0,x*a*.8),y.rotateZ((m+(x>0?0:.5))*Math.PI*2/(t?44:30)),c.push(o(y))});let u=o(r([[e-.075,a*.66],[e-.035,a*.8],[e-.02,a*.93],[e+.012,a*.95],[e+.018,a*.86],[e-.01,a*.8]].reverse(),56)),h=o(r([[e-.01,a*.85],[e-.06,a*.6],[e-.08,-a*.1],[e-.05,-a*.85]],40)),d=o(new pa(e-.06,40).translate(0,0,-a*.35));if(n==="steel"||n==="steel2"){let m=n==="steel"?16:8,x=n==="steel"?.031:.05,y=e-.15,v=a*.42,_=a*.78,E=A=>v+(_-v)*(y+.075-A)/.15,M=o(r([[0,a*.66],[.15,a*.66],[.17,a*.6],[.24,a*.6],[.27,_-.012],[y-.085,_+.004],[y-.07,_-.008],[y+.075,v],[e-.055,v+.006],[e-.035,a*.7]].reverse(),64)),S=[];for(let A=0;A<m;A++)S.push(o(new pa(x,18).scale(1,n==="steel"?1:1.35,1).rotateY(Math.atan2(_-v,.15)*.98).translate(y,0,E(y)+.004).rotateZ((A+.5)*Math.PI*2/m)));let w=o(r([[0,a*.66+.055],[.06,a*.66+.05],[.085,a*.66+.03],[.09,a*.6]].reverse(),32)),R=[];for(let A=0;A<6;A++){let I=A*Math.PI/3;R.push(o(new at(.017,.02,.035,6).rotateX(Math.PI/2).translate(Math.cos(I)*.125,Math.sin(I)*.125,a*.66+.012)))}return eu[i]={tyre:Kt(c),dark:Kt([h,d,w,...S]),rim:Kt([u,M]),chrome:Kt(R),disc:Kt([o(new at(e*.5,e*.5,.03,24).rotateX(Math.PI/2))])}}let f=Z_(n,e,a*.62),g=o(r([[0,a*.62+.062],[.075,a*.62+.06],[.095,a*.62+.045],[.1,a*.62+.02],[.17,a*.62+.016],[.195,a*.62-.005],[.2,a*.3]].reverse(),36)),b=[];for(let m=0;m<6;m++){let x=m*Math.PI/3+.5;b.push(o(new at(.017,.02,.03,6).rotateX(Math.PI/2).translate(Math.cos(x)*.138,Math.sin(x)*.138,a*.62+.028)))}let p=[o(new at(e*.72,e*.72,.03,40).rotateX(Math.PI/2).translate(0,0,a*.02))];return eu[i]={tyre:Kt(c),dark:Kt([h,d]),rim:Kt([u,...f,g]),chrome:Kt(b),disc:Kt(p)}}var $_={rimSil:[180,184,189,.85,.34],rimGun:[93,97,102,.85,.36],rimBlk:[36,38,42,.7,.38]},dd={};function Q_(n){let e=n.s+n.ri+(n.m||"")+Ue.lv;if(dd[e])return dd[e];let t=rg(n.s,n.ri||.64),i={dark:[43,45,48,.6,.6],rim:$_[n.m||"rimSil"],chrome:[223,227,232,1,.12],disc:[85,88,92,.85,.45]};return dd[e]=Kt(Object.keys(i).map(s=>{let r=t[s].clone(),a=r.attributes.position.count,o=i[s],l=new Uint8Array(a*4),c=new Uint8Array(a*4);for(let u=0;u<a;u++)l.set([o[0],o[1],o[2],255],u*4),c.set([o[3]*255,o[4]*255,0,0],u*4);return r.setAttribute("cc",new rt(l,4,!0)),r.setAttribute("mr",new rt(c,4,!0)),r}))}var tu,Q0,gd,nu=(n,e)=>new _e(n,e);function eg(n,e,t){let i=wr[e.id],s=n.userData,r=s.body;if(!i||!i.g||r.userData.gw)return;let a=i.g;tu||(tu=fd({envMapIntensity:1,side:Pt}),Q0=fd({transparent:!0,depthWrite:!1},!0),gd=new rn({colorWrite:!1,depthWrite:!1}));let o=new nt;[["c",tu],["p",Y_(t)],["g",Zt.glass],["t",Zt.tailR],["m",i.mm],["x",Q0]].forEach(([c,u])=>{a[c]&&o.add(nu(a[c],u))}),r.add(o),s.gwG=new nt,n.add(s.gwG),s.air={value:.035},r.userData.gw=i.wh.map((c,u)=>{let h=new nt,d=new nt,f=!!e.whl,g=f?e.whl.r||c.R:1,b=f&&c.sg<0,p=nu(f?Q_(e.whl):a["w"+u+":rim"],tu),m=f?rg(e.whl.s,e.whl.ri||.64).tyre:a["w"+u+":tyre"];if(h.position.set(c.x,c.y,c.z),f&&(p.scale.set(g,g,g*(e.whl.w||1)),b&&(p.rotation.y=Math.PI)),d.add(p),h.add(d),m){let x=J_(f?1:c.R,s.air),y=nu(m,x);y.scale.copy(p.scale),y.rotation.y=p.rotation.y,y.onBeforeRender=()=>{x.userData.A.value=b?-d.rotation.z:d.rotation.z},h.add(y)}return s.gwG.add(h),{st:h,sp:d,front:c.front,R:c.R,y:c.y}});let l=nu(a.lo,gd);l.castShadow=!0,r.add(l),s.near=o,s.lo=l,s.loM=fd({envMapIntensity:1},!1,t),s.lodN=null,vd(n,s.wantN!==!1)}function vd(n,e){let t=n.userData;t.wantN=e,!(!t.lo||t.lodN===e)&&(t.lodN=e,t.near.visible=t.gwG.visible=e,t.lo.material=e?gd:t.loM)}function ag(n,e){let t=n.userData;if(!t.air)return t.psi0=e,0;let i=.035+(35-e)/20*.165;return t.air.value=i,(i-.035)*(t.M.r||.4)}function fl(n,e){xd();let t=vs[n]||vs[0],i=new nt,s=new nt,r=t.W,a=t.front,o=t.rear;i.add(s);let l=new nt;l.visible=!1;let c=new vt(9.6,5.2,Ue.lv?56:40,Ue.lv?32:22).rotateX(-Math.PI/2),u=c.attributes.position,h=c.attributes.uv,d=(M,S)=>Math.exp(-(M*M+S*S));for(let M=0;M<u.count;M++){let S=u.getX(M)-.4,w=u.getZ(M),R=Wt(S*1.7+t.W*9,w*1.7+4,3),A=-.3+d(S/2.6,w/1)*.2+d((S-a-.15)/.55,w/1.15)*.42;for(let I of t.wx)for(let V of[-1,1])A+=d((S-I-.1)/.85,(w-V*(r/2+.16))/.5)*.56;for(let I of[-1,1])A+=d((S-t.wx[0]+1.75)/.95,(w-I*(r/2+.02))/.55)*.78-d((S-t.wx[0]+.62)/.4,(w-I*(r/2-.15))/.3)*.34;u.setXYZ(M,S,A*(.72+R*.62)-(A>0?0:.06),w),h.setXY(M,S/1900,w/1900)}{let M=new Float32Array(u.count*4);for(let S=0;S<u.count;S++)M.set([1,1,1,ft(-.16,.1,u.getY(S))*ft(2.6,2.1,Math.abs(u.getZ(S)))],S*4);c.setAttribute("color",new rt(M,4))}c.computeVertexNormals();let f=new _e(c,nS().clone());f.receiveShadow=f.castShadow=!0,l.add(f);let g=new nt,b=iS();g.visible=!1,[-1,1].forEach(M=>{let S=new _e(new Lt(1.9,.05,.42),b);S.position.set(t.wx[0]+1.2,.1,M*(r/2+.02)),S.rotation.z=.07,S.castShadow=!0,g.add(S)});let p=new Se({color:8016432,roughness:.8}),m=new nt,x=new _e(new at(.025,.028,1.25,8),p),y=new _e(new at(.022,.022,.24,8).rotateX(Math.PI/2),p),v=new _e(new Lt(.05,.42,.3),Zt.trim);x.position.y=.85,y.position.y=1.48,v.position.y=.12,m.add(x,y,v),m.children.forEach(M=>{M.castShadow=!0}),m.position.set(t.wx[0]-.3,.05,r/2+1.05),m.rotation.set(.22,.4,-.16),g.add(m),l.add(g);let _=new rn({map:eS(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});t.wx.forEach((M,S)=>[1,-1].forEach(w=>{let R=new _e(new vt(S?1.6:2.6,1.1).rotateX(-Math.PI/2),_);R.position.set(M-(S?0:.5),.02,w*(r/2-.12)),R.name="dig",l.add(R)})),i.add(l);let E=new _e(new vt(5.2,2.4).rotateX(-Math.PI/2),tS());E.position.y=.03,E.renderOrder=1,i.add(E);{iu||(iu=new xa().load("enjad-cars/ao.png"),iu.colorSpace=xt,tg=new rn({map:iu,transparent:!0,opacity:.8,depthWrite:!1,color:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));let M=new _e(new vt(r*1.9,(a-o)*1.16),tg);M.rotation.x=-Math.PI/2,M.rotation.z=Math.PI/2,M.position.y=.04,M.renderOrder=3,i.add(M)}return i.userData={body:s,wheels:[],M:t,front:a,rear:o,mounds:l,berm:f,kit:g},hl(t)?eg(i,t,e):au(t).then(()=>{hl(t)&&eg(i,t,e)}),i}function ou(n){let e=n.userData;e.loM&&(su.delete(e.loM),e.loM.dispose()),e.berm.geometry.dispose(),e.berm.material.dispose(),e.gwG&&e.gwG.traverse(t=>{t.isMesh&&t.material.userData.A&&(su.delete(t.material),t.material.dispose())})}var iu=null,tg=null,ng,ig,eS=()=>ng||(ng=j_()),tS=()=>ig||(ig=new rn({map:sS(),transparent:!0,depthWrite:!1,opacity:.55})),sg;function nS(){return sg||(sg=new pn({color:14196840,vertexColors:!0,transparent:!0,normalMap:bd(),normalScale:new ye(.5,.5)}))}var pd;function iS(){if(pd)return pd;let n=_t(256,64,(t,i,s)=>{t.fillStyle="#d9641c",t.fillRect(0,0,i,s),t.fillStyle="#7c3208";for(let r=14;r<i;r+=22)for(let a=12;a<s;a+=20)t.beginPath(),t.arc(r,a,6,0,7),t.fill();t.fillStyle="rgba(205,140,80,.4)";for(let r=0;r<70;r++)t.fillRect(Math.random()*i,Math.random()*s,12,3)}),e=new Tt(n);return e.colorSpace=xt,pd=new Se({map:e,roughness:.7,envMapIntensity:.3})}var md;function sS(){if(md)return md;let n=_t(128,64,e=>{let t=e.createRadialGradient(64,32,4,64,32,62);t.addColorStop(0,"rgba(0,0,0,.8)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.save(),e.scale(1,.5),e.fillRect(0,0,128,128),e.restore(),e.fillStyle=t,e.fillRect(0,0,128,64)});return md=new Tt(n)}function og(n,e){let r=new ht,a=new Float32Array(450),o=new Float32Array(a.length),l=[];for(let _=0;_<24;_++)for(let E=0;E<6;E++){let M=_*6+E,S=_*6+(E+1)%6;l.push(M,M+6,S,S,M+6,S+6)}r.setAttribute("position",new rt(a,3)),r.setAttribute("normal",new rt(o,3)),r.setIndex(l);let c=new nt,u=new _e(r,new Se({color:3356218,roughness:.45,metalness:.7})),h=new Ns(.09,.03,6,12),d=new _e(h,Zt.chrome),f=new _e(h,Zt.chrome),g=new _e(new Lt(.62,.3,.1),new pn({color:13117470})),b=new _e(new Ns(.36,.15,8,20),Zt.rubber);u.frustumCulled=!1,[u,g,b].forEach(_=>{_.castShadow=!0}),c.add(u,d,f,g,b),c.visible=!1,n.add(c);let p=Array.from({length:25},()=>new G),m=new G,x=new G,y=new G,v=new G(0,1,0);return{G:c,show(_,E,M,S,w,R){if(S<=.01){c.visible=!1;return}c.visible=!0;let A=_.distanceTo(E)*S,I=Math.sqrt(Math.max(0,.375*A*Math.max(0,M*S-A)));for(let C=0;C<=24;C++){let D=C/24,H=p[C].lerpVectors(_,E,D*S);H.y=Math.max(H.y-4*I*D*(1-D),e(H.x,H.z)+.045)}for(let C=0;C<=24;C++){m.subVectors(p[Math.min(24,C+1)],p[Math.max(0,C-1)]).normalize(),x.crossVectors(m,v).normalize(),y.crossVectors(x,m);for(let D=0;D<6;D++){let H=Math.cos(D/6*6.2832),z=Math.sin(D/6*6.2832),J=(C*6+D)*3;o[J]=x.x*H+y.x*z,o[J+1]=x.y*H+y.y*z,o[J+2]=x.z*H+y.z*z,a[J]=p[C].x+o[J]*.045,a[J+1]=p[C].y+o[J+1]*.045,a[J+2]=p[C].z+o[J+2]*.045}}r.attributes.position.needsUpdate=r.attributes.normal.needsUpdate=!0,d.position.copy(p[0]),f.position.copy(p[24]);let V=p[12];g.position.copy(V),g.position.y+=.02,g.rotation.y=Math.atan2(-(p[24].z-p[0].z),p[24].x-p[0].x),g.visible=S>.6,b.visible=!!w,w&&(b.position.set(w.x,w.y-.12,w.z),b.rotation.set(0,(R||0)+Math.PI/2,0))},hide(){c.visible=!1}}}var kn=(n,e,t)=>Math.min(t,Math.max(e,n)),yd=n=>Math.atan2(Math.sin(n),Math.cos(n)),lg=180/Math.PI;function cg({TP:n,TT:e,NS:t,TL:i,height:s,midOff:r,pit:a}){let o=M=>{if(M<=0){let J=n[0],X=e[0];return[J.x+X.x*M,J.z+X.z*M,X.x,X.z]}if(M>=i){let J=n[t],X=e[t],ne=M-i;return[J.x+X.x*ne,J.z+X.z*ne,X.x,X.z]}let S=M/i*t,w=Math.min(t-1,Math.floor(S)),R=S-w,A=n[w],I=n[w+1],V=e[w],C=e[w+1],D=V.x+(C.x-V.x)*R,H=V.z+(C.z-V.z)*R,z=Math.hypot(D,H);return[A.x+(I.x-A.x)*R,A.z+(I.z-A.z)*R,D/z,H/z]},l=(M,S)=>{let w=o(M);return{x:w[0]-w[3]*S,z:w[1]+w[2]*S,yaw:Math.atan2(-w[3],w[2])}},c=(M,S,w)=>{for(let A=0;A<4;A++){let I=o(w);w+=(M-I[0])*I[2]+(S-I[1])*I[3]}let R=o(w);return[w,-(M-R[0])*R[3]+(S-R[1])*R[2]]},u=[-9,9,-22,22,-35,35,-48,48],h=5,d=Math.ceil(i/h),f=[];for(let M=0;M<8;M++){let w=new Float32Array(d*9+9).fill(1e9),R=new Int8Array(d*9+9),A=H=>{let z=H/d,J=ft(0,.05,z)*ft(1,.93,z);return u[M]*(.3+.7*J)+r(z)*J},I=H=>(H-4)*1.3,V=(H,z)=>{let J=A(H)+I(z),X=l(H*h,J),ne=o(H*h),T=s(X.x,X.z),B=2.2,Y=Math.abs(s(X.x-ne[3]*B,X.z+ne[2]*B)-s(X.x+ne[3]*B,X.z-ne[2]*B))/(2*B),O=s(X.x+ne[2]*4,X.z+ne[3]*4),te=s(X.x-ne[2]*4,X.z-ne[3]*4);return Y*Y*26+Math.pow(Math.max(0,T-(O+te)/2),2)*5+Math.pow(Math.max(0,Math.abs(O-te)/8-.22),2)*20+I(z)*I(z)*.01};for(let H=0;H<9;H++)w[H]=Math.abs(H-4)*.1;for(let H=1;H<=d;H++)for(let z=0;z<9;z++){let J=V(H,z);for(let X=Math.max(0,z-2);X<=Math.min(8,z+2);X++){let ne=w[(H-1)*9+X]+J+(z-X)*(z-X)*.22;ne<w[H*9+z]&&(w[H*9+z]=ne,R[H*9+z]=X)}}let C=0;for(let H=1;H<9;H++)w[d*9+H]<w[d*9+C]&&(C=H);let D=new Float32Array(d+1);for(let H=d;H>=0;H--)D[H]=I(C)*ft(0,6,H)*ft(d,d-8,H),C=R[H*9+C];for(let H=0;H<4;H++){let z=D.slice();for(let J=1;J<d;J++)D[J]=(z[J-1]+2*z[J]+z[J+1])/4}for(let H=0;H<=d;H++)D[H]+=A(H);f.push(D)}let g=(M,S)=>{let w=f[M%8],R=kn(S/h,0,d),A=Math.min(d-1,Math.floor(R));return w[A]+(w[A+1]-w[A])*(R-A)+(M>=8?4.5*(M%2?1:-1):0)},b=new Map;for(let M=0;M<8;M++)for(let S=-30;S<=i+20;S+=2.5){let w=l(S,g(M,S)),R=Math.floor(w.x/10)+","+Math.floor(w.z/10);b.has(R)||b.set(R,[]),b.get(R).push(w)}let p=(M,S)=>{let w=Math.floor(M/10),R=Math.floor(S/10),A=99;for(let I=-1;I<2;I++)for(let V=-1;V<2;V++)(b.get(w+I+","+(R+V))||[]).forEach(C=>{A=Math.min(A,Math.hypot(C.x-M,C.z-S))});return A},m=(M,S)=>{let w=s(M,S),R=s(M+2,S),A=s(M-2,S),I=s(M,S+2),V=s(M,S-2),C=s(M+5,S),D=s(M-5,S),H=s(M,S+5),z=s(M,S-5);return Math.atan(Math.hypot(R-A,I-V)/4)*lg*.75+Math.atan(Math.hypot(C-D,H-z)/10)*lg*.35+Math.abs((R+A+I+V)/4-w)*14},x=new Map,y=(M,S,w)=>{let R=Math.floor(M/12)+","+Math.floor(S/12);x.has(R)||x.set(R,[]),x.get(R).push([M,S,w])},v=(M,S)=>{let w=Math.floor(M/12),R=Math.floor(S/12),A=99,I=null;for(let V=-1;V<2;V++)for(let C=-1;C<2;C++){let D=x.get(w+V+","+(R+C));if(D)for(let H of D){let z=Math.hypot(H[0]-M,H[1]-S)-H[2];z<A&&(A=z,I=H)}}return[A,I]};function _(M,S,w,R){let A=null,I=(D,H)=>{let z=l(D,H),J=m(z.x,z.z)+Math.abs(D-S)*.05+Math.abs(H-g(M,D))*.1+(v(z.x,z.z)[0]<3?40:0)+(R?R(z.x,z.z):0);(!A||J<A.c)&&(A={s:D,o:H,c:J})};for(let D=-24;D<=24;D+=4){let H=kn(S+D,Math.max(4,w),i-8),z=g(M,H);for(let J=-3;J<=3;J++)I(H,z+J*3.6)}let V=A;for(let D=-2;D<=2;D+=2)for(let H=-1.8;H<=1.8;H+=1.8)V.s+D>=Math.max(4,w)&&I(V.s+D,V.o+H);let C=l(A.s,A.o);return{s:A.s,o:A.o,x:C.x,z:C.z,yaw:C.yaw,sl:m(C.x,C.z)}}return{at:o,pos:l,proj:c,lane:g,far:p,slope:m,rest:_,start:(M,S)=>{let w=M%8,R=w%2?1:-1,A=Math.floor(w/2)+.5,I=R*A*8.6-4.2,V=-24-Math.pow(A,1.5)*1.5-(M>=8?14:0),C=l(V,I);return{s:V,o:I,x:C.x,z:C.z,yaw:C.yaw+Math.sin(M*1.7)*.1}},obs:y,clear:v,TL:i}}function hg(n,{LN:e,height:t,TL:i,sfx:s,say:r}){let o={busy:null,lead:-1,batch:0},l=og(n.scene,t),c={},u=T=>[Math.cos(T.yaw),-Math.sin(T.yaw)];function h(T,B,Y){let O=T.length,te=new Float32Array(O),ie=new Float32Array(O),U=T.map(F=>t(F[0],F[1]));for(let F=1;F<O;F++)te[F]=te[F-1]+Math.hypot(T[F][0]-T[F-1][0],T[F][1]-T[F-1][1]);for(let F=0;F<O;F++){let j=T[Math.max(0,F-2)],Q=T[F],se=T[Math.min(O-1,F+2)],oe=Math.abs(yd(Math.atan2(se[1]-Q[1],se[0]-Q[0])-Math.atan2(Q[1]-j[1],Q[0]-j[0]))),pe=Math.max(1,Math.hypot(se[0]-j[0],se[1]-j[1])/2),$=Math.min(O-1,F+3),ue=(U[$]-U[F])/Math.max(1,te[$]-te[F]),ce=Math.max(0,F-3),ve=(U[F]-U[ce])/Math.max(1,te[F]-te[ce]);ie[F]=Math.min(B*(1-.55*kn(ue,0,.55))*(1-.35*kn(-ue,0,.6)),Math.sqrt(2.4*pe/Math.max(.004,oe)),ve-ue>.3?6.5:99,B)}ie[O-1]=Y||0;for(let F=O-2;F>=0;F--)ie[F]=Math.min(ie[F],Math.sqrt(ie[F+1]*ie[F+1]+2*1.25*(te[F+1]-te[F])));return{P:T,S:te,V:ie,L:te[O-1],i:0,d:0,end:Y||0}}let d=14;function f(T,B,Y,O){let te=[],ie=Y.s-T.s,U=Math.min(30,ie*.45),F=Math.min(34,ie*.45),j=Math.max(2,Math.ceil(ie/2.5)),Q=e.lane(B,T.s),se=e.lane(B,Y.s),oe=[];for(let pe=0;pe<=j;pe++){let $=T.s+ie*pe/j,ue=e.lane(B,$)+(T.o-Q)*(1-ft(0,U,$-T.s))+(Y.o-se)*ft(Y.s-F,Y.s,$);O&&ie>50&&(ue+=Math.sin(Math.PI*pe/j)*11*(B%2?1:-1)),oe.push([$,ue])}for(let pe=0;pe<5;pe++){for(let $=2;$<j-1;$++){let ue=e.pos(oe[$][0],oe[$][1]),ce=e.clear(ue.x,ue.z);if(ce[0]<1.9){let ve=e.proj(ce[1][0],ce[1][1],oe[$][0]);oe[$][1]+=(oe[$][1]>=ve[1]?1:-1)*(2-ce[0])*.8}}for(let $=2;$<j-1;$++)oe[$][1]=oe[$][1]*.5+(oe[$-1][1]+oe[$+1][1])*.25}return oe.forEach(pe=>{let $=e.pos(pe[0],pe[1]);te.push([$.x,$.z])}),te}function g(T,B){let Y=T.pt,O=Y.P.length,te=Y.i,ie=T.x,U=T.z;for(;te<O-2;){let Ke=Y.P[te],it=Y.P[te+1],W=it[0]-Ke[0],L=it[1]-Ke[1];if(((ie-Ke[0])*W+(U-Ke[1])*L)/(W*W+L*L||1)<1)break;te++}Y.i=te;let F=Y.P[te],j=Y.P[te+1],Q=j[0]-F[0],se=j[1]-F[1],oe=Q*Q+se*se||1,pe=kn(((ie-F[0])*Q+(U-F[1])*se)/oe,0,te===O-2?1.5:1),$=Y.S[te]+(Y.S[te+1]-Y.S[te])*pe,ue=Y.L-$;Y.d=Math.max(Y.d,$);let ce=Math.max(Y.end?Y.end:ue>.12?.5:0,Y.V[te]+(Y.V[te+1]-Y.V[te])*Math.min(1,pe)),ve=kn((ce-T.v)*2.4,-2.1,2.3*(1-.4*kn(Math.sin(T.rz||0)*2.4,0,1)));T.acc+=(ve-T.acc)*Math.min(1,B*6),T.v=Math.max(0,T.v+T.acc*B);let fe=kn(2.6+T.v*.55,3.4,11),ke=$+fe,Me=te;for(;Me<O-2&&Y.S[Me+1]<ke;)Me++;let je=Y.P[Me],tt=Y.P[Me+1],mt=(ke-Y.S[Me])/Math.max(.01,Y.S[Me+1]-Y.S[Me]),Z=je[0]+(tt[0]-je[0])*mt,qt=je[1]+(tt[1]-je[1])*mt,dt=T.x-Math.cos(T.yaw)*1.35,Ut=T.z+Math.sin(T.yaw)*1.35,Ce=yd(Math.atan2(-(qt-Ut),Z-dt)-T.yaw),$t=kn(Math.atan(2*2.8*Math.sin(Ce)/Math.max(3,Math.hypot(Z-dt,qt-Ut))),-.55,.55);return T.st+=kn($t-T.st,-1.5*B,1.5*B),b(T,T.v*B),T.lat=T.v*T.v*Math.tan(T.st)/2.8,Y.end?ue<.3||te>=O-2&&pe>=1:ue<.1||ue<.6&&T.v<.12||pe>=1.4?(T.v=0,T.acc=0,!0):!1}function b(T,B){let Y=T.yaw;T.x-=Math.cos(Y)*1.35,T.z+=Math.sin(Y)*1.35,T.yaw+=B*Math.tan(T.st)/2.8,T.x+=Math.cos(Y)*B,T.z-=Math.sin(Y)*B,T.x+=Math.cos(T.yaw)*1.35,T.z-=Math.sin(T.yaw)*1.35}let p=T=>{let B=e.proj(T.x,T.z,T.s);T.s=B[0],T.o=B[1]},m=(T,B)=>(Y,O)=>{let te=0;return n.cars.forEach((ie,U)=>{U!==T&&Math.hypot(ie.hx-Y,ie.hz-O)<(B||10)&&(te=40)}),te+(n.signP||[]).reduce((ie,U)=>ie+(Math.hypot(U[0]-Y,U[1]-O)<5.5?40:0),0)},x=T=>{T.hx=T.x,T.hz=T.z,T.hyaw=T.yaw},y=(T,B)=>{T.x=B.x,T.z=B.z,T.yaw=B.yaw,T.s=B.s,T.o=B.o,T.v=T.acc=T.st=T.lat=0,T.y=null,T.rz=null,x(T),T.tr&&T.tr.lift()};function v(T,B,Y){if(Y.frac<=5e-4)y(T,e.start(B,n.cars.length));else if(n.state.mode==="end"&&n.state.win===B){let O=e.pos(i+15,0);y(T,{...O,s:i+15,o:0})}else{let O=e.rest(B,Y.frac*i,0,m(B));if(Y.stuck){let te=e.pos(O.s-12,O.o);y(T,{...te,s:O.s-12,o:O.o})}else y(T,O)}T.df=T.tf=Y.frac,T.todo=[],T.pt=null,T.sink=T.sinkT=Y.stuck?_(Y):0,E(T,Y.stuck==="sand"?35:15)}let _=T=>T.stuck==="rope"?.19-(T.ex||0)/5*.07:Math.min(.56,.32+(T.lost||0)*.05);function E(T,B){T.psi=B,T.drop=ag(T.obj,B)}let M=(T,B)=>(T.todo.push(B),B),S=["\u062A\u0646\u0633\u064A\u0645 \u0627\u0644\u0643\u0641\u0631\u0627\u062A","\u062A\u0628\u0639\u064A\u062F \u0627\u0644\u0631\u0645\u0644","\u0631\u0628\u0637 \u0627\u0644\u0648\u0627\u064A\u0631","\u0627\u0644\u0633\u062D\u0628 \u0628\u0647\u062F\u0648\u0621"],w=(T,B,Y)=>ft(T,B,Y),R=(T,B,Y)=>{let[O,te]=u(T),ie=T.obj.userData.M.wx[0];for(let U=-1;U<=1;U+=2){let F=T.x+O*ie+te*U*.9,j=T.z+te*ie-O*U*.9,Q=T.obj.position.y+.25;n.parts.emit(F,Q,j,-O*6.5*B,4.2*B,-te*6.5*B,3,Y,1.1),Math.random()<.4*B&&n.dust.emit(F-O,Q+.3,j-te,-O*1.5,.9,-te*1.5,1.2,1,2.2)}},A=(T,B)=>{let Y=T.obj.userData;return B?Y.front+.1:Y.rear-.1},I=(T,B,Y)=>{let O=T.obj.userData,te=Y||new G;return T.obj.updateWorldMatrix(!1,!1),te.set(A(T,B),.55,0).applyMatrix4(T.obj.matrixWorld),te},V=new G,C=new G,D={air(T,B,Y){B.t===0&&(B.p0=T.psi,s("air"),s("dig")),B.t+=Y;let O=w(.7,3.9,B.t);if(Math.abs(T.psi-15)>.1&&E(T,B.p0+(15-B.p0)*O),r({st:S,n:0,psi:T.psi}),B.t>.5&&B.t<3.8&&Math.random()<Y*26){let[te,ie]=u(T),U=T.obj.userData.M,F=U.wx[Math.random()*2|0],j=Math.random()<.5?1:-1,Q=T.x+te*F+ie*j*(U.W/2+.1),se=T.z+ie*F-te*j*(U.W/2+.1);n.parts.emit(Q,T.obj.position.y+.3,se,ie*j*2.2,.5,-te*j*2.2,.5,1,.5)}return B.t>4.6},spin(T,B,Y){return B.t===0&&s("dig"),B.t+=Y,T.slip=24*w(0,.5,B.t)*w(2.7,2.1,B.t),T.slip>6&&R(T,.9,3),T.rock=Math.sin(B.t*9)*.05*(T.slip/24),r({t:"\u0627\u0644\u062F\u0639\u0633 \u0627\u0644\u0632\u0627\u064A\u062F \u064A\u063A\u0631\u0651\u0632\u0647\u0627 \u0623\u0643\u062B\u0631"}),B.t>3},dig(T,B,Y){B.t===0&&s("dig"),B.t+=Y;let O=w(.6,1.2,B.t)*w(3.6,3,B.t);return T.slip=5*O,T.rock=Math.sin(B.t*3.4)*.16*O,O>.5&&Math.random()<Y*14&&R(T,.5,1),J(T,.3*(1-O)),r({st:S,n:B.t<1.4?1:3}),B.t>4.2},self(T,B,Y){B.t===0&&(B.x=T.x,B.z=T.z,B.s0=T.sink,B.d=0,B.w=z(T),s("free")),B.t+=Y;let O=B.t>1.6;if(r({st:S,n:O?3:2}),O){let te=B.d>8.6?0:.6+1.5*w(1.5,6,B.d);T.acc+=(kn((te-T.v)*2,-1.2,.9)-T.acc)*Math.min(1,Y*5),T.v=Math.max(0,T.v+T.acc*Y),T.st*=Math.exp(-Y*3),b(T,T.v*Y),B.d+=T.v*Y,T.slip=3.2*w(4,0,B.d),T.sink=B.s0*(1-w(.4,5,B.d)),B.d<4&&Math.random()<Y*22&&R(T,.45,1)}return J(T,O?.02:.5*(1-w(0,1.4,B.t)),B.w),B.d>7.4&&l.hide(),B.d>8.4&&T.v<.05||B.t>16?(T.v=T.acc=0,T.sink=0,l.hide(),p(T),x(T),!0):!1},tow(T,B,Y){let O=n.cars[B.by];if(!O)return T.sink=0,!0;let[te,ie]=[Math.cos(B.yaw==null?T.yaw:B.yaw),-Math.sin(B.yaw==null?T.yaw:B.yaw)],U=(F,j)=>[B.x+te*F-ie*j,B.z+ie*F+te*j];if(B.t===0){B.yaw=T.yaw,B.x=T.x,B.z=T.z,B.s0=T.sink,B.ph=0,B.p0=T.psi,B.back={x:O.x,z:O.z,yaw:O.yaw,s:O.s,o:O.o},O.help=B,O.tr&&O.tr.lift();let F=Q=>{let se=0;for(let oe=-20;oe<18;oe+=4){let pe=U(oe,Q*4.7);se+=e.slope(pe[0],pe[1])*.1+(e.clear(pe[0],pe[1])[0]<1.6?9:0),n.cars.forEach($=>{$!==T&&$!==O&&Math.hypot($.x-pe[0],$.z-pe[1])<3.4&&(se+=20)})}return se};B.sd=F(1)<=F(-1)?1:-1;let j=new ri([[-17,5.4],[-9,4.8],[0,4.6],[4.6,3.7],[9,1.3],[12.6,.12],[14.8,0]].map(Q=>{let se=U(Q[0],Q[1]*B.sd);return new G(se[0],0,se[1])})).getSpacedPoints(26).map(Q=>[Q.x,Q.z]);O.x=j[0][0],O.z=j[0][1],O.yaw=Math.atan2(-(j[1][1]-j[0][1]),j[1][0]-j[0][0]),O.v=6,O.acc=0,O.st=0,O.y=null,O.rz=null,O.pt=h(j,7),B.gap=T.obj.userData.front-O.obj.userData.rear+4.6,s("horn")}if(B.t+=Y,O.fz=1,B.ph<2){let F=w(.4,3,B.t);T.psi>15.1&&(B.air||(B.air=1,s("air")),E(T,B.p0+(15-B.p0)*F))}if(B.ph===0)r({st:S,n:B.t<3?0:1,psi:B.p0>16&&B.t<3.2?T.psi:null}),g(O,Y)&&(B.ph=1,B.f=(O.x-B.x)*te+(O.z-B.z)*ie);else if(B.ph===1){r({st:S,n:1}),O.f=(O.x-B.x)*te+(O.z-B.z)*ie;let F=O.f-B.gap,j=-Math.min(3,Math.sqrt(Math.max(0,F)*2)+.15);O.acc=kn((j-O.v)*3,-1.6,2),O.v+=O.acc*Y,O.st=0,O.x+=te*O.v*Y,O.z+=ie*O.v*Y,O.yaw+=yd(B.yaw-O.yaw)*Math.min(1,Y*2);let Q=-(O.x-B.x)*ie+(O.z-B.z)*te;O.x+=ie*Q*Y,O.z-=te*Q*Y,F<.08&&(O.v=O.acc=0,B.ph=2,B.h=0,s("rope"))}else if(B.ph===2)B.h+=Y,r({st:S,n:2}),l.show(I(O,0,V),I(T,1,C),6.4,w(0,1.3,B.h)),B.h>1.5&&(B.ph=3,B.d=0,s("tow"));else if(B.ph===3){r({st:S,n:3});let F=I(O,0,V).distanceTo(I(T,1,C)),j=F>=6.3,Q=B.d>10.5?0:j?1+1.9*w(1,5,B.d):1.4;if(O.acc+=(kn((Q-O.v)*2,-1,.9)-O.acc)*Math.min(1,Y*5),O.v=Math.max(0,O.v+O.acc*Y),O.x+=te*O.v*Y,O.z+=ie*O.v*Y,O.slip=j?3*w(5,0,B.d):.4,j&&B.d<5&&Math.random()<Y*26&&R(O,.55,1),j){let se=Math.max(0,O.v+(F-6.3)*2.2);T.acc=(se-T.v)/Math.max(Y,.01)*.2,T.v=se,T.x+=te*se*Y,T.z+=ie*se*Y,B.d+=se*Y,T.sink=B.s0*(1-w(.2,5,B.d)),T.slip=2.2*w(4,0,B.d),B.d<4&&Math.random()<Y*16&&R(T,.4,1)}else T.v*=Math.exp(-Y*2.4),B.d>2&&(T.x+=te*T.v*Y,T.z+=ie*T.v*Y);l.show(I(O,0,V),I(T,1,C),j?F*1.001:6.35,1),B.d>10.5&&O.v<.06&&(O.v=T.v=O.acc=T.acc=0,O.slip=T.slip=0,B.ph=4,B.h=0,T.sink=0)}else{if(B.h+=Y,B.h<1)l.show(I(O,0,V),I(T,1,C),6.4,1-w(.2,.9,B.h));else{if(l.hide(),!B.out){B.out=1,p(T),x(T);let F=U(50,0);O.pt=h(Array.from({length:20},(j,Q)=>[O.x+(F[0]-O.x)*Q/19,O.z+(F[1]-O.z)*Q/19]),9,6);try{s("horn")}catch{}}g(O,Y)}if(B.h>3.1)return!0}return B.t>45},bog(T,B,Y){return B.t===0&&(B.s=_(n.state.teams[T.slot]||{}),s("stuck")),B.t+=Y,T.slip=20*w(0,.4,B.t)*w(2.4,1.7,B.t),T.sinkT=B.s*w(0,1.8,B.t),T.slip>5&&R(T,.8,2),B.t>2.7}},H=T=>{let B=n.cars[T.by];B&&B.help===T&&(B.help=null,B.fz=0,y(B,T.back),B.slip=0),l.hide()};function z(T){let[B,Y]=u(T),O=T.obj.userData.front+11.5,te=T.x+B*O,ie=T.z+Y*O;return new G(te,t(te,ie)+.22,ie)}function J(T,B,Y){Y=Y||z(T),I(T,1,C),l.show(Y,C,Y.distanceTo(C)*(1+B*.1),1,Y,T.yaw)}let X=T=>T!=="go"&&T!=="fx"&&T!=="warp";c.sync=(T,B)=>{let Y=T.teams;o.batch++;let O=!1;Y.forEach((ie,U)=>{let F=n.cars[U];if(B||F.fresh){F.fresh=0,v(F,U,ie),F.stk=ie.stuck,F.lost=ie.lost||0,F.ex=ie.ex||0,F.fxn=ie.fx&&ie.fx.n||0;return}let j=ie.fx&&ie.fx.n!==F.fxn?ie.fx:null,Q=F.stk;if(F.fxn=ie.fx&&ie.fx.n||0,Q==="sand"&&ie.stuck==="rope"&&(M(F,{k:"air"}),s("rope")),Q&&ie.stuck&&(ie.ex||0)>F.ex?M(F,{k:"dig"}):Q==="sand"&&ie.stuck&&(ie.lost||0)>F.lost&&M(F,{k:"spin"}),Q&&!ie.stuck){let oe=j&&j.k==="free"&&j.by!==U&&n.cars[j.by]?j.by:-1;M(F,oe>=0?{k:"tow",by:oe}:{k:"self"}),oe>=0&&(n.cars[oe].wait=F)}F.lost=ie.lost||0,F.ex=ie.ex||0;let se=T.mode==="end"&&T.win===U&&ie.frac>=.999;if(ie.frac>F.tf+1e-6||se&&!F.fin&&F.tf>=.999&&!F.todo.some(oe=>oe.k==="go")){let oe=F.todo.find(pe=>pe.k==="go"&&pe!==F.todo[0])||(F.todo[0]&&F.todo[0].k==="go"&&F.todo[0].on?F.todo[0]:M(F,{k:"go"}));oe.f0=oe.on?F.df:oe.f0==null?F.tf:oe.f0,oe.f=ie.frac,oe.win=se,oe.cut=ie.cut&&T.fork,oe.bog=!Q&&!!ie.stuck,oe.b=o.batch,oe.on=!1,(T.last===U||!O)&&(o.next=U,O=!0)}else ie.frac<F.tf-1e-6?M(F,{k:"warp",f:ie.frac,st:j&&j.k==="storm"}):!Q&&ie.stuck&&M(F,{k:"bog"});j&&M(F,{k:"fx",fx:j}),F.tf=ie.frac,F.stk=ie.stuck,ie.fx===void 0&&ie.frac===0&&F.df>.01&&v(F,U,ie)}),n.cars.reduce((ie,U)=>ie+U.todo.filter(F=>X(F.k)).length,0)>4&&n.cars.forEach((ie,U)=>{if(!(o.busy&&o.busy.c===ie)&&ie.todo.some(F=>X(F.k))){let F=ie.todo.filter(j=>j.k==="fx");v(ie,U,Y[U]),F.forEach(j=>M(ie,j))}})},c.reset=()=>{o.busy&&o.busy.a.k==="tow"&&H(o.busy.a),o.busy=null,o.lead=-1,l.hide(),n.cars.forEach(T=>{T.todo=[],T.pt=null,T.help=null,T.wait=null,T.v=T.slip=0})},c.finish=T=>{let B=n.cars[T],Y=n.state.teams[T];B&&Y&&(v(B,T,Y),B.fin=Math.max(B.fin||0,.5))};function ne(T,B,Y,O){if(!Y.on){Y.on=!0,p(T);let U;Y.win?U={s:i+15,o:0}:(U=e.rest(B,Y.f*i,T.s+5,m(B)),Y.bog&&(U={s:Math.max(T.s+5,U.s-12),o:U.o})),U.s<T.s+3&&(U.s=T.s+3);let F=U.s-T.s,j=f(T,B,U,Y.cut);if(T.pt=h(j,kn(F/7.5,6.5,19),Y.bog?4.5:0),Y.win)for(let Q=0;Q<T.pt.V.length;Q++)T.pt.V[Q]=Math.min(T.pt.V[Q],T.pt.S[Q]>T.pt.L-40?6.5:99);Y.T=U,E(T,15),T.v<.5&&s("go")}let te=g(T,O),ie=kn(T.pt.d/T.pt.L,0,1);return T.df=Y.f0+(Y.f-Y.f0)*(Y.win?Math.min(1,T.pt.d/Math.max(1,T.pt.L-15)):ie),Y.win&&(T.fin=kn((T.pt.d-T.pt.L+14)/14,0,1)),te?(T.df=Y.f,T.s=Y.T.s,p(T),x(T),T.pt=null,Y.bog&&T.todo.splice(1,0,{k:"bog"}),!0):!1}return c.step=T=>{let B=n.state,Y=B.teams;if(n.cars.forEach((O,te)=>{let ie=Y[te];if(!ie||(O.slip=(O.slip||0)*Math.exp(-T*5),O.rock=(O.rock||0)*Math.exp(-T*6),O.help))return;let U=O.todo[0];if(U&&U.t==null&&(U.t=0),!U){O.v=0,O.acc*=Math.exp(-T*6),O.lat=0,O.st*=Math.exp(-T*.5),O.sinkT=ie.stuck?_(ie):0,O.sink+=(O.sinkT-O.sink)*Math.min(1,T*1.4),ie.stuck==="rope"&&!o.busy&&n.star()===te&&n.camOn(te)&&J(O,.5);return}if(O.wait){if(O.wait.todo.some(F=>F.k==="tow"))return;O.wait=null}if(X(U.k)){if(o.busy&&o.busy.a!==U||(o.busy||(o.busy={a:U,c:O,i:te,w:0}),U.t===0&&(o.busy.w+=T,!n.camOn(te)&&o.busy.w<2.5)))return;U.k!=="tow"&&U.k!=="self"&&(O.sinkT=ie.stuck?_(ie):0,O.sink+=(O.sinkT-O.sink)*Math.min(1,T*1.1)),D[U.k](O,U,T)&&(U.k==="tow"?o.ret=U:U.k!=="air"&&l.hide(),O.todo.shift(),o.busy=null,o.hold=n.t+.5,r(null))}else if(U.k==="go")o.next===te&&(o.lead=te,o.next=-1),ne(O,te,U,T)&&(O.todo.shift(),o.lead===te&&!O.todo.length&&(o.lead=-1,o.last=te,o.hold=n.t+(B.mode==="end"?4:1.8)));else if(U.k==="warp"){U.t===0&&U.st&&(n.stormT=Math.max(n.stormT,6)),U.t+=T;let F=U.st&&!n.free&&(te===B.focus||te===n.star());if(F&&U.t>.7&&n.cam.storm(!0),U.t>(U.st?2:0)){F&&(n.cam.storm(!1),n.snap=1);let j=e.rest(te,U.f*i,0,m(te));U.f<=5e-4?y(O,e.start(te)):y(O,j),O.df=U.f,O.sink=ie.stuck?_(ie):0,O.todo.shift()}}else O.todo.shift(),O.fxq=U.fx}),o.ret){let O=o.ret,te=n.cars[O.by];O.r=(O.r||0)+T,te&&te.help===O?(O.r<3.5&&g(te,T),(O.r>1.2&&(!n.inView(te.x,te.z)||O.r>4)||n.camCut)&&(H(O),o.ret=null)):o.ret=null}},c.star=()=>o.busy?o.busy.i:o.lead>=0&&n.cars[o.lead]?o.lead:n.t<(o.hold||0)&&o.last!=null&&n.cars[o.last]?o.last:-1,c.scene=()=>o.busy&&o.busy.a.t>0||o.busy?{k:o.busy.a.k,i:o.busy.i,by:o.busy.a.by,a:o.busy.a}:null,c.G=o,c.put=y,c.wire=l,c}var lu=(n,e,t)=>Math.min(t,Math.max(e,n)),dl=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ni=(n,e)=>1-Math.exp(-n*e);function ug(n,{height:e,LN:t,TL:i,TT:s,TY:r,NS:a,CTR:o,el:l,esc:c,sideView:u}){let h={i:-1,k:"",a:0,d:10,h:3,fov:46,up:0,P:new G,L:new G,y:null,ph:0,t:0,side:1,ys:0,F:null},d=new G,f=l("div","nj3cut",n.host),g=l("b","",f),b=()=>n.camera.aspect<.8,p=new G,m=new G;function x(A,I,V,C,D,H,z){let J=0;for(let X=.14;X<1;X+=.12){let ne=A+(C-A)*X,T=V+(H-V)*X,B=e(ne,T)+.45-(I+(D-I)*X);B>0&&(J+=B*2.5+.6),t.clear(ne,T)[0]<.7&&(J+=1.6)}return n.cars.forEach((X,ne)=>{if(ne===z)return;let T=C-A,B=H-V,Y=lu(((X.x-A)*T+(X.z-V)*B)/(T*T+B*B),0,1);Math.hypot(A+T*Y-X.x,V+B*Y-X.z)<2.9&&(J+=2.6)}),J}function y(A,I,V,C,D,H){let z=1e9,J=0,X=n.sunDir;return V.forEach((ne,T)=>{let B=A.yaw+ne,Y=A.x+Math.cos(B)*C,O=A.z-Math.sin(B)*C,te=e(A.x,A.z),ie=Math.max(te+D,e(Y,O)+1.5),U=T*.06+x(A.x,te+1.1,A.z,Y,ie,O,I)+Math.max(0,ie-te-D)*.8+Math.max(0,te-2-e(Y,O))*.15;X&&(U-=(Math.cos(B)*X.x-Math.sin(B)*X.z)*.35),H&&(U+=Math.abs(dl(B-h.a))*.5),U<z&&(z=U,J=B)}),J}function v(){let A=n.state,I=n.star(),V=A.mode==="end"&&A.win>=0,C=V?A.win:I>=0?I:A.focus,D=n.cars[C],H=n.drive.scene();return D?V&&(D.fin>0||D.df>.97||D.pt&&D.pt.L-D.pt.d<80)?{i:C,k:"gate"}:H&&H.i===C?{i:C,k:H.k==="tow"?"tow":H.k==="air"?"air":H.k==="self"||H.k==="dig"?"pull":"spin"}:{i:C,k:D.pt&&D.todo[0]&&D.todo[0].k==="go"?"chase":"rest"}:null}function _(A,I){let V=n.cars[A.i],C=!I&&h.i===A.i,D=b(),H=h.k;h.i=A.i,h.k=A.k,h.t=0,h.F=null;let z=Ue.camK()*(D?1.34:1);if(A.k==="rest"&&(h.ta=y(V,A.i,[.6,-.6,.85,-.85,1.15,-1.15,2.3,-2.3,1.6,-1.6,.3,-.3],9.6*z,2.7,C),h.rx=V.x,h.rz=V.z),A.k==="chase"){let J=y(V,A.i,[2.72,-2.72],9.5*z,3.2,C);h.side=dl(J-V.yaw)>0?1:-1,h.ys=V.yaw}if(A.k==="air"&&(h.ta=y(V,A.i,[.95,-.95,1.2,-1.2,.7,-.7],5.6*z,1.5,C)),A.k==="pull"&&(h.ta=y(V,A.i,D?[.62,-.62,.85,-.85]:[1.05,-1.05,1.3,-1.3,.8,-.8],12*z,2.8,C)),A.k==="spin"&&(h.ta=y(V,A.i,[2.35,-2.35,2.6,-2.6,2,-2],8.6*z,2.1,C)),A.k==="tow"){h.ax=V.x+Math.cos(V.yaw)*6,h.az=V.z-Math.sin(V.yaw)*6;let X={x:h.ax,z:h.az,yaw:V.yaw};h.ta=y(X,A.i,D?[.5,-.5,.7,-.7]:[1.45,-1.45,1.7,-1.7,1.2,-1.2],(D?18:14.6)*Ue.camK(),3.6,!1),h.my=V.yaw,h.mf=0}I&&(h.a=h.ta==null?V.yaw+2.7*h.side:h.ta,A.k==="chase"&&(h.a=V.yaw+Math.PI-.42*h.side),h.snap=1,h.up=0,h.y=null)}function E(A){let I=n.cars[h.i],V=Ue.camK()*(b()?1.34:1),C=Math.cos(I.yaw),D=-Math.sin(I.yaw),H=d.set(I.x,0,I.z),z=h.ta,J,X,ne,T=46,B=e(I.x,I.z);switch(h.k){case"rest":J=9.6*V,X=2.7,ne=[0,1.05,0];break;case"chase":h.ys+=dl(I.yaw-h.ys)*Ni(1.5,A),z=h.ys+Math.PI-.42*h.side,J=(9.2+I.v*.09)*V,X=3.3,ne=[Math.cos(h.ys)*4.2,1.35,-Math.sin(h.ys)*4.2],T=50;break;case"air":{let Y=dl(h.ta-I.yaw)>0?1:-1;J=5.6*V,X=1.35,ne=[C*.9+D*Y*-.5,.62,D*.9-C*Y*-.5],T=40}break;case"pull":J=12*V,X=2.9,ne=[C*3.8,.9,D*3.8],T=44;break;case"spin":J=8.6*V,X=2.1,ne=[-C*.6,.8,-D*.6],T=46;break;case"tow":{let Y=n.drive.scene(),O=Y&&Y.by!=null&&Y.by>=0?n.cars[Y.by]:null,te=Math.cos(h.my),ie=-Math.sin(h.my),U=F=>(F.x-h.ax)*te+(F.z-h.az)*ie;if(Y&&Y.a.x!=null){let F=O&&Y.a.ph>0&&!Y.a.out?(U(O)+U(I))/2:O&&!Y.a.out?lu(U(O)*.5+U(I)*.5,-4,8):U(I)+1;h.mf+=(F-h.mf)*Ni(1.1,A)}H.set(h.ax+te*h.mf,0,h.az+ie*h.mf),B=e(H.x,H.z),J=(b()?18:14.6)*Ue.camK(),X=3.6,ne=[0,.9,0],T=b()?54:46}break}return{P:H,gy:B,a:z,d:J,h:X,l:ne,fov:T}}function M(A){let I=n.cars[h.i],V=t.pos(i+(b()?34:31),6.5),C=Math.max(e(V.x,V.z),r[a])+2.5;p.set(V.x,C,V.z),m.set(I.x,e(I.x,I.z)+1.7+(I.fin>0?.4:1.2),I.z);let D=p.distanceTo(m);return lu(Math.atan((b()?9:7)/Math.max(8,D))*2*57.3,17,b()?62:48)}function S(A){let I=n.state,V=n.camera;if(n.camCut=0,I.mode==="title")return h.i=-1,f.classList.remove("on"),h.ph=0,R(A);let C=v();if(!C)return;let D=!1;if(h.i<0||n.snap||h.i>=n.cars.length)_(C,!0),D=!0,n.snap=0,h.ph=0,f.classList.contains("st")||f.classList.remove("on");else if(h.ph===1)h.ft+=A,h.ft>.3&&(_(C,!0),D=!0,h.ph=2,h.ft=0);else if(C.i!==h.i||C.k!==h.k){let z=n.cars[C.i],J=C.i!==h.i?Math.hypot(z.x-n.cars[h.i].x,z.z-n.cars[h.i].z):0;h.hold=(h.hold||0)+A,C.k==="gate"&&I.mode==="end"&&n.cars[C.i].fin>=1&&h.k==="gate"||(C.k==="tow"||C.k==="gate"||h.k==="gate"||J>34||h.k==="tow"&&C.i!==h.i?(h.ph=1,h.ft=0,g.textContent=C.i!==h.i&&(I.teams[C.i]||{}).name||"",g.style.setProperty("--c",(I.teams[C.i]||{}).col||"#fff"),f.classList.add("on")):_(C,!1))}h.ph===2&&(h.ft+=A,h.ft>.12&&(f.classList.remove("on"),h.ph=0)),n.camCut=D;let H=n.cars[h.i];if(h.t+=A,h.k==="rest"&&Math.hypot(H.x-h.rx,H.z-h.rz)>2.5&&_(C,!1),h.k==="gate"){let z=M(A);D&&(h.gl=m.clone(),h.fov=z),h.gl=h.gl||m.clone(),h.gl.lerp(m,Ni(5,A)),h.fov+=(z-h.fov)*Ni(1.6,A),n.camPos.copy(p),n.camLook.copy(h.gl)}else{let z=E(A),J=h.snap?1:0,X=Math.min(1,h.t/.9),ne=J||Ni(h.k==="chase"?2.6:2,A)*X,T=dl(z.a-h.a),B=1.05*A*X;if(h.a+=J?T:lu(T*Ni(2.2,A),-B,B),h.d+=(z.d-h.d)*ne,h.h+=(z.h-h.h)*ne,h.fov+=(z.fov-h.fov)*ne,J?h.L.set(...z.l):(h.L.x+=(z.l[0]-h.L.x)*ne,h.L.y+=(z.l[1]-h.L.y)*ne,h.L.z+=(z.l[2]-h.L.z)*ne),h.y==null||J)h.y=z.gy,h.P.copy(z.P);else{h.y+=(z.gy-h.y)*Ni(3.2,A);let U=h.P.distanceTo(z.P)>3?Ni(2.4,A):1;h.sw=h.sw||U<1,h.sw?(h.P.lerp(z.P,Ni(3,A)+.02),h.P.distanceTo(z.P)<.35&&(h.sw=!1)):h.P.copy(z.P)}let Y=h.P.x,O=h.P.z;p.set(Y+Math.cos(h.a)*h.d,h.y+h.h,O-Math.sin(h.a)*h.d);let te=Math.max(0,e(p.x,p.z)+1.5-p.y);for(let U=.25;U<.95;U+=.14){let F=e(Y+(p.x-Y)*U,O+(p.z-O)*U)+.55-(h.y+1+(p.y-h.y-1)*U);F>0&&(te=Math.max(te,F/U))}te=Math.min(te,9),h.up=J?te:h.up+(te-h.up)*Ni(te>h.up?3.4:1.1,A),p.y+=h.up;let ie=e(p.x,p.z)+.9;p.y<ie&&(p.y=ie),m.set(Y+h.L.x,h.y+h.L.y,O+h.L.z),n.camPos.copy(p),n.camLook.copy(m),h.snap=0}V.position.copy(n.camPos),V.lookAt(n.camLook),w()}function w(){let A=n.W,I=n.H,V=n.camera;Math.abs(V.fov-h.fov)>.02&&(V.fov=h.fov,V.updateProjectionMatrix()),h.k==="gate"?A>860&&A/I>1?V.setViewOffset(A,I,A*.08,I*.03,A,I):V.view&&V.view.enabled&&V.clearViewOffset():u(A,I)?V.setViewOffset(A,I,A*.22,0,A,I):V.setViewOffset(A,I,A>860?A*.08:0,I*(A>860?.1:.07),A,I)}function R(A){let I=n.camera;I.fov!==48&&(I.fov=48,I.updateProjectionMatrix()),h.fov=48;let V=s[a],C=Math.sin(n.t*.05)*.3+.35,D=I.aspect<.8?62:44;m.set(o.x,r[a]+3.5,o.z),p.set(o.x+(-V.x*Math.cos(C)-V.z*Math.sin(C))*D,m.y+7,o.z+(-V.z*Math.cos(C)+V.x*Math.sin(C))*D);let H=e(p.x,p.z)+3;p.y<H&&(p.y=H);let z=n.W,J=n.H;u(z,J)?I.setViewOffset(z,J,z*.27,0,z,J):z>860?I.setViewOffset(z,J,z*.2,0,z,J):I.clearViewOffset();let X=n.snap||!h.ti?1:Ni(.6,A);h.ti=1,n.snap=0,n.camPos.lerp(p,X),n.camLook.lerp(m,X),I.position.copy(n.camPos),I.lookAt(n.camLook)}return{C:h,step:S,storm:A=>{f.classList.toggle("st",A),A&&(g.textContent=""),(A||h.ph!==1)&&f.classList.toggle("on",A)},on:A=>!!n.free||h.i===A&&h.ph!==1&&(!(n.drive.scene()&&n.drive.scene().k==="tow")||h.k==="tow"),leave:()=>{h.i=-1},hide:()=>{f.classList.remove("on"),h.ph=0,h.i=-1},inView:(A,I)=>(d.set(A,e(A,I)+1,I).project(n.camera),d.z<1&&Math.abs(d.x)<1.12&&Math.abs(d.y)<1.2)}}var ml=n=>String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),_d=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),za=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t&&t.appendChild(i),i},gl=(n,e,t)=>n+(e-n)*t,Rn=(n,e,t)=>Math.min(t,Math.max(e,n)),Ha=150,mi=70,Ui=Ha*2,Tr=Math.PI*mi,$n=2*(Ui+Tr),$s=9.2,ki=212;function gi(n,e,t){n=(n%$n+$n)%$n;let i,s,r,a;if(n<Ui)i=Ha-n,s=mi,r=-1,a=0;else if(n<Ui+Tr){let o=(n-Ui)/mi;i=-Ha-mi*Math.sin(o),s=mi*Math.cos(o),r=-Math.cos(o),a=-Math.sin(o)}else if(n<2*Ui+Tr)i=-Ha+n-Ui-Tr,s=-mi,r=1,a=0;else{let o=(n-2*Ui-Tr)/mi;i=Ha+mi*Math.sin(o),s=-mi*Math.cos(o),r=Math.cos(o),a=Math.sin(o)}return t=t||{},t.tx=r,t.tz=a,t.nx=a,t.nz=-r,t.x=i+t.nx*e,t.z=s+t.nz*e,t.yaw=Math.atan2(-a,r),t}var Sd=(n,e)=>Math.hypot(Math.max(Math.abs(n)-Ha,0),e)-mi,rS=1200,aS=-700;function Ba(n,e){let t=Sd(n,e);return t>24?ft(24,150,t)*Math.max(-1,il(n+rS,e+aS)*.9+9)+ft(24,40,t)*Wt(n*.05,e*.05,2)*.8:t<-15?ft(-15,-34,t)*(Wt(n*.03+4,e*.03,3)*3.4-.6):0}var Rr=(n,e)=>{let t=new Tt(n);return t.colorSpace=xt,t.anisotropy=8,e&&(t.wrapS=t.wrapT=Hn),t};function oS(){return Rr(_t(512,1024,(n,e,t)=>{n.fillStyle="#c99c66",n.fillRect(0,0,e,t);for(let s=0;s<260;s++){let r=Math.random()*e;n.fillStyle=Math.random()<.5?"rgba(120,78,40,.07)":"rgba(255,232,190,.09)",n.fillRect(r,0,1+Math.random()*7,t)}for(let s=0;s<1500;s++){let r=e*(.06+Math.random()*.88),a=Math.random()*t,o=1.8+Math.random()*1.6;n.fillStyle="rgba(96,60,30,"+(.08+Math.random()*.16)+")",n.beginPath(),n.ellipse(r,a,o,o*1.35,0,0,7),n.fill(),n.fillStyle="rgba(255,236,200,.16)",n.beginPath(),n.ellipse(r+1.5,a-o*1.4,o*.8,1.6,0,0,7),n.fill()}let i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"rgba(255,238,205,.4)"),i.addColorStop(.07,"rgba(255,238,205,0)"),i.addColorStop(.93,"rgba(255,238,205,0)"),i.addColorStop(1,"rgba(255,238,205,.4)"),n.fillStyle=i,n.fillRect(0,0,e,t)}),1)}function lS(){return Rr(_t(256,512,(n,e,t)=>{n.clearRect(0,0,e,t);let i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"rgba(150,105,60,0)"),i.addColorStop(.12,"rgba(158,112,66,.75)"),i.addColorStop(.88,"rgba(158,112,66,.75)"),i.addColorStop(1,"rgba(150,105,60,0)"),n.fillStyle=i,n.fillRect(0,0,e,t),[.26,.4,.6,.74].forEach(s=>{for(let r=0;r<t;r+=8)n.fillStyle="rgba(84,54,28,"+(.2+Math.random()*.16)+")",n.fillRect(e*s-9+r/8%2*2,r,18,5)})}),1)}function cS(){return Rr(_t(2048,160,(n,e,t)=>{let i=[["#8c1f24","\u0633\u0628\u0627\u0642 \u0627\u0644\u0647\u062C\u0646"],["#1b1a4b","\u0627\u0644\u0645\u064A\u062F\u0627\u0646"],["#1f6e55","\u0633\u0628\u0627\u0642 \u0627\u0644\u0647\u062C\u0646"],["#c8432b","\u0628\u0627\u0644\u062A\u0648\u0641\u064A\u0642"]],s=e/4;i.forEach(([r,a],o)=>{n.fillStyle=r,n.fillRect(o*s,0,s,t),n.fillStyle="#fff6e4",n.font='400 74px Lalezar,"Readex Pro",Tahoma,sans-serif',n.textAlign="center",n.textBaseline="middle",n.direction="rtl",n.fillText(a,o*s+s/2,t/2+7),[22,s-92].forEach(l=>{n.save(),n.translate(o*s+l,26),on(n,0,0,70,t-52),n.restore()})}),n.fillStyle="#f2a93b",n.fillRect(0,0,e,7),n.fillRect(0,t-7,e,7)}),1)}var hS=()=>Rr(_t(64,128,(n,e,t)=>{n.fillStyle="#7a5a36",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=10)n.fillStyle="rgba(50,32,15,.55)",n.fillRect(0,i,e,3),n.fillStyle="rgba(160,120,70,.35)",n.fillRect(0,i+4,e,2)}),1),uS=()=>Rr(_t(256,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#4f6b22",n.lineWidth=4,n.beginPath(),n.moveTo(0,t/2),n.lineTo(e,t/2),n.stroke();for(let i=6;i<e-6;i+=5){let s=(t/2-2)*Math.sin(Math.PI*Math.min(1,i/e*1.15));n.strokeStyle="rgb("+(54+Math.random()*34|0)+","+(92+Math.random()*50|0)+","+(28+Math.random()*15|0)+")",n.lineWidth=2.4,n.beginPath(),n.moveTo(i,t/2),n.lineTo(i+9,t/2-s),n.moveTo(i,t/2),n.lineTo(i+9,t/2+s),n.stroke()}})),P=null,Ft=(n,e,t)=>{let i=new _e(n,e);return i.castShadow=t!==!1,i.receiveShadow=!0,i};function Ar(n,e,t,i,s,r,a,o,l){let c=[],u=[],h=[],d={};o=o||520,l=l||1,r=r||0,a=a??$n;for(let g=0;g<=o;g++){let b=r+(a-r)*g/o;for(let p=0;p<=l;p++){let m=p/l;gi(b,gl(n,e,m),d),c.push(d.x,gl(t,i,m),d.z),u.push(m,b/s)}if(g<o)for(let p=0;p<l;p++){let m=g*(l+1)+p,x=m+l+1;t===i?h.push(m,x,m+1,x,x+1,m+1):h.push(m,m+1,x,x,m+1,x+1)}}let f=new ht;return f.setAttribute("position",new Je(c,3)),f.setAttribute("uv",new Je(u,2)),f.setIndex(h),f.computeVertexNormals(),f}function Md(n,e,t,i){return Kt([Ar(n-t,n+t,e+i,e+i,4,0,$n,360),Ar(n+t,n+t,e+i,e-i,4,0,$n,360),Ar(n-t,n-t,e-i,e+i,4,0,$n,360)])}function ka(n,e,t,i){let s=new Ti(n,e,t.length),r=new Qe,a=new dn,o=new Gn,l=new G,c=new G;return t.forEach((u,h)=>{o.set(u.rx||0,u.ry||0,u.rz||0,"YXZ"),a.setFromEuler(o),c.setScalar(u.s||1),u.sy&&(c.y=u.sy),r.compose(l.set(u.x,u.y||0,u.z),a,c),s.setMatrixAt(h,r),u.c&&s.setColorAt(h,new Ne(u.c))}),s.castShadow=i!==!1,s.receiveShadow=!0,s.frustumCulled=!1,P.scene.add(s),s}function dg(n){let e=new Se(Object.assign({roughness:.85,side:Pt},n));return e.onBeforeCompile=t=>{t.uniforms.uT=P.uT,t.vertexShader=`uniform float uT;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float wk=uv.x;
#ifdef USE_INSTANCING
float wp=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4;
#else
float wp=0.;
#endif
transformed.z+=sin(uT*6.-wk*7.+wp)*.16*wk;transformed.y-=wk*wk*.08;`)},e}function fS(n){let i=new vt(1700,1700,300,300);i.rotateX(-Math.PI/2);let s=i.attributes.position,r=i.attributes.uv,a=U=>U*(.32+.68*U*U);for(let U=0;U<s.count;U++){let F=a(s.getX(U)/1700*2)*1700/2,j=a(s.getZ(U)/1700*2)*1700/2;s.setXYZ(U,F,Ba(F,j)-.05,j),r.setXY(U,F/1700,j/1700)}i.computeVertexNormals();let o=i.attributes.normal,l=new Float32Array(s.count*3),c=new Ne(13337160),u=new Ne(15116134),h=new Ne(10640431),d=new Ne(13606242),f=new Ne;for(let U=0;U<s.count;U++){let F=s.getX(U),j=s.getY(U),Q=s.getZ(U),se=Sd(F,Q);f.copy(c).lerp(u,ft(-2,20,j)*.7).lerp(h,ft(.985,.9,o.getY(U))*.55).lerp(d,ft(46,16,Math.abs(se))*.8),f.multiplyScalar(.93+Wt(F*.05,Q*.05,2)*.14),l.set([f.r,f.g,f.b],U*3)}i.setAttribute("color",new rt(l,3));let g=La();g.repeat.set(620,620);let b=new Se({vertexColors:!0,roughness:.97,normalMap:g,normalScale:new ye(.5,.5),envMapIntensity:.45});P.SU={uT:P.uT,uWind:{value:1},uGl:{value:.6}},jh(b,P.SU);let p=Ft(i,b,!1);n.add(p);let m=U=>({polygonOffset:!0,polygonOffsetFactor:-U,polygonOffsetUnits:-U}),x=oS(),y=new Se(Object.assign({map:x,roughness:1,envMapIntensity:.4},m(2))),v=Ft(Ar(-$s,$s,.01,.01,18.4,0,$n,520,4),y,!1);n.add(v);let _=Ft(Ar(11,17.5,.01,.01,8),new Se(Object.assign({map:lS(),roughness:1,transparent:!0,depthWrite:!1,envMapIntensity:.4},m(3))),!1);n.add(_);let E=new Se({color:16118506,roughness:.5}),M=-$s-.35,S=$s+.35,w=new Se({color:16118506,roughness:.5,side:Pt});[Ft(Md(M,1.18,.045,.045),w),Ft(Md(S,1.12,.045,.045),w),Ft(Md(S,.62,.035,.035),w)].forEach(U=>n.add(U));let R=[];for(let U=0;U<$n;U+=4)[M,S].forEach(F=>{let j=gi(U,F);R.push({x:j.x,z:j.z,y:.58,ry:j.yaw})});ka(new Lt(.09,1.16,.09),E,R);let A=cS(),I=Ar(M+.06,M+.06,1.08,.16,24,0,$n,520),V=I.attributes.uv;for(let U=0;U<V.count;U++)V.setXY(U,-V.getY(U),1-V.getX(U));n.add(Ft(I,new Se({map:A,roughness:.8,side:Jt})));{let U=Ar(M-.05,M-.05,1.08,.16,24,0,$n,520),F=U.attributes.uv,j=U.index.array;for(let Q=0;Q<F.count;Q++)F.setXY(Q,F.getY(Q),1-F.getX(Q));for(let Q=0;Q<j.length;Q+=3){let se=j[Q];j[Q]=j[Q+1],j[Q+1]=se}U.computeVertexNormals(),n.add(Ft(U,new Se({map:A,roughness:.8,side:Jt})))}let C=Rr(_t(64,512,(U,F,j)=>{for(let Q=0;Q<32;Q++)for(let se=0;se<4;se++)U.fillStyle=(se+Q)%2?"#15151c":"#fdfaf2",U.fillRect(se*16,Q*16,16,16)})),D=gi(ki,0),H=Ft(new vt(1.3,$s*2).rotateX(-Math.PI/2),new Se(Object.assign({map:C,roughness:.9},m(5))),!1);H.position.set(D.x+.65,.02,D.z),n.add(H);let z=new nt;z.position.set(D.x,0,D.z),n.add(z);let J=new Se({color:14475235,metalness:.6,roughness:.4});[-1,1].forEach(U=>{[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]].forEach(([j,Q])=>{let se=Ft(new at(.045,.045,7.6,6),J);se.position.set(j,3.8,U*10.4+Q),z.add(se)});for(let j=0;j<9;j++){let Q=Ft(new at(.025,.025,.98,5),J);Q.position.set(j%2?.25:-.25,.5+j*.82,U*10.4),Q.rotation.x=j%2?.6:-.6,z.add(Q)}let F=Ft(new Lt(1.1,.35,1.1),new Se({color:1776203,roughness:.8}));F.position.set(0,.17,U*10.4),z.add(F)});let X=new Se({color:13619151,map:Fa("\u062E\u0637 \u0627\u0644\u0646\u0647\u0627\u064A\u0629","#b5331d",2048,192,118),roughness:.8}),ne=Ft(new Lt(.3,1.7,21.6),[X,X,J,J,J,J]);ne.position.y=6.7,z.add(ne),P.gate=z;let T=[13124395,1776203,15903035,2062957,8006284,16049871],B=[],Y=[],O=(U,F,j,Q)=>{let se=gi(U,F),oe=Ba(se.x,se.z);B.push({x:se.x,z:se.z,y:oe+Q/2,sy:Q}),Y.push({x:se.x,z:se.z,y:oe+Q-1.75,ry:-Math.atan2(Mt[1],Mt[0])+.2,c:T[j%6]})},te=0;for(let U=8;U<$n;U+=13)O(U,-14.5,te++,6.2),(U<Ui&&Math.abs(U-ki)>50||U>Ui+Tr&&U<Ui*2+Tr)&&O(U+6,22,te+2,6.2);ka(new at(.035,.05,1,6),E,B);let ie=new vt(1.15,3.4,10,6);ie.translate(.6,0,0),ka(ie,dg({}),Y);{let U=new nt;U.position.set(D.x,0,mi+27),n.add(U);let F=new Se({color:15327180,roughness:.9}),j=[13124395,16049871,1776203].map(ce=>new Se({color:ce,roughness:.85})),Q=78;for(let ce=0;ce<7;ce++){let ve=Ft(new Lt(Q,.55*(ce+1)+.4,1.5),F);ve.position.set(0,(.55*(ce+1)+.4)/2,ce*1.5),U.add(ve);for(let fe=0;fe<6;fe++){let ke=Ft(new Lt(Q/6-1.3,.12,.55),j[(ce+fe)%3]);ke.position.set(-Q/2+(fe+.5)*Q/6,.55*(ce+1)+.47,ce*1.5+.2),U.add(ke)}}let se=new vt(Q+3,13,78,12),oe=se.attributes.position;for(let ce=0;ce<oe.count;ce++){let ve=oe.getX(ce),fe=oe.getY(ce);oe.setZ(ce,7.6+Math.pow(Math.abs(Math.cos(ve/(Q+3)*Math.PI*6)),3)*2.2*(1-Math.pow(Math.abs(fe)/6.5,2))-Math.abs(fe)*.05)}se.computeVertexNormals(),se.rotateX(-Math.PI/2);let pe=Ft(se,new Se({color:16447212,roughness:.9,side:Pt}));pe.position.z=4.6,U.add(pe);let $=Rr(_t(1024,64,(ce,ve,fe)=>on(ce,0,0,ve,fe)),1);$.repeat.set(6,1);let ue=Ft(new vt(Q+3,.8),new Se({map:$,roughness:.9,side:Pt}));ue.position.set(0,7.2,-1.9),U.add(ue);for(let ce=0;ce<=6;ce++)[-1.8,11].forEach(ve=>{let fe=Ft(new at(.09,.11,7.6,8),J);fe.position.set(-Q/2+ce*Q/6,3.8,ve),U.add(fe)})}{let U=[];for(let F=4;F<$n;F+=15){if(Ge(F,5)<.2)continue;let j=gi(F+Ge(F,1)*6,-21-Ge(F,2)*8);U.push(j)}for(let F=Ui;F<$n;F+=21)Ge(F,7)<.35||U.push(gi(F,30+Ge(F,3)*12));[[-60,0],[-52,8],[-70,6],[40,-5],[52,6],[120,2],[-130,-8],[-138,6]].forEach(F=>U.push({x:F[0],z:F[1]})),[0,1].forEach(F=>{let j=6.4+F*1.7,Q=F?.9:-.5,se=U.filter((Me,je)=>je%2===F).map((Me,je)=>({x:Me.x,z:Me.z,y:Ba(Me.x,Me.z)-.15,ry:Ge(je,9+F)*6.28,s:.85+Ge(je,4+F)*.4})),oe=new ri([[0,0],[Q*.3,j*.35],[Q*.7,j*.7],[Q,j]].map(Me=>new G(Me[0],Me[1],0))),pe=new Us(oe,10,1,8),$=pe.attributes.position,ue=new G,ce=new G;for(let Me=0;Me<$.count;Me++){let je=Math.floor(Me/9)/10;oe.getPointAt(je,ue),ce.fromBufferAttribute($,Me).sub(ue).multiplyScalar(.3-.13*je).add(ue),$.setXYZ(Me,ce.x,ce.y,ce.z)}pe.computeVertexNormals();let ve=hS();ve.repeat.set(8,1),ve.rotation=Math.PI/2,ka(pe,new Se({map:ve,roughness:.95}),se);let fe=[];for(let Me=0;Me<20;Me++){let je=3.2+Ge(Me,F)*.9,tt=new vt(je,.95,7,2);tt.translate(je/2,0,0),tt.rotateX(-Math.PI/2);let mt=tt.attributes.position;for(let Z=0;Z<mt.count;Z++){let qt=mt.getX(Z);mt.setY(Z,-qt*qt*(.085+Ge(Me,9)*.05)-Math.abs(mt.getZ(Z))*.45)}tt.applyMatrix4(new Qe().makeRotationFromEuler(new Gn((Ge(Me,40)-.5)*.9,Me*2.4,(Me<7?.95:Me<14?.5:0)+Ge(Me,30)*.3,"YXZ"))),tt.translate(Q,j,0),fe.push(tt)}let ke=Kt(fe);ke.computeVertexNormals(),ka(ke,new Se({map:P.leaf=P.leaf||uS(),alphaTest:.42,side:Pt,roughness:.85}),se)})}{let U=new Se({color:2761504,roughness:1,side:Pt}),F=new Se({map:sl(2),roughness:1,side:Pt}),j=new Se({color:7031338,roughness:.9});[[-20,12,.2],[4,16,-.1],[26,10,.1],[-96,14,.3],[84,14,-.2],[-10,-16,3.2],[60,-14,3]].forEach(([Q,se,oe])=>{let pe=new nt;pe.position.set(Q,Ba(Q,se)-.1,se),pe.rotation.y=oe,pe.scale.setScalar(1.25),n.add(pe);let $=9,ue=new vt($+.6,5.4,30,10),ce=ue.attributes.position;for(let fe=0;fe<ce.count;fe++){let ke=Math.abs(ce.getY(fe)/2.7);ce.setZ(fe,1.9+(1-Math.pow(ke,1.4))*(.8+Math.abs(Math.cos(ce.getX(fe)/$*Math.PI*3))*.5))}ue.computeVertexNormals(),ue.rotateX(-Math.PI/2),pe.add(Ft(ue,U));let ve=Ft(new vt($,1.95),F);ve.position.set(0,.97,-2.5),pe.add(ve),[-1,1].forEach(fe=>{let ke=Ft(new vt(5,1.95).rotateY(Math.PI/2),F);ke.position.set(fe*$/2,.97,0),pe.add(ke)});for(let fe=0;fe<=3;fe++){let ke=Ft(new at(.05,.06,1.95,6),j);ke.position.set(-$/2+fe*$/3,.97,2.6),pe.add(ke)}})}{let U=[];for(let j=0;U.length<260&&j<3e3;j++){let Q=(Ge(j,41)-.5)*700,se=(Ge(j,42)-.5)*460,oe=Sd(Q,se);oe>-17&&oe<25||U.push({x:Q,z:se,y:Ba(Q,se)-.05,s:.6+Ge(j,43)*1.3,ry:Ge(j,44)*6})}ka(D0(16,.7,1),new Se({color:10129228,roughness:1}),U,!1);let F=new Se({color:11893066,roughness:1,envMapIntensity:.25});for(let j=0;j<12;j++){let Q=j/12*6.283+Ge(j,31)*.3,se=740+Ge(j,37)*90,oe=40+Ge(j,39)*80,pe=bg(12),$=pe.attributes.position;for(let ce=0;ce<$.count;ce++){let ve=$.getX(ce),fe=$.getY(ce),ke=$.getZ(ce),Me=.75+Wt(ve*2+j,ke*2,4)*.6;$.setXYZ(ce,ve*Me,Math.max(-.2,fe)*Me*(.55+Ge(j,1)*.5),ke*Me)}pe.computeVertexNormals();let ue=new _e(pe,F);ue.scale.set(oe*(1.4+Ge(j,4)),oe,oe),ue.position.set(Math.cos(Q)*se,-8,Math.sin(Q)*se),n.add(ue)}}}function dS(n,e){let t=new ht,i=new Float32Array(e*3),s=new Float32Array(e*2);t.setAttribute("position",new rt(i,3)),t.setAttribute("sa",new rt(s,2));let r=new Tt(_t(128,128,u=>{for(let h=0;h<26;h++){let d=64+(Math.random()-.5)*58,f=64+(Math.random()-.5)*58,g=16+Math.random()*22,b=u.createRadialGradient(d,f,0,d,f,g);b.addColorStop(0,"rgba(255,255,255,.2)"),b.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=b,u.fillRect(0,0,128,128)}})),a=new Qt({transparent:!0,depthWrite:!1,uniforms:{map:{value:r},k:{value:900},c0:{value:new Ne(14928806)}},vertexShader:"attribute vec2 sa;varying float va;varying float vr;uniform float k;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);va=sa.y*smoothstep(1.2,5.,-mv.z);vr=position.x*3.1+position.z;gl_PointSize=min(420.,sa.x*k/-mv.z);gl_Position=projectionMatrix*mv;vec4 q=projectionMatrix*vec4(mv.xyz*(1.-min(.45,sa.x*.6/-mv.z)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:`uniform sampler2D map;uniform vec3 c0;varying float va;varying float vr;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(c0*(1.05-.22*gl_PointCoord.y),t.a*va);
#include <colorspace_fragment>
}`}),o=new Ls(t,a);o.frustumCulled=!1,o.renderOrder=5,n.add(o);let l=Array.from({length:e},()=>({l:0,m:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:1,a:0})),c=0;return{m:a,emit(u,h,d,f,g,b,p,m,x){let y=l[c=(c+1)%e];Object.assign(y,{x:u,y:h,z:d,vx:f+(Math.random()-.5)*.8,vy:g,vz:b+(Math.random()-.5)*.8,s:p*(.7+Math.random()*.6),a:m,l:x,m:x})},step(u){let h=Math.exp(-u*1.7);for(let d=0;d<e;d++){let f=l[d];if(f.l>0){f.l-=u,f.vx=f.vx*h+Mt[0]*.9*u,f.vz=f.vz*h+Mt[1]*.9*u,f.vy*=h,f.x+=f.vx*u,f.y+=f.vy*u,f.z+=f.vz*u;let g=1-f.l/f.m;s[d*2]=f.s*(.5+g*2.1),s[d*2+1]=f.a*Math.min(1,g*9)*(1-g)*(1-g*.4)}else s[d*2+1]=0;i[d*3]=f.x,i[d*3+1]=f.y,i[d*3+2]=f.z}t.attributes.position.needsUpdate=t.attributes.sa.needsUpdate=!0}}}var pS=()=>Math.min(innerWidth,innerHeight)<560;function mS(n){if(P)return P.host!==n&&(n.appendChild(P.renderer.domElement),n.appendChild(P.labels),P.host=n),P.paused=!1,P;let e=new Vs({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.outputColorSpace=xt,e.toneMapping=ms,e.toneMappingExposure=.57,e.shadowMap.enabled=!0,e.shadowMap.type=ps,n.appendChild(e.domElement);let t=za("div","nj3l",n),i=new Yn,s=new sn(40,1,.3,5e3);P={host:n,renderer:e,labels:t,scene:i,camera:s,uT:{value:0},cs:[],cars:[],state:null,t:0,last:performance.now(),paused:!1,X:0,v:9,ts:1,order:[],topT:0,topY:0,brd:0,shot:null,cam:new G,look:new G,fin:null,stormT:0,lite:pS()};let r=new bs;r.scale.setScalar(4500),i.add(r);let a=r.material.uniforms;a.turbidity.value=1.8,a.rayleigh.value=1.9,a.mieCoefficient.value=.003,a.mieDirectionalG.value=.86;let o=new G().setFromSphericalCoords(1,Xi.degToRad(63),Xi.degToRad(318));a.sunPosition.value.copy(o),i.add(new Gi(11128051,12090444,1.5));let l=new mr(16768948,6.2);l.castShadow=!0,l.shadow.mapSize.setScalar(P.lite?1536:2048),Object.assign(l.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:260}),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,i.add(l,l.target),P.sun=l,P.sunDir=o,i.fog=new cr(14927004,.0017),P.fogC=i.fog.color.clone();let c=new Ji(e),u=new Yn,h=new bs;h.scale.setScalar(1e3),Object.keys(a).forEach(b=>{h.material.uniforms[b]&&(h.material.uniforms[b].value=a[b].value)}),u.add(h),i.environment=c.fromScene(u,0).texture,i.environmentIntensity=.13,fS(i),P.dust=dS(i,P.lite?500:1200),P.conf=[16731469,16765773,4449244,8115034,16747050].map(b=>bi(i,120,240,b,1)),P.spark=bi(i,240,300,16765773,1);let d=new _e(new vt(.05,4.2),new rn({color:16722458,transparent:!0,opacity:.85,depthTest:!1}));{let b=gi(ki,$s);d.position.set(b.x,2.1,b.z)}d.renderOrder=9,d.visible=!1,i.add(d),P.pl=d,P.photo=za("div","hjph",t),P.wipe=za("div","hjw",t),P.hud=Yh(".rhh",t),P.skip=za("div","hjsk",t),P.skip.textContent="\u0627\u0636\u063A\u0637 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u0644\u062A\u062E\u0637\u064A",new ResizeObserver(()=>fg()).observe(n),fg(),n.addEventListener("pointerdown",()=>{try{Js()}catch{}P.fin&&!P.fin.done&&P.fin.t>.8&&xl()});let g=()=>{if(requestAnimationFrame(g),P.paused||document.hidden){P.last=performance.now();return}let b=performance.now(),p=Math.min(.1,(b-P.last)/1e3);P.last=b,!P.hold&&(gg(p),P.t>4&&(P.fa=(P.fa||.02)*.97+p*.03,P.fw=(P.fw||0)+p,P.fa>.042&&P.fw>4&&(P.fq||0)<3&&(P.fw=0,P.fq=(P.fq||0)+1,P.fq===3?P.sun.castShadow=!1:e.setPixelRatio(Math.min(e.getPixelRatio(),P.fq===1?1:.75)))))};return g(),P}function fg(){if(!P)return;let n=P.host.clientWidth||innerWidth,e=P.host.clientHeight||innerHeight;P.renderer.setSize(n,e,!1),P.renderer.domElement.style.width=P.renderer.domElement.style.height="100%",P.camera.aspect=n/e,P.camera.updateProjectionMatrix()}var bl=2.7,Ed=(n,e)=>(n-(e-1)/2)*Math.min(1.95,15/Math.max(1,e-1));function gS(){let n=P.state,e=n.teams,t=e.length,i=n.mode==="race";for(;P.cs.length>t;){let s=P.cs.pop();P.scene.remove(s.obj),s.lab.remove(),s.pop&&s.pop.d.remove()}e.forEach((s,r)=>{let a=P.cs[r];if(!a||a.col!==s.col){a&&(P.scene.remove(a.obj),a.lab.remove(),a.pop&&a.pop.d.remove());let o=q0(s.col,r+1,r,P.lite);P.scene.add(o),a=P.cs[r]={obj:o,col:s.col,off:s.pos*bl,tf:s.pos,rel:0,lane:Ed(r,t),lab:za("div","nj3lab hjl",P.labels),sd:Ge(r,77)*9,s:0,v:9,fxn:s.fx?s.fx.n:0,push:0}}if(i&&s.pos>a.tf+1e-6){a.push=1,P.surge=r;try{yt("ok"),setTimeout(()=>Ys(Math.random()<.5?"grunt":"camel",.4,0,.1),500)}catch{}Ms(s.pos-a.tf>2?"cars":"side",r,4.6),n.sp&&n.sp[s.pos]==="boost"&&(P.spk=r)}(i&&s.pos<a.tf-1.01||n.mode==="title")&&(a.off=s.pos*bl),s.fx&&s.fx.n!==a.fxn&&(a.fxn=s.fx.n,a.fxq=s.fx),a.tf=s.pos,a.gold=!!s.gold,a.inT=s.cut?1:0,a.g=s.g||0,a.l=s.l||0,a.lab.innerHTML='<b style="--c:'+s.col+'"><u></u>'+_d(s.name)+(s.gold?" \u2B50":"")+"</b>",a.labU=a.lab.querySelector("u"),a.lw=0,a.lab.classList.toggle("cur",i&&n.focus===r),a.rk=-1})}function bS(){let n=P.cs.length;P.order.length!==n&&(P.order=P.cs.map((t,i)=>i).sort((t,i)=>P.cs[i].off-P.cs[t].off));let e=!1;for(let t=0;t<n;t++)for(let i=1;i<n;i++){let s=P.order[i-1],r=P.order[i];P.cs[r].s>P.cs[s].s+.3&&(P.order[i-1]=r,P.order[i]=s,e=!0,P.cs[r].up=P.t)}return P.order.forEach((t,i)=>{let s=P.cs[t];s.rk!==i&&(s.rk=i,s.labU&&(s.labU.textContent=ml(i+1)))}),e}var xS=[["\u0627\u0644\u0631\u0627\u0643\u0628 \u0627\u0644\u0622\u0644\u064A","\u0648\u0632\u0646\u0647 \u062E\u0641\u064A\u0641","\u0648\u0627\u0644\u0645\u0636\u0645\u0651\u0631 \u064A\u062A\u062D\u0643\u0645 \u0641\u064A\u0647 \u0645\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0629"],["\u0627\u0644\u0645\u0636\u0645\u0651\u0631","\u0645\u062F\u0631\u0651\u0628 \u0627\u0644\u0645\u0637\u064A\u0629","\u064A\u062F\u0631\u0651\u0628\u0647\u0627 \u0648\u064A\u062C\u0647\u0651\u0632\u0647\u0627 \u0644\u0644\u0633\u0628\u0627\u0642"],["\u0627\u0644\u0634\u0648\u0637","\u0627\u0633\u0645 \u0643\u0644 \u0633\u0628\u0627\u0642","\u0648\u0641\u064A \u0627\u0644\u0645\u0647\u0631\u062C\u0627\u0646 \u0623\u0634\u0648\u0627\u0637 \u0643\u062B\u064A\u0631\u0629"],["\u0627\u0644\u0645\u0633\u0627\u0641\u0629","\u0639\u0644\u0649 \u0642\u062F \u0627\u0644\u0639\u0645\u0631","\u0627\u0644\u0635\u063A\u0627\u0631 \u0634\u0648\u0637\u0647\u0645 \u0623\u0642\u0635\u0631"],["\u0633\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0651\u0631\u064A\u0646","\u062A\u0645\u0634\u064A \u062C\u0646\u0628 \u0627\u0644\u0645\u0636\u0645\u0627\u0631","\u0639\u0634\u0627\u0646 \u064A\u0648\u062C\u0651\u0647\u0648\u0646 \u0627\u0644\u0631\u0627\u0643\u0628 \u0627\u0644\u0622\u0644\u064A"],["\u0627\u0644\u0627\u0646\u062F\u0641\u0627\u0639","\u0643\u064A\u0644\u0648 \u0632\u064A\u0627\u062F\u0629","\u0648\u0627\u0644\u062E\u0637\u0623 \u064A\u0631\u062C\u0651\u0639\u0643\u0645 \u0643\u064A\u0644\u0648"]];function pg(n){P.hud.order(P.order,n,e=>P.t-(P.cs[e].up||-9)<2.2)}function mg(){let n=P.state,e=P.fin&&!P.fin.done?P.fin:null,t=P.order;if(!t.length||n.mode==="title")return;let i=P.cs[t[0]];if(e){let a=e.ph?0:Math.max(0,e.D);P.hud.live({fin:1,order:t,gap:o=>{let l=Math.max(0,i.s-P.cs[o].s);return"+"+ml(l.toFixed(1))+" \u0645"},rem:Math.ceil(a),unit:"\u0645\u062A\u0631",x:P.cs.map(o=>Rn(1-(a+Math.max(0,i.s-o.s))/104,0,1)),sp:e.ph?0:Math.round(i.v*3.6)});return}let s=P.cs.map((a,o)=>n.mode==="end"?n.teams[o].pos:Rn(Math.round(a.off/bl*20)/20,0,n.len)),r=P.cs[n.focus]||i;P.hud.live({order:t,gap:a=>{let o=Math.round(s[t[0]]-s[a]);return o>0?"+"+ml(o)+" \u0643\u064A\u0644\u0648":"\u0628\u0627\u0644\u062A\u0633\u0627\u0648\u064A"},rem:Math.max(0,Math.round(n.len-s[t[0]])),unit:"\u0643\u064A\u0644\u0648",x:s.map(a=>a/n.len),sp:Math.round(r.v*3.6)})}function vS(){let n=P.state,e=P.order[0];if(n.mode!=="race"||e==null)return;let t=n.len-n.teams[e].pos,i=e+"|"+(t<=3&&t>0?"x":"");if(P.nk!=null&&P.nk!==i){let s=n.teams[e].name,r=n.teams[e].col;t<=3&&t>0?P.hud.say("\u0642\u0631\u0651\u0628 \u062E\u0637 \u0627\u0644\u0646\u0647\u0627\u064A\u0629",s,"\u0628\u0627\u0642\u064A "+(t===1?"\u0643\u064A\u0644\u0648 \u0648\u0627\u062D\u062F":t===2?"\u0643\u064A\u0644\u0648\u064A\u0646":ml(t)+" \u0643\u064A\u0644\u0648"),r):P.nk.split("|")[0]!==String(e)&&P.hud.say("\u0627\u0644\u0635\u062F\u0627\u0631\u0629 \u0627\u0644\u062D\u064A\u0646",s,P.order[1]!=null?"\u0642\u062F\u0651\u0627\u0645 "+n.teams[P.order[1]].name:"",r)}P.nk=i}function yS(){if(P.cars.length||P.noCars)return;let n=P.lite?[[19,"#e2d8c0"],[2,"#f2f2ee"]]:[[19,"#e2d8c0"],[2,"#f2f2ee"],[0,"#c9b18a"]];try{n.forEach(([t,i],s)=>{let r=fl(t,i);P.scene.add(r),P.cars.push({o:r,s:null,d:13.2+s%2*1.7,v:9,i:s})})}catch{P.noCars=!0}let e=P.cars[0];if(e){e.cargo=new nt,e.o.add(e.cargo);let t=Ft(new at(.02,.025,2.4,6),new Se({color:16118506}));t.position.set(-2.15,1.9,.72),e.o.add(t);let i=new vt(1.3,.8,12,4);i.translate(.65,0,0),e.flag=Ft(i,dg({color:16777215})),e.flag.position.set(-2.15,2.7,.72),e.flag.rotation.y=Math.PI,e.o.add(e.flag)}P.lite&&addEventListener("njmodels",()=>P.cars.forEach(t=>t.o.traverse(i=>{i.castShadow=!1})))}var ys={};function MS(n,e){if(!ys.jute){let i=(s,r)=>new Se({color:s,roughness:r||.95});Object.assign(ys,{jute:i(12160341),date:i(5909012,.45),rim:i(9397298),spice:[i(12728858),i(15049244),i(10112796)],cloth:[i(1776203),i(13124395),i(15903035),i(2062957)]})}let t=new nt;if(n===0){t.add(Ft(new at(.3,.22,.42,16),ys.jute));let i=Ft(new Ns(.3,.035,8,20).rotateX(Math.PI/2),ys.rim);i.position.y=.21,t.add(i);for(let s=0;s<14;s++){let r=s*2.4,a=Math.sqrt(s/14)*.24,o=Ft(new an(.06,8,6),ys.date);o.scale.set(1.2,.75,.75),o.position.set(Math.cos(r)*a,.24+(.24-a)*.35,Math.sin(r)*a),t.add(o)}}else if(n===1){let i=Ft(new an(.28,16,10),ys.jute);t.add(i);let s=Ft(new at(.24,.2,.16,16),ys.jute);s.position.y=.2,t.add(s);let r=Ft(new Jn(.21,.24,18),ys.spice[e%3]);r.position.y=.37,t.add(r)}else for(let i=0;i<3;i++){let s=Ft(new at(.13,.13,.72,14).rotateX(Math.PI/2),ys.cloth[(i+e)%4]);s.position.set(i===2?0:i?.14:-.14,i===2?.12:-.1,0),t.add(s)}return t}function _S(n){if(!P)return;let e=P.state;P.state=n;let t=e&&e.mode;yS(),t!==n.mode&&(P.order=[],n.mode!=="end"&&wS());let i=e&&e.focus;gS(),n.mode==="race"&&t!=="race"?(P.X=40,P.v=6,P.cs.forEach(s=>{s.off=s.tf*bl}),cu(),Ms("heli",n.focus,5),t&&Td()):n.mode==="race"&&i!==n.focus&&P.surge==null&&Ms("side",n.focus,6),n.mode==="race"&&n.mkt&&!(e&&e.mkt)?Ms("truck",n.focus,60):n.mode==="race"&&e&&e.mkt&&!n.mkt&&(P.shot=null),n.mode==="end"&&t!=="end"&&(t==="race"&&n.win>=0?ES(n.win):(P.fin={t:99,done:1,win:n.win},P.X=ki+30,P.v=1.7,P.cs.forEach((s,r)=>{s.off=r===n.win?0:-4-r*2.2}),cu(),P.shot=null)),n.mode==="title"&&t!=="title"&&(P.X=60,P.cs.forEach((s,r)=>{s.off=-(r*7%P.cs.length)*1.7}),cu(),P.shot=null),pg(!1),mg(),n.mode!=="race"&&(P.nk=null)}var SS=n=>n<=.5?"\u0631\u0627\u0633":n<=1.2?"\u0631\u0642\u0628\u0629":n<=2.2?"\u0646\u0635 \u0637\u0648\u0644":n<=3.6?"\u0637\u0648\u0644 \u0645\u0637\u064A\u0629":ml(Math.round(n/3))+" \u0623\u0637\u0648\u0627\u0644";function ES(n){let e=P.state.teams,t=e.map((a,o)=>o).sort((a,o)=>(o===n)-(a===n)||e[o].pos-e[a].pos),i=t.length,s=0,r=P.fin={t:0,win:n,D:104,gap:[],st:[],ord:t,ph:0,done:0};t.forEach((a,o)=>{if(o){let l=e[t[o-1]].pos-e[a].pos;s+=l<1?.2:Math.min(.42+(l-1)*.6,4.6)}r.gap[a]=s,r.st[a]=o===0?-1.1:o===1?1.2:.5-o*.75,P.cs[a].lane=Ed(i-1-o,i)}),r.g2=i>1?r.gap[t[1]]:0,P.order=t.slice().sort((a,o)=>r.st[o]-r.st[a]),P.surge=null,document.documentElement.classList.add("hjfin"),clearTimeout(P.fto),P.fto=setTimeout(()=>{P&&xl()},6e4),P.X=ki-2.17-r.D,P.v=12.8,wd(),cu(),Td(),Ms("fheli",n,99);try{yt("horn")}catch{}}function wd(){let n=P.fin,e=ft(0,1,1-n.D/104);P.cs.forEach((t,i)=>{let s=gl(n.st[i],-n.gap[i],ft(.25,.97,1-n.D/104));t.off=s+Math.sin(P.t*1.1+t.sd)*.35*(1-e)})}function xl(){let n=P.fin;!n||n.done||(n.done=1,clearTimeout(P.fto),P.ts=1,P.photo.classList.remove("on"),P.skip.classList.remove("on"),P.pl.visible=!1,document.documentElement.classList.remove("hjfin"),n.ph<2&&(P.X=ki+14,n.D=0,wd(),P.v=6,n.ph=2,P.order=n.ord.slice()),P.shot=null)}function wS(){P.fin&&(P.fin.done=1,P.fin=null),clearTimeout(P.fto),P.ts=1,P.photo.classList.remove("on"),P.skip.classList.remove("on"),P.pl.visible=!1,document.documentElement.classList.remove("hjfin"),P.cs.forEach((n,e)=>{n.lane=Ed(e,P.cs.length)})}function Td(){P.wipe.classList.remove("on"),P.wipe.offsetWidth,P.wipe.classList.add("on")}function TS(n){let e=P.fin;e.t+=n;let t=P.cs[e.win];if(!t)return xl();if(e.ph===0){P.skip.classList.toggle("on",e.t>1);let i=e.D;P.ts=i<4.5?.24:1,e.D=Math.max(0,i-P.v*n*P.ts),P.X=ki-2.17-e.D,wd();let s=i>76?"fheli":i>44?"fside":i>15?"ftele":"fline";if(P.shot.k!==s&&Ms(s,e.win,99),e.D<=0){e.ph=1,e.pt=0,P.ts=0,P.pl.visible=!0;let r=e.ord[1];P.photo.innerHTML='<small>\u{1F4F8} \u0635\u0648\u0631\u0629 \u062E\u0637 \u0627\u0644\u0646\u0647\u0627\u064A\u0629</small><b style="--c:'+t.col+'">'+_d(P.state.teams[e.win].name)+"</b>"+(r!=null?"<span>\u0627\u0644\u0641\u0631\u0642 \u0639\u0646 "+_d(P.state.teams[r].name)+": <u>"+SS(e.g2)+"</u></span>":""),P.photo.classList.add("on");try{yt("camera")}catch{}}}else if(e.ph===1){if(e.pt+=n,e.pt>3){e.ph=2,e.pt=0,P.ts=1,P.pl.visible=!1,P.photo.classList.remove("on"),Td(),Ms("hero",e.win,99);try{yt("win")}catch{}}}else e.pt=(e.pt||0)+n,e.pt>1.6&&xl()}function Ms(n,e,t){P.shot={k:n,i:e,t:0,dur:t,sd:Math.random()},P.snap=1}var AS=["side","cars","front","heli","pan","lead","rear","rail"],RS=["side","heli","cars","rail"],CS=["side","lead","heli","cars","front","pan"],PS=n=>!P.cs.some((e,t)=>t!==n&&e.s>P.cs[n].s+.5&&e.s<P.cs[n].s+11.5);function IS(n){let e=P.state,t=P.shot;if(t&&(t.t+=n),P.fin&&!P.fin.done)return;if(e.mode==="end"){(!t||t.k!=="hero")&&Ms("hero",e.win>=0?e.win:0,1e9);return}if(t&&t.t<t.dur&&!(t.k==="pan"&&t.over))return;P.surge!=null&&(P.surge=null);let i=e.mode==="title"?CS:e.q?RS:AS;P.ci=((P.ci==null?-1:P.ci)+1)%i.length;let s=i[P.ci];t&&t.k===s&&(P.ci=(P.ci+1)%i.length,s=i[P.ci]);let r=P.order[0]||0,a=e.mode==="title"||(s==="rail"||s==="front")&&(s==="front"&&!PS(e.focus)||Math.random()<.5)?r:e.focus;Ms(s,a,e.q?11:s==="pan"?9:6.8)}var Nt={},yn=new G,Oa=new G,pl=new G;function DS(n){let e=P.state,t=P.shot,i=P.cs[t&&t.i]||P.cs[0];if(!i||!t)return;let s=P.host.clientWidth,r=P.host.clientHeight,a=s/r<.8,o=P.t,l=t.t,c=xs(s,r),u=i.s,h=i.dn,d=36,f=u,g=14,b=2,p=u,m=h,x=1.45,y=9,v=l/Math.min(t.dur,12),_=.02,E=P.cs[P.order[0]]||i;switch(t.k){case"side":f=u+3.4-v*5,g=26.5,b=3.4,p=u+.4,d=21.5,x=1.3;break;case"cars":f=u-12.5+v*2,g=18.6,b=3.3,p=u+(a?1:4),m=a?3.5:6,x=1,d=42;break;case"lead":f=Math.max(P.hi,u)+15-v*2,g=10.4,b=2.5+v,p=u-2,m=a?3.2:6,x=1,d=38;break;case"front":f=u+9.6-v*1.4,g=Math.max(h+3.4,P.dmax+2.2),b=1.7+v*.5,p=u+.4,d=36,x=1.35;break;case"rear":f=u-7.6+v*1.4,g=h+2.6,b=3.3,p=u+6,m=h-.6,x=1.2,d=46;break;case"heli":{let A=(P.lo+P.hi)/2,I=P.hi-P.lo,V=Rn((I-8)/40,0,1),C=gl(u,A,a?.25:.6);f=C-15-V*9,g=25+V*10,b=15+V*14+v*2,p=C+(a?.6:2),m=0,x=0,d=34}break;case"pan":t.cs==null&&(t.cs=E.s+40,t.cd=12.2),f=t.cs,g=t.cd,b=1.75,p=u+.8,d=Rn(Math.atan(4.1/Math.max(6,Math.abs(u-t.cs)))*2*57.3,15,52),t.over=u-t.cs>22,y=14;break;case"rail":f=u+5.4-v*3,g=-14.5,b=2.7,p=u+.6,d=33,x=1.5;break;case"truck":{let A=P.cars[0];f=(A&&A.s!=null?A.s:u)+3.4,g=20.5,b=2.5,p=(A&&A.s!=null?A.s:u)+1.2,m=10,x=1.25,d=40}break;case"fheli":f=u+26,g=30,b=17-v*3,p=u+1,m=0,x=.5,d=30;break;case"fside":f=u+1.4,g=20,b=2.4,p=u+.4,m=0,d=24;break;case"ftele":f=ki+17,g=5.6,b=1.7,p=u+1,m=h*.55,x=1.5,d=Rn(Math.atan((a?3.4:4.6)/Math.max(8,ki+17-u))*2*57.3,10,40);break;case"fline":f=ki,g=21,b=4.4,p=ki,m=1,x=1.1,d=22,_=0;break;case"hero":{let A=P.fin&&!P.fin.done?.5-l*.12:.55+Math.sin(o*.16)*.9,I=a?12.5:7.4;f=u+Math.cos(A)*I+.4,g=h+Math.sin(A)*I,b=2.1,p=u+.5,x=a?.9:1.35,d=38}break}if(a?d*=t.k==="heli"||t.k==="fheli"?1.5:1.62:c&&(d*=1.12),e.dbg){let A=e.dbg;f=u+A.s,g=h+A.d,b=A.h,p=u+(A.ls||0),m=h,x=A.ly||1.3,d=A.f||36}if(gi(f,g,Nt),Oa.set(Nt.x,0,Nt.z),Oa.y=b+Math.max(0,Ba(Nt.x,Nt.z)),gi(p,m,Nt),pl.set(Nt.x,x,Nt.z),Oa.y+=Math.sin(o*7.3)*_*(t.k==="heli"?.5:1),pl.y+=Math.sin(o*5.1+1)*_,pl.x+=Math.sin(o*3.7)*_,P.snap||P.cam.distanceTo(Oa)>30)P.cam.copy(Oa),P.look.copy(pl),P.fovv=d,P.snap=0;else{let A=1-Math.exp(-n*y);yn.copy(i.dp||yn.set(0,0,0)),t.k!=="pan"&&t.k!=="ftele"&&t.k!=="fline"&&P.cam.add(yn),P.look.add(yn),P.cam.lerp(Oa,A),P.look.lerp(pl,A),P.fovv+=(d-P.fovv)*A}let M=P.camera;M.position.copy(P.cam),M.lookAt(P.look),M.fov=P.fovv,M.updateProjectionMatrix();let S=P.fin&&!P.fin.done,w=t.k==="fline"?a||c?.2:.2+Rn(P.brd/s*.7,0,.17):c?S?0:e.mode==="title"?.27:.22:a?0:S?Rn(P.brd/s*.5,0,.13):e.mode==="title"?.2:e.mode==="end"?0:t.k==="lead"?.03:Rn(P.brd/s*.5+.03,.04,.16),R=S?a?0:.03:c?0:a?e.mode==="end"?.06:e.q?.1:.04:e.mode==="title"||e.mode==="end"?0:e.q?.16:.12;w||R?M.setViewOffset(s,r,s*(e.mode==="end"&&!c&&!a?-.12:w),r*R,s,r):M.view&&M.view.enabled&&M.clearViewOffset(),P.gate.visible=Math.abs(P.cam.x-P.gate.position.x)>1.2||Math.abs(P.cam.z-mi)>13,t.k==="fline"&&(P.gate.visible=!1),P.dust.m.uniforms.k.value=r*P.renderer.getPixelRatio()/(2*Math.tan(M.fov*.00873))}function LS(n,e,t){let i=n.userData.c;if(!i)return;let s=i.v;if(gi(i.s+e,i.dn+(t%2?-.18:.18),Nt),s>4){let a=P.fq>1?1:3;for(let o=0;o<a;o++)P.dust.emit(Nt.x,.12,Nt.z,Nt.tx*s*.28,.5+Math.random()*.7,Nt.tz*s*.28,.85+s*.04,.72,1.1+Math.random()*1.2)}let r=P.camera.position.distanceTo(n.position);if(r<34)try{T0(Rn(1.15-r/34,.06,1)*(P.state.q?.45:1)*Rn(s/9,.3,1))}catch{}}function cu(){P.cars.forEach(n=>{n.s=null})}function gg(n){let e=P.state;if(!e||!P.cs.length)return;P.t+=n;let t=P.t;P.fin&&!P.fin.done&&TS(n);let i=n*P.ts,s=P.fin,r=s&&s.ph<2;P.uT.value+=i;let a=e.mode==="title"?11:e.mode==="end"?s&&s.t<99&&!s.done?7:1.7:e.mkt?7.5:e.q?8.6:P.surge!=null?12.4:10.4;r||(P.v+=(a-P.v)*Math.min(1,i*(e.mode==="end"?.7:.8)),P.X+=P.v*i);let o=P.cs.length;P.cs.forEach((d,f)=>{let g=d.s;if(r)d.js=0;else{let x=d.tf*bl;if(e.mode==="title"&&(x=-(f*7%o)*1.7),e.mode==="end"){let E=s&&s.ord?s.ord.indexOf(f):f===e.win?0:f+1;x=E?-3.4-E*2.3:0}let y=x-d.off,v=y>0?d.push?4.6:3:-2.4,_=Rn(y*1.2,Math.min(v,0),Math.max(v,0));d.rel+=(_-d.rel)*Math.min(1,i*3),Math.abs(y)<.02&&Math.abs(d.rel)<.1&&(d.rel=0),d.off+=d.rel*i,y<.3&&(d.push=0),e.mode==="race"||e.mode==="title"?d.jt=Math.sin(t*.31+d.sd)*.62+Math.sin(t*.17+d.sd*2.3)*.5:d.jt=(d.jt||0)*(1-Math.min(1,i)),d.js=(d.js||0)+((d.jt||0)-(d.js||0))*Math.min(1,i*1.5)}d.s=P.X+d.off+d.js,d.v=r?12.8:Math.max(0,P.v+d.rel),d.inn=(d.inn||0)+((!r&&e.mode==="race"&&d.inT&&(d.push||e.focus===f)?1:0)-(d.inn||0))*Math.min(1,i*.9),d.dn=gl(d.lane,-$s+1.05,d.inn*(d.lane<-$s+2.4?1:0)+0)+Math.sin(t*.4+d.sd*3)*.16,gi(d.s,d.dn,Nt);let b=d.obj,p=b.position.x,m=b.position.z;b.position.set(Nt.x,.01,Nt.z),d.dp=d.dp||new G,Math.abs(d.s-g)<4?d.dp.set(Nt.x-p,0,Nt.z-m):d.dp.set(0,0,0),b.rotation.y=Nt.yaw-Math.sin(t*.4+d.sd*3+1.57)*.01,b.userData.c=d,b.userData.whip=r||e.mode==="race"&&(d.push||d.inn>.5&&d.rel>.4)||e.mode==="title"&&f===P.order[0],b.userData.ring.visible=e.mode==="race"&&e.focus===f&&!e.dbg,$h(b,i,d.v*(1+(Ge(f,3)-.5)*.06),P.uT.value+f,LS),Y0(b);{let x=b.userData,y=x.saf.value,v=e.mode==="end"&&f===e.win&&s&&s.ph!==0&&s.ph!==1;if(x.saf.value=v?Math.min(1,x.saf.value+n*.42):0,v&&!y)try{yt("saffron")}catch{}if(v&&x.saf.value<.95&&Math.random()<i*34){let _=Math.cos(b.rotation.y),E=-Math.sin(b.rotation.y),M=.9+Math.random()*.8;P.conf[4].emit(b.position.x+_*M,1.75+Math.random()*.4,b.position.z+E*M,d.dp.x*20,.2,d.dp.z*20,.9,2,1.1)}}}),P.dmax=Math.max(...P.cs.map(d=>d.dn)),P.lo=Math.min(...P.cs.map(d=>d.s)),P.hi=Math.max(...P.cs.map(d=>d.s));let l=P.cs[e.mode==="end"?Math.max(0,e.win):e.focus]||P.cs[0];P.cars.forEach((d,f)=>{let g=f===0?l.s-(e.mkt?1:r?9:4.6):f===1?Math.min(P.hi,l.s+9)+(r?7:4):P.lo-8.5;f===1&&P.cars[0].s!=null&&Math.abs(g-P.cars[0].s)<6.5&&(g=P.cars[0].s+6.5),f===2&&P.cars[0].s!=null&&g>P.cars[0].s-6.5&&(g=P.cars[0].s-6.5),(d.s==null||Math.abs(g-d.s)>60)&&(d.s=g,d.v=P.v);let b=d.v,p=Rn((g-d.s)*.7,-4.5,5.5);d.v+=(P.v*1+p-d.v)*Math.min(1,i*1.6),r&&(d.v=Math.max(9,d.v)),d.s+=d.v*i,gi(d.s,d.d+Math.sin(t*.35+f*2)*.25,Nt);let m=d.o;m.position.set(Nt.x,.01,Nt.z),m.rotation.y=Nt.yaw;let x=m.userData.body;if(x&&(x.position.y=Math.sin(t*9+f)*.012*Rn(d.v/8,0,1)+Math.sin(t*2.3+f)*.012,x.rotation.z=Rn((d.v-b)/Math.max(i,.004)*.004,-.02,.02),x.rotation.x=Math.sin(t*1.7+f)*.006,(x.userData.gw||[]).forEach(y=>{y.sp.rotation.z-=d.v*i/.37})),d.v>3&&i>0&&Math.random()<i*(P.fq>1?7:16)){let y=Math.random()<.5?-.75:.75;P.dust.emit(Nt.x-Nt.tx*2+Nt.nx*y,.2,Nt.z-Nt.tz*2+Nt.nz*y,Nt.tx*d.v*.3,.5,Nt.tz*d.v*.3,1.5,.62,2.2)}});{let d=P.cars[0];if(d&&d.cargo){let f=l.g+":"+(e.trade?l.l:0);d.ck!==f&&(d.ck=f,d.cargo.clear(),[[-1,.5],[-1.45,-.35],[-1.85,.42]].slice(0,e.trade?l.l:0).forEach((g,b)=>{let p=MS(l.g,b);p.position.set(g[0],1,g[1]),p.scale.setScalar(1.12),d.cargo.add(p)})),d.fc!==l.col&&(d.fc=l.col,d.flag.material.color.set(l.col))}}if(e.mode==="race"&&(P.vt=(P.vt==null?5:P.vt)-n,P.vt<0)){P.vt=9+Math.random()*9;let d=P.cs[Math.floor(Math.random()*P.cs.length)],f=d.obj.position.distanceTo(P.camera.position);try{Ys(Math.random()<.6?"grunt":"camel",.38*(e.q?.4:1)*Math.min(1,14/f),0,Math.min(1,f/70))}catch{}}let c=bS();if(pg(c),c&&e.mode==="race"&&P.surge!=null&&P.order[0]===P.surge&&P.cs[P.surge].up===t)try{yt("horn")}catch{}if(P.spk!=null){let d=P.cs[P.spk],f=d.obj.position;Math.random()<i*20&&P.spark.emit(f.x,1.2,f.z,d.dp.x*30,1.5,d.dp.z*30,3,5,.9),d.push||(P.spk=null)}P.cs.forEach(d=>{if(d.fxq&&!d.push){let f=d.fxq;d.fxq=null,d.pop&&d.pop.d.remove();let g=za("div","nj3fx",P.labels);g.textContent=f.i,d.pop={d:g,t:0},f.k==="storm"&&(P.stormT=5),(f.k==="gold"||f.k==="sell")&&P.spark.emit(d.obj.position.x,3,d.obj.position.z,d.dp.x*50,2.5,d.dp.z*50,4,40,1.2);try{yt({storm:"storm",well:"well",skin:"well",gold:"gold",sell:"gold"}[f.k]||"tick")}catch{}}d.pop&&(d.pop.t+=n)}),P.stormT=Math.max(0,P.stormT-n);let u=Math.min(1,P.stormT/1.5)*Math.min(1,(5-P.stormT)/.8);if(P.scene.fog.density=.0017+.024*u,u>.05)for(let d=0;d<3;d++)P.dust.emit(P.look.x-Mt[0]*14+(Math.random()-.5)*26,Math.random()*4,P.look.z-Mt[1]*14+(Math.random()-.5)*26,Mt[0]*16,.6,Mt[1]*16,3.4,.34,1.4);if(e.mode==="end"&&s&&s.ph!==0&&s.ph!==1&&P.cs[e.win]&&Math.random()<i*7){let d=P.cs[e.win].obj.position;P.conf[Math.random()*5|0].emit(d.x+(Math.random()-.5)*4,5,d.z+(Math.random()-.5)*4,0,3,0,6,22,2.2)}P.dust.step(i),P.conf.forEach(d=>d.step(i)),P.spark.step(i),IS(n),DS(n);try{w0(n,{storm:u,q:e.q?1:0,car:P.cars.length?Rn(1.1-Math.min(...P.cars.map(d=>d.o.position.distanceTo(P.camera.position)))/40,0,1):0,v:P.v*(P.ts||.05)})}catch{}let h=P.look;P.sun.target.position.copy(h),P.sun.position.copy(h).addScaledVector(P.sunDir,110),P.nr||P.renderer.render(P.scene,P.camera),FS()}function FS(){let n=P.host.clientWidth||innerWidth,e=P.host.clientHeight||innerHeight,t=P.state,i=P.fin&&!P.fin.done&&(P.fin.ph===1||P.shot.k==="ftele"),s=[];if(!(P.t<P.topT)){P.topT=P.t+1;let o=n/e<.8,l=d=>{let f=document.querySelector(d);return f?f.getBoundingClientRect():null},c=l(".rhh .njmap"),u=l(".rhh .njh-board"),h=o?u:c;P.topY=h&&h.bottom<e*.5?h.bottom+34:92,P.brd=u&&u.width<n*.5?u.width:0}let r=P.fin&&!P.fin.done?0:P.topY;P.cs.forEach(o=>{yn.copy(o.obj.position),yn.y+=3.05;let l=P.camera.position.distanceTo(yn);yn.project(P.camera);let c=!i&&yn.z<1&&Math.abs(yn.x)<1.1&&Math.abs(yn.y)<1.1;o.lab.style.opacity=c&&l>3?1:0;let u=(yn.x*.5+.5)*n,h=(-yn.y*.5+.5)*e,d=0;if(h<r&&h>r-90&&(h=r,d=1),c){o.lw=o.lw||o.lab.offsetWidth||90;for(let f=0;f<8;f++){let g=s.find(b=>Math.abs(b[0]-u)<(b[2]+o.lw)*.46&&Math.abs(b[1]-h)<27);if(!g)break;h=g[1]+(d?28:-28),!d&&h<r&&g[1]>=r&&(d=1,h=r)}s.push([u,h,o.lw])}if(o.ly=o.ly==null||Math.abs(o.ly-h)>160||P.snap?h:o.ly+(h-o.ly)*.25,o.lab.style.transform="translate("+u.toFixed(1)+"px,"+o.ly.toFixed(1)+"px) translate(-50%,-100%) scale("+Rn(30/l*40/P.camera.fov*.8,.62,1.05).toFixed(3)+")",o.pop){yn.copy(o.obj.position),yn.y+=4.2+o.pop.t*.5,yn.project(P.camera);let f=o.pop.t;o.pop.d.style.opacity=yn.z<1?Rn(3-f,0,1):0,o.pop.d.style.transform="translate("+(yn.x*.5+.5)*n+"px,"+(-yn.y*.5+.5)*e+"px) translate(-50%,-50%) scale("+Math.min(1.2,.4+f*2.4)+")",f>3&&(o.pop.d.remove(),o.pop=null)}});let a=P.cs[P.shot&&P.shot.i]||P.cs[0];if(Math.abs(P.t-(P.tvT||0))>.15){let o=Math.min(.5,Math.abs(P.t-(P.tvT||0)));P.tvT=P.t,mg(),vS(),P.hud.tick(o,t.mode==="race"&&!t.q&&!t.mkt,xS)}}function NS(){P&&(P.fin&&!P.fin.done&&xl(),document.documentElement.classList.remove("hjfin"),P.paused=!0)}window.RH3D={mount:mS,setState:_S,unmount:NS,sfx:n=>{try{yt(n)}catch{}},mute:_r,muted:Da,order:()=>P&&P.state&&P.state.mode==="race"?P.order.slice():[],_r:()=>P,_f:gg};var vl=new G;function xi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vl.copy(e),vl[i]=0,vl.normalize();let c=.5*a/(a+o),u=1-vl.angleTo(n)/l;return Math.sign(vl[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ga=class n extends Lt{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,u=new G(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,b=new G,p=.5/a;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:b.set(1,0,0),f[x+0]=xi(b,c,"z","y",r,i),f[x+1]=1-xi(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[x+0]=1-xi(b,c,"z","y",r,i),f[x+1]=1-xi(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[x+0]=1-xi(b,c,"x","z",r,e),f[x+1]=xi(b,c,"z","x",r,i);break;case 3:b.set(0,-1,0),f[x+0]=1-xi(b,c,"x","z",r,e),f[x+1]=1-xi(b,c,"z","x",r,i);break;case 4:b.set(0,0,1),f[x+0]=1-xi(b,c,"x","y",r,e),f[x+1]=1-xi(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[x+0]=xi(b,c,"x","y",r,e),f[x+1]=1-xi(b,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var yl=n=>String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),Cd=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t&&t.appendChild(i),i},On=new G,xg=new G,Wa=new dn,Ad=new dn,_g=new G(1,0,0),hu=new G(0,1,0),US=new dn().setFromAxisAngle(_g,-Math.PI/2),uu=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Cr=(n,e,t)=>Math.min(t,Math.max(e,n)),du=.46,_l=.64,Sl=.014,Sg=.54,Eg=.72,Oi=.62,kS=.62,mA=new G,q=null,qa={g:{a:"#2fae74",b:"#0e5a3c",ink:"#fff",glow:4906624,cap:"\u0644\u0643\u0645"},r:{a:"#d8502f",b:"#7a1d14",ink:"#fff",glow:16738890,cap:"\u0639\u0644\u0649 \u062E\u0635\u0645"},b:{a:"#34336f",b:"#0d0c26",ink:"#f2c46a",glow:15903035,cap:""},d:{a:"#f7c566",b:"#c9780f",ink:"#2a1204",glow:16765802,cap:"\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062C\u0627\u064A\u0629"},s:{a:"#8a3f7d",b:"#3f1540",ink:"#ffe6f6",glow:14715606,cap:"\u062A\u0627\u062E\u0630\u0648\u0646\u0647\u0627 \u0645\u0646 \u062E\u0635\u0645"},h:{a:"#3f8fb0",b:"#123f58",ink:"#f1fbff",glow:8377599,cap:"\u064A\u062D\u0645\u064A\u0643\u0645 \u0645\u0631\u0629"}},OS=n=>n.k==="d"?"\xD7\u0662":n.k==="s"?yl(n.v):n.k==="h"?"\u062F\u0631\u0639":n.k==="r"?"\u2212"+yl(n.v):n.v>0?"+"+yl(n.v):"\u2212"+yl(-n.v),BS=n=>n.k==="b"?n.v>0?"\u062D\u0638 \u062D\u0644\u0648":"\u062D\u0638 \u0639\u0627\u062B\u0631":qa[n.k].cap,zS=n=>({g:"\u062E\u0636\u0631\u0627\u0621",r:"\u062D\u0645\u0631\u0627\u0621",b:"\u0633\u0648\u062F\u0627\u0621",d:"\u062F\u0628\u0644",s:"\u0633\u0631\u0642\u0629 \u0646\u0642\u0627\u0637",h:"\u062D\u0645\u0627\u064A\u0629"})[n.k],fu=n=>"400 "+n+'px Lalezar,"Readex Pro",Tahoma,sans-serif';function Ml(n,e,t,i,s,r){n.beginPath();for(let a=0;a<s*2;a++){let o=a*Math.PI/s-Math.PI/2,l=a%2?i*r:i;n.lineTo(e+Math.cos(o)*l,t+Math.sin(o)*l)}n.closePath()}function HS(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.5,t-i*.72,e+i*.85,t-i*.7),n.quadraticCurveTo(e+i*.9,t+i*.45,e,t+i),n.quadraticCurveTo(e-i*.9,t+i*.45,e-i*.85,t-i*.7),n.quadraticCurveTo(e-i*.5,t-i*.72,e,t-i),n.closePath()}function GS(n,e,t,i,s){n.save(),n.fillStyle=n.strokeStyle=qa[e.k].ink,n.lineWidth=s*.16,n.lineJoin=n.lineCap="round",e.k==="g"?(Ml(n,t,i,s,8,.55),n.fill()):e.k==="r"?(n.beginPath(),n.moveTo(t,i-s*.8),n.lineTo(t,i+s*.7),n.moveTo(t-s*.6,i+s*.1),n.lineTo(t,i+s*.75),n.lineTo(t+s*.6,i+s*.1),n.stroke()):e.k==="b"?(n.beginPath(),n.arc(t,i,s*.85,.55,Math.PI*2-.55),n.arc(t+s*.42,i,s*.66,Math.PI*2-.75,.75,!0),n.closePath(),n.fill(),Ml(n,t+s*.6,i,s*.32,5,.45),n.fill()):e.k==="d"?[[-.32,-.1,-.2],[.32,.1,.16]].forEach(r=>{n.save(),n.translate(t+r[0]*s,i+r[1]*s),n.rotate(r[2]),n.fillStyle=r[0]<0?"#7a4207":"#2a1204",n.beginPath(),n.roundRect(-s*.42,-s*.62,s*.84,s*1.24,s*.14),n.fill(),n.restore()}):e.k==="s"?[[-1,-.36],[1,.36]].forEach(r=>{let a=i+r[1]*s;n.beginPath(),n.moveTo(t-r[0]*s*.8,a),n.lineTo(t+r[0]*s*.8,a),n.moveTo(t+r[0]*s*.42,a-s*.32),n.lineTo(t+r[0]*s*.82,a),n.lineTo(t+r[0]*s*.42,a+s*.32),n.stroke()}):e.k==="h"&&(HS(n,t,i,s),n.fill(),n.fillStyle=qa.h.b,Ml(n,t,i-s*.08,s*.42,8,.55),n.fill()),n.restore()}function wg(n,e,t,i){let s=qa[i.k],r=40;n.fillStyle="#f4e6cf",n.fillRect(0,0,e,t),n.save(),n.beginPath(),n.roundRect(14,14,e-28,t-28,26),n.clip();let a=n.createRadialGradient(e/2,t*.42,20,e/2,t*.5,t*.62);a.addColorStop(0,s.a),a.addColorStop(1,s.b),n.fillStyle=a,n.fillRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,.055)",n.lineWidth=6;for(let o=-t;o<e+t;o+=34)n.beginPath(),n.moveTo(o,0),n.lineTo(o+t,t),n.moveTo(o+t,0),n.lineTo(o,t),n.stroke();on(n,14,14,e-28,r),on(n,14,t-14-r,e-28,r),n.fillStyle="#f2a93b",n.fillRect(14,14+r,e-28,5),n.fillRect(14,t-19-r,e-28,5),n.restore(),GS(n,i,e/2,t*.255,38),n.textAlign="center",n.textBaseline="middle",n.direction="rtl",n.shadowColor="rgba(0,0,0,.4)",n.shadowOffsetY=i.k==="d"?0:6,n.fillStyle=s.ink,n.font=fu(i.k==="h"?128:176),n.fillText(OS(i),e/2,t*.53),n.shadowOffsetY=0,n.font=fu(50),n.fillText(zS(i),e/2,t*.725),n.globalAlpha=.9,n.font=fu(33),n.fillText(BS(i),e/2,t*.815),n.globalAlpha=1}var Rd={};function VS(n){let e=n.k+n.v;if(!Rd[e]){let t=Rd[e]=new Tt(_t(384,534,(i,s,r)=>wg(i,s,r,n)));t.colorSpace=xt,t.anisotropy=8}return Rd[e]}function WS(){let t=new Tt(_t(2200,1836,i=>{for(let s=0;s<60;s++){i.save(),i.translate(s%10*220,(s/10|0)*306),i.beginPath(),i.rect(0,0,220,306),i.clip(),i.fillStyle="#f4e6cf",i.fillRect(0,0,220,306),i.beginPath(),i.roundRect(8,8,204,290,15),i.clip();let r=i.createRadialGradient(220/2,306/2,10,220/2,306/2,306*.6);r.addColorStop(0,"#3a389a"),r.addColorStop(1,"#1a1950"),i.fillStyle=r,i.fillRect(0,0,220,306),i.strokeStyle="rgba(242,169,59,.3)",i.lineWidth=2.5;for(let a=50;a<266;a+=26)for(let o=8+(a/26&1)*13;o<220;o+=26)i.beginPath(),i.moveTo(o,a-9),i.lineTo(o+9,a),i.lineTo(o,a+9),i.lineTo(o-9,a),i.closePath(),i.stroke();on(i,8,8,204,26),on(i,8,272,204,26),i.fillStyle="#f2a93b",i.fillRect(8,34,204,3),i.fillRect(8,269,204,3),Ml(i,110,153,78,8,.78),i.fillStyle="#c8432b",i.fill(),Ml(i,110,153,68,8,.8),i.fillStyle="#f2a93b",i.fill(),i.beginPath(),i.arc(110,153,50,0,7),i.fillStyle="#fff3d9",i.fill(),i.fillStyle="#1b1a4b",i.font=fu(s>8?72:82),i.textAlign="center",i.textBaseline="middle",i.fillText(yl(s+1),110,158),i.restore()}}));return t.colorSpace=xt,t.anisotropy=8,t}function Tg(n,e,t){let i=new Ai,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.absarc(s+n-t,r+t,t,-Math.PI/2,0),i.lineTo(s+n,r+e-t),i.absarc(s+n-t,r+e-t,t,0,Math.PI/2),i.lineTo(s+t,r+e),i.absarc(s+t,r+e-t,t,Math.PI/2,Math.PI),i.lineTo(s,r+t),i.absarc(s+t,r+t,t,Math.PI,Math.PI*1.5),i}function Ag(n,e,t,i){let s=new Uo(Tg(du,_l,.035),5),r=s.attributes.position,a=s.attributes.uv;for(let o=0;o<a.count;o++)a.setXY(o,n+(r.getX(o)/du+.5)*t,e+(r.getY(o)/_l+.5)*i);return s.translate(0,0,Sl/2+.0012),s}function vg(n){let e=q.ck,t=new nt,i=new _e(e.body,e.edge);i.castShadow=!0,i.receiveShadow=!0;let s=new _e(Ag(n%10/10,1-((n/10|0)+1)/6,1/10,1/6).rotateY(Math.PI),e.back),r=new _e(e.front,new Se({color:9075302,roughness:.55}));return s.receiveShadow=r.receiveShadow=!0,t.add(i,s,r),t.userData={fr:r,bk:s},t}function Rg(n,e){let t=n.userData.fr.material;n.userData.key!==e.k+e.v&&(n.userData.key=e.k+e.v,t.map=t.emissiveMap=VS(e),t.color.set(11842740),t.emissive.set(16777215),t.emissiveIntensity=.03,t.needsUpdate=!0)}function qS(n,e){let i=new Tt(_t(Math.round(n*220),Math.round(e*220),(s,r,a)=>{s.fillStyle="#2a1216",s.fillRect(0,0,r,a);let o=Math.round(r*a/60);for(let u=0;u<o;u++)s.fillStyle=u%2?"rgba(255,220,190,.05)":"rgba(0,0,0,.08)",s.fillRect(Math.random()*r,Math.random()*a,3,1);let l=26,c=8;on(s,c,c,r-c*2,l),on(s,c,a-c-l,r-c*2,l),s.save(),s.translate(c,a-c),s.rotate(-Math.PI/2),on(s,0,0,a-c*2,l),s.restore(),s.save(),s.translate(r-c,c),s.rotate(Math.PI/2),on(s,0,0,a-c*2,l),s.restore(),s.strokeStyle="#f2a93b",s.lineWidth=4,s.strokeRect(c+l+3,c+l+3,r-(c+l+3)*2,a-(c+l+3)*2)}));return i.colorSpace=xt,i.anisotropy=8,i}function XS(n,e){let t=n%q.cols,i=n/q.cols|0,s=Math.min(q.cols,q.n-i*q.cols);return e.set(((s-1)/2-t)*Sg,Oi+Sl/2+.004,(i-(q.rows-1)/2)*Eg)}function Cg(){let n=q.host.clientWidth||innerWidth,e=q.host.clientHeight||innerHeight,t=xs(n,e),i=q.state||{},s=i.n||30,r=s>50?12:10,a=i.dir==="w"?r:i.dir==="t"?s>50?6:5:t?s>40?10:s>30?8:6:n/e>1.25?r:6;if(q.cols===a&&q.n===s)return;q.cols=a,q.n=s,q.wide=a>9&&!t,q.rows=Math.ceil(s/q.cols);let o=q.tw=q.cols*Sg+.42,l=q.td=q.rows*Eg+.42;q.table.traverse(h=>{h.isMesh&&(h.geometry.dispose(),h.material.map&&h.material!==q.woodM&&(h.material.map.dispose(),h.material.dispose()))}),q.table.clear();let c=new _e(new Ga(o+.16,.13,l+.16,3,.05),q.woodM);c.position.y=Oi-.072,c.castShadow=c.receiveShadow=!0;let u=new _e(new vt(o,l).rotateX(-Math.PI/2),new Se({map:qS(o,l),roughness:1}));u.position.y=Oi,u.receiveShadow=!0,q.table.add(c,u),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(h=>{let d=new _e(new at(.1,.065,Oi-.2,12),q.woodM);d.position.set(h[0]*(o/2-.12),(Oi-.13)/2+.1,h[1]*(l/2-.12)),d.castShadow=!0,q.table.add(d)}),q.sc=Math.min(1,6.4/Math.hypot(o,l)),q.tb.scale.setScalar(q.sc),q.cards.forEach((h,d)=>{d<s&&XS(d,h.slot)}),Pg()}function jS(){let n=new nt,e=new Se({color:14263361,metalness:1,roughness:.28}),t=new Se({color:16446438,roughness:.35}),i=(o,l,c,u,h)=>{let d=new _e(o,l);return d.position.set(c,u,h),d.castShadow=!0,n.add(d),d},s=(o,l)=>new Fs(o.map(c=>new ye(c[0],c[1])),l||28);i(s([[0,0],[.52,0],[.56,.05],[.53,.05],[.5,.02],[0,.02]],40),e,0,.14,0),i(s([[0,0],[.17,0],[.2,.05],[.19,.16],[.11,.29],[.085,.36],[.12,.43],[.125,.45],[.06,.5],[.03,.54],[.025,.6],[0,.64]]),e,-.12,.17,-.08);let r=new ri([[.12,.32,0],[.22,.4,0],[.3,.42,0],[.36,.37,0]].map(o=>new G(...o))),a=new ri([[-.1,.42,0],[-.27,.42,0],[-.3,.28,0],[-.18,.12,0]].map(o=>new G(...o)));return i(new Us(r,14,.024,8),e,-.12,.17,-.08),i(new Us(a,16,.018,8),e,-.12,.17,-.08),[[.26,.1],[.1,.28],[.3,-.16],[-.14,.32]].forEach(o=>i(s([[0,0],[.035,0],[.07,.09],[.064,.09],[.03,.012],[0,.012]],18),t,o[0],.17,o[1])),n}function YS(){let n=new nt,e=new Se({color:5911576,roughness:.6}),t=new Se({color:14263361,metalness:1,roughness:.3}),i=(r,a,o,l)=>{let c=new _e(r,a);return c.position.y=o,l&&(c.rotation.y=l),c.castShadow=!0,n.add(c),c};i(new at(.08,.19,.2,4),e,.22,Math.PI/4),i(new at(.2,.08,.2,4),e,.42,Math.PI/4),i(new at(.21,.205,.03,4),t,.53,Math.PI/4),i(new at(.095,.095,.025,4),t,.32,Math.PI/4);let s=i(new an(.07,10,8),new Se({color:3805702,emissive:16734746,emissiveIntensity:2}),.52);return s.castShadow=!1,n}function JS(n){let e=new Tt(_t(256,128,(t,i,s)=>{t.fillStyle=n,t.fillRect(0,0,i,s),t.fillStyle="rgba(0,0,0,.14)";for(let r=0;r<s;r+=4)t.fillRect(0,r,i,1);on(t,0,40,i,48),t.fillStyle="#f4e6cf",t.fillRect(0,34,i,5),t.fillRect(0,89,i,5)}));return e.colorSpace=xt,e}function KS(n){let e=new nt,t=new Se({map:JS(n),roughness:1,emissive:new Ne(n),emissiveIntensity:0}),i=new _e(new Ga(.98,.2,.6,4,.09),t),s=new _e(new Ga(.98,.5,.2,4,.09),t);i.position.set(0,.22,-.42),s.position.set(0,.46,-.76),s.rotation.x=-.16;let r=new _e(new Fs([[0,0],[.13,0],[.2,.07],[.185,.07],[.12,.015],[0,.015]].map(a=>new ye(a[0],a[1])),24),q.brass);return r.position.set(0,.13,.12),[i,s,r].forEach(a=>{a.castShadow=a.receiveShadow=!0}),e.add(i,s,r),e.userData={m:t,col:n},e}function Pg(){let n=q.seats.length;if(!n)return;let e=q.tw/2+.95,t=q.td/2+.85;q.seats.forEach((i,s)=>{let r=Math.PI*(n===1?.5:.06+.88*s/(n-1));i.g.position.set(Math.cos(r)*e*1.02,0,-Math.sin(r)*t-.1),i.g.rotation.y=Math.atan2(Math.cos(r)*e,-Math.sin(r)*t)+Math.PI})}function ZS(){let n=q.state.teams;for(;q.seats.length>n.length;){let e=q.seats.pop();q.tb.remove(e.g),e.lab.remove()}n.forEach((e,t)=>{let i=q.seats[t];i&&i.col!==e.col&&(q.tb.remove(i.g),i.lab.remove(),i=null),i||(i=q.seats[t]={g:KS(e.col),col:e.col,lab:Cd("div","nj3lab lk3lab",q.labels)},q.tb.add(i.g),i.lab.style.setProperty("--c",e.col),Cd("b","",i.lab));let s=e.name+(e.sh?" \u{1F6E1}\uFE0F":"")+(e.db?" \xD7\u0662":"");i.tx!==s&&(i.tx=s,i.lab.firstChild.textContent=s),i.lab.classList.toggle("cur",q.state.turn===t)}),Pg()}function Va(n,e){let t=q.seats[n];return t?t.g.localToWorld(e.set(0,.22,.12)):e.set(0,Oi,0)}function $S(n,e){if(q)return q.onPick=e,q.host!==n&&(n.appendChild(q.renderer.domElement),n.appendChild(q.labels),q.host=n),q.paused=!1,q;let t=new Vs({antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),t.outputColorSpace=xt,t.toneMapping=ms,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=jc,n.appendChild(t.domElement);let i=Cd("div","nj3l",n),s=new Yn,r=new sn(40,1,.1,6e3),a=new nt;s.environment=new Ji(t).fromScene(new Ra,.04).texture,s.environmentIntensity=.24,q={host:n,renderer:t,labels:i,scene:s,camera:r,tb:a,onPick:e,cards:[],seats:[],state:null,t:0,last:performance.now(),paused:!1,table:new nt,cam:null,view:[0,0],hov:-1,coins:[],fl:null,big:null,free:null,freeT:0,glow:0,n:0,sc:1},q.fire=Pd(s),a.rotation.y=Math.PI/2-kS,a.position.y=.12,s.add(a),a.add(q.table),q.woodM=new Se({color:5911062,roughness:.5}),q.brass=new Se({color:14263361,metalness:1,roughness:.3}),q.ck={body:new fs(Tg(du,_l,.035),{depth:Sl,bevelEnabled:!1,curveSegments:5}).translate(0,0,-Sl/2),edge:new Se({color:12102024,roughness:.8}),back:new Se({color:12895428,map:WS(),roughness:.5}),front:Ag(0,0,1,1)},q.ck.back.emissive.set(16777215),q.ck.back.emissiveMap=q.ck.back.map,q.ck.back.emissiveIntensity=.07;for(let y=0;y<60;y++){let v=vg(y);a.add(v),q.cards.push({o:v,slot:new G,open:0,up:0,deal:-1,back:-1,from:new G,fq:new dn})}q.fan=[{k:"r",v:2},{k:"h",v:0},{k:"d",v:0},{k:"s",v:2},{k:"g",v:5}].map((y,v)=>{let _=vg(v);return Rg(_,y),a.add(_),_});let o=new Ri(16767396,58,22,.5,.9,1.5);o.position.set(-1.6,6.4,2.6),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.01,o.shadow.camera.near=1,o.shadow.camera.far=14,o.shadow.radius=5,a.add(o,o.target),q.key=o;let l=new Ri(9414399,26,30,.7,.8,1.5);l.position.set(3,6,-7),a.add(l,l.target),s.add(new Gi(5003432,2759188,.55)),q.cl=new ds(16777215,0,7,1.6),s.add(q.cl);let c=jS(),u=YS();a.add(c,u),q.cf=c,q.mb=u;let h=(y,v)=>{let _=new _e(new vt(1,1),new rn({map:y,transparent:!0,opacity:0,blending:Vi,depthWrite:!1,fog:!1,toneMapped:!1}));return _.renderOrder=v,s.add(_),_};q.halo=h(Sr(),5),q.rays=h(new Tt(_t(512,512,y=>{y.translate(256,256);for(let v=0;v<16;v++){y.rotate(Math.PI/8);let _=y.createLinearGradient(0,0,0,-250);_.addColorStop(0,"rgba(255,255,255,.75)"),_.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=_,y.beginPath(),y.moveTo(-5,0),y.lineTo(-24,-250),y.lineTo(24,-250),y.lineTo(5,0),y.fill()}})),6),q.sp=bi(s,420,46,16777215,1),q.smoke=bi(s,120,260,12170440,.1),q.dust=bi(s,160,60,16767392,.35);let d=new at(.062,.062,.016,20);q.cm=new Ti(d,new Se({color:16762954,metalness:1,roughness:.25,emissive:8014336,emissiveIntensity:.5}),28),q.cm.frustumCulled=!1,q.cm.castShadow=!0,q.cm.count=0,s.add(q.cm),q.dome=new _e(new an(.8,28,18,0,Math.PI*2,0,Math.PI/2),new Qt({transparent:!0,depthWrite:!1,blending:Vi,uniforms:{o:{value:0}},vertexShader:"varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);f=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz))),2.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float f;uniform float o;void main(){gl_FragColor=vec4(vec3(.35,.75,1.)*(.08+f)*o,1.);}"})),s.add(q.dome),q.domeT=0,new ResizeObserver(()=>yg()).observe(n),yg();let f=t.domElement,g=new zo,b=y=>{let v=f.getBoundingClientRect();g.setFromCamera({x:(y.clientX-v.left)/v.width*2-1,y:1-(y.clientY-v.top)/v.height*2},q.camera);let _=-1,E=1e9;return q.cards.forEach((M,S)=>{if(M.open||S>=q.n)return;let w=g.intersectObject(M.o.children[0],!1)[0];w&&w.distance<E&&(E=w.distance,_=S)}),_},p=()=>q.state&&q.state.st==="pick",m=null;f.addEventListener("pointerdown",y=>{try{Js()}catch{}m=[y.clientX,y.clientY]}),f.addEventListener("pointermove",y=>{y.pointerType!=="touch"&&(q.hov=p()?b(y):-1,f.style.cursor=q.hov>=0?"pointer":"")}),f.addEventListener("pointerleave",()=>{q.hov=-1}),f.addEventListener("pointerup",y=>{if(!m||Math.hypot(y.clientX-m[0],y.clientY-m[1])>14||!p())return;let v=b(y);v>=0&&q.onPick&&q.onPick(v)}),document.addEventListener("pointerdown",()=>{if(!q.paused)try{Js()}catch{}});let x=()=>{if(q.raf=requestAnimationFrame(x),q.paused||document.hidden){q.last=performance.now();return}let y=performance.now(),v=Math.min(.1,(y-q.last)/1e3);q.last=y,q.t+=v,tE(v),q.t>4&&(q.fa=(q.fa||.02)*.97+v*.03,q.fw=(q.fw||0)+v,q.fa>.042&&q.fw>4&&(q.fq||0)<3&&(q.fw=0,q.fq=(q.fq||0)+1,q.fq===3?q.key.castShadow=!1:t.setPixelRatio(Math.min(t.getPixelRatio(),q.fq===1?1:.75))))};return x(),q}function yg(){if(!q)return;let n=q.host.clientWidth||innerWidth,e=q.host.clientHeight||innerHeight;q.renderer.setSize(n,e,!1),q.renderer.domElement.style.width=q.renderer.domElement.style.height="100%",q.camera.aspect=n/e,q.camera.updateProjectionMatrix(),q.freeT=0,Cg(),Ig()}function Ig(){let n=q.wide?1:.8;q.cf.position.set(-(q.tw/2+.85),.02,q.wide?.75:.2),q.cf.scale.setScalar(n*1.15),q.mb.position.set(q.tw/2+.7,.02,q.wide?.7:.2),q.mb.scale.setScalar(n*1.3)}function QS(n){if(!q)return;let e=q.state;if(q.state=n,Cg(),Ig(),ZS(),n.mode==="play"){let t=e&&n.bd&&n.bd!==q.bd;if(q.bd=n.bd,n.cards.forEach((a,o)=>{let l=q.cards[o];l&&(a.o?(Rg(l.o,a),l.open||(l.open=1,l.flip=e&&!t&&n.fl&&n.fl.i===o?0:1)):l.open&&(l.open=0,l.flip=0,l.o.userData.key=""),t&&(l.deal=-o*.045))}),t){q.big=null;for(let a=0;a<7;a++)setTimeout(()=>yt("card"),a*190)}let i=(n.st==="res"||n.st==="tgt")&&n.fl?n.fl.i:-1,s=n.fl&&n.fl.id!==q.fl;if(q.fl=n.fl?n.fl.id:null,i>=0&&(!q.big||q.big.i!==i)){let a=q.cards[i];q.big={i,t:e&&s?0:9,c:n.cards[i]},a.from.copy(a.o.position),a.fq.copy(a.o.quaternion),e&&s&&yt("card")}else if(i<0&&q.big){let a=q.cards[q.big.i];a.back=0,a.from.copy(a.o.position),a.fq.copy(a.o.quaternion),q.big=null,yt("card")}let r=n.ev;r&&r.id!==q.ev&&(q.ev=r.id,e&&(q.pend={t:q.big&&q.big.t<1?1.55:.15,ev:r}))}else q.big=null,q.cards.forEach(t=>{t.open=0,t.flip=0,t.o.userData.key=""})}function eE(){let n=q.host.clientWidth||innerWidth,e=q.host.clientHeight||innerHeight,t={l:0,t:0,r:n,b:e},i=xs(n,e);document.querySelectorAll(".lkh .njh-top,.lkh .njh-board,.lkh .njh-bottom,.lkh .njh-title,.lkh .njh-evt").forEach(s=>{let r=s.getBoundingClientRect();if(!r.width||!r.height||r.right<=t.l||r.left>=t.r||r.bottom<=t.t||r.top>=t.b)return;if(i&&r.height>44){r.left>n/2||r.right>n*.9?t.r=r.left:t.l=r.right;return}let a=[[t.l,t.t,r.left,t.b],[r.right,t.t,t.r,t.b],[t.l,t.t,t.r,r.top],[t.l,r.bottom,t.r,t.b]].map(o=>({a:o,s:Math.max(0,o[2]-o[0])*Math.max(0,o[3]-o[1])})).sort((o,l)=>l.s-o.s)[0].a;t.l=a[0],t.t=a[1],t.r=a[2],t.b=a[3]}),t.b-t.t<e*.24&&(t.b=t.t+e*.24),t.r-t.l<n*.3&&(t.l=0,t.r=n),q.free=t}function tE(n){let e=q.state;if(!e)return;let t=q.t,i=q.camera,s=q.host.clientWidth||innerWidth,r=q.host.clientHeight||innerHeight;((q.freeT-=n)<=0||!q.free)&&(q.freeT=.25,eE());let a=q.free,o=(a.r-a.l)/s,l=(a.b-a.t)/r,c=e.mode==="title",u=e.st==="pick",h=c?.5:u?1.02:e.st==="q"||e.st==="rev"?.66:.72,d=Math.tan(Xi.degToRad(i.fov/2)),f=c?1.12:u?1.04:1.16,g=Cr(Math.max(q.tw*f/2/(d*i.aspect*o)+q.td/2*Math.cos(h),(q.td*Math.sin(h)+(c?1.1:u?.1:.5))*f/2/(d*l)),3,34),b=c?0:q.td*q.td/4*Math.cos(h)/g,p=Math.sin(t*.16)*(c?.16:u?.01:.025),m=[Math.sin(p)*Math.cos(h)*g,Oi+Math.sin(h)*g+0,Math.cos(p)*Math.cos(h)*g+b,c?.42:u?0:.12,(a.l+a.r)/2/s-.5,(a.t+a.b)/2/r-.5,o,l,b];q.cam||(q.cam=m.slice());let x=1-Math.exp(-n*2.6);q.cam=q.cam.map((D,H)=>D+(m[H]-D)*x);let y=q.cam;i.position.copy(q.tb.localToWorld(On.set(y[0],y[1],y[2]))),i.lookAt(q.tb.localToWorld(xg.set(0,Oi+y[3],y[8]))),i.setViewOffset(s,r,-y[4]*s,-y[5]*r,s,r),i.updateMatrixWorld();let v=q.sc*Math.max(_l/(2*d*y[7]*.74),du/(2*d*i.aspect*y[6]*.7),.5),_=y[4]*2,E=-y[5]*2,M=new G(_,E,.5).unproject(i).sub(i.position).normalize(),S=i.getWorldDirection(xg);M.multiplyScalar(v/M.dot(S)).add(i.position);let w=Wa.copy(q.tb.quaternion).invert().clone(),R=i.quaternion.clone().premultiply(w),A=q.tb.worldToLocal(M.clone());q.cards.forEach((D,H)=>{let z=D.o,J=q.big&&q.big.i===H?q.big:null;if(z.visible=H<q.n,!z.visible)return;let X=D.open?0:Math.PI,ne=Ad.setFromAxisAngle(hu,X).premultiply(US);if(z.userData.fr.material.emissiveIntensity=J?.28:.03,J){J.t+=n;let B=Cr(J.t/1.15,0,1),Y=uu(B);if(z.position.lerpVectors(D.from,A,Y),z.position.y+=Math.sin(B*Math.PI)*.35,B>=1&&(z.position.y+=Math.sin(t*1.5)*.008),z.quaternion.slerpQuaternions(D.fq,Wa.copy(R).multiply(Ad.setFromAxisAngle(hu,Math.PI)),Y).multiply(Ad.setFromAxisAngle(hu,B<1?Math.PI*uu(Cr((B-.5)/.5,0,1)):Math.PI+Math.sin(t*.9)*.1)),!J.snd&&J.t>.65&&(J.snd=1,J.t<2&&yt("flip")),!J.boom&&J.t>1.05&&(J.boom=1,J.t<2)){q.glow=1.6;let O=qa[J.c.k].glow;q.sp.mat.uniforms.color.value.set(O),q.sp.emit(M.x,M.y,M.z,0,.5,0,2.6,110,1.3),yt({g:"ok",r:"bad",b:J.c.v>0?"ok":"crumble",d:"dbl",s:"swipe",h:"shield"}[J.c.k])}return}let T=0;if(D.deal>-9&&D.deal<1){if(D.deal+=n*1.5,D.deal<1){let B=uu(Cr(D.deal,0,1));z.position.set(0,Oi+.1+H*Sl,0).lerp(D.slot,B),z.position.y+=Math.sin(B*Math.PI)*.5,z.quaternion.copy(ne).premultiply(Wa.setFromAxisAngle(hu,(1-B)*5));return}D.deal=9}if(D.back>=0){D.back+=n*1.3;let B=uu(Cr(D.back,0,1));z.position.lerpVectors(D.from,D.slot,B),z.position.y+=Math.sin(B*Math.PI)*.25,z.quaternion.slerpQuaternions(D.fq,ne,B),D.back>=1&&(D.back=-1,yt("land"));return}u&&!D.open&&(T=.02+.02*Math.sin(t*2.4-H%q.cols*.5-(H/q.cols|0)*.7)),D.up+=((u&&q.hov===H?.16:T)-D.up)*(1-Math.exp(-n*10)),z.position.copy(D.slot),z.position.y+=D.up,z.quaternion.copy(ne),D.up>.05&&z.quaternion.premultiply(Wa.setFromAxisAngle(_g,D.up*1.6))}),q.fan.forEach((D,H)=>{if(D.visible=c,!c)return;let z=H-2;D.scale.setScalar(1.7),D.position.set(z*.66,Oi+1.02-Math.abs(z)*.09+Math.sin(t*1.3+H)*.03,.35-Math.abs(z)*.12),D.rotation.set(-.12,Math.sin(t*.7+H*.8)*.32,-z*.13)}),q.glow=Math.max(0,q.glow-n*.8);let I=q.big&&q.big.t>.9?Math.min(1,(q.big.t-.9)*2.5):0,V=I?qa[q.big.c.k].glow:16777215,C=_l*2.6*q.sc;if([q.halo,q.rays].forEach((D,H)=>{D.visible=I>0,I&&(D.position.copy(M).addScaledVector(S,.16),D.quaternion.copy(i.quaternion),H&&D.rotateZ(t*.22),D.scale.setScalar(C*(H?1.05:1.3)*(.6+I*.4)),D.material.color.set(V),D.material.opacity=I*(H?.2:.26)+q.glow*.12)}),q.cl.position.copy(M).addScaledVector(S,-.35),q.cl.position.y+=.3,q.cl.color.set(I?V:16777215),q.cl.intensity=I*.4+q.glow*1.6,q.key.intensity+=((I?24:c?48:58)*Math.pow(q.sc,1.5)-q.key.intensity)*x,q.seats.forEach((D,H)=>{D.g.userData.m.emissiveIntensity=e.turn===H&&!c?.3+.14*Math.sin(t*3.2):.03,D.g.localToWorld(On.set(0,.95,-.7)),On.project(i);let z=(On.x*.5+.5)*s,J=(-On.y*.5+.5)*r,X=!c&&!q.big&&On.z<1&&s>860&&l>.5&&z>a.l+50&&z<a.r-50&&J>a.t+24&&J<a.b;D.lab.style.opacity=X?1:0,D.lab.style.transform="translate("+z+"px,"+J+"px) translate(-50%,-100%)"}),q.pend&&(q.pend.t-=n)<=0){let D=q.pend.ev;q.pend=null,nE(D,M)}if(rE(n),q.domeT>0){q.domeT-=n;let D=1-q.domeT/1.8;q.dome.material.uniforms.o.value=.95*Math.sin(Math.min(1,D*1.2)*Math.PI),q.dome.scale.setScalar(.8+D*.5)}q.dome.visible=q.domeT>0,q.fire.flames.forEach((D,H)=>D.scale.set(1+Math.sin(t*9+H*2)*.15,1+Math.sin(t*13+H)*.22,1)),q.fire.light.intensity=30+Math.sin(t*17)*4+Math.sin(t*7.3)*3,q.mb.localToWorld(On.set(0,.56,0)),Math.random()<n*9&&q.smoke.emit(On.x,On.y,On.z,.05,.75,.02,.09,1,2.6),Math.random()<n*9&&q.dust.emit((Math.random()-.5)*6,Oi+.4+Math.random()*1.6,(Math.random()-.5)*6,.1,.25,.05,.1,1,2),q.sp.step(n),q.smoke.step(n),q.dust.step(n);try{R0(n)}catch{}q.renderer.render(q.scene,i)}function nE(n,e){let t=new G,i=new G,s=Cr(Math.abs(n.v)*2,4,26);if(n.blk||n.k==="h"){Va(n.blk?n.tg:n.t,t),q.dome.position.copy(t).y-=.15,q.domeT=1.8,yt("shield");return}if(n.k==="d")return;n.k==="s"?(Va(n.tg,t),Va(n.t,i)):n.k==="r"?(Va(n.tg,t),i.copy(t).add(On.set(0,-.12,0))):n.v>0?(t.copy(e),Va(n.t,i)):(Va(n.t,t),i.copy(t).add(On.set(0,-.12,0)));let r=i.y<t.y&&t.distanceTo(i)<.2;for(let a=0;a<s;a++)q.coins.push({a:t.clone(),b:i.clone().add(On.set((Math.random()-.5)*(r?1.7:.2),r?0:a*.004,(Math.random()-.5)*(r?1.7:.2))),t:-a*.045,h:r?.7:1+Math.random()*.4,r:Math.random()*6,spill:r});q.coins.length>28&&q.coins.splice(0,q.coins.length-28),setTimeout(()=>yt("gold"),r?350:650)}var iE=new Qe,Mg=new G,sE=new Gn;function rE(n){q.coins=q.coins.filter(e=>(e.t+=n)<2.4),q.cm.count=q.coins.length,q.coins.forEach((e,t)=>{let i=Cr(e.t/.85,0,1);On.lerpVectors(e.a,e.b,i),On.y+=Math.sin(i*Math.PI)*e.h,Wa.setFromEuler(sE.set(i<1?e.r+e.t*13:.06,e.r,i<1?e.t*9:0)),Mg.setScalar(e.t<0?1e-4:e.t>1.9?Math.max(1e-4,1-(e.t-1.9)*2):1),q.cm.setMatrixAt(t,iE.compose(On,Wa,Mg))}),q.cm.instanceMatrix.needsUpdate=!0}function aE(){q&&(q.paused=!0)}window.LK3D={mount:$S,setState:QS,unmount:aE,sfx:n=>{try{yt(n)}catch{}},mute:_r,muted:Da,face:n=>_t(192,267,t=>{t.scale(.5,.5),wg(t,384,534,n)}).toDataURL(),_r:()=>q};function bg(n){let e=new dr(1,n);return e.deleteAttribute("normal"),e.deleteAttribute("uv"),sd(e)}var oE=[[400,250],[330,262],[250,230],[190,160],[200,80],[140,10],[40,-20],[-50,10],[-130,-30],[-170,-110],[-240,-165],[-320,-205],[-390,-240]],Nd=new ri(oE.map(n=>new G(n[0],0,n[1])),!1,"centripetal"),en=700,un=[],Lr=[],fn=[];for(let n=0;n<=en;n++){let e=Nd.getPointAt(n/en);un.push(e),fn.push(Nd.getTangentAt(n/en))}(()=>{let n=un.map(e=>il(e.x,e.z));for(let e=0;e<=en;e++){let t=0,i=0;for(let s=-40;s<=40;s++){let r=Math.min(en,Math.max(0,e+s));t+=n[r],i++}Lr.push(t/i+.2)}})();var wl=(()=>{let n=un[0],e=fn[0];return new G(n.x+e.x*-26+e.z*6,0,n.z+e.z*-26-e.x*6)})(),Fr=un[en].clone(),Al=un[en].clone().addScaledVector(fn[en],18),Id=new Map,Dg=24;un.forEach((n,e)=>{let t=Math.floor(n.x/Dg)+","+Math.floor(n.z/Dg);Id.has(t)||Id.set(t,[]),Id.get(t).push(e)});function lE(n,e){let t=n*Mt[0]+e*Mt[1],i=-n*Mt[1]+e*Mt[0],s=t*.024+Wt(n*.013+31,e*.013-5,3)*2.2+Math.sin(i*.026)*.55,r=s-Math.floor(s);return(r<.68?ft(0,.68,r):1-ft(.68,1,r))*4.4*ft(.36,.6,Wt(n*.011-13,e*.011+17,2))}var yi=null,jn=null,Qn=null,Lg=new Map;function gu(n,e){let t=n.length-1;if(e<=n[0]||e>=n[t])return-1;let i=Lg.get(n);if(!i){i=new Uint16Array(4097);let r=0;for(let a=0;a<=4096;a++){let o=n[0]+(n[t]-n[0])*a/4096;for(;r<t-1&&n[r+1]<=o;)r++;i[a]=r}Lg.set(n,i)}let s=i[Math.floor((e-n[0])/(n[t]-n[0])*4096)];for(;s<t-1&&n[s+1]<=e;)s++;return s}function Bt(n,e){if(!yi)return Ud(n,e);let t=gu(jn,n),i=gu(Qn,e);if(t<0||i<0)return Ud(n,e);let s=jn.length,r=(n-jn[t])/(jn[t+1]-jn[t]),a=(e-Qn[i])/(Qn[i+1]-Qn[i]),o=yi[i*s+t],l=yi[i*s+t+1],c=yi[(i+1)*s+t],u=yi[(i+1)*s+t+1];return r+a<=1?o+(l-o)*r+(c-o)*a:u+(c-u)*(1-r)+(l-u)*(1-a)}function Ud(n,e){let t=il(n,e)+lE(n,e),i=Math.hypot(n-wl.x,e-wl.z),s=Lr[0],r=ft(74,44,i);t=t*(1-r)+(s-.5+Wt(n*.06,e*.06,2)*.9+Wt(n*.25,e*.25,3)*.35)*r;let a=Math.hypot(n-Al.x,e-Al.z),o=ft(58,30,a);return t=t*(1-o)+Lr[en]*o,t}function cE(){let n=_t(512,512,(e,t,i)=>{e.clearRect(0,0,t,i);for(let r=0;r<26;r++){let a=t/2+(Math.random()-.5)*160,o=i/2+(Math.random()-.5)*160,l=60+Math.random()*170,c=Math.random()*6.3,u=c+1+Math.random()*2.5;[-9,9].forEach(h=>{e.beginPath(),e.arc(a,o,l+h,c,u),e.strokeStyle="rgba(80,45,18,"+(.12+Math.random()*.16)+")",e.lineWidth=9,e.stroke()})}let s=e.createRadialGradient(t/2,i/2,10,t/2,i/2,t/2);s.addColorStop(0,"rgba(90,50,20,.25)"),s.addColorStop(.6,"rgba(90,50,20,.08)"),s.addColorStop(1,"rgba(90,50,20,0)"),e.fillStyle=s,e.fillRect(0,0,t,i)});return new Tt(n)}function AA(n,e,t,i,s,r){let a=_t(i||256,s||128,(l,c,u)=>{l.fillStyle=e,l.fillRect(0,0,c,u),l.strokeStyle="rgba(255,255,255,.9)",l.lineWidth=8,l.strokeRect(8,8,c-16,u-16),l.fillStyle=t,l.font="900 "+(r||64)+'px "Readex Pro",Tahoma,sans-serif',l.textAlign="center",l.textBaseline="middle",l.direction="rtl",l.fillText(n,c/2,u/2+4)}),o=new Tt(a);return o.colorSpace=xt,o.anisotropy=4,o}var Tl=Nd.getLength(),Bg=n=>5*Math.sin(n*18.8+.6),Ir=null,k=null;function Qs(n,e,t){let i=document.createElement(n);return e&&(i.className=e),t&&t.appendChild(i),i}var vi=700,Xa=.5,mu=[[-.52,0,0],[-.36,.075,.75],[-.25,.06,1],[-.17,.012,1],[0,.004,1],[.17,.012,1],[.25,.06,1],[.36,.075,.75],[.52,0,0]],Dr=mu.length,Dd;function hE(){if(Dd)return Dd;let n=96,e=384,t=new Float32Array(n*e),i=new Float32Array(n*e),s=(u,h,d)=>Wt(u*d,Math.cos(h/e*6.2832)*d*e/6.2832+40,2)*.55+Wt(u*d+9,Math.sin(h/e*6.2832)*d*e/6.2832+80,2)*.55,r=new Float32Array(n*e);for(let u=0;u<e;u++)for(let h=0;h<n;h++){let d=(h+.5)/n*2-1,f=s(h,u,.08),g=s(h,u,.4),b=Math.abs(d)+(f-.5)*.22,p=ft(.46,.3,b),m=ft(.3,.44,b)*ft(.66,.5,b);r[u*n+h]=f;let x=(u/e*26+Math.abs(d)*2.2)%1,y=ft(.12,.3,x)*ft(.92,.74,x)*p*ft(.38,.6,f+.06);t[u*n+h]=y*.5+g*(.35+m*1.5)+m*.5,i[u*n+h]=1-p*(.2+y*.05)-m*(g<.5?.1:-.05)+(g-.5)*.16}let a=(u,h)=>{let d=_t(n,e,g=>{let b=g.createImageData(n,e);for(let p=0;p<e;p++)for(let m=0;m<n;m++)u(m,p,b.data,(p*n+m)*4);g.putImageData(b,0,0)}),f=new Tt(d);return h&&(f.colorSpace=xt),f.wrapT=Hn,f.anisotropy=4,f},o=(u,h)=>t[(h+e)%e*n+Math.min(n-1,Math.max(0,u))],l=a((u,h,d,f)=>{let g=Math.min(255,Math.max(0,i[h*n+u]*232)),b=Math.abs((u+.5)/n*2-1);d[f]=g,d[f+1]=g*.985,d[f+2]=g*.96,d[f+3]=255*ft(1,.62,b+(r[h*n+u]-.5)*.7)},!0),c=a((u,h,d,f)=>{let g=(o(u-1,h)-o(u+1,h))*1.5,b=(o(u,h-1)-o(u,h+1))*-1.5,p=Math.hypot(g,b,1);d[f]=(g/p*.5+.5)*255,d[f+1]=(b/p*.5+.5)*255,d[f+2]=(1/p*.5+.5)*255,d[f+3]=255});return Dd={map:l,nm:c}}function uE(n){let e=hE(),t=new pn({map:e.map,normalMap:e.nm,normalScale:new ye(.9,.9),vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return t.onBeforeCompile=i=>{i.uniforms.uL=n,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uL;varying float vAg;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vAg=1.-smoothstep(`+(vi*Xa*.72).toFixed(1)+","+(vi*Xa*.97).toFixed(1)+",uL-uv.y*2.6);"),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vAg;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a*=vAg;`)},t.customProgramCacheKey=()=>"trail",t}var El=null,_s=[1,1,1];function zg(n,e){let t=gu(jn,n),i=gu(Qn,e),s=jn.length;if(t<0||i<0)return _s;let r=(n-jn[t])/(jn[t+1]-jn[t]),a=(e-Qn[i])/(Qn[i+1]-Qn[i]),o=(i*s+t)*3,l=o+s*3;for(let c=0;c<3;c++)_s[c]=(El[o+c]*(1-r)+El[o+3+c]*r)*(1-a)+(El[l+c]*(1-r)+El[l+3+c]*r)*a;return _s}var Ld;function fE(){if(Ld)return Ld;let n=[];for(let e=0;e<vi;e++)for(let t=0;t<2;t++)for(let i=0;i<Dr-1;i++){let s=(e*2+t)*Dr+i,r=((e+1)%vi*2+t)*Dr+i;n.push(s,s+1,r,s+1,r+1,r)}return Ld=new rt(new Uint16Array(n),1)}function dE(n){let e=Dr*2,t=vi*e,i=new Float32Array(t*3),s=new Int8Array(t*4),r=new Float32Array(t*2),a=new Uint8Array(t*4),o={value:0},l=new ht,c=(y,v,_,E)=>{let M=new rt(v,_,E);return M.setUsage(Jo),l.setAttribute(y,M),M},u=[c("position",i,3),c("normal",s,4,!0),c("uv",r,2),c("color",a,4,!0)];l.setIndex(fE());let h=new _e(l,uE(o));h.frustumCulled=!1,h.receiveShadow=!0,h.visible=!1,n.add(h);let d=0,f=0,g=0,b=0,p=!1,m=0,x=(y,v,_,E,M,S,w)=>{y=(y+vi)%vi;let R=-M,A=E;zg(v,_);let I=_s[0]*255,V=_s[1]*255,C=_s[2]*255,D=.5,H=(Bt(v-D,_)-Bt(v+D,_))/(2*D),z=(Bt(v,_-D)-Bt(v,_+D))/(2*D);for(let J=0;J<2;J++)for(let X=0;X<Dr;X++){let ne=(y*2+J)*Dr+X,T=mu[X],B=(J?w:-w)+T[0],Y=v+R*B,O=_+A*B,te=mu[Math.max(0,X-1)],ie=mu[Math.min(Dr-1,X+1)],U=(te[1]-ie[1])/(ie[0]-te[0])*.9,F=H+R*U,j=z+A*U,Q=Math.hypot(F,1,j)/127;i[ne*3]=Y,i[ne*3+1]=Bt(Y,O)+.03+T[1],i[ne*3+2]=O,s[ne*4]=F/Q,s[ne*4+1]=1/Q,s[ne*4+2]=j/Q,r[ne*2]=(T[0]/.52+1)/2,r[ne*2+1]=f/2.6,a[ne*4]=I,a[ne*4+1]=V,a[ne*4+2]=C,a[ne*4+3]=S*T[2]*255}u.forEach(J=>J.addUpdateRange(y*e*J.itemSize,e*J.itemSize))};return{m:h,reset(){a.fill(0),p=!1,h.visible=!1,u[3].clearUpdateRanges(),u[3].needsUpdate=!0},lift(){p=!1},drop(){n.remove(h),l.dispose(),h.material.dispose()},step(y,v,_){if(!p){g=y,b=v,p=!0,m=0;return}let E=Math.hypot(y-g,v-b),M=Math.min(12,Math.floor(E/Xa));if(!M)return;if(E>8){p=!1;return}let S=(y-g)/E,w=(v-b)/E;m||(x(d,g,b,S,w,0,_),d=(d+1)%vi);for(let R=1;R<=M;R++)m++,f+=Xa,g+=S*Xa,b+=w*Xa,x(d,g,b,S,w,Math.min(1,m/5),_),d=(d+1)%vi;x(d,g,b,S,w,0,_),d=(d+1)%vi,x(d,g,b,S,w,0,_),d=(d+vi-1)%vi,o.value=f,h.visible=!0,u.forEach(R=>{R.needsUpdate=!0})}}}function pE(n,e,t,i,s){let r=[],a={o:null,far:i,cast:s},o=0;return a.add=l=>{l.toArray(r,o*16),o++},a.done=()=>{a.A=new Float32Array(r),a.n=o;let l=a.o=new Ti(e,t,o);return l.instanceMatrix.setUsage(Jo),l.count=0,l.castShadow=s,l.receiveShadow=!0,l.frustumCulled=!1,n.add(l),a},a.pick=(l,c,u,h,d)=>{let f=i*d,g=f*f,b=a.o.instanceMatrix.array,p=a.A,m=0;for(let x=0;x<o;x++){let y=p[x*16+12]-l,v=p[x*16+14]-c,_=y*y+v*v;if(_>g||_>2600&&y*u+v*h<Math.sqrt(_)*.3)continue;let E=x*16;for(let M=0;M<16;M++)b[m*16+M]=p[E+M];m++}a.o.count=m,a.o.visible=m>0,a.o.instanceMatrix.clearUpdateRanges(),a.o.instanceMatrix.addUpdateRange(0,m*16),a.o.instanceMatrix.needsUpdate=!0},a}function mE(n){let i=new vt(1900,1900,360,360);i.rotateX(-Math.PI/2);{let U=i.attributes.position,F=i.attributes.uv,j=(Q,se)=>Q*(se+(1-se)*Q*Q*Q*Q);for(let Q=0;Q<U.count;Q++){let se=j(U.getX(Q)/1900*2,.5)*1900/2,oe=j(U.getZ(Q)/1900*2,.36)*1900/2;U.setX(Q,se),U.setZ(Q,oe),F.setXY(Q,se/1900,oe/1900)}}let s=i.attributes.position,r=new Float32Array(s.count*3),a=new Ne(12874812),o=new Ne(14917468),l=new Ne(10245161),c=new Ne;for(let U=0;U<s.count;U++){let F=s.getX(U),j=s.getZ(U);s.setY(U,Ud(F,j))}{jn=new Float64Array(361),Qn=new Float64Array(361),yi=new Float32Array(361*361);for(let F=0;F<361;F++)jn[F]=s.getX(F),Qn[F]=s.getZ(F*361);for(let F=0;F<361*361;F++)yi[F]=s.getY(F)}Ir=cg({TP:un,TT:fn,NS:en,TL:Tl,height:Bt,midOff:Bg,pit:wl});{let U=F=>{let j=Bt(F.x,F.z),Q=11,se=361;for(let oe=0;oe<se;oe++)if(!(Math.abs(Qn[oe]-F.z)>Q))for(let pe=0;pe<se;pe++){let $=Math.hypot(jn[pe]-F.x,Qn[oe]-F.z);if($<Q){let ue=ft(Q,4.6,$),ce=oe*se+pe;yi[ce]+=(j-yi[ce])*ue*.92}}};for(let F=0;F<8;F++)for(let j=1;j<100;j++){let Q=Ir.rest(F,j/100*Tl,0);Q.sl>6.5&&U(Q)}for(let F=0;F<s.count;F++)s.setY(F,yi[F])}i.computeVertexNormals();let u=i.attributes.normal;for(let U=0;U<s.count;U++){let F=s.getX(U),j=s.getZ(U),Q=s.getY(U),se=u.getY(U);c.copy(a).lerp(o,ft(-2,14,Q)*.7).lerp(l,ft(.985,.9,se)*.55);let oe=.93+Wt(F*.05,j*.05,2)*.14;c.multiplyScalar(oe),r[U*3]=c.r,r[U*3+1]=c.g,r[U*3+2]=c.b}i.setAttribute("color",new rt(r,3)),El=r;let h={uT:{value:0},uWind:{value:1},uGl:{value:1}},d={},f=U=>d[U]||(d[U]=(()=>{let F=new pn({vertexColors:!0,normalMap:bd(),normalScale:new ye(.85,.85)});return jh(F,h,U),F})()),g=new nt,b=12,p=360/b,m=361;for(let U=0;U<b;U++)for(let F=0;F<b;F++){let j=new ht,Q=new Uint32Array(p*p*6);Object.keys(i.attributes).forEach(ke=>j.setAttribute(ke,i.attributes[ke]));let se=0,oe=1e9,pe=-1e9,$=jn[F*p],ue=jn[(F+1)*p],ce=Qn[U*p],ve=Qn[(U+1)*p];for(let ke=U*p;ke<(U+1)*p;ke++)for(let Me=F*p;Me<(F+1)*p;Me++){let je=ke*m+Me,tt=je+m;Q[se++]=je,Q[se++]=tt,Q[se++]=je+1,Q[se++]=tt,Q[se++]=tt+1,Q[se++]=je+1,oe=Math.min(oe,yi[je]),pe=Math.max(pe,yi[je])}j.setIndex(new rt(Q,1)),j.boundingSphere=new Fn(new G(($+ue)/2,(oe+pe)/2,(ce+ve)/2),Math.hypot(ue-$,ve-ce,pe-oe)/2+4),j.boundingBox=new ii(new G($,oe-3,ce),new G(ue,pe+3,ve));let fe=new _e(j,null);fe.receiveShadow=!0,fe.matrixAutoUpdate=!1,g.add(fe)}g.look=U=>{g.material=f(U<1?1:0),g.children.forEach(F=>{F.material=g.material,F.castShadow=U>0})},g.look(Ue.lv),n.add(g);let x=new pn({color:11893066}),y=(U,F)=>{let j=new dr(U,F);return j.deleteAttribute("normal"),j.deleteAttribute("uv"),sd(j)};for(let U=0;U<16;U++){let F=U/16*Math.PI*2+Ge(U,3)*.3,j=820+Ge(U,7)*160,Q=40+Ge(U,9)*90,se=y(1,7),oe=se.attributes.position;for(let $=0;$<oe.count;$++){let ue=oe.getX($),ce=oe.getY($),ve=oe.getZ($),fe=.75+Wt(ue*2+U,ve*2,4)*.6;oe.setXYZ($,ue*fe,Math.max(-.2,ce)*fe*(.6+Ge(U,1)*.5),ve*fe)}se.computeVertexNormals();let pe=new _e(se,x);pe.scale.set(Q*(1.4+Ge(U,4)),Q,Q),pe.position.set(Math.cos(F)*j,Bt(Math.cos(F)*j*.9,Math.sin(F)*j*.9)-6,Math.sin(F)*j),n.add(pe)}let v=new Qe,_=new dn,E=new G,M=new G(0,1,0),S=[],w=(U,F,j,Q,se,oe,pe)=>{let $=pE(n,U,F,se,oe),ue=0;return Q((ce,ve,fe,ke,Me,je,tt)=>ue>=j?!1:(ue++,E.set(ke,Me,je),_.setFromAxisAngle(M,tt),v.compose(A.set(ce,ve,fe),_,E),$.add(v),pe&&Ir.obs(ce,fe,pe*ke),!0)),S.push($.done()),$},R=(U,F)=>{let j=new Jn(U,F,3,1,!0),Q=j.toNonIndexed(),se=[],oe=[],pe=[],$=Q.attributes.position,ue=Q.attributes.normal;for(let ve=0;ve<$.count;ve+=3){let fe=[0,1,2].map(ke=>[$.getX(ve+ke),$.getY(ve+ke),$.getZ(ve+ke)]);fe[0][1]===fe[1][1]&&fe[1][1]===fe[2][1]||new Set(fe.map(String)).size<3||fe.forEach((ke,Me)=>{se.push(...ke),oe.push(ue.getX(ve+Me),ue.getY(ve+Me),ue.getZ(ve+Me)),pe.push(0,0)})}let ce=new ht;return ce.setAttribute("position",new Je(se,3)),ce.setAttribute("normal",new Je(oe,3)),ce.setAttribute("uv",new Je(pe,2)),ce},A=new G,I=(U,F,j)=>Ir.far(U,F)>j&&Math.hypot(U-wl.x,F-wl.z)>(j<2?40:54)&&Math.hypot(U-Al.x,F-Al.z)>40,V=[];for(let U=0;U<16;U++){let F=R(.045,.7+Ge(U,1)*.6);F.translate(0,.4,0),F.rotateZ((Ge(U,2)-.5)*1.5),F.rotateY(U*2.4),F.translate((Ge(U,3)-.5)*.35,0,(Ge(U,4)-.5)*.35),V.push(F)}w(Kt(V),new pn({color:10129228}),700,U=>{for(let F=0;F<5e3;F++){let j=F%2,Q=Math.floor(Ge(F,21)*en),se=(j?6.5+Ge(F,22)*34:0)*(Ge(F,23)>.5?1:-1),oe=j?un[Q].x-fn[Q].z*se:(Ge(F,11)-.5)*1300,pe=j?un[Q].z+fn[Q].x*se:(Ge(F,12)-.5)*1300;if(!I(oe,pe,1.8))continue;let $=.45+Ge(F,13)*.6;if(!U(oe,Bt(oe,pe)-.04,pe,$,$,$,Ge(F,14)*6))break}},150,!1);let C=[],D=[];[[0,0,0],[.5,.7,.5],[-.55,.5,2.6]].forEach(([U,F,j],Q)=>{let se=new at(.07,.17,3.1,6);se.translate(0,1.5,0),se.rotateZ(Q?.42:.08),se.rotateY(j),C.push(se)}),[[0,3.3,0,2.3],[1.5,3,.9,1.6],[-1.4,3.05,-.7,1.7],[.3,3.7,-1,1.4]].forEach(([U,F,j,Q],se)=>{let oe=new dr(1,1+(Ue.lv>1?1:0)),pe=oe.attributes.position;for(let $=0;$<pe.count;$++){let ue=pe.getX($),ce=pe.getY($),ve=pe.getZ($),fe=.82+Wt(ue*3+se*5,ve*3+ce*2,3)*.42;pe.setXYZ($,ue*fe*Q+U,ce*fe*Q*.26+F,ve*fe*Q+j)}oe.computeVertexNormals(),D.push(oe)});let H=[];for(let U=0;H.length<80&&U<3e3;U++){let F=U%3,j=Math.floor(Ge(U,31)*en),Q=(24+Ge(U,32)*50)*(Ge(U,33)>.5?1:-1),se=F?un[j].x-fn[j].z*Q:(Ge(U,34)-.5)*900,oe=F?un[j].z+fn[j].x*Q:(Ge(U,35)-.5)*900;I(se,oe,6.5)&&!H.some(pe=>Math.hypot(pe[0]-se,pe[1]-oe)<14)&&H.push([se,oe,.85+Ge(U,36)*.8,Ge(U,37)*6])}let z=U=>H.forEach(([F,j,Q,se])=>U(F,Bt(F,j)-.1,j,Q,Q,Q,se));w(Kt(C),new pn({color:5914672}),80,z,420,!0,1),w(Kt(D),new pn({color:6713658,flatShading:!0}),80,z,420,!0);let J=[];for(let U=0;U<40;U++){let F=R(.038,.55+Ge(U,71)*.5),j=Ge(U,72)*1.25;F.translate(0,.3,0),F.rotateZ(j),F.rotateY(U*2.4),J.push(F)}w(Kt(J),new pn({color:8223298}),420,U=>{for(let F=0;F<2600;F++){let j=Math.floor(Ge(F,73)*en),Q=(Ge(F,74)-.5)*190,se=un[j].x-fn[j].z*Q,oe=un[j].z+fn[j].x*Q;if(!I(se,oe,2.6))continue;let pe=.8+Ge(F,75)*1.3;if(!U(se,Bt(se,oe)-.05,oe,pe,pe*.85,pe,Ge(F,76)*6))break}},210,!0,.7);let X=y(1,2),ne=X.attributes.position;for(let U=0;U<ne.count;U++){let F=ne.getX(U),j=ne.getY(U),Q=ne.getZ(U),se=.7+Wt(F*1.7+4,Q*1.7+j*1.3,4)*.7;ne.setXYZ(U,F*se,j*se*.7,Q*se)}X.computeVertexNormals();let T=new pn({color:10252106});w(X,T,260,U=>{for(let F=0;F<1500;F++){let j=Math.floor(F/5),Q=Math.floor(Ge(j,51)*en),se=(13+Ge(j,52)*45)*(Ge(j,53)>.5?1:-1),oe=un[Q].x-fn[Q].z*se+(Ge(F,54)-.5)*5,pe=un[Q].z+fn[Q].x*se+(Ge(F,55)-.5)*5;if(!I(oe,pe,4.5))continue;let $=.25+Math.pow(Ge(F,56),3)*1.7;if(!U(oe,Bt(oe,pe)+$*.1,pe,$*1.3,$,$,Ge(F,57)*6))break}},260,!0,1);let B=Ir.pos(-22,-4),Y=new vt(76,76,36,36);Y.rotateX(-Math.PI/2);let O=Y.attributes.position;for(let U=0;U<O.count;U++){let F=O.getX(U)+B.x,j=O.getZ(U)+B.z;O.setY(U,Bt(F,j)+.06),O.setX(U,F),O.setZ(U,j)}Y.computeVertexNormals();let te=new _e(Y,new pn({map:cE(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));te.receiveShadow=!0,n.add(te);let ie=[];for(let U=0;U<en;U+=9)for(let F=-110;F<=110;F+=11){let j=un[U].x-fn[U].z*F+(Ge(U,F)-.5)*8,Q=un[U].z+fn[U].x*F,se=Bt(j,Q);se-(Bt(j+Mt[0]*7,Q+Mt[1]*7)+Bt(j-Mt[0]*7,Q-Mt[1]*7))/2>1.5&&ie.push(new G(j,se,Q))}return{terrain:g,SU:h,crests:ie,veg:S,vx:1e9,vz:0,va:9}}function gE(n,e,t){let i=new nt;i.P=[],n.add(i);let s=new Se({color:5979428,roughness:.95}),r=new Se({color:9067056,roughness:.9}),a=new Se({color:16765562,emissive:16754746,emissiveIntensity:1.4}),o=t?new Se({map:Fa("\u061F","#1b1a4b",256,256,150),roughness:.8}):r,l=(c,u,h,d,f)=>{let g=new _e(c,u);return g.position.set(h,d,f),g.castShadow=g.receiveShadow=!0,g};for(let c=50;c<e;c+=50){let u=Math.round(c/e*en),h=un[u],d=fn[u],f=Bg(u/en),g=h.x-d.z*f,b=h.z+d.x*f,p=new nt;p.position.set(g,Bt(g,b),b),p.lookAt(g-d.x*20,p.position.y,b-d.z*20),[-1.5,1.5].forEach(v=>p.add(l(new at(.08,.1,3.5,8),s,v,1.75,0)));let m=new Se({color:11579568,map:Fa(xu(c)+" \u0643\u0644\u0645","#b5331d",512,256,120),roughness:.8});p.add(l(new Lt(3.2,1.6,.08),[s,s,s,s,m,m],0,2.7,0));let x=l(new Lt(1,1,1),o,.75,.5,1.1),y=l(new Lt(.75,.6,.7),r,-.45,.3,1);x.rotation.y=.3,y.rotation.y=-.4,p.add(x,y,l(new at(.13,.16,.36,8),a,-.45,.78,1)),i.add(p),i.P.push([g,b])}return i}var Fd;function Bd(){if(Fd)return Fd;let n=new Tt(_t(512,256,(e,t,i)=>{e.fillStyle="#8c1f24",e.fillRect(0,0,t,i);for(let s=0;s<4;s++)on(e,0,14+s*64,t,34,s%2?"#8c1f24":"#f4e6cf")}));return n.colorSpace=xt,n.anisotropy=8,Fd={wool:new Se({color:2761504,roughness:1,side:Pt}),wood:new Se({color:7031338,roughness:.9}),lampM:new Se({color:16765562,emissive:16754746,emissiveIntensity:1.6}),ropeM:new Se({color:14272936,roughness:1}),rug:new Se({map:n,roughness:1})}}function kd(n){let e=Bd(),t=new nt,i=new Se({map:sl(Math.round(n/3)),roughness:1,side:Pt}),s=new Se({map:sl(2),roughness:1,side:Pt}),r=Math.round(n/4.6),a=(c,u,h,d,f,g)=>{let b=new _e(c,u);return b.position.set(h,d,f),b.castShadow=!!g,t.add(b),b},o=new vt(n+.8,7.4,n*2,14),l=o.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),h=l.getY(c)/3.7,d=Math.abs(Math.cos(u/n*Math.PI*r));l.setZ(c,2.35+(1-Math.pow(Math.abs(h),1.4))*(1+d*.55)-.12*Math.abs(h))}o.computeVertexNormals(),o.rotateX(-Math.PI/2),a(o,e.wool,0,0,0,1).receiveShadow=!0,a(new vt(n,2.4),i,0,1.2,-3.4,1),[-1,1].forEach(c=>a(new vt(6.8,2.4).rotateY(Math.PI/2),s,c*n/2,1.2,0,1));for(let c=0;c<=r;c++){let u=-n/2+c*n/r;a(new at(.06,.07,2.4,6),e.wood,u,1.2,3.5,1),a(new at(.018,.018,4,4),e.ropeM,u,1.15,5).rotation.x=-.94,c<r&&a(new at(.12,.15,.32,8),e.lampM,u+n/r/2,2.1,2.6)}a(new vt(n-1,5.4).rotateX(-Math.PI/2),e.rug,0,.06,0).receiveShadow=!0;for(let c=0;c<r*2;c++)a(new Lt(1.5,.45,.7),new Se({color:c%2?1776203:13124395,roughness:1}),-n/2+(c+.5)*n/r/2,.3,-2.6);return t}function Hg(){let n=new nt,e=[];for(let i=0;i<5;i++){let s=new _e(new at(.08,.1,1.3,6),new Se({color:3810322}));s.rotation.z=Math.PI/2,s.rotation.y=i*Math.PI/5,s.position.y=.1,n.add(s)}for(let i=0;i<3;i++){let s=new _e(new Jn(.28-i*.06,.9-i*.2,8),new rn({color:[16742938,16756768,16769674][i],transparent:!0,opacity:.9,blending:Vi,depthWrite:!1}));s.position.y=.5,n.add(s),e.push(s)}let t=new _e(new vt(26,26).rotateX(-Math.PI/2),new rn({color:16742946,map:Sr(),transparent:!0,opacity:0,blending:Vi,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6}));return t.position.y=.16,n.add(t),{fire:n,flames:e,glow:t}}function Pd(n){let e=Bd(),t=new Se({color:5909512,emissive:16748324,emissiveIntensity:1.5});n.fog=new bo(1644340,22,95),Vg(n).visible=!0;let i=Wg(n);i.s.visible=i.moon.visible=!0,i.moon.position.set(-3e3,620,-300),i.moon.scale.set(420,420,1);let s=new vt(190,190,150,150).rotateX(-Math.PI/2),r=s.attributes.position;for(let b=0;b<r.count;b++){let p=r.getX(b),m=r.getZ(b),x=Math.hypot(p,m),y=p*.6+m*.8,v=y*.035+Wt(p*.02+4,m*.02,3)*2.4,_=v-Math.floor(v),E=_<.7?ft(0,.7,_):1-ft(.7,1,_);r.setY(b,ft(17,46,x)*(E*7+1.5)+Wt(p*.3,m*.3,2)*.22*ft(4,7,x)-.1)}s.computeVertexNormals();let a=s.attributes.uv;for(let b=0;b<a.count;b++)a.setXY(b,a.getX(b)*22,a.getY(b)*22);let o=La().clone();o.wrapS=o.wrapT=Hn,o.repeat.set(1,1),o.needsUpdate=!0;let l=new _e(s,new Se({color:6964527,roughness:1,normalMap:o,normalScale:new ye(.8,.8),envMapIntensity:.1}));l.receiveShadow=!0,n.add(l);let c=new Tt(_t(1024,1024,(b,p)=>{let m=p/2;b.translate(m,m);let x=(v,_)=>{b.beginPath(),b.arc(0,0,v*m,0,7),b.fillStyle=_,b.fill()},y=(v,_,E,M)=>{b.fillStyle=M;for(let S=0;S<E;S++){b.save(),b.rotate(S/E*Math.PI*2);let w=Math.PI*v*m/E;b.beginPath(),b.moveTo(-w,-v*m),b.lineTo(w,-v*m),b.lineTo(0,-(v+_)*m),b.fill(),b.restore()}};x(1,"#f4e6cf"),y(.945,.05,72,"#1b1a4b"),x(.95,"#8c1f24"),y(.87,.055,60,"#f4e6cf"),x(.872,"#1b1a4b"),x(.85,"#f2a93b"),x(.835,"#8c1f24"),y(.66,.11,40,"#f4e6cf"),y(.66,.07,40,"#1b1a4b"),x(.662,"#f4e6cf"),x(.645,"#c8432b"),x(.6,"#7a1a20"),y(.42,.1,28,"#f2a93b"),x(.422,"#1b1a4b"),x(.4,"#7a1a20")}));c.colorSpace=xt,c.anisotropy=8;let u=new _e(new at(4.3,4.35,.1,72),[new Se({color:16049871,roughness:1}),new Se({map:c,roughness:1,envMapIntensity:.25}),e.wool]);u.position.y=.07,u.receiveShadow=!0,n.add(u);let h=kd(16);h.position.set(-13.5,0,-6.5),h.rotation.y=1.02;let d=kd(11);d.position.set(-4,0,-19),d.rotation.y=.35,n.add(h,d);let f=(b,p,m,x,y)=>{let v=new ds(16752714,x,y,1.7);return v.position.set(b,p,m),n.add(v),v};f(-12.4,2.4,-5.8,34,17),f(-4,2.4,-17.6,26,15);let g=Hg();return g.fire.position.set(-8.2,0,3.4),g.glow.material.opacity=.4,n.add(g.fire),f(-8.2,1.4,3.4,30,26),[.05,1.15,2.2,3.1,4.15,5.2].forEach(b=>{let p=Math.cos(b)*5,m=Math.sin(b)*5,x=new _e(new at(.11,.14,.3,10),t);x.position.set(p,.24,m);let y=new _e(new Jn(.15,.13,10),e.wood);y.position.set(p,.46,m),n.add(x,y)}),g}function bE(n){let e=new nt,t=Fr,i=Lr[en],s=fn[en];e.position.set(t.x+s.x*22,i,t.z+s.z*22),e.rotation.y=Math.atan2(-s.z,s.x);let{wood:r,lampM:a}=Bd(),o=(m,x,y,v)=>{let _=kd(m);_.position.set(x,0,y),_.rotation.y=v,e.add(_)};o(16,-3,-15,0),o(11,14,-8,-1.1),o(11,13,10,-2.1),[-7.4,7.4].forEach(m=>{let x=new _e(new at(.16,.22,7.4,10),r);x.position.set(-14,3.7,m),x.castShadow=!0,e.add(x);let y=new _e(new at(.22,.28,.6,8),a);y.position.set(-14,4.6,m*.93),e.add(y)});let l=new Se({color:11053224,map:Fa("\u0646\u0642\u0637\u0629 \u0627\u0644\u0646\u062C\u0627\u0629","#b5331d",1536,192,112),roughness:.8}),c=new _e(new Lt(.16,1.9,14.8),[l,l,r,r,r,r]);c.position.set(-14,6.3,0),c.castShadow=!0,e.add(c);let u=new _e(new at(.08,.1,11,10),Zt.chrome);u.position.set(4,5.5,-10),e.add(u);let h=new vt(3.2,2,16,8);h.translate(1.6,0,0);let d=new _e(h,new Se({color:13124395,roughness:.8,side:Pt}));d.position.set(4.08,9.8,-10),d.castShadow=!0,e.add(d);let{fire:f,flames:g,glow:b}=Hg();f.position.set(2,0,-3),e.add(f);let p=new Se({color:9071166,roughness:.9});return[[-2,-6],[-3,-5.6],[-2.4,-6.4]].forEach((m,x)=>{let y=new _e(new Lt(1,.7,.8),p);y.position.set(m[0],.35+(x===2?.7:0),m[1]),y.rotation.y=x*.4,y.castShadow=!0,e.add(y)}),n.add(e),{flag:d,flames:g,glow:b,grp:e}}function xE(n){let e=fn[en],t=new at(5.5,1.1,190,28,1,!0);t.translate(0,95,0);let i=new _e(t,new Qt({transparent:!0,depthWrite:!1,side:Pt,uniforms:{k:{value:.4}},vertexShader:"varying float h;varying float f;void main(){h=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float k;varying float h;varying float f;void main(){gl_FragColor=vec4(1.,.9,.66,k*pow(f,1.6)*pow(1.-h,1.5));}"}));return i.position.set(Fr.x+e.x*30,Lr[en]-1,Fr.z+e.z*30),i.frustumCulled=!1,n.add(i),i}function bi(n,e,t,i,s,r){let a=e||900,o=new ht,l=new Float32Array(a*3),c=new Float32Array(a),u=(x,y,v)=>{let _=new rt(y,v);return _.setUsage(Jo),o.setAttribute(x,_),_},h=u("position",l,3),d=u("alpha",c,1),f=new Qt({transparent:!0,depthWrite:!1,uniforms:{map:{value:vE()},color:{value:new Ne(i||14263146)},scale:{value:t||150},op:{value:s||.75},mx:{value:r||240},res:Gg},vertexShader:"attribute float alpha;varying float va;uniform float scale,mx,res;void main(){va=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);float s=scale*(.35+ (1.-alpha)*.9)/-mv.z;va*=smoothstep(.6,3.,-mv.z);gl_PointSize=min(s,mx)*res;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform sampler2D map;uniform vec3 color;uniform float op;varying float va;void main(){float t=texture2D(map,gl_PointCoord).a*va*op;if(t<.004)discard;gl_FragColor=vec4(color,t);}"}),g=new Ls(o,f);g.frustumCulled=!1,g.visible=!1,n.add(g),o.setDrawRange(0,0);let b=[];for(let x=0;x<a;x++)b.push({x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,max:1});let p=0,m=0;return{emit(x,y,v,_,E,M,S,w,R){for(let A=0;A<w;A++){let I;p<a?I=b[p++]:I=b[m=(m+1)%a],I.x=x,I.y=y,I.z=v,I.vx=_+(Math.random()-.5)*S,I.vy=E+Math.random()*S*.6,I.vz=M+(Math.random()-.5)*S,I.life=I.max=R*(.6+Math.random()*.6)}},step(x){if(!p){g.visible&&(g.visible=!1);return}let y=Math.exp(-x*.9);for(let v=0;v<p;v++){let _=b[v];if(_.life-=x,_.life<=0){p--,b[v]=b[p],b[p]=_,v--;continue}_.vy-=3.2*x,_.vx*=y,_.vz*=y,_.x+=_.vx*x,_.y+=_.vy*x,_.z+=_.vz*x,c[v]=_.life/_.max,l[v*3]=_.x,l[v*3+1]=_.y,l[v*3+2]=_.z}g.visible=p>0,o.setDrawRange(0,p),h.clearUpdateRanges(),d.clearUpdateRanges(),h.addUpdateRange(0,p*3),d.addUpdateRange(0,p),h.needsUpdate=d.needsUpdate=!0},mat:f,count:()=>p}}var Fg;function vE(){return Fg||(Fg=Sr())}var Gg={value:1};function yE(n){let e=[1500,2600,4200][Ue.lv],t=new ht,i=new Float32Array(e*6),s=new Float32Array(e*2);for(let a=0;a<e;a++){let o=(Math.random()-.5)*120,l=Math.random()*60,c=(Math.random()-.5)*120;i.set([o,l,c,o,l,c],a*6),s[a*2+1]=1}t.setAttribute("position",new rt(i,3)),t.setAttribute("e",new rt(s,1));let r=new _o(t,new Qt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:new G}},vertexShader:"attribute float e;uniform float t;uniform vec3 c;void main(){vec3 p=position;p.y=mod(p.y-t*42.,60.)-24.;p.x=mod(p.x-c.x+60.,120.)-60.;p.z=mod(p.z-c.z+60.,120.)-60.;p+=c;p.y-=e*1.2;p.x-=e*.22;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.76,.82,.89,.42);}"}));return r.visible=!1,r.frustumCulled=!1,n.add(r),{m:r,step(a,o){r.visible&&(r.material.uniforms.t.value=(r.material.uniforms.t.value+a)%600,r.material.uniforms.c.value.copy(o))}}}function Vg(n){let e=new _e(new an(4600,32,20),new Qt({side:Jt,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;void main(){float h=clamp(normalize(d).y,0.,1.);vec3 c=mix(vec3(.075,.07,.19),vec3(.035,.045,.16),smoothstep(0.,.32,h));c=mix(c,vec3(.01,.013,.06),smoothstep(.25,.9,h));c+=vec3(.12,.06,.05)*exp(-h*16.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));return e.renderOrder=-2,e.visible=!1,n.add(e),e}function ME(n){let e=new _e(new an(4400,32,16,0,Math.PI*2,0,Math.PI/2),new Qt({side:Jt,transparent:!0,depthWrite:!1,uniforms:{c:{value:new Ne(16777215)},t:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 c;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.7;a*=.5;}return s;}void main(){vec3 e=normalize(d);vec2 p=e.xz/(e.y+.09);float f=fb(vec2(p.x*.55+t*.004,p.y*1.7)+fb(p*.8)*.9);float a=smoothstep(.46,.8,f)*smoothstep(.03,.16,e.y)*(1.-.45*smoothstep(.4,1.,e.y));gl_FragColor=vec4(c,a*.75);
#include <colorspace_fragment>
}`}));return e.renderOrder=-1,n.add(e),e}var Ng;function _E(){return Ng||(Ng=new Tt(_t(4,128,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#fff"),i.addColorStop(.5,"#444"),i.addColorStop(1,"#000"),n.fillStyle=i,n.fillRect(0,0,e,t)})))}function Wg(n){let t=new ht,i=new Float32Array(2500*3);for(let a=0;a<2500;a++){let o=Math.random(),l=Math.random()*.48+.02,c=o*Math.PI*2,u=Math.acos(1-l);i.set([Math.sin(u)*Math.cos(c)*4e3,Math.cos(u)*4e3,Math.sin(u)*Math.sin(c)*4e3],a*3)}t.setAttribute("position",new rt(i,3));let s=new Ls(t,new fa({color:16777215,size:2.8,sizeAttenuation:!1,transparent:!0,opacity:.9,fog:!1}));s.visible=!1,n.add(s);let r=new Mo(new ca({map:(()=>{let a=_t(256,256,o=>{let l=o.createRadialGradient(128,128,30,128,128,128);l.addColorStop(0,"rgba(255,250,230,1)"),l.addColorStop(.28,"rgba(255,248,225,1)"),l.addColorStop(.32,"rgba(200,215,255,.35)"),l.addColorStop(1,"rgba(120,140,220,0)"),o.fillStyle=l,o.fillRect(0,0,256,256),o.fillStyle="rgba(200,195,175,.5)",[[110,110,9],[150,135,6],[125,150,5]].forEach(c=>{o.beginPath(),o.arc(c[0],c[1],c[2],0,7),o.fill()})});return new Tt(a)})(),fog:!1,depthWrite:!1}));return r.scale.set(520,520,1),r.position.set(-1500,1300,-2400),r.visible=!1,n.add(r),{s,moon:r}}function SE(n){if(k)return clearTimeout(k.bye),k.host!==n&&(n.appendChild(k.renderer.domElement),n.appendChild(k.labels),k.host=n),k.paused&&(k.paused=!1,k.snap=1),k;let e=new Vs({antialias:Ue.lv>0||(window.devicePixelRatio||1)<1.5,powerPreference:"high-performance"});e.outputColorSpace=xt,e.toneMapping=ms,e.toneMappingExposure=.62,e.shadowMap.enabled=!0,e.shadowMap.type=ps,n.appendChild(e.domElement);let t=Qs("div","nj3l",n),i=new Yn,s=new sn(48,1,.3,6e3);xd();let r=new bs;r.scale.setScalar(5e3),i.add(r);let a=r.material.uniforms;a.turbidity.value=6,a.rayleigh.value=1.6,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.86;let o=new Gi(13624319,12618325,.75);i.add(o);let l=new mr(16773334,3.2);l.castShadow=!0,l.shadow.camera.near=1,l.shadow.camera.far=600,l.shadow.bias=-4e-4,l.shadow.normalBias=.04,l.shadow.autoUpdate=!1,l.shadow.needsUpdate=!0,i.add(l),i.add(l.target);let c=new Ri(16773576,0,70,.42,.55,1.3);i.add(c,c.target),i.fog=new cr(15324338,.0014);let u=mE(i),h=bE(i);i.traverse(I=>{I.isMesh&&I.material&&[].concat(I.material).forEach(V=>{V.isMeshStandardMaterial&&V!==Zt.chrome&&(V.envMapIntensity=.3)})});let d=[.45,.7,1][Ue.lv],f=bi(i,Math.round(1100*d),230,15118972,.85,60),g=bi(i,Math.round(700*d),1500,15981494,.5,[120,190,260][Ue.lv]),b=yE(i),p=Wg(i),m=Vg(i),x=[13124395,15903035,16049871,2062957].map(I=>bi(i,160,260,I,1,90)),y=new Ji(e);k={host:n,renderer:e,labels:t,scene:i,camera:s,sky:r,su:a,hemi:o,sun:l,lamp:c,world:u,camp:h,parts:f,dust:g,rain:b,stars:p,dome:m,clouds:ME(i),conf:x,flare:bi(i,140,2100,15224874,.6,[110,170,230][Ue.lv]),beam:xE(i),spin:bi(i,Math.round(420*d),1500,15252870,.2,[120,200,280][Ue.lv]),stormT:0,near:[],nearT:0,pmrem:y,envs:{},gscene:null,cars:[],state:null,env:"",camPos:new G(300,120,380),camLook:new G(0,0,0),t:0,last:performance.now(),signGoal:0,signs:null,gcar:null,gkey:"",moving:-1,moveUntil:0,paused:!1,W:1,H:1,shT:0,act:0};let v=new ResizeObserver(()=>qg());v.observe(n),k.ro=v,pu(),k.drive=hg(k,{LN:Ir,height:Bt,TL:Tl,sfx:yt,say:Xg}),k.star=k.drive.star,k.camOn=I=>k.cam.on(I),k.inView=(I,V)=>k.cam.inView(I,V),k.cam=ug(k,{height:Bt,LN:Ir,TL:Tl,TT:fn,TY:Lr,NS:en,CTR:Al,el:Qs,esc:bu,sideView:xs}),k.tv=N0(k,{height:Bt,TP:un,TT:fn,TY:Lr,NS:en,TL:Tl,sfx:yt,ar:xu,esc:bu,el:Qs}),k.life=J0(k,{height:Bt,TP:un,TT:fn,NS:en}),jg("day"),Ue.on=pu;let _=e.domElement,E=k;_.addEventListener("webglcontextlost",I=>{if(I.preventDefault(),k===E&&(E.lost=setTimeout(()=>window.dispatchEvent(new Event("njlost")),7e3),Ue.mode==="auto"&&Ue.lv>0)){Ue.lv=0;try{localStorage.setItem("njQa","0")}catch{}}}),_.addEventListener("webglcontextrestored",()=>{k===E&&(clearTimeout(E.lost),E.lost=0,E.envs={},E.env="",pu(),E.state&&Jg(E.state))}),k.hold=1;let M=Qs("div","nj3load",n);M.innerHTML='<div class="njspin"></div><b>\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0628\u0631\u2026</b>';let S=performance.now(),w=()=>{k===E&&(E.hold=0),M.classList.add("off"),setTimeout(()=>M.remove(),700)},R=()=>{if(k!==E)return M.remove();let I=E.state;if(I&&I.mode==="race"&&E.cars.some(H=>!H.obj.userData.lo)&&performance.now()-S<12e3)return setTimeout(R,120);let C=0,D=()=>{C||(C=1,w())};setTimeout(D,6e3);try{e.compileAsync(i,s).then(D,D)}catch{D()}};setTimeout(R,60);let A=()=>{E.raf=requestAnimationFrame(A);let I=performance.now();if(k.paused||document.hidden||k.hold||k.lost){k.last=I;return}let V=k.act<=0&&!k.free&&k.state&&k.state.mode!=="garage";if(V&&I-k.last<31)return;let C=Math.min(.1,(I-k.last)/1e3);k.last=I,Yg(C),Ue.tune(C,V)&&pu()};return A(),k}function pu(){if(!k)return;let n=k.sun.shadow,e=[1024,1024,2048][Ue.lv],t=[30,40,56][Ue.lv];n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map&&(n.map.dispose(),n.map=null)),Object.assign(n.camera,{left:-t,right:t,top:t,bottom:-t}),n.camera.updateProjectionMatrix(),n.needsUpdate=!0,k.world.terrain.look(Ue.lv),k.world.vx=1e9,qg()}function qg(){if(!k)return;let n=k.host.clientWidth||innerWidth,e=k.host.clientHeight||innerHeight;k.W=n,k.H=e;let t=Math.max(.5,Ue.maxDpr()*Ue.dpr);k.renderer.getPixelRatio()!==t&&k.renderer.setPixelRatio(t),k.renderer.setSize(n,e,!1),Gg.value=e*t/700,k.renderer.domElement.style.width="100%",k.renderer.domElement.style.height="100%",k.camera.clearViewOffset(),k.camera.aspect=n/e,k.camera.updateProjectionMatrix()}function Xg(n){let e=n?n.t||n.n+"|"+(n.psi==null?"":Math.round(n.psi)):"";if(k.sk===e)return;k.sk=e,k.cap||(k.cap=Qs("div","nj3cap",k.host));let t=k.cap;t.classList.toggle("on",!!n),n&&(n.t?t.innerHTML="<b>"+bu(n.t)+"</b>":t.innerHTML=n.st.map((i,s)=>'<i class="'+(s<n.n?"ok":s===n.n?"on":"")+'">'+(s<n.n?"\u2713 ":"")+bu(i)+(s===0&&s===n.n&&n.psi!=null?" <u>"+xu(Math.round(n.psi))+"</u>":"")+"</i>").join(""))}function jg(n){if(k.env===n)return;let e=n;k.env=n;let{su:t,sun:i,hemi:s,scene:r,renderer:a,sky:o,stars:l}=k;k.sun.shadow.needsUpdate=!0;let c=32,u=210,h=n.indexOf("day")===0?+(n.charAt(3)||2):-1;if(h>=0&&(n="day"),n==="day"){c=21,t.turbidity.value=1.6,t.rayleigh.value=2.1,t.mieCoefficient.value=.003,i.color.set(16765594),i.intensity=2.5,s.color.set(10273778),s.groundColor.set(10116917),s.intensity=.4,r.fog.color.set(14465420),r.fog.density=9e-4,a.toneMappingExposure=.62,o.visible=!0;let b=[[15,128,2.6,2.6,16762778,2.4,12170470,.6,15316373,.0012],[36,165,1.4,1.9,16771528,2.35,10273778,.45,14468772,8e-4],null,[13,246,4.5,3,16754793,2.6,11115224,.65,14716770,.0013]][h];b&&(c=b[0],u=b[1],t.turbidity.value=b[2],t.rayleigh.value=b[3],i.color.set(b[4]),i.intensity=b[5],s.color.set(b[6]),s.intensity=b[7],r.fog.color.set(b[8]),r.fog.density=b[9])}k.clouds.visible=n==="day",n==="day"&&k.clouds.material.uniforms.c.value.set([16763302,16777215,16773852,16752504][h]),n==="rain"&&(c=25,t.turbidity.value=20,t.rayleigh.value=.2,t.mieCoefficient.value=.05,i.color.set(14081252),i.intensity=1.15,s.color.set(11845836),s.groundColor.set(7232072),s.intensity=.8,r.fog.color.set(9344927),r.fog.density=.0045,a.toneMappingExposure=.45,o.visible=!0),n==="night"&&(c=34,u=40,i.color.set(11847423),i.intensity=2.3,s.color.set(8163286),s.groundColor.set(3816016),s.intensity=1.25,r.fog.color.set(2039872),r.fog.density=.0016,a.toneMappingExposure=1,o.visible=!1);let d=Xi.degToRad(90-c),f=Xi.degToRad(u),g=new G().setFromSphericalCoords(1,d,f);if(t.sunPosition.value.copy(g),k.sunDir=g.clone(),r.background=null,k.dome.visible=n==="night",l.s.visible=l.moon.visible=n==="night",k.rain.m.visible=n==="rain",!k.envs[e]){let b=new Yn,p=null;n==="night"?b.background=new Ne(2897510):n==="rain"?b.background=new Ne(6120813):(p=new bs,p.scale.setScalar(1e3),Object.keys(t).forEach(m=>{p.material.uniforms[m]&&(p.material.uniforms[m].value=t[m].value)}),b.add(p)),k.envs[e]=k.pmrem.fromScene(b,0).texture,p&&(p.geometry.dispose(),p.material.dispose())}ru(k.envs[e],n==="day"?.5:1);{let b={night:[.37,.52,1.5,.1,.1,.2],rain:[.74,.9,1.2,.25,.17,.13]}[n]||[[4.4,4.5,6.2,2.4,1,.4],[6.4,8.4,12,5,2.2,.9],[4.2,6,8.8,3.6,1.5,.5],[3.4,3.7,5.4,2,.9,.4]][h<0?2:h];s.intensity=.5,s.color.setRGB(b[0],b[1],b[2]),s.groundColor.setRGB(b[3],b[4],b[5]);let m={night:null,rain:[2.2,2.4,2.9]}[n]||n==="day"&&[[12,9.6,9.6],[14,16,20.5],[11.5,14.5,18.5],[10.5,8.8,8.8]][h<0?2:h];m&&(i.color.setRGB(m[0],m[1],m[2]),i.intensity=1)}k.fogB=r.fog.density,k.fogC=r.fog.color.clone(),k.world.SU.uGl.value=n==="day"?h===0?.12:.38:n==="night"?.35:0,k.world.SU.uWind.value=n==="rain"?.15:n==="night"?.5:1,k.world.terrain.material.normalScale.setScalar(h===0||h===3?.5:.85),Zt.tailR.emissiveIntensity=n==="night"?2.2:.35}function EE(n,e,t,i,s){let r=n.userData.M,a=Math.cos(i),o=-Math.sin(i),l=-o,c=a,u=r.W/2,h=(r.wx[1]-r.wx[0])/2,d=Bt(e+a*h,t+o*h),f=Bt(e-a*h,t-o*h),g=Bt(e+l*u,t+c*u),b=Bt(e-l*u,t-c*u);n.position.set(e,Math.max((d+f+g+b)/4,Bt(e,t)-.14)-(s||0),t),n.rotation.set(Math.atan2(b-g,r.W)*.9,i,Math.atan2(d-f,h*2),"YZX")}function Od(n){k.scene.remove(n.obj),ou(n.obj),n.tr&&n.tr.drop(),n.lab.remove(),n.pop&&n.pop.d.remove()}function wE(n){let e=k.state,t=e.teams;for(;k.cars.length>t.length;)Od(k.cars.pop());t.forEach((i,s)=>{let r=k.cars[s],a=i.model+"|"+i.paint;if(!r||r.key!==a){r&&Od(r);let u=fl(i.model,i.paint);k.scene.add(u),r=k.cars[s]={obj:u,key:a,slot:s,fresh:1,lab:Qs("div","nj3lab",k.labels),x:0,z:0,yaw:0,s:0,o:0,v:0,acc:0,lat:0,st:0,df:i.frac,tf:i.frac,sink:0,sinkT:0,psi:35,drop:0,slip:0,rock:0,todo:[],fin:0,bp:0,br:0,vp:0,vr:0},r.lab.innerHTML="<b></b><span></span>";let h=vs[i.model]||vs[0];hl(h)||au(h).then(()=>{k&&(k.sun.shadow.needsUpdate=!0)})}let o=r.lab.firstChild,l=r.lab.lastChild,c=i.out?"\u{1F4A7} \u0627\u0646\u0642\u0637\u0639 \u0627\u0644\u0645\u0627\u0621":i.stuck==="sand"?"\u{1F3DC}\uFE0F \u0645\u063A\u0631\u0632\u0629":i.stuck==="rope"?"\u{1FAA2} \u0645\u063A\u0631\u0632\u0629":xu(Math.round(i.km))+" \u0643\u0645";o.style.setProperty("--c",i.col),o.textContent!==i.name&&(o.textContent=i.name),l.textContent!==c&&(l.textContent=c),r.lab.classList.toggle("cur",e.focus===s),r.lab.classList.toggle("out",!!i.out)}),k.drive.sync(e,n)}function bu(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function xu(n){return String(n).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e])}var TE=new Ne(13209429),ts=new G,Pr=new G;function Yg(n){k.tv.step(n);let e=n*k.ts;k.t+=e,PE(e)}function AE(n,e,t,i){let s=n.obj,r=s.userData,a=n.v>.05,o=1-(n.psi-15)/20;n.rock?(n.vx=Math.cos(n.yaw)*n.rock,n.vz=-Math.sin(n.yaw)*n.rock):n.vx=n.vz=0,EE(s,n.x+n.vx,n.z+n.vz,n.yaw,n.sink+(n.drop||0));let l=s.position.y,c=s.rotation.x,u=s.rotation.z;n.y==null?(n.y=l,n.vy=0,n.rx=c,n.rz=u,n.air=0):a?(n.vy-=22*t,n.y+=n.vy*t,n.y<=l?(n.air>.2&&(n.land=1),n.air=0,n.vy=Math.min(2.6,Math.max(-9,(l-n.gy)/Math.max(.004,t))),n.y=l):n.y-l>.12?n.air+=t:n.air=0):(n.y+=(l-n.y)*(1-Math.exp(-t*12)),n.vy=0,n.air=0),n.gy=l;let h=1-Math.exp(-t*(a?9:14));n.rx+=(c-n.rx)*h,n.rz+=(u-n.rz)*h,s.position.y=n.y,s.rotation.x=n.rx,s.rotation.z=n.rz,n.sink>.02&&(s.rotation.z+=n.sink*.2,s.rotation.x+=n.sink*.11*(e%2?1:-1));let d=Math.max(-.05,Math.min(.05,n.acc*.017))+(n.slip>8?Math.sin(k.t*31)*.006:0),f=Math.max(-.05,Math.min(.05,n.lat*.011*(n.st>0?1:-1))),g=Math.min(t,.034);n.vp+=(-70*(n.bp-d)-9*n.vp)*g,n.bp+=n.vp*g,n.vr+=(-70*(n.br-f)-9*n.vr)*g,n.br+=n.vr*g,n.land=Math.max(0,(n.land||0)-t*2.6);let b=Math.min(1,n.v/9)*(1-.5*o);r.body.rotation.z=n.bp+Math.sin(k.t*4.1+e*2)*.008*b,r.body.rotation.x=n.br+Math.sin(k.t*3.3+e)*.011*b,r.body.position.y=Math.sin(k.t*5.3+e)*.02*b+(n.slip>8?Math.sin(k.t*40)*.012:0)-Math.sin(n.land*Math.PI)*.09;let p=r.body.userData.gw;p&&p.forEach(x=>{x.sp.rotation.z-=(n.v/x.R*(n.rev||1)+(x.front?n.slip*.35:n.slip))*t,x.front&&(x.st.rotation.y=n.st+(n.slip>8?Math.sin(k.t*2.6)*.22:0))});let m=n.sink>.05;m&&!r.mounds.visible&&(zg(n.x,n.z),r.berm.material.color.setRGB(_s[0]*1.03,_s[1]*1.03,_s[2]*1.03)),r.mounds.visible=m,m&&(r.mounds.position.set(-n.rock,n.sink*.95+(n.drop||0),0),r.berm.scale.set(1,Math.max(.01,n.sink/.5),1),r.kit.visible=i.stuck==="rope"||!!(n.todo[0]&&(n.todo[0].k==="self"||n.todo[0].k==="tow")),r.mounds.children.forEach(x=>{x.name==="dig"&&(x.visible=n.sink>.24)}))}var RE=()=>{let n=new Jn(4.5,22,20,1,!0);return n.translate(0,-11,0),n.rotateZ(Math.PI/2),n},Ug,kg;function CE(n){let e=new _e(Ug||(Ug=RE()),kg||(kg=new rn({color:16774082,transparent:!0,opacity:.16,map:_E(),blending:Vi,depthWrite:!1,side:Pt})));return e.position.set(n.front,.95,0),e}function Og(n,e,t){let i=k.cars[t],s=k.drive.scene(),r=s&&s.by!=null&&s.by>=0?k.cars[s.by]:null,a=e.mode==="race"||e.mode==="end",o=i;r&&r.help&&r.v+r.slip>(i?i.v+i.slip:0)&&(o=r);let l=o?Math.hypot(k.camera.position.x-o.x,k.camera.position.z-o.z):99,c=e.mode==="garage"?0:Math.max(0,1-Math.hypot(k.camera.position.x-Fr.x,k.camera.position.z-Fr.z)/90);C0(n,{env:e.night?"night":e.rain?"rain":"day",storm:e.mode==="garage"?0:Math.min(1,k.stormT/2),mode:e.mode,t:k.t,title:e.mode==="title",campNear:c,car:a&&o?{v:o.v,acc:o.acc,up:Math.sin(o.rz||0),slip:o.slip,k:Math.max(.25,Math.min(1,16/Math.max(16,l))),id:(e.teams[o.slot]||{}).model||0,on:o.v>.1||o.slip>1||s&&(s.i===o.slot||r===o)}:null})}function PE(n){let e=k.state;if(!e){k.renderer.render(k.scene,k.camera);return}if(e.mode==="garage"){try{Og(n,e,0)}catch{}return UE(n)}let t=e.night,i=e.teams,s=k.camera,r=e.mode!=="title";if(r){let f=Math.max(1,Math.ceil(n/.034));for(let g=0;g<f;g++)k.drive.step(n/f)}let a=r?k.star():-1,o=e.mode==="end"&&e.win>=0?e.win:a>=0?a:e.focus;a>=0&&(k.moving=a,k.moveUntil=k.t+.3),k.act=a>=0||k.cars.some(f=>f.v>.05)||k.stormT>0||e.mode==="end"?1.6:k.act-n,k.lf!==e.focus&&(k.lf=e.focus,k.act=2.5);try{Og(n,e,o)}catch{}let l=s.position,c=[.4,.7,1][Ue.lv];k.cars.forEach((f,g)=>{let b=i[g];if(!b)return;f.rev=(f.help&&f.help.ph===1,1),AE(f,g,n,b);let p=f.obj.userData,m=f.yaw,x=Math.cos(m),y=-Math.sin(m),v=p.M.wx[0],_=f.x,E=f.z,M=Math.hypot(l.x-_,l.z-E),S=f.v>.25;if(vd(f.obj,g===o||f.help||M<[16,42,85][Ue.lv]),!f.tr&&S&&(f.tr=dE(k.scene)),f.tr&&(S&&f.air<.05?f.tr.step(_+x*v,E+y*v,p.M.W*.41+(15-Math.min(35,f.psi))*-8e-4):f.air>=.05&&f.tr.lift()),S&&f.air<.05&&M<170){let R=Math.min(1,f.v/11),A=Math.max(0,Math.sin(f.rz||0));for(f.em=(f.em||0)+n*(70*R+A*110)*c,f.ed=(f.ed||0)+n*(t?9:34)*R*c,f.ew=(f.ew||0)+n*(t||e.rain?0:11*R)*c;f.ew>1;)f.ew--,k.spin.emit(_+x*(p.rear-2.5)+(Math.random()-.5)*2.4,f.y+1.1,E+y*(p.rear-2.5)+(Math.random()-.5)*2.4,x*f.v*.18+Mt[0]*2,1.7,y*f.v*.18+Mt[1]*2,2.2,1,3.4);for(;f.em>1;){f.em--;let I=Math.random()<.5?-1:1,V=Math.random()<.7?v:p.M.wx[1];k.parts.emit(_+x*V+y*I*.85,f.y+.12,E+y*V-x*I*.85,-x*(1.6+R*1.6+A*4)+y*I*1.4,1+R+A*3,-y*(1.6+R*1.6+A*4)-x*I*1.4,1.6,1,.8)}for(;f.ed>1;)f.ed--,k.dust.emit(_+x*(p.rear-.5)+(Math.random()-.5)*1.4,f.y+.45,E+y*(p.rear-.5)+(Math.random()-.5)*1.4,x*f.v*.35+Mt[0]*1.4,1.5,y*f.v*.35+Mt[1]*1.4,1.8,1,2.1)}let w=t&&b.lamp&&!b.out;if(w&&!f.cone&&f.obj.add(f.cone=CE(p)),f.cone&&(f.cone.visible=w),g===o){let R=k.lamp;R.intensity=w?140:0,w&&(R.position.set(_+x*(p.front+.2),f.y+1,E+y*(p.front+.2)),R.target.position.set(_+x*30,f.y-1+Math.sin(f.rz||0)*28,E+y*30))}if(f.fxq){let R=f.fxq;f.fxq=null,f.pop&&f.pop.d.remove();let A=Qs("div","nj3fx",k.labels);A.textContent=R.i,f.pop={d:A,t:0},R.k==="dune"?k.dust.emit(_,f.y+1,E,0,1.4,0,6,16,2.4):R.k!=="storm"&&k.conf[1].emit(_,f.y+2,E,0,3,0,6,45,1.6);try{yt({storm:"storm",dune:"stuck",well:"well",gold:"gold",fuel:"barrel"}[R.k]||"tick")}catch{}}}),s.updateMatrixWorld(),k.world.SU.uT.value=k.t,k.nearT-=n,k.nearT<0&&(k.nearT=.8,k.near=k.world.crests.filter(f=>(f.x-l.x)**2+(f.z-l.z)**2<24e3).slice(0,[10,22,40][Ue.lv])),e.rain||k.near.forEach(f=>{Math.random()<n*4&&k.spin.emit(f.x+(Math.random()-.5)*7,f.y+.2,f.z+(Math.random()-.5)*7,Mt[0]*7,1.7,Mt[1]*7,1.5,1,2.2)}),k.stormT=Math.max(0,k.stormT-n);let u=Math.min(1,k.stormT/1.6)*Math.min(1,(6-k.stormT)/1.2);if(k.fogB&&(k.scene.fog.density=k.fogB+.05*u,k.scene.fog.color.copy(k.fogC).lerp(TE,u*(e.night?.3:.85))),u>.05){let f=k.camLook;for(let g=0;g<4;g++)k.spin.emit(f.x-Mt[0]*18+(Math.random()-.5)*30,f.y+Math.random()*7,f.z-Mt[1]*18+(Math.random()-.5)*30,Mt[0]*22,1.5,Mt[1]*22,3,1,1.8)}if(k.beam.material.uniforms.k.value=(t?.75:e.rain?.5:.55)*(.88+Math.sin(k.t*1.7)*.12),e.mode==="race"&&k.cars.forEach((f,g)=>{let b=i[g];if(!b||!b.stuck||b.out||f.v>.05||f.todo[0]&&f.todo[0].k==="tow"||Math.hypot(l.x-f.x,l.z-f.z)>260)return;f.fl=(f.fl||0)+n*5;let p=f.yaw,m=-5.2,x=3.2*(g%2?1:-1),y=f.x+Math.cos(p)*m+Math.sin(p)*x,v=f.z-Math.sin(p)*m+Math.cos(p)*x;for(;f.fl>1;)f.fl--,k.flare.emit(y,Bt(y,v)+.2,v,Mt[0]*1.6,6.6,Mt[1]*1.6,1.1,1,3.4)}),Math.hypot(l.x-Fr.x,l.z-Fr.z)<240){let f=k.camp.flag.geometry.attributes.position;k.flag0||(k.flag0=f.array.slice());for(let g=0;g<f.count;g++){let b=k.flag0[g*3];f.setZ(g,Math.sin(b*2.4-k.t*6)*.22*(b/3.2)+Math.sin(k.flag0[g*3+1]*3+k.t*4)*.05*(b/3.2))}f.needsUpdate=!0,k.camp.flag.geometry.computeVertexNormals(),k.camp.flames.forEach((g,b)=>{g.scale.set(1+Math.sin(k.t*13+b)*.12,1+Math.sin(k.t*9+b*2)*.25,1+Math.cos(k.t*11+b)*.12)})}if(k.camp.flames.forEach(f=>{f.visible=t}),k.camp.glow.material.opacity=t?.5+Math.sin(k.t*17)*.05+Math.sin(k.t*7.3)*.05:0,e.mode==="end"&&e.win>=0&&k.cars[e.win]&&k.cars[e.win].fin>.5&&Math.random()<n*7){let f=k.cars[e.win].obj.position;k.conf[Math.random()*4|0].emit(f.x+(Math.random()-.5)*9,f.y+6,f.z+(Math.random()-.5)*9,0,3,0,6,25,2.4)}[k.parts,k.dust,k.spin,k.flare,...k.conf].forEach(f=>f.step(n));{let f=k.cars[o]||k.cars[0];k.life.step(n,f&&f.obj.position)}k.free&&r?FE(n):k.cam.step(n),k.dome.position.copy(s.position),k.clouds.position.copy(s.position),k.clouds.material.uniforms.t.value=k.t,k.rain.step(n,s.position),s.updateMatrixWorld();{let f=k.world;s.getWorldDirection(Pr);let g=Math.atan2(Pr.z,Pr.x),b=Math.abs(Math.atan2(Math.sin(g-f.va),Math.cos(g-f.va)));if(Math.hypot(l.x-f.vx,l.z-f.vz)>7||b>.12){f.vx=l.x,f.vz=l.z,f.va=g;let p=Math.hypot(Pr.x,Pr.z)||1;f.veg.forEach(m=>m.pick(l.x,l.z,Pr.x/p,Pr.z/p,[.6,.85,1.2][Ue.lv]))}}IE(e,i,o,n);let h=Math.round(k.camLook.x/3)*3,d=Math.round(k.camLook.z/3)*3;k.shT-=n,h!==k.shx||d!==k.shz?(k.shx=h,k.shz=d,k.sun.target.position.set(h,Math.round(k.camLook.y),d),k.sun.position.copy(k.sun.target.position).addScaledVector(k.sunDir,250),k.sun.shadow.needsUpdate=!0):(k.act>0&&Ue.lv>0||k.shT<0)&&(k.shT=k.act>0?.06:.3,k.sun.shadow.needsUpdate=!0),k.nr||k.renderer.render(k.scene,s)}function IE(n,e,t,i){let s=k.camera,r=k.W,a=k.H,o=xs(r,a),l=n.mode==="end"&&k.tv.live(),c=(u,h)=>{u.__s!==h&&(u.__s=h,u.style.transform=h)};k.cars.forEach((u,h)=>{if(!e[h])return;if(u.pop){u.pop.t+=i,ts.set(u.x,u.y+4.6+u.pop.t*.7,u.z).project(s);let m=u.pop.t;u.pop.d.style.opacity=ts.z<1?Math.max(0,Math.min(1,3-m)).toFixed(2):0,c(u.pop.d,"translate(-50%,-100%) translate("+((ts.x*.5+.5)*r).toFixed(0)+"px,"+((-ts.y*.5+.5)*a).toFixed(0)+"px) scale("+Math.min(1,.3+m*3).toFixed(2)+")"),m>3&&(u.pop.d.remove(),u.pop=null)}ts.set(u.x,u.y+3.2,u.z).project(s);let d=h===t,f=Math.hypot(s.position.x-u.x,s.position.z-u.z),g=ts.z<1&&Math.abs(ts.x)<1.12&&Math.abs(ts.y)<(d?1.5:1.12)&&f<230&&!l&&k.cam.C.k!=="air"&&n.mode!=="title";if(u.lv!==g&&(u.lv=g,u.lab.style.display=g?"":"none"),!g)return;let b=Math.max(d&&!o?r<861?e.length>4?244:214:116:0,(-ts.y*.5+.5)*a);c(u.lab,"translate(-50%,-100%) translate("+((ts.x*.5+.5)*r).toFixed(0)+"px,"+b.toFixed(0)+"px)");let p=f>120?".6":"1";u.lo!==p&&(u.lo=p,u.lab.style.opacity=p)})}function DE(n){if(!k)return!1;if(n=!!n,n===!!k.free)return n;let e=k.renderer.domElement;if(n){let t=new G().subVectors(k.camPos,k.camLook),i=Math.max(6,t.length());k.free={t:k.camLook.clone(),yaw:Math.atan2(t.x,t.z),pit:Math.asin(Math.min(.98,Math.max(.06,t.y/i))),dist:Math.min(i,400),p:new Map,pd:0,keys:{}},e.style.touchAction="none",e.style.cursor="grab",k.fcB||(k.fcB=1,LE(e))}else k.free=null,k.snap=1,e.style.touchAction="",e.style.cursor="";return n}function ja(n,e,t){let i=n.dist*.0017,s=Math.sin(n.yaw),r=Math.cos(n.yaw);n.t.x+=(-r*e-s*t)*i,n.t.z+=(s*e-r*t)*i}function LE(n){let e=()=>k&&k.free;n.addEventListener("pointerdown",s=>{let r=e();if(r){try{n.setPointerCapture(s.pointerId)}catch{}r.p.set(s.pointerId,{x:s.clientX,y:s.clientY,b:s.button,sh:s.shiftKey||s.ctrlKey||s.metaKey}),r.pd=0,n.style.cursor="grabbing"}}),n.addEventListener("pointermove",s=>{let r=e();if(!r||!r.p.has(s.pointerId))return;let a=r.p.get(s.pointerId),o=s.clientX-a.x,l=s.clientY-a.y;if(a.x=s.clientX,a.y=s.clientY,r.p.size>=2){let c=[...r.p.values()],u=Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y);r.pd>0&&u>0&&(r.dist=Math.min(700,Math.max(3,r.dist*r.pd/u))),r.pd=u,ja(r,o/2,l/2)}else a.b===2||a.b===1||a.sh?ja(r,o,l):(r.yaw-=o*.006,r.pit=Math.min(1.45,Math.max(.04,r.pit+l*.005)))});let t=s=>{let r=e();r&&(r.p.delete(s.pointerId),r.pd=0,r.p.size||(n.style.cursor="grab"))};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("wheel",s=>{let r=e();r&&(s.preventDefault(),r.dist=Math.min(700,Math.max(3,r.dist*Math.exp(s.deltaY*.0012))))},{passive:!1}),n.addEventListener("contextmenu",s=>{e()&&s.preventDefault()});let i={ArrowUp:"f",w:"f",W:"f",\u0635:"f",ArrowDown:"b",s:"b",S:"b",\u0633:"b",ArrowLeft:"l",a:"l",A:"l",\u0634:"l",ArrowRight:"r",d:"r",D:"r",\u064A:"r",q:"o",Q:"o","-":"o",e:"i",E:"i","+":"i","=":"i"};addEventListener("keydown",s=>{let r=e(),a=s.target;!r||!i[s.key]||a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)||(r.keys[i[s.key]]=1,s.key.indexOf("Arrow")===0&&s.preventDefault())}),addEventListener("keyup",s=>{let r=e();r&&i[s.key]&&(r.keys[i[s.key]]=0)}),addEventListener("blur",()=>{let s=e();s&&(s.keys={})})}function FE(n){let e=k.free,t=e.keys,i=e.dist*.9*n;t.f&&ja(e,0,-i/(e.dist*.0017)),t.b&&ja(e,0,i/(e.dist*.0017)),t.l&&ja(e,-i/(e.dist*.0017),0),t.r&&ja(e,i/(e.dist*.0017),0),t.o&&(e.dist=Math.min(700,e.dist*Math.exp(n*1.3))),t.i&&(e.dist=Math.max(3,e.dist*Math.exp(-n*1.3))),e.t.x=Math.max(-4e3,Math.min(4e3,e.t.x)),e.t.z=Math.max(-4e3,Math.min(4e3,e.t.z)),e.t.y+=(Bt(e.t.x,e.t.z)+1-e.t.y)*Math.min(1,n*6);let s=Math.cos(e.pit)*e.dist,r=new G(e.t.x+Math.sin(e.yaw)*s,e.t.y+Math.sin(e.pit)*e.dist,e.t.z+Math.cos(e.yaw)*s),a=Bt(r.x,r.z)+1.2;r.y<a&&(r.y=a);let o=1-Math.exp(-n*12);k.camPos.lerp(r,o),k.camLook.lerp(e.t,o);{let l=Bt(k.camPos.x,k.camPos.z)+1.3;k.camPos.y<l&&(k.camPos.y=l)}k.camera.position.copy(k.camPos),k.camera.lookAt(k.camLook)}function NE(){let n=k.gscene=new Yn;k.genv=k.pmrem.fromScene(new Ra,.04).texture,k.gfire=Pd(n);let e=new Ri(16773340,150,40,.42,.8,1.6);e.position.set(4,11,6),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),n.add(e),e.target.position.set(0,0,0),n.add(e.target);let t=new Ri(16753226,70,40,.6,.7,1.6);t.position.set(-7,6,-6),n.add(t);let i=new Ri(9417983,30,40,.7,.8,1.6);i.position.set(-3,5,8),n.add(i),n.add(new Gi(5924016,3810328,.9)),k.turn=new nt,k.turn.position.y=.12,n.add(k.turn),k.gwait=Qs("div","nj3wait",k.host),k.gwait.textContent="\u0646\u062C\u064A\u0628 \u0627\u0644\u0633\u064A\u0627\u0631\u0629\u2026"}function UE(n){k.gscene||NE(),k.env!=="garage"&&(k.env="garage",ru(k.genv,.5));let e=k.state,t=e.garage,i=t.model+"|"+t.paint,s=vs[t.model]||vs[0],r=hl(s);k.gwait.classList.toggle("on",!r),k.gkey!==i&&r?(k.gkey=i,k.gcar&&(k.turn.remove(k.gcar),ou(k.gcar)),k.gcar=fl(t.model,t.paint),k.turn.add(k.gcar)):r||au(s),k.turn.rotation.y+=n*.35,k.camera.fov!==48&&(k.camera.fov=48,k.camera.updateProjectionMatrix());let a=.62+Math.sin(k.t*.2)*.06,o=k.W,l=k.H,c=o/l<.8?14.5:9.4;k.camera.position.set(Math.cos(a)*c,c*.245,Math.sin(a)*c),k.camera.lookAt(0,.9,0),xs(o,l)?k.camera.setViewOffset(o,l,o*.22,0,o,l):o>860?k.camera.setViewOffset(o,l,o*.2,l*.04,o,l):k.camera.setViewOffset(o,l,0,l*.2,o,l),k.gfire.flames.forEach((u,h)=>{u.scale.set(1+Math.sin(k.t*9+h*2)*.15,1+Math.sin(k.t*13+h)*.22,1)});{let u=k.gcar&&k.gcar.userData.body.userData.gw;u&&u.forEach(h=>{h.front&&(h.st.rotation.y=.32)})}k.renderer.toneMappingExposure=1,k.nr||k.renderer.render(k.gscene,k.camera)}function Jg(n){if(!k)return;let e=k.state;k.state=n;try{if(e&&(e.mode==="garage"&&n.mode==="race"&&yt("start"),n.lgn!==e.lgn&&n.log)){let o=n.log.charAt(0);o==="\u2713"?(yt("ok"),n.log.indexOf("\u0644\u062A\u0631")>-1&&setTimeout(()=>yt("fuel"),600)):o==="\u2717"?yt("bad"):n.log.indexOf("\u{1F6D2}")===0?yt("buy"):n.log.indexOf("\u{1F4B0}")===0&&yt("deny")}}catch{}let t=n.mode==="race"||n.mode==="end",i=!!e&&(e.mode==="race"||e.mode==="end"),s=!i;if(k.labels.style.display=t?"":"none",!t&&i&&(k.drive.reset(),k.cam.hide(),Xg(null),k.stormT=0),n.mode==="garage"){k.tv.reset(),k.tv.clear();return}k.gwait&&k.gwait.classList.remove("on"),e&&e.mode==="garage"&&(k.env="",k.gcar&&(k.turn.remove(k.gcar),ou(k.gcar),k.gcar=null,k.gkey="")),n.mode!=="title"&&k.camera.clearViewOffset(),s&&t&&k.cars.forEach(o=>{o.tr&&o.tr.reset()}),(!e||e.mode==="garage"||s!==!t)&&(k.snap=1);let r=n.mode==="title"||n.mode==="end"?3:n.hr==null?2:n.hr;jg(n.night?"night":n.rain?"rain":"day"+r),k.renderer.toneMappingExposure=n.night?1.25:n.rain?.95:[.62,.4,.5,.72][r];let a=n.goal+(n.sur?"s":"");if(k.signGoal!==a&&(k.signs&&(k.scene.remove(k.signs),k.signs.traverse(o=>{o.geometry&&o.geometry.dispose()})),k.signs=gE(k.scene,n.goal,n.sur),k.signP=k.signs.P,k.signGoal=a),wE(s),!e||e.mode!==n.mode)if(n.mode==="end"&&e&&e.mode==="race"&&n.win>=0&&n.teams[n.win]&&n.teams[n.win].frac>=.999&&!k.free)k.tv.startFin(n.win);else{if(k.tv.reset(),n.mode==="end"&&e&&e.mode==="race")try{yt("win")}catch{}n.mode!=="end"&&k.tv.clear()}k.tv.fresh()}function kE(){k&&(k.tv.live()&&k.tv.endFin(),k.paused||(clearTimeout(k.bye),k.bye=setTimeout(OE,12e4)),k.paused=!0,ru(null),k.env="")}function OE(){if(!k||!k.paused)return;let n=k;cancelAnimationFrame(n.raf),n.ro.disconnect(),Ue.on=null,k.cars.forEach(Od);let e=new Set;[n.scene,n.gscene].filter(Boolean).forEach(i=>i.traverse(s=>{s.geometry&&e.add(s.geometry),[].concat(s.material||[]).forEach(r=>{e.add(r)})})),e.forEach(i=>{try{i.dispose()}catch{}}),k=null,n.renderer.dispose(),n.renderer.forceContextLoss(),n.host.innerHTML=""}window.addEventListener("pointerdown",()=>{try{Js()}catch{}},{once:!1,passive:!0});window.addEventListener("keydown",()=>{try{Js()}catch{}},{passive:!0});window.NJ3D={_r:()=>k,_f:Yg,freeCam:DE,freeOn:()=>!!(k&&k.free),sfx:yt,mute:_r,muted:Da,vol:id,quality:n=>(n&&Ue.set(n),Ue.mode),camDist:n=>(n&&(Ue.setCam(n),k&&k.cam.C.i>=0&&(k.cam.C.i=-1,k.snap=1)),Ue.cam),mount:SE,setState:Jg,unmount:kE,models:vs.length,ids:vs.map(n=>n.id)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
