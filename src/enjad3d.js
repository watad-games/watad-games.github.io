(()=>{var ap=0,uu=1,op=2;var To=1,la=2,ha=3,Di=0,Jt=1,Ot=2,fr=0,ua=1,as=2,du=3,fu=4,cp=5;var pr=100,lp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,pu=204,mu=205,xp=206,bp=207,_p=208,yp=209,vp=210,Mp=211,Ep=212,Sp=213,Tp=214,Cc=0,Pc=1,Ic=2,Kr=3,Lc=4,Dc=5,Nc=6,Fc=7,rl=0,wp=1,Ap=2,Ni=0,gu=1,xu=2,bu=3,Ds=4,_u=5,yu=6,vu=7,Jh="attached",Rp="detached",Mu=300,mr=301,da=302,al=303,ol=304,on=1e3,zn=1001,Yr=1002,nn=1003,cl=1004;var gr=1005;var hn=1006,fa=1007;var ri=1008;var Xn=1009,Eu=1010,Su=1011,pa=1012,ll=1013,mi=1014,ei=1015,gi=1016,hl=1017,ul=1018,xr=1020,Tu=35902,wu=35899,Au=1021,Ru=1022,ai=1023,Ji=1026,os=1027,dl=1028,fl=1029,Ns=1030,pl=1031;var ml=1033,wo=33776,Ao=33777,Ro=33778,Co=33779,gl=35840,xl=35841,bl=35842,_l=35843,yl=36196,vl=37492,Ml=37496,El=37488,Sl=37489,Po=37490,Tl=37491,wl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Fl=37817,Ul=37818,Ol=37819,Bl=37820,kl=37821,Hl=36492,zl=36494,Gl=36495,Vl=36283,Wl=36284,Io=36285,ql=36286;var Qs=2300,er=2301,Ac=2302,Zh=2303,$h=2400,Qh=2401,eu=2402,Cp=2500;var Cu=0,Lo=1,ma=2,Pp=3200;var Do=0,Ip=1,oi="",lt="srgb",On="srgb-linear",Ka="linear",Dt="srgb";var Rc=7680;var Lp=519,Dp=512,Np=513,Fp=514,Pu=515,Up=516,Op=517,Iu=518,Lu=519,Du=35044;var Nu="300 es",ni=2e3,Jr=2001;function D0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=Zr("canvas");return i.style.display="block",i}var df={},$r=null;function Ya(...i){let e="THREE."+i.shift();$r?$r("log",e,...i):console.log(e,...i)}function kp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=kp(i);let e="THREE."+i.shift();if($r)$r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=kp(i);let e="THREE."+i.shift();if($r)$r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $s(...i){let e=i.join(" ");e in df||(df[e]=!0,qe(...i))}function Hp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zp={[Cc]:Cc,[Ic]:Nc,[Lc]:Lc,[Kr]:Dc,[Pc]:Pc,[Nc]:Ic,[Fc]:Fc,[Dc]:Kr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ff=1234567,Wa=Math.PI/180,tr=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Fu(i,e){return(i%e+e)%e}function F0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function U0(i,e,t){return i!==e?(t-i)/(e-i):0}function qa(i,e,t){return(1-t)*i+t*e}function O0(i,e,t,n){return qa(i,e,1-Math.exp(-t*n))}function B0(i,e=1){return e-Math.abs(Fu(i,e*2)-e)}function k0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function H0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function z0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function G0(i,e){return i+Math.random()*(e-i)}function V0(i){return i*(.5-Math.random())}function W0(i){i!==void 0&&(ff=i);let e=ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q0(i){return i*Wa}function X0(i){return i*tr}function j0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function K0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Y0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ou(i,e){if(e.constructor===Float32Array)return i;let t=Xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bu(i,e){if(e.constructor===Float32Array)return i;let t=Xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fi={DEG2RAD:Wa,RAD2DEG:tr,generateUUID:xi,clamp:xt,euclideanModulo:Fu,mapLinear:F0,inverseLerp:U0,lerp:qa,damp:O0,pingpong:B0,smoothstep:k0,smootherstep:H0,randInt:z0,randFloat:G0,randFloatSpread:V0,seededRandom:W0,degToRad:q0,radToDeg:X0,isPowerOfTwo:j0,ceilPowerOfTwo:K0,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:Y0,normalize:Bu,denormalize:Ou},oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);m=Math.sin(m*b)/v,o=Math.sin(o*b)/v,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mh.copy(this).projectOnVector(e),this.sub(Mh)}reflect(e){return this.sub(Mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new I,pf=new un,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],v=s[4],y=s[7],S=s[2],M=s[5],_=s[8];return r[0]=a*x+o*b+l*S,r[3]=a*g+o*v+l*M,r[6]=a*m+o*y+l*_,r[1]=c*x+h*b+u*S,r[4]=c*g+h*v+u*M,r[7]=c*m+h*y+u*_,r[2]=d*x+f*b+p*S,r[5]=d*g+f*v+p*M,r[8]=d*m+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new at,mf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),i}var bt=J0();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=Zr("canvas")),Cr.width=e.width,Cr.height=e.height;let s=Cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Z0=0,Qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sh(s[a].image)):r.push(Sh(s[a]))}else r=Sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var $0=0,Th=new I,dn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=hn,a=ri,o=ai,l=Xn,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=xi(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Mu;dn.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,S=(m+1)/2,M=(h+d)/4,_=(u+x)/4,E=(p+g)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=_/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ja=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q0,e,eg)}lookAt(e,t,n){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ys.crossVectors(n,Kn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ys.crossVectors(n,Kn)),ys.normalize(),Zo.crossVectors(Kn,ys),s[0]=ys.x,s[4]=Zo.x,s[8]=Kn.x,s[1]=ys.y,s[5]=Zo.y,s[9]=Kn.y,s[2]=ys.z,s[6]=Zo.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],v=n[7],y=n[11],S=n[15],M=s[0],_=s[4],E=s[8],L=s[12],C=s[1],R=s[5],N=s[9],H=s[13],D=s[2],k=s[6],V=s[10],q=s[14],ne=s[3],J=s[7],X=s[11],$=s[15];return r[0]=a*M+o*C+l*D+c*ne,r[4]=a*_+o*R+l*k+c*J,r[8]=a*E+o*N+l*V+c*X,r[12]=a*L+o*H+l*q+c*$,r[1]=h*M+u*C+d*D+f*ne,r[5]=h*_+u*R+d*k+f*J,r[9]=h*E+u*N+d*V+f*X,r[13]=h*L+u*H+d*q+f*$,r[2]=p*M+x*C+g*D+m*ne,r[6]=p*_+x*R+g*k+m*J,r[10]=p*E+x*N+g*V+m*X,r[14]=p*L+x*H+g*q+m*$,r[3]=b*M+v*C+y*D+S*ne,r[7]=b*_+v*R+y*k+S*J,r[11]=b*E+v*N+y*V+S*X,r[15]=b*L+v*H+y*q+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=l*f-c*d,v=o*f-c*u,y=o*d-l*u,S=a*f-c*h,M=a*d-l*h,_=a*u-o*h;return t*(x*b-g*v+m*y)-n*(p*b-g*S+m*M)+s*(p*v-x*S+m*_)-r*(p*y-x*M+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-n*a,v=t*l-s*a,y=t*c-r*a,S=n*l-s*o,M=n*c-r*o,_=s*c-r*l,E=h*x-u*p,L=h*g-d*p,C=h*m-f*p,R=u*g-d*x,N=u*m-f*x,H=d*m-f*g,D=b*H-v*N+y*R+S*C-M*L+_*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(o*H-l*N+c*R)*k,e[1]=(s*N-n*H-r*R)*k,e[2]=(x*_-g*M+m*S)*k,e[3]=(d*M-u*_-f*S)*k,e[4]=(l*C-a*H-c*L)*k,e[5]=(t*H-s*C+r*L)*k,e[6]=(g*y-p*_-m*v)*k,e[7]=(h*_-d*y+f*v)*k,e[8]=(a*N-o*C+c*E)*k,e[9]=(n*C-t*N-r*E)*k,e[10]=(p*M-x*y+m*b)*k,e[11]=(u*y-h*M-f*b)*k,e[12]=(o*L-a*R-l*E)*k,e[13]=(t*R-n*L+s*E)*k,e[14]=(x*v-p*S-g*b)*k,e[15]=(h*S-u*v+d*b)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,b=l*c,v=l*h,y=l*u,S=n.x,M=n.y,_=n.z;return s[0]=(1-(x+m))*S,s[1]=(f+y)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+m))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(p+v)*_,s[9]=(g-b)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),l=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,u=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ni)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Jr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ni)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Jr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pr=new I,hi=new Ke,Q0=new I(0,0,0),eg=new I(1,1,1),ys=new I,Zo=new I,Kn=new I,xf=new Ke,bf=new un,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tg=0,_f=new I,Ir=new un,Gi=new Ke,$o=new I,Ia=new I,ng=new I,ig=new un,yf=new I(1,0,0),vf=new I(0,1,0),Mf=new I(0,0,1),Ef={type:"added"},sg={type:"removed"},Lr={type:"childadded",child:null},wh={type:"childremoved",child:null},Gt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new ii,n=new un,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new at}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ia,$o,this.up):Gi.lookAt($o,Ia,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ef),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sg),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ef),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new I(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var it=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Fu(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ah(a,r,e+1/3),this.g=Ah(a,r,e),this.b=Ah(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=Gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return bt.workingToColorSpace(Cn.copy(this),e),Math.round(xt(Cn.r*255,0,255))*65536+Math.round(xt(Cn.g*255,0,255))*256+Math.round(xt(Cn.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=lt){bt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(Qo);let n=qa(vs.h,Qo.h,t),s=qa(vs.s,Qo.s,t),r=qa(vs.l,Qo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Pe;Pe.NAMES=Gp;var nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},$a=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zn=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new I,Vi=new I,Rh=new I,Wi=new I,Dr=new I,Nr=new I,Sf=new I,Ch=new I,Ph=new I,Ih=new I,Lh=new Ut,Dh=new Ut,Nh=new Ut,Ki=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Vi.subVectors(n,t),Rh.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Vi),l=ui.dot(Rh),c=Vi.dot(Vi),h=Vi.dot(Rh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,n),Nh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lh,r.x),a.addScaledVector(Dh,r.y),a.addScaledVector(Nh,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Vi.subVectors(e,t),ui.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ui.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,n),Nr.subVectors(r,n),Ch.subVectors(e,n);let l=Dr.dot(Ch),c=Nr.dot(Ch);if(l<=0&&c<=0)return t.copy(n);Ph.subVectors(e,s);let h=Dr.dot(Ph),u=Nr.dot(Ph);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Dr,a);Ih.subVectors(e,r);let f=Dr.dot(Ih),p=Nr.dot(Ih);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Nr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Sf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Sf,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(Dr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),tc.subVectors(this.max,La),Fr.subVectors(e.a,La),Ur.subVectors(e.b,La),Or.subVectors(e.c,La),Ms.subVectors(Ur,Fr),Es.subVectors(Or,Ur),Ks.subVectors(Fr,Or);let t=[0,-Ms.z,Ms.y,0,-Es.z,Es.y,0,-Ks.z,Ks.y,Ms.z,0,-Ms.x,Es.z,0,-Es.x,Ks.z,0,-Ks.x,-Ms.y,Ms.x,0,-Es.y,Es.x,0,-Ks.y,Ks.x,0];return!Fh(t,Fr,Ur,Or,tc)||(t=[1,0,0,0,1,0,0,0,1],!Fh(t,Fr,Ur,Or,tc))?!1:(nc.crossVectors(Ms,Es),t=[nc.x,nc.y,nc.z],Fh(t,Fr,Ur,Or,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new I,new I,new I,new I,new I,new I,new I,new I],di=new I,ec=new $n,Fr=new I,Ur=new I,Or=new I,Ms=new I,Es=new I,Ks=new I,La=new I,tc=new I,nc=new I,Ys=new I;function Fh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var an=new I,ic=new oe,ag=0,Ft=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Xl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bu(e,this.array)}};var Qa=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},og=new $n,Da=new I,Uh=new I,Gn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):og.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);let t=Da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(Uh)),this.expandByPoint(Da.copy(e.center).sub(Uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cg=0,ti=new Ke,Oh=new Gt,Br=new I,Yn=new $n,Na=new $n,bn=new I,Et=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D0(e)?eo:Qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Yn.min,Na.min),Yn.expandByPoint(bn),bn.addVectors(Yn.max,Na.max),Yn.expandByPoint(bn)):(Yn.expandByPoint(Na.min),Yn.expandByPoint(Na.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(e,c),bn.add(Br)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let h=new I,u=new I,d=new I,f=new oe,p=new oe,x=new oe,g=new I,m=new I;function b(L,C,R){c[L]=c[C]=c[R]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[L].add(g),o[C].add(g),o[R].add(g),l[L].add(m),l[C].add(m),l[R].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,C=v.length;L<C;++L){let R=v[L],N=R.start,H=R.count;for(let D=N,k=N+H;D<k;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new I,S=new I,M=new I,_=new I;function E(L){M.fromBufferAttribute(s,L),_.copy(M);let C=o[L];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(_,C);let N=S.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,N)}for(let L=0,C=n.count;L<C;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Du,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new I,ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Xl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bu(e,this.data.array)}},Bh=new I,lg=new I,hg=new at,fi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bh.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hg.getNormalMatrix(e),s=this.coplanarPoint(Bh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ug=0,Pn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=ua,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ta=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kr,Fa=new I,Hr=new I,zr=new I,Gr=new oe,Ua=new oe,Vp=new Ke,sc=new I,Oa=new I,rc=new I,wf=new oe,kh=new oe,Af=new oe,to=class extends Gt{constructor(e=new ta){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ir(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new ws(n,3,0,!1)),kr.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=kr,this.material=e,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),Vp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ac(sc.set(-.5,-.5,0),zr,a,Hr,s,r),ac(Oa.set(.5,-.5,0),zr,a,Hr,s,r),ac(rc.set(.5,.5,0),zr,a,Hr,s,r),wf.set(0,0),kh.set(1,0),Af.set(1,1);let o=e.ray.intersectTriangle(sc,Oa,rc,!1,Fa);if(o===null&&(ac(Oa.set(-.5,.5,0),zr,a,Hr,s,r),kh.set(0,1),o=e.ray.intersectTriangle(sc,rc,Oa,!1,Fa),o===null))return;let l=e.ray.origin.distanceTo(Fa);l<e.near||l>e.far||t.push({distance:l,point:Fa.clone(),uv:Ki.getInterpolation(Fa,sc,Oa,rc,wf,kh,Af,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ac(i,e,t,n,s,r){Gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*Gr.x-s*Gr.y,Ua.y=s*Gr.x+r*Gr.y):Ua.copy(Gr),i.copy(e),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(Vp)}var Xi=new I,Hh=new I,oc=new I,cc=new I,sr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hh.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(Hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=cc.dot(this.direction),l=-cc.dot(oc),c=cc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hh).addScaledVector(oc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,b=n.y-a.y,v=n.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),_,E,L,C,R,N,H,D,k,V,q,ne;if(y>=S&&y>=M?(L=l,N=u,k=p,ne=m,l>=0?(_=c,E=h,C=d,R=f,H=x,D=g,V=b,q=v):(_=h,E=c,C=f,R=d,H=g,D=x,V=v,q=b)):S>=M?(L=c,N=d,k=x,ne=b,c>=0?(_=h,E=l,C=f,R=u,H=g,D=p,V=v,q=m):(_=l,E=h,C=u,R=f,H=p,D=g,V=m,q=v)):(L=h,N=f,k=g,ne=v,h>=0?(_=l,E=c,C=u,R=d,H=p,D=x,V=m,q=b):(_=c,E=l,C=d,R=u,H=x,D=p,V=b,q=m)),L===0)return null;let J=_/L,X=E/L,$=1/L,G=C-J*N,W=R-X*N,U=H-J*k,Y=D-X*k,te=V-J*ne,de=q-X*ne,ue=te*Y-de*U,Me=G*de-W*te,ot=U*W-Y*G;if(s){if(ue<0||Me<0||ot<0)return null}else if((ue<0||Me<0||ot<0)&&(ue>0||Me>0||ot>0))return null;let Ce=ue+Me+ot;if(Ce===0)return null;let We=$*(ue*N+Me*k+ot*ne);return(Ce>0?We<0:We>0)?null:this.at(We/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rf=new Ke,Js=new sr,lc=new Gn,Cf=new I,hc=new I,uc=new I,dc=new I,zh=new I,fc=new I,Pf=new I,pc=new I,he=class extends Gt{constructor(e=new Et,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(zh.fromBufferAttribute(u,e),a?fc.addScaledVector(zh,h):fc.addScaledVector(zh.sub(t),h))}t.add(fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(lc.containsPoint(Js.origin)===!1&&(Js.intersectSphere(lc,Cf)===null||Js.origin.distanceToSquared(Cf)>(e.far-e.near)**2))&&(Rf.copy(r).invert(),Js.copy(e.ray).applyMatrix4(Rf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,S=v;y<S;y+=3){let M=o.getX(y),_=o.getX(y+1),E=o.getX(y+2);s=mc(this,m,e,n,c,h,u,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);s=mc(this,a,e,n,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,S=v;y<S;y+=3){let M=y,_=y+1,E=y+2;s=mc(this,m,e,n,c,h,u,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,v=g+1,y=g+2;s=mc(this,a,e,n,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function dg(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;pc.copy(o),pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pc);return c<t.near||c>t.far?null:{distance:c,point:pc.clone(),object:i}}function mc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,hc),i.getVertexPosition(l,uc),i.getVertexPosition(c,dc);let h=dg(i,e,t,n,hc,uc,dc,Pf);if(h){let u=new I;Ki.getBarycoord(Pf,hc,uc,dc,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,o,l,c,u,new oe)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,o,l,c,u,new oe)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Ki.getNormal(hc,uc,dc,d.normal),h.face=d,h.barycoord=u}return h}var Ba=new Ut,If=new Ut,Lf=new Ut,fg=new Ut,Df=new Ke,gc=new I,Gh=new Gn,Nf=new Ke,Vh=new sr,no=class extends he{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(s),e.ray.intersectsSphere(Gh)!==!1&&(Nf.copy(s).invert(),Vh.copy(e.ray).applyMatrix4(Nf),!(this.boundingBox!==null&&Vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;If.fromBufferAttribute(s.attributes.skinIndex,e),Lf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ba.copy(t),t.set(0,0,0,0)):(Ba.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ba.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Lf.getComponent(r);if(a!==0){let o=If.getComponent(r);Df.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(fg.copy(Ba).applyMatrix4(Df),a)}}return t.isVector4&&(t.w=Ba.w),t.applyMatrix4(this.bindMatrixInverse)}},na=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ia=class extends dn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Ke,pg=new Ke,io=class i{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:pg;Ff.multiplyMatrices(o,t[r]),Ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ia(t,e,e,ai,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new na),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Zi=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Ke,Uf=new Ke,xc=[],Of=new $n,mg=new Ke,ka=new he,Ha=new Gn,Vn=class extends he{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Of.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Ha.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(n),e.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Uf.multiplyMatrices(n,Vr),ka.matrixWorld=Uf,ka.raycast(e,xc);for(let a=0,o=xc.length;a<o;a++){let l=xc[a];l.instanceId=r,l.object=this,t.push(l)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(s*this.count),s,this.count,dl,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zs=new Gn,gg=new oe(.5,.5),bc=new I,As=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,m-p,S-b).normalize(),s[1].setComponents(c+a,f+h,m+p,S+b).normalize(),s[2].setComponents(c+o,f+u,m+x,S+v).normalize(),s[3].setComponents(c-o,f-u,m-x,S-v).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,S-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,S-y).normalize(),t===ni)s[5].setComponents(c+l,f+d,m+g,S+y).normalize();else if(t===Jr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=gg.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bf=new Ke,kc=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Bf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Rs=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new I,zc=new I,kf=new Ke,za=new sr,_c=new Gn,Wh=new I,Hf=new I,rr=class extends Gt{constructor(e=new Et,t=new Rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hc.fromBufferAttribute(t,s-1),zc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hc.distanceTo(zc);e.setAttribute("lineDistance",new Ze(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;kf.copy(s).invert(),za.copy(e.ray).applyMatrix4(kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),b=h.getX(x+1),v=yc(this,e,za,l,m,b,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=yc(this,e,za,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=yc(this,e,za,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=yc(this,e,za,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Hc.fromBufferAttribute(o,s),zc.fromBufferAttribute(o,r),t.distanceSqToSegment(Hc,zc,Wh,Hf)>n)return;Wh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wh);if(!(c<e.near||c>e.far))return{distance:c,point:Hf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zf=new I,Gf=new I,ar=class extends rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zf.fromBufferAttribute(t,s),Gf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zf.distanceTo(Gf);e.setAttribute("lineDistance",new Ze(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},so=class extends rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Cs=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new Ke,tu=new sr,vc=new Gn,Mc=new I,Ps=class extends Gt{constructor(e=new Et,t=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Vf.copy(s).invert(),tu.copy(e.ray).applyMatrix4(Vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Mc.fromBufferAttribute(u,g),Wf(Mc,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Mc.fromBufferAttribute(u,p),Wf(Mc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wf(i,e,t,n,s,r,a){let o=tu.distanceSqToPoint(i);if(o<t){let l=new I;tu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ro=class extends dn{constructor(e=[],t=mr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},St=class extends dn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends dn{constructor(e,t,n=mi,s,r,a,o=nn,l=nn,c,h=Ji,u=1){if(h!==Ji&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ao=class extends $i{constructor(e,t=mi,n=mr,s,r,a=nn,o=nn,l,c=Ji){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xe=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function p(x,g,m,b,v,y,S,M,_,E,L){let C=y/_,R=S/E,N=y/2,H=S/2,D=M/2,k=_+1,V=E+1,q=0,ne=0,J=new I;for(let X=0;X<V;X++){let $=X*R-H;for(let G=0;G<k;G++){let W=G*C-N;J[x]=W*b,J[g]=$*v,J[m]=D,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[m]=M>0?1:-1,h.push(J.x,J.y,J.z),u.push(G/_),u.push(1-X/E),q+=1}}for(let X=0;X<E;X++)for(let $=0;$<_;$++){let G=d+$+k*X,W=d+$+k*(X+1),U=d+($+1)+k*(X+1),Y=d+($+1)+k*X;l.push(G,W,Y),l.push(W,U,Y),ne+=6}o.addGroup(f,ne,L),f+=ne,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wi=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rt=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function b(){let y=new I,S=new I,M=0,_=(t-e)/n;for(let E=0;E<=r;E++){let L=[],C=E/r,R=C*(t-e)+e;for(let N=0;N<=s;N++){let H=N/s,D=H*l+o,k=Math.sin(D),V=Math.cos(D);S.x=R*k,S.y=-C*n+g,S.z=R*V,u.push(S.x,S.y,S.z),y.set(k,_,V).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-C),L.push(p++)}x.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let C=x[L][E],R=x[L+1][E],N=x[L+1][E+1],H=x[L][E+1];(e>0||L!==0)&&(h.push(C,R,H),M+=3),(t>0||L!==r-1)&&(h.push(R,N,H),M+=3)}c.addGroup(m,M,0),m+=M}function v(y){let S=p,M=new oe,_=new I,E=0,L=y===!0?e:t,C=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let R=p;for(let N=0;N<=s;N++){let D=N/s*l+o,k=Math.cos(D),V=Math.sin(D);_.x=L*V,_.y=g*C,_.z=L*k,u.push(_.x,_.y,_.z),d.push(0,C,0),M.x=k*.5+.5,M.y=V*.5*C+.5,f.push(M.x,M.y),p++}for(let N=0;N<s;N++){let H=S+N,D=R+N;y===!0?h.push(D,D+1,H):h.push(D+1,D,H),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},In=class i extends rt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gc=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new I,y=new I,S=new I;for(let M=0;M<t.length;M+=3)f(t[M+0],v),f(t[M+1],y),f(t[M+2],S),l(v,y,S,b)}function l(b,v,y,S){let M=S+1,_=[];for(let E=0;E<=M;E++){_[E]=[];let L=b.clone().lerp(y,E/M),C=v.clone().lerp(y,E/M),R=M-E;for(let N=0;N<=R;N++)N===0&&E===M?_[E][N]=L:_[E][N]=L.clone().lerp(C,N/R)}for(let E=0;E<M;E++)for(let L=0;L<2*(M-E)-1;L++){let C=Math.floor(L/2);L%2===0?(d(_[E][C+1]),d(_[E+1][C]),d(_[E][C])):(d(_[E][C+1]),d(_[E+1][C+1]),d(_[E+1][C]))}}function c(b){let v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(b),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let b=new I;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let y=g(b)/2/Math.PI+.5,S=m(b)/Math.PI+.5;a.push(y,1-S)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let v=a[b+0],y=a[b+2],S=a[b+4],M=Math.max(v,y,S),_=Math.min(v,y,S);M>.9&&_<.1&&(v<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,v){let y=b*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let b=new I,v=new I,y=new I,S=new I,M=new oe,_=new oe,E=new oe;for(let L=0,C=0;L<r.length;L+=9,C+=6){b.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),M.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),S.copy(b).add(v).add(y).divideScalar(3);let R=g(S);x(M,C+0,b,R),x(_,C+2,v,R),x(E,C+4,y,R)}}function x(b,v,y,S){S<0&&b.x===1&&(a[v]=b.x-1),y.x===0&&y.z===0&&(a[v]=S/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends sa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qf=new I,Xf=new I,qh=new ku,Xh=new ku,jh=new ku,Ai=class extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xf.subVectors(s[0],s[1]).add(s[0]),c=Xf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),qh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Xh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),jh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),jh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(qh.calc(l),Xh.calc(l),jh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function xg(i,e){let t=1-i;return t*t*e}function bg(i,e){return 2*(1-i)*i*e}function _g(i,e){return i*i*e}function Xa(i,e,t,n){return xg(i,e)+bg(i,t)+_g(i,n)}function yg(i,e){let t=1-i;return t*t*t*e}function vg(i,e){let t=1-i;return 3*t*t*i*e}function Mg(i,e){return 3*(1-i)*i*i*e}function Eg(i,e){return i*i*i*e}function ja(i,e,t,n,s){return yg(i,e)+vg(i,t)+Mg(i,n)+Eg(i,s)}var co=class extends Qn{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ja(e,s.x,r.x,a.x,o.x),ja(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends Qn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ja(e,s.x,r.x,a.x,o.x),ja(e,s.y,r.y,a.y,o.y),ja(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends Qn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends Qn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Qn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xa(e,s.x,r.x,a.x),Xa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Qn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xa(e,s.x,r.x,a.x),Xa(e,s.y,r.y,a.y),Xa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jf(o,l.x,c.x,h.x,u.x),jf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Ai,CubicBezierCurve:co,CubicBezierCurve3:Wc,EllipseCurve:sa,LineCurve:lo,LineCurve3:qc,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),jc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},po=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ho(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new co(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new sa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pi=class extends po{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new po().fromJSON(s))}return this}};function Sg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Wp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Cg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return mo(r,a,t,o,l,c,0),a}function Wp(i,e,t,n,s){let r;if(s===Hg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Kf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Kf(a/n|0,i[a],i[a+1],r);return r&&ra(r,r.next)&&(xo(r),r=r.next),r}function or(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ra(t,t.next)||Kt(t.prev,t,t.next)===0)){if(xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ng(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wg(i,n,s,r):Tg(i)){e.push(l.i,i.i,c.i),xo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ag(or(i),e),mo(i,e,t,n,s,r,2)):a===2&&Rg(i,e,t,n,s,r):mo(or(i),e,t,n,s,r,1);break}}}function Tg(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ga(s,o,r,l,a,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=nu(f,p,e,t,n),b=nu(x,g,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ga(o,h,l,u,c,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ga(o,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ga(o,h,l,u,c,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ga(o,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ag(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ra(n,s)&&Xp(n,t,t.next,s)&&go(n,s)&&go(s,n)&&(e.push(n.i,t.i,s.i),xo(t),xo(t.next),t=i=s),t=t.next}while(t!==i);return or(t)}function Rg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Og(a,o)){let l=jp(a,o);a=or(a,a.next),l=or(l,l.next),mo(a,e,t,n,s,r,0),mo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Cg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Wp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ug(c))}s.sort(Pg);for(let r=0;r<s.length;r++)t=Ig(s[r],t);return t}function Pg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ig(i,e){let t=Lg(i,e);if(!t)return e;let n=jp(t,i);return or(n,n.next),or(t,t.next)}function Lg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ra(i,t))return t;do{if(ra(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&qp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);go(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Dg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Dg(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function Ng(i,e,t,n){let s=i;do s.z===0&&(s.z=nu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function nu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ug(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ga(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&qp(i,e,t,n,s,r,a,o)}function Og(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Bg(i,e)&&(go(i,e)&&go(e,i)&&kg(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||ra(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ra(i,e){return i.x===e.x&&i.y===e.y}function Xp(i,e,t,n){let s=Sc(Kt(i,e,t)),r=Sc(Kt(i,e,n)),a=Sc(Kt(t,n,i)),o=Sc(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ec(i,t,e)||r===0&&Ec(i,n,e)||a===0&&Ec(t,i,n)||o===0&&Ec(t,e,n))}function Ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function Bg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function go(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function kg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jp(i,e){let t=iu(i.i,i.x,i.y),n=iu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kf(i,e,t,n){let s=iu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function iu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var su=class{static triangulate(e,t,n=2){return Sg(e,t,n)}},Ei=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yf(e),Jf(n,e);let a=e.length;t.forEach(Yf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Jf(n,t[l]);let o=su.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Is=class i extends Et{constructor(e=new pi([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:zg,v,y=!1,S,M,_,E;if(m){v=m.getSpacedPoints(h),y=!0,d=!1;let re=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,re),M=new I,_=new I,E=new I}d||(g=0,f=0,p=0,x=0);let L=o.extractPoints(c),C=L.shape,R=L.holes;if(!Ei.isClockWise(C)){C=C.reverse();for(let re=0,me=R.length;re<me;re++){let ge=R[re];Ei.isClockWise(ge)&&(R[re]=ge.reverse())}}function H(re){let ge=10000000000000001e-36,Ie=re[0];for(let be=1;be<=re.length;be++){let Qe=be%re.length,Ge=re[Qe],mt=Ge.x-Ie.x,ht=Ge.y-Ie.y,ft=mt*mt+ht*ht,B=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Ie.x),Math.abs(Ie.y)),Xt=ge*B*B;if(ft<=Xt){re.splice(Qe,1),be--;continue}Ie=Ge}}H(C),R.forEach(H);let D=R.length,k=C;for(let re=0;re<D;re++){let me=R[re];C=C.concat(me)}function V(re,me,ge){return me||nt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(me,ge)}let q=C.length;function ne(re,me,ge){let Ie,be,Qe,Ge=re.x-me.x,mt=re.y-me.y,ht=ge.x-re.x,ft=ge.y-re.y,B=Ge*Ge+mt*mt,Xt=Ge*ft-mt*ht;if(Math.abs(Xt)>Number.EPSILON){let ut=Math.sqrt(B),Lt=Math.sqrt(ht*ht+ft*ft),ee=me.x-mt/ut,Be=me.y+Ge/ut,Fe=ge.x-ft/Lt,Oe=ge.y+ht/Lt,P=((Fe-ee)*ft-(Oe-Be)*ht)/(Ge*ft-mt*ht);Ie=ee+Ge*P-re.x,be=Be+mt*P-re.y;let T=Ie*Ie+be*be;if(T<=2)return new oe(Ie,be);Qe=Math.sqrt(T/2)}else{let ut=!1;Ge>Number.EPSILON?ht>Number.EPSILON&&(ut=!0):Ge<-Number.EPSILON?ht<-Number.EPSILON&&(ut=!0):Math.sign(mt)===Math.sign(ft)&&(ut=!0),ut?(Ie=-mt,be=Ge,Qe=Math.sqrt(B)):(Ie=Ge,be=mt,Qe=Math.sqrt(B/2))}return new oe(Ie/Qe,be/Qe)}let J=[];for(let re=0,me=k.length,ge=me-1,Ie=re+1;re<me;re++,ge++,Ie++)ge===me&&(ge=0),Ie===me&&(Ie=0),J[re]=ne(k[re],k[ge],k[Ie]);let X=[],$,G=J.concat();for(let re=0,me=D;re<me;re++){let ge=R[re];$=[];for(let Ie=0,be=ge.length,Qe=be-1,Ge=Ie+1;Ie<be;Ie++,Qe++,Ge++)Qe===be&&(Qe=0),Ge===be&&(Ge=0),$[Ie]=ne(ge[Ie],ge[Qe],ge[Ge]);X.push($),G=G.concat($)}let W;if(g===0)W=Ei.triangulateShape(k,R);else{let re=[],me=[];for(let ge=0;ge<g;ge++){let Ie=ge/g,be=f*Math.cos(Ie*Math.PI/2),Qe=p*Math.sin(Ie*Math.PI/2)+x;for(let Ge=0,mt=k.length;Ge<mt;Ge++){let ht=V(k[Ge],J[Ge],Qe);Me(ht.x,ht.y,-be),Ie===0&&re.push(ht)}for(let Ge=0,mt=D;Ge<mt;Ge++){let ht=R[Ge];$=X[Ge];let ft=[];for(let B=0,Xt=ht.length;B<Xt;B++){let ut=V(ht[B],$[B],Qe);Me(ut.x,ut.y,-be),Ie===0&&ft.push(ut)}Ie===0&&me.push(ft)}}W=Ei.triangulateShape(re,me)}let U=W.length,Y=p+x;for(let re=0;re<q;re++){let me=d?V(C[re],G[re],Y):C[re];y?(_.copy(S.normals[0]).multiplyScalar(me.x),M.copy(S.binormals[0]).multiplyScalar(me.y),E.copy(v[0]).add(_).add(M),Me(E.x,E.y,E.z)):Me(me.x,me.y,0)}for(let re=1;re<=h;re++)for(let me=0;me<q;me++){let ge=d?V(C[me],G[me],Y):C[me];y?(_.copy(S.normals[re]).multiplyScalar(ge.x),M.copy(S.binormals[re]).multiplyScalar(ge.y),E.copy(v[re]).add(_).add(M),Me(E.x,E.y,E.z)):Me(ge.x,ge.y,u/h*re)}for(let re=g-1;re>=0;re--){let me=re/g,ge=f*Math.cos(me*Math.PI/2),Ie=p*Math.sin(me*Math.PI/2)+x;for(let be=0,Qe=k.length;be<Qe;be++){let Ge=V(k[be],J[be],Ie);Me(Ge.x,Ge.y,u+ge)}for(let be=0,Qe=R.length;be<Qe;be++){let Ge=R[be];$=X[be];for(let mt=0,ht=Ge.length;mt<ht;mt++){let ft=V(Ge[mt],$[mt],Ie);y?Me(ft.x,ft.y+v[h-1].y,v[h-1].x+ge):Me(ft.x,ft.y,u+ge)}}}te(),de();function te(){let re=s.length/3;if(d){let me=0,ge=q*me;for(let Ie=0;Ie<U;Ie++){let be=W[Ie];ot(be[2]+ge,be[1]+ge,be[0]+ge)}me=h+g*2,ge=q*me;for(let Ie=0;Ie<U;Ie++){let be=W[Ie];ot(be[0]+ge,be[1]+ge,be[2]+ge)}}else{for(let me=0;me<U;me++){let ge=W[me];ot(ge[2],ge[1],ge[0])}for(let me=0;me<U;me++){let ge=W[me];ot(ge[0]+q*h,ge[1]+q*h,ge[2]+q*h)}}n.addGroup(re,s.length/3-re,0)}function de(){let re=s.length/3,me=0;ue(k,me),me+=k.length;for(let ge=0,Ie=R.length;ge<Ie;ge++){let be=R[ge];ue(be,me),me+=be.length}n.addGroup(re,s.length/3-re,1)}function ue(re,me){let ge=re.length;for(;--ge>=0;){let Ie=ge,be=ge-1;be<0&&(be=re.length-1);for(let Qe=0,Ge=h+g*2;Qe<Ge;Qe++){let mt=q*Qe,ht=q*(Qe+1),ft=me+Ie+mt,B=me+be+mt,Xt=me+be+ht,ut=me+Ie+ht;Ce(ft,B,Xt,ut)}}}function Me(re,me,ge){l.push(re),l.push(me),l.push(ge)}function ot(re,me,ge){We(re),We(me),We(ge);let Ie=s.length/3,be=b.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);je(be[0]),je(be[1]),je(be[2])}function Ce(re,me,ge,Ie){We(re),We(me),We(Ie),We(me),We(ge),We(Ie);let be=s.length/3,Qe=b.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);je(Qe[0]),je(Qe[1]),je(Qe[3]),je(Qe[1]),je(Qe[2]),je(Qe[3])}function We(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function je(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xc[s.type]().fromJSON(s)),new i(n,e.options)}},zg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-u),new oe(d,1-p),new oe(x,1-m)]:[new oe(o,1-l),new oe(h,1-u),new oe(f,1-p),new oe(g,1-m)]}};function Gg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class i extends Gc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ri=class i extends Et{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new oe,f=new I,p=new I,x=new I,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=t;b++){let v=n+b*h*s,y=Math.sin(v),S=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let _=l[3*M+0]*y,E=l[3*M+1],L=l[3*M+0]*S;c.push(_,E,L)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let y=v+b*e.length,S=y,M=y+e.length,_=y+e.length+1,E=y+1;r.push(S,M,E),r.push(_,E,M)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(o,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pt=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*d-a;for(let v=0;v<c;v++){let y=v*u-r;p.push(y,-b,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+c*m,y=b+c*(m+1),S=b+1+c*(m+1),M=b+1+c*m;f.push(v,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bo=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new I,p=new oe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let b=m+g,v=b,y=b+n+1,S=b+n+2,M=b+1;o.push(v,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_o=class i extends Et{constructor(e=new pi([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Ei.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Ei.isClockWise(b)===!0&&(p[g]=b.reverse())}let x=Ei.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,m=x.length;g<m;g++){let b=x[g],v=b[0]+u,y=b[1]+u,S=b[2]+u;n.push(v,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Vg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qi=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],v=m/n,y=a+v*o,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let L=E/t,C=s+L*r;u.x=-M*Math.cos(C),u.y=S,u.z=M*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(L+_,1-v),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let v=h[m][b+1],y=h[m][b],S=h[m+1][b],M=h[m+1][b+1];(m!==0||a>0)&&f.push(v,y,M),(m!==n-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let b=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,b=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(m,b,y),l.push(b,v,y)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var lr=class i extends Et{constructor(e=new uo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new oe,h=new I,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),b(),m()}function g(v){h=e.getPointAt(v/t,h);let y=a.normals[v],S=a.binormals[v];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,E=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+E*S.x,l.y=L*y.y+E*S.y,l.z=L*y.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),M=(s+1)*v+(y-1),_=(s+1)*v+y,E=(s+1)*(v-1)+y;p.push(S,M,E),p.push(M,_,E)}}function b(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zf(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function Zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var jl={clone:br,merge:Dn},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kc=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fe=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yt=class extends fe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yo=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jc=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function jg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $f(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Kg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qh:r=e,o=2*t-n;break;case eu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:a=e,l=2*n-t;break;case eu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+b*a[c+S]+v*a[l+S]+y*a[u+S];return r}},$c=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Qc=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},el=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,b=u[m],v=u[m+1],y=e*d+p*2,S=h[y],M=h[y+1],_=Jg(n,t,b,S,s);r[p]=Kp(_,x,v,M,g)}return r}};function Kp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Kp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Va(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new el(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Ac:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Va(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Va(this.settings)&&(ep(this.settings.inTangents,e),ep(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&N0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ac,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ep(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=er;var es=class extends qn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Qs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";var ts=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ts.prototype.ValueTypeName="number";var tl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},ns=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends qn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Qs;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Ls.prototype.ValueTypeName="vector";var Mo=class{constructor(e="",t=-1,n=[],s=Cp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push($g(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=jg(l);l=$f(l,1,h),c=$f(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ts(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Zg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return Ls;case"color":return vo;case"quaternion":return ns;case"bool":case"boolean":return es;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $g(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Zg(i.type);if(i.times===void 0){let n=[],s=[];Kg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Va(i.settings)&&(t.settings={inTangents:Ts(i.settings.inTangents,Float32Array),outTangents:Ts(i.settings.outTangents,Float32Array)}),t}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(tp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!tp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function tp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yp=new nl,Pi=class{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},ru=class extends Error{constructor(e,t){super(e),this.response=t}},aa=class extends Pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){b();function b(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,_=h.length;M<_;M++){let E=h[M];E.onProgress&&E.onProgress(S)}m.enqueue(y),b()}},v=>{m.error(v)})}}});return new Response(g)}else throw new ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Si.add(`file:${e}`,c);let h=ji[e];delete ji[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=new WeakMap,il=class extends Pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Wr.get(a);u===void 0&&(u=[],Wr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Zr("img");function l(){h(),t&&t(this);let u=Wr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Wr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Si.remove(`image:${e}`);let d=Wr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var hr=class extends Pi{constructor(e){super(e)}load(e,t,n,s){let r=new dn,a=new il(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ur=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ss=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kh=new Ke,np=new I,ip=new I,oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ip),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Jr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=new I,wc=new un,Mi=new I,Eo=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tc,wc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,wc,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Tc,wc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,wc,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ss=new I,sp=new oe,rp=new oe,Qt=class extends Eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,sp,rp),t.subVectors(rp,sp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},au=class extends oa{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ii=class extends ur{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ou=class extends oa{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},si=class extends ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dr=class extends Eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends oa{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yh=new WeakMap,So=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Yh.has(a)===!0?(s&&s(Yh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yh.set(l,c),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qr=-90,Xr=1,ca=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(qr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(qr,Xr,e,t);r.layers=this.layers,this.add(r);let a=new Qt(qr,Xr,e,t);a.layers=this.layers,this.add(a);let o=new Qt(qr,Xr,e,t);o.layers=this.layers,this.add(o);let l=new Qt(qr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(qr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",Qg=new RegExp("["+zu+"]","g"),Gu="[^"+zu+"]",ex="[^"+zu.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",Gu),nx=/(WCOD+)?/.source.replace("WCOD",ex),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),rx=new RegExp("^"+tx+nx+ix+sx+"$"),ax=["material","materials","bones","map"],lu=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(e){let t=rx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=lu;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1);var hu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Vu(i,e,t,n){let s=ox(n);switch(t){case Au:return i*e;case dl:return i*e/s.components*s.byteLength;case fl:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case Ru:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case _l:return Math.max(i,16)*Math.max(e,8)/4;case gl:case bl:return Math.max(i,8)*Math.max(e,8)/2;case yl:case vl:case El:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Po:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case zl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ox(i){switch(i){case Xn:case Eu:return{byteLength:1,components:1};case pa:case Su:case gi:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case mi:case ll:case ei:return{byteLength:4,components:1};case Tu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tb=`#ifdef USE_ENVMAP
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
#endif`,nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ab=`PhysicalMaterial material;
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
#endif`,ob=`uniform sampler2D dfgLUT;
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
}`,cb=`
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
#endif`,lb=`#if defined( RE_IndirectDiffuse )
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
#endif`,hb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ub=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_b=`#if defined( USE_POINTS_UV )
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
#endif`,yb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`#ifdef USE_MORPHTARGETS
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
#endif`,wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ab=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lb=`#ifdef USE_NORMALMAP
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
#endif`,Db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ob=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kb=`float getShadowMask() {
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
}`,Yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jb=`#ifdef USE_SKINNING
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
#endif`,Zb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$b=`#ifdef USE_SKINNING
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
#endif`,Qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,C_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,D_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,F_=`#define TOON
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
}`,U_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,H_=`uniform vec3 color;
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
}`,z_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:hx,alphahash_pars_fragment:ux,alphamap_fragment:dx,alphamap_pars_fragment:fx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:bx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:vx,bsdfs:Mx,iridescence_fragment:Ex,bumpmap_pars_fragment:Sx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Px,color_pars_vertex:Ix,color_vertex:Lx,common:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Fx,displacementmap_vertex:Ux,emissivemap_fragment:Ox,emissivemap_pars_fragment:Bx,colorspace_fragment:kx,colorspace_pars_fragment:Hx,envmap_fragment:zx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:tb,envmap_vertex:qx,fog_vertex:Xx,fog_pars_vertex:jx,fog_fragment:Kx,fog_pars_fragment:Yx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Zx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Qx,lights_pars_begin:eb,lights_toon_fragment:nb,lights_toon_pars_fragment:ib,lights_phong_fragment:sb,lights_phong_pars_fragment:rb,lights_physical_fragment:ab,lights_physical_pars_fragment:ob,lights_fragment_begin:cb,lights_fragment_maps:lb,lights_fragment_end:hb,lightprobes_pars_fragment:ub,logdepthbuf_fragment:db,logdepthbuf_pars_fragment:fb,logdepthbuf_pars_vertex:pb,logdepthbuf_vertex:mb,map_fragment:gb,map_pars_fragment:xb,map_particle_fragment:bb,map_particle_pars_fragment:_b,metalnessmap_fragment:yb,metalnessmap_pars_fragment:vb,morphinstance_vertex:Mb,morphcolor_vertex:Eb,morphnormal_vertex:Sb,morphtarget_pars_vertex:Tb,morphtarget_vertex:wb,normal_fragment_begin:Ab,normal_fragment_maps:Rb,normal_pars_fragment:Cb,normal_pars_vertex:Pb,normal_vertex:Ib,normalmap_pars_fragment:Lb,clearcoat_normal_fragment_begin:Db,clearcoat_normal_fragment_maps:Nb,clearcoat_pars_fragment:Fb,iridescence_pars_fragment:Ub,opaque_fragment:Ob,packing:Bb,premultiplied_alpha_fragment:kb,project_vertex:Hb,dithering_fragment:zb,dithering_pars_fragment:Gb,roughnessmap_fragment:Vb,roughnessmap_pars_fragment:Wb,shadowmap_pars_fragment:qb,shadowmap_pars_vertex:Xb,shadowmap_vertex:jb,shadowmask_pars_fragment:Kb,skinbase_vertex:Yb,skinning_pars_vertex:Jb,skinning_vertex:Zb,skinnormal_vertex:$b,specularmap_fragment:Qb,specularmap_pars_fragment:e_,tonemapping_fragment:t_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:a_,uv_vertex:o_,worldpos_vertex:c_,background_vert:l_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:d_,cube_vert:f_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:x_,distance_frag:b_,equirect_vert:__,equirect_frag:y_,linedashed_vert:v_,linedashed_frag:M_,meshbasic_vert:E_,meshbasic_frag:S_,meshlambert_vert:T_,meshlambert_frag:w_,meshmatcap_vert:A_,meshmatcap_frag:R_,meshnormal_vert:C_,meshnormal_frag:P_,meshphong_vert:I_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:F_,meshtoon_frag:U_,points_vert:O_,points_frag:B_,shadow_vert:k_,shadow_frag:H_,sprite_vert:z_,sprite_frag:G_},De={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Oi={basic:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Dn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Dn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Pe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Dn([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Dn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Dn([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Dn([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Dn([De.common,De.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Dn([De.lights,De.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Oi.physical={uniforms:Dn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Kl={r:0,b:0,g:0},V_=new Ke,bm=new at;bm.set(-1,0,0,0,1,0,0,0,1);function W_(i,e,t,n,s,r){let a=new Pe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let y=b.backgroundBlurriness>0;v=e.get(v,y)}return v}function p(b){let v=!1,y=f(b);y===null?g(a,o):y&&y.isColor&&(g(y,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,v){let y=f(v);y&&y.isCubeTexture?(c===void 0&&(c=new he(new Xe(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:br(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bm),c.material.toneMapped=bt.getTransfer(y.colorSpace)!==Dt,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new he(new Pt(2,2),new Ln({name:"BackgroundMaterial",uniforms:br(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=bt.getTransfer(y.colorSpace)!==Dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,v){b.getRGB(Kl,Hu(i)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function q_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(R,N,H,D,k){let V=!1,q=u(R,D,H,N);r!==q&&(r=q,c(r.object)),V=f(R,D,H,k),V&&p(R,D,H,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(R,N,H,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,N,H,D){let k=D.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let q=R.isInstancedMesh===!0?R.id:0,ne=V[q];ne===void 0&&(ne={},V[q]=ne);let J=ne[H.id];J===void 0&&(J={},ne[H.id]=J);let X=J[k];return X===void 0&&(X=d(l()),J[k]=X),X}function d(R){let N=[],H=[],D=[];for(let k=0;k<t;k++)N[k]=0,H[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:D,object:R,attributes:{},index:null}}function f(R,N,H,D){let k=r.attributes,V=N.attributes,q=0,ne=H.getAttributes();for(let J in ne)if(ne[J].location>=0){let $=k[J],G=V[J];if(G===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(G=R.instanceColor)),$===void 0||$.attribute!==G||G&&$.data!==G.data)return!0;q++}return r.attributesNum!==q||r.index!==D}function p(R,N,H,D){let k={},V=N.attributes,q=0,ne=H.getAttributes();for(let J in ne)if(ne[J].location>=0){let $=V[J];$===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let G={};G.attribute=$,$&&$.data&&(G.data=$.data),k[J]=G,q++}r.attributes=k,r.attributesNum=q,r.index=D}function x(){let R=r.newAttributes;for(let N=0,H=R.length;N<H;N++)R[N]=0}function g(R){m(R,0)}function m(R,N){let H=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;H[R]=1,D[R]===0&&(i.enableVertexAttribArray(R),D[R]=1),k[R]!==N&&(i.vertexAttribDivisor(R,N),k[R]=N)}function b(){let R=r.newAttributes,N=r.enabledAttributes;for(let H=0,D=N.length;H<D;H++)N[H]!==R[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function v(R,N,H,D,k,V,q){q===!0?i.vertexAttribIPointer(R,N,H,k,V):i.vertexAttribPointer(R,N,H,D,k,V)}function y(R,N,H,D){x();let k=D.attributes,V=H.getAttributes(),q=N.defaultAttributeValues;for(let ne in V){let J=V[ne];if(J.location>=0){let X=k[ne];if(X===void 0&&(ne==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),ne==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let $=X.normalized,G=X.itemSize,W=e.get(X);if(W===void 0)continue;let U=W.buffer,Y=W.type,te=W.bytesPerElement,de=Y===i.INT||Y===i.UNSIGNED_INT||X.gpuType===ll;if(X.isInterleavedBufferAttribute){let ue=X.data,Me=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,ot=X.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ce=0;Ce<J.locationSize;Ce++)m(J.location+Ce,ue.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ce=0;Ce<J.locationSize;Ce++)g(J.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,U);for(let Ce=0;Ce<J.locationSize;Ce++)v(J.location+Ce,G/J.locationSize,Y,$,Me*te,(ot+G/J.locationSize*Ce)*te,de)}else{if(X.isInstancedBufferAttribute){for(let ue=0;ue<J.locationSize;ue++)m(J.location+ue,X.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ue=0;ue<J.locationSize;ue++)g(J.location+ue);i.bindBuffer(i.ARRAY_BUFFER,U);for(let ue=0;ue<J.locationSize;ue++)v(J.location+ue,G/J.locationSize,Y,$,G*te,G/J.locationSize*ue*te,de)}}else if(q!==void 0){let $=q[ne];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(J.location,$);break;case 3:i.vertexAttrib3fv(J.location,$);break;case 4:i.vertexAttrib4fv(J.location,$);break;default:i.vertexAttrib1fv(J.location,$)}}}}b()}function S(){L();for(let R in n){let N=n[R];for(let H in N){let D=N[H];for(let k in D){let V=D[k];for(let q in V)h(V[q].object),delete V[q];delete D[k]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let H in N){let D=N[H];for(let k in D){let V=D[k];for(let q in V)h(V[q].object),delete V[q];delete D[k]}}delete n[R.id]}function _(R){for(let N in n){let H=n[N];for(let D in H){let k=H[D];if(k[R.id]===void 0)continue;let V=k[R.id];for(let q in V)h(V[q].object),delete V[q];delete k[R.id]}}}function E(R){for(let N in n){let H=n[N],D=R.isInstancedMesh===!0?R.id:0,k=H[D];if(k!==void 0){for(let V in k){let q=k[V];for(let ne in q)h(q[ne].object),delete q[ne];delete k[V]}delete H[D],Object.keys(H).length===0&&delete n[N]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function X_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function j_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Xn&&_!==ei&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:M}}function K_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,v=b*4,y=m.clippingState||null;l.value=y,y=h(p,d,v,f);for(let S=0;S!==v;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=f;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Uo=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:fr});r.uniforms.tEquirect.value=t;let a=new he(s,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=hn),new ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jp=256,Y_=3,J_=20,_m=256,ym=16,Z_=3,$_=new I,Q_=new Pe,cs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ca(1,10,null),this._boxMesh=new he(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Q_));let g=new ca(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jp,Uu(e))}_fromTexture(e,t){e.mapping===mr||e.mapping===da?this._setSize(e.image.length===0?Jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zp(e,!1,!1),n=Math.log2(e)-Y_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mr||e.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ey(),this._integrationMaterial=ty());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ym);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Z_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Zp(i,e,t){return new Uo(i,{minFilter:ri,generateMipmaps:e,type:gi,colorSpace:On,depthBuffer:t})}function Oo(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Jt,blending:fr,depthTest:!1,depthWrite:!1})}function ey(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function ty(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function ny(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function $p(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===al||f===ol)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Uo(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===al||f===ol,x=f===mr||f===da;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new cs(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new cs(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===al?d.mapping=mr:f===ol&&(d.mapping=da),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function sy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$s("WebGLRenderer: "+n+" extension not supported."),s}}}function ry(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?eo:Qa,y=new v(Math.ceil(b/3)*6,1),S=y.array;if(x!==null){let _=x.array;m=x.version;for(let E=0,L=0;E<b;E+=3){let C=_[E+0],R=_[E+1],N=_[E+2];S[L++]=C,S[L++]=R,S[L++]=R,S[L++]=N,S[L++]=N,S[L++]=C}}else{m=g.version;for(let _=0,E=0;_<b;_+=3){let L=_+0,C=_+1,R=_+2;S[E++]=L,S[E++]=C,S[E++]=C,S[E++]=R,S[E++]=R,S[E++]=L}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ay(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cy(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*u),_=new Ja(M,y,S,u);_.type=ei,_.needsUpdate=!0;let E=v*4;for(let C=0;C<u;C++){let R=g[C],N=m[C],H=b[C],D=y*S*4*C;for(let k=0;k<R.count;k++){let V=k*E;f===!0&&(s.fromBufferAttribute(R,k),M[D+V+0]=s.x,M[D+V+1]=s.y,M[D+V+2]=s.z,M[D+V+3]=0),p===!0&&(s.fromBufferAttribute(N,k),M[D+V+4]=s.x,M[D+V+5]=s.y,M[D+V+6]=s.z,M[D+V+7]=0),x===!0&&(s.fromBufferAttribute(H,k),M[D+V+8]=s.x,M[D+V+9]=s.y,M[D+V+10]=s.z,M[D+V+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new oe(y,S)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ly(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var hy={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[Ds]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function uy(i,e,t,n,s,r){let a=new Jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let u=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new he(h,u),f=new dr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,v=[],y=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let _=0;_<v.length;_++){let E=v[_];E.setSize&&E.setSize(S,M)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let M=a.width,_=a.height;v.length>0&&o===null&&(o=new Jn(M,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(M,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new $i(M,_),r===!0&&(c.format=os,c.type=xr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<v.length;L++){let C=v[L];C.setSize&&C.setSize(M,_),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===Ni&&v.length===0)return!1;if(b=M,M!==null){let _=M.width,E=M.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ni,!0},this.hasRenderPass=function(){return y},this.end=function(S,M){S.toneMapping=m,g=!0;let _=a,E=o;for(let L=0;L<v.length;L++){let C=v[L];C.enabled!==!1&&(C.render(S,E,_,M),C.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},bt.getTransfer(p)===Dt&&(u.defines.SRGB_TRANSFER="");let L=hy[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(b),S.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var vm=new dn,Mm=new $i(1,1),Em=new ao(1),Sm=new Ja,Tm=new Bc,wm=new ro,em=[],tm=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function xa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=tm[e];t===void 0&&(t=new Int32Array(e),tm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;sm.set(n),i.uniformMatrix2fv(this.addr,!1,sm),pn(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;im.set(n),i.uniformMatrix3fv(this.addr,!1,im),pn(t,n)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;nm.set(n),i.uniformMatrix4fv(this.addr,!1,nm),pn(t,n)}}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Zl(i){return i.version===0&&(i.compareFunction=Lu,i.needsUpdate=!0),i}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zl(Mm):r=vm,t.setTexture2D(e||r,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tm,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zl(Em):r=wm,t.setTextureCube(e||r,s)}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sm,s)}function Iy(i){switch(i){case 5126:return dy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return by;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return My;case 5125:return Ey;case 36294:return Sy;case 36295:return Ty;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(i,e){i.uniform1fv(this.addr,e)}function Dy(i,e){let t=xa(e,this.size,2);i.uniform2fv(this.addr,t)}function Ny(i,e){let t=xa(e,this.size,3);i.uniform3fv(this.addr,t)}function Fy(i,e){let t=xa(e,this.size,4);i.uniform4fv(this.addr,t)}function Uy(i,e){let t=xa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Oy(i,e){let t=xa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function By(i,e){let t=xa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ky(i,e){i.uniform1iv(this.addr,e)}function Hy(i,e){i.uniform2iv(this.addr,e)}function zy(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function Vy(i,e){i.uniform1uiv(this.addr,e)}function Wy(i,e){i.uniform2uiv(this.addr,e)}function qy(i,e){i.uniform3uiv(this.addr,e)}function Xy(i,e){i.uniform4uiv(this.addr,e)}function jy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zl(Mm):a=vm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ky(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tm,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zl(Em):a=wm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sm,r[a])}function Zy(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Fy;case 35674:return Uy;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return ky;case 35667:case 35671:return Hy;case 35668:case 35672:return zy;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return qy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return Jy}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iy(t.type)}},ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function rm(i,e){i.seq.push(e),i.map[e.id]=e}function $y(i,e,t){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),a=Wu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rm(t,c===void 0?new Xu(o,i,e):new ju(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ku(o),rm(t,u)),t=u}}}var ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$y(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function am(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qy=37297,ev=0;function tv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var om=new at;function nv(i){bt._getMatrix(om,bt.workingColorSpace,i);let e=`mat3( ${om.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tv(i.getShaderSource(e),o)}else return r}function iv(i,e){let t=nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[gu]:"Linear",[xu]:"Reinhard",[bu]:"Cineon",[Ds]:"ACESFilmic",[yu]:"AgX",[vu]:"Neutral",[_u]:"Custom"};function rv(i,e){let t=sv[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new I;function av(){bt.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function cv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fo(i){return i!==""}function lm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(hv,uv)}function uv(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(i){return i.replace(dv,fv)}function fv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pv={[To]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function mv(i){return pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[da]:"ENVMAP_MODE_REFRACTION"};function xv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bv={[rl]:"ENVMAP_BLENDING_MULTIPLY",[wp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function _v(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bv[i.combine]||"ENVMAP_BLENDING_NONE"}function yv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(t),u=_v(t),d=ov(t),f=cv(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(x=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=Yu(a),a=lm(a,t),a=hm(a,t),o=Yu(o),o=lm(o,t),o=hm(o,t),a=um(a),o=um(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,v=m+g+o,y=am(s,s.VERTEX_SHADER,b),S=am(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(S)||"",D=R.trim(),k=N.trim(),V=H.trim(),q=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let J=cm(s,y,"vertex"),X=cm(s,S,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+J+`
`+X)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(k===""||V==="")&&(ne=!1);ne&&(C.diagnostics={runnable:q,programLog:D,vertexShader:{log:k,prefix:x},fragmentShader:{log:V,prefix:g}})}s.deleteShader(y),s.deleteShader(S),_=new ga(s,p),E=lv(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Qy)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var vv=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zu(e),t.set(e,n)),n}},Zu=class{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}};function Mv(i){return i===Ns||i===Po||i===Io}function Ev(i,e,t,n,s,r){let a=new Za,o=new Ju,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,L,C,R,N){let H=C.fog,D=R.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||k,V),ne=d[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=X!==void 0?X.length:0,G=0;D.morphAttributes.position!==void 0&&(G=1),D.morphAttributes.normal!==void 0&&(G=2),D.morphAttributes.color!==void 0&&(G=3);let W,U,Y,te;if(ne){let Le=Oi[ne];W=Le.vertexShader,U=Le.fragmentShader}else{W=_.vertexShader,U=_.fragmentShader;let Le=o.getVertexShaderStage(_),Nt=o.getFragmentShaderStage(_);o.update(_,Le,Nt),Y=Le.id,te=Nt.id}let de=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Me=R.isInstancedMesh===!0,ot=R.isBatchedMesh===!0,Ce=!!_.map,We=!!_.matcap,je=!!q,re=je&&q.isPMREMTexture===!0,me=!!_.aoMap,ge=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,Qe=!!_.displacementMap,Ge=!!_.emissiveMap,mt=!!_.metalnessMap,ht=!!_.roughnessMap,ft=_.anisotropy>0,B=_.clearcoat>0,Xt=_.diffuseRoughness>0,ut=_.dispersion>0,Lt=_.retroreflectivity>0,ee=_.iridescence>0,Be=_.sheen>0,Fe=_.transmission>0,Oe=ft&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,T=B&&!!_.clearcoatNormalMap,j=B&&!!_.clearcoatRoughnessMap,pe=Xt&&!!_.diffuseRoughnessMap,le=ee&&!!_.iridescenceMap,ve=ee&&!!_.iridescenceThicknessMap,Ee=Be&&!!_.sheenColorMap,se=Be&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Te=!!_.specularColorMap,F=!!_.specularIntensityMap,ce=Fe&&!!_.transmissionMap,ie=Fe&&!!_.thicknessMap,we=!!_.gradientMap,ye=!!_.alphaMap,Se=_.alphaTest>0,Ye=!!_.alphaHash,gt=!!_.extensions,xe=Ni;_.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Je=re?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,pt={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:W,fragmentShader:U,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:ot,batchingColor:ot&&R._colorsTexture!==null,instancing:Me,instancingColor:Me&&R.instanceColor!==null,instancingMorph:Me&&R.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:We,envMap:je,envMapMode:je&&q.mapping,envMapPMREM:re,envMapMaxLod:re?Je.length-1:null,envMapSize:re?Je[0].width:null,aoMap:me,lightMap:ge,bumpMap:Ie,normalMap:be,displacementMap:Qe,emissiveMap:Ge,normalMapObjectSpace:be&&_.normalMapType===Ip,normalMapTangentSpace:be&&_.normalMapType===Do,packedNormalMap:be&&_.normalMapType===Do&&Mv(_.normalMap.format),metalnessMap:mt,roughnessMap:ht,anisotropy:ft,anisotropyMap:Oe,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Xt,diffuseRoughnessMap:pe,dispersion:ut,retroreflection:Lt,iridescence:ee,iridescenceMap:le,iridescenceThicknessMap:ve,sheen:Be,sheenColorMap:Ee,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Te,specularIntensityMap:F,transmission:Fe,transmissionMap:ce,thicknessMap:ie,gradientMap:we,opaque:_.transparent===!1&&_.blending===ua&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:Se,alphaHash:Ye,combine:_.combine,mapUv:Ce&&f(_.map.channel),aoMapUv:me&&f(_.aoMap.channel),lightMapUv:ge&&f(_.lightMap.channel),bumpMapUv:Ie&&f(_.bumpMap.channel),normalMapUv:be&&f(_.normalMap.channel),displacementMapUv:Qe&&f(_.displacementMap.channel),emissiveMapUv:Ge&&f(_.emissiveMap.channel),metalnessMapUv:mt&&f(_.metalnessMap.channel),roughnessMapUv:ht&&f(_.roughnessMap.channel),anisotropyMapUv:Oe&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:ae&&f(_.specularMap.channel),specularColorMapUv:Te&&f(_.specularColorMap.channel),specularIntensityMapUv:F&&f(_.specularIntensityMap.channel),transmissionMapUv:ce&&f(_.transmissionMap.channel),thicknessMapUv:ie&&f(_.thicknessMap.channel),alphaMapUv:ye&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(be||ft),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Ce||ye),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:G,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&bt.getTransfer(_.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&bt.getTransfer(_.emissiveMap.colorSpace)===Dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ot,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:gt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&_.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)E.push(L),E.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let E=d[_.type],L;if(E){let C=Oi[E];L=jl.clone(C.uniforms)}else L=_.uniforms;return L}function v(_,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new yv(i,E,_,s),c.push(L),h.set(E,L)),L}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function Sv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let v=o(d,f,p,x,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(d,f,p,x,g,m){let b=o(d,f,p,x,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Tv),n.length>1&&n.sort(f||fm),s.length>1&&s.sort(f||fm)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function wv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pm,i.set(n,[a])):s>=r.length?(a=new pm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cv=0;function Pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iv(i){let e=new Av,t=Rv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Ke,a=new Ke;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,v=0,y=0,S=0,M=0,_=0,E=0,L=0,C=0;c.sort(Pv);for(let N=0,H=c.length;N<H;N++){let D=c[N],k=D.color,V=D.intensity,q=D.distance,ne=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ns?ne=D.shadow.map.texture:ne=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],V);C++}else if(D.isSunLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,$=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=ne;let G=X.getViewportCount();for(let W=0;W<G;W++)n.sunShadowMatrix[x+W]=X.getMatrix(W),n.sunShadowCascade[x+W]=X._cascadeData[W];x+=G,p++}n.sun[f]=J,f++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,$=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=D.shadow.matrix,S++}n.directional[g]=J,g++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(k).multiplyScalar(V),J.distance=q,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[b]=J;let X=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,X.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[b]=X.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[b]=$,n.spotShadowMap[b]=ne,_++}b++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(k).multiplyScalar(V),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=J,v++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let X=D.shadow,$=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=J,m++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(V),J.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[y]=J,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==b||R.rectAreaLength!==v||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==S||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==E||R.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=b,R.rectAreaLength=v,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=S,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=E,R.numLightProbes=C,n.version=Cv++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let y=c[b];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function mm(i){let e=new Iv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mm(i),e.set(s,[o])):r>=a.length?(o=new mm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Fv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Uv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],gm=new Ke,No=new I,qu=new I;function Ov(i,e,t){let n=new As,s=new oe,r=new oe,a=new Ut,o=new Yc,l=new Jc,c={},h=t.maxTextureSize,u={[Di]:Jt,[Jt]:Di,[Ot]:Ot},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Dv,fragmentShader:Nv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let m=this.type;this.render=function(M,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===la&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=m!==this.type;H&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=M.length;D<k;D++){let V=M[D],q=V.shadow;if(q===void 0){qe("WebGLShadowMap:",V,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ne=q.getFrameExtents();s.multiply(ne),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,q.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=J,q.map===null||H===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ha){if(V.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Jn(s.x,s.y,{format:Ns,type:gi,minFilter:hn,magFilter:hn,generateMipmaps:!1}),q.map.texture.name=V.name+".shadowMap",q.map.depthTexture=new $i(s.x,s.y,ei),q.map.depthTexture.name=V.name+".shadowMapDepth",q.map.depthTexture.format=Ji,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn}else V.isPointLight?(q.map=new Uo(s.x),q.map.depthTexture=new ao(s.x,mi)):(q.map=new Jn(s.x,s.y),q.map.depthTexture=new $i(s.x,s.y,mi)),q.map.depthTexture.name=V.name+".shadowMap",q.map.depthTexture.format=Ji,this.type===To?(q.map.depthTexture.compareFunction=J?Iu:Pu,q.map.depthTexture.minFilter=hn,q.map.depthTexture.magFilter=hn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let X=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();V.isPointLight!==!0&&q.updateMatrices(V,E);let $=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let G=0;G<X;G++){let W=q.getCamera(G);if(V.isPointLight){let U=q.camera,Y=q.matrix,te=V.distance||U.far;te!==U.far&&(U.far=te,U.updateProjectionMatrix()),No.setFromMatrixPosition(V.matrixWorld),U.position.copy(No),qu.copy(U.position),qu.add(Fv[G]),U.up.copy(Uv[G]),U.lookAt(qu),U.updateMatrixWorld(),Y.makeTranslation(-No.x,-No.y,-No.z),gm.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q._frustum.setFromProjectionMatrix(gm,U.coordinateSystem,U.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,G),i.clear();else{G===0&&(i.setRenderTarget(q.map),i.clear());let U=q.getViewport(G);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),N.viewport(a)}n=q.getFrustum(G),y(_,E,W,V,$,this.type)}q.isPointLightShadow!==!0&&this.type===ha&&b(q,E),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,C,R)};function b(M,_){let E=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Jn(s.x,s.y,{format:Ns,type:gi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,E,f,x,null)}function v(M,_,E,L){let C=null,R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)C=R;else if(C=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=C.uuid,H=_.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let k=D[H];k===void 0&&(k=C.clone(),D[H]=k,_.addEventListener("dispose",S)),C=k}if(C.visible=_.visible,C.wireframe=_.wireframe,L===ha?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=i.properties.get(C);N.light=E}return C}function y(M,_,E,L,C,R){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ha)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let D=e.update(M),k=M.material;if(Array.isArray(k)){let V=D.groups;for(let q=0,ne=V.length;q<ne;q++){let J=V[q],X=k[J.materialIndex];if(X&&X.visible){let $=v(M,X,L,R);M.onBeforeShadow(i,M,_,E,D,$,J),i.renderBufferDirect(E,null,D,$,M,J),M.onAfterShadow(i,M,_,E,D,$,J)}}}else if(k.visible){let V=v(M,k,L,R);M.onBeforeShadow(i,M,_,E,D,V,null),i.renderBufferDirect(E,null,D,V,M,null),M.onAfterShadow(i,M,_,E,D,V,null)}}let H=M.children;for(let D=0,k=H.length;D<k;D++)y(H[D],_,E,L,C,R)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let L=c[E],C=M.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Bv(i,e){function t(){let F=!1,ce=new Ut,ie=null,we=new Ut(0,0,0,0);return{setMask:function(ye){ie!==ye&&!F&&(i.colorMask(ye,ye,ye,ye),ie=ye)},setLocked:function(ye){F=ye},setClear:function(ye,Se,Ye,gt,xe){xe===!0&&(ye*=gt,Se*=gt,Ye*=gt),ce.set(ye,Se,Ye,gt),we.equals(ce)===!1&&(i.clearColor(ye,Se,Ye,gt),we.copy(ce))},reset:function(){F=!1,ie=null,we.set(-1,0,0,0)}}}function n(){let F=!1,ce=!1,ie=null,we=null,ye=null;return{setReversed:function(Se){if(ce!==Se){let Ye=e.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ce=Se;let gt=ye;ye=null,this.setClear(gt)}},getReversed:function(){return ce},setTest:function(Se){Se?ue(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!F&&(i.depthMask(Se),ie=Se)},setFunc:function(Se){if(ce&&(Se=zp[Se]),we!==Se){switch(Se){case Cc:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Se}},setLocked:function(Se){F=Se},setClear:function(Se){ye!==Se&&(ye=Se,ce&&(Se=1-Se),i.clearDepth(Se))},reset:function(){F=!1,ie=null,we=null,ye=null,ce=!1}}}function s(){let F=!1,ce=null,ie=null,we=null,ye=null,Se=null,Ye=null,gt=null,xe=null;return{setTest:function(Je){F||(Je?ue(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Je){ce!==Je&&!F&&(i.stencilMask(Je),ce=Je)},setFunc:function(Je,pt,Le){(ie!==Je||we!==pt||ye!==Le)&&(i.stencilFunc(Je,pt,Le),ie=Je,we=pt,ye=Le)},setOp:function(Je,pt,Le){(Se!==Je||Ye!==pt||gt!==Le)&&(i.stencilOp(Je,pt,Le),Se=Je,Ye=pt,gt=Le)},setLocked:function(Je){F=Je},setClear:function(Je){xe!==Je&&(i.clearStencil(Je),xe=Je)},reset:function(){F=!1,ce=null,ie=null,we=null,ye=null,Se=null,Ye=null,gt=null,xe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,v=null,y=null,S=null,M=null,_=null,E=new Pe(0,0,0),L=0,C=!1,R=null,N=null,H=null,D=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ne=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ne>=1):J.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ne>=2);let X=null,$={},G=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),U=new Ut().fromArray(G),Y=new Ut().fromArray(W);function te(F,ce,ie,we){let ye=new Uint8Array(4),Se=i.createTexture();i.bindTexture(F,Se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ie;Ye++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ce+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Se}let de={};de[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Kr),Ie(!1),be(uu),ue(i.CULL_FACE),me(fr);function ue(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Me(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ot(F,ce){return d[F]!==ce?(i.bindFramebuffer(F,ce),d[F]=ce,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ce(F,ce){let ie=p,we=!1;if(F){ie=f.get(ce),ie===void 0&&(ie=[],f.set(ce,ie));let ye=F.textures;if(ie.length!==ye.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ye=ye.length;Se<Ye;Se++)ie[Se]=i.COLOR_ATTACHMENT0+Se;ie.length=ye.length,we=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,we=!0);we&&i.drawBuffers(ie)}function We(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let je={[pr]:i.FUNC_ADD,[lp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};je[up]=i.MIN,je[dp]=i.MAX;let re={[fp]:i.ZERO,[pp]:i.ONE,[mp]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[vp]:i.SRC_ALPHA_SATURATE,[_p]:i.DST_COLOR,[xp]:i.DST_ALPHA,[gp]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[bp]:i.ONE_MINUS_DST_ALPHA,[Mp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Sp]:i.CONSTANT_ALPHA,[Tp]:i.ONE_MINUS_CONSTANT_ALPHA};function me(F,ce,ie,we,ye,Se,Ye,gt,xe,Je){if(F===fr){g===!0&&(Me(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),F!==cp){if(F!==m||Je!==C){if((b!==pr||S!==pr)&&(i.blendEquation(i.FUNC_ADD),b=pr,S=pr),Je)switch(F){case ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",F);break}else switch(F){case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",F);break}v=null,y=null,M=null,_=null,E.set(0,0,0),L=0,m=F,C=Je}return}ye=ye||ce,Se=Se||ie,Ye=Ye||we,(ce!==b||ye!==S)&&(i.blendEquationSeparate(je[ce],je[ye]),b=ce,S=ye),(ie!==v||we!==y||Se!==M||Ye!==_)&&(i.blendFuncSeparate(re[ie],re[we],re[Se],re[Ye]),v=ie,y=we,M=Se,_=Ye),(gt.equals(E)===!1||xe!==L)&&(i.blendColor(gt.r,gt.g,gt.b,xe),E.copy(gt),L=xe),m=F,C=!1}function ge(F,ce){F.side===Ot?Me(i.CULL_FACE):ue(i.CULL_FACE);let ie=F.side===Jt;ce&&(ie=!ie),Ie(ie),F.blending===ua&&F.transparent===!1?me(fr):me(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let we=F.stencilWrite;o.setTest(we),we&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ge(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function be(F){F!==ap?(ue(i.CULL_FACE),F!==N&&(F===uu?i.cullFace(i.BACK):F===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),N=F}function Qe(F){F!==H&&(q&&i.lineWidth(F),H=F)}function Ge(F,ce,ie){F?(ue(i.POLYGON_OFFSET_FILL),(D!==ce||k!==ie)&&(D=ce,k=ie,a.getReversed()&&(ce=-ce,ie=-ie),i.polygonOffset(ce,ie))):Me(i.POLYGON_OFFSET_FILL)}function mt(F){F?ue(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function ht(F){F===void 0&&(F=i.TEXTURE0+V-1),X!==F&&(i.activeTexture(F),X=F)}function ft(F,ce,ie){ie===void 0&&(X===null?ie=i.TEXTURE0+V-1:ie=X);let we=$[ie];we===void 0&&(we={type:void 0,texture:void 0},$[ie]=we),(we.type!==F||we.texture!==ce)&&(X!==ie&&(i.activeTexture(ie),X=ie),i.bindTexture(F,ce||de[F]),we.type=F,we.texture=ce)}function B(){let F=$[X];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function ee(){try{i.texSubImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function Oe(){try{i.texStorage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function P(){try{i.texStorage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function j(){try{i.texImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function pe(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function le(F,ce){u[F]!==ce&&(i.pixelStorei(F,ce),u[F]=ce)}function ve(F){U.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function Ee(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function se(F,ce){let ie=c.get(ce);ie===void 0&&(ie=new WeakMap,c.set(ce,ie));let we=ie.get(F);we===void 0&&(we=i.getUniformBlockIndex(ce,F.name),i.uniformBlockBinding(ce,we,we),ie.set(F,we))}function ae(F,ce,ie){let ye=c.get(ce).get(F);l[ye]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ie),l[ye]=ie)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,$={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,v=null,y=null,S=null,M=null,_=null,E=new Pe(0,0,0),L=0,C=!1,R=null,N=null,H=null,D=null,k=null,U.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Me,bindFramebuffer:ot,drawBuffers:Ce,useProgram:We,setBlending:me,setMaterial:ge,setFlipSided:Ie,setCullFace:be,setLineWidth:Qe,setPolygonOffset:Ge,setScissorTest:mt,activeTexture:ht,bindTexture:ft,unbindTexture:B,compressedTexImage2D:Xt,compressedTexImage3D:ut,texImage2D:T,texImage3D:j,pixelStorei:le,getParameter:pe,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:Oe,texStorage3D:P,texSubImage2D:Lt,texSubImage3D:ee,compressedTexSubImage2D:Be,compressedTexSubImage3D:Fe,scissor:ve,viewport:Ee,reset:Te}}function kv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):Zr("canvas")}function b(P,T,j){let pe=1,le=Oe(P);if((le.width>j||le.height>j)&&(pe=j/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ve=Math.floor(pe*le.width),Ee=Math.floor(pe*le.height);d===void 0&&(d=m(ve,Ee));let se=T?m(ve,Ee):d;return se.width=ve,se.height=Ee,se.getContext("2d").drawImage(P,0,0,ve,Ee),qe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ve+"x"+Ee+")."),se}else return"data"in P&&qe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function v(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,j,pe,le,ve=!1){if(P!==null){if(i[P]!==void 0)return i[P];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;pe&&(Ee=e.get("EXT_texture_norm16"),Ee||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===i.RED&&(j===i.FLOAT&&(se=i.R32F),j===i.HALF_FLOAT&&(se=i.R16F),j===i.UNSIGNED_BYTE&&(se=i.R8),j===i.UNSIGNED_SHORT&&Ee&&(se=Ee.R16_EXT),j===i.SHORT&&Ee&&(se=Ee.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.R8UI),j===i.UNSIGNED_SHORT&&(se=i.R16UI),j===i.UNSIGNED_INT&&(se=i.R32UI),j===i.BYTE&&(se=i.R8I),j===i.SHORT&&(se=i.R16I),j===i.INT&&(se=i.R32I)),T===i.RG&&(j===i.FLOAT&&(se=i.RG32F),j===i.HALF_FLOAT&&(se=i.RG16F),j===i.UNSIGNED_BYTE&&(se=i.RG8),j===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RG16_EXT),j===i.SHORT&&Ee&&(se=Ee.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RG8UI),j===i.UNSIGNED_SHORT&&(se=i.RG16UI),j===i.UNSIGNED_INT&&(se=i.RG32UI),j===i.BYTE&&(se=i.RG8I),j===i.SHORT&&(se=i.RG16I),j===i.INT&&(se=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGB8UI),j===i.UNSIGNED_SHORT&&(se=i.RGB16UI),j===i.UNSIGNED_INT&&(se=i.RGB32UI),j===i.BYTE&&(se=i.RGB8I),j===i.SHORT&&(se=i.RGB16I),j===i.INT&&(se=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),j===i.UNSIGNED_INT&&(se=i.RGBA32UI),j===i.BYTE&&(se=i.RGBA8I),j===i.SHORT&&(se=i.RGBA16I),j===i.INT&&(se=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RGB16_EXT),j===i.SHORT&&Ee&&(se=Ee.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),T===i.RGBA){let ae=ve?Ka:bt.getTransfer(le);j===i.FLOAT&&(se=i.RGBA32F),j===i.HALF_FLOAT&&(se=i.RGBA16F),j===i.UNSIGNED_BYTE&&(se=ae===Dt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RGBA16_EXT),j===i.SHORT&&Ee&&(se=Ee.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(P,T){let j;return P?T===null||T===mi||T===xr?j=i.DEPTH24_STENCIL8:T===ei?j=i.DEPTH32F_STENCIL8:T===pa&&(j=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===xr?j=i.DEPTH_COMPONENT24:T===ei?j=i.DEPTH_COMPONENT32F:T===pa&&(j=i.DEPTH_COMPONENT16),j}function E(P,T){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function C(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function R(P){H(P.target)}function N(P){D(P.target)}function H(P){P.removeEventListener("dispose",R),C(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",N),C(P),ne(P)}function k(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):H(T))}p.clear(),u.clear()}function V(P){let T=n.get(P);if(T.__webglInit===void 0)return;let j=P.source,pe=f.get(j);if(pe){let le=pe[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&q(P),Object.keys(pe).length===0&&f.delete(j)}n.remove(P)}function q(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let j=P.source,pe=f.get(j);delete pe[T.__cacheKey],a.memory.textures--}function ne(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&H(j),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let ve=0;ve<T.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(T.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)i.deleteFramebuffer(T.__webglFramebuffer[le]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pe=P.textures;for(let le=0,ve=pe.length;le<ve;le++){let Ee=n.get(pe[le]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(pe[le])}n.remove(P)}let J=0;function X(){J=0}function $(){return J}function G(P){J=P}function W(){let P=J;return P>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,P}function U(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Y(P,T){let j=n.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let pe=P.image;if(pe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(j,P,T);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function te(P,T){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){ge(j,P,T);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function de(P,T){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){ge(j,P,T);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function ue(P,T){let j=n.get(P);if(P.version>0&&j.__version!==P.version){Ie(j,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let Me={[on]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},ot={[nn]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Ce={[Dp]:i.NEVER,[Lu]:i.ALWAYS,[Np]:i.LESS,[Pu]:i.LEQUAL,[Fp]:i.EQUAL,[Iu]:i.GEQUAL,[Up]:i.GREATER,[Op]:i.NOTEQUAL};function We(P,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===hn||T.magFilter===fa||T.magFilter===gr||T.magFilter===ri||T.minFilter===hn||T.minFilter===fa||T.minFilter===gr||T.minFilter===ri)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Me[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Me[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Me[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ot[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==gr&&T.minFilter!==ri||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function je(P,T){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R),L(T));let pe=T.source,le=f.get(pe);le===void 0&&(le={},f.set(pe,le));let ve=U(T);if(ve!==P.__cacheKey){le[ve]===void 0&&(le[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),le[ve].usedTimes++;let Ee=le[P.__cacheKey];Ee!==void 0&&(le[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&q(T)),P.__cacheKey=ve,P.__webglTexture=le[ve].texture}return j}function re(P,T,j){return Math.floor(Math.floor(P/j)/T)}function me(P,T,j,pe){let ve=P.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,pe,T.data);else{ve.sort((F,ce)=>F.start-ce.start);let Ee=0;for(let F=1;F<ve.length;F++){let ce=ve[Ee],ie=ve[F],we=ce.start+ce.count,ye=re(ie.start,T.width,4),Se=re(ce.start,T.width,4);ie.start<=we+1&&ye===Se&&re(ie.start+ie.count-1,T.width,4)===ye?ce.count=Math.max(ce.count,ie.start+ie.count-ce.start):(++Ee,ve[Ee]=ie)}ve.length=Ee+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,ce=ve.length;F<ce;F++){let ie=ve[F],we=Math.floor(ie.start/4),ye=Math.ceil(ie.count/4),Se=we%T.width,Ye=Math.floor(we/T.width),gt=ye,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Se,Ye,gt,xe,j,pe,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function ge(P,T,j){let pe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=i.TEXTURE_3D);let le=je(P,T),ve=T.source;t.bindTexture(pe,P.__webglTexture,i.TEXTURE0+j);let Ee=n.get(ve);if(ve.version!==Ee.__version||le===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xe=bt.getPrimaries(bt.workingColorSpace),Je=T.colorSpace===oi?null:bt.getPrimaries(T.colorSpace),pt=T.colorSpace===oi||xe===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ae=b(T.image,!1,s.maxTextureSize);ae=Fe(T,ae);let Te=r.convert(T.format,T.colorSpace),F=r.convert(T.type),ce=M(T.internalFormat,Te,F,T.normalized,T.colorSpace,T.isVideoTexture);We(pe,T);let ie,we=T.mipmaps,ye=T.isVideoTexture!==!0,Se=Ee.__version===void 0||le===!0,Ye=ve.dataReady,gt=E(T,ae);if(T.isDepthTexture)ce=_(T.format===os,T.type),Se&&(ye?t.texStorage2D(i.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Te,F,null));else if(T.isDataTexture)if(we.length>0){ye&&Se&&t.texStorage2D(i.TEXTURE_2D,gt,ce,we[0].width,we[0].height);for(let xe=0,Je=we.length;xe<Je;xe++)ie=we[xe],ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Te,F,ie.data):t.texImage2D(i.TEXTURE_2D,xe,ce,ie.width,ie.height,0,Te,F,ie.data);T.generateMipmaps=!1}else ye?(Se&&t.texStorage2D(i.TEXTURE_2D,gt,ce,ae.width,ae.height),Ye&&me(T,ae,Te,F)):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Te,F,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ce,we[0].width,we[0].height,ae.depth);for(let xe=0,Je=we.length;xe<Je;xe++)if(ie=we[xe],T.format!==ai)if(Te!==null)if(ye){if(Ye)if(T.layerUpdates.size>0){let pt=Vu(ie.width,ie.height,T.format,T.type);for(let Le of T.layerUpdates){let Nt=ie.data.subarray(Le*pt/ie.data.BYTES_PER_ELEMENT,(Le+1)*pt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Le,ie.width,ie.height,1,Te,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,ae.depth,Te,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ce,ie.width,ie.height,ae.depth,0,ie.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,ae.depth,Te,F,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ce,ie.width,ie.height,ae.depth,0,Te,F,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&Se&&t.texStorage2D(i.TEXTURE_2D,gt,ce,we[0].width,we[0].height);for(let xe=0,Je=we.length;xe<Je;xe++)ie=we[xe],T.format!==ai?Te!==null?ye?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Te,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ce,ie.width,ie.height,0,ie.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Te,F,ie.data):t.texImage2D(i.TEXTURE_2D,xe,ce,ie.width,ie.height,0,Te,F,ie.data)}else if(T.isDataArrayTexture)if(ye){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ce,ae.width,ae.height,ae.depth),Ye)if(T.layerUpdates.size>0){let xe=Vu(ae.width,ae.height,T.format,T.type);for(let Je of T.layerUpdates){let pt=ae.data.subarray(Je*xe/ae.data.BYTES_PER_ELEMENT,(Je+1)*xe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ae.width,ae.height,1,Te,F,pt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,F,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,Te,F,ae.data);else if(T.isData3DTexture)ye?(Se&&t.texStorage3D(i.TEXTURE_3D,gt,ce,ae.width,ae.height,ae.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,F,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,Te,F,ae.data);else if(T.isFramebufferTexture){if(Se)if(ye)t.texStorage2D(i.TEXTURE_2D,gt,ce,ae.width,ae.height);else{let xe=ae.width,Je=ae.height;for(let pt=0;pt<gt;pt++)t.texImage2D(i.TEXTURE_2D,pt,ce,xe,Je,0,Te,F,null),xe>>=1,Je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),ae.parentNode!==xe){xe.appendChild(ae),u.add(T),xe.onpaint=Je=>{let pt=Je.changedElements;for(let Le of u)pt.includes(Le.image)&&(Le.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let pt=i.RGBA,Le=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pt,Le,Nt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ye&&Se){let xe=Oe(we[0]);t.texStorage2D(i.TEXTURE_2D,gt,ce,xe.width,xe.height)}for(let xe=0,Je=we.length;xe<Je;xe++)ie=we[xe],ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Te,F,ie):t.texImage2D(i.TEXTURE_2D,xe,ce,Te,F,ie);T.generateMipmaps=!1}else if(ye){if(Se){let xe=Oe(ae);t.texStorage2D(i.TEXTURE_2D,gt,ce,xe.width,xe.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,F,ae)}else t.texImage2D(i.TEXTURE_2D,0,ce,Te,F,ae);v(T)&&T.mipmapsAutoUpdate===!0&&y(pe),Ee.__version=ve.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ie(P,T,j){if(T.image.length!==6)return;let pe=je(P,T),le=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);let ve=n.get(le);if(le.version!==ve.__version||pe===!0){t.activeTexture(i.TEXTURE0+j);let Ee=bt.getPrimaries(bt.workingColorSpace),se=T.colorSpace===oi?null:bt.getPrimaries(T.colorSpace),ae=T.colorSpace===oi||Ee===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ce=[];for(let Le=0;Le<6;Le++)!Te&&!F?ce[Le]=b(T.image[Le],!0,s.maxCubemapSize):ce[Le]=F?T.image[Le].image:T.image[Le],ce[Le]=Fe(T,ce[Le]);let ie=ce[0],we=r.convert(T.format,T.colorSpace),ye=r.convert(T.type),Se=M(T.internalFormat,we,ye,T.normalized,T.colorSpace),Ye=T.isVideoTexture!==!0,gt=ve.__version===void 0||pe===!0,xe=le.dataReady,Je=E(T,ie);We(i.TEXTURE_CUBE_MAP,T);let pt;if(T.isDepthTexture){if(Se=_(T.format===os,T.type),gt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,ie.width,ie.height,0,we,ye,null)}else if(Te){Ye&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Se,ie.width,ie.height);for(let Le=0;Le<6;Le++){pt=ce[Le].mipmaps;for(let Nt=0;Nt<pt.length;Nt++){let gn=pt[Nt];T.format!==ai?we!==null?Ye?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt,0,0,gn.width,gn.height,we,gn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt,Se,gn.width,gn.height,0,gn.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt,0,0,gn.width,gn.height,we,ye,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt,Se,gn.width,gn.height,0,we,ye,gn.data)}}}else{if(pt=T.mipmaps,Ye&&gt){pt.length>0&&Je++;let Le=Oe(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Se,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(F){Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ce[Le].width,ce[Le].height,we,ye,ce[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,ce[Le].width,ce[Le].height,0,we,ye,ce[Le].data);for(let Nt=0;Nt<pt.length;Nt++){let bs=pt[Nt].image[Le].image;Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt+1,0,0,bs.width,bs.height,we,ye,bs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt+1,Se,bs.width,bs.height,0,we,ye,bs.data)}}else{Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,we,ye,ce[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,we,ye,ce[Le]);for(let Nt=0;Nt<pt.length;Nt++){let gn=pt[Nt];Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt+1,0,0,we,ye,gn.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Nt+1,Se,we,ye,gn.image[Le])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ve.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,j,pe,le,ve){let Ee=r.convert(j.format,j.colorSpace),se=r.convert(j.type),ae=M(j.internalFormat,Ee,se,j.normalized,j.colorSpace),Te=n.get(T),F=n.get(j);if(F.__renderTarget=T,!Te.__hasExternalTextures){let ce=Math.max(1,T.width>>ve),ie=Math.max(1,T.height>>ve);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ve,ae,ce,ie,T.depth,0,Ee,se,null):t.texImage2D(le,ve,ae,ce,ie,0,Ee,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,F.__webglTexture,0,Lt(T)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,F.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(P,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let pe=T.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,ve=_(T.stencilBuffer,le),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(T),ve,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(T),ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ve,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{let pe=T.textures;for(let le=0;le<pe.length;le++){let ve=pe[le],Ee=r.convert(ve.format,ve.colorSpace),se=r.convert(ve.type),ae=M(ve.internalFormat,Ee,se,ve.normalized,ve.colorSpace);ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(T),ae,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(T),ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(P,T,j){let pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(T.depthTexture);le.__renderTarget=T;let ve=pe?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||ve.width!==T.width||ve.height!==T.height)&&(ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0),pe?ue(T.depthTexture,0):Y(T.depthTexture,0);let Ee=le.__webglTexture,se=Lt(T),ae=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Te=T.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ji)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ae,Ee,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ae,Ee,0);else if(T.depthTexture.format===os)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ae,Ee,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(P){let T=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let pe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=pe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let pe=0;pe<6;pe++)Ge(T.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],P,0):Ge(T.__webglFramebuffer,P,0);else if(j){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=i.createRenderbuffer(),Qe(T.__webglDepthbuffer[pe],P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qe(T.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(P,T,j){let pe=n.get(P);T!==void 0&&be(pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&mt(P)}function ft(P){let T=P.texture,j=n.get(P),pe=n.get(T);P.addEventListener("dispose",N),L(P);let le=P.textures,ve=P.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=T.version,a.memory.textures++),ve){j.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){j.__webglFramebuffer[se]=[];for(let ae=0;ae<T.mipmaps.length;ae++)j.__webglFramebuffer[se][ae]=i.createFramebuffer()}else j.__webglFramebuffer[se]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)j.__webglFramebuffer[se]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let se=0,ae=le.length;se<ae;se++){let Te=n.get(le[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ee(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let ae=le[se];j.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let Te=r.convert(ae.format,ae.colorSpace),F=r.convert(ae.type),ce=M(ae.internalFormat,Te,F,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),ie=Lt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ce,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,j.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),We(i.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)be(j.__webglFramebuffer[se][ae],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else be(j.__webglFramebuffer[se],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);v(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let se=0,ae=le.length;se<ae;se++){let Te=le[se],F=n.get(Te),ce=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,F.__webglTexture),We(ce,Te),be(j.__webglFramebuffer,P,Te,i.COLOR_ATTACHMENT0+se,ce,0),v(Te)&&y(ce)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,pe.__webglTexture),We(se,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)be(j.__webglFramebuffer[ae],P,T,i.COLOR_ATTACHMENT0,se,ae);else be(j.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,se,0);v(T)?y(se):T.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&mt(P)}function B(P){let T=P.textures;for(let j=0,pe=T.length;j<pe;j++){let le=T[j];if(v(le)&&le.mipmapsAutoUpdate===!0){let ve=S(P),Ee=n.get(le).__webglTexture;t.bindTexture(ve,Ee),y(ve),t.unbindTexture()}}}let Xt=[];function ut(P){if(P.samples>0){if(ee(P)===!1){let T=P.textures,j=P.width,pe=P.height,le=i.COLOR_BUFFER_BIT,ve=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),se=T.length>1;if(se)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let F=n.get(T[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,j,pe,0,0,j,pe,le,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Xt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let F=n.get(T[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Lt(P){return Math.min(s.maxSamples,P.samples)}function ee(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Fe(P,T){let j=P.colorSpace,pe=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==On&&j!==oi&&(bt.getTransfer(j)===Dt?(pe!==ai||le!==Xn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",j)),T}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=G,this.setTexture2D=Y,this.setTexture2DArray=te,this.setTexture3D=de,this.setTextureCube=ue,this.rebindTextures=ht,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ee,this.dispose=k}function Hv(i,e){function t(n,s=oi){let r,a=bt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===Su)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===ai)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===wo||n===Ao||n===Ro||n===Co)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===bl||n===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===vl||n===Ml||n===El||n===Sl||n===Po||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===vl)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===zl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Io||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:zv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new he(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new $u,m={},b=t.getContextAttributes(),v=null,y=null,S=[],M=[],_=new oe,E=null,L=null,C=new Qt;C.viewport=new Ut;let R=new Qt;R.viewport=new Ut;let N=[C,R],H=new sl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Y=S[U];return Y===void 0&&(Y=new ea,S[U]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(U){let Y=S[U];return Y===void 0&&(Y=new ea,S[U]=Y),Y.getGripSpace()},this.getHand=function(U){let Y=S[U];return Y===void 0&&(Y=new ea,S[U]=Y),Y.getHandSpace()};function V(U){let Y=M.indexOf(U.inputSource);if(Y===-1)return;let te=S[Y];te!==void 0&&(te.update(U.inputSource,U.frame,c||a),te.dispatchEvent({type:U.type,data:U.inputSource}))}function q(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ne);for(let U=0;U<S.length;U++){let Y=M[U];Y!==null&&(M[U]=null,S[U].disconnect(Y))}D=null,k=null,g.reset();for(let U in m)delete m[U];if(e.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),L!==null){let U=L.camera;U.fov=L.fov,U.zoom=L.zoom,U.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,de=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?os:Ji,de=b.stencil?xr:mi);let Me={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Jn(d.textureWidth,d.textureHeight,{format:ai,type:Xn,depthTexture:new $i(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jn(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(U){for(let Y=0;Y<U.removed.length;Y++){let te=U.removed[Y],de=M.indexOf(te);de>=0&&(M[de]=null,S[de].disconnect(te))}for(let Y=0;Y<U.added.length;Y++){let te=U.added[Y],de=M.indexOf(te);if(de===-1){for(let Me=0;Me<S.length;Me++)if(Me>=M.length){M.push(te),de=Me;break}else if(M[Me]===null){M[Me]=te,de=Me;break}if(de===-1)break}let ue=S[de];ue&&ue.connect(te)}}function J(U,Y){Y===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Y.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let Y=U.near,te=U.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(te=g.depthFar)),H.near=R.near=C.near=Y,H.far=R.far=C.far=te,(D!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,k=H.far),H.layers.mask=U.layers.mask|6,C.layers.mask=H.layers.mask&-5,R.layers.mask=H.layers.mask&-3;let de=U.parent,ue=H.cameras;J(H,de);for(let Me=0;Me<ue.length;Me++)J(ue[Me],de);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&U.isPerspectiveCamera&&(L={camera:U,fov:U.fov,zoom:U.zoom}),X(U,H,de)};function X(U,Y,te){te===null?U.matrix.copy(Y.matrixWorld):(U.matrix.copy(te.matrixWorld),U.matrix.invert(),U.matrix.multiply(Y.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Y.projectionMatrix),U.projectionMatrixInverse.copy(Y.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=tr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(U){return m[U]};let $=null;function G(U,Y){if(h=Y.getViewerPose(c||a),p=Y,h!==null){let te=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let de=!1;te.length!==H.cameras.length&&(H.cameras.length=0,de=!0);for(let Ce=0;Ce<te.length;Ce++){let We=te[Ce],je=null;if(f!==null)je=f.getViewport(We);else{let me=u.getViewSubImage(d,We);je=me.viewport,Ce===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let re=N[Ce];re===void 0&&(re=new Qt,re.layers.enable(Ce),re.viewport=new Ut,N[Ce]=re),re.matrix.fromArray(We.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(We.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(je.x,je.y,je.width,je.height),Ce===0&&(H.matrix.copy(re.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),de===!0&&H.cameras.push(re)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ce=u.getDepthInformation(te[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<te.length;Ce++){let We=te[Ce].camera;if(We){let je=m[We];je||(je=new oo,m[We]=je);let re=u.getCameraImage(We);je.sourceTexture=re}}}}for(let te=0;te<S.length;te++){let de=M[te],ue=S[te];de!==null&&ue!==void 0&&ue.update(de,Y,c||a)}$&&$(U,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}let W=new xm;W.setAnimationLoop(G),this.setAnimationLoop=function(U){$=U},this.dispose=function(){}}},Vv=new Ke,Am=new at;Am.set(-1,0,0,0,1,0,0,0,1);function Wv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),v=b.envMap,y=b.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Am),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qv(i,e,t,n){let s={},r={};function a(b,v){let y=v.program;n.uniformBlockBinding(b,y,s[b.id])}function o(b,v){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",g));let S=v.program;n.updateUBOMapping(b,S);let M=e.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let v=i.createBuffer(),y=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],y=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,_=y.length;M<_;M++){let E=y[M];if(Array.isArray(E))for(let L=0,C=E.length;L<C;L++)h(E[L],M,L,S);else h(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,v,y,S){if(d(b,v,y,S)===!0){let M=b.__offset,_=b.value;if(Array.isArray(_)){let E=0;for(let L=0;L<_.length;L++){let C=_[L],R=x(C,!0);u(C,b.__data,E),E+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function u(b,v,y){typeof b=="number"||typeof b=="boolean"?v[y]=b:b.isMatrix3?(v[y]=b.elements[0],v[y+1]=b.elements[1],v[y+2]=b.elements[2],v[y+3]=0,v[y+4]=b.elements[3],v[y+5]=b.elements[4],v[y+6]=b.elements[5],v[y+7]=0,v[y+8]=b.elements[6],v[y+9]=b.elements[7],v[y+10]=b.elements[8],v[y+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-y),y):b.toArray(v,y)}function d(b,v,y,S){let M=b.value,_=v+"_"+y;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let E=S[_],L=!1;for(let C=0;C<M.length;C++)f(M[C],E,C)===!0&&(L=!0);return L}return f(M,S,_)}function f(b,v,y){if(v[y]===void 0)return typeof b=="number"||typeof b=="boolean"?v[y]=b:ArrayBuffer.isView(b)?v[y]=b.slice():v[y]=b.clone(),!0;{let S=v[y];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return v[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(b){let v=b.uniforms,y=0,S=16;for(let _=0,E=v.length;_<E;_++){let L=Array.isArray(v[_])?v[_]:[v[_]];for(let C=0,R=L.length;C<R;C++){let N=L[C],H=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(v[_])||Array.isArray(N.value),k=y;for(let q=0,ne=H.length;q<ne;q++){let J=H[q],X=x(J,D),$=y%S,G=$%X.boundary,W=$+G;y+=G,W!==0&&S-W<X.storage&&(y+=S-W),q===0&&(k=y),y+=X.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let M=y%S;return M>0&&(y+=S-M),b.__size=y,b.__cache={},this}function x(b,v){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let v=b.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function jv(){return Ui===null&&(Ui=new ia(Xv,16,16,Ns,gi),Ui.name="DFG_LUT",Ui.minFilter=hn,Ui.magFilter=hn,Ui.wrapS=zn,Ui.wrapT=zn,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var _r=class{constructor(e={}){let{canvas:t=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([ml,pl,fl]),m=new Set([Xn,mi,pa,xr,hl,ul]),b=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,M=null,_=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,N=null,H=null,D=null,k=null;this._outputColorSpace=lt;let V=0,q=0,ne=null,J=-1,X=null,$=new Ut,G=new Ut,W=null,U=new Pe(0),Y=0,te=t.width,de=t.height,ue=1,Me=null,ot=null,Ce=new Ut(0,0,te,de),We=new Ut(0,0,te,de),je=!1,re=new As,me=new kc,ge=!1,Ie=!1,be=new Ke,Qe=new I,Ge=new Ut,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function ft(){return ne===null?ue:1}let B=n;function Xt(w,O){return t.getContext(w,O)}let ut,Lt,ee,Be,Fe,Oe,P,T,j,pe,le,ve,Ee,se,ae,Te,F,ce,ie,we,ye,Se,Ye;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){let O="webgl2";if(B=Xt(O,w),B===null)throw Xt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(w){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),nt("WebGLRenderer: "+w.message),w}function gt(){ut=new sy(B),ut.init(),ye=new Hv(B,ut),Lt=new j_(B,ut,e,ye),ee=new Bv(B,ut),Lt.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),H=B.createFramebuffer(),D=B.createFramebuffer(),k=B.createFramebuffer(),Be=new oy(B),Fe=new Sv,Oe=new kv(B,ut,ee,Fe,Lt,ye,Be),P=new iy(C),T=new lx(B),Se=new q_(B,T),j=new ry(B,T,Be,Se),pe=new ly(B,j,T,Se,Be),ce=new cy(B,Lt,Oe),ae=new K_(Fe),le=new Ev(C,P,ut,Lt,Se,ae),ve=new Wv(C,Fe),Ee=new wv,se=new Lv(ut),F=new W_(C,P,ee,pe,p,l),Te=new Ov(C,pe,Lt),Ye=new qv(B,Be,Lt,ee),ie=new X_(B,ut,Be),we=new ay(B,ut,Be),Be.programs=le.programs,C.capabilities=Lt,C.extensions=ut,C.properties=Fe,C.renderLists=Ee,C.shadowMap=Te,C.state=ee,C.info=Be}x!==Xn&&(L=new uy(x,t.width,t.height,o,s,r));let xe=new Qu(C,B);this.xr=xe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(w){w!==void 0&&(ue=w,this.setSize(te,de,!1))},this.getSize=function(w){return w.set(te,de)},this.setSize=function(w,O,Q=!0){if(xe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}te=w,de=O,t.width=Math.floor(w*ue),t.height=Math.floor(O*ue),Q===!0&&(t.style.width=w+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(te*ue,de*ue).floor()},this.setDrawingBufferSize=function(w,O,Q){te=w,de=O,ue=Q,t.width=Math.floor(w*Q),t.height=Math.floor(O*Q),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(x===Xn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,O,Q,K){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,O,Q,K),ee.viewport($.copy(Ce).multiplyScalar(ft()).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,O,Q,K){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,O,Q,K),ee.scissor(G.copy(We).multiplyScalar(ft()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(w){ee.setScissorTest(je=w)},this.setOpaqueSort=function(w){Me=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Q=!0){let K=0;if(w){let Z=!1;if(ne!==null){let Re=ne.texture.format;Z=g.has(Re)}if(Z){let Re=ne.texture.type,ke=m.has(Re),Ae=F.getClearColor(),Ue=F.getClearAlpha(),Ve=Ae.r,ct=Ae.g,vt=Ae.b;ke?(b[0]=Ve,b[1]=ct,b[2]=vt,b[3]=Ue,B.clearBufferuiv(B.COLOR,0,b)):(v[0]=Ve,v[1]=ct,v[2]=vt,v[3]=Ue,B.clearBufferiv(B.COLOR,0,v))}else K|=B.COLOR_BUFFER_BIT}O&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),F.dispose(),Ee.dispose(),se.dispose(),Oe.dispose(),Fe.dispose(),P.dispose(),pe.dispose(),j.dispose(),Se.dispose(),Ye.dispose(),le.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",tf),xe.removeEventListener("sessionend",nf),qs.stop()};function Je(w){w.preventDefault(),Ya("WebGLRenderer: Context Lost."),R=!0}function pt(){Ya("WebGLRenderer: Context Restored."),R=!1;let w=Be.autoReset,O=Te.enabled,Q=Te.autoUpdate,K=Te.needsUpdate,Z=Te.type;gt(),Be.autoReset=w,Te.enabled=O,Te.autoUpdate=Q,Te.needsUpdate=K,Te.type=Z}function Le(w){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){let O=w.target;O.removeEventListener("dispose",Nt),gn(O)}function gn(w){bs(w),Fe.remove(w)}function bs(w){let O=Fe.get(w).programs;O!==void 0&&(O.forEach(function(Q){le.releaseProgram(Q)}),w.isShaderMaterial&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Q,K,Z,Re){O===null&&(O=mt);let ke=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ae=P0(w,O,Q,K,Z);ee.setMaterial(K,ke);let Ue=Q.index,Ve=1;if(K.wireframe===!0){if(Ue=j.getWireframeAttribute(Q),Ue===void 0)return;Ve=2}let ct=Q.drawRange,vt=Q.attributes.position,He=ct.start*Ve,Mt=(ct.start+ct.count)*Ve;Re!==null&&(He=Math.max(He,Re.start*Ve),Mt=Math.min(Mt,(Re.start+Re.count)*Ve)),Ue!==null?(He=Math.max(He,0),Mt=Math.min(Mt,Ue.count)):vt!=null&&(He=Math.max(He,0),Mt=Math.min(Mt,vt.count));let rn=Mt-He;if(rn<0||rn===1/0)return;Se.setup(Z,K,Ae,Q,Ue);let Vt,Ht=ie;if(Ue!==null&&(Vt=T.get(Ue),Ht=we,Ht.setIndex(Vt)),Z.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*ft()),Ht.setMode(B.LINES)):Ht.setMode(B.TRIANGLES);else if(Z.isLine){let wn=K.linewidth;wn===void 0&&(wn=1),ee.setLineWidth(wn*ft()),Z.isLineSegments?Ht.setMode(B.LINES):Z.isLineLoop?Ht.setMode(B.LINE_LOOP):Ht.setMode(B.LINE_STRIP)}else Z.isPoints?Ht.setMode(B.POINTS):Z.isSprite&&Ht.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Ht.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let wn=Z._multiDrawStarts,ze=Z._multiDrawCounts,Fn=Z._multiDrawCount,Ct=Ue?T.get(Ue).bytesPerElement:1,Xs=Fe.get(K).currentProgram.getUniforms();for(let An=0;An<Fn;An++)Xs.setValue(B,"_gl_DrawID",An),Ht.render(wn[An]/Ct,ze[An])}else if(Z.isInstancedMesh)Ht.renderInstances(He,rn,Z.count);else if(Q.isInstancedBufferGeometry){let wn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,wn);Ht.renderInstances(He,rn,ze)}else Ht.render(He,rn)};function ef(w,O,Q,K){N!==null&&w.isNodeMaterial&&N.setObject(K,w),ge===!0&&ae.setState(w,Q,!1),w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,Pa(w,O,K),w.side=Di,w.needsUpdate=!0,Pa(w,O,K),w.side=Ot):Pa(w,O,K)}this.compile=function(w,O,Q=null){Q===null&&(Q=w),N!==null&&N.renderStart(w,O,Q),M=se.get(Q),M.init(O),E.push(M),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),w!==Q&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Ie=this.localClippingEnabled,ge=ae.init(this.clippingPlanes,Ie),ge===!0&&ae.setGlobalState(this.clippingPlanes,O),N!==null&&Te.render(M.state.shadowsArray,Q,O);let K=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Re=Z.material;if(Re)if(Array.isArray(Re))for(let ke=0;ke<Re.length;ke++){let Ae=Re[ke];ef(Ae,Q,O,Z),K.add(Ae)}else ef(Re,Q,O,Z),K.add(Re)}),M=E.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(w,O,Q=null){let K=this.compile(w,O,Q);return new Promise(Z=>{function Re(){if(K.forEach(function(ke){let Ue=Fe.get(ke).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(ke)}),K.size===0){Z(w);return}setTimeout(Re,10)}ut.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let yh=null;function R0(w){yh&&yh(w)}function tf(){qs.stop()}function nf(){qs.start()}let qs=new xm;qs.setAnimationLoop(R0),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(w){yh=w,xe.setAnimationLoop(w),w===null?qs.stop():qs.start()},xe.addEventListener("sessionstart",tf),xe.addEventListener("sessionend",nf),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(w,O);let Q=xe.enabled===!0&&xe.isPresenting===!0,K=L!==null&&(ne===null||Q)&&L.begin(C,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(O),O=xe.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,ne),M=se.get(w,E.length),M.init(O),M.state.textureUnits=Oe.getTextureUnits(),E.push(M),be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?me.setFromArrayCamera(O):re.setFromProjectionMatrix(be,ni,O.reversedDepth),Ie=this.localClippingEnabled,ge=ae.init(this.clippingPlanes,Ie),S=Ee.get(w,_.length),S.init(),_.push(S),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let ke=C.xr.getDepthSensingMesh();ke!==null&&vh(ke,O,-1/0,C.sortObjects)}vh(w,O,0,C.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(Me,ot),ht=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ht&&F.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ae.beginShadows();let Z=M.state.shadowsArray;if(Te.render(Z,w,O),ge===!0&&ae.endShadows(),(K&&L.hasRenderPass())===!1){let ke=S.opaque,Ae=S.transmissive;if(M.setupLights(),O.isArrayCamera){let Ue=O.cameras;if(Ae.length>0)for(let Ve=0,ct=Ue.length;Ve<ct;Ve++){let vt=Ue[Ve];rf(ke,Ae,w,vt)}ht&&F.render(w);for(let Ve=0,ct=Ue.length;Ve<ct;Ve++){let vt=Ue[Ve];sf(S,w,vt,vt.viewport)}}else Ae.length>0&&rf(ke,Ae,w,O),ht&&F.render(w),sf(S,w,O)}ne!==null&&q===0&&(Oe.updateMultisampleRenderTarget(ne),Oe.updateRenderTargetMipmap(ne)),K&&L.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),Se.resetDefaultState(),J=-1,X=null,E.pop(),E.length>0?(M=E[E.length-1],Oe.setTextureUnits(M.state.textureUnits),ge===!0&&ae.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function vh(w,O,Q,K){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let ke=O.isArrayCamera?me:re;if(!w.frustumCulled||w.intersectsFrustum(ke)){K&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let Ae=pe.update(w),Ue=w.material;Ue.visible&&S.push(w,Ae,Ue,Q,Ge.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let ke=O.isArrayCamera?me:re;if(!w.frustumCulled||w.intersectsFrustum(ke)){let Ae=pe.update(w),Ue=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ge.copy(Ae.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(Ue)){let Ve=Ae.groups;for(let ct=0,vt=Ve.length;ct<vt;ct++){let He=Ve[ct],Mt=Ue[He.materialIndex];Mt&&Mt.visible&&S.push(w,Ae,Mt,Q,Ge.z,He,O)}}else Ue.visible&&S.push(w,Ae,Ue,Q,Ge.z,null,O)}}}let Re=w.children;for(let ke=0,Ae=Re.length;ke<Ae;ke++)vh(Re[ke],O,Q,K)}function sf(w,O,Q,K){let{opaque:Z,transmissive:Re,transparent:ke}=w;M.setupLightsView(Q),ge===!0&&ae.setGlobalState(C.clippingPlanes,Q),K&&ee.viewport($.copy(K)),Z.length>0&&Yo(Z,O,Q),Re.length>0&&Yo(Re,O,Q),ke.length>0&&Yo(ke,O,Q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function rf(w,O,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let He=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new Jn(1,1,{generateMipmaps:!0,type:He?gi:Xn,minFilter:ri,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Re=M.state.transmissionRenderTarget[K.id],ke=K.viewport||$;Re.setSize(ke.z*C.transmissionResolutionScale,ke.w*C.transmissionResolutionScale);let Ae=C.getRenderTarget(),Ue=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(Re),C.getClearColor(U),Y=C.getClearAlpha(),Y<1&&C.setClearColor(16777215,.5),C.clear(),ht&&F.render(Q);let ct=C.toneMapping;C.toneMapping=Ni;let vt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),ge===!0&&ae.setGlobalState(C.clippingPlanes,K),Yo(w,Q,K),Oe.updateMultisampleRenderTarget(Re),Oe.updateRenderTargetMipmap(Re),ut.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Mt=0,rn=O.length;Mt<rn;Mt++){let Vt=O[Mt],{object:Ht,geometry:wn,material:ze,group:Fn}=Vt;if(ze.side===Ot&&Ht.layers.test(K.layers)){let Ct=ze.side;ze.side=Jt,ze.needsUpdate=!0,af(Ht,Q,K,wn,ze,Fn),ze.side=Ct,ze.needsUpdate=!0,He=!0}}He===!0&&(Oe.updateMultisampleRenderTarget(Re),Oe.updateRenderTargetMipmap(Re))}C.setRenderTarget(Ae,Ue,Ve),C.setClearColor(U,Y),vt!==void 0&&(K.viewport=vt),C.toneMapping=ct}function Yo(w,O,Q){let K=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Re=w.length;Z<Re;Z++){let ke=w[Z],{object:Ae,geometry:Ue,group:Ve}=ke,ct=ke.material;ct.allowOverride===!0&&K!==null&&(ct=K),Ae.layers.test(Q.layers)&&af(Ae,O,Q,Ue,ct,Ve)}}function af(w,O,Q,K,Z,Re){N!==null&&Z.isNodeMaterial&&N.setObject(w,Z),w.onBeforeRender(C,O,Q,K,Z,Re),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(C,O,Q,K,w,Re),Z.transparent===!0&&Z.side===Ot&&Z.forceSinglePass===!1?(Z.side=Jt,Z.needsUpdate=!0,C.renderBufferDirect(Q,O,K,Z,w,Re),Z.side=Di,Z.needsUpdate=!0,C.renderBufferDirect(Q,O,K,Z,w,Re),Z.side=Ot):C.renderBufferDirect(Q,O,K,Z,w,Re),w.onAfterRender(C,O,Q,K,Z,Re)}function of(w){let O=0;for(let Q of w)Q.texture!==null&&O++;return O}function Pa(w,O,Q){O.isScene!==!0&&(O=mt);let K=Fe.get(w),Z=M.state.lights,Re=M.state.shadowsArray,ke=Z.state.version,Ae=le.getParameters(w,Z.state,Re,O,Q,M.state.lightProbeGridArray),Ue=le.getProgramCacheKey(Ae),Ve=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let ct=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=P.get(w.envMap||K.environment,ct),K.envMapRotation=K.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",Nt),Ve=new Map,K.programs=Ve,K.programVariants=new Map);let vt=Ve.get(Ue);if(vt!==void 0){if(K.currentProgram===vt&&K.lightsStateVersion===ke)return lf(w,Ae),vt}else Ae.uniforms=le.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,Q,Ae),w.onBeforeCompile(Ae,C),vt=le.acquireProgram(Ae,Ue),Ve.set(Ue,vt),K.uniforms=Ae.uniforms;let He=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=ae.uniform),lf(w,Ae),K.needsLights=L0(w),K.lightsStateVersion=ke,K.needsLights&&(He.ambientLightColor.value=Z.state.ambient,He.lightProbe.value=Z.state.probe,He.sunLights.value=Z.state.sun,He.sunLightShadows.value=Z.state.sunShadow,He.directionalLights.value=Z.state.directional,He.directionalLightShadows.value=Z.state.directionalShadow,He.spotLights.value=Z.state.spot,He.spotLightShadows.value=Z.state.spotShadow,He.rectAreaLights.value=Z.state.rectArea,He.ltc_1.value=Z.state.rectAreaLTC1,He.ltc_2.value=Z.state.rectAreaLTC2,He.pointLights.value=Z.state.point,He.pointLightShadows.value=Z.state.pointShadow,He.hemisphereLights.value=Z.state.hemi,He.sunShadowMatrix.value=Z.state.sunShadowMatrix,He.sunShadowCascade.value=Z.state.sunShadowCascade,He.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,He.spotLightMatrix.value=Z.state.spotLightMatrix,He.spotLightMap.value=Z.state.spotLightMap,He.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=of(M.state.lightProbeGridArray),K.currentProgram=vt,K.uniformsList=null,vt}function C0(w,O,Q,K,Z){let Re=Fe.get(w),ke=Re.currentProgram.id+","+K+","+Z,Ae=Re.programVariants.get(ke);return Ae===void 0?(Ae=Pa(w,O,Q),Re.programVariants.set(ke,Ae)):(Re.currentProgram=Ae,Re.uniformsList=null,Re.outputColorSpace=K,Re.toneMapping=Z),Ae}function cf(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=ga.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function lf(w,O){let Q=Fe.get(w);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function P0(w,O,Q,K,Z){O.isScene!==!0&&(O=mt),Oe.resetTextureUnits();let Re=O.fog,ke=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Ae=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:bt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ve=P.get(K.envMap||ke,Ue),ct=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,vt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),He=!!Q.morphAttributes.position,Mt=!!Q.morphAttributes.normal,rn=!!Q.morphAttributes.color,Vt=Ni;K.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Vt=C.toneMapping);let Ht=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,wn=Ht!==void 0?Ht.length:0,ze=Fe.get(K),Fn=M.state.lights;if(ge===!0&&(Ie===!0||w!==X)){let jt=w===X&&K.id===J;ae.setState(K,w,jt)}let Ct=!1,Xs=!1;K.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Fn.state.version||Z.isBatchedMesh&&ze.batching===!1||!Z.isBatchedMesh&&ze.batching===!0||Z.isBatchedMesh&&ze.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ze.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ze.instancing===!1||!Z.isInstancedMesh&&ze.instancing===!0||Z.isSkinnedMesh&&ze.skinning===!1||!Z.isSkinnedMesh&&ze.skinning===!0||Z.isInstancedMesh&&ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ze.instancingMorph===!1&&Z.morphTexture!==null||ze.envMap!==Ve||K.fog===!0&&ze.fog!==Re||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ae.numPlanes||ze.numIntersection!==ae.numIntersection)||ze.vertexAlphas!==ct||ze.vertexTangents!==vt||ze.morphTargets!==He||ze.morphNormals!==Mt||ze.morphColors!==rn||ze.morphTargetsCount!==wn||ze.numLightProbeGrids!==of(M.state.lightProbeGridArray)?Ct=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==Vt)&&(Xs=!0):(Ct=!0,ze.__version=K.version);let An=ze.currentProgram;(Ct===!0||Xs===!0)&&(An=Xs===!0?C0(K,O,Z,Ae,Vt):Pa(K,O,Z),N&&K.isNodeMaterial&&N.onUpdateProgram(K,An,ze));let Jo=!1,_s=!1,js=!1,wt=An.getUniforms(),Sn=ze.uniforms;if(ee.useProgram(An.program)&&(Jo=!0,_s=!0,js=!0),K.id!==J&&(J=K.id,_s=!0),Jo||X!==w){ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),wt.setValue(B,"projectionMatrix",w.projectionMatrix),wt.setValue(B,"viewMatrix",w.matrixWorldInverse);let xn=wt.map.cameraPosition;xn!==void 0&&xn.setValue(B,Qe.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&wt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,_s=!0,js=!0)}if(ze.needsLights&&(Fn.state.sunShadowMap.length>0&&wt.setValue(B,"sunShadowMap",Fn.state.sunShadowMap,Oe),Fn.state.directionalShadowMap.length>0&&wt.setValue(B,"directionalShadowMap",Fn.state.directionalShadowMap,Oe),Fn.state.spotShadowMap.length>0&&wt.setValue(B,"spotShadowMap",Fn.state.spotShadowMap,Oe),Fn.state.pointShadowMap.length>0&&wt.setValue(B,"pointShadowMap",Fn.state.pointShadowMap,Oe)),Z.isSkinnedMesh){wt.setOptional(B,Z,"bindMatrix"),wt.setOptional(B,Z,"bindMatrixInverse");let jt=Z.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),wt.setValue(B,"boneTexture",jt.boneTexture,Oe))}Z.isBatchedMesh&&(wt.setOptional(B,Z,"batchingTexture"),wt.setValue(B,"batchingTexture",Z._matricesTexture,Oe),wt.setOptional(B,Z,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",Z._indirectTexture,Oe),wt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",Z._colorsTexture,Oe));let li=Q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&ce.update(Z,Q,An),(_s||ze.receiveShadow!==Z.receiveShadow)&&(ze.receiveShadow=Z.receiveShadow,wt.setValue(B,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=jv()),_s){if(wt.setValue(B,"toneMappingExposure",C.toneMappingExposure),ze.needsLights&&I0(Sn,js),Re&&K.fog===!0&&ve.refreshFogUniforms(Sn,Re),ve.refreshMaterialUniforms(Sn,K,ue,de,M.state.transmissionRenderTarget[w.id]),ze.needsLights&&ze.numLightProbeGrids>0){let jt=y,xn=0;for(let zi of M.state.lightProbeGridArray)zi.texture!==null&&(jt.textures[xn]=zi.texture,jt.min[xn]=zi.boundingBox.min,jt.max[xn]=zi.boundingBox.max,jt.resolution[xn]=zi.resolution,xn++);for(let zi in jt)jt[zi].length=xn;Sn.probesSH.value=jt.textures,Sn.probesMin.value=jt.min,Sn.probesMax.value=jt.max,Sn.probesResolution.value=jt.resolution}ga.upload(B,cf(ze),Sn,Oe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ga.upload(B,cf(ze),Sn,Oe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&wt.setValue(B,"center",Z.center),wt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),wt.setValue(B,"normalMatrix",Z.normalMatrix),wt.setValue(B,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){let jt=K.uniformsGroups;for(let xn=0,zi=jt.length;xn<zi;xn++){let uf=jt[xn];Ye.update(uf,An),Ye.bind(uf,An)}}return An}function I0(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function L0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,O,Q){let K=Fe.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=O,Fe.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Q=Fe.get(w);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Q=0){ne=w,V=O,q=Q;let K=null,Z=!1,Re=!1;if(w){let Ae=Fe.get(w);if(Ae.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(B.FRAMEBUFFER,Ae.__webglFramebuffer),$.copy(w.viewport),G.copy(w.scissor),W=w.scissorTest,ee.viewport($),ee.scissor(G),ee.setScissorTest(W),J=-1;return}else if(Ae.__webglFramebuffer===void 0)Oe.setupRenderTarget(w);else if(Ae.__hasExternalTextures)Oe.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ct=w.depthTexture;if(Ae.__boundDepthTexture!==ct){if(ct!==null&&Fe.has(ct)&&(w.width!==ct.image.width||w.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Re=!0);let Ve=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?K=Ve[O][Q]:K=Ve[O],Z=!0):w.samples>0&&Oe.useMultisampledRTT(w)===!1?K=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?K=Ve[Q]:K=Ve,$.copy(w.viewport),G.copy(w.scissor),W=w.scissorTest}else $.copy(Ce).multiplyScalar(ue).floor(),G.copy(We).multiplyScalar(ue).floor(),W=je;if(Q!==0&&(K=H),ee.bindFramebuffer(B.FRAMEBUFFER,K)&&ee.drawBuffers(w,K),ee.viewport($),ee.scissor(G),ee.setScissorTest(W),Z){let Ae=Fe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,Q)}else if(Re){let Ae=O;for(let Ue=0;Ue<w.textures.length;Ue++){let Ve=Fe.get(w.textures[Ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ue,Ve.__webglTexture,Q,Ae)}}else if(w!==null&&Q!==0){let Ae=Fe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,Q)}J=-1};function hf(w){let O=Fe.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Lt.textureFormatReadable(w.format),O.__typeReadable=Lt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Q,K,Z,Re,ke,Ae=0){if(!(w&&w.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){ee.bindFramebuffer(B.FRAMEBUFFER,Ue);try{let Ve=w.textures[Ae],ct=Ve.format,vt=Ve.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let He=hf(Ve);if(He.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-K&&Q>=0&&Q<=w.height-Z&&B.readPixels(O,Q,K,Z,ye.convert(ct),ye.convert(vt),Re)}finally{let Ve=ne!==null?Fe.get(ne).__webglFramebuffer:null;ee.bindFramebuffer(B.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,O,Q,K,Z,Re,ke,Ae=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(O>=0&&O<=w.width-K&&Q>=0&&Q<=w.height-Z){ee.bindFramebuffer(B.FRAMEBUFFER,Ue);let Ve=w.textures[Ae],ct=Ve.format,vt=Ve.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let He=hf(Ve);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(O,Q,K,Z,ye.convert(ct),ye.convert(vt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let rn=ne!==null?Fe.get(ne).__webglFramebuffer:null;ee.bindFramebuffer(B.FRAMEBUFFER,rn);let Vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Hp(B,Vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Mt),B.deleteSync(Vt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Q=0){let K=Math.pow(2,-Q),Z=Math.floor(w.image.width*K),Re=Math.floor(w.image.height*K),ke=O!==null?O.x:0,Ae=O!==null?O.y:0;Oe.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,ke,Ae,Z,Re),ee.unbindTexture()},this.copyTextureToTexture=function(w,O,Q=null,K=null,Z=0,Re=0){let ke,Ae,Ue,Ve,ct,vt,He,Mt,rn,Vt=w.isCompressedTexture?w.mipmaps[Re]:w.image;if(Q!==null)ke=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,ct=Q.min.y,vt=Q.isBox3?Q.min.z:0;else{let wt=Math.pow(2,-Z);ke=Math.floor(Vt.width*wt),Ae=Math.floor(Vt.height*wt),w.isDataArrayTexture?Ue=Vt.depth:w.isData3DTexture?Ue=Math.floor(Vt.depth*wt):Ue=1,Ve=0,ct=0,vt=0}K!==null?(He=K.x,Mt=K.y,rn=K.z):(He=0,Mt=0,rn=0);let Ht=ye.convert(O.format),wn=ye.convert(O.type),ze;O.isData3DTexture?(Oe.setTexture3D(O,0),ze=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Oe.setTexture2DArray(O,0),ze=B.TEXTURE_2D_ARRAY):(Oe.setTexture2D(O,0),ze=B.TEXTURE_2D),ee.activeTexture(B.TEXTURE0),ee.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ee.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ee.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Fn=ee.getParameter(B.UNPACK_ROW_LENGTH),Ct=ee.getParameter(B.UNPACK_IMAGE_HEIGHT),Xs=ee.getParameter(B.UNPACK_SKIP_PIXELS),An=ee.getParameter(B.UNPACK_SKIP_ROWS),Jo=ee.getParameter(B.UNPACK_SKIP_IMAGES);ee.pixelStorei(B.UNPACK_ROW_LENGTH,Vt.width),ee.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vt.height),ee.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),ee.pixelStorei(B.UNPACK_SKIP_ROWS,ct),ee.pixelStorei(B.UNPACK_SKIP_IMAGES,vt);let _s=w.isDataArrayTexture||w.isData3DTexture,js=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let wt=Fe.get(w),Sn=Fe.get(O),li=Fe.get(wt.__renderTarget),jt=Fe.get(Sn.__renderTarget);ee.bindFramebuffer(B.READ_FRAMEBUFFER,li.__webglFramebuffer),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let xn=0;xn<Ue;xn++)_s&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,Z,vt+xn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(O).__webglTexture,Re,rn+xn)),B.blitFramebuffer(Ve,ct,Ve+ke,ct+Ae,He,Mt,He+ke,Mt+Ae,B.DEPTH_BUFFER_BIT,B.NEAREST);ee.bindFramebuffer(B.READ_FRAMEBUFFER,null),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||Fe.has(w)){let wt=Fe.get(w),Sn=Fe.get(O);ee.bindFramebuffer(B.READ_FRAMEBUFFER,D),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let li=0;li<Ue;li++)_s?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.__webglTexture,Z,vt+li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wt.__webglTexture,Z),js?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Sn.__webglTexture,Re,rn+li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Sn.__webglTexture,Re),Z!==0?B.blitFramebuffer(Ve,ct,Ve+ke,ct+Ae,He,Mt,He+ke,Mt+Ae,B.COLOR_BUFFER_BIT,B.NEAREST):js?B.copyTexSubImage3D(ze,Re,He,Mt,rn+li,Ve,ct,ke,Ae):B.copyTexSubImage2D(ze,Re,He,Mt,Ve,ct,ke,Ae);ee.bindFramebuffer(B.READ_FRAMEBUFFER,null),ee.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else js?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(ze,Re,He,Mt,rn,ke,Ae,Ue,Ht,wn,Vt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(ze,Re,He,Mt,rn,ke,Ae,Ue,Ht,Vt.data):B.texSubImage3D(ze,Re,He,Mt,rn,ke,Ae,Ue,Ht,wn,Vt):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,He,Mt,ke,Ae,Ht,wn,Vt.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,He,Mt,Vt.width,Vt.height,Ht,Vt.data):B.texSubImage2D(B.TEXTURE_2D,Re,He,Mt,ke,Ae,Ht,wn,Vt);ee.pixelStorei(B.UNPACK_ROW_LENGTH,Fn),ee.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct),ee.pixelStorei(B.UNPACK_SKIP_PIXELS,Xs),ee.pixelStorei(B.UNPACK_SKIP_ROWS,An),ee.pixelStorei(B.UNPACK_SKIP_IMAGES,Jo),Re===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(ze),ee.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&Oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Oe.setTextureCube(w,0):w.isData3DTexture?Oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Oe.setTexture2DArray(w,0):Oe.setTexture2D(w,0),ee.unbindTexture()},this.resetState=function(){V=0,q=0,ne=null,ee.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var ls=class i extends he{constructor(){let e=i.SkyShader,t=new Ln({name:e.name,uniforms:jl.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Jt,depthWrite:!1});super(new Xe(1,1,1),t),this.isSky=!0}};ls.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Bo=class extends Zn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Xe;e.deleteAttribute("uv");let t=new fe({side:Jt}),n=new fe,s=new si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new he(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vn(e,n,6),o=new Gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new he(e,ba(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new he(e,ba(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new he(e,ba(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new he(e,ba(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new he(e,ba(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new he(e,ba(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ba(i){return new yo({color:0,emissive:16777215,emissiveIntensity:i})}var tt=null,_i=null,us=!1,va=null,bi=null,_n=null,yn=null,ya=null,ds=null,Bi=null,fs=null,Us=null,Ma=null,id=null,Cm=null,$l="",Ql=6,td=0,Pm=1e3,It={rpm:780,gear:0,shift:0,shiftTo:0,ev:null,evT:0};try{us=localStorage.getItem("njMute")==="1"}catch{}var yi=()=>Math.random()*2-1;function Kv(i,e){let t=tt.sampleRate,n=Math.round(t*i),s=Math.round(t*.06),r=new Float32Array(n+s);e(r,t);let a=tt.createBuffer(1,n,t),o=a.getChannelData(0);for(let l=0;l<n;l++)o[l]=l<s?r[l]*(l/s)+r[n+l]*(1-l/s):r[l];return a}function th(i,e){let t=tt.sampleRate,n=Math.round(t*i),s=new Float32Array(n);e((c,h)=>{s[(c%n+n)%n]+=h},t,n);let r=0;for(let c=0;c<n;c++)r=Math.max(r,Math.abs(s[c]));let a=tt.createBuffer(1,n,t),o=a.getChannelData(0),l=r>0?.9/r:1;for(let c=0;c<n;c++)o[c]=s[c]*l;return a}function nd(i){return Kv(4,e=>{let t=0,n=0,s=0,r=0;for(let a=0;a<e.length;a++){let o=yi();i===1?(t=.997*t+o*.0555,n=.985*n+o*.0507,s=.95*s+o*.1,e[a]=(t+n+s+o*.18)*1.6):i===2?(r=(r+o*.02)/1.02,e[a]=r*3.5):e[a]=o}})}function Yv(){let t=120/Pm,n=t/8,s=[1,.74,1.12,.68,.97,.8,1.07,.71];return th(t*12,(r,a)=>{let o=0;for(let l=0;l<12;l++)for(let c=0;c<8;c++){let h=(l*8+c+yi()*.035)*n,u=s[c]*(1+.13*yi()),d=Math.round(h*a),f=Math.round(a*n*.95),p=9e-4+Math.random()*4e-4,x=.0026;for(let g=0;g<f;g++){let m=g/a,b=m-.0017;o+=(yi()-o)*.3;let v=m/p*Math.exp(1-m/p);b>0&&(v-=.55*(b/x)*Math.exp(1-b/x)),v+=o*.55*Math.exp(-m/.0045),r(d+g,u*v)}}})}function Jv(){return th(3,(i,e,t)=>{let n=t/e,s=.5;for(let r=0;r<n*60;r++){s=Math.min(1,Math.max(.15,s+yi()*.35));let a=Math.round(2600/60*s*1.6);for(let o=0;o<a;o++){let l=Math.round((r/60+Math.random()/60)*e),c=Math.pow(Math.random(),1.7)*(.4+s),h=Math.round(e*(3e-4+Math.random()*.0013)),u=0;for(let d=0;d<h;d++){let f=yi()*Math.exp(-d/(h*.35));i(l+d,c*(f-u)),u=f}}}})}function Zv(){return th(5,(i,e,t)=>{let n=Math.round(t/e*1150);for(let s=0;s<n;s++){let r=Math.floor(Math.random()*t),a=Math.pow(Math.random(),2.3),o=Math.random();if(o<.7){let l=Math.round(e*(4e-4+Math.random()*.0014)),c=Math.exp(-1/(l*.3)),h=0,u=a;for(let d=0;d<l;d++){let f=yi()*u;i(r+d,f-h),h=f,u*=c}}else{let l=o<.93?0:o<.985?1:2,c=l===0?1700+Math.random()*4300:l===1?1100+Math.random()*2300:320+Math.random()*500,h=l===0?.0015+Math.random()*.005:l===1?.005+Math.random()*.012:.006+Math.random()*.01,u=l===2?.5+Math.random()*.5:a*(l?.45:.55),d=Math.round(e*h*5),f=Math.exp(-1/(e*h)),p=l===1?Math.pow(1.12,1/(e*h)):1,x=6.2832*c/e,g=Math.cos(x),m=Math.sin(x),b=0,v=1,y=u,S=l===2?1:0,M=0;for(let _=0;_<d;_++){let E=b*y;if(S>.01){let C=yi()*S;E=.6*E+.5*(C-M),M=C,S*=.97}i(r+_,E);let L=b*g+v*m;v=v*g-b*m,b=L,y*=f,p!==1&&(_&15)===0&&(x*=Math.pow(p,16),g=Math.cos(x),m=Math.sin(x))}}}})}function $v(){let i=[{f:4420,per:.75,np:3,a:.5},{f:4870,per:.6,np:4,a:.32},{f:5230,per:1,np:3,a:.22}];return th(6,(e,t)=>{i.forEach(n=>{let s=Math.random()*n.per,r=Math.round(6/n.per);for(let a=0;a<r;a++){let o=n.a*(.75+Math.random()*.25),l=s+a*n.per;for(let c=0;c<n.np;c++){let h=Math.round((l+c*.029)*t),u=Math.round(t*.017);for(let d=0;d<u;d++){let f=d/u,p=d/t,x=Math.pow(Math.sin(Math.PI*f),2),g=n.f*(1-.025*f);e(h+d,o*x*(Math.sin(6.2832*g*p)+.14*Math.sin(12.566*g*p)))}}}})})}function Im(i){let e=tt.sampleRate,t=5+i*3,n=Math.round(e*t),s=new Float32Array(n),r=64,a=[],o=.05+i*.5,l=4+Math.floor(Math.random()*4);for(let M=0;M<l;M++)a.push([o,.04+Math.random()*(M?.3:.12),.5+Math.random()*1.5,M?.35+Math.random()*.75:1]),o+=.2+Math.random()*.9*(1+i);let c=330-i*200,h=1-Math.exp(-6.2832*c/e),u=i<.35,d=Math.round(e*.5),f=M=>{let _=0;for(let[E,L,C,R]of a){let N=M-E;N>0&&(_+=R*(N<L?N/L:Math.exp(-(N-L)/C)))}return _*Math.min(1,(t-M)/1.2)},p=0,x=0,g=0,m=0,b=f(0);for(let M=0;M<n;M+=r){let _=f((M+r)/e),E=(_-b)/r,L=b;for(let C=M;C<M+r&&C<n;C++){let R=yi();p=(p+R*.02)/1.02,x+=(p*3.5-x)*h,g+=(x-g)*h;let N=g*L*2.2;if(L+=E,u&&C<d){let H=C/e,D=R-m;N+=D*.55*Math.exp(-H/.045)+(H>.09?D*.25*Math.exp(-(H-.09)/.03):0)}m=R,s[C]=N}b=_}let v=0;for(let M=0;M<n;M++)v=Math.max(v,Math.abs(s[M]));let y=tt.createBuffer(1,n,e),S=y.getChannelData(0);for(let M=0;M<n;M++)S[M]=s[M]*(.9/(v||1));return y}function vn(i,e){let t=tt.createBufferSource();return t.buffer=i,t.loop=!0,e&&(t.playbackRate.value=e),t.start(0,Math.random()*i.duration*.9),t}function mn(i,e,t){let n=i;return e.forEach(s=>{n.connect(s),n=s}),n.connect(t||_i),n}function kt(i){let e=tt.createGain();return e.gain.value=i,e}function At(i,e,t,n){let s=tt.createBiquadFilter();return s.type=i,s.frequency.value=e,t!=null&&(s.Q.value=t),n!=null&&(s.gain.value=n),s}function Bn(i,e,t){let n=tt.createOscillator();n.frequency.value=i;let s=kt(e);return n.connect(s),s.connect(t),n.start(),n}function Rm(i){let e=tt.createWaveShaper(),t=new Float32Array(512);for(let n=0;n<512;n++){let s=n/256-1;t[n]=Math.tanh(s*i)/Math.tanh(i)}return e.curve=t,e}function Ho(i){if(tt){tt.state==="suspended"&&tt.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;tt=new e,_i=tt.createGain(),_i.gain.value=us?0:.9;let t=tt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,_i.connect(t),t.connect(tt.destination),va=nd(0),bi=nd(1),_n=nd(2),yn=Jv();let n=kt(0),s=kt(1),r=At("bandpass",380,.6);Bn(.07,160,r.frequency),Bn(.093,.3,s.gain),Bn(.21,.18,s.gain),mn(vn(bi),[r,s,n]);let a=At("bandpass",1650,7),o=kt(.06);Bn(.05,260,a.frequency),mn(vn(va),[a,o],s);let l=At("bandpass",5200,.6),c=kt(0),h=kt(.6);Bn(.11,.4,h.gain),Bn(.29,.2,h.gain),Bn(.06,900,l.frequency),mn(vn(va),[l,h,c]);let u=At("bandpass",520,.9),d=kt(0),f=kt(1);Bn(.43,190,u.frequency),Bn(.31,.35,f.gain),mn(vn(bi),[u,f,d]);let p=kt(0);mn(vn(yn,.9),[At("bandpass",3800,.5),p]),ds={wg:n,hg:c,sg:d,sgr:p},i||Qv(),tt.state==="suspended"&&tt.resume(),document.addEventListener("visibilitychange",()=>{tt&&(document.hidden?tt.suspend():tt.resume())})}function Qv(){let i=vn(Yv(),.78),e=kt(1),t=Rm(2.4),n=At("highpass",32,.7),s=At("peaking",105,1.1,8),r=At("peaking",330,2,4),a=At("peaking",760,1.4,3),o=At("lowpass",600,.8),l=kt(0);mn(i,[e,t,n,s,r,a,o,l]);let c=At("bandpass",650,.8),h=kt(0);mn(vn(bi),[c,h]),Bi={es:i,drive:e,elp:o,eg:l,rg:h,roar:c};let u=kt(0);mn(vn(_n),[At("lowpass",240,.7),u]);let d=kt(0);mn(vn(yn,.8),[At("highpass",1500),At("lowpass",6500),d]);let f=kt(0);mn(vn(yn),[At("bandpass",2400,.5),f]);let p=kt(0),x=kt(1);Bn(6.5,.45,x.gain),mn(vn(_n),[At("lowpass",190,.9),x,p]),fs={rollG:u,crG:d,sprG:f,digG:p};let g=kt(0);mn(vn(_n),[At("lowpass",420,.7),g]),id={fg:g};let m=kt(1);mn(m,[Rm(3),At("bandpass",1500,.7),At("peaking",2900,2,5)]),Cm={hin:m}}function Lm(){if(Us)return Us;let i=kt(0);mn(vn(Zv()),[At("highpass",380),At("lowpass",9e3),i]);let e=kt(0);mn(vn(bi),[At("highpass",110),At("lowpass",1e3,.6),e]);let t=kt(0);return mn(vn(va),[At("highpass",2500),At("lowpass",7e3),t]),ya=[],[.15,.5,.85].forEach((n,s)=>setTimeout(()=>{ya[s]=Im(n)},400+s*900)),Us={rg:i,rg2:e,rg3:t}}function eM(){if(Ma)return Ma;let i=kt(0);return mn(vn($v()),[At("highpass",3e3),i]),Ma={cg:i}}function nh(i){us=i==null?!us:!!i;try{localStorage.setItem("njMute",us?"1":"0")}catch{}return tt&&_i.gain.setTargetAtTime(us?0:.9,tt.currentTime,.05),us}function ih(){return us}function qt(i,e,t){i.setTargetAtTime(e,tt.currentTime,t||.25)}function Dm(i,e,t,n,s,r){i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(t,e+n),i.gain.setValueAtTime(t,e+Math.max(n,s-r)),i.gain.linearRampToValueAtTime(0,e+s)}function vr(i,e,t,n,s,r){let a=tt.currentTime+(s||0),o=tt.createOscillator(),l=tt.createGain();o.type=t||"sine",o.frequency.setValueAtTime(i,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+e),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(_i),o.start(a),o.stop(a+e+.05)}function $e(i,e,t,n,s,r,a,o){let l=tt.currentTime+(r||0),c=tt.createBufferSource();c.buffer=o||va;let h=At(t,n,s),u=tt.createGain();a&&h.frequency.exponentialRampToValueAtTime(a,l+i),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(e,l+Math.min(.03,i/3)),u.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h),h.connect(u),u.connect(_i),c.start(l,Math.random()*2),c.stop(l+i+.05)}function hs(i,e,t,n,s){let r=tt.currentTime+(s||0);i.forEach((a,o)=>{let l=tt.createOscillator(),c=tt.createGain();l.frequency.value=a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(n*t[o],r+.002),c.gain.exponentialRampToValueAtTime(1e-4,r+e[o]),l.connect(c),c.connect(_i),l.start(r),l.stop(r+e[o]+.05)})}function yr(i,e,t,n,s){let r=tt.currentTime+i,a=tt.createGain();Dm(a,r,s,.012,e,.04),a.connect(Cm.hin),[t,n].forEach(o=>{let l=tt.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(o*.97,r),l.frequency.linearRampToValueAtTime(o,r+.03),l.connect(a),l.start(r),l.stop(r+e+.05)})}function tM(i,e,t,n,s){let r=tt.createBufferSource(),a=kt(e);if(r.buffer=i,r.playbackRate.value=t||1,n){let o=At(n,s,.7);r.connect(o),o.connect(a)}else r.connect(a);a.connect(_i),r.start()}var nM={start:i=>i<.95?{rpm:190+25*Math.sin(i*40),thr:.3,vol:.13,k:12}:i<1.3?{rpm:1750,thr:.9,vol:.2,k:9}:i<2.6?{rpm:860,thr:.1,vol:.1,k:2.2}:null,stuck:i=>i<1.5?{rpm:3300+900*Math.abs(Math.sin(i*4.2)),thr:1,vol:.2,spray:1,k:5}:i<2.3?{rpm:950,thr:.15,vol:.1,spray:.25,k:3}:null,free:i=>i<3.1?{rpm:1500+2300*Math.pow(Math.abs(Math.sin(i*3.42)),1.5),thr:.25+.75*Math.abs(Math.sin(i*3.42)),vol:.19,spray:.15+.75*Math.abs(Math.sin(i*3.42)),k:9}:i<4?{rpm:4400,thr:1,vol:.22,spray:1,k:7}:i<5.6?{rpm:2300,thr:.5,vol:.15,roll:1,k:4}:null,dig:i=>i<1.2?{rpm:800,thr:.08,vol:.08,k:4}:i<3?{rpm:1300+1500*Math.abs(Math.sin(i*5.2)),thr:.7,vol:.17,spray:.5*Math.abs(Math.sin(i*5.2)),k:8}:null,tow:i=>i<3.1?{rpm:1700+520*i,thr:.95,vol:.21,spray:.45,k:3}:i<4?{rpm:3500,thr:.8,vol:.2,spray:.5,k:6}:i<5.6?{rpm:2e3,thr:.4,vol:.14,roll:1,k:4}:null,win:i=>{let e=[[.3,3300,1],[.6,1100,0],[.9,3700,1],[1.25,1e3,0],[1.6,4e3,1],[2.6,880,.05]];for(let[t,n,s]of e)if(i<t)return{rpm:n,thr:s,vol:s>.5?.2:.1,k:s>.5?7:4};return null}};function _a(i){It.ev=nM[i],It.evT=0}function ko(i,e){e*=4,$e(.3,e,"bandpass",2600,.8,i,1300,yn),$e(.09,e*.5,"bandpass",3400,3,i),$e(.55,e*.55,"highpass",2600,.6,i+.42,1500,yn),$e(.12,e*.5,"lowpass",260,.8,i+.45,120,_n)}function eh(i,e,t,n){let s=Math.round(e*34),r=i;t*=6;for(let a=0;a<s;a++){let o=a/s,l=n*(1+o*.7)*(1+yi()*.06);$e(.028,t*(.35+.65*Math.random())*Math.sin(Math.PI*Math.min(1,o*1.1+.08)),"bandpass",l,9,r),r+=e/s*(1.35-o*.7)*(1+yi()*.3)}}function iM(i){i*=3;let e=520+Math.random()*500,t=.07+Math.random()*.1;$e(t,i,"bandpass",e,14,0,e*(1.15+Math.random()*.3)),$e(.1,i*1.4,"lowpass",150,.8,.02,80,_n)}function Nm(i,e){e*=2;let t=700+Math.random()*900;vr(t,.06,"sine",e,i,t*1.7)}function Wt(i){if(!(!tt||us))switch(i){case"tick":$e(.025,.16,"bandpass",3200,1.4),vr(1900,.03,"sine",.05);break;case"ok":hs([1580,4361,8532],[.9,.45,.2],[1,.35,.12],.13),$e(.05,.05,"highpass",6e3,.7);break;case"bad":vr(150,.34,"sawtooth",.13,0,85),$e(.3,.08,"lowpass",400,.7);break;case"buy":hs([2870,4410,6080],[.28,.2,.12],[1,.55,.3],.08),hs([3260,5020,6930],[.24,.17,.1],[1,.5,.3],.07,.075),$e(.04,.06,"highpass",5e3,1,.07);break;case"deny":vr(170,.14,"sine",.28,0,110),$e(.08,.12,"lowpass",700,.8),vr(160,.14,"sine",.22,.14,105),$e(.08,.1,"lowpass",650,.8,.14);break;case"start":{let e=tt.currentTime,t=tt.createOscillator(),n=tt.createGain(),s=At("bandpass",1100,1.2);t.type="sawtooth",t.frequency.setValueAtTime(120,e),t.frequency.linearRampToValueAtTime(175,e+.3),t.frequency.setValueAtTime(175,e+.85),Dm(n,e,.05,.05,.95,.08),t.connect(s),s.connect(n),n.connect(_i),t.start(e),t.stop(e+1),$e(.04,.2,"bandpass",2200,1.5),_a("start");break}case"stuck":$e(.45,.35,"lowpass",160,.9,0,70,_n),$e(1.2,.14,"bandpass",1800,.6,.05,700,yn),$e(.3,.2,"lowpass",130,.9,1.55,60,_n),$e(1.6,.07,"highpass",2400,.6,1.7,1200,yn),_a("stuck");break;case"dig":ko(0,.15),ko(.85,.13),_a("dig");break;case"rope":hs([1240,2710,4630],[.16,.1,.06],[1,.6,.35],.16,.05),hs([1410,3050,5210],[.2,.12,.07],[1,.6,.3],.15,.32),eh(.6,.8,.1,420);break;case"free":ko(0,.1),eh(.4,2.5,.1,360),$e(.35,.3,"lowpass",220,.8,3.1,90,_n),$e(1,.13,"bandpass",2e3,.6,3.1,900,yn),_a("free");break;case"tow":yr(0,.13,372,447,.05),yr(.2,.2,372,447,.05),hs([1240,2710,4630],[.16,.1,.06],[1,.6,.35],.16,.55),eh(.8,2.3,.13,330),$e(.35,.32,"lowpass",220,.8,3.1,90,_n),$e(1,.13,"bandpass",2e3,.6,3.1,900,yn),_a("tow");break;case"storm":$e(3.4,.2,"bandpass",350,.7,0,900,bi),$e(3,.09,"highpass",2800,.6,.3,4200,yn);break;case"well":{eh(0,.7,.07,620),$e(.35,.22,"bandpass",700,.8,.8,1500,bi),$e(.5,.1,"highpass",2200,.7,.85);for(let e=0;e<9;e++)Nm(.95+e*.11+Math.random()*.09,.09*(1-e/12));break}case"gold":for(let e=0;e<9;e++){let t=2600+Math.random()*1500;hs([t,t*1.54,t*2.13],[.22,.15,.09],[1,.55,.3],.09+Math.random()*.05,e*.06+Math.random()*.05)}break;case"barrel":hs([210,487,913,1610],[.4,.3,.18,.1],[1,.7,.5,.3],.3),$e(.12,.5,"lowpass",400,.8,0,160,_n),Wt("fuel");break;case"fuel":{$e(1.5,.07,"bandpass",900,.7,.05);let e=.05;for(let t=0;t<8;t++){let n=160+Math.random()*120;vr(n,.07,"sine",.16,e,n*2.3),$e(.04,.05,"lowpass",1400,.8,e),e+=.12+Math.random()*.1}break}case"night":[[0,.42],[.75,.3],[1.12,.55]].forEach(([e,t])=>{vr(318,t,"sine",.07,e+.5,292),$e(t,.025,"bandpass",320,5,e+.5)});break;case"rainstart":$e(2.2,.12,"bandpass",500,.6,0,1200,bi);break;case"thunder":{Lm();let e=Math.floor(Math.random()*3);ya[e]||(e=ya.findIndex(t=>t)),e<0&&(e=1,ya[1]=Im(.5)),tM(ya[e],.75-e*.15,.88+Math.random()*.22,"lowpass",e?900:6e3);break}case"win":yr(0,.16,415,498,.07),yr(.24,.16,415,498,.07),yr(.48,.7,415,498,.07),yr(.35,.5,372,447,.05),_a("win");break;case"pad":$e(.1,.5,"lowpass",240,.8,0,110,_n),$e(.13,.6,"bandpass",1900+Math.random()*700,.7,.015,1100,yn),Math.random()<.3&&$e(.09,.12,"bandpass",430+Math.random()*160,12,.05,520);break;case"mud":for(let e=0;e<5;e++){let t=e*.24+Math.random()*.04;$e(.16,.95-e*.05,"lowpass",210,.9,t,90,_n),$e(.1,.418,"bandpass",900+Math.random()*400,.8,t,420,bi)}ko(.5,.095);break;case"wood":for(let e=0;e<4;e++){let t=e*.26+Math.random()*.05;$e(.045,1.3,"bandpass",780+Math.random()*160,5,t),$e(.05,.78,"lowpass",300,.8,t,140,_n)}break;case"chisel":for(let e=0;e<6;e++){let t=e*.17+Math.random()*.04,n=2300+Math.random()*500;hs([n,n*1.63,n*2.41],[.07,.05,.03],[1,.5,.3],.16,t),$e(.05,.308,"bandpass",1700,1.5,t,900,yn)}$e(.7,.352,"bandpass",1500,.6,.9,600,yn);break;case"plant":ko(0,.168),$e(1.1,.72,"highpass",2600,.6,.35,4200,yn),$e(.8,.528,"bandpass",3400,.7,.9,2400,yn);break;case"crumble":$e(1.5,.35,"lowpass",420,.7,0,90,_n),$e(1.7,.21,"bandpass",1500,.6,.05,500,yn);for(let e=0;e<9;e++)$e(.09,.21,"lowpass",500+Math.random()*500,.8,.1+Math.random()*1.1,160,bi);break;case"bid":$e(.05,1,"bandpass",640,4),$e(.06,.6,"lowpass",260,.8,0,120,_n);break;case"sold":[0,.22].forEach(e=>{$e(.06,1.35,"bandpass",560,4,e),$e(.09,.9,"lowpass",240,.8,e,100,_n)}),setTimeout(()=>Wt("gold"),420);break;case"camels":for(let e=0;e<9;e++)setTimeout(()=>Wt("pad"),e*380+Math.random()*90);break;case"fireworks":for(let e=0;e<6;e++){let t=e*.55+Math.random()*.2;$e(.4,.06,"bandpass",1300,5,t,2600),$e(.5,.85,"lowpass",260,.8,t+.4,70,_n);for(let n=0;n<14;n++)$e(.03,.119*Math.random(),"highpass",3e3,.7,t+.5+Math.random()*.7)}break;case"horn":yr(0,.45,415,498,.07);break}}function sM(i,e){if(It.ev){It.evT+=i;let t=It.ev(It.evT);if(t)return t;It.ev=null}if(e.spinning)return It.gear=0,{rpm:3900+700*(Math.sin(e.t*2.3)*.55+Math.sin(e.t*5.3+1)*.3),thr:.8+.2*Math.sin(e.t*3.7),vol:.2,spray:1,k:5};if(e.moving){if(It.gear===0&&(It.gear=1,It.shift=0),It.shift>0)return It.shift-=i,{rpm:It.shiftTo,thr:.1,vol:.12,roll:1,k:9};let t=[0,3300,3150,2950][It.gear]||0;if(t&&It.rpm>=t-40)return It.shiftTo=It.rpm*[0,.56,.64,.7][It.gear],It.gear++,It.shift=.3,{rpm:It.shiftTo,thr:.1,vol:.12,roll:1,k:9};if(It.gear>=4){let n=Math.sin(e.t*.55)*.6+Math.sin(e.t*1.4)*.4;return{rpm:2450+320*n,thr:.55+.3*n,vol:.16,roll:1,k:2}}return{rpm:t,thr:.9,vol:.17,roll:1,lin:[0,1750,1050,650][It.gear]}}return It.gear=0,{rpm:790+25*Math.sin(e.t*1.7),thr:.08,vol:e.mode==="race"?.07:0,k:1.8}}var Fs=null;function Fm(i,e){if(!tt||tt.state!=="running")return;It.ev=null,Bi&&[Bi.eg,Bi.rg,fs.rollG,fs.crG,fs.sprG,fs.digG,id.fg].forEach(s=>qt(s.gain,0,.1)),Us&&[Us.rg,Us.rg2,Us.rg3].forEach(s=>qt(s.gain,0,.3)),Ma&&qt(Ma.cg.gain,0,.3);let t=e.storm||0,n=e.oasis||0;if(qt(ds.wg.gain,.075*(1-n*.5)+t*.1,.8),qt(ds.hg.gain,.016*(1-n)+t*.03,.6),qt(ds.sg.gain,t*.26,.4),qt(ds.sgr.gain,t*.06,.4),n>0&&!Fs){let s=kt(0),r=kt(.6),a=At("bandpass",620,.8);Bn(.37,.35,r.gain),Bn(.23,.25,r.gain),Bn(.31,180,a.frequency),mn(vn(bi),[a,r,s]);let o=kt(0),l=kt(.55);Bn(.17,.3,l.gain),Bn(.41,.2,l.gain),mn(vn(yn,.7),[At("highpass",2600),At("lowpass",8e3),l,o]),Fs={lap:s,lf:o,t:0}}Fs&&(qt(Fs.lap.gain,n*.16,.6),qt(Fs.lf.gain,n*.09,.6),Fs.t-=i,Fs.t<0&&(Fs.t=.3+Math.random()*1.6,n>.2&&Nm(0,.02*n)))}function Um(i,e){if(!tt||tt.state!=="running")return;i=Math.min(i,.1);let t=e.env,n=tt.currentTime;t!==$l&&($l==="day"&&t==="night"&&Wt("night"),t==="rain"&&$l!=="rain"&&Wt("rainstart"),$l=t),qt(ds.wg.gain,(t==="night"?.07:t==="rain"?.12:.06)*(e.title?.7:1),.8);let s=e.storm||0;if(qt(ds.hg.gain,(t==="rain"?0:.012)+s*.03,.6),qt(ds.sg.gain,s*.26,.4),qt(ds.sgr.gain,s*.06,.4),t==="rain"||Us){let u=Lm(),d=t==="rain"?1:0;qt(u.rg.gain,.22*d,1),qt(u.rg2.gain,.09*d,1.2),qt(u.rg3.gain,.015*d,1)}if(t==="night"||Ma){let u=eM();qt(u.cg.gain,t==="night"?.045:0,1.5)}t==="rain"?(Ql-=i,Ql<0&&(Ql=10+Math.random()*18,Wt("thunder"))):Ql=3+Math.random()*4;let r=sM(i,e);r.lin?It.rpm=Math.min(r.rpm,It.rpm+r.lin*i):It.rpm+=(r.rpm-It.rpm)*(1-Math.exp(-i*(r.k||3)));let a=[1,.86,1.14,.93,1.07,.8,1.2,.98][(e.eng||0)%8],o=It.rpm,l=r.thr;Bi.es.playbackRate.setTargetAtTime(Math.max(.15,o/Pm*a),n,.04),Bi.drive.gain.setTargetAtTime(.7+l*1.6,n,.08),Bi.elp.frequency.setTargetAtTime(Math.min(5500,850+l*1500+Math.max(0,o-750)*.5),n,.08),qt(Bi.eg.gain,r.vol,.15),qt(Bi.rg.gain,r.vol?l*Math.min(1,o/4e3)*.05:0,.12),Bi.roar.frequency.setTargetAtTime(500+o*.12,n,.1);let c=r.spray||0,h=r.roll?1:0;if(qt(fs.sprG.gain,c*.17,.1),qt(fs.digG.gain,c*.14,.12),qt(fs.rollG.gain,h*.07,.3),qt(fs.crG.gain,h*.025,.3),h&&Math.random()<i*.9&&iM(.02+Math.random()*.025),qt(id.fg.gain,e.campNear>0&&t!=="rain"?.035*e.campNear:0,.5),td-=i,td<0&&(td=.04+Math.random()*.2,e.campNear>0&&t!=="rain")){let u=e.campNear,d=n,f=tt.createBufferSource();f.buffer=va;let p=At("bandpass",1800+Math.random()*3500,3),x=tt.createGain();x.gain.setValueAtTime(0,d),x.gain.linearRampToValueAtTime(.05*u*Math.random(),d+.004),x.gain.exponentialRampToValueAtTime(1e-4,d+.03+Math.random()*.05),f.connect(p),p.connect(x),x.connect(_i),f.start(d,Math.random()*2),f.stop(d+.12)}}function Tn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Om(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Om(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Om(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ft(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function sd(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),x=d*p;for(let m=0;m<r;m++){let b=n?n.getX(m):m,v="";for(let y=0,S=o.length;y<S;y++){let M=o[y],_=i.getAttribute(M),E=_.itemSize;for(let L=0;L<E;L++)v+=`${Math.trunc(_[u[L]](b)*p+x)},`}v in t?h.push(t[v]):(l.push(b),t[v]=a,h.push(a),a++)}let g=i.clone();for(let m in i.attributes)g.setAttribute(m,Bm(i.attributes[m],l,c));for(let m in i.morphAttributes)g.morphAttributes[m]=i.morphAttributes[m].map(b=>Bm(b,l,c));return g.setIndex(h),g}function rd(i,e){if(e===Cu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ma||e===Lo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ma)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Bm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function km(i){let e=new Map,t=new Map,n=i.clone();return Hm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Hm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Hm(i.children[n],e.children[n],t)}var sh=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new rh(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);a=rs.resolveURL(c,this.path)}else a=rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new aa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qm){try{a[_t.KHR_BINARY_GLTF]=new Ad(e)}catch(u){s&&s(u);return}r=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:a[u]=new hd;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[u]=new Rd(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[u]=new Cd;break;case _t.KHR_MESH_QUANTIZATION:a[u]=new Pd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function rM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ld=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],On);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Li(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new si(h),c.distance=u;break;case"spot":c=new Ii(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hd=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(r,r)}return Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},pd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},md=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,lt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,lt)),Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Sd=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Td=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},rh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},wd=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ci.TRIANGLES&&c.mode!==ci.TRIANGLE_STRIP&&c.mode!==ci.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Ke,g=new I,m=new un,b=new I(1,1,1),v=new Vn(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),v.setMatrixAt(S,x.compose(g,m,b));let y=null;for(let S in l)if(S==="_COLOR_0"){let M=l[S];v.instanceColor=new Zi(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let _=v.geometry;y=new Et,y.name=_.name;for(let E in _.attributes)y.setAttribute(E,_.attributes[E]);for(let E in _.morphAttributes)y.morphAttributes[E]=_.morphAttributes[E];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let E of _.groups)y.addGroup(E.start,E.count,E.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),v.geometry=y}let M=l[S];y.setAttribute(S,new Zi(M.array,M.itemSize,M.normalized))}Gt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qm="glTF",zo=12,zm={JSON:1313821514,BIN:5130562},Ad=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-zo,r=new DataView(e,zo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===zm.JSON){let c=new Uint8Array(e,zo+a,o);this.content=n.decode(c)}else if(l===zm.BIN){let c=zo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Ld[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ld[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ea[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},o,c,On,d)})})}},Cd=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Pd=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},ah=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,b=1-g,v=m-d+u;for(let y=0;y!==o;y++){let S=a[x+y+o],M=a[x+y+l]*h,_=a[p+y+o],E=a[p+y]*h;r[y]=b*S+v*M+g*_+m*E}return r}},aM=new un,Id=class extends ah{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return aM.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gm={9728:nn,9729:hn,9984:cl,9985:fa,9986:gr,9987:ri},Vm={33071:zn,33648:Yr,10497:on},ad={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oM={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new fe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),i.DefaultMaterial}function Mr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function hM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uM(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cd(t.attributes):e=i.indices+":"+cd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cd(i.targets[n]);return e}function cd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Dd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fM=new Ke,Nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new hr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new So(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new aa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Mr(r,o,s),ki(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(rs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ad[s.type],o=Ea[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ft(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ad[s.type],c=Ea[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(b);v||(x=new c(o,m*f,s.count*f/h),v=new ir(x,f/h),t.cache.add(b,v)),g=new ws(v,l,d%f/h,p)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),g=new Ft(x,l,p);if(s.sparse!==void 0){let m=ad.SCALAR,b=Ea[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,S=new b(a[1],v,s.sparse.count*m),M=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,E=S.length;_<E;_++){let L=S[_];if(g.setX(L,M[_*l]),l>=2&&g.setY(L,M[_*l+1]),l>=3&&g.setZ(L,M[_*l+2]),l>=4&&g.setW(L,M[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Gm[d.magFilter]||hn,h.minFilter=Gm[d.minFilter]||ri,h.wrapS=Vm[d.wrapS]||on,h.wrapT=Vm[d.wrapT]||on,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==hn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new dn(g);m.needsUpdate=!0,f(m)}),t.load(rs.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),ki(d,a),d.userData.mimeType=a.mimeType||dM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Cs,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Rs,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return fe}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],On),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,lt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ot);let h=r.alphaMode||od.OPAQUE;if(h===od.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===od.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==sn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==sn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==sn){let u=r.emissiveFactor;o.emissive=new Pe().setRGB(u[0],u[1],u[2],On)}return r.emissiveTexture!==void 0&&a!==sn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,lt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ki(u,r),t.associations.set(u,{materials:e}),r.extensions&&Mr(s,u,r),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Wm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=uM(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Wm(new Et,c,t),c.mode===ci.TRIANGLE_STRIP?d=d.then(f=>rd(f,Lo)):c.mode===ci.TRIANGLE_FAN&&(d=d.then(f=>rd(f,ma))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?cM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,b=c[f];if(g.mode===ci.TRIANGLES||g.mode===ci.TRIANGLE_STRIP||g.mode===ci.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&y?new no(x,b):new he(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ci.LINES)m=new ar(x,b);else if(g.mode===ci.LINE_STRIP)m=new rr(x,b);else if(g.mode===ci.LINE_LOOP)m=new so(x,b);else if(g.mode===ci.POINTS)m=new Ps(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&hM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ki(m,r),g.extensions&&Mr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Mr(s,u[0],r),u[0];let d=new it;r.extensions&&Mr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(Fi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new dr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new io(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let v=0,y=d.length;v<y;v++){let S=d[v],M=f[v],_=p[v],E=x[v],L=g[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,M,_,E,L);if(C)for(let R=0;R<C.length;R++)m.push(C[R])}let b=new Mo(r,void 0,m);return ki(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,fM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new na:c.length>1?h=new it:c.length===1?h=c[0]:h=new Gt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ki(h,r),r.extensions&&Mr(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&Mr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(km(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Pn||d instanceof dn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Os[r.path]===Os.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Os[r.path]){case Os.weights:h=ts;break;case Os.rotation:h=ns;break;case Os.translation:case Os.scale:h=Ls;break;default:n.itemSize===1?h=ts:h=Ls;break}let u=s.interpolation!==void 0?oM[s.interpolation]:er,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Os[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ns?Id:ah;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pM(i,e,t){let n=e.attributes,s=new $n;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=Dd(Ea[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Dd(Ea[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Wm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Ld[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return bt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),ki(i,e),pM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lM(i,e.targets,t):i})}function Ne(i,e){let t=Math.imul(i|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function mM(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Ne(t,n),c=Ne(t+1,n),h=Ne(t,n+1),u=Ne(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function en(i,e,t){let n=0,s=.5,r=1;for(let a=0;a<t;a++)n+=s*mM(i*r,e*r),r*=2.03,s*=.5;return n}var Tt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function gM(i,e){let t=i*.86+e*.5,n=-i*.5+e*.86,s=en(i*.0042+3,e*.0042-7,4)*3.4,r=t*.0046+s+Math.sin(n*.0041)*1.3,a=r-Math.floor(r),o=.74+en(i*.003,e*.003,2)*.14,l=a<o?Math.pow(Tt(0,o,a),1.25):1-Tt(o,1,a),c=Math.max(0,en(i*.0021+5,e*.0021+1,4)*1.9-.35);return en(i*.0015-9,e*.0015+4,5)*42+l*24*c+en(i*.035,e*.035,2)*.55-24}var yt=[.864,.503];function Go(i,e){let t=i*yt[0]+e*yt[1],n=-i*yt[1]+e*yt[0],s=t*.0105+en(i*.006+11,e*.006+2,3)*2.6+Math.sin(n*.011)*.8,r=s-Math.floor(s),a=r<.72?Math.pow(r/.72,1.5):Math.pow(1-(r-.72)/.28,1.15),o=Tt(.42,.7,en(i*.0034+21,e*.0034+9,3));return gM(i,e)+a*17*o}function oh(i,e){i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=position;vWN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform float uT,uWind,uGl;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
float sDist=length(vWP-cameraPosition),slip=smoothstep(.93,.85,normalize(vWN).y);
vec2 wq=vec2(dot(vWP.xz,vec2(${yt[0]},${yt[1]})),dot(vWP.xz,vec2(${-yt[1]},${yt[0]})));
diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.88,.8),slip);
diffuseColor.rgb*=.94+.12*n21(vWP.xz*.8)*smoothstep(160.,20.,sDist)+.05*h21(floor(vWP.xz*28.))*smoothstep(16.,4.,sDist);
float snake=smoothstep(.6,.88,n21(vec2(wq.x*.16-uT*1.5,wq.y*1.1+n21(wq*.12+uT*.12)*3.)))*n21(vec2(wq.x*.03-uT*.35,wq.y*.05));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.72,.46),snake*.28*uWind*smoothstep(110.,12.,sDist)*(1.-slip));`).replace("#include <normal_fragment_maps>",dt.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",`vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;vec3 mapB=texture2D(normalMap,vNormalMapUv.yx*.137+.31).xyz*2.-1.;
mapN.xy=(mapN.xy*mix(.45,1.15,n21(vWP.xz*.07))+mapB.xy*.8)*(1.-slip*.85)*mix(1.,.3,smoothstep(18.,170.,sDist));`)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(sDist<30.){vec2 gc=floor(vWP.xz*24.);float gh=h21(gc);if(gh>.965){float gp=sin(gh*917.+dot(normalize(cameraPosition-vWP),vec3(h21(gc+7.),h21(gc+13.),h21(gc+19.))-.5)*70.);totalEmissiveRadiance+=vec3(1.,.86,.62)*smoothstep(.93,1.,gp)*.9*uGl*smoothstep(30.,8.,sDist);}}`)}}function Rt(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function Sa(){let e=new Float32Array(262144);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let a=r/512,o=s/512,l=Math.sin((o*14+Math.sin(a*6.283*2)*.35+Math.sin(a*6.283*5+o*9)*.08)*6.283);e[s*512+r]=Math.pow((l+1)/2,1.6)+(Math.random()-.5)*.18}let t=Rt(512,512,s=>{let r=s.createImageData(512,512),a=r.data;for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=e[o*512+(l+1)%512]-e[o*512+(l+512-1)%512],h=e[(o+1)%512*512+l]-e[(o+512-1)%512*512+l],u=-c*1.6,d=-h*1.6,f=1,p=Math.hypot(u,d,f),x=(o*512+l)*4;a[x]=(u/p*.5+.5)*255,a[x+1]=(d/p*.5+.5)*255,a[x+2]=(f/p*.5+.5)*255,a[x+3]=255}s.putImageData(r,0,0)}),n=new St(t);return n.wrapS=n.wrapT=on,n.repeat.set(620,620),n.anisotropy=8,n.colorSpace=oi,n}function Xm(){let i=Rt(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});return new St(i)}function Hi(i,e,t,n,s,r){i.fillStyle=r||"#f4e6cf",i.fillRect(e,t,n,s);let a=Math.max(2,Math.round(n/s)),o=n/a;for(let l=0;l<a;l++){let c=e+l*o;i.fillStyle="#c8432b",i.beginPath(),i.moveTo(c,t),i.lineTo(c+o,t),i.lineTo(c+o/2,t+s*.5),i.fill(),i.fillStyle="#1b1a4b",i.beginPath(),i.moveTo(c,t+s),i.lineTo(c+o,t+s),i.lineTo(c+o/2,t+s*.5),i.fill(),i.fillStyle="#f2a93b",i.beginPath(),i.moveTo(c,t+s*.3),i.lineTo(c+o*.18,t+s*.5),i.lineTo(c,t+s*.7),i.lineTo(c-o*.18,t+s*.5),i.fill()}}function Bs(i,e,t,n,s){let r=Rt(t,n,o=>{let l=Math.round(n*.19);o.fillStyle=e,o.fillRect(0,0,t,n),Hi(o,0,0,t,l),Hi(o,0,n-l,t,l),o.fillStyle="#f2a93b",o.fillRect(0,l,t,4),o.fillRect(0,n-l-4,t,4),o.fillStyle="#fff6e4",o.font="400 "+s+'px Lalezar,"Readex Pro",Tahoma,sans-serif',o.textAlign="center",o.textBaseline="middle",o.direction="rtl",o.fillText(i,t/2,n/2+s*.06)}),a=new St(r);return a.colorSpace=lt,a.anisotropy=8,a}function Vo(i){let e=Rt(256,256,(n,s,r)=>{n.fillStyle="#231d1b",n.fillRect(0,0,s,r);for(let a=0;a<r;a+=3)n.fillStyle="rgba(255,240,215,"+Math.random()*.06+")",n.fillRect(0,a,s,1);n.fillStyle="#e9dcc0",n.fillRect(0,60,s,9),n.fillRect(0,190,s,9),Hi(n,0,104,s,50)}),t=new St(e);return t.colorSpace=lt,t.wrapS=t.wrapT=on,t.repeat.set(i,1),t.anisotropy=8,t}function ch(i,e,t){let n=[];for(let s=0;s<i;s++){let r=new In(.04,e*(.8+Ne(s,1)*.8),3);r.translate(0,e*.5,0),r.rotateZ((Ne(s,2)-.5)*1.4*t),r.rotateY(s*2.4),r.translate((Ne(s,3)-.5)*.4,0,(Ne(s,4)-.5)*.4),n.push(r)}return Tn(n)}function jm(){let e=Rt(256,256,n=>{let s=n.createImageData(256,256),r=s.data;for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=o/256*6.283,c=a/256*6.283,h=Math.cos(l*3+c)*.5+Math.cos(l*5-c*2)*.3,u=Math.cos(c*4+l)*.5+Math.cos(c*2-l*3)*.3,d=-h*.35,f=-u*.35,p=Math.hypot(d,f,1),x=(a*256+o)*4;r[x]=(d/p*.5+.5)*255,r[x+1]=(f/p*.5+.5)*255,r[x+2]=(1/p*.5+.5)*255,r[x+3]=255}n.putImageData(s,0,0)}),t=new St(e);return t.wrapS=t.wrapT=on,t.colorSpace=oi,t}function Km(){let i=new St(Rt(256,256,e=>{let t=e.createRadialGradient(128,128,20,128,128,128);t.addColorStop(0,"rgba(10,66,78,.97)"),t.addColorStop(.5,"rgba(20,104,110,.94)"),t.addColorStop(.7,"rgba(64,150,140,.8)"),t.addColorStop(.8,"rgba(130,180,150,.5)"),t.addColorStop(1,"rgba(150,180,140,.25)"),e.fillStyle=t,e.fillRect(0,0,256,256)}));return i.colorSpace=lt,i}var Er=(i,e)=>i>e&&i>=540&&e<=520;var Ym=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),v=0;v<m.length;++v){var y=m.charCodeAt(v);b[v]=y>96?y-97:y>64?y-39:y+4}for(var S=0,v=0;v<m.length;++v)b[S++]=b[v]<60?n[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,S)}function l(m,b,v,y,S,M,_){var E=m.exports.sbrk,L=y+3&-4,C=E(L*S),R=E(M.length),N=new Uint8Array(m.exports.memory.buffer);N.set(M,R);var H=b(C,y,S,R,M.length);if(H==0&&_&&_(C,L,S),v.set(N.subarray(C,C+y*S)),E(C-E(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(v){var y=v.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(v),S=u.length;S<m;++S)u[S]=f(y);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function x(m,b,v,y,S){for(var M=u[0],_=1;_<u.length;++_)u[_].pending<M.pending&&(M=u[_]);return new Promise(function(E,L){var C=new Uint8Array(v),R=++d;M.pending+=m,M.requests[R]={resolve:E,reject:L},M.object.postMessage({id:R,count:m,size:b,source:C,mode:y,filter:S},[C.buffer])})}function g(m){var b=m.data;self.ready.then(function(v){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(v,v.exports[b.mode],y,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,v,y,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,v,y,r.exports[c[S]])},decodeIndexBuffer:function(m,b,v,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,v,y)},decodeIndexSequence:function(m,b,v,y){l(r,r.exports.meshopt_decodeIndexSequence,m,b,v,y)},decodeGltfBuffer:function(m,b,v,y,S,M){l(r,r.exports[h[S]],m,b,v,y,r.exports[c[M]])},decodeGltfBufferAsync:function(m,b,v,y,S){return u.length>0?x(m,b,v,h[y],c[S]):a.then(function(){var M=new Uint8Array(m*b);return l(r,r.exports[h[y]],M,m,b,v,r.exports[c[S]]),M})}}})();var uh=i=>String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e]),xM=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),t0='"Readex Pro",Tahoma,sans-serif',bM=1200,_M=-700,yM=[[0,40],[0,0],[-16,-30],[-8,-62],[16,-86],[30,-120],[14,-152],[-16,-170],[-30,-204],[-14,-236],[12,-256],[24,-290],[16,-322]].map(i=>[i[0]*.62,i[1]*.62]),Sr=new Ai(yM.map(i=>new I(i[0],0,i[1])),!1,"centripetal"),jn=900,Nn=[],ps=[],lh=[];for(let i=0;i<=jn;i++){let e=i/jn;Nn.push(Sr.getPointAt(e)),ps.push(Sr.getTangentAt(e))}var Hs=Sr.getLength(),zs=(()=>{let i=0,e=1e9;return Nn.forEach((t,n)=>{let s=Math.hypot(t.x,t.z);s<e&&(e=s,i=n)}),i/jn})(),xs=1-14/Hs,n0=(i,e)=>Go(i+bM,e+_M)*.8,dh=9;function vM(){if(lh.length)return;let i=Nn.map(e=>n0(e.x,e.z));for(let e=0;e<=jn;e++){let t=0,n=0;for(let s=-70;s<=70;s++){let r=Math.min(jn,Math.max(0,e+s));t+=i[r],n++}lh.push(t/n*.55+.1)}Xo=lh[Math.round(xs*jn)]}var fh=16,hh=new Map;Nn.forEach((i,e)=>{let t=Math.floor(i.x/fh)+","+Math.floor(i.z/fh);hh.has(t)||hh.set(t,[]),hh.get(t).push(e)});function qo(i,e){let t=Math.floor(i/fh),n=Math.floor(e/fh),s=1e9,r=-1;for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++){let l=hh.get(t+a+","+(n+o));if(l)for(let c of l){let h=(Nn[c].x-i)**2+(Nn[c].z-e)**2;h<s&&(s=h,r=c)}}return[Math.sqrt(s),r]}var Tr=(()=>{let i=Sr.getPointAt(xs),e=Sr.getTangentAt(xs);return new I(i.x+e.x*12,0,i.z+e.z*12)})(),Xo=0,$t=new I(Tr.x+9,0,Tr.z+4);function Mn(i,e){let t=n0(i,e),[n,s]=qo(i,e);if(s>=0){let l=Tt(20,6,n);t=t*(1-l)+(lh[s]-n*n*.0015)*l;let c=(i-Nn[s].x)*-ps[s].z+(e-Nn[s].z)*ps[s].x,h=s/jn,u=Tt(zs+.02,zs+.07,h)*Tt(xs-.06,xs-.12,h);c>3&&u>0&&(t+=Math.exp(-(((c-dh)/2.9)**2))*(1.1+Math.sin(s*.045)*.8)*u)}let r=Math.hypot(i-Tr.x,e-Tr.z),a=Tt(46,18,r);t=t*(1-a)+Xo*a;let o=Math.hypot(i-$t.x,e-$t.z);return t-=1.6*Tt(9.5,4,o),t}function Jm(){let i=Rt(256,512,(t,n,s)=>{t.clearRect(0,0,n,s);let r=t.createLinearGradient(0,0,n,0);r.addColorStop(0,"rgba(150,100,55,0)"),r.addColorStop(.14,"rgba(140,88,45,.5)"),r.addColorStop(.86,"rgba(140,88,45,.5)"),r.addColorStop(1,"rgba(150,100,55,0)"),t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<60;a++){let o=n*(.28+Math.random()*.44),l=Math.random()*s;t.fillStyle="rgba(95,60,30,"+(.18+Math.random()*.2)+")",t.beginPath(),t.ellipse(o,l,7,9,0,0,7),t.fill(),t.fillStyle="rgba(95,60,30,.12)",t.fillRect(o-1,l-9,2,18)}}),e=new St(i);return e.wrapS=zn,e.wrapT=on,e.anisotropy=8,e.colorSpace=lt,e}function MM(i,e,t,n,s){i.beginPath();for(let r=0;r<10;r++){let a=-Math.PI/2+r*Math.PI/5,o=r%2?s:n;i.lineTo(e+Math.cos(a)*o,t+Math.sin(a)*o)}i.closePath()}function i0(i,e,t,n){i.beginPath(),i.moveTo(e-n,t-n),i.lineTo(e,t),i.lineTo(e-n,t+n),i.lineTo(e-n*.55,t+n),i.lineTo(e+n*.45,t),i.lineTo(e-n*.55,t-n),i.closePath()}function EM(i,e,t){let n=Rt(512,512,r=>{let a=e==="gold"?"#f2a93b":e==="boost"?"#c8432b":e==="mkt"?"#8c1f24":e==="sur"?"#4a3a86":t?"#1f7a5d":"#f0dfc0",o=e&&e!=="gold"||t?"#fff6e4":"#2a1a4b";r.translate(256,256);let l=(u,d)=>{r.fillStyle=d,r.beginPath(),r.arc(0,0,u,0,7),r.fill()};l(250,"#1b1a4b"),l(238,"#f4e6cf");let c=32;for(let u=0;u<c;u++)r.save(),r.rotate(u/c*6.2832),r.fillStyle=u%2?"#c8432b":"#1b1a4b",r.beginPath(),r.moveTo(-22,-236),r.lineTo(22,-236),r.lineTo(0,-194),r.fill(),r.fillStyle="#f2a93b",r.beginPath(),r.arc(23,-201,5,0,7),r.fill(),r.restore();l(188,"#f2a93b"),l(180,"#1b1a4b"),l(170,a),r.strokeStyle="rgba(255,255,255,.14)",r.lineWidth=2;for(let u=-170;u<170;u+=7){let d=Math.sqrt(28900-u*u);r.beginPath(),r.moveTo(-d,u),r.lineTo(d,u),r.stroke()}r.fillStyle=o,r.textAlign="center",r.textBaseline="middle",r.direction="rtl";let h=(u,d,f)=>{r.font="400 "+d+"px Lalezar,"+t0,r.fillText(u,0,f)};e==="gold"?(MM(r,0,-26,92,40),r.fillStyle="#fff6cf",r.fill(),r.lineWidth=7,r.strokeStyle="#8a4a00",r.stroke(),r.fillStyle="#4a2600",h("\u0645\u0636\u0627\u0639\u0641\u0629",56,106)):e==="boost"?([-60,0,60].forEach(u=>{i0(r,18+u,-30,40),r.fill()}),h("\u062F\u0641\u0639\u0629 +\u0662",66,92)):e==="mkt"?h("\u0633\u0648\u0642",150,12):e==="sur"?h("\u061F",230,16):t?h("\u0627\u0644\u0648\u0627\u062D\u0629",116,10):h(i?uh(i):"\u0627\u0644\u0628\u062F\u0627\u064A\u0629",i?190:96,14)}),s=new St(n);return s.colorSpace=lt,s.anisotropy=8,s}function SM(i,e){let t=Rt(128,96,(s,r,a)=>{s.fillStyle=e,s.fillRect(0,0,r,a),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(0,a-12,r,5),s.fillStyle="#fff",s.font="900 54px "+t0,s.textAlign="center",s.textBaseline="middle",s.lineWidth=6,s.strokeStyle="rgba(0,0,0,.35)",s.strokeText(uh(i),r*.4,a*.46),s.fillText(uh(i),r*.4,a*.46)}),n=new St(t);return n.colorSpace=lt,n}function TM(){let i=Rt(128,512,(t,n,s)=>{t.clearRect(0,0,n,s),t.save(),t.translate(n/2,0),t.rotate(0);for(let r=40;r<s;r+=128)t.save(),t.translate(0,r),t.rotate(-Math.PI/2),t.fillStyle="rgba(255,255,255,1)",i0(t,0,0,46),t.fill(),t.restore();t.restore()}),e=new St(i);return e.wrapS=e.wrapT=on,e}function wM(){let i=Rt(256,64,(t,n,s)=>{t.clearRect(0,0,n,s),t.strokeStyle="#4f6b22",t.lineWidth=4,t.beginPath(),t.moveTo(0,s/2),t.lineTo(n,s/2),t.stroke();for(let r=6;r<n-6;r+=5){let a=(s/2-2)*Math.sin(Math.PI*Math.min(1,r/n*1.15)),o=90+Math.random()*50|0;t.strokeStyle="rgb("+(50+Math.random()*30|0)+","+o+","+(25+Math.random()*15|0)+")",t.lineWidth=2.4,t.beginPath(),t.moveTo(r,s/2),t.lineTo(r+9,s/2-a),t.moveTo(r,s/2),t.lineTo(r+9,s/2+a),t.stroke()}}),e=new St(i);return e.colorSpace=lt,e.anisotropy=4,e}function AM(){let i=Rt(64,128,(t,n,s)=>{t.fillStyle="#7a5a36",t.fillRect(0,0,n,s);for(let r=0;r<s;r+=10)t.fillStyle="rgba(50,32,15,.55)",t.fillRect(0,r,n,3),t.fillStyle="rgba(160,120,70,.35)",t.fillRect(0,r+4,n,2)}),e=new St(i);return e.wrapS=e.wrapT=on,e.colorSpace=lt,e}function Wo(i,e,t,n,s){let r=new Ai(i.map(h=>new I(h[0],h[1],h[2]||0)));n=n||12,s=s||10;let a=new lr(r,n,1,s,!1),o=a.attributes.position,l=new I,c=new I;for(let h=0;h<o.count;h++){let u=Math.floor(h/(s+1)),d=u/n;r.getPointAt(d,l),c.fromBufferAttribute(o,h).sub(l).multiplyScalar(e+(t-e)*d).add(l),o.setXYZ(h,c.x,c.y,c.z)}return a.computeVertexNormals(),a}function cn(i,e,t,n,s,r,a,o){let l=new he(new Qi(1,o||20,Math.max(8,(o||20)*.7|0)),i);return l.scale.set(e,t,n),l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function et(i,e,t){let n=new he(i,e);return n.castShadow=t!==!1,n.receiveShadow=!0,n}var st={};function s0(){st.fur||(st.fur=new fe({color:11039807,roughness:.93}),st.fur2=new fe({color:9396019,roughness:.95}),st.pad=new fe({color:6176807,roughness:.95}),st.dark=new fe({color:2759956,roughness:.8}),st.eye=new fe({color:722950,roughness:.2}),st.rope=new fe({color:5914146,roughness:1}),st.wood=new fe({color:7031338,roughness:.9}),st.white=new fe({color:15920868,roughness:.8}),st.gold=new fe({color:16762411,metalness:.85,roughness:.25,emissive:7029504,emissiveIntensity:.7}))}function RM(i){let e=new Pe(i);return new fe({color:e,roughness:.7,emissive:e,emissiveIntensity:.18})}function r0(i,e,t){let n=new pi;for(let r=0;r<10;r++){let a=Math.PI/2+r*Math.PI/5,o=r%2?e:i;r?n.lineTo(Math.cos(a)*o,Math.sin(a)*o):n.moveTo(Math.cos(a)*o,Math.sin(a)*o)}n.closePath();let s=new Is(n,{depth:t,bevelEnabled:!0,bevelThickness:t*.35,bevelSize:t*.35,bevelSegments:2});return s.center(),s}function CM(i,e,t){s0();let n=t?st.fur2:st.fur,s=RM(i),r=new it,a=new it;r.add(a),a.add(cn(n,1,.54,.46,0,1.52,0,28),cn(n,.48,.52,.4,.55,1.45,0),cn(n,.44,.46,.37,-.62,1.5,0),cn(n,.52,.52,.35,-.06,1.84,0,24)),a.add(cn(n,.28,.38,.2,-.62,1.25,.2),cn(n,.28,.38,.2,-.62,1.25,-.2),cn(n,.2,.3,.16,.58,1.2,.2),cn(n,.2,.3,.16,.58,1.2,-.2));let o=new it;o.position.set(.78,1.55,0),a.add(o),o.add(et(Wo([[0,0],[.38,-.2],[.7,.02],[.86,.5],[.92,.82]],.23,.11,16,12),n));let l=new it;l.position.set(.94,.86,0),o.add(l),l.add(cn(n,.2,.15,.13,.04,0,0),cn(n,.21,.11,.1,.26,-.06,0),cn(st.dark,.05,.04,.07,.44,-.06,0),cn(n,.07,.03,.085,.4,-.13,0)),[-1,1].forEach(L=>{let C=cn(st.eye,.028,.028,.028,.1,.05,.11*L,10);l.add(C);let R=et(new In(.04,.12,8),n);R.position.set(-.08,.15,.08*L),R.rotation.x=-.5*L,l.add(R)});let c=et(new Wn(.13,.018,6,20),s);c.position.set(.24,-.05,0),c.rotation.y=Math.PI/2,l.add(c);let h=et(new Wn(.2,.035,8,24),s);h.position.set(.84,.42,0),h.rotation.set(Math.PI/2,-.35,0),o.add(h),[-1,0,1].forEach(L=>{let C=et(new In(.03,.14,6),L?st.white:s);C.position.set(.9+L*.02,.26,L*.12),C.rotation.z=Math.PI,o.add(C)});let u=new it;u.position.set(-1.02,1.62,0),a.add(u),u.add(et(Wo([[0,0],[-.1,-.25],[-.06,-.55]],.045,.025,8,6),n),cn(st.dark,.05,.1,.05,-.06,-.6,0,8));let d=[];[[.58,1],[.58,-1],[-.62,1],[-.62,-1]].forEach(([L,C],R)=>{let N=new it;N.position.set(L,1.32,.21*C),a.add(N),N.add(et(Wo([[0,0],[R>1?-.05:.02,-.35],[0,-.7]],.17,.085,8,8),n));let H=new it;H.position.set(0,-.7,0),N.add(H),H.add(cn(n,.095,.1,.095,0,0,0,10),et(Wo([[0,0],[0,-.3],[.01,-.55]],.08,.06,6,8),n),cn(st.pad,.14,.06,.12,.04,-.57,0,12)),d.push({hip:N,knee:H,side:C,back:R>1})});let f=new it;f.position.set(-.06,2.24,0),a.add(f),f.add(cn(s,.44,.14,.4,0,.02,0,20),cn(st.white,.45,.03,.41,0,-.04,0,20));let p=et(new Wn(.34,.03,6,16,Math.PI),st.wood);p.position.set(.3,.02,0),p.rotation.y=Math.PI/2,f.add(p);let x=p.clone();x.position.x=-.3,f.add(x),[-1,1].forEach(L=>{let C=et(new Xe(.62,.5,.14,2,2,1),s);C.position.set(0,-.6,.46*L),C.rotation.x=-.18*L,f.add(C);let R=et(new Xe(.64,.07,.15),st.white);R.position.set(0,-.5,.47*L),R.rotation.x=-.18*L,f.add(R);for(let N=0;N<4;N++){let H=et(new In(.035,.16,6),N%2?st.white:s);H.position.set(-.24+N*.16,-.92,.52*L),H.rotation.z=Math.PI,f.add(H)}});let g=new it;f.add(g);let m=et(new rt(.018,.022,1.5,6),st.wood);m.position.set(-.38,.72,0),f.add(m);let b=new Pt(.62,.44,10,4);b.translate(-.31,0,0);let v=et(b,new fe({map:SM(e,i),roughness:.8,side:Ot}));v.position.set(-.38,1.25,0),f.add(v);let y=b.attributes.position,S=Float32Array.from(y.array),M=et(r0(.26,.11,.07),st.gold,!1);M.position.set(-.06,3.55,0),M.visible=!1,r.add(M);let _=new he(new bo(1.25,1.55,40).rotateX(-Math.PI/2),new sn({color:new Pe(i),transparent:!0,opacity:.8,depthWrite:!1}));_.position.y=.06,_.visible=!1,r.add(_);let E=new he(new Pt(3.2,1.6).rotateX(-Math.PI/2),new sn({map:IM(),transparent:!0,depthWrite:!1,opacity:.55}));return E.position.y=.04,r.add(E),r.userData={body:a,neck:o,head:l,tail:u,legs:d,flag:v,fp:y,f0:S,gstar:M,ring:_,cargo:g,phase:Math.random()*6},r}var vi={};function Bd(i,e){if(!vi.jute){let n=(s,r)=>new fe({color:s,roughness:r||.95});Object.assign(vi,{jute:n(12160341),date:n(5909012,.45),rim:n(9397298),spice:[n(12728858),n(15049244),n(10112796)],cloth:[n(1776203),n(13124395),n(15903035),n(2062957)],white:n(16049871)})}let t=new it;if(i===0){t.add(et(new rt(.3,.22,.42,16),vi.jute));let n=et(new Wn(.3,.035,8,20).rotateX(Math.PI/2),vi.rim);n.position.y=.21,t.add(n),[-.1,.04].forEach(s=>{let r=et(new Wn(.262+s*.1,.016,6,20).rotateX(Math.PI/2),vi.rim);r.position.y=s,t.add(r)});for(let s=0;s<16;s++){let r=s*2.4,a=Math.sqrt(s/16)*.24,o=cn(vi.date,.07,.045,.045,Math.cos(r)*a,.24+(.24-a)*.35,Math.sin(r)*a,8);o.rotation.y=r*3,t.add(o)}}else if(i===1){t.add(cn(vi.jute,.28,.27,.25,0,0,0,16));let n=et(new rt(.24,.2,.14,16,1,!0),vi.jute);n.material.side=Ot,n.position.y=.22,t.add(n);let s=et(new In(.21,.24,18),vi.spice[e%3]);s.position.y=.33,t.add(s)}else for(let n=0;n<3;n++){let s=et(new rt(.125,.125,.72,14).rotateZ(Math.PI/2),vi.cloth[(n+e)%4]);s.position.set(0,n===2?.12:-.1,n===2?0:n?.13:-.13),t.add(s),[-.2,.2].forEach(r=>{let a=et(new rt(.129,.129,.05,14).rotateZ(Math.PI/2),vi.white);a.position.copy(s.position),a.position.x=r,t.add(a)})}return t}function PM(i,e,t){let n=i.userData,s=e+":"+t;n.ck!==s&&(n.ck=s,n.cargo.clear(),[[.02,-.5,.74],[.02,-.5,-.74],[-.72,-.1,0]].slice(0,t).forEach((r,a)=>{let o=Bd(e,a);o.position.set(...r),n.cargo.add(o)}))}var Fd;function IM(){if(Fd)return Fd;let i=Rt(128,64,e=>{let t=e.createRadialGradient(64,32,4,64,32,62);t.addColorStop(0,"rgba(40,20,5,.7)"),t.addColorStop(1,"rgba(40,20,5,0)"),e.fillStyle=t,e.save(),e.scale(1,.5),e.fillRect(0,0,128,128),e.restore()});return Fd=new St(i)}function LM(i,e,t,n){let s=i.userData,r=t>.05;s.phase+=e*(r?5.2*Math.min(1.4,.6+t):0);let a=s.phase,o=r?.42:0;s.walk=(s.walk||0)+((r?1:0)-(s.walk||0))*Math.min(1,e*6);let l=s.walk;s.legs.forEach(u=>{let d=a+(u.side>0?0:Math.PI);u.hip.rotation.z=Math.sin(d)*o*l,u.knee.rotation.z=-Math.max(0,Math.cos(d))*.85*l}),s.body.position.y=Math.abs(Math.sin(a))*.06*l,s.body.rotation.x=Math.sin(a)*.05*l,s.neck.rotation.z=Math.sin(a*2)*.06*l+Math.sin(n*.7+s.f0[0])*.05*(1-l),s.neck.rotation.y=Math.sin(n*.4+s.phase*.01)*.25*(1-l),s.head.rotation.z=Math.sin(n*1.3)*.05,s.tail.rotation.x=Math.sin(n*2.2+s.f0[1])*.25;let c=s.fp.array,h=s.f0;for(let u=0;u<c.length;u+=3){let d=-h[u];c[u+2]=h[u+2]+Math.sin(n*7-d*9)*.05*d*2}if(s.fp.needsUpdate=!0,s.gstar.visible&&(s.gstar.rotation.y+=e*2.2,s.gstar.position.y=3.55+Math.sin(n*2.5)*.1),s.ring.visible){let u=1+Math.sin(n*4)*.06;s.ring.scale.set(u,1,u),s.ring.material.opacity=.55+Math.sin(n*4)*.25}}var z=null;function Hd(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t&&t.appendChild(n),n}function Ta(i,e){return zs+(xs-zs)*(i/e)}function gs(i,e){let t=Sr.getPointAt(Math.min(1,Math.max(0,i))),n=Sr.getTangentAt(Math.min(1,Math.max(0,i))),s=t.x-n.z*e,r=t.z+n.x*e;return{x:s,z:r,y:Mn(s,r),t:n,yaw:Math.atan2(-n.z,n.x)}}function DM(i){let n=new Pt(1500,1500,360,360);n.rotateX(-Math.PI/2);{let X=n.attributes.position,$=n.attributes.uv,G=W=>W*(.3+.7*W*W);for(let W=0;W<X.count;W++){let U=G(X.getX(W)/1500*2)*1500/2,Y=G(X.getZ(W)/1500*2)*1500/2;X.setX(W,U),X.setZ(W,Y-105),$.setXY(W,U/1500,Y/1500)}}let s=n.attributes.position;for(let X=0;X<s.count;X++)s.setY(X,Mn(s.getX(X),s.getZ(X)));n.computeVertexNormals();let r=n.attributes.normal,a=new Float32Array(s.count*3),o=new Pe(12874812),l=new Pe(14917468),c=new Pe(10245161),h=new Pe(11039295),u=new Pe(7306547),d=new Pe(9071172),f=new Pe;for(let X=0;X<s.count;X++){let $=s.getX(X),G=s.getZ(X),W=s.getY(X),U=r.getY(X),[Y]=qo($,G);f.copy(o).lerp(l,Tt(-4,16,W)*.7).lerp(c,Tt(.985,.9,U)*.55),Y<8&&f.lerp(h,Tt(8,2.5,Y)*.45);let te=Math.hypot($-$t.x,G-$t.z);f.lerp(u,Tt(26,12,te+en($*.2,G*.2,2)*6)*.85),f.lerp(d,Tt(10.5,8,te)*.8),f.multiplyScalar(.93+en($*.05,G*.05,2)*.14),a[X*3]=f.r,a[X*3+1]=f.g,a[X*3+2]=f.b}n.setAttribute("color",new Ft(a,3));let p=Sa();p.repeat.set(560,560);let x=new he(n,new fe({vertexColors:!0,roughness:.97,metalness:0,normalMap:p,normalScale:new oe(.5,.5),envMapIntensity:.45}));z.SU={uT:{value:0},uWind:{value:1},uGl:{value:1}},oh(x.material,z.SU),x.receiveShadow=!0,x.castShadow=!0,i.add(x);let g=[],m=[],b=[],v=2.3,y=0,S=0;for(let X=Math.max(0,Math.floor(zs*jn)-30);X<=jn;X++){let $=Nn[X],G=ps[X];if(S&&(y+=$.distanceTo(Nn[X-1])),[-1,1].forEach(W=>{let U=$.x-G.z*v*W,Y=$.z+G.x*v*W;g.push(U,Mn(U,Y)+.06,Y),m.push(W<0?0:1,y/7)}),S){let W=(S-1)*2;b.push(W,W+2,W+1,W+1,W+2,W+3)}S++}{let X=[],$=[],G=[],W=0,U=0,Y=Math.floor((zs+.02)*jn),te=Math.floor((xs-.05)*jn);for(let Ce=Y;Ce<=te;Ce++){let We=Nn[Ce],je=ps[Ce],re=dh*Tt(Y,Y+45,Ce)*Tt(te,te-45,Ce);if(U&&(W+=We.distanceTo(Nn[Ce-1])),[-1,1].forEach(me=>{let ge=re+me*1.3,Ie=We.x-je.z*ge,be=We.z+je.x*ge;X.push(Ie,Mn(Ie,be)+.07,be),$.push(me<0?0:1,W/7)}),U){let me=(U-1)*2;G.push(me,me+2,me+1,me+1,me+2,me+3)}U++}let de=new Et;de.setAttribute("position",new Ze(X,3)),de.setAttribute("uv",new Ze($,2)),de.setIndex(G),de.computeVertexNormals(),z.cutG=new it,i.add(z.cutG);let ue=new he(de,new fe({map:Jm(),transparent:!0,opacity:.75,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));ue.receiveShadow=!0,z.cutG.add(ue);let Me=new fe({color:13124395,roughness:.9,side:Ot}),ot=new Et;ot.setAttribute("position",new Ze([0,0,0,0,.34,0,.52,.17,0],3)),ot.computeVertexNormals();for(let Ce=Y+50;Ce<te-40;Ce+=42){let We=Nn[Ce],je=ps[Ce],re=dh+1.9,me=We.x-je.z*re,ge=We.z+je.x*re,Ie=Mn(me,ge),be=et(new rt(.03,.04,1.7,6),st.wood);be.position.set(me,Ie+.8,ge),z.cutG.add(be);let Qe=et(ot,Me);Qe.position.set(me,Ie+1.25,ge),Qe.rotation.y=-Math.atan2(yt[1],yt[0]),z.cutG.add(Qe)}}let M=new Et;M.setAttribute("position",new Ze(g,3)),M.setAttribute("uv",new Ze(m,2)),M.setIndex(b),M.computeVertexNormals();let _=new he(M,new fe({map:Jm(),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));_.receiveShadow=!0,i.add(_);let E=kd(2).scale(.16,.16,.16),L=new Vn(E,new fe({color:11108442,roughness:1,envMapIntensity:.3}),900),C=new Ke,R=new un,N=new I,H=0;for(let X=Math.floor(zs*jn)-20;X<=Math.floor(xs*jn)&&H<898;X+=3){let $=Nn[X],G=ps[X];[-1,1].forEach(W=>{let U=v+.35+Ne(X,W+5)*.3,Y=$.x-G.z*U*W,te=$.z+G.x*U*W,de=.6+Ne(X,W+9)*.9;N.set(de*1.3,de*.7,de),R.setFromEuler(new ii(Ne(X,2),Ne(X,3)*6,0)),C.compose(new I(Y,Mn(Y,te)+.05,te),R,N),L.setMatrixAt(H++,C)})}L.count=H,L.castShadow=!0,L.receiveShadow=!0,i.add(L);let D=new fe({color:11893066,roughness:1,envMapIntensity:.25});for(let X=0;X<14;X++){let $=X/14*Math.PI*2+Ne(X,31)*.3,G=620+Ne(X,37)*120,W=35+Ne(X,39)*80,U=kd(12),Y=U.attributes.position;for(let de=0;de<Y.count;de++){let ue=Y.getX(de),Me=Y.getY(de),ot=Y.getZ(de),Ce=.75+en(ue*2+X,ot*2,4)*.6;Y.setXYZ(de,ue*Ce,Math.max(-.2,Me)*Ce*(.55+Ne(X,1)*.5),ot*Ce)}U.computeVertexNormals();let te=new he(U,D);te.scale.set(W*(1.4+Ne(X,4)),W,W),te.position.set(Math.cos($)*G,-8,-150+Math.sin($)*G),i.add(te)}let k=new Vn(ch(16,.7,1),new fe({color:10129228,roughness:1}),360),V=new Ke,q=new un,ne=new I,J=0;for(let X=0;J<360&&X<5e3;X++){let $=(Ne(X,41)-.5)*(X%3?130:600),G=-105+(Ne(X,42)-.5)*(X%3?270:700),[W]=qo($,G);if(W<7||Math.hypot($-$t.x,G-$t.z)<12)continue;let U=.45+Ne(X,43)*1.2;ne.set(U*1.3,U*.7,U*1.1),q.setFromAxisAngle(new I(0,1,0),Ne(X,44)*6),V.compose(new I($,Mn($,G)-.04,G),q,ne),k.setMatrixAt(J++,V)}return k.count=J,k.castShadow=!0,k.receiveShadow=!0,i.add(k),x}var ks;function NM(){if(ks)return ks;let i=Rt(256,128,(e,t,n)=>{e.fillStyle="#6f5a40",e.fillRect(0,0,t,n);for(let s=0;s<5;s++)for(let r=-1;r<9;r++){let a=150+Math.random()*70|0;e.fillStyle="rgb("+a+","+(a*.87|0)+","+(a*.7|0)+")",e.beginPath(),e.roundRect(r*30+s%2*15+2,s*26+2,26,22,6),e.fill()}});return ks=new St(i),ks.wrapS=ks.wrapT=on,ks.repeat.set(2,1),ks.colorSpace=lt,ks}function Zm(i){let e=new fe({color:10257510,roughness:1,map:NM()}),t=et(new Ri([new oe(.68,0),new oe(.98,0),new oe(.95,.78),new oe(.68,.78)],14),e);i.add(t);let n=new he(new wi(.68,20).rotateX(-Math.PI/2),new fe({color:1389628,roughness:.1,metalness:.3}));n.position.y=.5,i.add(n),[-1,1].forEach(o=>{let l=et(new rt(.06,.07,1.9,6),st.wood);l.position.set(0,.95,.85*o),i.add(l)});let s=et(new rt(.05,.05,1.85,6),st.wood);s.rotation.x=Math.PI/2,s.position.y=1.82,i.add(s);let r=et(new rt(.012,.012,.9,4),st.rope);r.position.y=1.37,i.add(r);let a=et(new rt(.16,.12,.24,10),st.wood);a.position.y=.85,i.add(a)}var Ud;function a0(){if(Ud)return Ud;let i=new St(Rt(512,256,(e,t,n)=>{e.fillStyle="#8c1f24",e.fillRect(0,0,t,n);for(let s=0;s<4;s++)Hi(e,0,14+s*64,t,34,s%2?"#8c1f24":"#f4e6cf")}));return i.colorSpace=lt,i.anisotropy=8,Ud={wool:new fe({color:2761504,roughness:1,side:Ot}),wall:new fe({map:Vo(2),roughness:1,side:Ot}),rug:new fe({map:i,roughness:1}),rope:new fe({color:14272936,roughness:1}),cush:[1776203,13124395].map(e=>new fe({color:e,roughness:1}))}}function $m(i,e){let t=a0(),n=7,s=2,r=new it;r.scale.setScalar(e),i.add(r);let a=new Pt(n+.6,5,28,12),o=a.attributes.position;for(let u=0;u<o.count;u++){let d=o.getX(u),f=o.getY(u)/2.5,p=Math.abs(Math.cos(d/n*Math.PI*s));o.setZ(u,1.9+(1-Math.pow(Math.abs(f),1.4))*(.8+p*.5)-.1*Math.abs(f))}a.computeVertexNormals(),a.rotateX(-Math.PI/2),r.add(et(a,t.wool));let l=et(new Pt(n,1.95),t.wall);l.position.set(0,.97,-2.3),r.add(l),[-1,1].forEach(u=>{let d=et(new Pt(4.6,1.95).rotateY(Math.PI/2),t.wall);d.position.set(u*n/2,.97,0),r.add(d)});for(let u=0;u<=s;u++){let d=-n/2+u*n/s,f=et(new rt(.05,.06,1.95,6),st.wood);f.position.set(d,.97,2.35),r.add(f);let p=et(new rt(.015,.015,3.1,4),t.rope);p.position.set(d,.95,3.5),p.rotation.x=-.92,r.add(p)}let c=new he(new Pt(n-.8,3.8).rotateX(-Math.PI/2),t.rug);c.position.y=.07,c.receiveShadow=!0,r.add(c);for(let u=0;u<4;u++){let d=et(new Xe(1.2,.36,.55),t.cush[u%2]);d.position.set(-n/2+(u+.5)*n/4,.25,-1.8),r.add(d)}let h=et(new Ri([[0,0],[.16,0],[.2,.1],[.12,.26],[.08,.34],[.13,.42],[0,.44]].map(u=>new oe(u[0],u[1])),16),new fe({color:13214247,metalness:.8,roughness:.3}));h.position.set(1.2,.08,.6),r.add(h)}function FM(i){let e=a0(),t=new St(Rt(512,256,(c,h,u)=>{for(let d=0;d<8;d++)c.fillStyle=d%2?"#f4e6cf":"#c8432b",c.fillRect(d*h/8,0,h/8+1,u);Hi(c,0,u-52,h,52),Hi(c,0,0,h,40)}));t.colorSpace=lt,t.anisotropy=8;let n=new Pt(5.4,3.4,20,8),s=n.attributes.position;for(let c=0;c<s.count;c++)s.setZ(c,2.75-s.getY(c)*-.16-Math.abs(Math.sin(s.getX(c)/5.4*Math.PI*3))*.1);n.computeVertexNormals(),n.rotateX(-Math.PI/2),i.add(et(n,new fe({map:t,roughness:1,side:Ot}))),[[-2.6,1.6,2.4],[2.6,1.6,2.4],[-2.6,-1.6,2.95],[2.6,-1.6,2.95]].forEach(([c,h,u])=>{let d=et(new rt(.06,.07,u,6),st.wood);d.position.set(c,u/2,h),i.add(d)});let r=new he(new Pt(5,3).rotateX(-Math.PI/2),e.rug);r.position.y=.06,r.receiveShadow=!0,i.add(r);let a=et(new Xe(4.6,.12,1.1),st.wood);a.position.set(0,.72,.3),i.add(a),[-2,2].forEach(c=>{let h=et(new Xe(.14,.7,.9),st.wood);h.position.set(c,.35,.3),i.add(h)});for(let c=0;c<6;c++){let h=Bd(c%3,c);h.position.set(-1.95+c*.78,1.02,.3),c%3===2&&(h.rotation.y=Math.PI/2),i.add(h)}for(let c=0;c<5;c++){let h=Bd([1,0,2,1,0][c],c+1);h.position.set(-1.9+c*.95,.3,-1),h.scale.setScalar(1.3),i.add(h)}let o=new fe({color:12105912,map:Bs("\u0633\u0648\u0642 \u0627\u0644\u0642\u0648\u0627\u0641\u0644","#8c1f24",1024,200,100),roughness:.8}),l=et(new Xe(3.4,.68,.08),[st.wood,st.wood,st.wood,st.wood,o,o]);l.position.set(0,3.15,1.5),i.add(l),[-1.4,1.4].forEach(c=>{let h=et(new rt(.05,.05,1,6),st.wood);h.position.set(c,2.8,1.46),i.add(h)})}function UM(i){let e=new fe({map:(()=>{let o=new St(Rt(256,160,(l,c,h)=>{l.fillStyle="#7a4a22",l.fillRect(0,0,c,h),l.strokeStyle="rgba(40,20,5,.5)",l.lineWidth=3;for(let u=0;u<h;u+=32)l.beginPath(),l.moveTo(0,u),l.lineTo(c,u),l.stroke();Hi(l,0,58,c,44)}));return o.colorSpace=lt,o})(),roughness:.85}),t=et(new Xe(1.5,.85,.95),e);t.position.set(-.3,.43,.3),t.rotation.y=.25,i.add(t);let n=new fe({color:11888956,roughness:.9});[[1.1,.2,1],[1.7,-.3,.75],[-1.6,-.2,.85]].forEach(([o,l,c])=>{let h=et(new Ri([[0,0],[.22,0],[.4,.35],[.36,.65],[.17,.85],[.22,.98]].map(u=>new oe(u[0]*c,u[1]*c)),18),n);h.position.set(o,0,l),i.add(h)});let s=et(new rt(.06,.08,3,6),st.wood);s.position.set(0,1.5,-.8),i.add(s);let r=new fe({color:12105912,map:Bs("\u061F","#4a3a86",256,256,170),roughness:.8}),a=et(new Xe(1.25,1.25,.1),[st.wood,st.wood,st.wood,st.wood,r,r]);a.position.set(0,2.7,-.7),i.add(a)}function Od(i,e,t,n){n=n||7.5,[-1,1].forEach(a=>{let o=et(new rt(.13,.18,5.5,8),st.wood);o.position.set(0,2.75,n/2*a),i.add(o)});let s=new fe({color:11842740,map:Bs(e,t,1280,192,112),roughness:.8});z.arches.push(i);let r=et(new Xe(.12,1.1,n+.4),[s,s,st.wood,st.wood,st.wood,st.wood]);return r.position.y=5,i.add(r),r}function Qm(i,e,t,n,s,r){let a=Mn(e,t),o=new it;o.position.set(e,a-.1,t),o.rotation.y=Ne(r,3)*6.28,i.add(o);let l=[[0,0],[s*.3,n*.35],[s*.7,n*.7],[s,n]],c=AM();c.repeat.set(1,n*1.6);let h=et(Wo(l,.3,.17,14,9),new fe({map:c,roughness:.95}));o.add(h);let u=new it;u.position.set(s,n,0),o.add(u);let d=new fe({map:z.leaf,alphaTest:.45,side:Ot,roughness:.85}),f=20;for(let x=0;x<f;x++){let g=3.2+Ne(r,x)*.9,m=new Pt(g,.95,10,2);m.translate(g/2,0,0),m.rotateX(-Math.PI/2);let b=m.attributes.position;for(let y=0;y<b.count;y++){let S=b.getX(y);b.setY(y,-S*S*(.085+Ne(r,x+9)*.05)-Math.abs(b.getZ(y))*.45)}m.computeVertexNormals();let v=new he(m,d);v.castShadow=!0,v.rotation.order="YXZ",v.rotation.y=x*2.4+Ne(r,x+20)*.3,v.rotation.z=(x<7?.95:x<14?.5:0)+Ne(r,x+30)*.3,v.rotation.x=(Ne(r,x+40)-.5)*.9,u.add(v)}let p=new fe({color:12607516,roughness:.6});for(let x=0;x<3;x++){let g=et(new Qi(.28,8,6),p),m=x*2.1;g.position.set(Math.cos(m)*.35,-.45,Math.sin(m)*.35),g.scale.set(1,1.5,1),u.add(g)}return u}function OM(i,e){z.stations&&z.scene.remove(z.stations);let t=new it;z.scene.add(t),z.stations=t,z.arches=[],z.stars=[],z.chevs=[];for(let n=0;n<=i;n++){let s=e[n]||"",r=n===i,a=gs(Ta(n,i),0),o=new he(new wi(r?2.6:1.9,40).rotateX(-Math.PI/2),new fe({map:EM(n,s,r),roughness:.8,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4}));o.position.set(a.x,a.y+.08,a.z),o.rotation.y=a.yaw-Math.PI/2,o.receiveShadow=!0,t.add(o);let l=-1,c=s==="mkt"?5.4:6.6,h=a.x-a.t.z*c*l,u=a.z+a.t.x*c*l,d=new it;if(d.position.set(h,Mn(h,u),u),d.rotation.y=a.yaw+(l>0?Math.PI:0),t.add(d),n===0){let f=new it;f.position.set(a.x,a.y,a.z),f.rotation.y=a.yaw,t.add(f),Od(f,"\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0631\u062D\u0644\u0629","#b5331d");continue}if(r){let f=new it,p=gs(Ta(n,i)-4/Hs,0);f.position.set(p.x,p.y,p.z),f.rotation.y=p.yaw,t.add(f),Od(f,"\u0627\u0644\u0648\u0627\u062D\u0629","#1f6e55",9);continue}if(s==="mkt")FM(d);else if(s==="sur")UM(d);else if(s==="gold"){let f=et(r0(.95,.42,.22),st.gold,!1);f.position.set(a.x,a.y+3.4,a.z),t.add(f);let p=Rt(4,64,m=>{let b=m.createLinearGradient(0,0,0,64);b.addColorStop(0,"rgba(255,210,80,0)"),b.addColorStop(1,"rgba(255,210,80,1)"),m.fillStyle=b,m.fillRect(0,0,4,64)}),x=new he(new rt(.8,1.1,5,28,1,!0),new sn({map:new St(p),transparent:!0,opacity:.2,blending:as,depthWrite:!1,side:Ot}));x.position.set(a.x,a.y+2.5,a.z),t.add(x);let g=new si(16760896,6,12,1.6);g.position.set(a.x,a.y+3,a.z),t.add(g),z.stars.push({m:f,y:a.y+3.4,ph:n}),Zm(d)}else if(s==="boost"){let f=new it;f.position.set(a.x,a.y,a.z),f.rotation.y=a.yaw,t.add(f);let p=Od(f,"\u062F\u0641\u0639\u0629 +\u0662","#1b1a4b",6.4),x=TM();x.repeat.set(1,2);let g=new he(new Pt(2.2,9).rotateX(-Math.PI/2),new sn({map:x,color:16758344,transparent:!0,opacity:.6,blending:as,depthWrite:!1})),m=gs(Ta(n,i)+5.5/Hs,0);g.position.set(m.x,m.y+.12,m.z),g.rotation.y=m.yaw-Math.PI/2,t.add(g),z.chevs.push(x),$m(d,.9)}else n%2?Zm(d):$m(d,.75)}}function BM(i){let e=new he(new wi(9.5,64).rotateX(-Math.PI/2),new Yt({map:Km(),roughness:.05,metalness:0,envMapIntensity:.9,normalMap:jm(),normalScale:new oe(.3,.3),transparent:!0}));e.position.set($t.x,Xo-.55,$t.z),e.receiveShadow=!0,i.add(e),e.material.normalMap.repeat.set(7,7);let t=[];for(let c=0;c<11;c++){let h=c/11*Math.PI*2+Ne(c,5)*.4,u=10.5+Ne(c,6)*6,d=$t.x+Math.cos(h)*u,f=$t.z+Math.sin(h)*u;qo(d,f)[0]<4||t.push(Qm(i,d,f,6+Ne(c,7)*4,(Ne(c,8)-.5)*1.8,c))}[[-14,-10],[-18,6],[20,-16],[-10,20]].forEach((c,h)=>t.push(Qm(i,Tr.x+c[0],Tr.z+c[1],7+h,.6,40+h)));let n=new Ke,s=new un,r=new I,a=new I(0,1,0),o=new Pe,l=(c,h,u,d,f,p,x,g,m,b)=>{let v=new Vn(c,new fe({color:16777215,roughness:1}),h),y=new Pe(g),S=new Pe(m),M=0;for(let _=0;M<h&&_<h*4;_++){let E=Ne(_,x)*6.283,L=u+Math.pow(Ne(_,x+1),b)*(d-u),C=$t.x+Math.cos(E)*L,R=$t.z+Math.sin(E)*L;if(qo(C,R)[0]<2.7)continue;let N=f+Ne(_,x+2)*(p-f);r.set(N,N,N),s.setFromAxisAngle(a,Ne(_,x+3)*6),n.compose(new I(C,Mn(C,R)-.05,R),s,r),v.setMatrixAt(M,n),v.setColorAt(M++,o.copy(y).lerp(S,Ne(_,x+4)))}v.count=M,v.receiveShadow=!0,v.castShadow=!0,v.frustumCulled=!1,i.add(v)};return l(ch(14,.42,1),1300,7.8,23,.6,1.5,51,5208612,10133564,1.5),l(ch(9,1.5,.35),90,7.1,8.2,.7,1.25,71,6130222,8822846,1),{water:e,tops:t}}function kM(i){if(z)return z.host!==i&&(i.appendChild(z.renderer.domElement),i.appendChild(z.labels),z.host=i),z.paused=!1,z;let e=new _r({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.outputColorSpace=lt,e.toneMapping=Ds,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=la,i.appendChild(e.domElement);let t=Hd("div","nj3l",i),n=new Zn,s=new Qt(50,1,.3,5e3);s0(),vM(),z={host:i,renderer:e,labels:t,scene:n,camera:s,camels:[],state:null,t:0,last:performance.now(),paused:!1,leaf:wM(),camPos:new I(80,70,90),camLook:new I(0,0,-140),moving:-1,celebrate:0,len:0,spKey:""};let r=new ls;r.scale.setScalar(4500),n.add(r);let a=r.material.uniforms;a.turbidity.value=1.6,a.rayleigh.value=2.1,a.mieCoefficient.value=.003,a.mieDirectionalG.value=.86;let o=new I().setFromSphericalCoords(1,Fi.degToRad(69),Fi.degToRad(235));a.sunPosition.value.copy(o);let l=new ss(10273778,10116917,.45);n.add(l);let c=new Li(16765594,2.5);c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:400}),c.shadow.bias=-4e-4,c.shadow.normalBias=.03,n.add(c,c.target),z.sun=c,z.sunDir=o,n.fog=new nr(14465420,.0019);let h=new cs(e),u=new Zn,d=new ls;d.scale.setScalar(1e3),Object.keys(a).forEach(x=>{d.material.uniforms[x]&&(d.material.uniforms[x].value=a[x].value)}),u.add(d),n.environment=h.fromScene(u,0).texture,DM(n),z.oasis=BM(n),z.sand=ms(n,700,1300,15252870,.2),z.stormT=0,z.crests=[],z.near=[],z.nearT=0,z.fogC=n.fog.color.clone();for(let x=0;x<jn;x+=14)for(let g=-80;g<=80;g+=9){if(Math.abs(g)<14)continue;let m=Nn[x].x-ps[x].z*g,b=Nn[x].z+ps[x].x*g,v=Mn(m,b);v-(Mn(m+yt[0]*6,b+yt[1]*6)+Mn(m-yt[0]*6,b-yt[1]*6))/2>1.1&&z.crests.push(new I(m,v,b))}z.dust=ms(n,600,900,13280378,.45),z.conf=[16731469,16765773,4449244,8115034,16747050].map(x=>ms(n,160,260,x,1)),z.spark=ms(n,300,320,16765773,1);let f=new ResizeObserver(()=>e0());f.observe(i),z.ro=f,e0(),e.domElement.addEventListener("pointerdown",()=>{try{Ho()}catch{}});let p=()=>{if(z.raf=requestAnimationFrame(p),z.paused||document.hidden){z.last=performance.now();return}let x=performance.now(),g=Math.min(.1,(x-z.last)/1e3);z.last=x,z.t+=g,WM(g),z.t>4&&(z.fa=(z.fa||.02)*.97+g*.03,z.fw=(z.fw||0)+g,z.fa>.042&&z.fw>4&&(z.fq||0)<3&&(z.fw=0,z.fq=(z.fq||0)+1,z.fq===3?z.sun.castShadow=!1:e.setPixelRatio(Math.min(e.getPixelRatio(),z.fq===1?1:.75))))};return p(),z}function e0(){if(!z)return;let i=z.host.clientWidth||innerWidth,e=z.host.clientHeight||innerHeight;z.renderer.setSize(i,e,!1),z.renderer.domElement.style.width="100%",z.renderer.domElement.style.height="100%",z.camera.aspect=i/e,z.camera.fov=i/e<.8?62:50,z.camera.updateProjectionMatrix()}function HM(){let i=z.state,e=i.teams,t=i.len;for(;z.camels.length>e.length;){let s=z.camels.pop();z.scene.remove(s.obj),s.lab.remove(),s.pop&&s.pop.d.remove()}e.forEach((s,r)=>{let a=z.camels[r];if(!a||a.col!==s.col||a.num!==r+1){a&&(z.scene.remove(a.obj),a.lab.remove(),a.pop&&a.pop.d.remove());let o=CM(s.col,r+1,r%3===2);z.scene.add(o),a=z.camels[r]={obj:o,col:s.col,num:r+1,df:s.pos,tf:s.pos,lane:0,along:0,lab:Hd("div","nj3lab",z.labels),gold:!!s.gold,walkT:0,s0:s.pos,cut:0,fxn:s.fx?s.fx.n:0}}if(s.pos>a.tf+1e-6&&i.mode==="race"){z.moving=r;try{Wt("ok")}catch{}}Math.abs(s.pos-a.tf)>1e-6&&(a.s0=a.df,a.cut=s.cut?1:0),s.pos<a.tf-1e-6&&(i.mode==="race"&&a.tf-s.pos<=1.01?z.moving=r:a.df=a.s0=s.pos),PM(a.obj,s.g||0,s.l||0),s.fx&&s.fx.n!==a.fxn&&(a.fxn=s.fx.n,a.fxq=s.fx),a.tf=s.pos,s.gold&&!a.gold&&a.df>=a.tf-.01&&o0(a),a.gold=!!s.gold,a.lab.innerHTML='<b style="--c:'+s.col+'">'+xM(s.name)+"</b><span>"+(s.pos>=t?"\u{1F3C1} \u0641\u064A \u0627\u0644\u0648\u0627\u062D\u0629":s.pos?"\u0627\u0644\u0645\u062D\u0637\u0629 "+uh(s.pos):"\u0627\u0644\u0628\u062F\u0627\u064A\u0629")+(s.gold?" \xB7 \u2B50":"")+"</span>",a.lab.classList.toggle("cur",i.mode==="race"&&i.focus===r)});let n={};e.forEach((s,r)=>{(n[s.pos]=n[s.pos]||[]).push(r)}),Object.keys(n).forEach(s=>{let r=n[s],a=r.length;r.forEach((o,l)=>{let c=z.camels[o];c.laneT=a>1?(l-(a-1)/2)*1.9:0,c.alongT=a>2?l%2?-1.4:.6:0})})}function o0(i){let e=i.obj.position;z.spark.emit(e.x,e.y+3,e.z,0,2.5,0,5,60,1.4);try{Wt("buy")}catch{}}function zM(i){if(!z)return;let e=z.state;z.state=i;let t=i.len+JSON.stringify(i.sp||{});z.cutG&&(z.cutG.visible=!!i.fork),t!==z.spKey&&(z.spKey=t,z.len=i.len,OM(i.len,i.sp||{})),HM(),i.mode==="end"&&(!e||e.mode!=="end")&&(z.celebrate=6,z.endT=z.t),i.mode!=="end"&&(z.celebrate=0),i.mode==="title"&&(!e||e.mode!=="title")&&z.camels.forEach(n=>{n.df=n.tf})}var kn=new I,GM=new I,VM=new Pe(13209429);function WM(i){let e=z.state,t=z.t;if(!e){z.renderer.render(z.scene,z.camera);return}let n=e.len||20,s=-1;if(z.camels.forEach((c,h)=>{let u=c.tf-c.df,d=0;if(u>.001){d=Math.min(1.5,.55+u*.5);let C=Math.floor(c.df+1e-6);c.df=Math.min(c.tf,c.df+d*i);let R=Math.floor(c.df+1e-6);if(R>C){try{Wt("tick")}catch{}e.sp&&e.sp[R]==="boost"&&R<n&&z.spark.emit(c.obj.position.x,c.obj.position.y+1,c.obj.position.z,0,2,0,6,50,1)}s=h,c.df>=c.tf&&c.gold&&o0(c)}u<-.001&&(d=.75,c.df=Math.max(c.tf,c.df-d*i),s=h);let f=Math.abs(c.tf-c.s0),p=f>.01?Math.min(1,Math.abs(c.df-c.s0)/f):1,x=c.cut&&p<1?dh*Math.min(1,Math.sin(Math.PI*p)*1.6):0;c.cx=(c.cx||0)+(x-(c.cx||0))*Math.min(1,i*3),c.lane+=((c.laneT||0)-c.lane)*Math.min(1,i*2.5),c.along+=((c.alongT||0)-c.along)*Math.min(1,i*2.5);let g=Ta(c.df,n)+c.along/Hs,m=c.lane+c.cx,b=gs(g,m),v=c.obj;v.position.set(b.x,b.y,b.z);let y=e.mode==="end"&&h===e.win&&c.df>=n-.01;if(c.ox=y?Math.min(1,(c.ox||0)+i*.45):0,c.ox>0){let C=c.ox*c.ox*(3-2*c.ox),R=b.x-$t.x,N=b.z-$t.z,H=Math.hypot(R,N)||1,D=$t.x+R/H*10.6,k=$t.z+N/H*10.6,V=b.x+(D-b.x)*C,q=b.z+(k-b.z)*C;v.position.set(V,Mn(V,q),q),c.ox<1&&(d=Math.max(d,.8))}let S=gs(g+1.2/Hs,m),M=gs(g-1.2/Hs,m),_=b.yaw+(u<-.001?Math.PI:0)-(u>.001&&c.lx!=null?Math.atan2(m-c.lx,Math.max(.02,d*i*Hs*(xs-zs)/n)):0);c.lx=m,e.mode==="end"&&c.df>=n-.01&&(_=Math.atan2(-($t.z-b.z),$t.x-b.x));let E=v.rotation.y,L=_-E;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;if(v.rotation.set(0,E+L*Math.min(1,i*4),Math.atan2(S.y-M.y,2.4)*.8*(u<-.001?-1:1),"YZX"),d>0){let C=Math.floor(v.userData.phase/Math.PI);if(C!==c.stp){c.stp=C;try{Wt("pad")}catch{}}}v.userData.gstar.visible=c.gold,v.userData.ring.visible=e.mode==="race"&&e.focus===h&&s<0,LM(v,i,d,t+h),d>0&&Math.random()<i*14&&z.dust.emit(b.x-b.t.x*.8,b.y+.15,b.z-b.t.z*.8,-b.t.x*.5,.5,-b.t.z*.5,1.2,3,1.4)}),s<0&&(z.moving=-1),z.camels.forEach((c,h)=>{if(c.fxq&&s<0){let u=c.fxq;c.fxq=null,c.pop&&c.pop.d.remove();let d=Hd("div","nj3fx",z.labels);d.textContent=u.i,c.pop={d,t:0},u.k==="storm"&&(z.stormT=5),(u.k==="gold"||u.k==="sell")&&z.spark.emit(c.obj.position.x,c.obj.position.y+3,c.obj.position.z,0,2.5,0,4,40,1.2);try{Wt({storm:"storm",well:"well",skin:"well",gold:"gold",sell:"gold"}[u.k]||"tick")}catch{}}if(c.pop){c.pop.t+=i,kn.copy(c.obj.position),kn.y+=4.8+c.pop.t*.7,kn.project(z.camera);let u=c.pop.t;c.pop.d.style.opacity=kn.z<1?Math.max(0,Math.min(1,3-u)):0,c.pop.d.style.transform="translate("+(kn.x*.5+.5)*(z.host.clientWidth||innerWidth)+"px,"+(-kn.y*.5+.5)*(z.host.clientHeight||innerHeight)+"px) translate(-50%,-50%) scale("+Math.min(1.2,.4+u*2.4)+")",u>3&&(c.pop.d.remove(),c.pop=null)}}),z.SU.uT.value=t,z.nearT-=i,z.nearT<0){z.nearT=.5;let c=z.camera.position;z.near=z.crests.filter(h=>(h.x-c.x)**2+(h.z-c.z)**2<16e3).slice(0,34)}z.near.forEach(c=>{Math.random()<i*4&&z.sand.emit(c.x+(Math.random()-.5)*6,c.y+.2,c.z+(Math.random()-.5)*6,yt[0]*6,1.5,yt[1]*6,1.4,1,2)}),z.stormT=Math.max(0,z.stormT-i);let r=Math.min(1,z.stormT/1.5)*Math.min(1,(5-z.stormT)/.8);if(z.scene.fog.density=.0019+.03*r,z.scene.fog.color.copy(z.fogC).lerp(VM,r*.85),r>.05)for(let c=0;c<5;c++)z.sand.emit(z.camLook.x-yt[0]*14+(Math.random()-.5)*26,z.camLook.y+Math.random()*6,z.camLook.z-yt[1]*14+(Math.random()-.5)*26,yt[0]*20,1.4,yt[1]*20,3,1,1.6);z.sand.step(i);try{Fm(i,{storm:r,oasis:Tt(45,14,Math.hypot(z.camLook.x-$t.x,z.camLook.z-$t.z))})}catch{}if(z.stars&&z.stars.forEach(c=>{c.m.rotation.y+=i*1.6,c.m.position.y=c.y+Math.sin(t*2+c.ph)*.18,c.m.visible=c.m.position.distanceTo(z.camera.position)>7.5}),z.arches&&z.arches.forEach(c=>{c.visible=Math.hypot(c.position.x-z.camera.position.x,c.position.z-z.camera.position.z)>7}),z.chevs&&z.chevs.forEach(c=>{c.offset.y-=i*.9}),z.oasis&&(z.oasis.water.material.normalMap.offset.set(t*.015,t*.01),z.oasis.tops.forEach((c,h)=>{c.rotation.z=Math.sin(t*.8+h)*.03,c.rotation.x=Math.sin(t*.6+h*2)*.02})),e.mode==="end"&&e.win>=0&&z.camels[e.win]){let c=z.camels[e.win].obj.position;Math.random()<i*6&&z.conf[Math.random()*z.conf.length|0].emit(c.x+(Math.random()-.5)*4,c.y+5,c.z+(Math.random()-.5)*4,0,3,0,6,25,2.2)}z.dust.step(i),z.conf.forEach(c=>c.step(i)),z.spark.step(i),qM(i,n);let a=z.camLook;z.sun.position.set(a.x+z.sunDir.x*150,a.y+z.sunDir.y*150,a.z+z.sunDir.z*150),z.sun.target.position.copy(a),z.renderer.render(z.scene,z.camera);let o=z.host.clientWidth||innerWidth,l=z.host.clientHeight||innerHeight;z.camels.forEach(c=>{kn.copy(c.obj.position),kn.y+=4.2,kn.project(z.camera);let h=kn.z<1&&Math.abs(kn.x)<1.15&&Math.abs(kn.y)<1.15,u=z.camera.position.distanceTo(c.obj.position);c.lab.style.opacity=h?u>120?0:u>60?.7:1:0,c.lab.style.transform="translate("+(kn.x*.5+.5)*o+"px,"+(-kn.y*.5+.5)*l+"px) translate(-50%,-100%) scale("+Math.max(.7,Math.min(1.1,30/u))+")"})}function qM(i,e){let t=z.state,n=z.camera,s=z.t,r=kn,a=GM,o=2.2;if(t.dbg&&z.camels[t.dbg.i]){let u=z.camels[t.dbg.i].obj.position,d=t.dbg.a;r.set(u.x+Math.cos(d)*t.dbg.d,u.y+t.dbg.h,u.z+Math.sin(d)*t.dbg.d),a.set(u.x,u.y+1.4,u.z),z.camPos.copy(r),z.camLook.copy(a)}else if(t.mode==="title"){let u=s*.06,d=gs(Ta(e*.35,e),0),f=z.oasis?$t:d;r.set(f.x+Math.cos(u)*34,Xo+13,f.z+Math.sin(u)*34);let p=Mn(r.x,r.z)+4;r.y<p&&(r.y=p),a.set(f.x,Xo+3,f.z),o=1.2}else if(t.mode==="end"&&!(z.camels[t.win]&&z.camels[t.win].df<z.camels[t.win].tf-.02)){let u=z.camels[t.win]?z.camels[t.win].obj.position:Tr,d=Math.atan2($t.z-u.z,$t.x-u.x)+Math.sin(s*.22)*.6,f=z.camera.aspect<.8,p=f?17:14,x=f?9.5:6;r.set(u.x+Math.cos(d)*p,u.y+x,u.z+Math.sin(d)*p),a.set(u.x,u.y+(f?-3.2:1.2),u.z);let g=Mn(r.x,r.z)+2;r.y<g&&(r.y=g),o=1.6}else{let u=t.mode==="end"?t.win:z.moving>=0?z.moving:t.focus,d=z.camels[u]||z.camels[0];if(!d)return;let f=Ta(d.df,e),p=gs(f,d.lane+(d.cx||0)),x=p.t,g=new I(-x.z,0,x.x),m=z.camera.aspect<.8,b=m?15:13.5,v=m?8.4:6;if(t.mkt&&z.moving<0){let S=m?1.35:1;r.set(p.x+x.x*4.5+g.x*9.5*S,p.y+4.2*S,p.z+x.z*4.5+g.z*9.5*S),a.set(p.x-g.x*1.5,p.y+(m?-.4:.6),p.z-g.z*1.5)}else{r.set(p.x-x.x*b+g.x*4,p.y+v,p.z-x.z*b+g.z*4);let S=gs(f+3.5/Hs,d.lane+(d.cx||0));a.set(S.x,S.y+(m?.2:1.5),S.z)}let y=Mn(r.x,r.z)+2;r.y<y&&(r.y=y);for(let S=.3;S<.95;S+=.16){let M=Mn(a.x+(r.x-a.x)*S,a.z+(r.z-a.z)*S)+.8,_=a.y+(r.y-a.y)*S;_<M&&(r.y+=(M-_)/S)}o=z.moving>=0?2.8:2}let l=1-Math.exp(-i*o);z.camPos.lerp(r,l),z.camLook.lerp(a,l),n.position.copy(z.camPos),n.lookAt(z.camLook);let c=z.host.clientWidth,h=z.host.clientHeight;Er(c,h)?n.setViewOffset(c,h,c*(t.mode==="title"?.27:.22),0,c,h):n.view&&n.view.enabled&&n.clearViewOffset()}function XM(){z&&(z.paused=!0)}window.RH3D={mount:kM,setState:zM,unmount:XM,sfx:i=>{try{Wt(i)}catch{}},mute:nh,muted:ih};function kd(i){let e=new cr(1,i);return e.deleteAttribute("normal"),e.deleteAttribute("uv"),sd(e)}var jM=[[400,250],[330,262],[250,230],[190,160],[200,80],[140,10],[40,-20],[-50,10],[-130,-30],[-170,-110],[-240,-165],[-320,-205],[-390,-240]],Ko=new Ai(jM.map(i=>new I(i[0],0,i[1])),!1,"centripetal"),tn=700,ln=[],Ra=[],En=[];for(let i=0;i<=tn;i++){let e=Ko.getPointAt(i/tn);ln.push(e),En.push(Ko.getTangentAt(i/tn))}(()=>{let i=ln.map(e=>Go(e.x,e.z));for(let e=0;e<=tn;e++){let t=0,n=0;for(let s=-40;s<=40;s++){let r=Math.min(tn,Math.max(0,e+s));t+=i[r],n++}Ra.push(t/n+.2)}})();var Gs=(()=>{let i=ln[0],e=En[0];return new I(i.x+e.x*-26+e.z*6,0,i.z+e.z*-26-e.x*6)})(),Xd=ln[tn].clone(),Vs=ln[tn].clone().addScaledVector(En[tn],18),zd=new Map,c0=24;ln.forEach((i,e)=>{let t=Math.floor(i.x/c0)+","+Math.floor(i.z/c0);zd.has(t)||zd.set(t,[]),zd.get(t).push(e)});function KM(i,e){let t=i*yt[0]+e*yt[1],n=-i*yt[1]+e*yt[0],s=t*.024+en(i*.013+31,e*.013-5,3)*2.2+Math.sin(n*.026)*.55,r=s-Math.floor(s);return(r<.68?Tt(0,.68,r):1-Tt(.68,1,r))*4.4*Tt(.36,.6,en(i*.011-13,e*.011+17,2))}var wr=null,Ar=null,wa=null;function l0(i,e){let t=0,n=i.length-1;if(e<=i[0]||e>=i[n])return-1;for(;n-t>1;){let s=t+n>>1;i[s]<=e?t=s:n=s}return t}function Bt(i,e){if(!wr)return jd(i,e);let t=l0(Ar,i),n=l0(wa,e);if(t<0||n<0)return jd(i,e);let s=Ar.length,r=(i-Ar[t])/(Ar[t+1]-Ar[t]),a=(e-wa[n])/(wa[n+1]-wa[n]),o=wr[n*s+t],l=wr[n*s+t+1],c=wr[(n+1)*s+t],h=wr[(n+1)*s+t+1];return r+a<=1?o+(l-o)*r+(c-o)*a:h+(c-h)*(1-r)+(l-h)*(1-a)}function jd(i,e){let t=Go(i,e)+KM(i,e),n=Math.hypot(i-Gs.x,e-Gs.z),s=Ra[0],r=Tt(42,14,n);t=t*(1-r)+(s-1.6*Math.exp(-(n*n)/338)+en(i*.25,e*.25,3)*.7)*r;let a=Math.hypot(i-Vs.x,e-Vs.z),o=Tt(58,30,a);return t=t*(1-o)+Ra[tn]*o,t}function YM(){let i=Rt(512,512,(e,t,n)=>{e.clearRect(0,0,t,n);for(let r=0;r<26;r++){let a=t/2+(Math.random()-.5)*160,o=n/2+(Math.random()-.5)*160,l=60+Math.random()*170,c=Math.random()*6.3,h=c+1+Math.random()*2.5;[-9,9].forEach(u=>{e.beginPath(),e.arc(a,o,l+u,c,h),e.strokeStyle="rgba(80,45,18,"+(.12+Math.random()*.16)+")",e.lineWidth=9,e.stroke()})}let s=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t/2);s.addColorStop(0,"rgba(90,50,20,.25)"),s.addColorStop(.6,"rgba(90,50,20,.08)"),s.addColorStop(1,"rgba(90,50,20,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)});return new St(i)}function JM(){let i=Rt(128,128,(e,t,n)=>{let s=e.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(70,38,14,.75)"),s.addColorStop(.55,"rgba(110,62,26,.45)"),s.addColorStop(1,"rgba(110,62,26,0)"),e.fillStyle=s,e.fillRect(0,0,t,n);for(let r=0;r<220;r++)e.fillStyle="rgba(60,30,10,"+Math.random()*.3+")",e.fillRect(Math.random()*t,Math.random()*n,2,2)});return new St(i)}function jT(i,e,t,n,s,r){let a=Rt(n||256,s||128,(l,c,h)=>{l.fillStyle=e,l.fillRect(0,0,c,h),l.strokeStyle="rgba(255,255,255,.9)",l.lineWidth=8,l.strokeRect(8,8,c-16,h-16),l.fillStyle=t,l.font="900 "+(r||64)+'px "Readex Pro",Tahoma,sans-serif',l.textAlign="center",l.textBaseline="middle",l.direction="rtl",l.fillText(i,c/2,h/2+4)}),o=new St(a);return o.colorSpace=lt,o.anisotropy=4,o}function ZM(){let i=Rt(64,256,(t,n,s)=>{t.fillStyle="#1a1a1a",t.fillRect(0,0,n,s),t.fillStyle="#0b0b0b";for(let r=0;r<s;r+=16)t.fillRect(4,r,24,8),t.fillRect(36,r+8,24,8)}),e=new St(i);return e.wrapS=e.wrapT=on,e}var _e={};function y0(i,e,t){let n="p"+i+(e?"g":"")+(t?"m":"");if(_e[n])return _e[n];let s=new Pe(i),r=s.getHSL({}).l,a=new Yt(t?{color:s,metalness:.2,roughness:.58,clearcoat:.2,clearcoatRoughness:.4,envMapIntensity:.85}:{color:s,metalness:r>.8?.2:.4,roughness:.4,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1});return a.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vLy;`+(e?`
attribute float carY;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vLy = `+(e?"carY":"position.y")+";"),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vLy;`).replace("#include <color_fragment>",`#include <color_fragment>
float dust = smoothstep(.72, .28, vLy) * `+(t?".07":".2")+`;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.45,.29), dust);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .95, smoothstep(.72, .28, vLy) * .5);`).replace("#include <clearcoat_normal_fragment_begin>","#include <clearcoat_normal_fragment_begin>")},a.customProgramCacheKey=()=>(e?"dustg":"dust")+(t?"m":""),_e[n]=a}function _h(){if(_e.glass)return;_e.glass=new Yt({color:725270,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,side:Ot}),_e.black=new fe({color:1579291,roughness:.75,metalness:.05}),_e.trim=new fe({color:2500393,roughness:.55,metalness:.2}),_e.chrome=new fe({color:14672872,roughness:.12,metalness:1,envMapIntensity:1.4}),_e.alloy=new fe({color:11120051,roughness:.3,metalness:.9});let i=ZM();i.repeat.set(1,6),_e.tire=new fe({color:1776411,roughness:.95,map:i}),_e.tireSide=new fe({color:1447446,roughness:.9}),_e.rubber=new fe({color:1907998,roughness:.86,envMapIntensity:.5}),_e.rimIn=new fe({color:2829616,roughness:.6,metalness:.6,side:Ot}),_e.rimSil=new fe({color:11843773,roughness:.34,metalness:.85}),_e.rimGun=new fe({color:6119782,roughness:.36,metalness:.85}),_e.rimBlk=new fe({color:2369066,roughness:.38,metalness:.7}),_e.tailR=new Yt({color:8194830,emissive:5899528,emissiveIntensity:.35,roughness:.22,clearcoat:1,clearcoatRoughness:.05}),_e.lens=new Yt({color:14673642,metalness:0,roughness:.04,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.3,transparent:!0,opacity:.22,depthWrite:!1}),_e.disc=new fe({color:5593180,roughness:.45,metalness:.85}),_e.head=new fe({color:16052710,emissive:16773828,emissiveIntensity:.25,roughness:.1,metalness:.3}),_e.tail=new fe({color:9047312,emissive:16718362,emissiveIntensity:.35,roughness:.2}),_e.amber=new fe({color:14256666,emissive:16751130,emissiveIntensity:.2,roughness:.2}),_e.can=new fe({color:12066330,roughness:.45,metalness:.3}),_e.canvas=new fe({color:7035454,roughness:.95}),_e.white=new Yt({color:15987695,roughness:.3,clearcoat:1,metalness:.2}),_e.sand=new fe({color:14264424,roughness:1})}var Ca=[{id:"patrol",glb:"enjad-cars/patrol.glb",mats:{"@mesh_0":"chrome"},whl:{s:"six",ri:.62},W:1.85,r:.43,wx:[-1.4,1.45],ar:.5,front:2.4,rear:-2.4,wcut:{"@mesh_8":"alloy"}},{id:"pajero",glb:"enjad-cars/pajero.glb",whl:{s:"six2",ri:.66},W:1.88,r:.415,wx:[-1.095,1.63],ar:.5,front:2.4,rear:-2.4},{id:"lc",glb:"enjad-cars/lc200.glb",whl:{s:"five2",ri:.62},W:1.95,r:.42,wx:[-1.27,1.49],ar:.5,front:2.4,rear:-2.4},{id:"fortuner",glb:"enjad-cars/fortuner.glb",std:1,W:1.88,r:.35,wx:[-1.355,1.4],ar:.5,front:2.4,rear:-2.4},{id:"hilux",glb:"enjad-cars/hilux.glb",whl:{s:"six2",ri:.66},W:1.85,r:.4,wx:[-1.4,1.6],ar:.5,front:2.55,rear:-2.55},{id:"fj",glb:"enjad-cars/fj.glb",W:1.95,r:.46,wx:[-1.44,1.49],ar:.5,front:2.3,rear:-2.3},{id:"tacoma",glb:"enjad-cars/tacoma.glb",whl:{s:"six2",ri:.63,m:"rimBlk"},W:1.9,r:.4,wx:[-1.38,1.72],ar:.5,front:2.5,rear:-2.5},{id:"gclass",glb:"enjad-cars/gclass.glb",W:1.95,r:.43,wx:[-1.33,1.6],ar:.5,front:2.4,rear:-2.4},{id:"prado",glb:"enjad-cars/prado.glb",whl:{s:"six",ri:.63},W:1.95,r:.38,wx:[-1.3,1.45],ar:.5,front:2.4,rear:-2.4},{id:"tahoe",glb:"enjad-cars/tahoe.glb",whl:{s:"five2",ri:.63,z:.8},W:1.9,r:.38,wx:[-1.31,1.45],ar:.5,front:2.4,rear:-2.4},{id:"raptor",glb:"enjad-cars/raptor.glb",W:1.95,r:.355,wx:[-1.37,1.63],ar:.5,front:2.4,rear:-2.4},{id:"yukon",glb:"enjad-cars/yukon.glb",mats:{tire_01:"rubber"},W:1.96,r:.335,wx:[-1.27,1.605],ar:.5,front:2.4,rear:-2.4},{id:"suburban",glb:"enjad-cars/suburban.glb",whl:{s:"five",ri:.6},W:1.7,r:.345,wx:[-1.23,1.6],ar:.5,front:2.4,rear:-2.4},{id:"sierra",glb:"enjad-cars/sierra.glb",W:1.64,r:.33,wx:[-1.53,1.6],ar:.5,front:2.4,rear:-2.4},{id:"silverado",glb:"enjad-cars/silverado.glb",whl:{s:"five2",ri:.62,m:"rimGun",z:.73},W:1.72,r:.36,wx:[-1.44,1.63],ar:.5,front:2.4,rear:-2.4},{id:"defender",glb:"enjad-cars/defender.glb",W:1.89,r:.39,wx:[-1.3,1.57],ar:.5,front:2.4,rear:-2.4},{id:"dargo",glb:"enjad-cars/dargo.glb",W:1.93,r:.38,wx:[-1.4,1.425],ar:.5,front:2.4,rear:-2.4},{id:"pathfinder",glb:"enjad-cars/pathfinder.glb",whl:{s:"six",ri:.64},W:1.9,r:.41,wx:[-1.29,1.6],ar:.5,front:2.4,rear:-2.4},{id:"hiluxth",glb:"enjad-cars/hiluxth.glb",std:1,whl:{s:"steel",ri:.6},W:1.75,r:.358,wx:[-1.1855,1.5645],ar:.5,front:2.41,rear:-2.41},{id:"hiluxjp",glb:"enjad-cars/hiluxjp.glb",std:1,whl:{s:"steel2",ri:.58},W:1.7,r:.36,wx:[-1.185,1.485],ar:.5,front:2.4,rear:-2.38}],ph=null,h0=null,Ws={};function Jd(i){if(Ws[i.id])return Ws[i.id].p;let e=new sh;e.setMeshoptDecoder(Ym);let t=Ws[i.id]={scene:null,p:null};return t.p=e.loadAsync(i.glb).then(n=>(t.scene=n.scene,n.scene.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!1)}),window.dispatchEvent(new Event("njmodels")),t)).catch(n=>(t.err=n,console.warn("glb",i.id,n),t)),t.p}function $M(i,e){let t=i.geometry;if(t.attributes.carY)return;e.updateMatrixWorld(!0);let n=new Ke().copy(e.matrixWorld).invert().multiply(i.matrixWorld),s=t.attributes.position,r=new Float32Array(s.count),a=new I;for(let o=0;o<s.count;o++)a.fromBufferAttribute(s,o).applyMatrix4(n),r[o]=a.y;t.setAttribute("carY",new Ft(r,1))}function QM(i,e){let t=i.geometry;if(t.userData.cr){i.geometry=t.userData.cr;return}let n=t;t.index&&(t=t.toNonIndexed());let s=t.attributes.position,r=s.count,a=new Float32Array(r*3),o=new Map,l=p=>Math.round(p*2e3),c=new I,h=new I,u=new I,d=Math.cos(e*Math.PI/180);for(let p=0;p<r-2;p+=3){c.fromBufferAttribute(s,p),h.fromBufferAttribute(s,p+1),u.fromBufferAttribute(s,p+2),u.sub(h),c.sub(h),u.cross(c).normalize();for(let x=0;x<3;x++){a.set([u.x,u.y,u.z],(p+x)*3);let g=l(s.getX(p+x))+","+l(s.getY(p+x))+","+l(s.getZ(p+x)),m=o.get(g);m||o.set(g,m=[]),m.push(p+x)}}let f=new Float32Array(r*3);for(let p of o.values())for(let x of p){let g=0,m=0,b=0;for(let y of p)a[x*3]*a[y*3]+a[x*3+1]*a[y*3+1]+a[x*3+2]*a[y*3+2]>=d&&(g+=a[y*3],m+=a[y*3+1],b+=a[y*3+2]);let v=Math.hypot(g,m,b)||1;f[x*3]=g/v,f[x*3+1]=m/v,f[x*3+2]=b/v}t.setAttribute("normal",new Ft(f,3)),n.userData.cr=t,i.geometry=t}function e1(i,e,t,n){let s=i.geometry;if(!s.userData.sz){let r=s.attributes.position,a=s.index?s.index.array:null,o=a?a.length:r.count,l=[],c=[];for(let h=0;h<o;h+=3){let u=a?a[h]:h,d=a?a[h+1]:h+1,f=a?a[h+2]:h+2;((Math.abs(r.getZ(u))+Math.abs(r.getZ(d))+Math.abs(r.getZ(f)))/3<e?c:l).push(u,d,f)}s.setIndex(l.concat(c)),s.clearGroups(),s.addGroup(0,l.length,0),s.addGroup(l.length,c.length,1),s.userData.sz=1}i.material=[_e[t],_e[n]]}function t1(i,e,t,n,s){let r=i.geometry;if(!r.userData.sw){e.updateMatrixWorld(!0);let a=new Ke().copy(e.matrixWorld).invert().multiply(i.matrixWorld),o=r.attributes.position,l=r.index?r.index.array:null,c=l?l.length:o.count,h=[],u=[],d=new I,f=new I;for(let p=0;p<c;p+=3){let x=l?l[p]:p,g=l?l[p+1]:p+1,m=l?l[p+2]:p+2;f.set(0,0,0);for(let b of[x,g,m])f.add(d.fromBufferAttribute(o,b));f.multiplyScalar(1/3).applyMatrix4(a),(t.wx.some(b=>Math.hypot(f.x-b,f.y-t.r)<t.r*.82)?u:h).push(x,g,m)}r.setIndex(h.concat(u)),r.clearGroups(),r.addGroup(0,h.length,0),r.addGroup(h.length,u.length,1),r.userData.sw=1}i.material=[n,_e[s]]}function n1(i,e,t){_h();let n=t&&t.mats||{};i.traverse(s=>{if(!s.isMesh)return;t&&t.sm&&QM(s,t.sm);let r=s.material&&s.material.name,a=n[r]||n["@"+s.name]||(t&&t.std&&(r==="paint"||_e[r])?r:void 0);if(a==="paint"||!a&&r==="paint"){$M(s,i),s.material=y0(e,!0,t&&t.mt);let o=t&&t.wcut&&t.wcut["@"+s.name];o&&t1(s,i,t,s.material,o)}else if(a&&_e[a]){s.material=_e[a];let o=t.cut&&t.cut["@"+s.name];o&&e1(s,o[0],a,o[1])}else if(r==="glass")s.material=_e.glass;else if(r==="tire")s.material=_e.rubber;else if(r==="tail")s.material=_e.tailR;else if(s.material){let o=s.material;o.transmission&&(o.transmission=0),o.opacity<1&&o.transparent&&(o.depthWrite=!1),"envMapIntensity"in o&&(o.envMapIntensity=1)}})}function i1(i,e){let t=i.geometry,n=t.attributes.position,s=n.count,r=new Int32Array(s),a=new Float32Array(s*3),o=new I,l=new Map,c=p=>{for(;r[p]!==p;)r[p]=r[r[p]],p=r[p];return p};for(let p=0;p<s;p++){r[p]=p,o.fromBufferAttribute(n,p).applyMatrix4(e),a.set([o.x,o.y,o.z],p*3);let x=Math.round(o.x*1e3)+","+Math.round(o.y*1e3)+","+Math.round(o.z*1e3),g=l.get(x);g==null?l.set(x,p):r[p]=g}let h=t.index?t.index.array:null,u=h?h.length:s,d=p=>h?h[p]:p;for(let p=0;p<u;p+=3){let x=c(d(p)),g=c(d(p+1)),m=c(d(p+2));r[g]=x,r[c(m)]=c(x)}let f=new Map;for(let p=0;p<s;p++){let x=c(p),g=f.get(x);g||f.set(x,g=[9,9,9,-9,-9,-9]);for(let m=0;m<3;m++){let b=a[p*3+m];b<g[m]&&(g[m]=b),b>g[m+3]&&(g[m+3]=b)}}return{o:i,m:e,V:a,N:u,at:d,find:c,n:s,box:f}}function s1(i,e){i.updateMatrixWorld(!0);let t=new Ke().copy(i.matrixWorld).invert(),n=[],s=[];if(i.traverse(r=>{r.isMesh&&n.push(r)}),e.wh===void 0){let r=n.map(o=>i1(o,new Ke().multiplyMatrices(t,o.matrixWorld))),a=[];e.wh=null,e.wx.forEach(o=>[1,-1].forEach(l=>{let c=null;r.forEach(h=>h.box.forEach(u=>{let d=u[3]-u[0],f=u[4]-u[1],p=(u[0]+u[3])/2,x=(u[1]+u[4])/2,g=(u[2]+u[5])/2;g*l>e.W*.25&&d>e.r*1.5&&d<e.r*2.5&&Math.abs(d-f)<d*.08&&Math.hypot(p-o,x-e.r)<e.r*.4&&u[5]-u[2]<.7&&(!c||d>c.R*2)&&(c={x:p,y:x,z:g,R:d/2,sg:l,front:o>0})})),c&&a.push(c)})),a.length===4&&(e.wh=a,r.forEach(o=>{let l=new Map,c=o.o.geometry;for(let f=0;f<o.n;f++){let p=o.find(f),x=l.get(p)||[0,0,0,0];a.forEach((g,m)=>{let b=o.V[f*3+2]*g.sg<g.sg*g.z-.42?9:Math.hypot(o.V[f*3]-g.x,o.V[f*3+1]-g.y);b>x[m]&&(x[m]=b)}),l.set(p,x)}let h=new Map;l.forEach((f,p)=>{let x=o.box.get(p),g=-1;a.forEach((m,b)=>{(f[b]<m.R*.8||f[b]<m.R*1.03&&Math.hypot((x[0]+x[3])/2-m.x,(x[1]+x[4])/2-m.y)<m.R*.08)&&(g=b)}),h.set(p,g)});let u=c.groups.length?c.groups:[{start:0,count:o.N,materialIndex:0}],d=[0,1,2,3,4].map(()=>({ix:[],gr:[]}));u.forEach(f=>{let p=d.map(x=>x.ix.length);for(let x=f.start;x<Math.min(o.N,f.start+f.count);x+=3)d[h.get(o.find(o.at(x)))+1].ix.push(o.at(x),o.at(x+1),o.at(x+2));d.forEach((x,g)=>{x.ix.length>p[g]&&x.gr.push([p[g],x.ix.length-p[g],f.materialIndex])})}),c.userData.wh=d.map(f=>{if(!f.ix.length)return null;let p=new Et;return Object.keys(c.attributes).forEach(x=>p.setAttribute(x,c.attributes[x])),p.setIndex(f.ix),c.groups.length&&f.gr.forEach(x=>p.addGroup(...x)),p})}))}return e.wh&&(e.wh.forEach(r=>{let a=new it,o=new it;a.position.set(r.x,r.y,e.whl&&e.whl.z?e.whl.z*r.sg:r.z),a.add(o),s.push({st:a,sp:o,front:r.front}),e.whl&&o.add(o1(e,r))}),n.forEach(r=>{let a=r.geometry.userData.wh;if(!a||!a.slice(1).some(Boolean))return;let o=new Ke().multiplyMatrices(t,r.matrixWorld);if(!e.whl){for(let l=0;l<4;l++)if(a[l+1]){let c=new he(a[l+1],r.material),h=e.wh[l];c.castShadow=r.castShadow,c.matrixAutoUpdate=!1,c.matrix.makeTranslation(-h.x,-h.y,-h.z).multiply(o),s[l].sp.add(c)}}a[0]?r.geometry=a[0]:r.visible=!1})),s}var mh={};function r1(i,e,t){let n=[],r=e-.02,a=Math.PI*2,o=(c,h,u,d)=>{let f=new pi,p=Math.cos(d)*r,x=Math.sin(d)*r,g=Math.hypot(p-.1,x),m=(p-.1)/g,b=x/g,v=(S,M)=>[.1+m*S-b*M,b*S+m*M];f.moveTo(...v(0,-h)),f.lineTo(...v(g*.55,-(h*.55+u*.45)*.86)),f.lineTo(...v(g,-u)),f.lineTo(...v(g,u)),f.lineTo(...v(g*.55,(h*.55+u*.45)*.86)),f.lineTo(...v(0,h)),f.closePath();let y=new Is(f,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.015,bevelSegments:3,steps:1});y.deleteAttribute("uv"),y.translate(0,0,t-.071),y.applyMatrix4(new Ke().makeShear(0,.1,0,0,0,0)),y.rotateZ(c),y.computeVertexNormals(),n.push(y.index?y.toNonIndexed():y)},l=i==="five"||i==="five2"?5:6;for(let c=0;c<l;c++){let h=c*a/l+a/4;i==="five2"?(o(h,.036,.036,.2),o(h,.036,.036,-.2)):i==="six2"?(o(h,.032,.032,.16),o(h,.032,.032,-.16)):i==="five"?o(h,.075,.115,0):o(h,.06,.085,0)}return n}function a1(i,e){let t=i+e;if(mh[t])return mh[t];let n=oe,s=(g,m)=>new Ri(g.map(b=>new n(b[0],b[1])),m).rotateX(Math.PI/2),r=.31,a=g=>{let m=g.index?g.toNonIndexed():g;return Object.keys(m.attributes).forEach(b=>{b!=="position"&&b!=="normal"&&m.deleteAttribute(b)}),m},o=[[e-.015,-r*.8],[e+.03,-r*.92],[e+(1-e)*.45,-r],[.93,-r*.97],[.975,-r*.86],[.99,-r*.72]];[-.36,.02,.4].forEach(g=>o.push([.992,g*r-.02-r*.03],[.965,g*r-.015-r*.03],[.965,g*r+.015-r*.03],[.992,g*r+.02-r*.03])),o.push([.99,r*.72],[.975,r*.86],[.93,r*.97],[e+(1-e)*.45,r],[e+.03,r*.92],[e-.015,r*.8]);let l=[a(s(o,56))];for(let g=0;g<44;g++)[1,-1].forEach(m=>{let b=new Xe(.05,.085,r*.34);b.translate(.957,0,m*r*.8),b.rotateZ((g+(m>0?0:.5))*Math.PI*2/44),l.push(a(b))});let c=a(s([[e-.075,r*.66],[e-.035,r*.8],[e-.02,r*.93],[e+.012,r*.95],[e+.018,r*.86],[e-.01,r*.8]].reverse(),56)),h=a(s([[e-.01,r*.85],[e-.06,r*.6],[e-.08,-r*.1],[e-.05,-r*.85]],40)),u=a(new wi(e-.06,40).translate(0,0,-r*.35));if(i==="steel"||i==="steel2"){let g=i==="steel"?16:8,m=i==="steel"?.031:.05,b=e-.15,v=r*.42,y=r*.78,S=C=>v+(y-v)*(b+.075-C)/.15,M=a(s([[0,r*.66],[.15,r*.66],[.17,r*.6],[.24,r*.6],[.27,y-.012],[b-.085,y+.004],[b-.07,y-.008],[b+.075,v],[e-.055,v+.006],[e-.035,r*.7]].reverse(),64)),_=[];for(let C=0;C<g;C++)_.push(a(new wi(m,18).scale(1,i==="steel"?1:1.35,1).rotateY(Math.atan2(y-v,.15)*.98).translate(b,0,S(b)+.004).rotateZ((C+.5)*Math.PI*2/g)));let E=a(s([[0,r*.66+.055],[.06,r*.66+.05],[.085,r*.66+.03],[.09,r*.6]].reverse(),32)),L=[];for(let C=0;C<6;C++){let R=C*Math.PI/3;L.push(a(new rt(.017,.02,.035,6).rotateX(Math.PI/2).translate(Math.cos(R)*.125,Math.sin(R)*.125,r*.66+.012)))}return mh[t]={tyre:Tn(l),dark:Tn([h,u,E,..._]),rim:Tn([c,M]),chrome:Tn(L),disc:Tn([a(new rt(e*.5,e*.5,.03,24).rotateX(Math.PI/2))])}}let d=r1(i,e,r*.62),f=a(s([[0,r*.62+.062],[.075,r*.62+.06],[.095,r*.62+.045],[.1,r*.62+.02],[.17,r*.62+.016],[.195,r*.62-.005],[.2,r*.3]].reverse(),36)),p=[];for(let g=0;g<6;g++){let m=g*Math.PI/3+.5;p.push(a(new rt(.017,.02,.03,6).rotateX(Math.PI/2).translate(Math.cos(m)*.138,Math.sin(m)*.138,r*.62+.028)))}let x=[a(new rt(e*.72,e*.72,.03,40).rotateX(Math.PI/2).translate(0,0,r*.02))];return mh[t]={tyre:Tn(l),dark:Tn([h,u]),rim:Tn([c,...d,f]),chrome:Tn(p),disc:Tn(x)}}function o1(i,e){let t=i.whl,n=a1(t.s,t.ri||.64),s=new it,r=t.r||e.R;return s.scale.set(r,r,r*(t.w||1)),e.sg<0&&(s.rotation.y=Math.PI),[["tyre","rubber"],["dark","rimIn"],["rim",t.m||"rimSil"],["chrome","chrome"],["disc","disc"]].forEach(([a,o])=>{let l=new he(n[a],_e[o]);l.castShadow=a==="tyre"||a==="rim",s.add(l)}),s}function c1(i,e,t){let n=()=>{let s=Ws[e.id];if(!s||!s.scene)return;let r=s.scene.clone(!0);n1(r,t,e);let a=s1(r,e);i.add(r),a.forEach(o=>i.parent.add(o.st)),i.userData.gw=a};Ws[e.id]&&Ws[e.id].scene?n():Jd(e).then(n)}function u0(i,e,t,n,s){let r=new pi;if(n){let o=i[0][1],[l,c]=n.wx,h=n.ar;r.moveTo(i[0][0],o),[l,c].forEach(u=>{r.lineTo(u-h,o),r.lineTo(u-h,s+.02),r.absarc(u,s+.02,h,Math.PI,0,!0),r.lineTo(u+h,o)});for(let u=1;u<i.length;u++)r.lineTo(i[u][0],i[u][1]);r.closePath()}else{r.moveTo(i[0][0],i[0][1]);for(let o=1;o<i.length;o++)r.lineTo(i[o][0],i[o][1]);r.closePath()}let a=new Is(r,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:5,curveSegments:20});return a.translate(0,0,-e/2),a}function d0(i,e,t,n,s){let r=new Et;return r.setAttribute("position",new Ze([...i,...e,...t,...i,...t,...n],3)),r.computeVertexNormals(),new he(r,s)}function Gd(i,e){let t=new it,n=[],s=i,r=i*.6;for(let f=0;f<=12;f++){let p=f/12,x=p*Math.PI;n.push(new oe(r+(s-r)*Math.sin(x)*1+(Math.sin(x)>.98,0),(p-.5)*e))}let a=[new oe(r,-e/2),new oe(s-.05,-e/2),new oe(s,-e/2+.05),new oe(s,e/2-.05),new oe(s-.05,e/2),new oe(r,e/2)],o=new Ri(a,40);o.rotateX(Math.PI/2);let l=new he(o,_e.tire);l.castShadow=!0,t.add(l);let c=new rt(r*.98,r*.98,e*.7,28);c.rotateX(Math.PI/2);let h=new he(c,_e.trim);t.add(h);let u=new he(new rt(r*.92,r*.92,.02,28).rotateX(Math.PI/2),_e.alloy);u.position.z=e*.36,t.add(u);for(let f=0;f<6;f++){let p=new he(new Xe(r*1.5,.055,.04),_e.alloy);p.rotation.z=f*Math.PI/6,p.position.z=e*.38,t.add(p)}let d=new he(new rt(.07,.07,.06,16).rotateX(Math.PI/2),_e.chrome);return d.position.z=e*.4,t.add(d),t}function Zd(i,e){_h();let t=Ca[i]||Ca[0],n=y0(e),s=new it,r=new it;s.add(r);let a=t.W,o=t.r*1.06,l=!!t.glb,c=[],h=t.front||0,u=t.rear||0;if(l)c1(r,t,e);else{let k=new he(u0(t.lower,a-.16,.08,{wx:t.wx,ar:t.ar},o),n);k.castShadow=!0,r.add(k);let V=new he(u0(t.cab,a-.24,.09),t.whiteRoof?_e.white:n);V.castShadow=!0,r.add(V);let q=(a-.24)/2+.092;t.win.forEach(ee=>{let Be=new pi(ee.map(Oe=>new oe(Oe[0],Oe[1]))),Fe=new _o(Be);[1,-1].forEach(Oe=>{let P=new he(Fe,_e.glass);P.position.z=Oe*q,r.add(P)})});let ne=t.cab,J=ne[0],X=ne[1],$=ne[2],G=ne[3],W=(a-.2)/2-.05,U=(ee,Be,Fe)=>[ee[0]+(Be[0]-ee[0])*Fe,ee[1]+(Be[1]-ee[1])*Fe],Y=U(J,X,.06),te=U(X,J,.05),de=X[1]-J[1],ue=-(X[0]-J[0]),Me=Math.hypot(de,ue),ot=de/Me*.065,Ce=ue/Me*.065;r.add(d0([Y[0]+ot,Y[1]+Ce,W],[te[0]+ot,te[1]+Ce,W],[te[0]+ot,te[1]+Ce,-W],[Y[0]+ot,Y[1]+Ce,-W],_e.glass));let We=U($,G,.1),je=U(G,$,.25),re=-(G[1]-$[1]),me=G[0]-$[0],ge=Math.hypot(re,me),Ie=-re/ge*.065,be=-me/ge*.065;r.add(d0([We[0]+Ie,We[1]+be,-W],[je[0]+Ie,je[1]+be,-W],[je[0]+Ie,je[1]+be,W],[We[0]+Ie,We[1]+be,W],_e.glass)),h=Math.max(...t.lower.map(ee=>ee[0])),u=Math.min(...t.lower.map(ee=>ee[0]));let Qe=new he(new Xe(.22,.26,a+.04),t.chromeBelt?_e.trim:_e.black);Qe.position.set(h+.06,.6,0),Qe.castShadow=!0,r.add(Qe);let Ge=new he(new Xe(.2,.24,a+.02),_e.black);Ge.position.set(u-.05,.6,0),r.add(Ge);let mt=new he(new Xe(.04,.3,a*.5),_e.black);mt.position.set(h+.055,.92,0),r.add(mt);for(let ee=0;ee<(t.chromeBelt?5:3);ee++){let Be=new he(new Xe(.03,.035,a*.5),t.chromeBelt?_e.chrome:_e.trim);Be.position.set(h+.07,.8+ee*(t.chromeBelt?.06:.1),0),r.add(Be)}if(c=[],[1,-1].forEach(ee=>{let Be;if(t.head==="round"){Be=new he(new rt(.11,.11,.06,24).rotateZ(Math.PI/2),_e.head),Be.position.set(h+.05,.95,ee*a*.36);let j=new he(new Wn(.115,.018,8,24).rotateY(Math.PI/2),_e.chrome);j.position.copy(Be.position),j.position.x+=.02,r.add(j)}else Be=new he(new Xe(.06,.1,.34),_e.head),Be.position.set(h+.02,.98,ee*a*.33);r.add(Be),c.push(Be);let Fe=new he(new Xe(.05,.05,.1),_e.amber);Fe.position.set(h+.05,.72,ee*a*.4),r.add(Fe);let Oe=new he(new Xe(.05,.26,.12),_e.tail);Oe.position.set(u-.01,1,ee*(a/2-.1)),r.add(Oe);let P=new he(new Xe(.12,.14,.2),t.chromeBelt?_e.chrome:_e.black);P.position.set(ne[0][0]-.2,ne[0][1]+.12,ee*(a/2+.08)),r.add(P);let T=new he(new Xe(.14,.025,.02),_e.trim);T.position.set(-.05,1.18,ee*(a/2+.01)),r.add(T)}),[1,-1].forEach(ee=>{let Be=new he(new Xe(h-u-.3,.05,.03),n);Be.position.set((h+u)/2,ne[0][1]-.14,ee*(a/2+.005)),r.add(Be)}),[1,-1].forEach(ee=>{let Be=new he(new Xe(ne[0][0]-ne[3][0],.03,.02),t.chromeBelt?_e.chrome:_e.black);Be.position.set((ne[0][0]+ne[3][0])/2,ne[0][1]+.01,ee*q),r.add(Be)}),t.flare&&t.wx.forEach(ee=>[1,-1].forEach(Be=>{let Fe=new he(new Wn(t.ar+.03,.07,6,22,Math.PI),_e.black);Fe.position.set(ee,o+.02,Be*(a/2-.02)),Fe.scale.z=1.6,r.add(Fe)})),t.snorkel){let ee=new he(new rt(.05,.05,.95,12),_e.black);ee.position.set(ne[0][0]-.08,1.55,a/2+.03),ee.rotation.z=.12,r.add(ee);let Be=new he(new Xe(.18,.1,.1),_e.black);Be.position.set(ne[0][0]-.14,2.04,a/2+.03),r.add(Be)}if(t.spare){let ee=Gd(o*.95,.26);ee.rotation.y=Math.PI/2,ee.position.set(u-.2,1.05,0),r.add(ee)}if(t.bar){let ee=new he(new Wn(.4,.035,8,20,Math.PI),_e.trim);ee.rotation.y=Math.PI/2,ee.position.set(h+.2,.55,0),ee.scale.set(1,1,1.8),r.add(ee)}let ht=Math.max(...ne.map(ee=>ee[1])),ft=[Math.min(ne[1][0],ne[2][0]),Math.max(ne[1][0],ne[2][0])];if(t.rack){let ee=ft[1]-ft[0]-.3,Be=(ft[0]+ft[1])/2-.05;[1,-1].forEach(T=>{let j=new he(new Xe(ee,.05,.05),_e.trim);j.position.set(Be,ht+.18,T*(a/2-.2)),r.add(j)});for(let T=0;T<5;T++){let j=new he(new Xe(.04,.04,a-.4),_e.trim);j.position.set(Be-ee/2+T*ee/4,ht+.18,0),r.add(j)}for(let T=0;T<4;T++){let j=new he(new Xe(.05,.18,.05),_e.trim);j.position.set(Be+(T<2?-1:1)*ee*.45,ht+.09,(T%2?1:-1)*(a/2-.2)),r.add(j)}let Fe=new he(new Xe(.36,.26,.16),_e.can);Fe.position.set(Be-ee*.3,ht+.33,.45),r.add(Fe);let Oe=Fe.clone();Oe.position.z=.25,r.add(Oe);let P=new he(new Xe(.7,.22,.6),_e.canvas);P.position.set(Be+ee*.15,ht+.31,-.2),P.castShadow=!0,r.add(P)}if(t.rails&&[1,-1].forEach(ee=>{let Be=new he(new Xe(ft[1]-ft[0]-.2,.04,.05),_e.chrome);Be.position.set((ft[0]+ft[1])/2,ht+.1,ee*(a/2-.2)),r.add(Be)}),t.bed){let Fe=1.7200000000000002,Oe=1.22,P=new he(new Xe(Fe,.04,a-.2),_e.black);P.position.set((-.98+-2.7)/2,.95,0),r.add(P),[1,-1].forEach(ve=>{let Ee=new he(new Xe(Fe,.42,.05),n);Ee.position.set((-.98+-2.7)/2,Oe+.2,ve*(a/2-.03)),Ee.castShadow=!0,r.add(Ee);let se=new he(new Xe(Fe,.03,.09),_e.black);se.position.set((-.98+-2.7)/2,Oe+.42,ve*(a/2-.03)),r.add(se)});let T=new he(new Xe(.05,.42,a-.06),n);T.position.set(-2.7+.02,Oe+.2,0),r.add(T);let j=new he(new Xe(.05,.42,a-.06),n);j.position.set(-.98-.02,Oe+.2,0),r.add(j);let pe=new he(new Xe(.36,.3,.18),_e.can);pe.position.set(-1.3,1.12,.5),r.add(pe);let le=Gd(o*.95,.26);le.rotation.x=Math.PI/2,le.position.set(-2.1,1.12,-.3),r.add(le)}let B=t.wx[1]-t.wx[0]-2*t.ar-.1;[1,-1].forEach(ee=>{let Be=new he(new Xe(B,.06,.2),_e.trim);Be.position.set((t.wx[0]+t.wx[1])/2,.46,ee*(a/2+.02)),Be.castShadow=!0,r.add(Be),(t.bed?[-.12,-.9]:[-.37,-1.34]).concat([ne[0][0]-.02]).forEach(Oe=>{let P=new he(new Xe(.012,.72,.01),_e.black);P.position.set(Oe,.9,ee*(a/2-.045+.05)),r.add(P)}),t.win.forEach(Oe=>{let P=Oe.map(pe=>pe[0]),T=Oe.map(pe=>pe[1]),j=new he(new Xe(Math.max(...P)-Math.min(...P)+.06,.035,.012),_e.black);j.position.set((Math.max(...P)+Math.min(...P))/2,Math.min(...T)-.02,ee*(q+.004)),r.add(j)})}),t.wx.forEach(ee=>{let Be=new he(new rt(t.ar-.01,t.ar-.01,a-.14,20,1,!0,-Math.PI/2,Math.PI).rotateX(Math.PI/2).rotateZ(0),new fe({color:789516,roughness:1,side:Jt}));Be.position.set(ee,o+.02,0),Be.rotation.z=Math.PI/2,r.add(Be)});let Xt=new fe({map:l1(),roughness:.4}),ut=new he(new Xe(.02,.15,.5),[Xt,Xt,_e.black,_e.black,_e.black,_e.black]);ut.position.set(h+.18,.62,0),r.add(ut);let Lt=ut.clone();Lt.position.set(u-.16,.82,0),r.add(Lt)}let d=new it;d.visible=!1;let f=new Pt(9.6,5.2,72,42).rotateX(-Math.PI/2),p=f.attributes.position,x=f.attributes.uv,g=(k,V)=>Math.exp(-(k*k+V*V));for(let k=0;k<p.count;k++){let V=p.getX(k)-.4,q=p.getZ(k),ne=en(V*1.7+t.W*9,q*1.7+4,3),J=-.3+g(V/2.6,q/1)*.2+g((V-h-.15)/.55,q/1.15)*.42;for(let X of t.wx)for(let $ of[-1,1])J+=g((V-X-.1)/.85,(q-$*(a/2+.16))/.5)*.56;for(let X of[-1,1])J+=g((V-t.wx[0]+1.75)/.95,(q-X*(a/2+.02))/.55)*.78-g((V-t.wx[0]+.62)/.4,(q-X*(a/2-.15))/.3)*.34;p.setXYZ(k,V,J*(.72+ne*.62)-(J>0?0:.06),q),x.setXY(k,V/1900,q/1900)}{let k=new Float32Array(p.count*4);for(let V=0;V<p.count;V++)k.set([1,1,1,Tt(-.16,.1,p.getY(V))*Tt(2.6,2.1,Math.abs(p.getZ(V)))],V*4);f.setAttribute("color",new Ft(k,4))}f.computeVertexNormals();let m=new he(f,h1());m.receiveShadow=m.castShadow=!0,d.add(m);let b=new it,v=u1();b.visible=!1,[-1,1].forEach(k=>{let V=new he(new Xe(1.9,.05,.42),v);V.position.set(t.wx[0]+1.2,.1,k*(a/2+.02)),V.rotation.z=.07,V.castShadow=!0,b.add(V)});let y=new fe({color:8016432,roughness:.8}),S=new it,M=new he(new rt(.025,.028,1.25,8),y),_=new he(new rt(.022,.022,.24,8).rotateX(Math.PI/2),y),E=new he(new Xe(.05,.42,.3),_e.trim);M.position.y=.85,_.position.y=1.48,E.position.y=.12,S.add(M,_,E),S.children.forEach(k=>{k.castShadow=!0}),S.position.set(t.wx[0]-.3,.05,a/2+1.05),S.rotation.set(.22,.4,-.16),b.add(S),d.add(b);let L=new sn({map:JM(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});t.wx.forEach((k,V)=>[1,-1].forEach(q=>{let ne=new he(new Pt(V?1.6:2.6,1.1).rotateX(-Math.PI/2),L);ne.position.set(k-(V?0:.5),.02,q*(a/2-.12)),ne.name="dig",d.add(ne)})),s.add(d);let C=new he(new lr(new Ai([new I(h+.2,.62,0),new I(h+4,.55,0),new I(h+8.5,.62,0)]),24,.05,6),new fe({color:15901467,roughness:.7})),R=new he(new Wn(.38,.14,8,20),_e.tire);R.position.set(h+8.7,.5,0),R.rotation.x=Math.PI/2-.3;let N=new it;N.add(C,R),N.visible=!1,s.add(N);let H=[];l||t.wx.forEach(k=>[1,-1].forEach(V=>{let q=Gd(o,.3);q.position.set(k,o,V*(a/2-.12)),V<0&&(q.rotation.y=Math.PI),s.add(q),H.push(q)}));let D=new he(new Pt(5.2,2.4).rotateX(-Math.PI/2),new sn({map:d1(),transparent:!0,depthWrite:!1,opacity:.55}));D.position.y=.03,D.renderOrder=1,s.add(D);{ph||(ph=new hr().load("enjad-cars/ao.png"),ph.colorSpace=lt,h0=new sn({map:ph,transparent:!0,opacity:.8,depthWrite:!1,color:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));let k=new he(new Pt(a*1.9,(h-u)*1.16),h0);k.rotation.x=-Math.PI/2,k.rotation.z=Math.PI/2,k.position.y=.04,k.renderOrder=3,s.add(k)}return s.userData={body:r,wheels:H,heads:c,M:t,front:h,rear:u,mounds:d,ropeG:N,berm:m,kit:b},s}var jo;function l1(){if(jo)return jo;let i=Rt(256,80,(e,t,n)=>{e.fillStyle="#f4f4f0",e.fillRect(0,0,t,n),e.strokeStyle="#222",e.lineWidth=6,e.strokeRect(3,3,t-6,n-6),e.fillStyle="#1a1a1a",e.font="900 40px Tahoma,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u0664\u0665\u0666\u0667  \u0646 \u062C \u062F",t/2,n/2+2)});return jo=new St(i),jo.colorSpace=lt,jo}var f0;function h1(){return f0||(f0=new fe({color:14196840,vertexColors:!0,transparent:!0,roughness:1,normalMap:Sa(),normalScale:new oe(.5,.5),envMapIntensity:.22}))}var Vd;function u1(){if(Vd)return Vd;let i=Rt(256,64,(t,n,s)=>{t.fillStyle="#d9641c",t.fillRect(0,0,n,s),t.fillStyle="#7c3208";for(let r=14;r<n;r+=22)for(let a=12;a<s;a+=20)t.beginPath(),t.arc(r,a,6,0,7),t.fill();t.fillStyle="rgba(205,140,80,.4)";for(let r=0;r<70;r++)t.fillRect(Math.random()*n,Math.random()*s,12,3)}),e=new St(i);return e.colorSpace=lt,Vd=new fe({map:e,roughness:.7,envMapIntensity:.3})}var Wd;function d1(){if(Wd)return Wd;let i=Rt(128,64,e=>{let t=e.createRadialGradient(64,32,4,64,32,62);t.addColorStop(0,"rgba(0,0,0,.8)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.save(),e.scale(1,.5),e.fillRect(0,0,128,128),e.restore(),e.fillStyle=t,e.fillRect(0,0,128,64)});return Wd=new St(i)}var f1=12,Kd=Ko.getLength(),p1=[-9,9,-22,22,-35,35,-48,48],m1=i=>p1[i%8]+(i>=8?4.5*(i%2?1:-1):0),v0=i=>5*Math.sin(i*18.8+.6);function M0(i,e){let t=Tt(0,.05,e)*Tt(1,.93,e);return m1(i)*(.3+.7*t)+(v0(e)+3.6*Math.sin(e*(44+i%8*5.3)+i*2.1)+1.3*Math.sin(e*(105+i%8*7)+i*4.3))*t}function gh(i,e,t){e=Math.min(1,Math.max(0,e));let n=Ko.getPointAt(e),s=Ko.getTangentAt(e),r=M0(i,e)+(t||0);return{x:n.x-s.z*r,z:n.z+s.x*r}}var xh=new Map;for(let i=0;i<8;i++)for(let e=0;e<=420;e++){let t=gh(i,e/420),n=Math.floor(t.x/10)+","+Math.floor(t.z/10);xh.has(n)||xh.set(n,[]),xh.get(n).push(t)}function g1(i,e){let t=Math.floor(i/10),n=Math.floor(e/10),s=99;for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)(xh.get(t+r+","+(n+a))||[]).forEach(o=>{s=Math.min(s,Math.hypot(o.x-i,o.z-e))});return s}var A=null;function $d(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t&&t.appendChild(n),n}function x1(){let i=Rt(256,128,(t,n,s)=>{[.16,.84].forEach(a=>{let o=a*n,l=t.createLinearGradient(o-38,0,o+38,0);[[0,"rgba(255,220,170,0)"],[.2,"rgba(255,220,170,.42)"],[.34,"rgba(120,66,34,.42)"],[.5,"rgba(120,66,34,.5)"],[.66,"rgba(120,66,34,.42)"],[.8,"rgba(255,220,170,.42)"],[1,"rgba(255,220,170,0)"]].forEach(c=>l.addColorStop(c[0],c[1])),t.fillStyle=l,t.fillRect(o-38,0,76,s),t.fillStyle="rgba(80,42,20,.16)";for(let c=3;c<s;c+=9)t.fillRect(o-11,c,22,4)}),t.globalCompositeOperation="destination-in";let r=t.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.35,"#000"),r.addColorStop(.65,"#000"),r.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=r,t.fillRect(0,0,n,s)}),e=new St(i);return e.colorSpace=lt,e.anisotropy=8,e}function b1(i){let n=new Pt(1900,1900,360,360);n.rotateX(-Math.PI/2);{let G=n.attributes.position,W=n.attributes.uv,U=(Y,te)=>Y*(te+(1-te)*Y*Y*Y*Y);for(let Y=0;Y<G.count;Y++){let te=U(G.getX(Y)/1900*2,.5)*1900/2,de=U(G.getZ(Y)/1900*2,.36)*1900/2;G.setX(Y,te),G.setZ(Y,de),W.setXY(Y,te/1900,de/1900)}}let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Pe(12874812),o=new Pe(14917468),l=new Pe(10245161),c=new Pe;for(let G=0;G<s.count;G++){let W=s.getX(G),U=s.getZ(G);s.setY(G,jd(W,U))}{Ar=new Float64Array(361),wa=new Float64Array(361),wr=new Float32Array(361*361);for(let W=0;W<361;W++)Ar[W]=s.getX(W),wa[W]=s.getZ(W*361);for(let W=0;W<361*361;W++)wr[W]=s.getY(W)}n.computeVertexNormals();let h=n.attributes.normal;for(let G=0;G<s.count;G++){let W=s.getX(G),U=s.getZ(G),Y=s.getY(G),te=h.getY(G);c.copy(a).lerp(o,Tt(-2,14,Y)*.7).lerp(l,Tt(.985,.9,te)*.55);let de=.93+en(W*.05,U*.05,2)*.14;c.multiplyScalar(de),r[G*3]=c.r,r[G*3+1]=c.g,r[G*3+2]=c.b}n.setAttribute("color",new Ft(r,3));let u=Sa(),d=new he(n,new fe({vertexColors:!0,roughness:.97,metalness:0,normalMap:u,normalScale:new oe(.85,.85),envMapIntensity:.45})),f={uT:{value:0},uWind:{value:1},uGl:{value:1}};oh(d.material,f),d.receiveShadow=!0,d.castShadow=!0,i.add(d);let p=new fe({color:11893066,roughness:1,envMapIntensity:.25}),x=(G,W)=>{let U=new cr(G,W);return U.deleteAttribute("normal"),U.deleteAttribute("uv"),sd(U)};for(let G=0;G<16;G++){let W=G/16*Math.PI*2+Ne(G,3)*.3,U=820+Ne(G,7)*160,Y=40+Ne(G,9)*90,te=x(1,12),de=te.attributes.position;for(let Me=0;Me<de.count;Me++){let ot=de.getX(Me),Ce=de.getY(Me),We=de.getZ(Me),je=.75+en(ot*2+G,We*2,4)*.6;de.setXYZ(Me,ot*je,Math.max(-.2,Ce)*je*(.6+Ne(G,1)*.5),We*je)}te.computeVertexNormals();let ue=new he(te,p);ue.scale.set(Y*(1.4+Ne(G,4)),Y,Y),ue.position.set(Math.cos(W)*U,Bt(Math.cos(W)*U*.9,Math.sin(W)*U*.9)-6,Math.sin(W)*U),i.add(ue)}let g=new Ke,m=new un,b=new I,v=new I(0,1,0),y=(G,W,U,Y)=>{let te=new Vn(G,W,U),de=0;return Y((ue,Me,ot,Ce,We,je,re)=>de>=U?!1:(b.set(Ce,We,je),m.setFromAxisAngle(v,re),g.compose(S.set(ue,Me,ot),m,b),te.setMatrixAt(de++,g),!0)),te.count=de,te.castShadow=te.receiveShadow=!0,te.frustumCulled=!1,i.add(te),te},S=new I,M=(G,W,U)=>g1(G,W)>U&&Math.hypot(G-Gs.x,W-Gs.z)>36&&Math.hypot(G-Vs.x,W-Vs.z)>40,_=[];for(let G=0;G<16;G++){let W=new In(.045,.7+Ne(G,1)*.6,3);W.translate(0,.4,0),W.rotateZ((Ne(G,2)-.5)*1.5),W.rotateY(G*2.4),W.translate((Ne(G,3)-.5)*.35,0,(Ne(G,4)-.5)*.35),_.push(W)}y(Tn(_),new fe({color:10129228,roughness:1}),700,G=>{for(let W=0;W<5e3;W++){let U=W%2,Y=Math.floor(Ne(W,21)*tn),te=(U?6.5+Ne(W,22)*34:0)*(Ne(W,23)>.5?1:-1),de=U?ln[Y].x-En[Y].z*te:(Ne(W,11)-.5)*1300,ue=U?ln[Y].z+En[Y].x*te:(Ne(W,12)-.5)*1300;if(!M(de,ue,1.8))continue;let Me=.45+Ne(W,13)*.6;if(!G(de,Bt(de,ue)-.04,ue,Me,Me,Me,Ne(W,14)*6))break}});let E=[],L=[];[[0,0,0],[.5,.7,.5],[-.55,.5,2.6]].forEach(([G,W,U],Y)=>{let te=new rt(.07,.17,3.1,6);te.translate(0,1.5,0),te.rotateZ(Y?.42:.08),te.rotateY(U),E.push(te)}),[[0,3.3,0,2.3],[1.5,3,.9,1.6],[-1.4,3.05,-.7,1.7],[.3,3.7,-1,1.4]].forEach(([G,W,U,Y],te)=>{let de=new cr(1,2),ue=de.attributes.position;for(let Me=0;Me<ue.count;Me++){let ot=ue.getX(Me),Ce=ue.getY(Me),We=ue.getZ(Me),je=.82+en(ot*3+te*5,We*3+Ce*2,3)*.42;ue.setXYZ(Me,ot*je*Y+G,Ce*je*Y*.26+W,We*je*Y+U)}de.computeVertexNormals(),L.push(de)});let C=[];for(let G=0;C.length<80&&G<3e3;G++){let W=G%3,U=Math.floor(Ne(G,31)*tn),Y=(24+Ne(G,32)*50)*(Ne(G,33)>.5?1:-1),te=W?ln[U].x-En[U].z*Y:(Ne(G,34)-.5)*900,de=W?ln[U].z+En[U].x*Y:(Ne(G,35)-.5)*900;M(te,de,6.5)&&!C.some(ue=>Math.hypot(ue[0]-te,ue[1]-de)<14)&&C.push([te,de,.85+Ne(G,36)*.8,Ne(G,37)*6])}let R=G=>C.forEach(([W,U,Y,te])=>G(W,Bt(W,U)-.1,U,Y,Y,Y,te));y(Tn(E),new fe({color:5914672,roughness:1}),80,R),y(Tn(L),new fe({color:6713658,roughness:1,flatShading:!0}),80,R);let N=[];for(let G=0;G<46;G++){let W=new In(.035,.55+Ne(G,71)*.5,3),U=Ne(G,72)*1.25;W.translate(0,.3,0),W.rotateZ(U),W.rotateY(G*2.4),N.push(W)}y(Tn(N),new fe({color:8223298,roughness:1}),420,G=>{for(let W=0;W<2600;W++){let U=Math.floor(Ne(W,73)*tn),Y=(Ne(W,74)-.5)*190,te=ln[U].x-En[U].z*Y,de=ln[U].z+En[U].x*Y;if(!M(te,de,2.6))continue;let ue=.8+Ne(W,75)*1.3;if(!G(te,Bt(te,de)-.05,de,ue,ue*.85,ue,Ne(W,76)*6))break}});let H=x(1,4),D=H.attributes.position;for(let G=0;G<D.count;G++){let W=D.getX(G),U=D.getY(G),Y=D.getZ(G),te=.7+en(W*1.7+4,Y*1.7+U*1.3,4)*.7;D.setXYZ(G,W*te,U*te*.7,Y*te)}H.computeVertexNormals();let k=new fe({color:10252106,roughness:1,envMapIntensity:.3});y(H,k,260,G=>{for(let W=0;W<1500;W++){let U=Math.floor(W/5),Y=Math.floor(Ne(U,51)*tn),te=(13+Ne(U,52)*45)*(Ne(U,53)>.5?1:-1),de=ln[Y].x-En[Y].z*te+(Ne(W,54)-.5)*5,ue=ln[Y].z+En[Y].x*te+(Ne(W,55)-.5)*5;if(!M(de,ue,4.5))continue;let Me=.25+Math.pow(Ne(W,56),3)*1.7;if(!G(de,Bt(de,ue)+Me*.1,ue,Me*1.3,Me,Me,Ne(W,57)*6))break}});let V=new Pt(70,70,48,48);V.rotateX(-Math.PI/2);let q=V.attributes.position;for(let G=0;G<q.count;G++){let W=q.getX(G)+Gs.x,U=q.getZ(G)+Gs.z;q.setY(G,Bt(W,U)+.06),q.setX(G,W),q.setZ(G,U)}V.computeVertexNormals();let ne=new he(V,new fe({map:YM(),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-3}));ne.receiveShadow=!0,i.add(ne);let J=[];for(let G=0;G<tn;G+=9)for(let W=-110;W<=110;W+=11){let U=ln[G].x-En[G].z*W+(Ne(G,W)-.5)*8,Y=ln[G].z+En[G].x*W,te=Bt(U,Y);te-(Bt(U+yt[0]*7,Y+yt[1]*7)+Bt(U-yt[0]*7,Y-yt[1]*7))/2>1.5&&J.push(new I(U,te,Y))}let X=2600,$=new Vn(new Pt(2.2,2.1).rotateX(-Math.PI/2).rotateY(Math.PI/2),new fe({map:x1(),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5}),X);return $.count=0,$.receiveShadow=!0,$.frustumCulled=!1,$.userData.n=0,i.add($),{terrain:d,SU:f,crests:J,trk:$}}function _1(i,e,t){let n=new it;i.add(n);let s=new fe({color:5979428,roughness:.95}),r=new fe({color:9067056,roughness:.9}),a=new fe({color:16765562,emissive:16754746,emissiveIntensity:1.4}),o=t?new fe({map:Bs("\u061F","#1b1a4b",256,256,150),roughness:.8}):r,l=(c,h,u,d,f)=>{let p=new he(c,h);return p.position.set(u,d,f),p.castShadow=p.receiveShadow=!0,p};for(let c=50;c<e;c+=50){let h=Math.round(c/e*tn),u=ln[h],d=En[h],f=v0(h/tn),p=u.x-d.z*f,x=u.z+d.x*f,g=new it;g.position.set(p,Bt(p,x),x),g.lookAt(p-d.x*20,g.position.y,x-d.z*20),[-1.5,1.5].forEach(y=>g.add(l(new rt(.08,.1,3.5,8),s,y,1.75,0)));let m=new fe({color:11579568,map:Bs(A0(c)+" \u0643\u0644\u0645","#b5331d",512,256,120),roughness:.8});g.add(l(new Xe(3.2,1.6,.08),[s,s,s,s,m,m],0,2.7,0));let b=l(new Xe(1,1,1),o,.75,.5,1.1),v=l(new Xe(.75,.6,.7),r,-.45,.3,1);b.rotation.y=.3,v.rotation.y=-.4,g.add(b,v,l(new rt(.13,.16,.36,8),a,-.45,.78,1)),n.add(g)}return n}var qd;function Qd(){if(qd)return qd;let i=new St(Rt(512,256,(e,t,n)=>{e.fillStyle="#8c1f24",e.fillRect(0,0,t,n);for(let s=0;s<4;s++)Hi(e,0,14+s*64,t,34,s%2?"#8c1f24":"#f4e6cf")}));return i.colorSpace=lt,i.anisotropy=8,qd={wool:new fe({color:2761504,roughness:1,side:Ot}),wood:new fe({color:7031338,roughness:.9}),lampM:new fe({color:16765562,emissive:16754746,emissiveIntensity:1.6}),ropeM:new fe({color:14272936,roughness:1}),rug:new fe({map:i,roughness:1})}}function Yd(i){let e=Qd(),t=new it,n=new fe({map:Vo(Math.round(i/3)),roughness:1,side:Ot}),s=new fe({map:Vo(2),roughness:1,side:Ot}),r=Math.round(i/4.6),a=(c,h,u,d,f,p)=>{let x=new he(c,h);return x.position.set(u,d,f),x.castShadow=!!p,t.add(x),x},o=new Pt(i+.8,7.4,i*2,14),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c)/3.7,d=Math.abs(Math.cos(h/i*Math.PI*r));l.setZ(c,2.35+(1-Math.pow(Math.abs(u),1.4))*(1+d*.55)-.12*Math.abs(u))}o.computeVertexNormals(),o.rotateX(-Math.PI/2),a(o,e.wool,0,0,0,1).receiveShadow=!0,a(new Pt(i,2.4),n,0,1.2,-3.4,1),[-1,1].forEach(c=>a(new Pt(6.8,2.4).rotateY(Math.PI/2),s,c*i/2,1.2,0,1));for(let c=0;c<=r;c++){let h=-i/2+c*i/r;a(new rt(.06,.07,2.4,6),e.wood,h,1.2,3.5,1),a(new rt(.018,.018,4,4),e.ropeM,h,1.15,5).rotation.x=-.94,c<r&&a(new rt(.12,.15,.32,8),e.lampM,h+i/r/2,2.1,2.6)}a(new Pt(i-1,5.4).rotateX(-Math.PI/2),e.rug,0,.06,0).receiveShadow=!0;for(let c=0;c<r*2;c++)a(new Xe(1.5,.45,.7),new fe({color:c%2?1776203:13124395,roughness:1}),-i/2+(c+.5)*i/r/2,.3,-2.6);return t}function E0(){let i=new it,e=[];for(let n=0;n<5;n++){let s=new he(new rt(.08,.1,1.3,6),new fe({color:3810322}));s.rotation.z=Math.PI/2,s.rotation.y=n*Math.PI/5,s.position.y=.1,i.add(s)}for(let n=0;n<3;n++){let s=new he(new In(.28-n*.06,.9-n*.2,8),new sn({color:[16742938,16756768,16769674][n],transparent:!0,opacity:.9,blending:as,depthWrite:!1}));s.position.y=.5,i.add(s),e.push(s)}let t=new si(16747050,0,30,1.6);return t.position.y=1.4,i.add(t),{fire:i,flames:e,light:t}}function y1(i){let e=Qd(),t=new fe({color:5909512,emissive:16748324,emissiveIntensity:1.5});i.fog=new $a(1644340,22,95),S0(i).visible=!0;let n=T0(i);n.s.visible=n.moon.visible=!0,n.moon.position.set(-3e3,620,-300),n.moon.scale.set(420,420,1);let s=new Pt(190,190,150,150).rotateX(-Math.PI/2),r=s.attributes.position;for(let x=0;x<r.count;x++){let g=r.getX(x),m=r.getZ(x),b=Math.hypot(g,m),v=g*.6+m*.8,y=v*.035+en(g*.02+4,m*.02,3)*2.4,S=y-Math.floor(y),M=S<.7?Tt(0,.7,S):1-Tt(.7,1,S);r.setY(x,Tt(17,46,b)*(M*7+1.5)+en(g*.3,m*.3,2)*.22*Tt(4,7,b)-.1)}s.computeVertexNormals();let a=s.attributes.uv;for(let x=0;x<a.count;x++)a.setXY(x,a.getX(x)*22,a.getY(x)*22);let o=Sa().clone();o.wrapS=o.wrapT=on,o.repeat.set(1,1),o.needsUpdate=!0;let l=new he(s,new fe({color:6964527,roughness:1,normalMap:o,normalScale:new oe(.8,.8),envMapIntensity:.1}));l.receiveShadow=!0,i.add(l);let c=new St(Rt(1024,1024,(x,g)=>{let m=g/2;x.translate(m,m);let b=(y,S)=>{x.beginPath(),x.arc(0,0,y*m,0,7),x.fillStyle=S,x.fill()},v=(y,S,M,_)=>{x.fillStyle=_;for(let E=0;E<M;E++){x.save(),x.rotate(E/M*Math.PI*2);let L=Math.PI*y*m/M;x.beginPath(),x.moveTo(-L,-y*m),x.lineTo(L,-y*m),x.lineTo(0,-(y+S)*m),x.fill(),x.restore()}};b(1,"#f4e6cf"),v(.945,.05,72,"#1b1a4b"),b(.95,"#8c1f24"),v(.87,.055,60,"#f4e6cf"),b(.872,"#1b1a4b"),b(.85,"#f2a93b"),b(.835,"#8c1f24"),v(.66,.11,40,"#f4e6cf"),v(.66,.07,40,"#1b1a4b"),b(.662,"#f4e6cf"),b(.645,"#c8432b"),b(.6,"#7a1a20"),v(.42,.1,28,"#f2a93b"),b(.422,"#1b1a4b"),b(.4,"#7a1a20")}));c.colorSpace=lt,c.anisotropy=8;let h=new he(new rt(4.3,4.35,.1,72),[new fe({color:16049871,roughness:1}),new fe({map:c,roughness:1,envMapIntensity:.25}),e.wool]);h.position.y=.07,h.receiveShadow=!0,i.add(h);let u=Yd(16);u.position.set(-13.5,0,-6.5),u.rotation.y=1.02;let d=Yd(11);d.position.set(-4,0,-19),d.rotation.y=.35,i.add(u,d);let f=(x,g,m,b,v)=>{let y=new si(16752714,b,v,1.7);return y.position.set(x,g,m),i.add(y),y};f(-12.4,2.4,-5.8,34,17),f(-4,2.4,-17.6,26,15);let p=E0();return p.fire.position.set(-8.2,0,3.4),p.light.intensity=30,i.add(p.fire),[.05,1.15,2.2,3.1,4.15,5.2].forEach(x=>{let g=Math.cos(x)*5,m=Math.sin(x)*5,b=new he(new rt(.11,.14,.3,10),t);b.position.set(g,.24,m);let v=new he(new In(.15,.13,10),e.wood);v.position.set(g,.46,m),i.add(b,v)}),p}function v1(i){let e=new it,t=Xd,n=Ra[tn],s=En[tn];e.position.set(t.x+s.x*22,n,t.z+s.z*22),e.rotation.y=Math.atan2(-s.z,s.x);let{wood:r,lampM:a}=Qd(),o=(m,b,v,y)=>{let S=Yd(m);S.position.set(b,0,v),S.rotation.y=y,e.add(S)};o(16,-3,-15,0),o(11,14,-8,-1.1),o(11,13,10,-2.1),[-7.4,7.4].forEach(m=>{let b=new he(new rt(.16,.22,7.4,10),r);b.position.set(-14,3.7,m),b.castShadow=!0,e.add(b);let v=new he(new rt(.22,.28,.6,8),a);v.position.set(-14,4.6,m*.93),e.add(v)});let l=new fe({color:11053224,map:Bs("\u0646\u0642\u0637\u0629 \u0627\u0644\u0646\u062C\u0627\u0629","#b5331d",1536,192,112),roughness:.8}),c=new he(new Xe(.16,1.9,14.8),[l,l,r,r,r,r]);c.position.set(-14,6.3,0),c.castShadow=!0,e.add(c);let h=new he(new rt(.08,.1,11,10),_e.chrome);h.position.set(4,5.5,-10),e.add(h);let u=new Pt(3.2,2,16,8);u.translate(1.6,0,0);let d=new he(u,new fe({color:13124395,roughness:.8,side:Ot}));d.position.set(4.08,9.8,-10),d.castShadow=!0,e.add(d);let{fire:f,flames:p,light:x}=E0();f.position.set(2,0,-3),e.add(f);let g=new fe({color:9071166,roughness:.9});return[[-2,-6],[-3,-5.6],[-2.4,-6.4]].forEach((m,b)=>{let v=new he(new Xe(1,.7,.8),g);v.position.set(m[0],.35+(b===2?.7:0),m[1]),v.rotation.y=b*.4,v.castShadow=!0,e.add(v)}),i.add(e),{flag:d,flames:p,fireLight:x,grp:e}}function ms(i,e,t,n,s){let r=e||900,a=new Et,o=new Float32Array(r*3),l=new Float32Array(r);a.setAttribute("position",new Ft(o,3)),a.setAttribute("alpha",new Ft(l,1));let c=new Ln({transparent:!0,depthWrite:!1,uniforms:{map:{value:Xm()},color:{value:new Pe(n||14263146)},scale:{value:t||150},op:{value:s||.75}},vertexShader:"attribute float alpha;varying float va;uniform float scale;void main(){va=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=scale*(.35+ (1.-alpha)*.9)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform sampler2D map;uniform vec3 color;uniform float op;varying float va;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(color,t.a*va*op);}"}),h=new Ps(a,c);h.frustumCulled=!1,i.add(h);let u=[];for(let f=0;f<r;f++)u.push({x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,max:1});let d=0;return{emit(f,p,x,g,m,b,v,y,S){for(let M=0;M<y;M++){let _=u[d=(d+1)%r];_.x=f,_.y=p,_.z=x,_.vx=g+(Math.random()-.5)*v,_.vy=m+Math.random()*v*.6,_.vz=b+(Math.random()-.5)*v,_.life=_.max=S*(.6+Math.random()*.6)}},step(f){for(let p=0;p<r;p++){let x=u[p];x.life>0?(x.life-=f,x.vy-=3.2*f,x.vx*=.985,x.vz*=.985,x.x+=x.vx*f,x.y+=x.vy*f,x.z+=x.vz*f,l[p]=Math.max(0,x.life/x.max)):l[p]=0,o[p*3]=x.x,o[p*3+1]=x.y,o[p*3+2]=x.z}a.attributes.position.needsUpdate=!0,a.attributes.alpha.needsUpdate=!0},mat:c}}function M1(i){let t=new Et,n=new Float32Array(5e3*6);for(let r=0;r<5e3;r++){let a=(Math.random()-.5)*160,o=Math.random()*70,l=(Math.random()-.5)*160;n.set([a,o,l,a-.25,o-1.3,l],r*6)}t.setAttribute("position",new Ft(n,3));let s=new ar(t,new Rs({color:13621734,transparent:!0,opacity:.45}));return s.visible=!1,s.frustumCulled=!1,i.add(s),{m:s,step(r,a){if(!s.visible)return;s.position.set(a.x,0,a.z);let o=t.attributes.position.array;for(let l=0;l<5e3;l++){let c=l*6;o[c+1]-=46*r,o[c+4]-=46*r,o[c+1]<a.y-30&&(o[c+1]+=70,o[c+4]+=70)}t.attributes.position.needsUpdate=!0}}}function S0(i){let e=new he(new Qi(4600,32,20),new Ln({side:Jt,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;void main(){float h=clamp(normalize(d).y,0.,1.);vec3 c=mix(vec3(.075,.07,.19),vec3(.035,.045,.16),smoothstep(0.,.32,h));c=mix(c,vec3(.01,.013,.06),smoothstep(.25,.9,h));c+=vec3(.12,.06,.05)*exp(-h*16.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));return e.renderOrder=-2,e.visible=!1,i.add(e),e}function E1(i){let e=new he(new Qi(4400,32,16,0,Math.PI*2,0,Math.PI/2),new Ln({side:Jt,transparent:!0,depthWrite:!1,uniforms:{c:{value:new Pe(16777215)},t:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 c;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.7;a*=.5;}return s;}void main(){vec3 e=normalize(d);vec2 p=e.xz/(e.y+.09);float f=fb(vec2(p.x*.55+t*.004,p.y*1.7)+fb(p*.8)*.9);float a=smoothstep(.46,.8,f)*smoothstep(.03,.16,e.y)*(1.-.45*smoothstep(.4,1.,e.y));gl_FragColor=vec4(c,a*.75);
#include <colorspace_fragment>
}`}));return e.renderOrder=-1,i.add(e),e}var p0;function S1(){return p0||(p0=new St(Rt(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#fff"),n.addColorStop(.5,"#444"),n.addColorStop(1,"#000"),i.fillStyle=n,i.fillRect(0,0,e,t)})))}function T0(i){let t=new Et,n=new Float32Array(2500*3);for(let a=0;a<2500;a++){let o=Math.random(),l=Math.random()*.48+.02,c=o*Math.PI*2,h=Math.acos(1-l);n.set([Math.sin(h)*Math.cos(c)*4e3,Math.cos(h)*4e3,Math.sin(h)*Math.sin(c)*4e3],a*3)}t.setAttribute("position",new Ft(n,3));let s=new Ps(t,new Cs({color:16777215,size:2.8,sizeAttenuation:!1,transparent:!0,opacity:.9,fog:!1}));s.visible=!1,i.add(s);let r=new to(new ta({map:(()=>{let a=Rt(256,256,o=>{let l=o.createRadialGradient(128,128,30,128,128,128);l.addColorStop(0,"rgba(255,250,230,1)"),l.addColorStop(.28,"rgba(255,248,225,1)"),l.addColorStop(.32,"rgba(200,215,255,.35)"),l.addColorStop(1,"rgba(120,140,220,0)"),o.fillStyle=l,o.fillRect(0,0,256,256),o.fillStyle="rgba(200,195,175,.5)",[[110,110,9],[150,135,6],[125,150,5]].forEach(c=>{o.beginPath(),o.arc(c[0],c[1],c[2],0,7),o.fill()})});return new St(a)})(),fog:!1,depthWrite:!1}));return r.scale.set(520,520,1),r.position.set(-1500,1300,-2400),r.visible=!1,i.add(r),{s,moon:r}}function T1(i){if(A)return A.host!==i&&(i.appendChild(A.renderer.domElement),i.appendChild(A.labels),A.host=i),A.paused=!1,A;let e=new _r({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),e.outputColorSpace=lt,e.toneMapping=Ds,e.toneMappingExposure=.62,e.shadowMap.enabled=!0,e.shadowMap.type=la,i.appendChild(e.domElement);let t=$d("div","nj3l",i),n=new Zn,s=new Qt(48,1,.3,6e3);_h();let r=new ls;r.scale.setScalar(5e3),n.add(r);let a=r.material.uniforms;a.turbidity.value=6,a.rayleigh.value=1.6,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.86;let o=new ss(13624319,12618325,.75);n.add(o);let l=new Li(16773334,3.2);l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:600}),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,n.add(l),n.add(l.target),n.fog=new nr(15324338,.0014);let c=b1(n),h=v1(n);n.traverse(C=>{C.isMesh&&C!==c.terrain&&[].concat(C.material).forEach(R=>{R.isMeshStandardMaterial&&R!==_e.chrome&&(R.envMapIntensity=.3)})});let u=ms(n,1400,230,15118972,.85),d=ms(n,1300,1250,15716258,.5),f=M1(n),p=T0(n),x=S0(n),g=[13124395,15903035,16049871,2062957].map(C=>ms(n,160,260,C,1)),m=new cs(e),b=new Zn;b.environment=m.fromScene(new Bo,.04).texture,b.environmentIntensity=.5;let v=y1(b),y=new Ii(16773340,150,40,.42,.8,1.6);y.position.set(4,11,6),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),b.add(y),y.target.position.set(0,0,0),b.add(y.target);let S=new Ii(16753226,70,40,.6,.7,1.6);S.position.set(-7,6,-6),b.add(S);let M=new Ii(9417983,30,40,.7,.8,1.6);M.position.set(-3,5,8),b.add(M),b.add(new ss(5924016,3810328,.9));let _=new it;_.position.y=.12,b.add(_),A={host:i,renderer:e,labels:t,scene:n,camera:s,sky:r,su:a,hemi:o,sun:l,world:c,camp:h,parts:u,dust:d,rain:f,stars:p,dome:x,clouds:E1(n),conf:g,spin:ms(n,900,1500,15252870,.2),stormT:0,near:[],nearT:0,pmrem:m,gscene:b,gfire:v,turn:_,cars:[],state:null,env:"",camPos:new I(300,120,380),camLook:new I(0,0,0),t:0,last:performance.now(),signGoal:0,signs:null,gcar:null,gkey:"",moving:-1,moveUntil:0,flash:0,paused:!1};let E=new ResizeObserver(()=>m0());E.observe(i),A.ro=E,m0(),w0("day");let L=()=>{if(A.raf=requestAnimationFrame(L),A.paused||document.hidden){A.last=performance.now();return}let C=performance.now(),R=Math.min(.1,(C-A.last)/1e3);A.last=C,A.t+=R,L1(R),I1(R)};return L(),A}function m0(){if(!A)return;let i=A.host.clientWidth||innerWidth,e=A.host.clientHeight||innerHeight;A.renderer.setSize(i,e,!1),A.renderer.domElement.style.width="100%",A.renderer.domElement.style.height="100%",A.camera.clearViewOffset(),A.camera.aspect=i/e,A.camera.updateProjectionMatrix()}function w0(i){if(A.env===i)return;A.env=i;let{su:e,sun:t,hemi:n,scene:s,renderer:r,sky:a,stars:o}=A,l=32,c=210,h=i.indexOf("day")===0?+(i.charAt(3)||2):-1;if(h>=0&&(i="day"),i==="day"){l=21,e.turbidity.value=1.6,e.rayleigh.value=2.1,e.mieCoefficient.value=.003,t.color.set(16765594),t.intensity=2.5,n.color.set(10273778),n.groundColor.set(10116917),n.intensity=.4,s.fog.color.set(14465420),s.fog.density=9e-4,r.toneMappingExposure=.62,a.visible=!0;let x=[[8,128,2.6,2.6,16762778,2.4,12170470,.6,15316373,.0012],[36,165,1.4,1.9,16771528,2.35,10273778,.45,14468772,8e-4],null,[6,246,4.5,3,16754793,2.6,11115224,.65,14716770,.0013]][h];x&&(l=x[0],c=x[1],e.turbidity.value=x[2],e.rayleigh.value=x[3],t.color.set(x[4]),t.intensity=x[5],n.color.set(x[6]),n.intensity=x[7],s.fog.color.set(x[8]),s.fog.density=x[9])}A.clouds.visible=i==="day",i==="day"&&A.clouds.material.uniforms.c.value.set([16763302,16777215,16773852,16752504][h]),i==="rain"&&(l=25,e.turbidity.value=20,e.rayleigh.value=.2,e.mieCoefficient.value=.05,t.color.set(14081252),t.intensity=1.15,n.color.set(11845836),n.groundColor.set(7232072),n.intensity=.8,s.fog.color.set(9344927),s.fog.density=.0045,r.toneMappingExposure=.45,a.visible=!0),i==="night"&&(l=34,c=40,t.color.set(11847423),t.intensity=2.3,n.color.set(8163286),n.groundColor.set(3816016),n.intensity=1.25,s.fog.color.set(2039872),s.fog.density=.0016,r.toneMappingExposure=1,a.visible=!1);let u=Fi.degToRad(90-l),d=Fi.degToRad(c),f=new I().setFromSphericalCoords(1,u,d);e.sunPosition.value.copy(f),A.sunDir=f.clone(),s.background=null,A.dome.visible=i==="night",o.s.visible=o.moon.visible=i==="night",A.rain.m.visible=i==="rain";let p=new Zn;if(i==="night")p.background=new Pe(2897510);else if(i==="rain")p.background=new Pe(6120813);else{let x=new ls;x.scale.setScalar(1e3),Object.keys(e).forEach(g=>{x.material.uniforms[g]&&(x.material.uniforms[g].value=e[g].value)}),p.add(x)}A.envTex&&A.envTex.dispose(),A.envTex=A.pmrem.fromScene(p,0).texture,s.environment=A.envTex,A.fogB=s.fog.density,A.fogC=s.fog.color.clone(),A.world.SU.uGl.value=i==="day"?.38:i==="night"?.35:0,A.world.SU.uWind.value=i==="rain"?.15:i==="night"?.5:1,A.world.terrain.material.normalScale.setScalar(h===0||h===3?.5:.85),A.camp.fireLight.intensity=i==="night"?26:0,A.world.terrain.material.envMapIntensity=i==="rain"||i==="night"?.3:.22,Object.keys(_e).forEach(x=>{(x.startsWith("p")||x==="glass")&&(_e[x].envMapIntensity=i==="night"?1.2:1.1)}),_e.tail.emissiveIntensity=i==="night"?2.2:.35}function w1(i,e,t){let n=Math.min(.9985,Math.max(.0015,e)),s=gh(i,n-.0015,t),r=gh(i,n+.0015,t),a=gh(i,e,t);return{x:a.x,z:a.z,yaw:Math.atan2(-(r.z-s.z),r.x-s.x)}}function g0(i,e,t,n,s){let r=i.userData.M,a=Math.cos(n),o=-Math.sin(n),l=-o,c=a,h=r.W/2,u=(r.wx[1]-r.wx[0])/2,d=Bt(e+a*u,t+o*u),f=Bt(e-a*u,t-o*u),p=Bt(e+l*h,t+c*h),x=Bt(e-l*h,t-c*h);i.position.set(e,Math.max((d+f+p+x)/4,Bt(e,t)-.14)-(s||0),t),i.rotation.set(Math.atan2(x-p,r.W)*.9,n,Math.atan2(d-f,u*2),"YZX")}function A1(){let i=A.state,e=i.teams;for(;A.cars.length>e.length;){let t=A.cars.pop();A.scene.remove(t.obj),t.spot&&A.scene.remove(t.spot,t.spot.target),t.lab.remove(),t.pop&&t.pop.d.remove()}e.forEach((t,n)=>{let s=A.cars[n],r=t.model+"|"+t.paint;if(!s||s.key!==r){s&&(A.scene.remove(s.obj),s.spot&&A.scene.remove(s.spot,s.spot.target),s.lab.remove(),s.pop&&s.pop.d.remove());let o=Zd(t.model,t.paint);A.scene.add(o),s=A.cars[n]={obj:o,key:r,df:t.frac,tf:t.frac,lane:0,lab:$d("div","nj3lab",A.labels),lost:t.lost||0,spin:0,sink:t.stuck?.38:0,exitAnim:0,heave:0,off:0,tow:-1,held:0,ex:t.ex||0,stk:t.stuck,steer:0,wasStuck:!!t.stuck,slot:n,fxn:t.fx&&t.fx.n||0,v:0,air:0}}let a=o=>{let l=A.cars[A.moving];if(A.moving!==n&&l&&l.exitAnim>1&&A.t<A.moveUntil)return;let c=A.moving===n?A.moveUntil:0;A.moving=n,A.moveUntil=Math.max(c,A.t+o)};if((t.ex||0)>s.ex&&t.stuck?(s.heave=3,a(4.2),Wt("dig")):(t.lost||0)>s.lost&&t.stuck&&(s.spin=2.6,a(3.5)),s.lost=t.lost||0,t.stuck==="rope"&&s.stk==="sand"&&Wt("rope"),s.ex=t.ex||0,s.stk=t.stuck,s.wasStuck&&!t.stuck&&(s.exitAnim=bh,s.spin=bh-1,s.sink0=s.sink,s.tow=t.fx&&t.fx.k==="free"&&t.fx.n!==s.fxn&&t.fx.by!==n&&A.cars[t.fx.by]?t.fx.by:-1,a(bh+2.2),Wt(s.tow>=0?"tow":"free")),s.wasStuck=!!t.stuck,t.frac>s.tf+1e-6){let o=(t.frac-s.df)*Kd;s.d0=s.df,s.vm=Math.min(55,Math.max(12,o/7)),a(Math.max(4,3.5+o/s.vm*1.5))}t.fx&&t.fx.n!==s.fxn&&(s.fxq=t.fx,a(6)),s.fxn=t.fx&&t.fx.n||0,s.tf=t.frac,s.lab.innerHTML='<b style="--c:'+t.col+'">'+R1(t.name)+"</b><span>"+(t.out?"\u{1F4A7} \u062E\u0627\u0631\u062C":t.stuck==="sand"?"\u{1F3DC}\uFE0F \u0645\u063A\u0631\u0632\u0629":t.stuck==="rope"?"\u{1FAA2} \u0645\u063A\u0631\u0632\u0629":A0(Math.round(t.km))+" \u0643\u0645")+"</span>",s.lab.classList.toggle("cur",i.focus===n),s.lab.classList.toggle("out",!!t.out)})}function R1(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function A0(i){return String(i).replace(/\d/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[e])}var C1=new Pe(13209429),bh=5.6,Rr=1.8,P1=new I(1,1,1),x0=new I,b0=new Ke,Hn=new I,KT=new I;function I1(i){A.t<4||(A.fa=(A.fa||.02)*.97+i*.03,A.fq=A.fq||0,A.fw=(A.fw||0)+i,!(A.fa<.042||A.fw<4||A.fq>2)&&(A.fw=0,A.fq++,A.fq===3?A.sun.castShadow=!1:A.renderer.setPixelRatio(Math.min(A.renderer.getPixelRatio(),A.fq===1?1:.75))))}function L1(i){let e=A.state;if(!e){A.renderer.render(A.scene,A.camera);return}try{let a=0;if(A.camera){let o=Math.hypot(A.camera.position.x-Xd.x,A.camera.position.z-Xd.z);a=Math.max(0,1-o/90)}Um(i,{env:e.night?"night":e.rain?"rain":"day",moving:A.t<A.moveUntil&&e.mode==="race",storm:e.mode==="garage"?0:Math.min(1,A.stormT/2),spinning:A.cars.some(o=>o.spin>0)&&e.mode!=="garage",eng:e.teams[A.t<A.moveUntil&&A.moving>=0?A.moving:e.focus]?e.teams[A.t<A.moveUntil&&A.moving>=0?A.moving:e.focus].model:0,mode:e.mode,t:A.t,title:e.mode==="title",campNear:e.mode==="garage"?0:a})}catch{}if(e.mode==="garage")return k1(i);let t=e.night,n=e.teams;if(A.cars.forEach((a,o)=>{let l=n[o];if(!l)return;let c=a.exitAnim>Rr;a.held=Math.max(0,a.held-i);let h=!c&&a.held<=0&&a.df<a.tf-1e-5;if(h){let R=Math.sin(a.rz||0),N=(a.tf-a.df)*Kd,H=Math.min((a.vm||16)*Math.min(1.3,Math.max(.6,1-R*.95)),3+N*.9);a.v+=(H-a.v)*Math.min(1,i*2.2),a.df=Math.min(a.tf,a.df+i*Math.max(2,a.v)/Kd)}else a.v=0;!h&&!c&&a.df>a.tf&&(a.df=a.tf<.001||a.df-a.tf>.12?a.tf:Math.max(a.tf,a.df-i*.03));let u=c?1-(a.exitAnim-Rr)/(bh-Rr):0,d=l.stuck&&!h?Math.min(.66,.36+(l.lost||0)*.05)*(1-(l.stuck==="rope"?(l.ex||0)/5*.5:0)):c?(a.sink0||.4)*(1-u*.55):0;a.sink+=(d-a.sink)*Math.min(1,i*(l.stuck?1:1.6));let f,p,x;if(a.df<=5e-4&&(l.stuck||c||a.tf<=5e-4)){let R=o,N=R*2.39996,H=7+Math.sqrt(R)*6.5;f=Gs.x+Math.cos(N)*H*.9,p=Gs.z+Math.sin(N)*H,x=Math.atan2(-(ln[4].z-p),ln[4].x-f)+Math.sin(R*1.7)*.35,a.pit={x:f,z:p,yaw:x}}else{let R=a.tf-(a.d0||0);h&&l.cut&&e.fork&&R>.002?a.cut=Math.sin(Math.PI*Math.min(1,Math.max(0,(a.df-a.d0)/R)))*f1*(o%2?1:-1):a.cut=(a.cut||0)*Math.exp(-i*2);let N=e.mode==="end"&&e.win===o?Tt(.93,1,a.df):0,H=w1(o,a.df,(a.cut||0)-N*M0(o,a.df));if(f=H.x,p=H.z,x=H.yaw,!c&&a.exitAnim>0&&a.from){let k=Math.min(1,1-a.exitAnim/Rr),V=k*k*(3-2*k);f=a.from.x+(f-a.from.x)*V,p=a.from.z+(p-a.from.z)*V;let q=Math.atan2(Math.sin(x-a.from.yaw),Math.cos(x-a.from.yaw));x=a.from.yaw+q*V,a.off=0}else a.exitAnim<=0&&(a.pit=null);let D=e.mode==="end"&&e.win===o&&!h&&a.df>=.999;if(a.fin=D?Math.min(1,(a.fin||0)+i*.3):0,a.fin>0){let k=a.fin*(2-a.fin)*17,V=En[tn];f+=V.x*k,p+=V.z*k}}let g=0;if(c){let R=Math.max(0,(u-.82)/.18);g=Math.sin(u*26)*(.18+u*.5)*(1-R),a.off=g+R*R*3.4}else if(a.heave>0){a.heave-=i;let R=1-Math.max(0,a.heave)/3;g=Math.sin(R*15.7)*.34*Math.sin(R*Math.PI),a.off=g,a.spin=Math.max(a.spin,.1)}else(l.stuck||h)&&(a.off*=Math.exp(-i*3));a.off&&(f+=Math.cos(x)*a.off,p-=Math.sin(x)*a.off),c&&(a.from={x:f,z:p,yaw:x}),a.exitAnim=Math.max(0,a.exitAnim-i),g0(a.obj,f,p,x,a.sink);{let R=a.obj,N=R.position.y,H=h&&a.sink<.05;if(H&&a.y!=null)if(a.vy-=30*i,a.y+=a.vy*i,a.y<=N){if(a.air>.22){a.land=1;for(let k=0;k<14;k++)A.dust.emit(f+(Math.random()-.5)*3,N+.3,p+(Math.random()-.5)*3,0,1.2,0,4,1,2)}a.air=0,a.vy=Math.min(5,Math.max(-14,(N-a.gy)/Math.max(.004,i))),a.y=N}else a.y-N>.16?a.air+=i:a.air=0;else a.y=N,a.vy=0,a.air=0;a.gy=N,R.position.y=a.y;let D=a.rz==null||!(H||h)&&!a.soft?1:1-Math.exp(-i*(a.air>.06?1.6:10));a.soft=h||a.soft&&Math.abs(R.rotation.z-a.rz)>.01,a.rx=D===1?R.rotation.x:a.rx+(R.rotation.x-a.rx)*D,a.rz=D===1?R.rotation.z:a.rz+(R.rotation.z-a.rz)*D,R.rotation.x=a.rx,R.rotation.z=a.rz,a.land=Math.max(0,(a.land||0)-i*3)}if(a.obj.userData.mounds.visible=a.sink>.05,a.obj.userData.mounds.position.set(-a.off,a.sink*.95,0),a.sink>.02&&(a.obj.rotation.z+=a.sink*.2+g*.07+(c?u*u*.1:0),a.obj.rotation.x+=a.sink*.11*(o%2?1:-1)),a.obj.userData.mounds.children.forEach(R=>{R.name==="dig"&&(R.visible=a.sink>.24)}),a.obj.userData.berm.scale.set(1,Math.max(.01,a.sink/.5),1),a.obj.userData.kit.visible=l.stuck==="rope"||c&&a.tow<0,a.obj.userData.ropeG.visible=l.stuck==="rope"||c,a.obj.userData.ropeG.children[1].visible=!(c&&a.tow>=0),a.obj.userData.ropeG.visible){let R=a.obj.userData.front+8.7,N=Bt(f+Math.cos(x)*R,p-Math.sin(x)*R)-a.obj.position.y;a.obj.userData.ropeG.rotation.z=Math.atan2(N+.1,R)-a.obj.rotation.z}let m=a.obj.userData,b=h||a.exitAnim>0&&!c||a.fin>0&&a.fin<1,v=a.spin>0,y=b?14:v?26:0;m.wheels.forEach((R,N)=>{R.children.forEach(H=>{}),R.rotation.z-=y*i*(N%2?-1:1)*(R.rotation.y?-1:1)});let S=m.body.userData.gw;if(S){let R=a.pyaw==null?0:Math.atan2(Math.sin(x-a.pyaw),Math.cos(x-a.pyaw))/Math.max(.001,i),N=b?Math.max(-.38,Math.min(.38,R*.5)):v||c?Math.sin(A.t*2.6)*.3:a.steer;a.steer+=(N-a.steer)*Math.min(1,i*5),S.forEach(H=>{H.sp.rotation.z-=y*i,H.front&&(H.st.rotation.y=a.steer)})}a.pyaw=x,h?a.last9=1:a.last9&&(a.last9=0,A.moving===o&&!a.fxq&&(A.moveUntil=Math.min(A.moveUntil,A.t+1.4)));let M=Math.cos(x),_=-Math.sin(x),E=m.M.wx[0];if(!b||a.air>.05)a.tp=null;else if(!a.tp)a.tp={x:f,z:p};else{let R=A.world.trk,N=Math.hypot(f-a.tp.x,p-a.tp.z),H=Math.min(6,Math.floor(N/1.05)),D=-_*.75,k=M*.75;for(let V=1;V<=H;V++){let q=V*1.05/N,ne=a.tp.x+(f-a.tp.x)*q,J=a.tp.z+(p-a.tp.z)*q;x0.set(ne,Math.max((Bt(ne+D,J+k)+Bt(ne-D,J-k))/2,Bt(ne,J))+.06,J),b0.compose(x0,a.obj.quaternion,P1),R.setMatrixAt(R.userData.n++%R.instanceMatrix.count,b0)}if(H){let V=H*1.05/N;a.tp={x:a.tp.x+(f-a.tp.x)*V,z:a.tp.z+(p-a.tp.z)*V},R.count=Math.min(R.userData.n,R.instanceMatrix.count),R.instanceMatrix.needsUpdate=!0}}if(m.body.position.y=(b?Math.sin(A.t*18+o)*.02+Math.sin(A.t*5.3+o)*.025:0)+(v?Math.sin(A.t*40)*.03:0)-Math.sin((a.land||0)*Math.PI)*.13,m.body.rotation.x=v?Math.sin(A.t*31)*.015:b?Math.sin(A.t*3.7+o)*.018:0,m.body.rotation.z=b?Math.sin(A.t*4.6+o*2)*.014:0,v){a.spin-=i;for(let R=-1;R<=1;R+=2){let N=f+M*E+_*R*.9,H=p+_*E-M*R*.9,D=a.obj.position.y+.25;A.parts.emit(N,D,H,-M*7.5,5.2,-_*7.5,3.4,4,1.3),A.dust.emit(N-M*1.2,D+.4,H-_*1.2,-M*1.6,1.1,-_*1.6,1.4,1,3.2)}}if(b&&a.air<.05){let R=Math.max(0,Math.sin(a.rz||0));for(a.em=(a.em||0)+i*(110+R*170),a.ed=(a.ed||0)+i*(t?14:52);a.em>1;){a.em--;let N=Math.random()<.5?-1:1,H=Math.random()<.7?E:m.M.wx[1];A.parts.emit(f+M*H+_*N*.85,a.obj.position.y+.15,p+_*H-M*N*.85,-M*(3+R*5)+_*N*1.6,1.8+R*3,-_*(3+R*5)-M*N*1.6,2,1,.9)}for(;a.ed>1;)a.ed--,A.dust.emit(f+M*(m.rear-.5)+(Math.random()-.5)*1.4,a.obj.position.y+.5,p+_*(m.rear-.5)+(Math.random()-.5)*1.4,M*a.v*.4+yt[0]*1.4,1.9,_*a.v*.4+yt[1]*1.4,2,1,2.2)}let L=t&&l.lamp&&!l.out;if(L&&!a.spot&&(a.spot=new Ii(16773576,140,70,.42,.55,1.3),a.spot.castShadow=!1,A.scene.add(a.spot,a.spot.target),a.cone=new he(new In(4.5,22,24,1,!0),new sn({color:16774082,transparent:!0,opacity:.16,map:S1(),blending:as,depthWrite:!1,side:Ot})),a.cone.geometry.translate(0,-11,0),a.cone.geometry.rotateZ(Math.PI/2),a.obj.add(a.cone),a.cone.position.set(m.front,.95,0)),a.spot&&(a.spot.visible=a.cone.visible=L,L&&(a.spot.position.set(f+M*(m.front+.2),a.obj.position.y+1,p+_*(m.front+.2)),a.spot.target.position.set(f+M*30,a.obj.position.y-1,p+_*30))),m.heads.forEach(R=>{R.material=L?U1():_e.head}),a.obj.visible=!0,a.fxq&&!h){let R=a.fxq;a.fxq=null,a.pop&&a.pop.d.remove();let N=$d("div","nj3fx",A.labels);N.textContent=R.i,a.pop={d:N,t:0};let H=a.obj.position.y;R.k==="storm"&&(A.stormT=6),R.k==="dune"||R.k==="storm"?A.dust.emit(f,H+1,p,0,2,0,R.k==="storm"?16:8,70,3):A.conf[1].emit(f,H+2,p,0,3,0,6,45,1.6);try{Wt({storm:"storm",dune:"stuck",well:"well",gold:"gold",fuel:"barrel"}[R.k]||"tick")}catch{}}if(a.pop){a.pop.t+=i,Hn.set(f,a.obj.position.y+4.6+a.pop.t*.7,p).project(A.camera);let R=a.pop.t,N=Hn.z<1;a.pop.d.style.opacity=N?Math.max(0,Math.min(1,3-R)):0,a.pop.d.style.transform="translate(-50%,-100%) translate("+((Hn.x*.5+.5)*A.host.clientWidth).toFixed(1)+"px,"+((-Hn.y*.5+.5)*A.host.clientHeight).toFixed(1)+"px) scale("+Math.min(1,.3+R*3).toFixed(2)+")",R>3&&(a.pop.d.remove(),a.pop=null)}Hn.set(f,a.obj.position.y+3.4,p).project(A.camera);let C=Hn.z<1&&Math.abs(Hn.x)<1.15&&Math.abs(Hn.y)<(e.focus===o?1.6:1.15);if(a.lab.style.display=C?"":"none",C){a.lab.style.transform="translate(-50%,-100%) translate("+((Hn.x*.5+.5)*A.host.clientWidth).toFixed(1)+"px,"+Math.max(e.focus===o&&!Er(A.host.clientWidth,A.host.clientHeight)?A.host.clientWidth<861?214:186:0,(-Hn.y*.5+.5)*A.host.clientHeight).toFixed(1)+"px)";let R=A.camera.position.distanceTo(a.obj.position);a.lab.style.opacity=R>260?0:R>140?.55:1}}),A.cars.forEach(a=>{if(a.tow<0)return;let o=A.cars[a.tow];if(!o||a.exitAnim<=Rr||!a.from){a.tow=-1;return}let l=a.from,c=9.6,h=l.x+Math.cos(l.yaw)*c,u=l.z-Math.sin(l.yaw)*c;g0(o.obj,h,u,l.yaw,.06),o.held=.3,o.lab.style.display="none",o.obj.userData.mounds.visible=!1;let d=o.obj.userData.body.userData.gw;d&&d.forEach(f=>{f.sp.rotation.z-=i*7}),Math.random()<i*30&&A.parts.emit(h-Math.cos(l.yaw)*1.6,o.obj.position.y+.3,u+Math.sin(l.yaw)*1.6,-Math.cos(l.yaw)*4,2.6,Math.sin(l.yaw)*4,2,3,1.1)}),A.world.SU.uT.value=A.t,A.nearT-=i,A.nearT<0){A.nearT=.5;let a=A.camera.position;A.near=A.world.crests.filter(o=>(o.x-a.x)**2+(o.z-a.z)**2<24e3).slice(0,40)}e.mode!=="garage"&&!e.rain&&A.near.forEach(a=>{Math.random()<i*5&&A.spin.emit(a.x+(Math.random()-.5)*7,a.y+.2,a.z+(Math.random()-.5)*7,yt[0]*7,1.7,yt[1]*7,1.5,1,2.2)}),A.stormT=Math.max(0,A.stormT-i);let s=Math.min(1,A.stormT/1.6)*Math.min(1,(6-A.stormT)/1.2);if(A.fogB&&(A.scene.fog.density=A.fogB+.034*s,A.scene.fog.color.copy(A.fogC).lerp(C1,s*(e.night?.3:.85))),s>.05){let a=A.camLook;for(let o=0;o<5;o++)A.spin.emit(a.x-yt[0]*18+(Math.random()-.5)*30,a.y+Math.random()*7,a.z-yt[1]*18+(Math.random()-.5)*30,yt[0]*22,1.5,yt[1]*22,3,1,1.8)}A.spin.step(i);let r=A.camp.flag.geometry.attributes.position;A.flag0||(A.flag0=r.array.slice());for(let a=0;a<r.count;a++){let o=A.flag0[a*3];r.setZ(a,Math.sin(o*2.4-A.t*6)*.22*(o/3.2)+Math.sin(A.flag0[a*3+1]*3+A.t*4)*.05*(o/3.2))}if(r.needsUpdate=!0,A.camp.flag.geometry.computeVertexNormals(),A.camp.flames.forEach((a,o)=>{a.scale.set(1+Math.sin(A.t*13+o)*.12,1+Math.sin(A.t*9+o*2)*.25,1+Math.cos(A.t*11+o)*.12),a.visible=t}),t&&(A.camp.fireLight.intensity=22+Math.sin(A.t*17)*4+Math.sin(A.t*7.3)*3),e.mode==="end"&&e.win>=0&&A.cars[e.win]&&A.cars[e.win].fin>.5&&Math.random()<i*7){let a=A.cars[e.win].obj.position;A.conf[Math.random()*4|0].emit(a.x+(Math.random()-.5)*9,a.y+6,a.z+(Math.random()-.5)*9,0,3,0,6,25,2.4)}A.parts.step(i),A.dust.step(i),A.conf.forEach(a=>a.step(i)),A.dome.position.copy(A.camera.position),A.clouds.position.copy(A.camera.position),A.clouds.material.uniforms.t.value=A.t,B1(i),A.rain.step(i,A.camera.position),A.sun.target.position.copy(A.camLook),A.sun.position.copy(A.camLook).addScaledVector(A.sunDir,250),A.renderer.render(A.scene,A.camera)}function D1(i){if(!A)return!1;if(i=!!i,i===!!A.free)return i;let e=A.renderer.domElement;if(i){let t=new I().subVectors(A.camPos,A.camLook),n=Math.max(6,t.length());A.free={t:A.camLook.clone(),yaw:Math.atan2(t.x,t.z),pit:Math.asin(Math.min(.98,Math.max(.06,t.y/n))),dist:Math.min(n,400),p:new Map,pd:0,keys:{}},e.style.touchAction="none",e.style.cursor="grab",A.fcB||(A.fcB=1,N1(e))}else A.free=null,e.style.touchAction="",e.style.cursor="";return i}function Aa(i,e,t){let n=i.dist*.0017,s=Math.sin(i.yaw),r=Math.cos(i.yaw);i.t.x+=(-r*e-s*t)*n,i.t.z+=(s*e-r*t)*n}function N1(i){let e=()=>A&&A.free;i.addEventListener("pointerdown",s=>{let r=e();if(r){try{i.setPointerCapture(s.pointerId)}catch{}r.p.set(s.pointerId,{x:s.clientX,y:s.clientY,b:s.button,sh:s.shiftKey||s.ctrlKey||s.metaKey}),r.pd=0,i.style.cursor="grabbing"}}),i.addEventListener("pointermove",s=>{let r=e();if(!r||!r.p.has(s.pointerId))return;let a=r.p.get(s.pointerId),o=s.clientX-a.x,l=s.clientY-a.y;if(a.x=s.clientX,a.y=s.clientY,r.p.size>=2){let c=[...r.p.values()],h=Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y);r.pd>0&&h>0&&(r.dist=Math.min(700,Math.max(3,r.dist*r.pd/h))),r.pd=h,Aa(r,o/2,l/2)}else a.b===2||a.b===1||a.sh?Aa(r,o,l):(r.yaw-=o*.006,r.pit=Math.min(1.45,Math.max(.04,r.pit+l*.005)))});let t=s=>{let r=e();r&&(r.p.delete(s.pointerId),r.pd=0,r.p.size||(i.style.cursor="grab"))};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("wheel",s=>{let r=e();r&&(s.preventDefault(),r.dist=Math.min(700,Math.max(3,r.dist*Math.exp(s.deltaY*.0012))))},{passive:!1}),i.addEventListener("contextmenu",s=>{e()&&s.preventDefault()});let n={ArrowUp:"f",w:"f",W:"f",\u0635:"f",ArrowDown:"b",s:"b",S:"b",\u0633:"b",ArrowLeft:"l",a:"l",A:"l",\u0634:"l",ArrowRight:"r",d:"r",D:"r",\u064A:"r",q:"o",Q:"o","-":"o",e:"i",E:"i","+":"i","=":"i"};addEventListener("keydown",s=>{let r=e(),a=s.target;!r||!n[s.key]||a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)||(r.keys[n[s.key]]=1,s.key.indexOf("Arrow")===0&&s.preventDefault())}),addEventListener("keyup",s=>{let r=e();r&&n[s.key]&&(r.keys[n[s.key]]=0)}),addEventListener("blur",()=>{let s=e();s&&(s.keys={})})}function F1(i){let e=A.free,t=e.keys,n=e.dist*.9*i;t.f&&Aa(e,0,-n/(e.dist*.0017)),t.b&&Aa(e,0,n/(e.dist*.0017)),t.l&&Aa(e,-n/(e.dist*.0017),0),t.r&&Aa(e,n/(e.dist*.0017),0),t.o&&(e.dist=Math.min(700,e.dist*Math.exp(i*1.3))),t.i&&(e.dist=Math.max(3,e.dist*Math.exp(-i*1.3))),e.t.x=Math.max(-4e3,Math.min(4e3,e.t.x)),e.t.z=Math.max(-4e3,Math.min(4e3,e.t.z)),e.t.y+=(Bt(e.t.x,e.t.z)+1-e.t.y)*Math.min(1,i*6);let s=Math.cos(e.pit)*e.dist,r=new I(e.t.x+Math.sin(e.yaw)*s,e.t.y+Math.sin(e.pit)*e.dist,e.t.z+Math.cos(e.yaw)*s),a=Bt(r.x,r.z)+1.2;r.y<a&&(r.y=a);let o=1-Math.exp(-i*12);A.camPos.lerp(r,o),A.camLook.lerp(e.t,o);{let l=Bt(A.camPos.x,A.camPos.z)+1.3;A.camPos.y<l&&(A.camPos.y=l)}A.camera.position.copy(A.camPos),A.camera.lookAt(A.camLook)}var _0;function U1(){return _0||(_0=new fe({color:16777215,emissive:16774348,emissiveIntensity:3.2}))}function O1(i,e,t,n){if(i.ca!=null&&Math.hypot(i.cx-e.x,i.cz-e.z)<1)return i.ca;let s=1e9;return[2.3,-2.3,2.75,-2.75,1.8,-1.8,1.2,-1.2,.7,-.7].forEach((r,a)=>{let o=t+r,l=Math.cos(o),c=-Math.sin(o),h=a*.22,u=Math.max(e.y+2.9,Bt(e.x+l*n,e.z+c*n)+1.7);for(let d=.2;d<1;d+=.13)h+=Math.max(0,Bt(e.x+l*n*d,e.z+c*n*d)+.7-(e.y+1+(u-e.y-1)*d))*3;h+=Math.max(0,u-e.y-3.4)+Math.max(0,e.y-1.5-Bt(e.x+l*n,e.z+c*n))*.5,h<s&&(s=h,i.ca=o)}),i.cx=e.x,i.cz=e.z,i.ca}function B1(i){let e=A.state,t=e.mode;if(A.free&&t!=="title"){F1(i);return}let n,s,r=l=>A.cars[l]&&A.cars[l].obj.position,a=A.t*.06;if(t==="title"){let l=En[tn],c=Math.sin(a*1.4)*.5+.35,h=A.camera.aspect<.8?62:44;s=new I(Vs.x,Ra[tn]+3.5,Vs.z),n=new I(Vs.x+(-l.x*Math.cos(c)-l.z*Math.sin(c))*h,s.y+7,Vs.z+(-l.z*Math.cos(c)+l.x*Math.sin(c))*h);let u=Bt(n.x,n.z)+3;n.y<u&&(n.y=u);let d=A.host.clientWidth,f=A.host.clientHeight;Er(d,f)?A.camera.setViewOffset(d,f,d*.27,0,d,f):d>860?A.camera.setViewOffset(d,f,d*.2,0,d,f):A.camera.clearViewOffset()}else{let l=e.mode==="end"&&e.win>=0?e.win:A.t<A.moveUntil&&A.moving>=0?A.moving:e.focus,c=r(l);if(c){let h=A.cars[l],u=h.obj.rotation.y,d=A.t<A.moveUntil&&A.moving===l;if(s=new I(c.x,c.y+1.2,c.z),e.mode==="end"&&h.fin>0){let p=En[tn],x=.5+Math.sin(A.t*.22)*.28,g=A.camera.aspect<.8?15:11.5;s.y+=A.camera.aspect<.8?-2:1.1,n=new I(c.x+(p.x*Math.cos(x)-p.z*Math.sin(x))*g,c.y+3.1,c.z+(p.z*Math.cos(x)+p.x*Math.sin(x))*g)}else if(d&&(h.exitAnim>Rr||h.heave>0||h.spin>0&&e.teams[l]&&e.teams[l].stuck)){let p=h.exitAnim>Rr&&h.tow>=0,x=u+(p?A.camera.aspect<.8?2.72:1.35:2.45)-A.t%6*.02,g=(p?13.5:8.4)*(A.camera.aspect<.8?1.55:1);p&&(s.x+=Math.cos(u)*4,s.z-=Math.sin(u)*4),s.y-=.5,n=new I(s.x+Math.cos(x)*g,c.y+(p?A.camera.aspect<.8?5:3:2.3),s.z-Math.sin(x)*g)}else if(d||e.mode==="end"&&h.v>1){let p=A.camera.aspect<.8?1.25:1,x=u+Math.PI+Math.sin(A.t*.5)*.55-.35;n=new I(c.x+Math.cos(x)*9*p,c.y+3*p,c.z-Math.sin(x)*9*p)}else{let p=A.camera.aspect<.8?12.6:9.2,x=O1(h,c,u,p)+Math.sin(A.t*.15)*.22;n=new I(c.x+Math.cos(x)*p,c.y+2.9,c.z-Math.sin(x)*p)}let f=Bt(n.x,n.z)+1.7;n.y<f&&(n.y=f);for(let p=.3;p<.95;p+=.16){let x=Bt(s.x+(n.x-s.x)*p,s.z+(n.z-s.z)*p)+.7,g=s.y+(n.y-s.y)*p;g<x&&(n.y+=(x-g)/p)}}else{let h=ln[0];s=new I(h.x,Ra[0],h.z),n=s.clone().add(new I(40,30,40))}}let o=A.snap?1:1-Math.exp(-i*(t==="title"?.6:A.t<A.moveUntil?4.6:1.9));A.snap&&(A.snap=0,A.camLook.copy(s));{let l=t==="race"?A.t<A.moveUntil&&A.moving>=0?A.moving:e.focus:e.win>=0&&A.cars[e.win]&&!A.cars[e.win].fin?e.win:-1,c=l>=0&&r(l);c&&A.fpI===l&&A.fp&&(Hn.subVectors(c,A.fp),Hn.length()<12&&(Hn.multiplyScalar(.93),A.camPos.add(Hn),A.camLook.add(Hn))),A.fpI=l,A.fp=c?(A.fp||new I).copy(c):null}{let l=A.camPos.distanceTo(n);t==="race"&&l>70&&A.camPos.lerp(n,1-45/l)}A.camPos.lerp(n,o),A.camLook.lerp(s,1-Math.exp(-i*(A.t<A.moveUntil?6:2.8)));{let l=Bt(A.camPos.x,A.camPos.z)+1.3;A.camPos.y<l&&(A.camPos.y=l)}if(A.camera.position.copy(A.camPos),A.camera.lookAt(A.camLook),t!=="title"){let l=A.host.clientWidth,c=A.host.clientHeight;Er(l,c)?A.camera.setViewOffset(l,c,l*.22,0,l,c):t==="race"?A.camera.setViewOffset(l,c,l>860?l*.05:0,c*(l>860?.1:.07),l,c):A.camera.view&&A.camera.view.enabled&&A.camera.clearViewOffset()}}function k1(i){let e=A.state,t=e.garage,n=t.model+"|"+t.paint;if(A.gkey!==n){A.gkey=n,A.turn.clear();let l=Zd(t.model,t.paint);l.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),A.turn.add(l),A.gcar=l,A.flash=1}A.turn.rotation.y+=i*.35,A.labels.innerHTML="";let s=.62+Math.sin(A.t*.2)*.06,r=A.host.clientWidth,a=A.host.clientHeight,o=r/a<.8?14.5:9.4;A.camera.position.set(Math.cos(s)*o,o*.245,Math.sin(s)*o),A.camera.lookAt(0,.9,0),Er(r,a)?A.camera.setViewOffset(r,a,r*.22,0,r,a):r>860?A.camera.setViewOffset(r,a,r*.2,a*.04,r,a):A.camera.setViewOffset(r,a,0,a*.2,r,a),A.gfire.flames.forEach((l,c)=>{l.scale.set(1+Math.sin(A.t*9+c*2)*.15,1+Math.sin(A.t*13+c)*.22,1)}),A.gfire.light.intensity=30+Math.sin(A.t*17)*4+Math.sin(A.t*7.3)*3;{let l=A.gcar&&A.gcar.userData.body.userData.gw;l&&l.forEach(c=>{c.front&&(c.st.rotation.y=.32)})}A.renderer.toneMappingExposure=1,A.renderer.render(A.gscene,A.camera)}function H1(i){if(!A)return;let e=A.state;A.state=i;try{if(e&&(e.mode==="garage"&&i.mode==="race"&&Wt("start"),e.mode!=="end"&&i.mode==="end"&&Wt("win"),i.lgn!==e.lgn&&i.log)){let s=i.log.charAt(0);s==="\u2713"?(Wt("ok"),i.log.indexOf("\u0644\u062A\u0631")>-1&&setTimeout(()=>Wt("fuel"),600)):s==="\u2717"?Wt("bad"):i.log.indexOf("\u{1F6D2}")===0?Wt("buy"):i.log.indexOf("\u{1F4B0}")===0&&Wt("deny")}}catch{}if(i.mode==="garage"){A.cars.forEach(s=>s.lab.style.display="none");return}e&&e.mode==="garage"&&(A.env=""),i.mode!=="title"&&A.camera.clearViewOffset(),e&&e.mode==="garage"&&(A.world.trk.count=A.world.trk.userData.n=0),(!e||e.mode==="garage")&&(A.snap=1);let t=i.mode==="title"||i.mode==="end"?3:i.hr==null?2:i.hr;w0(i.night?"night":i.rain?"rain":"day"+t),A.renderer.toneMappingExposure=i.night?1.25:i.rain?.95:[.62,.4,.5,.72][t];let n=i.goal+(i.sur?"s":"");A.signGoal!==n&&(A.signs&&A.scene.remove(A.signs),A.signs=_1(A.scene,i.goal,i.sur),A.signGoal=n),A1(),(!e||e.mode==="garage")&&A.cars.forEach(s=>{s.df=s.tf})}function z1(){A&&(A.paused=!0)}function G1(i,e,t,n){_h();{let o=Ca[i]||Ca[0];if(o.glb&&!(Ws[o.id]&&Ws[o.id].scene))return Jd(o),""}if(!A||!A.thumbR){let o=new _r({antialias:!0,preserveDrawingBuffer:!0,alpha:!0});o.setSize(t||360,n||220),o.outputColorSpace=lt,o.toneMapping=Ds,o.toneMappingExposure=1;let l=new Zn,c=new cs(o);l.environment=c.fromScene(new Bo,.04).texture,l.add(new ss(16777215,4473924,1.2));let h=new Li(16777215,2.2);h.position.set(3,6,5),l.add(h);let u=new Qt(30,(t||360)/(n||220),.1,100);u.position.set(7.5,2.6,8.5),u.lookAt(0,.9,0),window.__njT={tr:o,sc:l,cam:u},A&&(A.thumbR=window.__njT)}let s=A&&A.thumbR||window.__njT;s.sc.children.filter(o=>o.userData&&o.userData.M).forEach(o=>s.sc.remove(o));let r=Zd(i,e);s.sc.add(r),s.tr.render(s.sc,s.cam);let a=s.tr.domElement.toDataURL("image/png");return s.sc.remove(r),a}window.addEventListener("pointerdown",()=>{try{Ho()}catch{}},{once:!1,passive:!0});window.addEventListener("keydown",()=>{try{Ho()}catch{}},{passive:!0});window.NJ3D={freeCam:D1,freeOn:()=>!!(A&&A.free),sfx:Wt,mute:nh,muted:ih,mount:T1,setState:H1,unmount:z1,thumb:G1,models:Ca.length,preload:()=>Promise.all(Ca.filter(i=>i.glb).map(Jd))};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
