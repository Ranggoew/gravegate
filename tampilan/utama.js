var pm=0,Rh=1,mm=2;var Hr=1,gm=2,Is=3,ui=0,un=1,Bn=2,Ia=0,Oi=1,Pa=2,Ch=3,Ih=4,_m=5;var La=100,xm=101,bm=102,vm=103,ym=104,Mm=200,Sm=201,Tm=202,Am=203,Ph=204,Lh=205,wm=206,Em=207,km=208,Rm=209,Cm=210,Im=211,Pm=212,Lm=213,Dm=214,fl=0,pl=1,ml=2,ds=3,gl=4,_l=5,xl=6,bl=7,Bl=0,Nm=1,Um=2,hi=0,Dh=1,Nh=2,Uh=3,Oh=4,Fh=5,Bh=6,zh=7,vh="attached",Om="detached",Gh=300,Fi=301,ea=302,Vr=303,jr=304,dn=1e3,Un=1001,fs=1002,ut=1003,Ps=1004;var Wr=1005;var Et=1006,zl=1007;var di=1008;var mn=1009,Hh=1010,Vh=1011,Ls=1012,Gl=1013,ti=1014,en=1015,ni=1016,Hl=1017,Vl=1018,Da=1020,jh=35902,Wh=35899,Xh=1021,Kh=1022,zn=1023,oi=1026,fi=1027,jl=1028,Wl=1029,ta=1030,Xl=1031;var Kl=1033,Xr=33776,Kr=33777,qr=33778,Yr=33779,ql=35840,Yl=35841,$l=35842,Jl=35843,Zl=36196,Ql=37492,ec=37496,tc=37488,nc=37489,$r=37490,ic=37491,ac=37808,sc=37809,rc=37810,oc=37811,lc=37812,cc=37813,uc=37814,hc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,_c=37821,xc=36492,bc=36494,vc=36495,yc=36283,Mc=36284,Jr=36285,Sc=36286,Fm=2200,Bm=2201,zm=2202,Ma=2300,Sa=2301,hl=2302,yh=2303,va=2400,ya=2401,pr=2402,Tc=2500,Gm=2501,qh=0,Zr=1,Ds=2,Hm=3200;var Qr=0,Vm=1,Bi="",gt="srgb",rn="srgb-linear",mr="linear",it="srgb";var dl=7680;var jm=519,Wm=512,Xm=513,Km=514,Yh=515,qm=516,Ym=517,$h=518,Jh=519,Zh=35044,gn=35048;var Qh="300 es",On=2e3,ps=2001;function dx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fx.Float16Array=Float16Array);function px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $m(){let i=ms("canvas");return i.style.display="block",i}var Ap={},gs=null;function gr(...i){let e="THREE."+i.shift();gs?gs("log",e,...i):console.log(e,...i)}function Jm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function we(...i){i=Jm(i);let e="THREE."+i.shift();if(gs)gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Jm(i);let e="THREE."+i.shift();if(gs)gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fn(...i){let e=i.join(" ");e in Ap||(Ap[e]=!0,we(...i))}function Zm(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Qm={[fl]:fl,[ml]:xl,[gl]:gl,[ds]:_l,[pl]:pl,[xl]:ml,[bl]:bl,[_l]:ds},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wp=1234567,dr=Math.PI/180,Ta=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function ed(i,e){return(i%e+e)%e}function mx(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function gx(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function _x(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function xx(i,e=1){return e-Math.abs(ed(i,e*2)-e)}function bx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mx(i,e){return i+Math.random()*(e-i)}function Sx(i){return i*(.5-Math.random())}function Tx(i){i!==void 0&&(wp=i);let e=wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ax(i){return i*dr}function wx(i){return i*Ta}function Ex(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rx(i,e,t,n,a){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+n)/2),u=r((e+n)/2),h=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),p=r((n-e)/2);switch(a){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wc={DEG2RAD:dr,RAD2DEG:Ta,generateUUID:pi,clamp:qe,euclideanModulo:ed,mapLinear:mx,inverseLerp:gx,lerp:fr,damp:_x,pingpong:xx,smoothstep:bx,smootherstep:vx,randInt:yx,randFloat:Mx,randFloatSpread:Sx,seededRandom:Tx,degToRad:Ax,radToDeg:wx,isPowerOfTwo:Ex,ceilPowerOfTwo:kx,floorPowerOfTwo:eo,setQuaternionFromProperEuler:Rx,normalize:nd,denormalize:td},od=class od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};od.prototype.isVector2=!0;var Fe=od,_t=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let l=n[a+0],c=n[a+1],u=n[a+2],h=n[a+3],d=s[r+0],f=s[r+1],p=s[r+2],x=s[r+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let T=Math.acos(g),E=Math.sin(T);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o;let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,a,s,r){let o=n[a],l=n[a+1],c=n[a+2],u=n[a+3],h=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(a/2),h=o(s/2),d=l(n/2),f=l(a/2),p=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-a)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(r-a)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-a*o,this._w=r*u-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ld=class ld{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*n),u=2*(o*t-s*a),h=2*(s*n-r*t);return this.x=t+l*c+r*h-o*u,this.y=n+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ld.prototype.isVector3=!0;var N=ld,qu=new N,Ep=new _t,cd=class cd{constructor(e,t,n,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c)}set(e,t,n,a,s,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=a[0],g=a[3],m=a[6],T=a[1],E=a[4],A=a[7],v=a[2],S=a[5],_=a[8];return s[0]=r*x+o*T+l*v,s[3]=r*g+o*E+l*S,s[6]=r*m+o*A+l*_,s[1]=c*x+u*T+h*v,s[4]=c*g+u*E+h*S,s[7]=c*m+u*A+h*_,s[2]=d*x+f*T+p*v,s[5]=d*g+f*E+p*S,s[8]=d*m+f*A+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-n*s*u+n*o*l+a*s*c-a*r*l}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*s,f=c*s-r*l,p=t*h+n*d+a*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(a*c-u*n)*x,e[2]=(o*n-a*r)*x,e[3]=d*x,e[4]=(u*t-a*l)*x,e[5]=(a*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cd.prototype.isMatrix3=!0;var Be=cd,Yu=new Be,kp=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rp=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cx(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===it&&(a.r=Ri(a.r),a.g=Ri(a.g),a.b=Ri(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===it&&(a.r=hs(a.r),a.g=hs(a.g),a.b=hs(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Bi?mr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:kp,fromXYZ:Rp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:kp,fromXYZ:Rp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}var We=Cx();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ja,vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ja===void 0&&(Ja=ms("canvas")),Ja.width=e.width,Ja.height=e.height;let a=Ja.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ja}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Ri(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ix=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push($u(a[r].image)):s.push($u(a[r]))}else s=$u(a);n.url=s}return t||(e.images[this.uuid]=n),n}};function $u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var Px=0,Ju=new N,bt=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,a=Un,s=Et,r=di,o=zn,l=mn,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=pi(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=Gh;bt.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,A=(f+1)/2,v=(m+1)/2,S=(u+d)/4,_=(h+x)/4,b=(p+g)/4;return E>A&&E>v?E<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(E),a=S/n,s=_/n):A>v?A<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(A),n=S/a,s=b/a):v<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(v),n=_/s,a=b/s),this.set(n,a,s,t),this}let T=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(h-x)/T,this.z=(d-u)/T,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var Ye=ud,yl=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=new bt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends bt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=ut,this.minFilter=ut,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends bt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=ut,this.minFilter=ut,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fl=class Fl{constructor(e,t,n,a,s,r,o,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c,u,h,d,f,p,x,g)}set(e,t,n,a,s,r,o,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=a,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,a=1/Za.setFromMatrixColumn(e,0).length(),s=1/Za.setFromMatrixColumn(e,1).length(),r=1/Za.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*u,f=r*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*o,t[4]=-r*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*u,t[9]=x-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*u,f=r*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*l,f=r*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=r*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lx,e,Dx)}lookAt(e,t,n){let a=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Xi.crossVectors(n,bn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Xi.crossVectors(n,bn)),Xi.normalize(),No.crossVectors(bn,Xi),a[0]=Xi.x,a[4]=No.x,a[8]=bn.x,a[1]=Xi.y,a[5]=No.y,a[9]=bn.y,a[2]=Xi.z,a[6]=No.z,a[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],T=n[3],E=n[7],A=n[11],v=n[15],S=a[0],_=a[4],b=a[8],R=a[12],k=a[1],P=a[5],U=a[9],L=a[13],O=a[2],V=a[6],q=a[10],G=a[14],J=a[3],j=a[7],Z=a[11],_e=a[15];return s[0]=r*S+o*k+l*O+c*J,s[4]=r*_+o*P+l*V+c*j,s[8]=r*b+o*U+l*q+c*Z,s[12]=r*R+o*L+l*G+c*_e,s[1]=u*S+h*k+d*O+f*J,s[5]=u*_+h*P+d*V+f*j,s[9]=u*b+h*U+d*q+f*Z,s[13]=u*R+h*L+d*G+f*_e,s[2]=p*S+x*k+g*O+m*J,s[6]=p*_+x*P+g*V+m*j,s[10]=p*b+x*U+g*q+m*Z,s[14]=p*R+x*L+g*G+m*_e,s[3]=T*S+E*k+A*O+v*J,s[7]=T*_+E*P+A*V+v*j,s[11]=T*b+E*U+A*q+v*Z,s[15]=T*R+E*L+A*G+v*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],T=l*f-c*d,E=o*f-c*h,A=o*d-l*h,v=r*f-c*u,S=r*d-l*u,_=r*h-o*u;return t*(x*T-g*E+m*A)-n*(p*T-g*v+m*S)+a*(p*E-x*v+m*_)-s*(p*A-x*S+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-n*(s*u-o*l)+a*(s*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],T=t*o-n*r,E=t*l-a*r,A=t*c-s*r,v=n*l-a*o,S=n*c-s*o,_=a*c-s*l,b=u*x-h*p,R=u*g-d*p,k=u*m-f*p,P=h*g-d*x,U=h*m-f*x,L=d*m-f*g,O=T*L-E*U+A*P+v*k-S*R+_*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(o*L-l*U+c*P)*V,e[1]=(a*U-n*L-s*P)*V,e[2]=(x*_-g*S+m*v)*V,e[3]=(d*S-h*_-f*v)*V,e[4]=(l*k-r*L-c*R)*V,e[5]=(t*L-a*k+s*R)*V,e[6]=(g*A-p*_-m*E)*V,e[7]=(u*_-d*A+f*E)*V,e[8]=(r*U-o*k+c*b)*V,e[9]=(n*k-t*U-s*b)*V,e[10]=(p*S-x*A+m*T)*V,e[11]=(h*A-u*S-f*T)*V,e[12]=(o*R-r*P-l*b)*V,e[13]=(t*P-n*R+a*b)*V,e[14]=(x*E-p*v-g*T)*V,e[15]=(u*v-h*E+d*T)*V,this}scale(e){let t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+n,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,u=r+r,h=o+o,d=s*c,f=s*u,p=s*h,x=r*u,g=r*h,m=o*h,T=l*c,E=l*u,A=l*h,v=n.x,S=n.y,_=n.z;return a[0]=(1-(x+m))*v,a[1]=(f+A)*v,a[2]=(p-E)*v,a[3]=0,a[4]=(f-A)*S,a[5]=(1-(d+m))*S,a[6]=(g+T)*S,a[7]=0,a[8]=(p+E)*_,a[9]=(g-T)*_,a[10]=(1-(d+x))*_,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Za.set(a[0],a[1],a[2]).length(),o=Za.set(a[4],a[5],a[6]).length(),l=Za.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Yn.copy(this);let c=1/r,u=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,a,s,r,o=On,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-a),d=(t+e)/(t-e),f=(n+a)/(n-a),p,x;if(l)p=s/(r-s),x=r*s/(r-s);else if(o===On)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===ps)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=On,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-a),d=-(t+e)/(t-e),f=-(n+a)/(n-a),p,x;if(l)p=1/(r-s),x=r/(r-s);else if(o===On)p=-2/(r-s),x=-(r+s)/(r-s);else if(o===ps)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fl.prototype.isMatrix4=!0;var ke=Fl,Za=new N,Yn=new ke,Lx=new N(0,0,0),Dx=new N(1,1,1),Xi=new N,No=new N,bn=new N,Cp=new ke,Ip=new _t,Wt=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ip.setFromEuler(this),this.setFromQuaternion(Ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nx=0,Pp=new N,Qa=new _t,Si=new ke,Uo=new N,nr=new N,Ux=new N,Ox=new _t,Lp=new N(1,0,0),Dp=new N(0,1,0),Np=new N(0,0,1),Up={type:"added"},Fx={type:"removed"},es={type:"childadded",child:null},Zu={type:"childremoved",child:null},Qu=!0,eh=!0,At=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Wt,n=new _t,a=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ke},normalMatrix:{value:new Be}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Qu,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qa.setFromAxisAngle(e,t),this.quaternion.multiply(Qa),this}rotateOnWorldAxis(e,t){return Qa.setFromAxisAngle(e,t),this.quaternion.premultiply(Qa),this}rotateX(e){return this.rotateOnAxis(Lp,e)}rotateY(e){return this.rotateOnAxis(Dp,e)}rotateZ(e){return this.rotateOnAxis(Np,e)}translateOnAxis(e,t){return Pp.copy(e).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lp,e)}translateY(e){return this.translateOnAxis(Dp,e)}translateZ(e){return this.translateOnAxis(Np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(nr,Uo,this.up):Si.lookAt(Uo,nr,this.up),this.quaternion.setFromRotationMatrix(Si),a&&(Si.extractRotation(a.matrixWorld),Qa.setFromRotationMatrix(Si),this.quaternion.premultiply(Qa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Up),es.child=e,this.dispatchEvent(es),es.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fx),Zu.child=e,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Up),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,Ux),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=a,n;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=e}};At.DEFAULT_UP=new N(0,1,0);var yn=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ma={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=We.workingColorSpace){if(e=ed(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=th(r,s,e+1/3),this.g=th(r,s,e),this.b=th(r,s,e-1/3)}return We.colorSpaceToWorking(this,a),this}setStyle(e,t=gt){function n(s){s!==void 0&&parseFloat(s)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=eg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return We.workingToColorSpace(Zt.copy(this),e),Math.round(qe(Zt.r*255,0,255))*65536+Math.round(qe(Zt.g*255,0,255))*256+Math.round(qe(Zt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,a=Zt.g,s=Zt.b,r=Math.max(n,a,s),o=Math.min(n,a,s),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-n)/h+2;break;case s:l=(n-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=gt){We.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,a=Zt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(ma),$n.s===0&&($n.h=ma.h),ma.s===0&&(ma.h=$n.h);let n=fr($n.h,ma.h,t),a=fr($n.s,ma.s,t),s=fr($n.l,ma.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ee;Ee.NAMES=eg;var br=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new N,Ti=new N,nh=new N,Ai=new N,ts=new N,ns=new N,Op=new N,ih=new N,ah=new N,sh=new N,rh=new Ye,oh=new Ye,lh=new Ye,vr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Jn.subVectors(e,t),a.cross(Jn);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Jn.subVectors(a,t),Ti.subVectors(n,t),nh.subVectors(e,t);let r=Jn.dot(Jn),o=Jn.dot(Ti),l=Jn.dot(nh),c=Ti.dot(Ti),u=Ti.dot(nh),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(r*u-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,a,s,r,o,l){return this.getBarycoord(e,t,n,a,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,a,s,r){return rh.setScalar(0),oh.setScalar(0),lh.setScalar(0),rh.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(rh,s.x),r.addScaledVector(oh,s.y),r.addScaledVector(lh,s.z),r}static isFrontFacing(e,t,n,a){return Jn.subVectors(n,t),Ti.subVectors(e,t),Jn.cross(Ti).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Jn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,s=this.c,r,o;ts.subVectors(a,n),ns.subVectors(s,n),ih.subVectors(e,n);let l=ts.dot(ih),c=ns.dot(ih);if(l<=0&&c<=0)return t.copy(n);ah.subVectors(e,a);let u=ts.dot(ah),h=ns.dot(ah);if(u>=0&&h<=u)return t.copy(a);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(n).addScaledVector(ts,r);sh.subVectors(e,s);let f=ts.dot(sh),p=ns.dot(sh);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ns,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Op.subVectors(s,a),o=(h-u)/(h-u+(f-p)),t.copy(a).addScaledVector(Op,o);let m=1/(g+x+d);return r=x*m,o=d*m,t.copy(n).addScaledVector(ts,r).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Zn):Zn.fromBufferAttribute(s,r),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),Fo.subVectors(this.max,ir),is.subVectors(e.a,ir),as.subVectors(e.b,ir),ss.subVectors(e.c,ir),!ch(zx,is,as,ss,Fo)))return!1;Ki.subVectors(as,is),qi.subVectors(ss,as),ga.subVectors(is,ss);let t=[0,-Ki.z,Ki.y,0,-qi.z,qi.y,0,-ga.z,ga.y,Ki.z,0,-Ki.x,qi.z,0,-qi.x,ga.z,0,-ga.x,-Ki.y,Ki.x,0,-qi.y,qi.x,0,-ga.y,ga.x,0];return ch(t,is,as,ss,Fo)?(Bo.crossVectors(Ki,qi),t=[Bo.x,Bo.y,Bo.z],ch(t,is,as,ss,Fo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new N,new N,new N,new N,new N,new N,new N,new N],Zn=new N,Oo=new Sn,is=new N,as=new N,ss=new N,Ki=new N,qi=new N,ga=new N,ir=new N,Fo=new N,Bo=new N,_a=new N,zx=[1,0,0,0,1,0,0,0,1];function ch(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){_a.fromArray(i,s);let o=a.x*Math.abs(_a.x)+a.y*Math.abs(_a.y)+a.z*Math.abs(_a.z),l=e.dot(_a),c=t.dot(_a),u=n.dot(_a);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var It=new N,zo=new Fe,Gx=0,vt=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.array)}};var bs=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vs=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hx=new Sn,ar=new N,uh=new N,fn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hx.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(ar,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(uh)),this.expandByPoint(ar.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vx=0,Nn=new ke,hh=new At,rs=new N,vn=new Sn,sr=new Sn,ai=new N,Go=new N,Ho=new N,Lt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dx(e)?vs:bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return hh.lookAt(e),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let s=t[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,vn.min),Ho.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Go.addVectors(vn.min,sr.min),Ho.addVectors(vn.max,sr.max),vn.expandByPoint(Go),vn.expandByPoint(Ho)):(vn.expandByPoint(sr.min),vn.expandByPoint(sr.max))}vn.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)ai.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(ai));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ai.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(e,c),ai.add(rs)),a=Math.max(a,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;let u=new N,h=new N,d=new N,f=new Fe,p=new Fe,x=new Fe,g=new N,m=new N;function T(R,k,P){c[R]=c[k]=c[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,k),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,k),x.fromBufferAttribute(s,P),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(U),o[R].add(g),o[k].add(g),o[P].add(g),l[R].add(m),l[k].add(m),l[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,k=E.length;R<k;++R){let P=E[R],U=P.start,L=P.count;for(let O=U,V=Math.min(e.count,U+L);O<V;O+=3)T(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new N,v=new N,S=new N,_=new N;function b(R){S.fromBufferAttribute(a,R),_.copy(S);let k=o[R];A.copy(k),A.sub(S.multiplyScalar(S.dot(k))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),v.crossVectors(_,k);let U=v.dot(l[R])<0?-1:1;r.setXYZW(R,A.x,A.y,A.z,U)}for(let R=0,k=n.count;R<k;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let a=new N,s=new N,r=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);a.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)a.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new vt(d,u,h)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(a[l]=u,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var sn=new N,Ms=class i{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a,this._normalizationScale=e!==void 0?Ac(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.data.array)}},dh=new N,jx=new N,Wx=new Be,Qn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=dh.subVectors(n,t).cross(jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let a=e.delta(dh),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wx.getNormalMatrix(e),a=this.coplanarPoint(dh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xx=0,on=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Oi,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Lh,this.blendEquation=La,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new N,fh=new N,Vo=new N,jo=new N,Aa=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){fh.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(fh);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Vo),o=jo.dot(this.direction),l=-jo.dot(Vo),c=jo.lengthSq(),u=Math.abs(1-r*r),h,d,f,p;if(u>0)if(h=r*l-o,d=r*o-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(fh).addScaledVector(Vo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),a=Ei.dot(Ei)-n*n,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,a,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,x=t.y-r.y,g=t.z-r.z,m=n.x-r.x,T=n.y-r.y,E=n.z-r.z,A=Math.abs(l),v=Math.abs(c),S=Math.abs(u),_,b,R,k,P,U,L,O,V,q,G,J;if(A>=v&&A>=S?(R=l,U=h,V=p,J=m,l>=0?(_=c,b=u,k=d,P=f,L=x,O=g,q=T,G=E):(_=u,b=c,k=f,P=d,L=g,O=x,q=E,G=T)):v>=S?(R=c,U=d,V=x,J=T,c>=0?(_=u,b=l,k=f,P=h,L=g,O=p,q=E,G=m):(_=l,b=u,k=h,P=f,L=p,O=g,q=m,G=E)):(R=u,U=f,V=g,J=E,u>=0?(_=l,b=c,k=h,P=d,L=p,O=x,q=m,G=T):(_=c,b=l,k=d,P=h,L=x,O=p,q=T,G=m)),R===0)return null;let j=_/R,Z=b/R,_e=1/R,xe=k-j*U,Ze=P-Z*U,Y=L-j*V,pe=O-Z*V,ve=q-j*J,Ie=G-Z*J,me=ve*pe-Ie*Y,Ge=xe*Ie-Ze*ve,Rt=Y*Ze-pe*xe;if(a){if(me<0||Ge<0||Rt<0)return null}else if((me<0||Ge<0||Rt<0)&&(me>0||Ge>0||Rt>0))return null;let Pe=me+Ge+Rt;if(Pe===0)return null;let at=_e*(me*U+Ge*V+Rt*J);return(Pe>0?at<0:at>0)?null:this.at(at/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bp=new ke,xa=new Aa,Wo=new fn,zp=new N,Xo=new N,Ko=new N,qo=new N,Gp=new N,Hp=new N,Vp=new N,Yo=new Fe,$o=new Fe,Jo=new Fe,ph=new Ye,Zo=new Ye,jp=new N,Qo=new N,rt=class extends At{constructor(e=new Lt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Zo.setScalar(0);for(let c=0,u=r.length;c<u;c++){let h=l[c];h!==0&&(ph.fromBufferAttribute(r[c],t),o?Zo.addScaledVector(ph,h):Zo.addScaledVector(ph.sub(n),h))}n.add(Zo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),xa.copy(e.ray).recast(e.near),!(Wo.containsPoint(xa.origin)===!1&&(xa.intersectSphere(Wo,zp)===null||xa.origin.distanceToSquared(zp)>(e.far-e.near)**2))&&(Bp.copy(s).invert(),xa.copy(e.ray).applyMatrix4(Bp),!(n.boundingBox!==null&&xa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xa)))}_computeIntersections(e,t,n){let a,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=r[g.materialIndex],T=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let A=T,v=E;A<v;A+=3){let S=o.getX(A),_=o.getX(A+1),b=o.getX(A+2);a=el(this,m,e,n,c,u,h,S,_,b),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let T=o.getX(g),E=o.getX(g+1),A=o.getX(g+2);a=el(this,r,e,n,c,u,h,T,E,A),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=r[g.materialIndex],T=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let A=T,v=E;A<v;A+=3){let S=A,_=A+1,b=A+2;a=el(this,m,e,n,c,u,h,S,_,b),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let T=g,E=g+1,A=g+2;a=el(this,r,e,n,c,u,h,T,E,A),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function Kx(i,e,t,n,a,s,r,o){let l;if(e.side===un?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,e.side===ui,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:i}}function el(i,e,t,n,a,s,r,o,l,c){i.getVertexAttribute("position",o,Xo),i.getVertexAttribute("position",l,Ko),i.getVertexAttribute("position",c,qo);let u=Kx(i,e,t,n,Xo,Ko,qo,jp);if(u){let h=new N;vr.getBarycoord(jp,Xo,Ko,qo,h),a&&(i.getVertexAttribute("uv",o,Yo),i.getVertexAttribute("uv",l,$o),i.getVertexAttribute("uv",c,Jo),u.uv=new Fe().addScaledVector(Yo,h.x).addScaledVector($o,h.y).addScaledVector(Jo,h.z)),s&&(i.getVertexAttribute("uv1",o,Yo),i.getVertexAttribute("uv1",l,$o),i.getVertexAttribute("uv1",c,Jo),u.uv1=new Fe().addScaledVector(Yo,h.x).addScaledVector($o,h.y).addScaledVector(Jo,h.z)),r&&(i.getVertexAttribute("normal",o,Gp),i.getVertexAttribute("normal",l,Hp),i.getVertexAttribute("normal",c,Vp),u.normal=new N().addScaledVector(Gp,h.x).addScaledVector(Hp,h.y).addScaledVector(Vp,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};vr.getNormal(Xo,Ko,qo,d.normal),u.face=d,u.barycoord=h}return u}var rr=new Ye,Wp=new Ye,Xp=new Ye,Kp=new Ye,or=new Ye,tl=new N,mh=new fn,qp=new ke,gh=new Aa,yr=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(a),e.ray.intersectsSphere(mh)!==!1&&(qp.copy(a).invert(),gh.copy(e.ray).applyMatrix4(qp),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(or.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,or),n.x=or.x,n.y=or.y,n.z=or.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,a=t.count;n<a;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Om?this.bindMatrixInverse.copy(this.bindMatrix).invert():we("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,a=this.geometry;Wp.fromBufferAttribute(a.attributes.skinIndex,e),Xp.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(rr.copy(t),t.set(0,0,0,0)):(rr.set(t.x,t.y,t.z,1),t.set(0,0,0)),rr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Xp.getComponent(s);if(r!==0){let o=Wp.getComponent(s);Kp.copy(rr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Kp,r)}}return t.isVector4&&(t.w=rr.w),t.applyMatrix4(this.bindMatrixInverse)}},Ss=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends bt{constructor(e=null,t=1,n=1,a,s,r,o,l,c=ut,u=ut,h,d){super(null,r,o,l,c,u,a,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yp=new ke,qx=new ke,Mr=class i{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){we("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:qx;Yp.multiplyMatrices(o,t[s]),Yp.toArray(n,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ts(t,e,e,zn,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,a=e.bones.length;n<a;n++){let s=e.bones[n],r=t[s];r===void 0&&(we("Skeleton: No bone found with UUID:",s),r=new Ss),this.bones.push(r),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let a=0,s=t.length;a<s;a++){let r=t[a];e.bones.push(r.uuid);let o=n[a];e.boneInverses.push(o.toArray())}return e}},ln=class extends vt{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new ke,$p=new ke,nl=[],Jp=new Sn,Yx=new ke,lr=new rt,cr=new fn,Xt=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Jp.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(Jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),cr.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,os),$p.multiplyMatrices(n,os),lr.matrixWorld=$p,lr.raycast(e,nl);for(let r=0,o=nl.length;r<o;r++){let l=nl[r];l.instanceId=s,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(a*this.count),a,this.count,jl,en));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ba=new fn,$x=new Fe(.5,.5),il=new N,Ji=class{constructor(e=new Qn,t=new Qn,n=new Qn,a=new Qn,s=new Qn,r=new Qn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],T=s[12],E=s[13],A=s[14],v=s[15];if(a[0].setComponents(c-r,f-u,m-p,v-T).normalize(),a[1].setComponents(c+r,f+u,m+p,v+T).normalize(),a[2].setComponents(c+o,f+h,m+x,v+E).normalize(),a[3].setComponents(c-o,f-h,m-x,v-E).normalize(),n)a[4].setComponents(l,d,g,A).normalize(),a[5].setComponents(c-l,f-d,m-g,v-A).normalize();else if(a[4].setComponents(c-l,f-d,m-g,v-A).normalize(),t===On)a[5].setComponents(c+l,f+d,m+g,v+A).normalize();else if(t===ps)a[5].setComponents(l,d,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ba.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ba.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ba)}intersectsSprite(e){ba.center.set(0,0,0);let t=$x.distanceTo(e.center);return ba.radius=.7071067811865476+t,ba.applyMatrix4(e.matrixWorld),this.intersectsSphere(ba)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(il.x=a.normal.x>0?e.max.x:e.min.x,il.y=a.normal.y>0?e.max.y:e.min.y,il.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zp=new ke,Sl=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Zp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new Ji),n[a].setFromProjectionMatrix(Zp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Ji),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new i().copy(this)}};var As=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tl=new N,Al=new N,Qp=new ke,ur=new Aa,al=new fn,_h=new N,em=new N,wa=class extends At{constructor(e=new Lt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let a=1,s=t.count;a<s;a++)Tl.fromBufferAttribute(t,a-1),Al.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=Tl.distanceTo(Al);e.setAttribute("lineDistance",new xt(n,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(a),al.radius+=s,e.ray.intersectsSphere(al)===!1)return;Qp.copy(a).invert(),ur.copy(e.ray).applyMatrix4(Qp);let o=s/a.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),T=u.getX(x+1),E=sl(this,e,ur,l,m,T,x);E&&t.push(E)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=sl(this,e,ur,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=c){let m=sl(this,e,ur,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=sl(this,e,ur,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function sl(i,e,t,n,a,s,r){let o=i.geometry.attributes.position;if(Tl.fromBufferAttribute(o,a),Al.fromBufferAttribute(o,s),t.distanceSqToSegment(Tl,Al,_h,em)>n)return;_h.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_h);if(!(c<e.near||c>e.far))return{distance:c,point:em.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var tm=new N,nm=new N,Sr=class extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let a=0,s=t.count;a<s;a+=2)tm.fromBufferAttribute(t,a),nm.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+tm.distanceTo(nm);e.setAttribute("lineDistance",new xt(n,1))}else we("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Tr=class extends wa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ws=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},im=new ke,Mh=new Aa,rl=new fn,ol=new N,Ar=class extends At{constructor(e=new Lt,t=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(a),rl.radius+=s,e.ray.intersectsSphere(rl)===!1)return;im.copy(a).invert(),Mh.copy(e.ray).applyMatrix4(im);let o=s/a.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);ol.fromBufferAttribute(h,g),am(ol,g,l,a,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let p=d,x=f;p<x;p++)ol.fromBufferAttribute(h,p),am(ol,p,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function am(i,e,t,n,a,s,r){let o=Mh.distanceSqToPoint(i);if(o<t){let l=new N;Mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var wr=class extends bt{constructor(e=[],t=Fi,n,a,s,r,o,l,c,u){super(e,t,n,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends bt{constructor(e,t,n,a,s,r,o,l,c){super(e,t,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends bt{constructor(e,t,n=ti,a,s,r,o=ut,l=ut,c,u=oi,h=1){if(u!==oi&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,a,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kr=class extends Ci{constructor(e,t=ti,n=Fi,a,s,r=ut,o=ut,l,c=oi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,a,s,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zi=class i extends Lt{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,a,r,2),p("x","z","y",1,-1,e,n,-t,a,r,3),p("x","y","z",1,-1,e,t,n,a,s,4),p("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function p(x,g,m,T,E,A,v,S,_,b,R){let k=A/_,P=v/b,U=A/2,L=v/2,O=S/2,V=_+1,q=b+1,G=0,J=0,j=new N;for(let Z=0;Z<q;Z++){let _e=Z*P-L;for(let xe=0;xe<V;xe++){let Ze=xe*k-U;j[x]=Ze*T,j[g]=_e*E,j[m]=O,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[m]=S>0?1:-1,u.push(j.x,j.y,j.z),h.push(xe/_),h.push(1-Z/b),G+=1}}for(let Z=0;Z<b;Z++)for(let _e=0;_e<_;_e++){let xe=d+_e+V*Z,Ze=d+_e+V*(Z+1),Y=d+(_e+1)+V*(Z+1),pe=d+(_e+1)+V*Z;l.push(xe,Ze,pe),l.push(Ze,Y,pe),J+=6}o.addGroup(f,J,R),f+=J,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cr=class i extends Lt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],l=[],c=new N,u=new Fe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*a;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/e+1)/2,u.y=(r[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ir=class i extends Lt{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;T(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function T(){let A=new N,v=new N,S=0,_=(t-e)/n;for(let b=0;b<=s;b++){let R=[],k=b/s,P=k*(t-e)+e;for(let U=0;U<=a;U++){let L=U/a,O=L*l+o,V=Math.sin(O),q=Math.cos(O);v.x=P*V,v.y=-k*n+g,v.z=P*q,h.push(v.x,v.y,v.z),A.set(V,_,q).normalize(),d.push(A.x,A.y,A.z),f.push(L,1-k),R.push(p++)}x.push(R)}for(let b=0;b<a;b++)for(let R=0;R<s;R++){let k=x[R][b],P=x[R+1][b],U=x[R+1][b+1],L=x[R][b+1];(e>0||R!==0)&&(u.push(k,P,L),S+=3),(t>0||R!==s-1)&&(u.push(P,U,L),S+=3)}c.addGroup(m,S,0),m+=S}function E(A){let v=p,S=new Fe,_=new N,b=0,R=A===!0?e:t,k=A===!0?1:-1;for(let U=1;U<=a;U++)h.push(0,g*k,0),d.push(0,k,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=a;U++){let O=U/a*l+o,V=Math.cos(O),q=Math.sin(O);_.x=R*q,_.y=g*k,_.z=R*V,h.push(_.x,_.y,_.z),d.push(0,k,0),S.x=V*.5+.5,S.y=q*.5*k+.5,f.push(S.x,S.y),p++}for(let U=0;U<a;U++){let L=v+U,O=P+U;A===!0?u.push(O,O+1,L):u.push(O+1,O,L),b+=3}c.addGroup(m,b,A===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qt=class i extends Lt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let T=m*d-r;for(let E=0;E<c;E++){let A=E*h-s;p.push(A,-T,0),x.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let E=T+c*m,A=T+c*(m+1),v=T+1+c*(m+1),S=T+1+c*m;f.push(E,A,S),f.push(A,v,S)}this.setIndex(f),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pr=class i extends Lt{constructor(e=.5,t=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/a,f=new N,p=new Fe;for(let x=0;x<=a;x++){for(let g=0;g<=n;g++){let m=s+g/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<a;x++){let g=x*(n+1);for(let m=0;m<n;m++){let T=m+g,E=T,A=T+n+1,v=T+n+2,S=T+1;o.push(E,A,S),o.push(A,v,S)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function Na(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];if(sm(a))a.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(sm(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Na(i[t]);for(let a in n)e[a]=n[a]}return e}function sm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function id(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var tg={clone:Na,merge:tn},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=Jx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(a.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(a.value);break;case"v3":this.uniforms[n].value=new N().fromArray(a.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(a.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(a.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ea=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cn=class extends Ea{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lr=class extends on{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=Bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function eb(i){function e(a,s){return i[a]-i[s]}let t=i.length,n=new Array(t);for(let a=0;a!==t;++a)n[a]=a;return n.sort(e),n}function rm(i,e,t){let n=i.length,a=new i.constructor(n);for(let s=0,r=0;r!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)a[r++]=i[o+l]}return a}function tb(i,e,t,n){let a=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[a++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[a++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[a++];while(s!==void 0)}var li=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=a,a=t[++n],e<a)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(a=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends li{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:va,endingEnd:va}}intervalChanged_(e,t,n){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case ya:s=e,o=2*t-n;break;case pr:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ya:r=e,l=2*n-t;break;case pr:r=1,l=n+a[1]-a[0];break;default:r=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=r*u}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(a-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,T=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,E=(-1-f)*g+(1.5+f)*x+.5*p,A=f*g-f*x;for(let v=0;v!==o;++v)s[v]=m*r[u+v]+T*r[c+v]+E*r[l+v]+A*r[h+v];return s}},Dr=class extends li{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(a-t),h=1-u;for(let d=0;d!==o;++d)s[d]=r[c+d]*h+r[l+d]*u;return s}},Cl=class extends li{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends li{interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(a-t),x=1-p;for(let g=0;g!==o;++g)s[g]=r[c+g]*x+r[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=r[c+p],g=r[l+p],m=f*d+p*2,T=h[m],E=h[m+1],A=e*d+p*2,v=u[A],S=u[A+1],_=ib(n,t,T,v,a);s[p]=ng(_,x,E,S,g)}return s}};function ng(i,e,t,n,a){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*a}function nb(i,e,t,n,a){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(a-n)}function ib(i,e,t,n,a){let s=(i-e)/(a-e);for(let r=0;r<8;r++){let o=ng(s,e,t,n,a)-i;if(Math.abs(o)<1e-10)break;let l=nb(s,e,t,n,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var pn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a),hr(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case yh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e;hr(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e;hr(this.settings)&&(lm(this.settings.inTangents,e),lm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,a=n.length,s=0,r=a-1;for(;s!==a&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,s=n.length;s===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&px(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===hl,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(a)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,hr(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Sa;var Ii=class extends pn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ma;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends pn{constructor(e,t,n,a){super(e,t,n,a)}};Nr.prototype.ValueTypeName="color";var Pi=class extends pn{constructor(e,t,n,a){super(e,t,n,a)}};Pi.prototype.ValueTypeName="number";var Pl=class extends li{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(a-t),c=e*o;for(let u=c+o;c!==u;c+=4)_t.slerpFlat(s,0,r,c-o,r,c,l);return s}},Li=class extends pn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends pn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ma;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends pn{constructor(e,t,n,a){super(e,t,n,a)}};Qi.prototype.ValueTypeName="vector";var Ni=class{constructor(e="",t=-1,n=[],a=Tc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=a,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,a=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(sb(n[r]).scale(a));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(pn.toJSON(n[s]));return a}static CreateFromMorphTargetSequence(e,t,n,a){let s=t.length,r=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=eb(l);l=rm(l,1,u),c=rm(c,1,u),!a&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new Pi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let a=e;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===t)return n[a];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=a[h];d||(a[h]=d=[]),d.push(c)}}let r=[];for(let o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,a=e.length;n!==a;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ab(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return Nr;case"quaternion":return Li;case"bool":case"boolean":return Ii;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function sb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ab(i.type);if(i.times===void 0){let n=[],a=[];tb(i.keys,n,a,"value"),i.times=n,i.values=a}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),hr(i.settings)&&(t.settings={inTangents:$i(i.settings.inTangents,Float32Array),outTangents:$i(i.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(e,t,n){let a=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&a.onStart!==void 0&&a.onStart(u,r,o),s=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ig=new Ll,ci=class{constructor(e){this.manager=e!==void 0?e:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Sh=class extends Error{constructor(e,t){super(e),this.response=t}},Es=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ri.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:a});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:a});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&we("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ki[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){T();function T(){h.read().then(({done:E,value:A})=>{if(E)m.close();else{x+=A.byteLength;let v=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,_=u.length;S<_;S++){let b=u[S];b.onProgress&&b.onProgress(v)}m.enqueue(A),T()}},E=>{m.error(E)})}}});return new Response(g)}else throw new Sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ri.add(`file:${e}`,c);let u=ki[e];delete ki[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ls=new WeakMap,Dl=class extends ci{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=ri.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let h=ls.get(r);h===void 0&&(h=[],ls.set(r,h)),h.push({onLoad:t,onError:a})}return r}let o=ms("img");function l(){u(),t&&t(this);let h=ls.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ls.delete(this),s.manager.itemEnd(e)}function c(h){u(),a&&a(h),ri.remove(`image:${e}`);let d=ls.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}ls.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ur=class extends ci{constructor(e){super(e)}load(e,t,n,a){let s=new bt,r=new Dl(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}},ka=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Or=class extends ka{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xh=new ke,um=new N,hm=new N,ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;um.setFromMatrixPosition(e.matrixWorld),t.position.copy(um),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===ps||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ll=new N,cl=new _t,si=new N,Fr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ll,cl,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ll,cl,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,si.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Yi=new N,dm=new Fe,fm=new Fe,Pt=class extends Fr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,dm,fm),t.subVectors(fm,dm)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Th=class extends ks{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ta*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Br=class extends ka{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ah=class extends ks{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0}},zr=class extends ka{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ra=class extends Fr{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=n-e,r=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends ks{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bh=new WeakMap,Gr=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&we("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&we("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=ri.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{bh.has(r)===!0?(a&&a(bh.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){a&&a(c),bh.set(l,c),ri.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cs=-90,us=1,Rs=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Pt(cs,us,e,t);a.layers=this.layers,this.add(a);let s=new Pt(cs,us,e,t);s.layers=this.layers,this.add(s);let r=new Pt(cs,us,e,t);r.layers=this.layers,this.add(r);let o=new Pt(cs,us,e,t);o.layers=this.layers,this.add(o);let l=new Pt(cs,us,e,t);l.layers=this.layers,this.add(l);let c=new Pt(cs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Nl=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let a,s,r;switch(t){case"quaternion":a=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":a=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:a=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=a,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,a=this.valueSize,s=e*a+a,r=this.cumulativeWeight;if(r===0){for(let o=0;o!==a;++o)n[s+o]=n[o];r=t}else{r+=t;let o=t/r;this._mixBufferRegion(n,s,0,o,a)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,a=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,a,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,a=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,a,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,a,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,a);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,a=n*this._origIndex;e.getValue(t,a);for(let s=n,r=a;s!==r;++s)t[s]=t[a+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,a,s){if(a>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,a){_t.slerpFlat(e,t,e,t,e,n,a)}_slerpAdditive(e,t,n,a,s){let r=this._workIndex*s;_t.multiplyQuaternionsFlat(e,r,e,t,e,n),_t.slerpFlat(e,t,e,t,e,r,a)}_lerp(e,t,n,a,s){let r=1-a;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*r+e[n+o]*a}}_lerpAdditive(e,t,n,a,s){for(let r=0;r!==s;++r){let o=t+r;e[o]=e[o]+e[n+r]*a}}},ad="\\[\\]\\.:\\/",rb=new RegExp("["+ad+"]","g"),sd="[^"+ad+"]",ob="[^"+ad.replace("\\.","")+"]",lb=/((?:WC+[\/:])*)/.source.replace("WC",sd),cb=/(WCOD+)?/.source.replace("WCOD",ob),ub=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),db=new RegExp("^"+lb+cb+ub+hb+"$"),fb=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],Eh=class{constructor(e,t,n){let a=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rb,"")}static parseTrackName(e){let t=db.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=n.nodeName.substring(a+1);fb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(n)||ul.includes(t.objectIndex)||ul.includes(a)||ul.includes(s)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Eh;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ol=class{constructor(e,t,n=null,a=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=a;let s=t.tracks,r=s.length,o=new Array(r),l={endingStart:va,endingEnd:va};for(let c=0;c!==r;++c){let u=s[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Bm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let a=this._clip.duration,s=e._clip.duration,r=s/a,o=a/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let a=this._mixer,s=a.time,r=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,a){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let r=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Gm:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(r),c[u].accumulateAdditive(o);break;case Tc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(r),c[u].accumulate(a,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,a=this.time+e,s=this._loopCount,r=n===zm;if(e===0)return s===-1?a:r&&(s&1)===1?t-a:a;if(n===Fm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(a>=t)a=t;else if(a<0)a=0;else{this.time=a;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),a>=t||a<0){let o=Math.floor(a/t);a-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,a=e>0?t:0,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=a,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=a;if(r&&(s&1)===1)return t-a}return a}_setEndings(e,t,n){let a=this._interpolantSettings,s=a.endingStart,r=a.endingEnd;if(n?(a.endingStart=ya,a.endingEnd=ya):(e?a.endingStart=this.zeroSlopeAtStart?ya:va:a.endingStart=pr,t?a.endingEnd=this.zeroSlopeAtEnd?ya:va:a.endingEnd=pr),a.endingStart!==s||a.endingEnd!==r){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let a=this._mixer,s=a.time,r=this._weightInterpolant;r===null&&(r=a._lendControlInterpolant(),this._weightInterpolant=r);let o=r.parameterPositions,l=r.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},pb=new Float32Array(1),Cs=class extends ei{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,a=e._clip.tracks,s=a.length,r=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let h=0;h!==s;++h){let d=a[h],f=d.name,p=u.get(f);if(p!==void 0)++p.referenceCount,r[h]=p;else{if(p=r[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new Ul(st.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),r[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,a=e._clip.uuid,s=this._actionsByClip.get(a);this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,a,n)}let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let a=this._actions,s=this._actionsByClip,r=s.get(t);if(r===void 0)r={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,s.set(t,r);else{let o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=a.length,a.push(e),r.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],a=e._cacheIndex;n._cacheIndex=a,t[a]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,o=r.get(s),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),l.length===0&&r.delete(s),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,a=this._nActiveActions++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,a=--this._nActiveActions,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let a=this._bindingsByRootAndName,s=this._bindings,r=a.get(t);r===void 0&&(r=new Map,a.set(t,r)),r.set(n,e),e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,a=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,o=r.get(a),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(s),o.size===0&&r.delete(a)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,a=this._nActiveBindings++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,a=--this._nActiveBindings,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Dr(new Float32Array(2),new Float32Array(2),1,pb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,a=--this._nActiveControlInterpolants,s=t[a];e.__cacheIndex=a,t[a]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let a=t||this._root,s=a.uuid,r=typeof e=="string"?Ni.findByName(a,e):e,o=r!==null?r.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Tc),l!==void 0){let h=l.actionByRoot.get(s);if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;let u=new Ol(this,r,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,s),u}existingAction(e,t){let n=t||this._root,a=n.uuid,s=typeof e=="string"?Ni.findByName(n,e):e,r=s?s.uuid:e,o=this._actionsByClip.get(r);return o!==void 0&&o.actionByRoot.get(a)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,a=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(a,e,s,r);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,a=this._actionsByClip,s=a.get(n);if(s!==void 0){let r=s.knownActions;for(let o=0,l=r.length;o!==l;++o){let c=r[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}a.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r of n.values()){let o=r.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let a=this._bindingsByRootAndName,s=a.get(t);if(s!==void 0)for(let r of s.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var hd=class hd{constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=a,this}};hd.prototype.isMatrix2=!0;var kh=hd;function rd(i,e,t,n){let a=mb(n);switch(t){case Xh:return i*e;case jl:return i*e/a.components*a.byteLength;case Wl:return i*e/a.components*a.byteLength;case ta:return i*e*2/a.components*a.byteLength;case Xl:return i*e*2/a.components*a.byteLength;case Kh:return i*e*3/a.components*a.byteLength;case zn:return i*e*4/a.components*a.byteLength;case Kl:return i*e*4/a.components*a.byteLength;case Xr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case ql:case $l:return Math.max(i,8)*Math.max(e,8)/2;case Zl:case Ql:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case $r:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case bc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mb(i){switch(i){case mn:case Hh:return{byteLength:1,components:1};case Ls:case Vh:case ni:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case ti:case Gl:case en:return{byteLength:4,components:1};case jh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ag(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function _b(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(a);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:r,update:o}}var xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bb=`#ifdef USE_ALPHAHASH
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
#endif`,vb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ab=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wb=`#ifdef USE_BATCHING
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
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,Pb=`#ifdef USE_BUMPMAP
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gb=`#define PI 3.141592653589793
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
} // validated`,Hb=`vec3 transformedNormal = objectNormal;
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
#endif`,Vb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",qb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qb=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,cv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,gv=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,kv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Ny=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,Fy=`#define NORMAL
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
}`,By=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Vy=`#define TOON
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
}`,jy=`#define TOON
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
}`,Wy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:xb,alphahash_pars_fragment:bb,alphamap_fragment:vb,alphamap_pars_fragment:yb,alphatest_fragment:Mb,alphatest_pars_fragment:Sb,aomap_fragment:Tb,aomap_pars_fragment:Ab,batching_pars_vertex:wb,batching_vertex:Eb,begin_vertex:kb,beginnormal_vertex:Rb,bsdfs:Cb,iridescence_fragment:Ib,bumpmap_pars_fragment:Pb,clipping_planes_fragment:Lb,clipping_planes_pars_fragment:Db,clipping_planes_pars_vertex:Nb,clipping_planes_vertex:Ub,color_fragment:Ob,color_pars_fragment:Fb,color_pars_vertex:Bb,color_vertex:zb,common:Gb,defaultnormal_vertex:Hb,displacementmap_pars_vertex:Vb,displacementmap_vertex:jb,emissivemap_fragment:Wb,emissivemap_pars_fragment:Xb,colorspace_fragment:Kb,colorspace_pars_fragment:qb,envmap_fragment:Yb,envmap_common_pars_fragment:$b,envmap_pars_fragment:Jb,envmap_pars_vertex:Zb,envmap_physical_pars_fragment:cv,envmap_vertex:Qb,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:av,lightmap_pars_fragment:sv,lights_lambert_fragment:rv,lights_lambert_pars_fragment:ov,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:hv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:_v,lights_fragment_end:xv,lightprobes_pars_fragment:bv,logdepthbuf_fragment:vv,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:Sv,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:wv,map_particle_pars_fragment:Ev,metalnessmap_fragment:kv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Cv,morphcolor_vertex:Iv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Dv,normal_fragment_begin:Nv,normal_fragment_maps:Uv,normal_pars_fragment:Ov,normal_pars_vertex:Fv,normal_vertex:Bv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Vv,iridescence_pars_fragment:jv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:Kv,project_vertex:qv,dithering_fragment:Yv,dithering_pars_fragment:$v,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:ay,skinning_vertex:sy,skinnormal_vertex:ry,specularmap_fragment:oy,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:uy,transmission_fragment:hy,transmission_pars_fragment:dy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:_y,background_frag:xy,backgroundCube_vert:by,backgroundCube_frag:vy,cube_vert:yy,cube_frag:My,depth_vert:Sy,depth_frag:Ty,distance_vert:Ay,distance_frag:wy,equirect_vert:Ey,equirect_frag:ky,linedashed_vert:Ry,linedashed_frag:Cy,meshbasic_vert:Iy,meshbasic_frag:Py,meshlambert_vert:Ly,meshlambert_frag:Dy,meshmatcap_vert:Ny,meshmatcap_frag:Uy,meshnormal_vert:Oy,meshnormal_frag:Fy,meshphong_vert:By,meshphong_frag:zy,meshphysical_vert:Gy,meshphysical_frag:Hy,meshtoon_vert:Vy,meshtoon_frag:jy,points_vert:Wy,points_frag:Xy,shadow_vert:Ky,shadow_frag:qy,sprite_vert:Yy,sprite_frag:$y},io=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new wr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Zi(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:Na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ia});s.uniforms.tEquirect.value=t;let r=new rt(a,s),o=t.minFilter;return t.minFilter===di&&(t.minFilter=Et),new Rs(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}},Rc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new rt(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fi||e.mapping===ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(i,e,t){return new io(i,{minFilter:di,generateMipmaps:e,type:ni,colorSpace:rn,depthBuffer:t})}function Us(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:un,blending:Ia,depthTest:!1,depthWrite:!1})}function ag(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sg(i){return Us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jy=256,rg=256,Zy=512,pd=class{constructor(e){this._cubeMapGenerator=new Rc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(eo(6/s),16),Jy),o=Math.min(2*r,rg),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Cc(r,!1,!1),n.texture.minFilter=Et);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qy());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===Fi||e.mapping===ea?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(eo(a),rg),Zy);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qy(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var fe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},gi={basic:{uniforms:tn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:tn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:tn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:tn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:tn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:tn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:tn([fe.points,fe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:tn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:tn([fe.common,fe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:tn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:tn([fe.sprite,fe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:tn([fe.common,fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:tn([fe.lights,fe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};gi.physical={uniforms:tn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ec={r:0,b:0,g:0},eM=new ke,wg=new Be;wg.set(-1,0,0,0,1,0,0,0,1);function tM(i,e,t,n,a,s){let r=new Ee(0),o=a===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Fi||_===ea||_===Vr||_===jr)&&v.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(v):S=e.get(S)}return S}function g(v){let S=v.background,_=f.get(v);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(v,_));let b=v.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new pd(i)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(v){let S=!1,_=x(v);_===null?E(r,o):_&&_.isColor&&(E(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(v,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new rt(new Zi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Na(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eM.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wg),c.material.toneMapped=We.getTransfer(_.colorSpace)!==it,(u!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new rt(new Qt(2,2),new Kt({name:"BackgroundMaterial",uniforms:Na(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=We.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function E(v,S){v.getRGB(Ec,id(i)),t.buffers.color.setClear(Ec.r,Ec.g,Ec.b,S,s)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(v,S=1){r.set(v),o=S,E(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,E(r,o)},render:m,addToRenderList:T,dispose:A}}function nM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null),s=a,r=!1;function o(P,U,L,O,V){let q=!1,G=h(P,O,L,U);s!==G&&(s=G,c(s.object)),q=f(P,O,L,V),q&&p(P,O,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,A(P,U,L,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,L,O){let V=O.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let G=P.isInstancedMesh===!0?P.id:0,J=q[G];J===void 0&&(J={},q[G]=J);let j=J[L.id];j===void 0&&(j={},J[L.id]=j);let Z=j[V];return Z===void 0&&(Z=d(l()),j[V]=Z),Z}function d(P){let U=[],L=[],O=[];for(let V=0;V<t;V++)U[V]=0,L[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,U,L,O){let V=s.attributes,q=U.attributes,G=0,J=L.getAttributes();for(let j in J)if(J[j].location>=0){let _e=V[j],xe=q[j];if(xe===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),_e===void 0||_e.attribute!==xe||xe&&_e.data!==xe.data)return!0;G++}return s.attributesNum!==G||s.index!==O}function p(P,U,L,O){let V={},q=U.attributes,G=0,J=L.getAttributes();for(let j in J)if(J[j].location>=0){let _e=q[j];_e===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(_e=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(_e=P.instanceColor));let xe={};xe.attribute=_e,_e&&_e.data&&(xe.data=_e.data),V[j]=xe,G++}s.attributes=V,s.attributesNum=G,s.index=O}function x(){let P=s.newAttributes;for(let U=0,L=P.length;U<L;U++)P[U]=0}function g(P){m(P,0)}function m(P,U){let L=s.newAttributes,O=s.enabledAttributes,V=s.attributeDivisors;L[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),V[P]!==U&&(i.vertexAttribDivisor(P,U),V[P]=U)}function T(){let P=s.newAttributes,U=s.enabledAttributes;for(let L=0,O=U.length;L<O;L++)U[L]!==P[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function E(P,U,L,O,V,q,G){G===!0?i.vertexAttribIPointer(P,U,L,V,q):i.vertexAttribPointer(P,U,L,O,V,q)}function A(P,U,L,O){x();let V=O.attributes,q=L.getAttributes(),G=U.defaultAttributeValues;for(let J in q){let j=q[J];if(j.location>=0){let Z=V[J];if(Z===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let _e=Z.normalized,xe=Z.itemSize,Ze=e.get(Z);if(Ze===void 0)continue;let Y=Ze.buffer,pe=Ze.type,ve=Ze.bytesPerElement,Ie=pe===i.INT||pe===i.UNSIGNED_INT||Z.gpuType===Gl;if(Z.isInterleavedBufferAttribute){let me=Z.data,Ge=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Rt=Z.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Pe=0;Pe<j.locationSize;Pe++)m(j.location+Pe,me.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Pe=0;Pe<j.locationSize;Pe++)g(j.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Pe=0;Pe<j.locationSize;Pe++)E(j.location+Pe,xe/j.locationSize,pe,_e,Ge*ve,(Rt+xe/j.locationSize*Pe)*ve,Ie)}else{if(Z.isInstancedBufferAttribute){for(let me=0;me<j.locationSize;me++)m(j.location+me,Z.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let me=0;me<j.locationSize;me++)g(j.location+me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let me=0;me<j.locationSize;me++)E(j.location+me,xe/j.locationSize,pe,_e,xe*ve,xe/j.locationSize*me*ve,Ie)}}else if(G!==void 0){let _e=G[J];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(j.location,_e);break;case 3:i.vertexAttrib3fv(j.location,_e);break;case 4:i.vertexAttrib4fv(j.location,_e);break;default:i.vertexAttrib1fv(j.location,_e)}}}}T()}function v(){R();for(let P in n){let U=n[P];for(let L in U){let O=U[L];for(let V in O){let q=O[V];for(let G in q)u(q[G].object),delete q[G];delete O[V]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let L in U){let O=U[L];for(let V in O){let q=O[V];for(let G in q)u(q[G].object),delete q[G];delete O[V]}}delete n[P.id]}function _(P){for(let U in n){let L=n[U];for(let O in L){let V=L[O];if(V[P.id]===void 0)continue;let q=V[P.id];for(let G in q)u(q[G].object),delete q[G];delete V[P.id]}}}function b(P){for(let U in n){let L=n[U],O=P.isInstancedMesh===!0?P.id:0,V=L[O];if(V!==void 0){for(let q in V){let G=V[q];for(let J in G)u(G[J].object),delete G[J];delete V[q]}delete L[O],Object.keys(L).length===0&&delete n[U]}}}function R(){k(),r=!0,s!==a&&(s=a,c(s.object))}function k(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:k,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function iM(i,e,t){let n;function a(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function aM(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(_){return!(_!==zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==mn&&_!==en&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(we("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:A,maxSamples:v,samples:S}}function sM(i){let e=this,t=null,n=0,a=!1,s=!1,r=new Qn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||a;return a=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!a||p===null||p.length===0||s&&!g)s?u(null):c();else{let T=s?0:n,E=T*4,A=m.clippingState||null;l.value=A,A=u(p,d,E,f);for(let v=0;v!==E;++v)A[v]=t[v];m.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,A=f;E!==x;++E,A+=4)r.copy(h[E]).applyMatrix4(T,o),r.normal.toArray(g,A),g[A+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var og=256,rM=3,oM=20,Eg=256,kg=16,lM=3,cM=new N,uM=new Ee,Ic=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){let{size:r=256,position:o=cM}=s,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(uM));let g=new Rs(n,a,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(og,eo(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===ea?this._setSize(e.image.length===0?og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),n=Math.log2(e)-rM;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hM(),this._integrationMaterial=dM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/kg);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-lM)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Eg*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fM());let n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function hM(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eg}u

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
	`)}function dM(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function fM(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oM}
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
	`)}function pM(i){let e=new WeakMap,t=new WeakMap,n=null;function a(d,f=!1){return d==null?null:f?r(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vr||f===jr)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new io(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Vr||f===jr,x=f===Fi||f===ea;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ic(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return p&&T&&T.height>0||x&&T&&l(T)?(n===null&&(n=new Ic(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Vr?d.mapping=Fi:f===jr&&(d.mapping=ea),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:h}}function mM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Fn("WebGLRenderer: "+n+" extension not supported."),a}}}function gM(i,e,t,n){let a={},s=new WeakMap,r=new FinalizationRegistry(p=>delete a[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete a[p.id],r.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let T=x!==null?x.count:g.count-1,E=g.count>=65535?vs:bs,A=new E(Math.ceil(T/3)*6,1),v=A.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,R=0;b<T;b+=3){let k=_[b+0],P=_[b+1],U=_[b+2];v[R++]=k,v[R++]=P,v[R++]=P,v[R++]=U,v[R++]=U,v[R++]=k}}else{m=g.version;for(let _=0,b=0;_<T;_+=3){let R=_+0,k=_+1,P=_+2;v[b++]=R,v[b++]=k,v[b++]=k,v[b++]=P,v[b++]=P,v[b++]=R}}A.version=m;let S=s.get(p);S&&e.remove(S),s.set(p,A)}function d(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in a){let x=a[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function _M(i,e,t){let n;function a(h){n=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*r),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*r,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ne("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function bM(i,e,t){let n=new WeakMap,a=new Ye;function s(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let A=o.attributes.position.count*E,v=1;A>e.maxTextureSize&&(v=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let S=new Float32Array(A*v*4*h),_=new _r(S,A,v,h);_.type=en,_.needsUpdate=!0;let b=E*4;for(let k=0;k<h;k++){let P=g[k],U=m[k],L=T[k],O=A*v*4*k;for(let V=0;V<P.count;V++){let q=V*b;f===!0&&(a.fromBufferAttribute(P,V),S[O+q+0]=a.x,S[O+q+1]=a.y,S[O+q+2]=a.z,S[O+q+3]=0),p===!0&&(a.fromBufferAttribute(U,V),S[O+q+4]=a.x,S[O+q+5]=a.y,S[O+q+6]=a.z,S[O+q+7]=0),x===!0&&(a.fromBufferAttribute(L,V),S[O+q+8]=a.x,S[O+q+9]=a.y,S[O+q+10]=a.z,S[O+q+11]=L.itemSize===4?a.w:1)}}d={count:h,texture:_,size:new Fe(A,v)},n.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function vM(i,e,t,n,a){let s=new WeakMap;function r(c){let u=a.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}var yM={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function MM(i,e,t,n,a,s){let r=new Mn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Lt;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new rt(u,h),f=new Ra(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,T=null,E=[],A=!1,v=performance.now();this.setSize=function(S,_){r.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<E.length;b++){let R=E[b];R.setSize&&R.setSize(S,_)}},this.setEffects=function(S){E=S,A=E.length>0&&E[0].isRenderPass===!0;let _=r.width,b=r.height;E.length>0&&o===null&&(o=new Mn(_,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let R=a===!0&&E.some(k=>k.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ci(_,b),s===!0&&(c.format=fi,c.type=Da)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let k=0;k<E.length;k++){let P=E[k];P.setSize&&P.setSize(_,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===hi&&E.length===0)return!1;if(T=_,_!==null){let b=_.width,R=_.height;(r.width!==b||r.height!==R)&&this.setSize(b,R)}return A===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=m,g=!0;let _=performance.now(),b=(_-v)/1e3;v=_;let R=r,k=o;for(let P=0;P<E.length;P++){let U=E[P];U.enabled!==!1&&(U.render(S,k,R,b),U.needsSwap!==!1&&(R=k,k=k===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,h.defines={},We.getTransfer(p)===it&&(h.defines.SRGB_TRANSFER="");let P=yM[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(T),S.render(d,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Rg=new bt,Cg=new Ci(1,1),Ig=new kr(1),Pg=new _r,Lg=new Ml,Dg=new wr,lg=[],cg=[],ug=new Float32Array(16),hg=new Float32Array(9),dg=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,s=lg[a];if(s===void 0&&(s=new Float32Array(a),lg[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=cg[e];t===void 0&&(t=new Int32Array(e),cg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function SM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function TM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function EM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;dg.set(n),i.uniformMatrix2fv(this.addr,!1,dg),Bt(t,n)}}function kM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;hg.set(n),i.uniformMatrix3fv(this.addr,!1,hg),Bt(t,n)}}function RM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;ug.set(n),i.uniformMatrix4fv(this.addr,!1,ug),Bt(t,n)}}function CM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function DM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Dc(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function FM(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=Dc(Cg):s=Rg,t.setTexture2D(e||s,a)}function BM(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Lg,a)}function zM(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Dc(Ig):s=Dg,t.setTextureCube(e||s,a)}function GM(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Pg,a)}function HM(i){switch(i){case 5126:return SM;case 35664:return TM;case 35665:return AM;case 35666:return wM;case 35674:return EM;case 35675:return kM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return IM;case 35668:case 35672:return PM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return UM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return GM}}function VM(i,e){i.uniform1fv(this.addr,e)}function jM(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function WM(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function XM(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function KM(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qM(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function YM(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $M(i,e){i.uniform1iv(this.addr,e)}function JM(i,e){i.uniform2iv(this.addr,e)}function ZM(i,e){i.uniform3iv(this.addr,e)}function QM(i,e){i.uniform4iv(this.addr,e)}function eS(i,e){i.uniform1uiv(this.addr,e)}function tS(i,e){i.uniform2uiv(this.addr,e)}function nS(i,e){i.uniform3uiv(this.addr,e)}function iS(i,e){i.uniform4uiv(this.addr,e)}function aS(i,e,t){let n=this.cache,a=e.length,s=Lc(t,a);Ft(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Dc(Cg):r=Rg;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function sS(i,e,t){let n=this.cache,a=e.length,s=Lc(t,a);Ft(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Lg,s[r])}function rS(i,e,t){let n=this.cache,a=e.length,s=Lc(t,a);Ft(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dc(Ig):r=Dg;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function oS(i,e,t){let n=this.cache,a=e.length,s=Lc(t,a);Ft(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Pg,s[r])}function lS(i){switch(i){case 5126:return VM;case 35664:return jM;case 35665:return WM;case 35666:return XM;case 35674:return KM;case 35675:return qM;case 35676:return YM;case 5124:case 35670:return $M;case 35667:case 35671:return JM;case 35668:case 35672:return ZM;case 35669:case 35673:return QM;case 5125:return eS;case 36294:return tS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return oS}}var md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=HM(t.type)}},gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lS(t.type)}},_d=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],n)}}},dd=/(\w+)(\])?(\[|\.)?/g;function fg(i,e){i.seq.push(e),i.map[e.id]=e}function cS(i,e,t){let n=i.name,a=n.length;for(dd.lastIndex=0;;){let s=dd.exec(n),r=dd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){fg(t,c===void 0?new md(o,i,e):new gd(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new _d(o),fg(t,h)),t=h}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);cS(o,l,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){let s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&n.push(r)}return n}};function pg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uS=37297,hS=0;function dS(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var mg=new Be;function fS(i){We._getMatrix(mg,We.workingColorSpace,i);let e=`mat3( ${mg.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+dS(i.getShaderSource(e),o)}else return s}function pS(i,e){let t=fS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mS={[Dh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Oh]:"ACESFilmic",[Bh]:"AgX",[zh]:"Neutral",[Fh]:"Custom"};function gS(i,e){let t=mS[e];return t===void 0?(we("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new N;function _S(){We.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function bS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=i.getActiveAttrib(e,a),r=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function no(i){return i!==""}function _g(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yS=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(i){return i.replace(yS,MS)}function MS(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xd(t)}var SS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(i){return i.replace(SS,TS)}function TS(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function vg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var AS={[Hr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function wS(i){return AS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ES={[ea]:"ENVMAP_MODE_REFRACTION"};function kS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ES[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RS={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[Nm]:"ENVMAP_BLENDING_MIX",[Um]:"ENVMAP_BLENDING_ADD"};function CS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":RS[i.combine]||"ENVMAP_BLENDING_NONE"}function IS(i,e,t,n){let a=i.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=wS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kS(t),h=CS(t),d=xS(t),f=bS(s),p=a.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),g.length>0&&(g+=`
`)):(x=[vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?je.tonemapping_pars_fragment:"",t.toneMapping!==hi?gS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,pS("linearToOutputTexel",t.outputColorSpace),_S(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),r=xd(r),r=_g(r,t),r=xg(r,t),o=xd(o),o=_g(o,t),o=xg(o,t),r=bg(r),o=bg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=m+x+r,E=m+g+o,A=pg(a,a.VERTEX_SHADER,T),v=pg(a,a.FRAGMENT_SHADER,E);a.attachShader(p,A),a.attachShader(p,v),t.index0AttributeName!==void 0?a.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(p,0,"position"),a.linkProgram(p);function S(k){if(i.debug.checkShaderErrors){let P=a.getProgramInfoLog(p)||"",U=a.getShaderInfoLog(A)||"",L=a.getShaderInfoLog(v)||"",O=P.trim(),V=U.trim(),q=L.trim(),G=!0,J=!0;if(a.getProgramParameter(p,a.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,p,A,v);else{let j=gg(a,A,"vertex"),Z=gg(a,v,"fragment");Ne("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(p,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+O+`
`+j+`
`+Z)}else O!==""?we("WebGLProgram: Program Info Log:",O):(V===""||q==="")&&(J=!1);J&&(k.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:g}})}a.deleteShader(A),a.deleteShader(v),_=new Ns(a,p),b=vS(a,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(p,uS)),R},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=v,this}var PS=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vd(e),t.set(e,n)),n}},vd=class{constructor(e){this.id=PS++,this.code=e,this.usedTimes=0}};function LS(i){return i===ta||i===$r||i===Jr}function DS(i,e,t,n,a,s){let r=new xr,o=new bd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,R,k,P,U){let L=k.fog,O=P.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||V,q),J=d[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&we("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_e=Z!==void 0?Z.length:0,xe=0;O.morphAttributes.position!==void 0&&(xe=1),O.morphAttributes.normal!==void 0&&(xe=2),O.morphAttributes.color!==void 0&&(xe=3);let Ze,Y,pe,ve;if(J){let de=gi[J];Ze=de.vertexShader,Y=de.fragmentShader}else{Ze=_.vertexShader,Y=_.fragmentShader;let de=o.getVertexShaderStage(_),Ve=o.getFragmentShaderStage(_);o.update(_,de,Ve),pe=de.id,ve=Ve.id}let Ie=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Rt=P.isBatchedMesh===!0,Pe=!!_.map,at=!!_.matcap,dt=!!G,Qe=dt&&G.isPMREMTexture===!0,Vt=!!_.aoMap,St=!!_.lightMap,In=!!_.bumpMap&&_.wireframe===!1,ft=!!_.normalMap,Xn=!!_.displacementMap,jt=!!_.emissiveMap,xn=!!_.metalnessMap,Pn=!!_.roughnessMap,Ln=_.anisotropy>0,D=_.clearcoat>0,Dn=_.diffuseRoughness>0,pt=_.dispersion>0,mt=_.retroreflectivity>0,se=_.iridescence>0,Nt=_.sheen>0,Le=_.transmission>0,ze=Ln&&!!_.anisotropyMap,w=D&&!!_.clearcoatMap,y=D&&!!_.clearcoatNormalMap,F=D&&!!_.clearcoatRoughnessMap,Q=Dn&&!!_.diffuseRoughnessMap,$=se&&!!_.iridescenceMap,ie=se&&!!_.iridescenceThicknessMap,re=Nt&&!!_.sheenColorMap,X=Nt&&!!_.sheenRoughnessMap,K=!!_.specularMap,ae=!!_.specularColorMap,be=!!_.specularIntensityMap,C=Le&&!!_.transmissionMap,W=Le&&!!_.thicknessMap,ee=!!_.gradientMap,ne=!!_.alphaMap,ue=_.alphaTest>0,he=!!_.alphaHash,De=!!_.extensions,te=hi;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(te=i.toneMapping);let He=Qe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Te={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Ze,fragmentShader:Y,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:Rt,batchingColor:Rt&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:at,envMap:dt,envMapMode:dt&&G.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?He.length-1:null,envMapSize:Qe?He[0].width:null,aoMap:Vt,lightMap:St,bumpMap:In,normalMap:ft,displacementMap:Xn,emissiveMap:jt,normalMapObjectSpace:ft&&_.normalMapType===Vm,normalMapTangentSpace:ft&&_.normalMapType===Qr,packedNormalMap:ft&&_.normalMapType===Qr&&LS(_.normalMap.format),metalnessMap:xn,roughnessMap:Pn,anisotropy:Ln,anisotropyMap:ze,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:F,diffuseRoughness:Dn,diffuseRoughnessMap:Q,dispersion:pt,retroreflection:mt,iridescence:se,iridescenceMap:$,iridescenceThicknessMap:ie,sheen:Nt,sheenColorMap:re,sheenRoughnessMap:X,specularMap:K,specularColorMap:ae,specularIntensityMap:be,transmission:Le,transmissionMap:C,thicknessMap:W,gradientMap:ee,opaque:_.transparent===!1&&_.blending===Oi&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:ue,alphaHash:he,combine:_.combine,mapUv:Pe&&f(_.map.channel),aoMapUv:Vt&&f(_.aoMap.channel),lightMapUv:St&&f(_.lightMap.channel),bumpMapUv:In&&f(_.bumpMap.channel),normalMapUv:ft&&f(_.normalMap.channel),displacementMapUv:Xn&&f(_.displacementMap.channel),emissiveMapUv:jt&&f(_.emissiveMap.channel),metalnessMapUv:xn&&f(_.metalnessMap.channel),roughnessMapUv:Pn&&f(_.roughnessMap.channel),anisotropyMapUv:ze&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:re&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:ae&&f(_.specularColorMap.channel),specularIntensityMapUv:be&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:W&&f(_.thicknessMap.channel),alphaMapUv:ne&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ft||Ln),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Pe||ne),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:xe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(de=>de.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&We.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:jt&&_.emissiveMap.isVideoTexture===!0&&We.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Bn,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:De&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&_.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function T(_){let b=d[_.type],R;if(b){let k=gi[b];R=tg.clone(k.uniforms)}else R=_.uniforms;return R}function E(_,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new IS(i,b,_,a),c.push(R),u.set(b,R)),R}function A(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function v(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:T,acquireProgram:E,releaseProgram:A,releaseShaderCache:v,programs:c,dispose:S}}function NS(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function US(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mg(){let i=[],e=0,t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let T=i[e];return T===void 0?(T={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=p,T.materialVariant=r(d),T.groupOrder=x,T.renderOrder=d.renderOrder,T.z=g,T.group=m),e++,T}function l(d,f,p,x,g,m,T){T.reversedDepth===!0&&(g=-g);let E=o(d,f,p,x,g,m);p.transmission>0?n.push(E):p.transparent===!0?a.push(E):t.push(E)}function c(d,f,p,x,g,m){let T=o(d,f,p,x,g,m);p.transmission>0?n.unshift(T):p.transparent===!0?a.unshift(T):t.unshift(T)}function u(d,f){t.length>1&&t.sort(d||US),n.length>1&&n.sort(f||yg),a.length>1&&a.sort(f||yg)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:l,unshift:c,finish:h,sort:u}}function OS(){let i=new WeakMap;function e(n,a){let s=i.get(n),r;return s===void 0?(r=new Mg,i.set(n,[r])):a>=s.length?(r=new Mg,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function FS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ee};break;case"SpotLight":t={position:new N,direction:new N,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function BS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zS=0;function GS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HS(i){let e=new FS,t=BS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new N,s=new ke,r=new ke;function o(c){let u=0,h=0,d=0,f=0,p=0,x=0,g=0,m=0,T=0,E=0,A=0,v=0,S=0,_=0,b=0,R=0;c.sort(GS);for(let P=0,U=c.length;P<U;P++){let L=c[P],O=L.color,V=L.intensity,q=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ta?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*V,h+=O.g*V,d+=O.b*V;else if(L.isSunLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=G;let _e=j.getViewportCount();for(let xe=0;xe<_e;xe++)n.sunShadowMatrix[x+xe]=j.getMatrix(xe),n.sunShadowCascade[x+xe]=j._cascadeData[xe];x+=_e,p++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=L.shadow.matrix,v++}n.directional[g]=J,g++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(O).multiplyScalar(V),J.distance=q,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[T]=J;let j=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,j.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[T]=j.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.spotShadow[T]=Z,n.spotShadowMap[T]=G,_++}T++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(O).multiplyScalar(V),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=J,E++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let j=L.shadow,Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=J,m++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(V),J.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[A]=J,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let k=n.hash;(k.sunLength!==f||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==T||k.rectAreaLength!==E||k.hemiLength!==A||k.numSunShadows!==p||k.numDirectionalShadows!==v||k.numPointShadows!==S||k.numSpotShadows!==_||k.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=T,n.rectArea.length=E,n.point.length=m,n.hemi.length=A,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,k.sunLength=f,k.directionalLength=g,k.pointLength=m,k.spotLength=T,k.rectAreaLength=E,k.hemiLength=A,k.numSunShadows=p,k.numDirectionalShadows=v,k.numPointShadows=S,k.numSpotShadows=_,k.numSpotMaps=b,n.version=zS++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let T=0,E=c.length;T<E;T++){let A=c[T];if(A.isSunLight){let v=n.sun[h];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(m),h++}else if(A.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),d++}else if(A.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(A.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(A.width*.5,0,0),v.halfHeight.set(0,A.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),x++}else if(A.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Sg(i){let e=new HS(i),t=[],n=[],a=[];function s(h){u.camera=h,t.length=0,n.length=0,a.length=0}function r(h){h.isLightProbeGrid?a.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),a.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function VS(i){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new Sg(i),e.set(a,[o])):s>=r.length?(o=new Sg(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],KS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Tg=new ke,to=new N,fd=new N;function qS(i,e,t){let n=new Ji,a=new Fe,s=new Fe,r=new Ye,o=new El,l=new kl,c={},u=t.maxTextureSize,h={[ui]:un,[un]:ui,[Bn]:Bn},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:jS,fragmentShader:WS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let m=this.type;this.render=function(S,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===gm&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let R=i.getRenderTarget(),k=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ia),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=S.length;O<V;O++){let q=S[O],G=q.shadow;if(G===void 0){we("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let J=G.getFrameExtents();a.multiply(J),s.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/J.x),a.x=s.x*J.x,G.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/J.y),a.y=s.y*J.y,G.mapSize.y=s.y));let j=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Is){if(q.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Mn(a.x,a.y,{format:ta,type:ni,minFilter:Et,magFilter:Et,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Ci(a.x,a.y,en),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ut,G.map.depthTexture.magFilter=ut}else q.isPointLight?(G.map=new io(a.x),G.map.depthTexture=new kr(a.x,ti)):(G.map=new Mn(a.x,a.y),G.map.depthTexture=new Ci(a.x,a.y,ti)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=oi,this.type===Hr?(G.map.depthTexture.compareFunction=j?$h:Yh,G.map.depthTexture.minFilter=Et,G.map.depthTexture.magFilter=Et):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ut,G.map.depthTexture.magFilter=ut);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,b);let _e=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let xe=0;xe<Z;xe++){let Ze=G.getCamera(xe);if(q.isPointLight){let Y=G.camera,pe=G.matrix,ve=q.distance||Y.far;ve!==Y.far&&(Y.far=ve,Y.updateProjectionMatrix()),to.setFromMatrixPosition(q.matrixWorld),Y.position.copy(to),fd.copy(Y.position),fd.add(XS[xe]),Y.up.copy(KS[xe]),Y.lookAt(fd),Y.updateMatrixWorld(),pe.makeTranslation(-to.x,-to.y,-to.z),Tg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Tg,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(xe);r.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),U.viewport(r)}n=G.getFrustum(xe),A(_,b,Ze,q,_e,this.type)}G.isPointLightShadow!==!0&&this.type===Is&&T(G,b),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,k,P)};function T(S,_){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mn(a.x,a.y,{format:ta,type:ni}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function E(S,_,b,R){let k=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)k=P;else if(k=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=k.uuid,L=_.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let V=O[L];V===void 0&&(V=k.clone(),O[L]=V,_.addEventListener("dispose",v)),k=V}if(k.visible=_.visible,k.wireframe=_.wireframe,R===Is?k.side=_.shadowSide!==null?_.shadowSide:_.side:k.side=_.shadowSide!==null?_.shadowSide:h[_.side],k.alphaMap=_.alphaMap,k.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,k.map=_.map,k.clipShadows=_.clipShadows,k.clippingPlanes=_.clippingPlanes,k.clipIntersection=_.clipIntersection,k.displacementMap=_.displacementMap,k.displacementScale=_.displacementScale,k.displacementBias=_.displacementBias,k.wireframeLinewidth=_.wireframeLinewidth,k.linewidth=_.linewidth,b.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let U=i.properties.get(k);U.light=b}return k}function A(S,_,b,R,k,P){if(S.visible===!1)return;if(S.layers.test(k)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Is)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let O=e.update(S),V=S.material;if(Array.isArray(V)){let q=O.groups;for(let G=0,J=q.length;G<J;G++){let j=q[G],Z=V[j.materialIndex];if(Z&&Z.visible){let _e=E(S,Z,R,P);S.onBeforeShadow(i,S,_,b,O,_e,j),i.renderBufferDirect(b,null,O,_e,S,j),S.onAfterShadow(i,S,_,b,O,_e,j)}}}else if(V.visible){let q=E(S,V,R,P);S.onBeforeShadow(i,S,_,b,O,q,null),i.renderBufferDirect(b,null,O,q,S,null),S.onAfterShadow(i,S,_,b,O,q,null)}}let L=S.children;for(let O=0,V=L.length;O<V;O++)A(L[O],_,b,R,k,P)}function v(S){S.target.removeEventListener("dispose",v);for(let b in c){let R=c[b],k=S.target.uuid;k in R&&(R[k].dispose(),delete R[k])}}}function YS(i,e){function t(){let C=!1,W=new Ye,ee=null,ne=new Ye(0,0,0,0);return{setMask:function(ue){ee!==ue&&!C&&(i.colorMask(ue,ue,ue,ue),ee=ue)},setLocked:function(ue){C=ue},setClear:function(ue,he,De,te,He){He===!0&&(ue*=te,he*=te,De*=te),W.set(ue,he,De,te),ne.equals(W)===!1&&(i.clearColor(ue,he,De,te),ne.copy(W))},reset:function(){C=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let C=!1,W=!1,ee=null,ne=null,ue=null;return{setReversed:function(he){if(W!==he){let De=e.get("EXT_clip_control");he?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),W=he;let te=ue;ue=null,this.setClear(te)}},getReversed:function(){return W},setTest:function(he){he?me(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(he){ee!==he&&!C&&(i.depthMask(he),ee=he)},setFunc:function(he){if(W&&(he=Qm[he]),ne!==he){switch(he){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=he}},setLocked:function(he){C=he},setClear:function(he){ue!==he&&(ue=he,W&&(he=1-he),i.clearDepth(he))},reset:function(){C=!1,ee=null,ne=null,ue=null,W=!1}}}function a(){let C=!1,W=null,ee=null,ne=null,ue=null,he=null,De=null,te=null,He=null;return{setTest:function(Te){C||(Te?me(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Te){W!==Te&&!C&&(i.stencilMask(Te),W=Te)},setFunc:function(Te,de,Ve){(ee!==Te||ne!==de||ue!==Ve)&&(i.stencilFunc(Te,de,Ve),ee=Te,ne=de,ue=Ve)},setOp:function(Te,de,Ve){(he!==Te||De!==de||te!==Ve)&&(i.stencilOp(Te,de,Ve),he=Te,De=de,te=Ve)},setLocked:function(Te){C=Te},setClear:function(Te){He!==Te&&(i.clearStencil(Te),He=Te)},reset:function(){C=!1,W=null,ee=null,ne=null,ue=null,he=null,De=null,te=null,He=null}}}let s=new t,r=new n,o=new a,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,T=null,E=null,A=null,v=null,S=null,_=null,b=new Ee(0,0,0),R=0,k=!1,P=null,U=null,L=null,O=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=J>=2);let Z=null,_e={},xe=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),Y=new Ye().fromArray(xe),pe=new Ye().fromArray(Ze);function ve(C,W,ee,ne){let ue=new Uint8Array(4),he=i.createTexture();i.bindTexture(C,he),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ee;De++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(W+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return he}let Ie={};Ie[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(i.DEPTH_TEST),r.setFunc(ds),ft(!1),Xn(Rh),me(i.CULL_FACE),St(Ia);function me(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ge(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Rt(C,W){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===W&&d[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),d[i.DRAW_FRAMEBUFFER]=W,d[i.READ_FRAMEBUFFER]=W,!0):d[C]===W?!1:(i.bindFramebuffer(C,W),d[C]=W,!0)}function Pe(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function at(C,W){let ee=p,ne=!1;if(C){ee=f.get(W),ee===void 0&&(ee=[],f.set(W,ee));let ue=C.textures;if(ee.length!==ue.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let he=0,De=ue.length;he<De;he++)ee[he]=i.COLOR_ATTACHMENT0+he;ee.length=ue.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function dt(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let Qe={[La]:i.FUNC_ADD,[xm]:i.FUNC_SUBTRACT,[bm]:i.FUNC_REVERSE_SUBTRACT};Qe[vm]=i.MIN,Qe[ym]=i.MAX;let Vt={[Mm]:i.ZERO,[Sm]:i.ONE,[Tm]:i.SRC_COLOR,[Ph]:i.SRC_ALPHA,[Cm]:i.SRC_ALPHA_SATURATE,[km]:i.DST_COLOR,[wm]:i.DST_ALPHA,[Am]:i.ONE_MINUS_SRC_COLOR,[Lh]:i.ONE_MINUS_SRC_ALPHA,[Rm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Im]:i.CONSTANT_COLOR,[Pm]:i.ONE_MINUS_CONSTANT_COLOR,[Lm]:i.CONSTANT_ALPHA,[Dm]:i.ONE_MINUS_CONSTANT_ALPHA};function St(C,W,ee,ne,ue,he,De,te,He,Te){if(C===Ia){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(me(i.BLEND),g=!0),C!==_m){if(C!==m||Te!==k){if((T!==La||v!==La)&&(i.blendEquation(i.FUNC_ADD),T=La,v=La),Te)switch(C){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",C);break}else switch(C){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",C);break}E=null,A=null,S=null,_=null,b.set(0,0,0),R=0,m=C,k=Te}return}ue=ue||W,he=he||ee,De=De||ne,(W!==T||ue!==v)&&(i.blendEquationSeparate(Qe[W],Qe[ue]),T=W,v=ue),(ee!==E||ne!==A||he!==S||De!==_)&&(i.blendFuncSeparate(Vt[ee],Vt[ne],Vt[he],Vt[De]),E=ee,A=ne,S=he,_=De),(te.equals(b)===!1||He!==R)&&(i.blendColor(te.r,te.g,te.b,He),b.copy(te),R=He),m=C,k=!1}function In(C,W){C.side===Bn?Ge(i.CULL_FACE):me(i.CULL_FACE);let ee=C.side===un;W&&(ee=!ee),ft(ee),C.blending===Oi&&C.transparent===!1?St(Ia):St(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),s.setMask(C.colorWrite);let ne=C.stencilWrite;o.setTest(ne),ne&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),xn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(C){P!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),P=C)}function Xn(C){C!==pm?(me(i.CULL_FACE),C!==U&&(C===Rh?i.cullFace(i.BACK):C===mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),U=C}function jt(C){C!==L&&(G&&i.lineWidth(C),L=C)}function xn(C,W,ee){C?(me(i.POLYGON_OFFSET_FILL),(O!==W||V!==ee)&&(O=W,V=ee,r.getReversed()&&(W=-W,ee=-ee),i.polygonOffset(W,ee))):Ge(i.POLYGON_OFFSET_FILL)}function Pn(C){C?me(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function Ln(C){C===void 0&&(C=i.TEXTURE0+q-1),Z!==C&&(i.activeTexture(C),Z=C)}function D(C,W,ee){ee===void 0&&(Z===null?ee=i.TEXTURE0+q-1:ee=Z);let ne=_e[ee];ne===void 0&&(ne={type:void 0,texture:void 0},_e[ee]=ne),(ne.type!==C||ne.texture!==W)&&(Z!==ee&&(i.activeTexture(ee),Z=ee),i.bindTexture(C,W||Ie[C]),ne.type=C,ne.texture=W)}function Dn(){let C=_e[Z];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function se(){try{i.texSubImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function F(){try{i.texImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function Q(){try{i.texImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function $(C){return h[C]!==void 0?h[C]:i.getParameter(C)}function ie(C,W){h[C]!==W&&(i.pixelStorei(C,W),h[C]=W)}function re(C){Y.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function X(C){pe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),pe.copy(C))}function K(C,W){let ee=c.get(W);ee===void 0&&(ee=new WeakMap,c.set(W,ee));let ne=ee.get(C);ne===void 0&&(ne=i.getUniformBlockIndex(W,C.name),i.uniformBlockBinding(W,ne,ne),ee.set(C,ne))}function ae(C,W,ee){let ue=c.get(W).get(C);l[ue]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,ee),l[ue]=ee)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,_e={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,T=null,E=null,A=null,v=null,S=null,_=null,b=new Ee(0,0,0),R=0,k=!1,P=null,U=null,L=null,O=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:me,disable:Ge,bindFramebuffer:Rt,getBoundFramebuffer:Pe,drawBuffers:at,useProgram:dt,setBlending:St,setMaterial:In,setFlipSided:ft,setCullFace:Xn,setLineWidth:jt,setPolygonOffset:xn,setScissorTest:Pn,activeTexture:Ln,bindTexture:D,unbindTexture:Dn,compressedTexImage2D:pt,compressedTexImage3D:mt,texImage2D:F,texImage3D:Q,pixelStorei:ie,getParameter:$,updateUBOMapping:K,uniformBlockBinding:ae,texStorage2D:w,texStorage3D:y,texSubImage2D:se,texSubImage3D:Nt,compressedTexSubImage2D:Le,compressedTexSubImage3D:ze,scissor:re,viewport:X,reset:be}}function $S(i,e,t,n,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return g?new OffscreenCanvas(w,y):ms("canvas")}function T(w,y,F){let Q=1,$=ze(w);if(($.width>F||$.height>F)&&(Q=F/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ie=Math.floor(Q*$.width),re=Math.floor(Q*$.height);d===void 0&&(d=m(ie,re));let X=y?m(ie,re):d;return X.width=ie,X.height=re,X.getContext("2d").drawImage(w,0,0,ie,re),we("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ie+"x"+re+")."),X}else return"data"in w&&we("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function E(w){return w.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function A(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,y,F,Q,$,ie=!1){if(w!==null){if(i[w]!==void 0)return i[w];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let re;Q&&(re=e.get("EXT_texture_norm16"),re||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=y;if(y===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8),F===i.UNSIGNED_SHORT&&re&&(X=re.R16_EXT),F===i.SHORT&&re&&(X=re.R16_SNORM_EXT)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),y===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8),F===i.UNSIGNED_SHORT&&re&&(X=re.RG16_EXT),F===i.SHORT&&re&&(X=re.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_SHORT&&re&&(X=re.RGB16_EXT),F===i.SHORT&&re&&(X=re.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){let K=ie?mr:We.getTransfer($);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=K===it?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&re&&(X=re.RGBA16_EXT),F===i.SHORT&&re&&(X=re.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(w,y){let F;return w?y===null||y===ti||y===Da?F=i.DEPTH24_STENCIL8:y===en?F=i.DEPTH32F_STENCIL8:y===Ls&&(F=i.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ti||y===Da?F=i.DEPTH_COMPONENT24:y===en?F=i.DEPTH_COMPONENT32F:y===Ls&&(F=i.DEPTH_COMPONENT16),F}function b(w,y){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==ut&&w.minFilter!==Et?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){let y=new WeakRef(w);n.get(w).__ref=y,p.add(y),x.register(w,y,y)}function k(w){let y=n.get(w).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function P(w){L(w.target)}function U(w){O(w.target)}function L(w){w.removeEventListener("dispose",P),k(w),q(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function O(w){w.removeEventListener("dispose",U),k(w),J(w)}function V(){for(let w of p){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):L(y))}p.clear(),h.clear()}function q(w){let y=n.get(w);if(y.__webglInit===void 0)return;let F=w.source,Q=f.get(F);if(Q){let $=Q[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(w),Object.keys(Q).length===0&&f.delete(F)}n.remove(w)}function G(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let F=w.source,Q=f.get(F);delete Q[y.__cacheKey],r.memory.textures--}function J(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&L(F),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let ie=0;ie<y.__webglFramebuffer[$].length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[$][ie]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=w.textures;for(let $=0,ie=Q.length;$<ie;$++){let re=n.get(Q[$]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),r.memory.textures--),n.remove(Q[$])}n.remove(w)}let j=0;function Z(){j=0}function _e(){return j}function xe(w){j=w}function Ze(){let w=j;return w>=a.maxTextures&&we("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,w}function Y(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function pe(w,y){let F=n.get(w);if(w.isVideoTexture&&Nt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let Q=w.image;if(Q===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{St(F,w,y);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function ve(w,y){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){St(F,w,y);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function Ie(w,y){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){St(F,w,y);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function me(w,y){let F=n.get(w);if(w.version>0&&F.__version!==w.version){In(F,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let Ge={[dn]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[fs]:i.MIRRORED_REPEAT},Rt={[ut]:i.NEAREST,[Ps]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Pe={[Wm]:i.NEVER,[Jh]:i.ALWAYS,[Xm]:i.LESS,[Yh]:i.LEQUAL,[Km]:i.EQUAL,[$h]:i.GEQUAL,[qm]:i.GREATER,[Ym]:i.NOTEQUAL};function at(w,y){let F=y.magFilter,Q=y.minFilter;if(y.type===en&&y.format!==oi&&y.format!==fi&&e.has("OES_texture_float_linear")===!1&&((F!==ut||Q!==ut&&Q!==Ps)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=ut,Q=Q!==ut&&Q!==Et&&y.mipmaps.length>0?Ps:ut),i.texParameteri(w,i.TEXTURE_WRAP_S,Ge[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ge[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ge[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Rt[F]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Rt[Q]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ut||y.minFilter!==Wr&&y.minFilter!==di||y.type===en&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function dt(w,y){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",P),R(y));let Q=y.source,$=f.get(Q);$===void 0&&($={},f.set(Q,$));let ie=Y(y);if(ie!==w.__cacheKey){$[ie]===void 0&&($[ie]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,F=!0),$[ie].usedTimes++;let re=$[w.__cacheKey];re!==void 0&&($[w.__cacheKey].usedTimes--,re.usedTimes===0&&G(y)),w.__cacheKey=ie,w.__webglTexture=$[ie].texture}return F}function Qe(w,y,F){return Math.floor(Math.floor(w/F)/y)}function Vt(w,y,F,Q){let ie=w.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,Q,y.data);else{ie.sort((be,C)=>be.start-C.start);let re=0;for(let be=1;be<ie.length;be++){let C=ie[re],W=ie[be],ee=C.start+C.count,ne=Qe(W.start,y.width,4),ue=Qe(C.start,y.width,4);W.start<=ee+1&&ne===ue&&Qe(W.start+W.count-1,y.width,4)===ne?C.count=Math.max(C.count,W.start+W.count-C.start):(++re,ie[re]=W)}ie.length=re+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let be=0,C=ie.length;be<C;be++){let W=ie[be],ee=Math.floor(W.start/4),ne=Math.ceil(W.count/4),ue=ee%y.width,he=Math.floor(ee/y.width),De=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,ue,he,De,te,F,Q,y.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function St(w,y,F){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let $=dt(w,y),ie=y.source;t.bindTexture(Q,w.__webglTexture,i.TEXTURE0+F);let re=n.get(ie);if(ie.version!==re.__version||$===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let te=We.getPrimaries(We.workingColorSpace),He=y.colorSpace===Bi?null:We.getPrimaries(y.colorSpace),Te=y.colorSpace===Bi||te===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let K=T(y.image,!1,a.maxTextureSize);K=Le(y,K);let ae=s.convert(y.format,y.colorSpace),be=s.convert(y.type),C=S(y.internalFormat,ae,be,y.normalized,y.colorSpace,y.isVideoTexture);at(Q,y);let W,ee=y.mipmaps,ne=y.isVideoTexture!==!0,ue=re.__version===void 0||$===!0,he=ie.dataReady,De=b(y,K);if(y.isDepthTexture)C=_(y.format===fi,y.type),ue&&(ne?t.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ae,be,null));else if(y.isDataTexture)if(ee.length>0){ne&&ue&&t.texStorage2D(i.TEXTURE_2D,De,C,ee[0].width,ee[0].height);for(let te=0,He=ee.length;te<He;te++)W=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,W.width,W.height,ae,be,W.data):t.texImage2D(i.TEXTURE_2D,te,C,W.width,W.height,0,ae,be,W.data);y.generateMipmaps=!1}else ne?(ue&&t.texStorage2D(i.TEXTURE_2D,De,C,K.width,K.height),he&&Vt(y,K,ae,be)):t.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ae,be,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ne&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,C,ee[0].width,ee[0].height,K.depth);for(let te=0,He=ee.length;te<He;te++)if(W=ee[te],y.format!==zn)if(ae!==null)if(ne){if(he)if(y.layerUpdates.size>0){let Te=rd(W.width,W.height,y.format,y.type);for(let de of y.layerUpdates){let Ve=W.data.subarray(de*Te/W.data.BYTES_PER_ELEMENT,(de+1)*Te/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,de,W.width,W.height,1,ae,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,W.width,W.height,K.depth,ae,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,W.width,W.height,K.depth,0,W.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,W.width,W.height,K.depth,ae,be,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,W.width,W.height,K.depth,0,ae,be,W.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ne&&ue&&t.texStorage2D(i.TEXTURE_2D,De,C,ee[0].width,ee[0].height);for(let te=0,He=ee.length;te<He;te++)W=ee[te],y.format!==zn?ae!==null?ne?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,W.width,W.height,ae,W.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,W.width,W.height,0,W.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,W.width,W.height,ae,be,W.data):t.texImage2D(i.TEXTURE_2D,te,C,W.width,W.height,0,ae,be,W.data)}else if(y.isDataArrayTexture)if(ne){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,C,K.width,K.height,K.depth),he)if(y.layerUpdates.size>0){let te=rd(K.width,K.height,y.format,y.type);for(let He of y.layerUpdates){let Te=K.data.subarray(He*te/K.data.BYTES_PER_ELEMENT,(He+1)*te/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,K.width,K.height,1,ae,be,Te)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ae,be,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,ae,be,K.data);else if(y.isData3DTexture)ne?(ue&&t.texStorage3D(i.TEXTURE_3D,De,C,K.width,K.height,K.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ae,be,K.data)):t.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,ae,be,K.data);else if(y.isFramebufferTexture){if(ue)if(ne)t.texStorage2D(i.TEXTURE_2D,De,C,K.width,K.height);else{let te=K.width,He=K.height;for(let Te=0;Te<De;Te++)t.texImage2D(i.TEXTURE_2D,Te,C,te,He,0,ae,be,null),te>>=1,He>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==te){te.appendChild(K),h.add(y),te.onpaint=Ve=>{let Ct=Ve.changedElements;for(let Kn of h)Ct.includes(Kn.image)&&(Kn.needsUpdate=!0)},te.requestPaint();return}let He;try{He=te.getElementImageDefaultSize(K)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;te.requestPaint();return}let Te=Math.ceil(He.width),de=Math.ceil(He.height);if(Te===0||de===0)return;(ue||w.__width!==Te||w.__height!==de)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,de,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Te,w.__height=de),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Te,height:de}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&ue){let te=ze(ee[0]);t.texStorage2D(i.TEXTURE_2D,De,C,te.width,te.height)}for(let te=0,He=ee.length;te<He;te++)W=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae,be,W):t.texImage2D(i.TEXTURE_2D,te,C,ae,be,W);y.generateMipmaps=!1}else if(ne){if(ue){let te=ze(K);t.texStorage2D(i.TEXTURE_2D,De,C,te.width,te.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,be,K)}else t.texImage2D(i.TEXTURE_2D,0,C,ae,be,K);E(y)&&y.mipmapsAutoUpdate===!0&&A(Q),re.__version=ie.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function In(w,y,F){if(y.image.length!==6)return;let Q=dt(w,y),$=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let ie=n.get($);if($.version!==ie.__version||Q===!0){t.activeTexture(i.TEXTURE0+F);let re=We.getPrimaries(We.workingColorSpace),X=y.colorSpace===Bi?null:We.getPrimaries(y.colorSpace),K=y.colorSpace===Bi||re===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ae=y.isCompressedTexture||y.image[0].isCompressedTexture,be=y.image[0]&&y.image[0].isDataTexture,C=[];for(let de=0;de<6;de++)!ae&&!be?C[de]=T(y.image[de],!0,a.maxCubemapSize):C[de]=be?y.image[de].image:y.image[de],C[de]=Le(y,C[de]);let W=C[0],ee=s.convert(y.format,y.colorSpace),ne=s.convert(y.type),ue=S(y.internalFormat,ee,ne,y.normalized,y.colorSpace),he=y.isVideoTexture!==!0,De=ie.__version===void 0||Q===!0,te=$.dataReady,He=b(y,W);at(i.TEXTURE_CUBE_MAP,y);let Te;if(y.isDepthTexture){if(ue=_(y.format===fi,y.type),De)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,W.width,W.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ue,W.width,W.height,0,ee,ne,null)}else if(ae){he&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ue,W.width,W.height);for(let de=0;de<6;de++){Te=C[de].mipmaps;for(let Ve=0;Ve<Te.length;Ve++){let Ct=Te[Ve];y.format!==zn?ee!==null?he?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,Ct.width,Ct.height,ee,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,ue,Ct.width,Ct.height,0,Ct.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,Ct.width,Ct.height,ee,ne,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,ue,Ct.width,Ct.height,0,ee,ne,Ct.data)}}}else{if(Te=y.mipmaps,he&&De){Te.length>0&&He++;let de=ze(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ue,de.width,de.height)}for(let de=0;de<6;de++)if(be){he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,C[de].width,C[de].height,ee,ne,C[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ue,C[de].width,C[de].height,0,ee,ne,C[de].data);for(let Ve=0;Ve<Te.length;Ve++){let Kn=Te[Ve].image[de].image;he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,Kn.width,Kn.height,ee,ne,Kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,ue,Kn.width,Kn.height,0,ee,ne,Kn.data)}}else{he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ee,ne,C[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ue,ee,ne,C[de]);for(let Ve=0;Ve<Te.length;Ve++){let Ct=Te[Ve];he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,ee,ne,Ct.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,ue,ee,ne,Ct.image[de])}}}E(y)&&y.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ie.__version=$.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ft(w,y,F,Q,$,ie){let re=s.convert(F.format,F.colorSpace),X=s.convert(F.type),K=S(F.internalFormat,re,X,F.normalized,F.colorSpace),ae=n.get(y),be=n.get(F);if(be.__renderTarget=y,!ae.__hasExternalTextures){let C=Math.max(1,y.width>>ie),W=Math.max(1,y.height>>ie);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ie,K,C,W,y.depth,0,re,X,null):t.texImage2D($,ie,K,C,W,0,re,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,$,be.__webglTexture,0,mt(y)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,$,be.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(w,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let Q=y.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,ie=_(y.stencilBuffer,$),re=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(y),ie,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(y),ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,w)}else{let Q=y.textures;for(let $=0;$<Q.length;$++){let ie=Q[$],re=s.convert(ie.format,ie.colorSpace),X=s.convert(ie.type),K=S(ie.internalFormat,re,X,ie.normalized,ie.colorSpace);se(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(y),K,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(w,y,F){let Q=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(y.depthTexture);$.__renderTarget=y;let ie=Q?y.depthTexture.image[0]:y.depthTexture.image;(!$.__webglTexture||ie.width!==y.width||ie.height!==y.height)&&(ie.width=y.width,ie.height=y.height,y.depthTexture.needsUpdate=!0),Q?me(y.depthTexture,0):pe(y.depthTexture,0);let re=$.__webglTexture,X=mt(y),K=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ae=y.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===oi)se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,K,re,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ae,K,re,0);else if(y.depthTexture.format===fi)se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,K,re,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ae,K,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xn(w){let y=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=Q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)jt(y.__webglFramebuffer[Q],w,Q);else w.texture.mipmaps.length>0?jt(y.__webglFramebuffer[0],w,0):jt(y.__webglFramebuffer,w,0);else if(F){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),Xn(y.__webglDepthbuffer[Q],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ie)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Xn(y.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(w,y,F){let Q=n.get(w);y!==void 0&&ft(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&xn(w)}function Ln(w){let y=w.texture,F=n.get(w),Q=n.get(y);w.addEventListener("dispose",U),R(w);let $=w.textures,ie=w.isWebGLCubeRenderTarget===!0,re=$.length>1;if(re||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,r.memory.textures++),ie){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let K=0;K<y.mipmaps.length;K++)F.__webglFramebuffer[X][K]=i.createFramebuffer()}else F.__webglFramebuffer[X]=i.createFramebuffer()}else{if(y.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)F.__webglFramebuffer[X]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(re)for(let X=0,K=$.length;X<K;X++){let ae=n.get($[X]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),r.memory.textures++)}if(w.samples>0&&se(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<$.length;X++){let K=$[X];F.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let ae=s.convert(K.format,K.colorSpace),be=s.convert(K.type),C=S(K.internalFormat,ae,be,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),W=mt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,F.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Xn(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),at(i.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)ft(F.__webglFramebuffer[X][K],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else ft(F.__webglFramebuffer[X],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);E(y)?A(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(re){for(let X=0,K=$.length;X<K;X++){let ae=$[X],be=n.get(ae),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,be.__webglTexture),at(C,ae),ft(F.__webglFramebuffer,w,ae,i.COLOR_ATTACHMENT0+X,C,0),E(ae)&&A(C)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(X=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Q.__webglTexture),at(X,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)ft(F.__webglFramebuffer[K],w,y,i.COLOR_ATTACHMENT0,X,K);else ft(F.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,X,0);E(y)?A(X):y.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&xn(w)}function D(w){let y=w.textures;for(let F=0,Q=y.length;F<Q;F++){let $=y[F];if(E($)&&$.mipmapsAutoUpdate===!0){let ie=v(w),re=n.get($).__webglTexture;t.bindTexture(ie,re),A(ie),t.unbindTexture()}}}let Dn=[];function pt(w){if(w.samples>0){if(se(w)===!1){let y=w.textures,F=w.width,Q=w.height,$=i.COLOR_BUFFER_BIT,ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(w),X=y.length>1;if(X)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);let be=n.get(y[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,F,Q,0,0,F,Q,$,i.NEAREST),l===!0&&(Dn.length=0,Dn.push(i.COLOR_ATTACHMENT0+ae),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Dn.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);let be=n.get(y[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function mt(w){return Math.min(a.maxSamples,w.samples)}function se(w){let y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Nt(w){let y=r.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function Le(w,y){let F=w.colorSpace,Q=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==rn&&F!==Bi&&(We.getTransfer(F)===it?(Q!==zn||$!==mn)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",F)),y}function ze(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=Z,this.getTextureUnits=_e,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=Ie,this.setTextureCube=me,this.rebindTextures=Pn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=se,this.dispose=V}function JS(i,e){function t(n,a=Bi){let s,r=We.getTransfer(a);if(n===mn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Gl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===Kh)return i.RGB;if(n===zn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===ta)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===Xr||n===Kr||n===qr||n===Yr)if(r===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===$l||n===Jl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Ql||n===ec||n===tc||n===nc||n===$r||n===ic)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zl||n===Ql)return r===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ec)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return s.COMPRESSED_R11_EAC;if(n===nc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return s.COMPRESSED_RG11_EAC;if(n===ic)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===sc||n===rc||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ac)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===bc||n===vc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xc)return r===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===Jr||n===Sc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Da?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ZS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:ZS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends ei{constructor(e,t){super();let n=this,a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new yd,m={},T=t.getContextAttributes(),E=null,A=null,v=[],S=[],_=new Fe,b=null,R=null,k=new Pt;k.viewport=new Ye;let P=new Pt;P.viewport=new Ye;let U=[k,P],L=new Nl,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=v[Y];return pe===void 0&&(pe=new xs,v[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=v[Y];return pe===void 0&&(pe=new xs,v[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=v[Y];return pe===void 0&&(pe=new xs,v[Y]=pe),pe.getHandSpace()};function q(Y){let pe=S.indexOf(Y.inputSource);if(pe===-1)return;let ve=v[pe];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||r),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",G),a.removeEventListener("inputsourceschange",J);for(let Y=0;Y<v.length;Y++){let pe=S[Y];pe!==null&&(S[Y]=null,v[Y].disconnect(pe))}O=null,V=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(E),f=null,d=null,h=null,a=null,A=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(E=e.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",G),a.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ie=null,me=null;T.depth&&(me=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=T.stencil?fi:oi,Ie=T.stencil?Da:ti);let Ge={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ge),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new Mn(d.textureWidth,d.textureHeight,{format:zn,type:mn,depthTexture:new Ci(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,t,ve),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Mn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Ze.setContext(a),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let pe=0;pe<Y.removed.length;pe++){let ve=Y.removed[pe],Ie=S.indexOf(ve);Ie>=0&&(S[Ie]=null,v[Ie].disconnect(ve))}for(let pe=0;pe<Y.added.length;pe++){let ve=Y.added[pe],Ie=S.indexOf(ve);if(Ie===-1){for(let Ge=0;Ge<v.length;Ge++)if(Ge>=S.length){S.push(ve),Ie=Ge;break}else if(S[Ge]===null){S[Ge]=ve,Ie=Ge;break}if(Ie===-1)break}let me=v[Ie];me&&me.connect(ve)}}function j(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let pe=Y.near,ve=Y.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),L.near=P.near=k.near=pe,L.far=P.far=k.far=ve,(O!==L.near||V!==L.far)&&(a.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,V=L.far),L.layers.mask=Y.layers.mask|6,k.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Ie=Y.parent,me=L.cameras;j(L,Ie);for(let Ge=0;Ge<me.length;Ge++)j(me[Ge],Ie);L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,L,Ie)};function Z(Y,pe,ve){ve===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ta*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return m[Y]};let _e=null;function xe(Y,pe){if(u=pe.getViewerPose(c||r),p=pe,u!==null){let ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let Ie=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,Ie=!0);for(let Pe=0;Pe<ve.length;Pe++){let at=ve[Pe],dt=null;if(f!==null)dt=f.getViewport(at);else{let Vt=h.getViewSubImage(d,at);dt=Vt.viewport,Pe===0&&(e.setRenderTargetTextures(A,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(A))}let Qe=U[Pe];Qe===void 0&&(Qe=new Pt,Qe.layers.enable(Pe),Qe.viewport=new Ye,U[Pe]=Qe),Qe.matrix.fromArray(at.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(at.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(dt.x,dt.y,dt.width,dt.height),Pe===0&&(L.matrix.copy(Qe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ie===!0&&L.cameras.push(Qe)}let me=a.enabledFeatures;if(me&&me.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Pe=h.getDepthInformation(ve[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(Pe,a.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Pe=0;Pe<ve.length;Pe++){let at=ve[Pe].camera;if(at){let dt=m[at];dt||(dt=new Rr,m[at]=dt);let Qe=h.getCameraImage(at);dt.sourceTexture=Qe}}}}for(let ve=0;ve<v.length;ve++){let Ie=S[ve],me=v[ve];Ie!==null&&me!==void 0&&me.update(Ie,pe,c||r)}_e&&_e(Y,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Ze=new Ag;Ze.setAnimationLoop(xe),this.setAnimationLoop=function(Y){_e=Y},this.dispose=function(){}}},eT=new ke,Ng=new Be;Ng.set(-1,0,0,0,1,0,0,0,1);function tT(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,id(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,T,E,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,A)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===un&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===un&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),E=T.envMap,A=T.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(eT.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ng),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,T){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function nT(i,e,t,n){let a={},s={};function r(T,E){let A=E.program;n.uniformBlockBinding(T,A,a[T.id])}function o(T,E){let A=a[T.id];A===void 0&&(p(T),A=l(T),a[T.id]=A,T.addEventListener("dispose",g));let v=E.program;n.updateUBOMapping(T,v);let S=e.render.frame;s[T.id]!==S&&(c(T),s[T.id]=S)}function l(T){let E=i.createBuffer(),A=T.__size,v=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(T){let E=a[T.id],A=T.uniforms,v=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,_=A.length;S<_;S++){let b=A[S];if(Array.isArray(b))for(let R=0,k=b.length;R<k;R++)u(b[R],S,R,v);else u(b,S,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,E,A,v){if(d(T,E,A,v)===!0){let S=T.__offset,_=T.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let k=_[R],P=x(k,!0);h(k,T.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,T.__data)}}function h(T,E,A){typeof T=="number"||typeof T=="boolean"?E[A]=T:T.isMatrix3?(E[A]=T.elements[0],E[A+1]=T.elements[1],E[A+2]=T.elements[2],E[A+3]=0,E[A+4]=T.elements[3],E[A+5]=T.elements[4],E[A+6]=T.elements[5],E[A+7]=0,E[A+8]=T.elements[6],E[A+9]=T.elements[7],E[A+10]=T.elements[8],E[A+11]=0):ArrayBuffer.isView(T)?E.set(T.subarray(0,E.length-A),A):T.toArray(E,A)}function d(T,E,A,v){let S=T.value,_=E+"_"+A;if(Array.isArray(S)){v[_]===void 0&&(v[_]=[]);let b=v[_],R=!1;for(let k=0;k<S.length;k++)f(S[k],b,k)===!0&&(R=!0);return R}return f(S,v,_)}function f(T,E,A){if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:ArrayBuffer.isView(T)?E[A]=T.slice():E[A]=T.clone(),!0;{let v=E[A];if(typeof T=="number"||typeof T=="boolean"){if(v!==T)return E[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(v.equals(T)===!1)return v.copy(T),!0}}return!1}function p(T){let E=T.uniforms,A=0,v=16;for(let _=0,b=E.length;_<b;_++){let R=Array.isArray(E[_])?E[_]:[E[_]];for(let k=0,P=R.length;k<P;k++){let U=R[k],L=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(E[_])||Array.isArray(U.value),V=A;for(let G=0,J=L.length;G<J;G++){let j=L[G],Z=x(j,O),_e=A%v,xe=_e%Z.boundary,Ze=_e+xe;A+=xe,Ze!==0&&v-Ze<Z.storage&&(A+=v-Ze),G===0&&(V=A),A+=Z.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((A-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let S=A%v;return S>0&&(A+=v-S),T.__size=A,T.__cache={},this}function x(T,E){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):we("WebGLRenderer: Unsupported uniform value type.",T),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(T){let E=T.target;E.removeEventListener("dispose",g),i.deleteBuffer(a[E.id]),delete a[E.id],delete s[E.id]}function m(){for(let T in a)i.deleteBuffer(a[T]);a={},s={}}return{bind:r,update:o,dispose:m}}var iT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function aT(){return mi===null&&(mi=new Ts(iT,16,16,ta,ni),mi.name="DFG_LUT",mi.minFilter=Et,mi.magFilter=Et,mi.wrapS=Un,mi.wrapT=Un,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Pc=class{constructor(e={}){let{canvas:t=$m(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=f,g=new Set([Kl,Xl,Wl]),m=new Set([mn,ti,Ls,Da,Hl,Vl]),T=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,S=null,_=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,P=!1,U=null,L=null,O=null,V=null;this._outputColorSpace=gt;let q=0,G=0,J=null,j=-1,Z=null,_e=new Ye,xe=new Ye,Ze=null,Y=new Ee(0),pe=0,ve=t.width,Ie=t.height,me=1,Ge=null,Rt=null,Pe=new Ye(0,0,ve,Ie),at=new Ye(0,0,ve,Ie),dt=!1,Qe=new Ji,Vt=new Sl,St=!1,In=!1,ft=new ke,Xn=new N,jt=new Ye,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function Ln(){return J===null?me:1}let D=n;function Dn(M,I){return t.getContext(M,I)}let pt,mt,se,Nt,Le,ze,w,y,F,Q,$,ie,re,X,K,ae,be,C,W,ee,ne,ue,he;try{let M={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){let I="webgl2";if(D=Dn(I,M),D===null)throw Dn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(M){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ne("WebGLRenderer: "+M.message),M}function De(){pt=new mM(D),pt.init(),ne=new JS(D,pt),mt=new aM(D,pt,e,ne),se=new YS(D,pt),mt.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),L=D.createFramebuffer(),O=D.createFramebuffer(),V=D.createFramebuffer(),Nt=new xM(D),Le=new NS,ze=new $S(D,pt,se,Le,mt,ne,Nt),w=new pM(k),y=new _b(D),ue=new nM(D,y),F=new gM(D,y,Nt,ue),Q=new vM(D,F,y,ue,Nt),C=new bM(D,mt,ze),K=new sM(Le),$=new DS(k,w,pt,mt,ue,K),ie=new tT(k,Le),re=new OS,X=new VS(pt),be=new tM(k,w,se,Q,p,l),ae=new qS(k,Q,mt),he=new nT(D,Nt,mt,se),W=new iM(D,pt,Nt),ee=new _M(D,pt,Nt),Nt.programs=$.programs,k.capabilities=mt,k.extensions=pt,k.properties=Le,k.renderLists=re,k.shadowMap=ae,k.state=se,k.info=Nt}x!==mn&&(R=new MM(x,t.width,t.height,o,a,s));let te=new Md(k,D);this.xr=te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=pt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=pt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(M){M===void 0||M===me||(me=M,this.setSize(ve,Ie,!1))},this.getSize=function(M){return M.set(ve,Ie)},this.setSize=function(M,I,H=!0){if(te.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=M,Ie=I,t.width=Math.floor(M*me),t.height=Math.floor(I*me),H===!0&&(t.style.width=M+"px",t.style.height=I+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(ve*me,Ie*me).floor()},this.setDrawingBufferSize=function(M,I,H){ve=M,Ie=I,me=H,t.width=Math.floor(M*H),t.height=Math.floor(I*H),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(x===mn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(_e)},this.getViewport=function(M){return M.copy(Pe)},this.setViewport=function(M,I,H,B){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,I,H,B),se.viewport(_e.copy(Pe).multiplyScalar(Ln()).round())},this.getScissor=function(M){return M.copy(at)},this.setScissor=function(M,I,H,B){M.isVector4?at.set(M.x,M.y,M.z,M.w):at.set(M,I,H,B),se.scissor(xe.copy(at).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(M){se.setScissorTest(dt=M)},this.setOpaqueSort=function(M){Ge=M},this.setTransparentSort=function(M){Rt=M},this.getClearColor=function(M){return M.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,H=!0){let B=0;if(M){let z=!1;if(J!==null){let oe=J.texture.format;z=g.has(oe)}if(z){let oe=J.texture.type,ye=m.has(oe),le=be.getClearColor(),ge=be.getClearAlpha(),Re=le.r,Oe=le.g,et=le.b;ye?(T[0]=Re,T[1]=Oe,T[2]=et,T[3]=ge,D.clearBufferuiv(D.COLOR,0,T)):(E[0]=Re,E[1]=Oe,E[2]=et,E[3]=ge,D.clearBufferiv(D.COLOR,0,E))}else B|=D.COLOR_BUFFER_BIT}I&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",de,!1),R!==null&&R.dispose(),be.dispose(),re.dispose(),X.dispose(),ze.dispose(),Le.dispose(),w.dispose(),Q.dispose(),F.dispose(),ue.dispose(),he.dispose(),$.dispose(),te.dispose(),te.removeEventListener("sessionstart",mp),te.removeEventListener("sessionend",gp),da.stop()};function He(M){M.preventDefault(),gr("WebGLRenderer: Context Lost."),P=!0}function Te(){gr("WebGLRenderer: Context Restored."),P=!1;let M=Nt.autoReset,I=ae.enabled,H=ae.autoUpdate,B=ae.needsUpdate,z=ae.type;De(),Nt.autoReset=M,ae.enabled=I,ae.autoUpdate=H,ae.needsUpdate=B,ae.type=z}function de(M){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ve(M){let I=M.target;I.removeEventListener("dispose",Ve),Ct(I)}function Ct(M){Kn(M),Le.remove(M)}function Kn(M){let I=Le.get(M).programs;I!==void 0&&(I.forEach(function(H){$.releaseProgram(H)}),(M.isShaderMaterial||M.isNodeMaterial)&&$.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,H,B,z,oe){I===null&&(I=xn);let ye=z.isMesh&&z.matrixWorld.determinantAffine()<0,le=cx(M,I,H,B,z);se.setMaterial(B,ye);let ge=H.index,Re=1;if(B.wireframe===!0){if(ge=F.getWireframeAttribute(H),ge===void 0)return;Re=2}let Oe=H.drawRange,et=H.attributes.position,Se=Oe.start*Re,Ke=(Oe.start+Oe.count)*Re;oe!==null&&(Se=Math.max(Se,oe.start*Re),Ke=Math.min(Ke,(oe.start+oe.count)*Re)),ge!==null?(Se=Math.max(Se,0),Ke=Math.min(Ke,ge.count)):et!=null&&(Se=Math.max(Se,0),Ke=Math.min(Ke,et.count));let Tt=Ke-Se;if(Tt<0||Tt===1/0)return;ue.setup(z,B,le,H,ge);let ct,lt=W;if(ge!==null&&(ct=y.get(ge),lt=ee,lt.setIndex(ct)),z.isMesh)B.wireframe===!0?(se.setLineWidth(B.wireframeLinewidth*Ln()),lt.setMode(D.LINES)):lt.setMode(D.TRIANGLES);else if(z.isLine){let Yt=B.linewidth;Yt===void 0&&(Yt=1),se.setLineWidth(Yt*Ln()),z.isLineSegments?lt.setMode(D.LINES):z.isLineLoop?lt.setMode(D.LINE_LOOP):lt.setMode(D.LINE_STRIP)}else z.isPoints?lt.setMode(D.POINTS):z.isSprite&&lt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))lt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Yt=z._multiDrawStarts,Me=z._multiDrawCounts,an=z._multiDrawCount,nt=ge?y.get(ge).bytesPerElement:1,fa=Le.get(B).currentProgram.getUniforms();for(let $t=0;$t<an;$t++)fa.setValue(D,"_gl_DrawID",$t),lt.render(Yt[$t]/nt,Me[$t])}else if(z.isInstancedMesh)lt.renderInstances(Se,Tt,z.count);else if(H.isInstancedBufferGeometry){let Yt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Me=Math.min(H.instanceCount,Yt);lt.renderInstances(Se,Tt,Me)}else lt.render(Se,Tt)};function pp(M,I,H,B){U!==null&&M.isNodeMaterial&&U.setObject(B,M),St===!0&&K.setState(M,H,!1),M.transparent===!0&&M.side===Bn&&M.forceSinglePass===!1?(M.side=un,M.needsUpdate=!0,tr(M,I,B),M.side=ui,M.needsUpdate=!0,tr(M,I,B),M.side=Bn):tr(M,I,B)}this.compile=function(M,I,H=null){H===null&&(H=M),U!==null&&U.renderStart(M,I,H),S=X.get(H),S.init(I),b.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),M!==H&&M.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),In=this.localClippingEnabled,St=K.init(this.clippingPlanes,In),St===!0&&K.setGlobalState(this.clippingPlanes,I),U!==null&&ae.render(S.state.shadowsArray,H,I);let B=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let oe=z.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let le=oe[ye];pp(le,H,I,z),B.add(le)}else pp(oe,H,I,z),B.add(oe)}),S=b.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(M,I,H=null){let B=this.compile(M,I,H);return new Promise(z=>{function oe(){if(B.forEach(function(ye){let ge=Le.get(ye).currentProgram;(ge===void 0||ge.isReady())&&B.delete(ye)}),B.size===0){z(M);return}setTimeout(oe,10)}pt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Xu=null;function ox(M){Xu&&Xu(M)}function mp(){da.stop()}function gp(){da.start()}let da=new Ag;da.setAnimationLoop(ox),typeof self<"u"&&da.setContext(self),this.setAnimationLoop=function(M){Xu=M,te.setAnimationLoop(M),M===null?da.stop():da.start()},te.addEventListener("sessionstart",mp),te.addEventListener("sessionend",gp),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(M,I);let H=te.enabled===!0&&te.isPresenting===!0,B=R!==null&&(J===null||H)&&R.begin(k,J);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(I),I=te.getCamera()),M.isScene===!0&&M.onBeforeRender(k,M,I,J),S=X.get(M,b.length),S.init(I),S.state.textureUnits=ze.getTextureUnits(),b.push(S),ft.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Vt.setFromArrayCamera(I):Qe.setFromProjectionMatrix(ft,On,I.reversedDepth),In=this.localClippingEnabled,St=K.init(this.clippingPlanes,In),v=re.get(M,_.length),v.init(),_.push(v),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ye=k.xr.getDepthSensingMesh();ye!==null&&Ku(ye,I,-1/0,k.sortObjects)}Ku(M,I,0,k.sortObjects),v.finish(),U!==null&&U.updateLights(S.state.lightsArray),k.sortObjects===!0&&v.sort(Ge,Rt),Pn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Pn&&be.addToRenderList(v,M),this.info.autoReset===!0&&this.info.reset(),St===!0&&K.beginShadows();let z=S.state.shadowsArray;if(ae.render(z,M,I),St===!0&&K.endShadows(),(B&&R.hasRenderPass())===!1){let ye=v.opaque,le=v.transmissive;if(S.setupLights(),I.isArrayCamera){let ge=I.cameras;if(le.length>0)for(let Re=0,Oe=ge.length;Re<Oe;Re++){let et=ge[Re];xp(ye,le,M,et)}Pn&&be.render(M);for(let Re=0,Oe=ge.length;Re<Oe;Re++){let et=ge[Re];_p(v,M,et,et.viewport)}}else le.length>0&&xp(ye,le,M,I),Pn&&be.render(M),_p(v,M,I)}J!==null&&G===0&&(ze.updateMultisampleRenderTarget(J),ze.updateRenderTargetMipmap(J)),B&&R.end(k),M.isScene===!0&&M.onAfterRender(k,M,I),ue.resetDefaultState(),j=-1,Z=null,b.pop(),b.length>0?(S=b[b.length-1],ze.setTextureUnits(S.state.textureUnits),St===!0&&K.setGlobalState(k.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,U!==null&&U.renderEnd()};function Ku(M,I,H,B){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let ye=I.isArrayCamera?Vt:Qe;if(!M.frustumCulled||M.intersectsFrustum(ye)){B&&jt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ft);let le=Q.update(M),ge=M.material;ge.visible&&v.push(M,le,ge,H,jt.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let ye=I.isArrayCamera?Vt:Qe;if(!M.frustumCulled||M.intersectsFrustum(ye)){let le=Q.update(M),ge=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),jt.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),jt.copy(le.boundingSphere.center)),jt.applyMatrix4(M.matrixWorld).applyMatrix4(ft)),Array.isArray(ge)){let Re=le.groups;for(let Oe=0,et=Re.length;Oe<et;Oe++){let Se=Re[Oe],Ke=ge[Se.materialIndex];Ke&&Ke.visible&&v.push(M,le,Ke,H,jt.z,Se,I)}}else ge.visible&&v.push(M,le,ge,H,jt.z,null,I)}}}let oe=M.children;for(let ye=0,le=oe.length;ye<le;ye++)Ku(oe[ye],I,H,B)}function _p(M,I,H,B){let{opaque:z,transmissive:oe,transparent:ye}=M;S.setupLightsView(H),St===!0&&K.setGlobalState(k.clippingPlanes,H),B&&se.viewport(_e.copy(B)),z.length>0&&Lo(z,I,H),oe.length>0&&Lo(oe,I,H),ye.length>0&&Lo(ye,I,H),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function xp(M,I,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let Se=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Mn(1,1,{generateMipmaps:!0,type:Se?ni:mn,minFilter:di,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let oe=S.state.transmissionRenderTarget[B.id],ye=B.viewport||_e;oe.setSize(ye.z*k.transmissionResolutionScale,ye.w*k.transmissionResolutionScale);let le=k.getRenderTarget(),ge=k.getActiveCubeFace(),Re=k.getActiveMipmapLevel();k.setRenderTarget(oe),k.getClearColor(Y),pe=k.getClearAlpha(),pe<1&&k.setClearColor(16777215,.5),k.clear(),Pn&&be.render(H);let Oe=k.toneMapping;k.toneMapping=hi;let et=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),St===!0&&K.setGlobalState(k.clippingPlanes,B),Lo(M,H,B),ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ke=0,Tt=I.length;Ke<Tt;Ke++){let ct=I[Ke],{object:lt,geometry:Yt,material:Me,group:an}=ct;if(Me.side===Bn&&lt.layers.test(B.layers)){let nt=Me.side;Me.side=un,Me.needsUpdate=!0,bp(lt,H,B,Yt,Me,an),Me.side=nt,Me.needsUpdate=!0,Se=!0}}Se===!0&&(ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe))}k.setRenderTarget(le,ge,Re),k.setClearColor(Y,pe),et!==void 0&&(B.viewport=et),k.toneMapping=Oe}function Lo(M,I,H){let B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,oe=M.length;z<oe;z++){let ye=M[z],{object:le,geometry:ge,group:Re}=ye,Oe=ye.material;Oe.allowOverride===!0&&B!==null&&(Oe=B),le.layers.test(H.layers)&&bp(le,I,H,ge,Oe,Re)}}function bp(M,I,H,B,z,oe){U!==null&&z.isNodeMaterial&&U.setObject(M,z),M.onBeforeRender(k,I,H,B,z,oe),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(k,I,H,B,M,oe),z.transparent===!0&&z.side===Bn&&z.forceSinglePass===!1?(z.side=un,z.needsUpdate=!0,k.renderBufferDirect(H,I,B,z,M,oe),z.side=ui,z.needsUpdate=!0,k.renderBufferDirect(H,I,B,z,M,oe),z.side=Bn):k.renderBufferDirect(H,I,B,z,M,oe),M.onAfterRender(k,I,H,B,z,oe)}function vp(M){let I=0;for(let H of M)H.texture!==null&&I++;return I}function tr(M,I,H){I.isScene!==!0&&(I=xn);let B=Le.get(M),z=S.state.lights,oe=S.state.shadowsArray,ye=z.state.version,le=$.getParameters(M,z.state,oe,I,H,S.state.lightProbeGridArray),ge=$.getProgramCacheKey(le),Re=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=w.get(M.envMap||B.environment,Oe),B.envMapRotation=B.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",Ve),Re=new Map,B.programs=Re,B.programVariants=new Map);let et=Re.get(ge);if(et!==void 0){if(B.currentProgram===et&&B.lightsStateVersion===ye)return Mp(M,le),et}else le.uniforms=$.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,H,le),M.onBeforeCompile(le,k),et=$.acquireProgram(le,ge),Re.set(ge,et),B.uniforms=le.uniforms;let Se=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Se.clippingPlanes=K.uniform),Mp(M,le),B.needsLights=hx(M),B.lightsStateVersion=ye,B.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.sunLights.value=z.state.sun,Se.sunLightShadows.value=z.state.sunShadow,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.sunShadowMatrix.value=z.state.sunShadowMatrix,Se.sunShadowCascade.value=z.state.sunShadowCascade,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=vp(S.state.lightProbeGridArray),B.currentProgram=et,B.uniformsList=null,et}function lx(M,I,H,B,z){let oe=Le.get(M),ye=oe.currentProgram.id+","+B+","+z,le=oe.programVariants.get(ye);return le===void 0?(le=tr(M,I,H),oe.programVariants.set(ye,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=B,oe.toneMapping=z),le}function yp(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Ns.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Mp(M,I){let H=Le.get(M);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function cx(M,I,H,B,z){I.isScene!==!0&&(I=xn),ze.resetTextureUnits();let oe=I.fog,ye=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,le=J===null?k.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:We.workingColorSpace,ge=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Re=w.get(B.envMap||ye,ge),Oe=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,et=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Se=!!H.morphAttributes.position,Ke=!!H.morphAttributes.normal,Tt=!!H.morphAttributes.color,ct=hi;B.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ct=k.toneMapping);let lt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Yt=lt!==void 0?lt.length:0,Me=Le.get(B),an=S.state.lights;if(St===!0&&(In===!0||M!==Z)){let ht=M===Z&&B.id===j;K.setState(B,M,ht)}let nt=!1,fa=!1;B.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==an.state.version||z.isBatchedMesh&&Me.batching===!1||!z.isBatchedMesh&&Me.batching===!0||z.isBatchedMesh&&Me.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Me.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Me.instancing===!1||!z.isInstancedMesh&&Me.instancing===!0||z.isSkinnedMesh&&Me.skinning===!1||!z.isSkinnedMesh&&Me.skinning===!0||z.isInstancedMesh&&Me.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Me.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Me.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Me.instancingMorph===!1&&z.morphTexture!==null||Me.envMap!==Re||B.fog===!0&&Me.fog!==oe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==K.numPlanes||Me.numIntersection!==K.numIntersection)||Me.vertexAlphas!==Oe||Me.vertexTangents!==et||Me.morphTargets!==Se||Me.morphNormals!==Ke||Me.morphColors!==Tt||Me.morphTargetsCount!==Yt||Me.numLightProbeGrids!==vp(S.state.lightProbeGridArray)?nt=!0:(Me.outputColorSpace!==le||Me.toneMapping!==ct)&&(fa=!0):(nt=!0,Me.__version=B.version);let $t=Me.currentProgram;(nt===!0||fa===!0)&&($t=fa===!0?lx(B,I,z,le,ct):tr(B,I,z),U&&B.isNodeMaterial&&U.onUpdateProgram(B,$t,Me));let Do=!1,Wi=!1,pa=!1,tt=$t.getUniforms(),Gt=Me.uniforms;if(se.useProgram($t.program)&&(Do=!0,Wi=!0,pa=!0),B.id!==j&&(j=B.id,Wi=!0),Do||Z!==M){se.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),tt.setValue(D,"projectionMatrix",M.projectionMatrix),tt.setValue(D,"viewMatrix",M.matrixWorldInverse);let Ut=tt.map.cameraPosition;Ut!==void 0&&Ut.setValue(D,Xn.setFromMatrixPosition(M.matrixWorld)),mt.logarithmicDepthBuffer&&tt.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&tt.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,Wi=!0,pa=!0)}if(Me.needsLights&&(an.state.sunShadowMap.length>0&&tt.setValue(D,"sunShadowMap",an.state.sunShadowMap,ze),an.state.directionalShadowMap.length>0&&tt.setValue(D,"directionalShadowMap",an.state.directionalShadowMap,ze),an.state.spotShadowMap.length>0&&tt.setValue(D,"spotShadowMap",an.state.spotShadowMap,ze),an.state.pointShadowMap.length>0&&tt.setValue(D,"pointShadowMap",an.state.pointShadowMap,ze)),z.isSkinnedMesh){tt.setOptional(D,z,"bindMatrix"),tt.setOptional(D,z,"bindMatrixInverse");let ht=z.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),tt.setValue(D,"boneTexture",ht.boneTexture,ze))}z.isBatchedMesh&&(tt.setOptional(D,z,"batchingTexture"),tt.setValue(D,"batchingTexture",z._matricesTexture,ze),tt.setOptional(D,z,"batchingIdTexture"),tt.setValue(D,"batchingIdTexture",z._indirectTexture,ze),tt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&tt.setValue(D,"batchingColorTexture",z._colorsTexture,ze));let qn=H.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&C.update(z,H,$t),(Wi||Me.receiveShadow!==z.receiveShadow)&&(Me.receiveShadow=z.receiveShadow,tt.setValue(D,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Gt.envMapIntensity.value=I.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=aT()),Wi){if(tt.setValue(D,"toneMappingExposure",k.toneMappingExposure),Me.needsLights&&ux(Gt,pa),oe&&B.fog===!0&&ie.refreshFogUniforms(Gt,oe),ie.refreshMaterialUniforms(Gt,B,me,Ie,S.state.transmissionRenderTarget[M.id]),Me.needsLights&&Me.numLightProbeGrids>0){let ht=A,Ut=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(ht.textures[Ut]=ii.texture,ht.min[Ut]=ii.boundingBox.min,ht.max[Ut]=ii.boundingBox.max,ht.resolution[Ut]=ii.resolution,ht.intensity[Ut]=ii.intensity,Ut++);for(let ii in ht)ht[ii].length=Ut;Gt.probesSH.value=ht.textures,Gt.probesMin.value=ht.min,Gt.probesMax.value=ht.max,Gt.probesResolution.value=ht.resolution,Gt.probesIntensity.value=ht.intensity}Ns.upload(D,yp(Me),Gt,ze)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ns.upload(D,yp(Me),Gt,ze),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&tt.setValue(D,"center",z.center),tt.setValue(D,"modelViewMatrix",z.modelViewMatrix),tt.setValue(D,"normalMatrix",z.normalMatrix),tt.setValue(D,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ht=B.uniformsGroups;for(let Ut=0,ii=ht.length;Ut<ii;Ut++){let Tp=ht[Ut];he.update(Tp,$t),he.bind(Tp,$t)}}return $t}function ux(M,I){M.ambientLightColor.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function hx(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(M,I,H){let B=Le.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Le.get(M.texture).__webglTexture=I,Le.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let H=Le.get(M);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,H=0){J=M,q=I,G=H;let B=null,z=!1,oe=!1;if(M){let le=Le.get(M);if(le.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(D.FRAMEBUFFER,le.__webglFramebuffer),_e.copy(M.viewport),xe.copy(M.scissor),Ze=M.scissorTest,se.viewport(_e),se.scissor(xe),se.setScissorTest(Ze),j=-1;return}else if(le.__webglFramebuffer===void 0)ze.setupRenderTarget(M);else if(le.__hasExternalTextures)ze.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Oe=M.depthTexture;if(le.__boundDepthTexture!==Oe){if(Oe!==null&&Le.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(M)}}let ge=M.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(oe=!0);let Re=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Re[I])?B=Re[I][H]:B=Re[I],z=!0):M.samples>0&&ze.useMultisampledRTT(M)===!1?B=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(Re)?B=Re[H]:B=Re,_e.copy(M.viewport),xe.copy(M.scissor),Ze=M.scissorTest}else _e.copy(Pe).multiplyScalar(me).round(),xe.copy(at).multiplyScalar(me).round(),Ze=dt;if(H!==0&&(B=L),se.bindFramebuffer(D.FRAMEBUFFER,B)&&se.drawBuffers(M,B),se.viewport(_e),se.scissor(xe),se.setScissorTest(Ze),z){let le=Le.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,le.__webglTexture,H)}else if(oe){let le=I;for(let ge=0;ge<M.textures.length;ge++){let Re=Le.get(M.textures[ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ge,Re.__webglTexture,H,le)}}else if(M!==null&&H!==0){let le=Le.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,le.__webglTexture,H)}j=-1};function Sp(M){let I=Le.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=mt.textureFormatReadable(M.format),I.__typeReadable=mt.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,H,B,z,oe,ye,le=0){if(!(M&&M.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(ge=ge[ye]),Array.isArray(ge)&&(ge=ge[0]),ge){let Re=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,ge);try{let Oe=M.textures[le],et=Oe.format,Se=Oe.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);let Ke=Sp(Oe);if(Ke.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-B&&H>=0&&H<=M.height-z&&D.readPixels(I,H,B,z,ne.convert(et),ne.convert(Se),oe)}finally{se.bindFramebuffer(D.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,I,H,B,z,oe,ye,le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(ge=ge[ye]),Array.isArray(ge)&&(ge=ge[0]),ge)if(I>=0&&I<=M.width-B&&H>=0&&H<=M.height-z){let Re=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,ge);let Oe=M.textures[le],et=Oe.format,Se=Oe.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);let Ke=Sp(Oe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(I,H,B,z,ne.convert(et),ne.convert(Se),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(D.READ_FRAMEBUFFER,Re);let ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zm(D,ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Tt),D.deleteSync(ct),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,H=0){let B=Math.pow(2,-H),z=Math.floor(M.image.width*B),oe=Math.floor(M.image.height*B),ye=I!==null?I.x:0,le=I!==null?I.y:0;ze.setTexture2D(M,0),se.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ye,le,z,oe),se.unbindTexture()},this.copyTextureToTexture=function(M,I,H=null,B=null,z=0,oe=0){let ye,le,ge,Re,Oe,et,Se,Ke,Tt,ct=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(H!==null)ye=H.max.x-H.min.x,le=H.max.y-H.min.y,ge=H.isBox3?H.max.z-H.min.z:1,Re=H.min.x,Oe=H.min.y,et=H.isBox3?H.min.z:0;else{let tt=Math.pow(2,-z);ye=Math.floor(M.width*tt),le=Math.floor(M.height*tt),M.isDataArrayTexture?ge=ct.depth:M.isData3DTexture?ge=Math.floor(ct.depth*tt):ge=1,Re=0,Oe=0,et=0}B!==null?(Se=B.x,Ke=B.y,Tt=B.z):(Se=0,Ke=0,Tt=0);let lt=ne.convert(I.format),Yt=ne.convert(I.type),Me;I.isData3DTexture?(ze.setTexture3D(I,0),Me=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ze.setTexture2DArray(I,0),Me=D.TEXTURE_2D_ARRAY):(ze.setTexture2D(I,0),Me=D.TEXTURE_2D),se.activeTexture(D.TEXTURE0),se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),se.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let an=se.getParameter(D.UNPACK_ROW_LENGTH),nt=se.getParameter(D.UNPACK_IMAGE_HEIGHT),fa=se.getParameter(D.UNPACK_SKIP_PIXELS),$t=se.getParameter(D.UNPACK_SKIP_ROWS),Do=se.getParameter(D.UNPACK_SKIP_IMAGES);se.pixelStorei(D.UNPACK_ROW_LENGTH,ct.width),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ct.height),se.pixelStorei(D.UNPACK_SKIP_PIXELS,Re),se.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),se.pixelStorei(D.UNPACK_SKIP_IMAGES,et);let Wi=M.isDataArrayTexture||M.isData3DTexture,pa=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let tt=Le.get(M),Gt=Le.get(I),qn=Le.get(tt.__renderTarget),ht=Le.get(Gt.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,qn.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Ut=0;Ut<ge;Ut++)Wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,z,et+Ut),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,oe,Tt+Ut)),D.blitFramebuffer(Re,Oe,Re+ye,Oe+le,Se,Ke,Se+ye,Ke+le,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Le.has(M)){let tt=Le.get(M),Gt=Le.get(I);se.bindFramebuffer(D.READ_FRAMEBUFFER,O),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let qn=0;qn<ge;qn++)Wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tt.__webglTexture,z,et+qn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tt.__webglTexture,z),pa?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gt.__webglTexture,oe,Tt+qn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Gt.__webglTexture,oe),z!==0?D.blitFramebuffer(Re,Oe,Re+ye,Oe+le,Se,Ke,Se+ye,Ke+le,D.COLOR_BUFFER_BIT,D.NEAREST):pa?D.copyTexSubImage3D(Me,oe,Se,Ke,Tt+qn,Re,Oe,ye,le):D.copyTexSubImage2D(Me,oe,Se,Ke,Re,Oe,ye,le);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pa?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Me,oe,Se,Ke,Tt,ye,le,ge,lt,Yt,ct.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,oe,Se,Ke,Tt,ct.width,ct.height,ge,lt,ct.data):D.texSubImage3D(Me,oe,Se,Ke,Tt,ye,le,ge,lt,Yt,ct):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,Se,Ke,ye,le,lt,Yt,ct.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,Se,Ke,ct.width,ct.height,lt,ct.data):D.texSubImage2D(D.TEXTURE_2D,oe,Se,Ke,ye,le,lt,Yt,ct);se.pixelStorei(D.UNPACK_ROW_LENGTH,an),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nt),se.pixelStorei(D.UNPACK_SKIP_PIXELS,fa),se.pixelStorei(D.UNPACK_SKIP_ROWS,$t),se.pixelStorei(D.UNPACK_SKIP_IMAGES,Do),oe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(Me),se.unbindTexture()},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&ze.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ze.setTextureCube(M,0):M.isData3DTexture?ze.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ze.setTexture2DArray(M,0):ze.setTexture2D(M,0),se.unbindTexture()},this.resetState=function(){q=0,G=0,J=null,se.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};function Ua(i){let e=[i>>>0,(i^2654435769)>>>0,608135816,1];for(let t=0;t<15;t++)na(e);return e}function na(i){let e=(i[0]+i[1]|0)+i[3]|0;return i[3]=i[3]+1|0,i[0]=i[1]^i[1]>>>9,i[1]=i[2]+(i[2]<<3)|0,i[2]=(i[2]<<21|i[2]>>>11)+e|0,(e>>>0)/4294967296}function Sd(i,e){let t=Object.keys(e),n=na(i)*t.reduce((a,s)=>a+e[s],0);for(let a of t)if(n-=e[a],n<0)return a;return t[t.length-1]}function ao(i,e){return 1+(na(i)*2-1)*e}var Bg=45,Td={kritis:1802660212,jarahan:1784771169,jeda:1785029729},Tn=(i,e)=>i[Math.min(e??1,i.length)-1],ro=(i,e)=>i.sekutu[e]??i.tempaan?.[e]??i.raksasa,Oa=i=>i.data.unit.jimat[i.jimat]??{},Uc=(i,e)=>ro(i.data.unit,e).kecepatan*(Oa(i).kali_laju_sekutu??1);function Oc(i,e){let t=i.unit,n=e.level??{},a=t.tick_per_detik,s={};for(let[d,f]of Object.entries(t.kemampuan))(e.kemampuan?.includes(d)??e.nomor>=f.buka)&&(s[d]=Math.round(f.cooldown*a));let r={};for(let[d,f]of Object.entries(t.sekutu))(e.sekutu?.includes(d)??e.nomor>=f.buka)&&(r[d]=0);let o=Tn(t.hero.hp,n.darah),l=Tn(t.gerbang.hp,n.gerbang),c={data:i,nomor:e.nomor,seed:e.seed,acak:Ua(e.seed),tick:0,hasil:"main",majuBilaKosong:e.majuBilaKosong??i.gelombang.gelombang[e.nomor-1].maju_bila_kosong??i.gelombang.aturan.maju_bila_kosong,level:n,gerbangHp:l,gerbangHpMaks:l,hero:{x:t.jalur.hero_awal,hp:o,hpMaks:o,hadap:1,keadaan:"diam",sisa:0,jedaSerang:0,sejakKena:Math.round(t.hero.jeda_pulih*a),beku:0,arah:0,tarik:0,genting:0},musuh:[],idBerikut:1,sekutu:[],panah:[],idSekutu:1,poinHalus:0,levelPoin:e.nomor>=t.poin.buka?n.poin_awal??1:0,jedaPanggil:r,blok:0,jamBlok:0,urutKelompok:0,spandukSisa:-1,jedaKemampuan:s,koin:0,kejadian:[],jimat:e.jimat!==void 0&&Object.keys(t.jimat).includes(e.jimat)?e.jimat:"",acakKritis:Ua(e.seed^Td.kritis),acakJarahan:Ua(e.seed^Td.jarahan),jarahan:[],idJarahan:1,terpungut:{},sisaMenang:-1,bekal:{},tawaran:"",kaliKoin:e.barang?.koin_ganda?t.koin_ganda.kali:1,acakJeda:Ua(e.seed^Td.jeda),waktuBerikut:0,urutMusuh:0,penjaga:[],panahMusuh:[],susulan:[],musuhMati:0};Ad(c);let u=t.pemanah_gerbang;if(u&&n.pemanah_gerbang)for(let d=0;d<Tn(u.banyak,n.pemanah_gerbang);d++)c.penjaga.push({id:d+1,x:u.x[d],sisa:0,jedaSerang:0});for(let d of["emas","revive",...Object.keys(t.barang_tempur.efek)])e.barang?.[d]&&(c.bekal[d]=e.barang[d]);let h=Oa(c).raksasa;return h&&Id(c,h),c}var ot=i=>i.keadaan!=="mati",oo=i=>Math.floor(i.poinHalus/i.data.unit.tick_per_detik),lo=i=>i.levelPoin?i.data.unit.poin.batas[i.levelPoin-1]:0,kd=i=>i.levelPoin?i.data.unit.poin.biaya_naik[i.levelPoin-1]??null:null,zg=i=>Math.floor(i.musuhMati*100/i.data.gelombang.gelombang[i.nomor-1].jumlah),so=i=>i.musuh.reduce((e,t)=>e+(ot(t)?1:0),0);function Gg(i,e){if(i.kejadian=[],i.hasil==="main"){if(i.tawaran){cT(i,e);return}HT(i),i.bonus&&GT(i,i.bonus.pusaran);for(let t of e)hT(i,t);yT(i),dT(i),ST(i);for(let t of i.penjaga)xT(i,t);for(let t of i.sekutu)mT(i,t);bT(i);for(let t of i.musuh)PT(i,t);OT(i),i.musuh=i.musuh.filter(t=>t.keadaan!=="mati"||t.sisa>0),CT(i),i.sekutu=i.sekutu.filter(t=>t.keadaan!=="mati"||t.sisa>0);for(let t in i.jedaPanggil)i.jedaPanggil[t]>0&&i.jedaPanggil[t]--;for(let t in i.jedaKemampuan)i.jedaKemampuan[t]>0&&i.jedaKemampuan[t]--;i.tick++,i.bonus&&i.gerbangHp<=0?(i.gerbangHp=0,i.bonus.gerbangHabis=!0,Fc(i,"menang")):i.gerbangHp<=0?Ug(i,"kalah_gerbang"):sT(i)?(i.hero.keadaan="mati",Ug(i,"kalah_hero")):vT(i)&&so(i)===0&&rT(i)}}function sT(i){let e=i.hero;if(e.genting<0)return!0;if(e.hp>0||e.genting>0)return!1;let t=i.data.unit.hampir_mati;return t?(e.hp=0,e.genting=Math.round((t.kebal+t.rawan)*i.data.unit.tick_per_detik),i.kejadian.push({j:"genting",x:e.x}),!1):!0}function rT(i){let e=i.data.unit;i.sisaMenang=i.sisaMenang<0?Math.round(e.jarahan.tunggu_menang*e.tick_per_detik):i.sisaMenang-1,(i.jarahan.length===0||i.sisaMenang===0)&&Fc(i,"menang")}function Fc(i,e){i.hasil=e,e==="menang"&&(IT(i),i.koin+=i.data.unit.koin_lulus[i.nomor-1]*i.kaliKoin),i.kejadian.push({j:"selesai",hasil:e})}var Gn=(i,e)=>(i.bekal[e]??0)+(i.terpungut[e]??0),Fs=(i,e)=>i.dagangan.find(t=>t.kunci===e&&!t.menunggu_paket)?.harga??null;function Nc(i,e,t){let n=Math.min(i.terpungut[e]??0,t);n&&(i.terpungut[e]-=n);let a=t-n;return a&&(i.bekal[e]-=a),a}var Hg=(i,e)=>Object.keys(i.data.unit.barang_tempur.efek).includes(e);function Rd(i,e){if(!Hg(i,e))return!1;let t=i.data.unit.barang_tempur.efek[e];return t.poin?i.levelPoin>0&&oo(i)<lo(i):i.hero.hp<i.hero.hpMaks||!!t.darah_sekutu&&i.sekutu.some(n=>ot(n)&&n.hp<n.hpMaks)}function oT(i,e){if(i.nomor<i.data.unit.barang_tempur.buka||!Rd(i,e)||Gn(i,e)<1)return;let t=i.data.unit.barang_tempur.efek[e];if(t.darah_hero&&(i.hero.hp=i.hero.hpMaks,i.hero.genting=0),t.darah_sekutu)for(let n of i.sekutu)ot(n)&&(n.hp=n.hpMaks);t.poin&&Vg(i,t.poin),i.kejadian.push({j:"pakai",benda:e,dariBekal:Nc(i,e,1)})}function lT(i,e){let t=Fs(i.data.unit,e);if(t===null||!Hg(i,e)||Gn(i,"emas")<t)return;let n=Nc(i,"emas",t);i.bekal[e]=(i.bekal[e]??0)+1,i.kejadian.push({j:"beli",benda:e,jumlah:1,dariBekal:n})}var Cd=i=>Gn(i,"revive")>0||Gn(i,"emas")>=(Fs(i.data.unit,"revive")??1/0);function Ug(i,e){if(!Cd(i)){Fc(i,e);return}i.tawaran=e,i.kejadian.push({j:"tawaran",sebab:e})}function cT(i,e){for(let n of e)n.j==="gerak"&&(i.hero.arah=n.arah);let t=e.find(n=>n.j==="revive"||n.j==="menyerah");if(t?.j==="menyerah"){let n=i.tawaran;i.tawaran="",Fc(i,n)}else t&&uT(i)}function uT(i){let e=i.data.unit,t=i.hero;Gn(i,"revive")<1&&(i.kejadian.push({j:"beli",benda:"revive",jumlah:1,dariBekal:Nc(i,"emas",Fs(e,"revive")??0)}),i.bekal.revive=(i.bekal.revive??0)+1),i.kejadian.push({j:"pakai",benda:"revive",dariBekal:Nc(i,"revive",1)},{j:"revive",x:t.x}),i.tawaran="",Object.assign(t,{hp:t.hpMaks,keadaan:"diam",sisa:0,tarik:0,beku:0,genting:0}),i.gerbangHp=Math.max(i.gerbangHp,i.gerbangHpMaks*e.revive.bagian_gerbang);for(let n of i.musuh)ot(n)&&Fa(i,n,e.revive.damage,1,e.terpental.jarak,"revive")}function hT(i,e){e.j==="gerak"?i.hero.arah=e.arah:e.j==="kemampuan"?BT(i,e.nama):e.j==="panggil"?pT(i,e.nama):e.j==="naik_poin"?fT(i):e.j==="barang"?oT(i,e.nama):e.j==="beli"&&lT(i,e.nama)}function dT(i){if(!i.levelPoin)return;let e=i.data.unit.poin,t=e.batas[i.levelPoin-1]*i.data.unit.tick_per_detik;i.poinHalus<t&&(i.poinHalus=Math.min(t,i.poinHalus+e.laju[i.levelPoin-1]))}function Vg(i,e){let t=i.data.unit.tick_per_detik;i.poinHalus=Math.min(lo(i)*t,i.poinHalus+e*t)}function jg(i,e){let t=e*i.data.unit.tick_per_detik;return i.poinHalus<t?!1:(i.poinHalus-=t,!0)}function fT(i){let e=kd(i);e===null||!jg(i,e)||(i.levelPoin++,i.kejadian.push({j:"naik_poin",level:i.levelPoin}))}var Bc=(i,e)=>i.data.unit.sekutu[e].tunggal===!0&&i.sekutu.some(t=>t.jenis===e&&ot(t));function pT(i,e){if(i.jedaPanggil[e]!==0||Bc(i,e))return;let t=i.data.unit,n=t.sekutu[e];if(!jg(i,n.biaya))return;i.jedaPanggil[e]=Math.round(n.jeda_panggil*t.tick_per_detik);let a=Id(i,e);i.kejadian.push({j:"panggil",id:a.id,jenis:e,x:a.x})}function Id(i,e,t=i.data.unit.jalur.gerbang){let n=i.data.unit,a=Tn(ro(n,e).hp,i.level[e]),s={id:i.idSekutu++,jenis:e,x:t,hp:a,hpMaks:a,keadaan:"jalan",sisa:0,jedaSerang:0,beku:0};return i.sekutu.push(s),s}var co=(i,e)=>i.data.unit.musuh[e.jenis].terbang===!0;function Pd(i,e,t){let n=null;for(let a of i.musuh)ot(a)&&(t||!co(i,a))&&a.x>=e-i.data.unit.sekutu_umum.toleransi_belakang&&(!n||a.x<n.x)&&(n=a);return n}function mT(i,e){let t=i.data.unit,n=t.tick_per_detik,a=ro(t,e.jenis);if(e.keadaan==="mati"){e.sisa--;return}if(e.beku>0){e.beku--;return}e.jedaSerang>0&&e.jedaSerang--;let s=t.sekutu[e.jenis];if(s?.tempa||s?.pulihkan){_T(i,e,s);return}let r=Pd(i,e.x,a.kecepatan_panah!==void 0),o=r!==null&&r.x-e.x<=a.jangkauan;if(e.keadaan==="serang"){if(--e.sisa>0||(e.keadaan="diam",!r||r.x-e.x>a.jangkauan*t.sekutu_umum.kali_batal))return;let c=Tn(a.damage,i.level[e.jenis]);i.kejadian.push({j:"sekutu_serang",id:e.id,jenis:e.jenis,x:e.x}),a.kecepatan_panah?i.panah.push({id:e.id,x:e.x,sasaran:r.id,damage:c,oleh:"sekutu",kritis:!1}):Fa(i,r,c,1,a.dorong,"sekutu");return}if(o){e.keadaan="diam",e.jedaSerang===0&&(e.keadaan="serang",e.sisa=Math.round(a.ancang*n),e.jedaSerang=Math.round(a.selang*n));return}let l=r!==null&&r.x-e.x<=t.musuh[r.jenis].jangkauan;if(e.x>=t.jalur.hero_maks&&!l){e.keadaan="diam";return}e.keadaan="jalan",e.x+=Uc(i,e.jenis)/n}function gT(i,e,t){let n=null,a=s=>Math.abs(s.x-e.x);for(let s of i.sekutu)s===e||!ot(s)||a(s)>t.jangkauan||(t.tempa?s.jenis!==t.tempa.dari:s.hp>=s.hpMaks)||(!n||(t.tempa?a(s)<a(n):s.hp/s.hpMaks<n.hp/n.hpMaks))&&(n=s);return n}function _T(i,e,t){let n=i.data.unit,a=n.tick_per_detik,s=gT(i,e,t);if(e.keadaan==="serang"){if(--e.sisa>0)return;if(e.keadaan="diam",s&&t.tempa){let o=s.hp/s.hpMaks;s.jenis=t.tempa.jadi,s.hpMaks=Tn(ro(n,s.jenis).hp,i.level[s.jenis]),s.hp=s.hpMaks*o,i.kejadian.push({j:"tempa",id:s.id,oleh:e.id,jenis:s.jenis,x:s.x})}else if(s&&t.pulihkan){let o=Math.min(s.hpMaks-s.hp,Tn(t.pulihkan,i.level[e.jenis]));s.hp+=o,i.kejadian.push({j:"pulih",id:s.id,oleh:e.id,x:s.x,jumlah:o})}return}if(s&&e.jedaSerang===0){e.keadaan="serang",e.sisa=Math.round(t.ancang*a),e.jedaSerang=Math.round(t.selang*a);return}let r=Pd(i,e.x,!0);if(e.x>=n.jalur.hero_maks||r&&r.x-e.x<=t.jangkauan){e.keadaan="diam";return}e.keadaan="jalan",e.x+=Uc(i,e.jenis)/a}function xT(i,e){let t=i.data.unit,n=t.pemanah_gerbang;if(!n)return;e.jedaSerang>0&&e.jedaSerang--;let a=Pd(i,e.x,!0);if(!a||a.x-e.x>n.jangkauan){e.sisa=0;return}if(e.sisa>0){if(--e.sisa>0)return;i.panah.push({id:e.id,x:e.x,sasaran:a.id,damage:Tn(n.damage,i.level.pemanah_gerbang),oleh:"penjaga",kritis:!1}),i.kejadian.push({j:"penjaga_lepas",id:e.id,x:e.x})}else e.jedaSerang===0&&(e.sisa=Math.round(n.ancang*t.tick_per_detik),e.jedaSerang=Math.round(n.selang*t.tick_per_detik))}function bT(i){let e=i.data.unit,t={hero:e.hero.busur.kecepatan_panah,penjaga:e.pemanah_gerbang?.kecepatan_panah};i.panah=i.panah.filter(n=>{let a=i.musuh.find(l=>l.id===n.sasaran);if(!a||!ot(a))return!1;let r=n.oleh==="hero"&&a.x<n.x?-1:1,o=(t[n.oleh]??e.sekutu.pemanah.kecepatan_panah??1)/e.tick_per_detik;return(a.x-n.x)*r>o?(n.x+=r*o,!0):(Fa(i,a,n.damage,r,n.oleh==="sekutu"?e.sekutu.pemanah.dorong:0,n.oleh,n.kritis),!1)})}var Ld=i=>i.data.gelombang.gelombang[i.nomor-1].blok,vT=i=>{let e=Ld(i);return i.blok===e.length-1&&i.urutKelompok>=e[i.blok].kelompok.length};function Ad(i){let e=Ld(i)[i.blok].kelompok[i.urutKelompok];if(!e)return;let t=i.data.unit.tick_per_detik;e.jeda?i.waktuBerikut=Math.max(0,i.jamBlok)+Math.round((e.jeda[0]+na(i.acakJeda)*(e.jeda[1]-e.jeda[0]))*t):i.waktuBerikut=Math.round((e.t??0)*t)}function yT(i){let e=i.data.unit.tick_per_detik,t=Ld(i),n=i.data.gelombang.aturan;i.spandukSisa>=0&&i.spandukSisa--===0&&i.kejadian.push({j:"spanduk",nama:t[i.blok].spanduk??""});let a=t[i.blok];if(i.urutKelompok>=a.kelompok.length){let r=t[i.blok+1];if(!r||r.syarat==="bersih"&&so(i)>0)return;i.blok++,i.urutKelompok=0,i.jamBlok=-Math.round(r.jeda*e),r.spanduk&&(i.spandukSisa=Math.round((n.jeda_spanduk??0)*e)),a=r,Ad(i)}if(i.majuBilaKosong&&so(i)===0){let r=i.waktuBerikut-Math.round(n.jeda_maju_bila_kosong*e);r>i.jamBlok&&(i.jamBlok=r)}let s=n.maks_musuh_hidup??1/0;for(;i.urutKelompok<a.kelompok.length&&i.jamBlok>=i.waktuBerikut;){let{musuh:r,spanduk:o}=a.kelompok[i.urutKelompok];for(o&&i.urutMusuh===0&&so(i)<s&&i.kejadian.push({j:"spanduk",nama:o});i.urutMusuh<r.length&&so(i)<s;)MT(i,r[i.urutMusuh++]);if(i.urutMusuh<r.length)break;i.urutMusuh=0,i.urutKelompok++,Ad(i)}i.jamBlok++}function MT(i,e){let t=i.data.unit,n=t.musuh[e],a={id:i.idBerikut++,jenis:e,x:t.jalur.panjang,hp:n.hp,hpMaks:n.hp,keadaan:"jalan",sisa:0,beku:0,kecepatan:n.kecepatan*ao(i.acak,t.variasi.kecepatan),selang:Math.round(n.selang*ao(i.acak,t.variasi.selang)*t.tick_per_detik),dorong:0,pusing:0,siap:0,...n.gerakan?{gerakan:"",terjawab:0,henti:!1}:{}};i.musuh.push(a),i.kejadian.push({j:"muncul",id:a.id,jenis:e,x:a.x})}function ST(i){let e=i.hero,t=i.data.unit,n=t.tick_per_detik;if(e.sejakKena<Math.round(t.hero.jeda_pulih*n)?e.sejakKena++:e.hp=Math.min(e.hpMaks,e.hp+Tn(t.hero.pulih_per_detik,i.level.darah)/n),e.genting>0&&--e.genting===0&&(e.hp=Math.max(e.hp,1)),e.beku>0){e.beku--;return}if(e.jedaSerang>0&&e.jedaSerang--,e.keadaan==="serang"){if(--e.sisa>0)return;wT(i),e.keadaan="diam";return}let a=t.hero.busur,s=AT(i),r=s?Math.abs(s.x-e.x):1/0,o=i.nomor>=a.buka&&r<=a.jangkauan;if(s&&(o||r<=t.hero.jangkauan*t.hero_menghadap)?e.hadap=s.x>=e.x?1:-1:e.arah!==0&&(e.hadap=e.arah),i.bonus){Og(i,s,!1);return}if(e.tarik>0&&--e.tarik===0&&s&&o){let c=Xg(i);i.panah.push({id:0,x:e.x,sasaran:s.id,damage:Tn(a.damage,i.level.busur)*c,oleh:"hero",kritis:c>1}),i.kejadian.push({j:"panah_lepas",x:e.x,hadap:e.hadap})}let l=s!==null&&co(i,s);if(e.jedaSerang===0&&r<=t.hero.jangkauan&&!l){e.keadaan="serang",e.sisa=Math.round(t.hero.ancang*n),e.jedaSerang=Math.round(t.hero.selang*n);return}e.jedaSerang===0&&s&&o&&(l||!TT(i,s,r))&&(e.tarik=Math.round(a.ancang*n),e.jedaSerang=Math.round(t.hero.selang*n)),Og(i,s,o)}function Og(i,e,t){let n=i.hero;if(n.arah===0){n.keadaan="diam";return}n.keadaan="jalan",n.x=Dd(i,n.x+n.arah*Wg(i,e,t)/i.data.unit.tick_per_detik)}var Dd=(i,e)=>Math.max(i.data.unit.jalur.hero_awal,Math.min(i.data.unit.jalur.hero_maks,e));function Wg(i,e,t){let{hero:n}=i.data.unit;return i.hero.arah>0||e&&e.x<i.hero.x?n.maju:t?n.mundur_membidik:n.mundur}function TT(i,e,t){let{hero:n}=i.data.unit,a=i.hero,s=Math.sign(e.x-a.x),r=(e.keadaan==="jalan"?e.kecepatan:0)*n.selang;return t-s*(r+Dd(i,a.x+a.arah*Wg(i,e,!0)*n.selang)-a.x)<=n.jangkauan}function AT(i){let e=null;for(let t of i.musuh)ot(t)&&(!e||Math.abs(t.x-i.hero.x)<Math.abs(e.x-i.hero.x))&&(e=t);return e}function wT(i){let e=i.hero,t=i.data.unit;i.kejadian.push({j:"tebas",x:e.x,hadap:e.hadap});let n=i.musuh.filter(a=>ot(a)&&!co(i,a)&&(a.x-e.x)*e.hadap>=0&&Math.abs(a.x-e.x)<=t.hero.jangkauan).sort((a,s)=>Math.abs(a.x-e.x)-Math.abs(s.x-e.x)||a.id-s.id).slice(0,t.hero.maks_kena);for(let a of n){let s=Xg(i);Fa(i,a,Tn(t.hero.damage,i.level.pedang)*s,e.hadap,t.terpental.jarak,"hero",s>1)}n.length&&(e.beku=t.hit_stop_tick)}function Xg(i){let e=i.data.unit.kritis;return na(i.acakKritis)<(Oa(i).peluang_kritis??e.peluang)?e.kali:1}function Fa(i,e,t,n,a,s,r=!1){let o=i.data.unit;if(e.hp-=t,i.kejadian.push({j:"kena",id:e.id,x:e.x,damage:t,oleh:s,kritis:r}),e.hp<=0){ET(i,e);return}let l=o.musuh[e.jenis].kali_pental;a===0||l===0||(e.keadaan="terpental",e.sisa=Math.round(o.terpental.terbang*o.tick_per_detik),e.dorong=n*a*l/e.sisa,e.pusing=Math.round(o.terpental.pusing*l*o.tick_per_detik),e.beku=o.hit_stop_tick)}function ET(i,e){e.hp=0,e.keadaan="mati",e.sisa=Bg,i.musuhMati++,i.koin+=i.data.unit.musuh[e.jenis].koin*i.kaliKoin,i.kejadian.push({j:"mati",id:e.id,jenis:e.jenis,x:e.x}),RT(i,e)}function kT(i){let e=i.data.unit.jarahan,t=Sd(i.acakJarahan,e.jenis);return{jenis:t,isi:e.kotak[t]?Sd(i.acakJarahan,e.kotak[t]):""}}function RT(i,e){let t=i.data.unit,n=t.jarahan;if(i.nomor<n.buka)return;let[a,s]=t.musuh[e.jenis].jarahan,r=(a+Math.floor(na(i.acakJarahan)*(s-a+1)))*(Oa(i).kali_jarahan??1);for(let o=0;o<r;o++){let{jenis:l,isi:c}=kT(i),u=Math.max(t.jalur.gerbang,Math.min(t.jalur.hero_maks,e.x+ao(i.acakJarahan,n.sebar)-1)),h={id:i.idJarahan++,jenis:l,x:u,sisa:Math.round((c?n.tahan_kotak:n.tahan)*t.tick_per_detik),isi:c,tertarik:!1};i.jarahan.push(h),i.kejadian.push({j:"jatuh",id:h.id,jenis:l,x:u})}}function Kg(i,e){let t=i.data.unit,n=e.isi||e.jenis,a=e.isi?1:t.jarahan.isi[e.jenis]*(n==="koin"?i.kaliKoin:1);n==="poin"?Vg(i,a):i.terpungut[n]=(i.terpungut[n]??0)+a,i.kejadian.push({j:"ambil",id:e.id,jenis:e.jenis,x:e.x,benda:n,jumlah:a})}function CT(i){let e=i.data.unit,{jangkauan_tarik:t,laju_tarik:n}=Oa(i);i.jarahan=i.jarahan.filter(a=>{let s=Math.abs(a.x-i.hero.x);if(s<=e.jarahan.jangkauan_ambil)return Kg(i,a),!1;if(t&&n&&(a.tertarik||s<=t)){a.tertarik=!0;let r=n[0]+(n[1]-n[0])*Math.max(0,1-s/t);return a.x+=Math.sign(i.hero.x-a.x)*Math.min(s,r/e.tick_per_detik),!0}return--a.sisa>0?!0:(i.kejadian.push({j:"hilang",id:a.id,jenis:a.jenis,x:a.x}),!1)})}function IT(i){let e=Oa(i).jangkauan_tarik;e&&(i.jarahan=i.jarahan.filter(t=>!t.tertarik&&Math.abs(t.x-i.hero.x)>e?!0:(Kg(i,t),!1)))}function PT(i,e){let t=i.data.unit,n=t.tick_per_detik;if(e.siap>0&&e.siap--,e.beku>0){e.beku--;return}switch(e.keadaan){case"mati":e.sisa--;return;case"terpental":e.x=Math.min(t.jalur.panjang,Math.max(t.jalur.gerbang,e.x+e.dorong)),--e.sisa<=0&&(e.keadaan="pusing",e.sisa=e.pusing);return;case"pusing":--e.sisa<=0&&(e.keadaan="jalan");return;case"serang":{let a=LT(i,e);if(!a&&!wd(i,e)){e.keadaan="jalan";return}e.sisa--,a&&DT(i,e,a),e.sisa<=0&&(UT(i,e),e.sisa=e.selang,e.siap=e.selang,Fg(i,e));return}case"jalan":if(wd(i,e)){e.keadaan="serang",Fg(i,e),e.sisa=Math.max(Nd(i,e)?.ancang_tick??Math.round(t.musuh[e.jenis].ancang*n),e.siap);return}e.x-=e.kecepatan/n}}function wd(i,e){let{siapa:t,x:n}=qg(i,e);return e.x-n<=i.data.unit.musuh[e.jenis].jangkauan?t:null}function qg(i,e){let t=i.data.unit,n=t.musuh[e.jenis],a=i.hero,s=n.mengincar!==void 0&&i.sekutu.some(l=>l.jenis===n.mengincar&&ot(l)&&l.x<=e.x),r="gerbang",o=t.jalur.gerbang;!i.bonus&&!s&&a.x<=e.x&&a.x>t.jalur.gerbang+t.gerbang.jangkauan_terlindung&&(r="hero",o=a.x);for(let l of i.sekutu)n.terbang&&t.sekutu_umum.dilewati_terbang&&ro(t,l.jenis).kecepatan_panah===void 0||ot(l)&&l.x<=e.x&&l.x>o&&(!s||l.jenis===n.mengincar)&&(r=l,o=l.x);return{siapa:r,x:o}}function Fg(i,e){for(let[t,n]of Object.entries(i.data.unit.musuh[e.jenis].gerakan??{})){let a=n.batas.filter(s=>e.hp<=s*e.hpMaks).length;a>(e.terjawab??0)&&(e.terjawab=a,e.gerakan=t)}}var Nd=(i,e)=>e.gerakan?i.data.unit.musuh[e.jenis].gerakan[e.gerakan]:void 0;function LT(i,e){let t=Nd(i,e);return t&&e.keadaan==="serang"&&e.sisa<=t.ancang_tick?t:null}function DT(i,e,t){let n=c=>{let u=c*c,h=1-(1-c)*(1-c);return u+(h-u)*c},a=t.ancang_tick-e.sisa,s=(c,u)=>Math.max(0,Math.min(1,(u-c.dari)/(c.sampai-c.dari))),r=(c,u)=>c.jarak*(u(s(c,a))-u(s(c,a-1)));e.x=Math.min(i.data.unit.jalur.panjang,e.x+r(t.mundur,n));let o=r(t.maju,c=>c*c);if(o<=0||e.henti)return;let l=e.x-qg(i,e).x-i.data.unit.musuh[e.jenis].jangkauan;e.henti=l<=o,e.x-=Math.max(0,Math.min(o,l))}function NT(i,e,t){let n=i.data.unit,a=i.hero,s=o=>o<=e.x&&e.x-o<=t,r=i.sekutu.filter(o=>ot(o)&&s(o.x));return!i.bonus&&a.x>n.jalur.gerbang+n.gerbang.jangkauan_terlindung&&s(a.x)&&r.push("hero"),s(n.jalur.gerbang)&&r.push("gerbang"),r}function UT(i,e){let t=i.data.unit,n=t.musuh[e.jenis],a=Nd(i,e),s=ao(i.acak,t.variasi.damage)*(Oa(i).kali_serangan_musuh??1);if(a){i.kejadian.push({j:"gerakan_musuh",id:e.id,nama:e.gerakan,x:e.x});for(let o of NT(i,e,a.jangkauan))Ed(i,o,n.damage_hero*s*(o==="hero"?a.kali_damage:a.kali_sekutu),n.damage_gerbang*s*a.kali_damage);e.gerakan="",e.henti=!1;return}let r=wd(i,e);r&&n.kecepatan_panah?(i.panahMusuh.push({id:e.id,x:e.x,damageHero:n.damage_hero*s,damageGerbang:n.damage_gerbang*s,sisa:n.jangkauan*t.panah_musuh.kali_jauh,laju:n.kecepatan_panah}),i.kejadian.push({j:"musuh_memanah",id:e.id,x:e.x})):r&&Ed(i,r,n.damage_hero*s,n.damage_gerbang*s)}function OT(i){let e=i.data.unit,t=e.tick_per_detik;i.panahMusuh=i.panahMusuh.filter(n=>{let a=n.x+e.hero.maju/t;n.x-=n.laju/t,n.sisa-=n.laju/t;let s=n.x<=e.jalur.gerbang?"gerbang":null,r=e.jalur.gerbang,o=i.hero;!i.bonus&&o.x>=n.x&&o.x<=a&&o.x>e.jalur.gerbang+e.gerbang.jangkauan_terlindung&&(s="hero",r=o.x);for(let l of i.sekutu)ot(l)&&l.x>=n.x&&l.x<=a&&l.x>r&&(s=l,r=l.x);return s&&Ed(i,s,n.damageHero,n.damageGerbang),!s&&n.sisa>0})}function FT(i,e){let t=i.hero,n=Math.round((i.data.unit.hampir_mati?.rawan??0)*i.data.unit.tick_per_detik);t.genting>n||(t.hp-=e,t.sejakKena=0,t.genting>0&&(t.genting=-1,t.hp=0),i.kejadian.push({j:"hero_kena",x:t.x,damage:e}))}function Ed(i,e,t,n){e==="gerbang"?(i.gerbangHp-=n,i.kejadian.push({j:"gerbang_kena",damage:n})):e==="hero"?FT(i,t):(e.hp-=t,i.kejadian.push({j:"sekutu_kena",id:e.id,x:e.x,damage:t}),e.hp<=0&&(e.keadaan="mati",e.sisa=Bg,i.kejadian.push({j:"sekutu_mati",id:e.id,jenis:e.jenis,x:e.x})))}function BT(i,e){if(i.jedaKemampuan[e]!==0)return;let t=i.data.unit,n=t.kemampuan[e],a=i.hero;if(i.jedaKemampuan[e]=Math.round(n.cooldown*t.tick_per_detik),i.kejadian.push({j:"kemampuan",nama:e,x:a.x,hadap:a.hadap}),i.bonus&&n.panggil){zT(i,i.bonus.acakPanggil,n.panggil);return}if(i.bonus&&n.pusaran){i.bonus.pusaran.push({x:a.x+a.hadap*n.pusaran.jarak,sisa:Math.round(n.pusaran.lama*t.tick_per_detik)});return}let s=i.musuh.filter(o=>ot(o)&&!co(i,o)&&(o.x-a.x)*a.hadap>=0&&Math.abs(o.x-a.x)<=n.jangkauan).sort((o,l)=>Math.abs(o.x-a.x)-Math.abs(l.x-a.x)||o.id-l.id).slice(0,n.maks_kena),r=Tn(n.damage,i.level[e]);for(let o of s){Fa(i,o,r,a.hadap,t.terpental.jarak,"kemampuan"),r*=n.kurang??1;let l=Math.round((n.susulan?.tiap??0)*t.tick_per_detik);n.susulan&&ot(o)&&i.susulan.push({id:o.id,damage:n.susulan.damage,tiap:l,sisa:l*n.susulan.kali})}}function zT(i,e,t){let n=i.data.unit,a=Math.max(n.jalur.gerbang,Dd(i,i.hero.x+i.hero.hadap*t.jarak));for(let s of Object.keys(n.sekutu)){if(na(e)>=t.peluang||Bc(i,s))continue;let r=Id(i,s,a);i.kejadian.push({j:"panggil",id:r.id,jenis:s,x:r.x})}}function GT(i,e){let t=i.data.unit,n=Object.entries(t.kemampuan).find(([,o])=>o.pusaran);if(!n||!e.length||!i.bonus)return;let a=n[1].pusaran,s=Math.round(a.tiap*t.tick_per_detik),r=Tn(n[1].damage,i.level[n[0]])*a.tiap/a.lama;i.bonus.pusaran=e.filter(o=>{if(--o.sisa%s===0)for(let l of i.musuh)ot(l)&&Math.abs(l.x-o.x)<=a.radius&&Fa(i,l,r*(co(i,l)?a.kali_terbang:1),1,0,"kemampuan");return o.sisa>0})}function HT(i){i.susulan=i.susulan.filter(e=>{let t=i.musuh.find(n=>n.id===e.id);return!t||!ot(t)?!1:(--e.sisa%e.tiap===0&&Fa(i,t,e.damage,1,0,"kemampuan"),e.sisa>0)})}var VT=1885433447,Yg=i=>i.bonus.daftar.length,$g=(i,e)=>{let t=i.bonus.daftar.find(n=>n.nomor===e);if(!t)throw new Error(`bonus ${e} tidak ada`);return t},zc=(i,e)=>i.bonus.daftar.find(t=>t.sesudah===e)?.nomor??0;function Ud(i,e){let t=i.unit,n=$g(t,e),a=i.gelombang.bonus.find(r=>r.nomor===e);if(!a)throw new Error(`musuh bonus ${e} tidak ada`);let s=r=>Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{...l,buka:1}]));return{unit:{...t,sekutu:s(n.sekutu),tempaan:n.tempaan,kemampuan:s(t.bonus.kemampuan),musuh:{...t.musuh,...t.bonus.musuh},koin_lulus:t.koin_lulus.map(()=>0),hadiah_barang:{[n.sesudah]:t.bonus.hadiah}},gelombang:{...i.gelombang,gelombang:i.gelombang.gelombang.map(r=>r.nomor===n.sesudah?{...a,nomor:n.sesudah}:r)}}}function Jg(i,e,t){let n=i.unit,a=$g(n,e),s=Oc(Ud(i,e),{seed:t.seed,nomor:a.sesudah,level:{...n.bonus.level},jimat:a.jimat,barang:{...t.barang,revive:0}});return s.bonus={nomor:e,gerbangHabis:!1,acakPanggil:Ua(t.seed^VT),pusaran:[]},s}var Od=new DataView(new ArrayBuffer(8));function Zg(i){let e=2166136261,t=16777619,n=l=>{e=Math.imul(e^l,16777619)>>>0,t=Math.imul(t^l,1540483477)>>>0,t=(t^t>>>15)>>>0},a=l=>{if(typeof l=="number")Od.setFloat64(0,l),n(Od.getUint32(0)),n(Od.getUint32(4));else if(typeof l=="string"){for(let c=0;c<l.length;c++)n(l.charCodeAt(c));n(l.length)}else if(typeof l=="boolean")n(l?1:2);else if(Array.isArray(l))n(l.length),l.forEach(a);else if(l&&typeof l=="object")for(let c of Object.keys(l).sort())a(c),a(l[c])},{data:s,kejadian:r,...o}=i;return a(o),e.toString(16).padStart(8,"0")+t.toString(16).padStart(8,"0")}var jT=(i,e)=>Object.keys(i).filter(t=>i[t].buka<=e),Bs=(i,e,t=[])=>Object.keys(i.sekutu).filter(n=>i.sekutu[n].buka<=e||t.includes(n)),zs=(i,e)=>jT(i.kemampuan,e),Fd=(i,e)=>({sekutu:Bs(i,e).slice(0,i.slot.sekutu),kemampuan:zs(i,e).slice(0,i.slot.kemampuan),jimat:""});function Bd(i,e,t,n){let a=e.pilihan;if(t==="jimat")return!Object.keys(i.jimat).includes(n)||!((e.barang[n]??0)>0)?!1:(a.jimat=a.jimat===n?"":n,!0);if(a[t].includes(n))return a[t]=a[t].filter(r=>r!==n),!0;let s=t==="sekutu"?Bs(i,e.gelombang,e.warisan):zs(i,e.gelombang);return!s.includes(n)||a[t].length>=i.slot[t]?!1:(a[t]=s.filter(r=>r===n||a[t].includes(r)),!0)}function Qg(i){let e=i.pilihan.jimat;return e?(i.barang[e]--,i.barang[e]<1&&(i.pilihan.jimat=""),e):""}function uo(i,e){let t=new Map;for(let n of i.gelombang.gelombang[e-1]?.blok??[])for(let a of n.kelompok)for(let s of a.musuh)t.set(s,(t.get(s)??0)+1);return[...t].map(([n,a])=>({jenis:n,jumlah:a}))}var ho=i=>({gelombang:1,koin:i.koin_awal,level:{},barang:{...i.barang_awal},pilihan:Fd(i,1),warisan:[]});function Ba(i,e){for(let t in e)i[t]=(i[t]??0)+e[t]}var zd=(i,e)=>i.hadiah_barang[e]??{};function Gd(i){let{koin:e,...t}=i.terpungut;return i.hasil==="menang"&&Ba(t,zd(i.data.unit,i.nomor)),t}var fo=i=>i.terpungut.koin??0,WT=(i,e,t)=>e.level[t]??i.level_awal[t]??1,XT=(i,e)=>e.mata==="emas"?i.barang.emas??0:i.koin;function Hd(i,e){return[...new Set(i.upgrade.map(t=>t.kunci))].map(t=>{let n=WT(i,e,t),a=i.upgrade.find(r=>r.kunci===t&&r.level===n+1)??null,s=a?a.buka>e.gelombang?"terkunci":a.harga>XT(e,a)?"kurang":"bisa":"maksimal";return{kunci:t,level:n,berikut:a,keadaan:s}})}function e0(i,e,t){let n=Hd(i,e).find(s=>s.kunci===t),a=n?.berikut;return!a||n.keadaan!=="bisa"?!1:(a.mata==="emas"?e.barang.emas-=a.harga:e.koin-=a.harga,e.level[t]=a.level,!0)}function Vd(i,e){return i.dagangan.filter(t=>!t.menunggu_paket).map(t=>{let n=e.barang[t.kunci]??0;return{...t,punya:n,keadaan:t.sekali&&n>0?"dimiliki":t.harga>(e.barang.emas??0)?"kurang":"bisa"}})}function t0(i,e,t){let n=Vd(i,e).find(a=>a.kunci===t);return n?.keadaan!=="bisa"?!1:(e.barang.emas-=n.harga,Ba(e.barang,{[t]:n.jumlah}),!0)}function n0(i,e){let t=!1;for(let n of e.kejadian){if(n.j==="pakai")i.barang[n.benda]=(i.barang[n.benda]??0)-n.dariBekal;else if(n.j==="beli")n.dariBekal&&(i.barang.emas-=n.dariBekal),Ba(i.barang,{[n.benda]:n.jumlah});else continue;t=!0}return t}function i0(i,e){if(i.koin+=e.koin+fo(e),Ba(i.barang,Gd(e)),e.hasil!=="menang")return;if(e.bonus){delete i.bonus,i.gelombang>e.data.gelombang.gelombang.length&&(i.tamat=!0);return}let t=zc(e.data.unit,i.gelombang);t&&(i.bonus=t),i.gelombang++;let n=e.data.unit;for(let[a,s]of[["sekutu",n.sekutu],["kemampuan",n.kemampuan]])for(let r in s)s[r].buka===i.gelombang&&!i.pilihan[a].includes(r)&&Bd(n,i,a,r)}var za=(i,e)=>({x:(i- -3.55)/13.84,z:e/13.84}),mo=(i,e,t,n)=>({kamera:[za(i[0],0).x,i[1]/13.84,i[2]/13.84,i[3]/13.84],gerbang:{...za(e[0],e[1]),putar:e[2],keadaan:e[3]},pemeran:t.map(([a,s,r,o,l])=>({jenis:a,...za(s,r),putar:o,klip:l})),terang:n}),KT={mulai:mo([.55,1.15,7.6,1.72],[2.3,.75,-.16,"gerbang-utuh"],[["hero",2.35,1.75,Math.PI-.42,"diam"],["warga",-1.75,-2,.42,"diam"],["prajurit",5.35,-2.4,-.45,"diam"],["warga_tombak",-3.3,-1.2,.75,"diam"],["jenderal",.42,-4.7,.22,"diam"]],[.8,.8]),menang:mo([.5,1.25,7.6,1.35],[2.9,-1.5,-.3,"gerbang-utuh"],[["hero",2.15,1.5,-.16,"diam"],["warga",-.75,.5,.9,"mati"],["prajurit",1.5,-1.4,-.5,"mati"],["warga_tombak",-2.4,-1.4,.2,"mati"],["jenderal",4.6,-1.5,1.4,"mati"],["murid",.72,.95,.2,"diam"],["pesumo",3.62,.75,-.3,"diam"]],[1,1]),kalah_gerbang:mo([.4,1.25,7.6,1.45],[2.35,.1,-.12,"gerbang-hancur"],[["warga",.75,1.3,.25,"diam"],["prajurit",3.45,1.35,-.3,"diam"],["warga_tombak",-.55,.5,.45,"diam"],["jenderal",2.25,-1,0,"diam"]],[.8,.8]),kalah_hero:mo([.5,1.35,7.4,1.15],[4.3,-2.2,-.4,"gerbang-utuh"],[["hero",1.15,2.2,Math.PI/2+.12,"mati"],["warga",1.05,.1,.3,"diam"],["prajurit",3.55,.3,-.45,"diam"],["warga_tombak",-.55,.9,.75,"diam"],["jenderal",2.35,-.9,0,"diam"]],[.8,.8])},qT=/^jenderal|^ronin/,a0=new Map;function YT(i){let e=i.join(),t=a0.get(e);if(t)return t;let n=i.length,a=Math.min(1.2,2.3/Math.max(1,n-1)),s=r=>3.5+(r-(n-1)/2)*a;return t=mo([.5,1.25,7.6,1.62],[-1.4,-1.5,.25,"gerbang-utuh"],i.map((r,o)=>qT.test(r)?[r,s(o),-2.5,-.25,"diam"]:[r,s(o),n>4&&o%2?-2.3:-1.5,-.25,"diam"]),[1,1]),a0.set(e,t),t}var Gc=(i,e)=>i==="siap"?YT(e):KT[i],po={pola:/rumah|toko|rangka|pohon|obor/,tegak:/panji|tombak/,z:za(0,-4.9).z,dari:za(-4.6,0).x,sampai:za(8.5,0).x},jd=(i,e,t)=>e>po.dari&&e<po.sampai&&(po.pola.test(i)||t>po.z&&po.tegak.test(i)),s0=i=>[Math.sin(i*.23)*.14/13.84,Math.sin(i*.31)*.04/13.84],r0=34,go={ukuran:1.6,dasar:-1/13.84,geser:-.15,x:za(.55,0).x};var zi='stroke="#1a0e08" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',_o=i=>`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64">${i}</svg>`,$T={poin:_o(`<circle cx="32" cy="32" r="25" fill="#b8321e" ${zi}/><circle cx="32" cy="32" r="18" fill="#e2b04a" ${zi}/><path d="M32 19l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="#7a1e10"/>`),koin_ganda:_o(`<circle cx="25" cy="27" r="20" fill="#b97814" ${zi}/><circle cx="25" cy="27" r="12" fill="#ffd98a" ${zi}/><circle cx="40" cy="39" r="20" fill="#e9a92c" ${zi}/><path d="M33 32l14 14M47 32L33 46" stroke="#3a1a10" stroke-width="6" stroke-linecap="round"/>`),booster_pack:_o(`<path d="M14 12h36v44H14z" fill="#8e2417" ${zi}/><path d="M14 12l4-6 5 5 5-5 4 5 4-5 5 5 5-5 4 6z" fill="#d9a441" ${zi}/><path d="M14 47h36v9H14z" fill="#d9a441" ${zi}/><circle cx="32" cy="30" r="11" fill="#f3e3be" ${zi}/><path d="M32 22l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#b8321e"/>`)},JT={"ikon-suci":_o('<defs><radialGradient id="a"><stop offset="0" stop-color="#5fb4ff"/><stop offset="1" stop-color="#122448"/></radialGradient></defs><circle cx="32" cy="32" r="32" fill="url(#a)"/><path d="M32 10c9 0 15 7 15 16 0 11-1 20 3 26-5 1-8-1-10-4-2 4-5 6-8 6s-6-2-8-6c-2 3-5 5-10 4 4-6 3-15 3-26 0-9 6-16 15-16z" fill="#e8f6ff" stroke="#0d1a33" stroke-width="3" stroke-linejoin="round"/><ellipse cx="26.500" cy="27" rx="2.800" ry="4" fill="#0d1a33"/><ellipse cx="37.500" cy="27" rx="2.800" ry="4" fill="#0d1a33"/>'),"ikon-pusaran":_o('<defs><radialGradient id="a"><stop offset="0" stop-color="#3f8f9a"/><stop offset="1" stop-color="#0f2a33"/></radialGradient></defs><circle cx="32" cy="32" r="32" fill="url(#a)"/><g fill="none" stroke="#e4fbff" stroke-width="5" stroke-linecap="round"><path d="M13 18c8 6 30 6 38 0"/><path d="M17 28c7 5 23 5 30 0"/><path d="M22 38c5 4 15 4 20 0"/><path d="M27 47c3 2 8 2 10-1"/></g>')},_n=i=>i==="koin"?"tempur.koin":`barang.${i}`,o0=Object.entries($T).map(([i,e])=>[_n(i),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`]),l0=Object.entries(JT).map(([i,e])=>[`tempur.${i}`,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`]),c0=["koin","poin","bola","emas","kotak_merah","kotak_biru","kotak_kuning"],ZT={emas:"Gold",bola:"Pachinko Balls",sushi:"Sushi",piring_sushi:"Sushi Platter",teh:"Tea",teko_teh:"Teapot",revive:"Revive",koin_ganda:"Double Coins",booster_pack:"Booster Pack",J1:"Fury",J2:"Fortune",J3:"Magnet",J4:"Swift",J5:"Colossus",J6:"Ward"},_i=i=>ZT[i]??i;async function u0(i,e,t){let n=await i.wajib("daftar-aset.json",t),[a,s]=await Promise.all([i.wajib(n.tata_letak,t),i.wajib(n.tempur.letak,t)]);s.barang.forEach((h,d)=>{h.isi=n.tombol_barang[d]??[]}),a.tempur=s;let r=h=>({...s.tombol[h.aksi],...h});a.tombol=a.tombol.filter(h=>!h.menunggu_paket).map(r),a.tombol_bonus=a.tombol_bonus.map(r);let o={},l=(async()=>{let h=await i.isi(n.tempur.huruf);document.fonts.add(await new FontFace("Grenze Tempur",await h.arrayBuffer(),{weight:"700"}).load())})().catch(()=>{console.warn("Huruf HUD tidak bisa dimuat")}),c=Promise.all(Object.entries(n.gambar).map(async([h,d])=>{if(!d)return;let f=new Image;try{let p=await i.isi(d);if(!p)throw new Error(d);f.src=URL.createObjectURL(p),await f.decode(),o[h]=f}catch{console.warn(`Gambar ${h} tidak bisa dimuat: ${d}`)}})),u=Promise.all([...o0,...l0].map(async([h,d])=>{let f=new Image;f.src=d;try{await f.decode(),o[h]=f}catch{console.warn(`Gambar ${h} tidak bisa dibuat`)}}));return await Promise.race([Promise.all([c,u,l]),e]),{daftar:n,tataLetak:a,gambar:o,url:h=>o[h].src}}var h0="game-samurai.bingkai.v1";var Hc=class{constructor(){this.teks="";this.jarak=new Float32Array(36e3);this.n=0;try{this.teks=localStorage.getItem(h0)??""}catch{}}mulai(){this.n=0}catat(e){e>0&&e<500&&this.n<36e3&&(this.jarak[this.n++]=e)}selesai(e,t,n=0){if(!this.n)return;let a=this.jarak.slice(0,this.n).sort(),s=r=>a[Math.min(this.n-1,Math.floor(this.n*r))].toFixed(1);this.teks=`${n?`Bonus ${n}`:`Wave ${e}`}: frame ${s(.5)} ms, slowest 5% ${s(.95)} ms, sharpness ${t}`;try{localStorage.setItem(h0,this.teks)}catch{}}};var Vc=class{constructor(e,t){this.berkas=null;this.gagal=!1;this.wadah=e,this.gudang=t}atur(e){e!==this.berkas&&(this.lepas(),this.berkas=e,this.gagal=!1,e&&this.muat(e))}tampil(e){let t=e&&this.berkas!==null&&!this.gagal;return this.wadah.hidden===t&&(this.wadah.hidden=!t),t}async muat(e){let t=new Image;t.dataset.berkas=e;let n="";try{let a=await this.gudang.isi(e);if(!a)throw new Error(`${e} belum terunduh`);n=URL.createObjectURL(a),t.src=n,await t.decode(),this.berkas===e&&this.wadah.replaceChildren(t)}catch(a){this.berkas===e&&(this.gagal=!0,console.warn(`${e} tidak bisa dimuat`,a))}finally{URL.revokeObjectURL(n)}}lepas(){for(let e of this.wadah.querySelectorAll("img"))e.src="";this.wadah.replaceChildren(),this.wadah.hidden=!0}};var QT="gravegate-isi",Wd=i=>`./isi/${i}`;var Xd=[500,2e3],eA=25e3,d0=2e3,Ga=i=>new Promise(e=>{setTimeout(e,i)});async function tA(i,e,t){return i.length!==t?!1:globalThis.crypto?.subtle?[...new Uint8Array(await crypto.subtle.digest("SHA-256",i))].map(n=>n.toString(16).padStart(2,"0")).join("")===e:!0}var jc=class{constructor(e,t){this.versi="";this.gagal=new Set;this.daftar=new Map;this.ada=new Set;this.jalan=new Map;this.memori=new Map;this.cache=null;this.unduhan=e,this.simpan=t}async buka(e){let t=null;for(;!t;)try{let a=await fetch("./paket.json",{cache:"no-cache"});if(!a.ok)throw new Error(String(a.status));t=await a.json()}catch{e(!0),await Ga(d0)}e(!1),this.versi=t.versi;let n={};for(let a of Object.values(t.paket))for(let[s,r]of Object.entries(a))this.daftar.set(s,r),n[s]=r[1];if(this.simpan&&"caches"in globalThis)try{this.cache=await caches.open(QT),await this.hitung()}catch{this.cache=null,this.ada.clear()}this.unduhan.rencana(n);for(let[a,[s]]of this.daftar)this.ada.has(s)&&this.unduhan.usai(a)}async hitung(){let e=new Set((await this.cache.keys()).map(t=>t.url));this.ada.clear();for(let[t]of this.daftar.values())e.has(new URL(Wd(t),location.href).href)&&this.ada.add(t)}get bisaMenyimpan(){return this.cache!==null}async kedaluwarsa(){try{let e=await fetch("./paket.json",{cache:"no-cache"});return e.ok&&(await e.json()).versi!==this.versi}catch{return!1}}get lengkap(){return this.cache!==null&&[...this.daftar.values()].every(([e])=>this.ada.has(e))}punya(e){let t=this.daftar.get(e)?.[0];return t!==void 0&&(this.ada.has(t)||this.memori.has(t))}async isi(e){let t=this.daftar.get(e);if(!t)return null;let[n]=t;if(this.memori.has(n))return this.memori.get(n);if(this.cache&&this.ada.has(n)){let a=await this.cache.match(Wd(n)).catch(()=>{});if(a)return a.blob();this.ada.delete(n)}return this.gagal.has(e)?null:this.unduh(e)}async json(e){let t=await this.isi(e);if(!t)throw new Error(`${e} tidak bisa dimuat`);return JSON.parse(await t.text())}async wajib(e,t){for(;;)try{let n=await this.json(e);return t(!1),n}catch{t(!0),await Ga(d0),this.gagal.delete(e)}}async lengkapi(){this.gagal.clear(),this.cache&&await this.hitung();let e=[...this.daftar.keys()].filter(t=>!this.punya(t));return await Promise.all(Array.from({length:4},async()=>{for(let t;t=e.shift();)this.punya(t)||await this.unduh(t)})),this.lengkap}unduh(e){let t=this.jalan.get(e);return t||(t=this.ambil(e).finally(()=>this.jalan.delete(e)),this.jalan.set(e,t)),t}async ambil(e){let[t,n]=this.daftar.get(e),a=null;for(let s=0;!a&&s<=Xd.length;s++){s&&await Ga(Xd[s-1]);try{a=await this.sekali(e,t,n,s>0)}catch(r){s===Xd.length&&console.warn(`${e} belum bisa diunduh`,r)}}return a?await this.taruh(t,a):this.gagal.add(e),this.unduhan.usai(e),a}async sekali(e,t,n,a){let s=new AbortController,r=0,o=()=>{clearTimeout(r),r=window.setTimeout(()=>s.abort(),eA)};o();try{let l=await fetch(`./${e}`,{signal:s.signal,cache:a?"reload":"default"});if(!l.ok||!l.body)throw new Error(`${e}: ${l.status}`);let c=l.body.getReader(),u=[],h=0;for(;;){let{done:f,value:p}=await c.read();if(f)break;u.push(p),h+=p.length,o(),this.unduhan.catat(e,Math.min(h,n))}let d=new Uint8Array(h);h=0;for(let f of u)d.set(f,h),h+=f.length;if(!await tA(d,t,n))throw new Error(`${e}: isinya tidak cocok`);return new Blob([d],{type:l.headers.get("content-type")??"application/octet-stream"})}finally{clearTimeout(r)}}async taruh(e,t){if(this.cache)try{await this.cache.put(Wd(e),new Response(t,{headers:{"content-type":t.type}})),this.ada.add(e);return}catch(n){console.warn("Penyimpanan perangkat menolak satu berkas",n)}this.memori.set(e,t)}};var f0=20;function nA(i,e,t){let n=i.data.unit,a=n.tick_per_detik,s=n.sekutu[e],r=n.kemampuan[e],o=s?.buka??r?.buka??(e==="naik_poin"?n.poin.buka:1),l=e==="naik_poin"?kd(i):s?.biaya;if(!t)return{keadaan:"tertutup",biaya:l,sisa:0,bagian:0,buka:o};if(s&&Bc(i,e))return{keadaan:"kurang",biaya:l,sisa:0,bagian:1,buka:o,tunggal:!0};let c=i.jedaKemampuan[e]??i.jedaPanggil[e]??0;if(c>0){let u=Math.round((r?.cooldown??s?.jeda_panggil??0)*a);return{keadaan:"jeda",biaya:l,sisa:Math.ceil(c/a),bagian:Math.floor((1-Math.min(1,c/u))*f0)/f0,buka:o}}return{keadaan:l===null||l!==void 0&&oo(i)<l?"kurang":"siap",biaya:l,sisa:0,bagian:1,buka:o}}function Kd(i,e,t){if(i.nomor<i.data.unit.barang_tempur.buka)return null;let n=e[(t%e.length+e.length)%e.length],a=Gn(i,n);return{kunci:n,jumlah:a,keadaan:a<1?"habis":Rd(i,n)?"siap":"penuh"}}var iA={siap:"ready",penuh:"not needed now",habis:"none left, tap to buy"},aA=i=>i>.6?"hijau":i>.3?"kuning":"merah",sA={kiri:"Move left",kanan:"Move right",naik_poin:"Raise honor",murid:"Summon Disciple",pemanah:"Summon Archer",pesumo:"Summon Sumo",biksu:"Summon Temple Monk",tebasan_angin:"Wind Slash",panggil_petir:"Thunder",pandai_besi:"Summon Forgemaster",zirah_berat:"Summon Iron Guard",penyembuh:"Summon Healer",penunggang:"Summon Lancer",panglima:"Summon Warlord",panggilan_suci:"Spirit Call",pusaran_angin:"Whirlwind"};function rA(i,e){let t=e.tunggal?"already in the battle":e.keadaan==="tertutup"?`unlocks at wave ${e.buka}`:e.keadaan==="jeda"?"on cooldown":e.keadaan==="siap"?"ready":e.biaya===null?"max":"not enough honor";return`${sA[i]}${e.biaya?`, ${e.biaya} honor`:""}, ${t}`}var Ha={kiri:["gerak-kiri"],kanan:["gerak-kanan"],naik_poin:["genderang"],murid:["kartu","wajah-murid"],pemanah:["kartu","wajah-pemanah"],pesumo:["kartu","wajah-pesumo"],biksu:["kartu","wajah-biksu"],tebasan_angin:["ikon-angin","cincin-jurus"],panggil_petir:["ikon-petir","cincin-jurus"],pandai_besi:["kartu","wajah-murid"],zirah_berat:["kartu","wajah-pesumo"],penyembuh:["kartu","wajah-biksu"],penunggang:["kartu","wajah-biksu"],panglima:["kartu","wajah-pesumo"],panggilan_suci:["ikon-suci","cincin-jurus"],pusaran_angin:["ikon-pusaran","cincin-jurus"]},oA=146,p0=8,Wc=class{constructor(e,t){this.biasa=new Map;this.bonus=null;this.lalu=new WeakMap;this.aset=t;let n=t.tataLetak.tempur;this.e=this.buat(e,""),this.e.id="tempur";for(let a of["papan-atas","papan-bawah"])this.gambar(this.buat(this.e,"t-papan",n[a==="papan-atas"?"papan_atas":"papan_bawah"]),a);this.medali("wajah-hero",n.hero.medali),this.hero=this.batang("batang-besar",n.hero.batang),this.gambar(this.e,"ikon-gerbang",n.gerbang.ikon),this.gerbang=this.batang("batang-kecil",n.gerbang.batang),this.medali("wajah-zombie",n.musuh.medali),this.gambar(this.e,"koin",n.koin.ikon),this.vektor(this.e,"emas",n.emas.ikon),this.poinBatang=this.batang("batang-kecil",n.poin.batang),this.poinBatang.isi.classList.add("poin"),this.t={gelombang:this.teks(n.gelombang),musuh:this.teks(n.musuh.teks),koin:this.teks(n.koin.teks),emas:this.teks(n.emas.teks),poin:this.teks(n.poin.teks),batas:this.teks(n.poin.batas)},this.t.koin.classList.add("t-koin"),this.t.emas.classList.add("t-emas"),this.t.batas.classList.add("sempit"),this.bagianPoin=[this.poinBatang.kotak,this.t.poin,this.t.batas];for(let a of t.tataLetak.tombol)this.biasa.set(a.aksi,this.buatTombol(a));this.saku=n.barang.map((a,s)=>this.buatSaku(a,s)),this.maju=this.buat(this.buat(this.e,"t-maju",n.musuh.kemajuan),"t-darah poin"),this.spanduk=this.buat(this.e,"t-spanduk",t.tataLetak.spanduk),this.spanduk.hidden=!0}buatSaku(e,t){let n=this.buat(this.e,"t-barang",e,"button");n.type="button",n.tabIndex=-1,n.dataset.tombol=String(t);let a=this.buat(n,"t-isi"),s=new Map(e.isi.map(l=>[l,this.vektor(a,l,{x:(e.w-92)/2,y:4,w:92,h:92})])),r=this.buat(n,"t-teks t-jumlah"),o=this.buat(n,"t-titik");for(let l of e.isi)this.buat(o,"",void 0,"i");return{e:n,isi:e.isi,gambar:s,jumlah:r,titik:o}}vektor(e,t,n){let a=this.buat(e,"t-gambar",n,"img");return a.alt="",a.draggable=!1,this.aset.gambar[_n(t)]&&(a.src=this.aset.url(_n(t))),a}isiSaku(e,t,n,a){let s=Kd(e,t.isi,n);if(this.tampil(t.e,s!==null),!s)return;this.tulis(t.jumlah,s.jumlah?`\xD7${s.jumlah}`:"+"),this.baru(t.e,"ditekan",String(a))&&t.e.classList.toggle("ditekan",a),this.baru(t.e,"keadaan",s.keadaan)&&(t.e.dataset.keadaan=s.keadaan);let r=`${_i(s.kunci)}, ${s.jumlah}, ${iA[s.keadaan]}. Swipe to change item`;this.baru(t.e,"nama",r)&&t.e.setAttribute("aria-label",r),this.baru(t.e,"barang",s.kunci)&&(t.e.dataset.barang=s.kunci,[...t.gambar].forEach(([o,l],c)=>{this.tampil(l,o===s.kunci),t.titik.children[c].className=o===s.kunci?"isi":""}))}buat(e,t,n,a="div"){let s=document.createElement(a);return s.className=t,n&&Object.assign(s.style,{left:`${n.x}px`,top:`${n.y}px`,width:`${n.w}px`,height:`${n.h}px`}),e.append(s),s}punya(e){return!!this.aset.gambar[`tempur.${e}`]}gambar(e,t,n,a=""){if(!this.punya(t))return;let s=this.buat(e,`t-gambar ${a}`,n,"img");s.alt="",s.draggable=!1,s.src=this.aset.url(`tempur.${t}`)}teks(e){let t=this.buat(this.e,"t-teks");return Object.assign(t.style,{left:`${e.x}px`,top:`${e.y}px`,fontSize:`${e.ukuran}px`}),e.warna&&(t.style.color=e.warna),t}medali(e,t){let n=t.w,a=e==="wajah-hero",s=this.buat(this.e,`t-medali ${a?"hero":"zombie"}`,{x:t.x+n*.1,y:t.y+n*.1,w:n*.8,h:n*.8});this.gambar(s,e,a?{x:-n*.26,y:-n*.36,w:n*1.36,h:n*1.36}:{x:-n*.1,y:-n*.1,w:n,h:n}),this.gambar(this.e,"cincin-wajah",t)}batang(e,t){let n=this.buat(this.e,"t-batang",t),a=this.buat(n,"t-lubang",{x:9,y:8,w:t.w-18,h:t.h-16}),s=this.buat(a,"t-darah");this.gambar(n,e);let r=this.buat(n,"t-teks t-angka");return Object.assign(r.style,{fontSize:`${t.h*.8}px`,lineHeight:`${t.h-3}px`}),{kotak:n,isi:s,teks:r}}buatTombol(e){let t=e.aksi,n=t in Ha&&Ha[t][0]==="kartu",a=Ha[t][1]==="cincin-jurus",s=Ha[t].every(h=>this.punya(h)),r=this.buat(this.e,`t-tombol${a?" bulat":""}${s?"":" polos"}${n&&e.w<oA?" sempit":""}`,e,"button");r.type="button",r.dataset.aksi=t,r.tabIndex=-1,(n||a||t==="naik_poin")&&this.buat(r,"t-nyala");let o=this.buat(r,"t-isi");if(!s)this.buat(o,"label").textContent=e.label;else if(n){this.gambar(o,"kartu"),this.gambar(this.buat(o,"t-foto",{x:13,y:14,w:e.w-26,h:e.h-58}),Ha[t][1],{x:(e.w-26-122)/2,y:-4,w:122,h:122});let h=this.buat(o,"t-nama");if(e.label.length<=p0)h.textContent=e.label;else{let d=this.buat(h,"",void 0,"span");d.textContent=e.label,d.style.transform=`scaleX(${((p0+1)/e.label.length).toFixed(3)})`}}else a?(this.gambar(o,Ha[t][0],{x:11,y:11,w:e.w-22,h:e.h-22}),this.gambar(o,"cincin-jurus")):t==="naik_poin"?(this.gambar(o,"genderang",{x:0,y:4,w:e.w,h:e.h-5}),this.buat(o,"t-panah")):this.gambar(o,Ha[t][0]);let l=this.buat(r,"t-gelap");(n||a)&&this.gambar(r,"tutup",{x:(e.w-160)/2,y:(e.h-170)/2,w:160,h:170},"t-tutup");let c=this.buat(r,"t-hitung");if(!n&&t!=="naik_poin")return{e:r,hitung:c,gelap:l};let u=this.buat(r,"t-biaya");return this.gambar(u,"biaya"),{e:r,hitung:c,gelap:l,biaya:this.buat(u,"t-harga")}}baru(e,t,n){let a=this.lalu.get(e);return a||this.lalu.set(e,a={}),a[t]===n?!1:(a[t]=n,!0)}tulis(e,t){this.baru(e,"teks",t)&&(e.textContent=t)}angka(e,t,n){let a=String(n);this.tulis(e,a);let s=Math.min(t.ukuran,Math.round(t.ukuran*(t.muat??a.length)/a.length));this.baru(e,"ukuran",String(s))&&(e.style.fontSize=`${s}px`,e.style.top=`${t.y+(t.ukuran-s)/2}px`)}tampil(e,t){this.baru(e,"tampil",String(t))&&(e.hidden=!t)}isiBatang(e,t,n,a){let s=n>0?Math.max(0,Math.min(1,t/n)):0,r=`scaleX(${s.toFixed(3)})`;if(this.baru(e.isi,"skala",r)&&(e.isi.style.transform=r),!a)return;let o=aA(s);this.baru(e.kotak,"warna",o)&&(e.kotak.dataset.warna=o),this.tulis(e.teks,String(Math.max(0,Math.ceil(t))))}tombolBonus(){let e=new Map;for(let t of this.aset.tataLetak.tombol_bonus){let n=this.buatTombol(t);this.saku[0].e.before(n.e),e.set(t.aksi,n)}return e}isi(e,t,n,a,s=""){let r=this.aset.tataLetak.tempur;this.saku.forEach((u,h)=>this.isiSaku(e,u,a.urut[h],a.ditekan[h])),this.isiBatang(this.hero,e.hero.hp,e.hero.hpMaks,!0),this.isiBatang(this.gerbang,e.gerbangHp,e.gerbangHpMaks,!0),this.tulis(this.t.gelombang,e.bonus?`Bonus ${e.bonus.nomor}`:`Wave ${e.nomor}`),this.angka(this.t.koin,r.koin.teks,e.koin+fo(e)),this.angka(this.t.emas,r.emas.teks,Gn(e,"emas"));let o=zg(e);this.tulis(this.t.musuh,`${o}%`),this.baru(this.maju,"skala",String(o))&&(this.maju.style.transform=`scaleX(${o/100})`),this.tampil(this.spanduk,s!==""),s&&this.tulis(this.spanduk,s);let l=e.levelPoin>0;for(let u of this.bagianPoin)this.tampil(u,l);l&&(this.isiBatang(this.poinBatang,oo(e),lo(e),!1),this.tulis(this.t.poin,String(oo(e))),this.tulis(this.t.batas,`/ ${lo(e)} honor`)),e.bonus&&(this.bonus??(this.bonus=this.tombolBonus()));let c=e.bonus?this.bonus:this.biasa;for(let[,u]of(e.bonus?this.biasa:this.bonus)??[])this.tampil(u.e,!1);for(let[u,h]of c){let d=n.some(m=>m.aksi===u);if(u==="naik_poin"&&(this.tampil(h.e,d),!d))continue;let f=nA(e,u,d);u!=="naik_poin"&&this.tampil(h.e,d||f.buka>e.nomor);let p=d&&t.ditekan(u);this.baru(h.e,"keadaan",f.keadaan)&&(h.e.dataset.keadaan=f.keadaan),this.baru(h.e,"ditekan",String(p))&&h.e.classList.toggle("ditekan",p);let x=rA(u,f);this.baru(h.e,"nama",x)&&h.e.setAttribute("aria-label",x),h.biaya&&this.tulis(h.biaya,f.biaya===null?"\u2713":String(f.biaya)),this.tulis(h.hitung,f.keadaan==="jeda"?String(f.sisa):f.keadaan==="tertutup"?`Wave
${f.buka}`:"");let g=f.keadaan==="jeda"?`${f.bagian}turn`:"";g&&this.baru(h.gelap,"jeda",g)&&h.gelap.style.setProperty("--jeda",g)}}};function m0(i,e,t){let n=Math.max(1,i-t.kiri-t.kanan),a=Math.max(1,e-t.atas-t.bawah),s=Math.min(n/1600,a/900),r=1600*s,o=900*s;return{skala:s,w:r,h:o,x:t.kiri+(n-r)/2,y:t.atas+(a-o)/2,tegak:e>i}}var g0=(i,e,t)=>e*900>t*1600&&i.x>=1,lA=["kiri","kanan"],_0=(i,e)=>(e.bonus?i.tombol_bonus:i.tombol).filter(t=>lA.includes(t.aksi)||t.aksi in e.jedaKemampuan||t.aksi in e.jedaPanggil||t.aksi==="naik_poin"&&e.levelPoin>0),x0=(i,e)=>{let t=i.toko.kartu;return{x:t.x+e%t.kolom*(t.w+t.jarak[0]),y:t.y+Math.floor(e/t.kolom)*(t.h+t.jarak[1]),w:t.w,h:t.h}},zt=(i,e,t)=>e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h;function Xc(i,e){if(e==="revive")return"Return to the fight";if(e==="koin_ganda")return`Coins x${i.koin_ganda.kali}, forever`;let t=i.barang_tempur.efek[e];return t?t.poin?`Gives ${t.poin} honor`:t.darah_sekutu?"Heals hero and allies":"Heals the hero fully":""}var b0=i=>({kotak:i.jendela.kotak,tombolYa:i.jendela.ya,tombolTidak:i.jendela.tidak});function v0(i,e,t){let n=Fs(i.data.unit,e)??0,a=Gn(i,"emas"),s=a>=n;return{jenis:"beli",benda:e,judul:`No ${_i(e)} Left`,isi:[Xc(i.data.unit,e),s?`You have ${a} gold`:`Not enough gold: ${a} of ${n}`],ya:"Buy",tidak:"Close",harga:n,bisa:s,...b0(t)}}function y0(i,e){let t=Gn(i,"revive");return{jenis:"revive",benda:"revive",judul:i.tawaran==="kalah_hero"?"You Have Fallen":"The Gate Has Fallen",isi:["Heal the hero and the gate, and strike every enemy",t?`You have ${t} Revive`:`You have ${Gn(i,"emas")} gold`],ya:"Revive",tidak:"Give Up",harga:t?null:Fs(i.data.unit,"revive"),bisa:Cd(i),...b0(e)}}var M0=[{benda:"arwah",gambar:"tempur.wajah-hero",judul:"Spirit Form",isi:["You are a spirit and cannot attack","Special allies are ready to summon"],ya:"Next"},{benda:"J2",judul:"Fortune",isi:["This charm is already equipped","Enemies drop more, so gather it all"],ya:"Begin"}],S0=M0.length;function T0(i,e){let t=M0[i-1];return{...t,jenis:"jelas",isi:[...t.isi],tidak:null,harga:null,bisa:!0,kotak:e.jendela.kotak,tombolYa:e.jendela.tunggal,tombolTidak:null}}var A0=(i,e,t)=>zt(i.tombolYa,e,t)?"ya":i.tombolTidak&&zt(i.tombolTidak,e,t)?"tidak":null;var cA={pedang:"Katana",busur:"Bow",darah:"Hero Health",murid:"Disciple",pemanah:"Archer",pesumo:"Sumo",biksu:"Temple Monk",tebasan_angin:"Wind Slash",panggil_petir:"Thunder",gerbang:"Village Gate",pemanah_gerbang:"Gate Archer",poin_awal:"Starting Honor"},k0=i=>cA[i]??i,xo=["hero","sekutu","barang"],uA={hero:"Hero",sekutu:"Allies",barang:"Items"};function w0(i,e,t){let n=t-1,a=i.pemanah_gerbang;return e==="poin_awal"?[["Level",t],["Per 10 s",i.poin.laju[n]*10]]:e==="pemanah_gerbang"&&a?[["Damage",n<0?0:a.damage[n]],["Archers",n<0?0:a.banyak[n]]]:e==="darah"?[["Health",i.hero.hp[n]],["Heal / s",i.hero.pulih_per_detik[n]]]:e==="pedang"?[["Damage",i.hero.damage[n]]]:e==="busur"?[["Damage",i.hero.busur.damage[n]]]:e==="gerbang"?[["Health",i.gerbang.hp[n]]]:i.sekutu[e]?[["Health",i.sekutu[e].hp[n]],["Damage",i.sekutu[e].damage[n]]]:[["Damage",i.kemampuan[e].damage[n]]]}var E0=(i,e,t)=>e.warisan?.includes(t)?1:(i.level_awal[t]??1)<1?i.upgrade.find(n=>n.kunci===t).buka:t==="poin_awal"?i.poin.buka:t==="busur"?i.hero.busur.buka:(i.sekutu[t]??i.kemampuan[t])?.buka??1,hA=(i,e,t)=>(e in i.sekutu?"sekutu":"hero")===t;function dA(i,e,t){return Hd(i,e).filter(n=>hA(i,n.kunci,t)).map(n=>{let a=n.berikut&&w0(i,n.kunci,n.berikut.level),s=n.berikut?.mata??"koin",r=E0(i,e,n.kunci)>e.gelombang;return{...n,nama:k0(n.kunci),tertutup:r,mata:s,harga:n.berikut?.harga??null,keterangan:[],maks:Math.max(...i.upgrade.filter(o=>o.kunci===n.kunci).map(o=>o.level)),angka:w0(i,n.kunci,n.level).map(([o,l],c)=>[o,l,a?a[c][1]:null]),status:n.keadaan==="maksimal"?"Maxed":n.keadaan==="terkunci"?r?`Unlocks at wave ${E0(i,e,n.kunci)}`:`Upgrade at wave ${n.berikut.buka}`:`${n.berikut.harga} ${s==="emas"?"gold":"coins"}`}})}var fA=(i,e)=>Vd(i,e).map(t=>({kunci:t.kunci,nama:_i(t.kunci),keadaan:t.keadaan==="dimiliki"?"maksimal":t.keadaan,level:1,maks:0,berikut:null,angka:[],tertutup:!1,mata:"emas",harga:t.harga,status:t.keadaan==="dimiliki"?"Owned":`${t.harga} gold`,keterangan:t.sekali?[Xc(i,t.kunci)]:[Xc(i,t.kunci),`You have ${t.punya}`]}));function R0(i,e,t,n,a){let s=o=>o==="barang"?fA(i,e):dA(i,e,o),r=t.toko.tab;return{tab:a,lanjut:t.toko.lanjut,tamat:e.gelombang>n,kartu:s(a).map((o,l)=>({...o,kotak:x0(t,l)})),tabs:xo.map((o,l)=>{let c=s(o).filter(u=>u.keadaan==="bisa").length;return{jenis:o,nama:uA[o],isi:c?`${c} available`:"",kotak:{x:r.x,y:r.y+l*(r.h+r.jarak),w:r.w,h:r.h}}})}}function C0(i,e,t){if(zt(i.lanjut,e,t))return{j:"lanjut"};let n=i.tabs.find(s=>zt(s.kotak,e,t));if(n)return{j:"tab",tab:n.jenis};let a=i.kartu.find(s=>zt(s.kotak,e,t));return a?{j:"beli",kunci:a.kunci}:null}var I0=(i,e)=>[...Object.entries(i.sekutu),...Object.entries(i.kemampuan)].filter(([,t])=>t.buka===e).map(([t])=>({kunci:t,nama:k0(t)}));var pA={periksa:"",siap:"Ready to play offline",belum:"Download not finished. Connect to the internet.",tanpa:""},ce=(i,e,t="div")=>{let n=document.createElement(t);return n.className=e,i.append(n),n},bo=(i,e)=>{i.textContent!==e&&(i.textContent=e)},An=(i,e)=>{i.hidden===e&&(i.hidden=!e)},wn=(i,e)=>(Object.assign(i.style,{left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`,height:`${e.h}px`}),i),qd={pedang:"lain.ikon-katana",busur:"lain.ikon-busur",darah:"lain.ikon-hati",gerbang:"tempur.ikon-gerbang",pemanah_gerbang:"tempur.wajah-pemanah",poin_awal:"tempur.genderang",tebasan_angin:"tempur.ikon-angin",panggil_petir:"tempur.ikon-petir",murid:"tempur.wajah-murid",pemanah:"tempur.wajah-pemanah",pesumo:"tempur.wajah-pesumo",biksu:"tempur.wajah-biksu"},mA='<svg viewBox="0 0 210 210" aria-hidden="true"><path d="M30 78A84 84 0 0 1 92 22" fill="none" stroke="#C08A3A" stroke-width="9" stroke-linecap="round"/><path d="M14 58L28 86L54 68Z" fill="#C08A3A"/><path d="M180 132A84 84 0 0 1 118 188" fill="none" stroke="#C08A3A" stroke-width="9" stroke-linecap="round"/><path d="M196 152L182 124L156 142Z" fill="#C08A3A"/><g class="putar-ponsel"><rect x="67" y="35" width="76" height="140" rx="14" fill="#2A1B14" stroke="#F3E3BE" stroke-width="7"/><rect x="78" y="52" width="54" height="106" rx="4" fill="#C8420F"/><circle cx="105" cy="105" r="19" fill="#FFD98A"/></g></svg>',Kc={atas:41,bawah:78},qc=class{constructor(e,t,n,a){this.genting=document.getElementById("genting");this.tandaJendela="";this.tandaToko="";this.tandaSiap="";this.tandaAkhir="";this.tandaSisi="";this.gelap=e,this.panggung=t,this.putar=n,this.aset=a,this.sisi=document.createElement("div"),this.sisi.id="papan-sisi",t.before(this.sisi);let s=a.tataLetak;this.tempur=new Wc(t,a);let r=a.daftar.nama_game;this.tirai=ce(t,"tirai lain");let o=this.mulai=ce(this.tirai,"mulai");if(wn(ce(o,"cahaya"),{x:20,y:700,w:580,h:210}),this.gambar(o,"lain.judul",s.mulai.judul))o.lastElementChild.alt=`${r}: ${a.daftar.anak_judul}`;else{let p=wn(ce(o,"teks judul-polos"),s.mulai.judul);p.textContent=r}this.tombolMain=this.tombol(o,"main","panjang",s.mulai.main,"Play"),this.tombol(o,"tentang","pendek",s.mulai.tentang,"Credits"),this.offline=wn(ce(o,"teks offline"),s.mulai.offline);let l=this.akhir=ce(this.tirai,"akhir");this.judul=ce(l,"judul"),this.koin=ce(l,"baris"),this.gambar(this.koin,"tempur.koin"),ce(this.koin,"teks"),this.rincian=ce(l,"teks rincian"),this.jarahan=ce(l,"jarahan"),this.baru=ce(l,"baru"),this.tombol(l,"lanjut","panjang",s.akhir.lanjut,"Continue"),this.tentang=ce(t,"penuh lain");let c=ce(this.tentang,"kertas");ce(c,"teks judul-kertas").textContent=r;for(let p of a.daftar.kredit)ce(c,"teks").textContent=p;this.catatan=ce(c,"teks catatan"),this.tombol(c,"kembali","pendek",null,"Back"),this.toko=ce(t,"penuh toko lain"),this.siap=ce(t,"penuh siap lain"),this.jendela=ce(t,"penuh jendela lain");let u=s.tamat,h=a.daftar.tamat;this.tamat=ce(t,"penuh tamat lain");let d=(p,x,g)=>{let m=wn(ce(this.tamat,p),x);this.gambar(m,g)||m.classList.add("kosong")};d("tamat-kertas",u.kertas,"tamat.kertas"),u.rol.forEach((p,x)=>d(`tamat-rol${x?" kanan":""}`,p,"tamat.rol")),wn(ce(this.tamat,"teks tamat-judul"),u.judul).textContent=h.judul,h.panel.forEach((p,x)=>{let g=x?" kedua":"";d(`tamat-panel${g}`,u.panel[x],p.gambar),wn(ce(this.tamat,`teks tamat-kalimat${g}`),u.kalimat[x]).textContent=p.kalimat}),this.tombol(this.tamat,"tutup","panjang",u.tutup,"Continue");let f=ce(n,"tegak");f.innerHTML=mA,ce(f,"pesan").textContent="Rotate your device",ce(f,"pesan-kecil").textContent=`${r} plays in landscape`}gambar(e,t,n){if(!this.aset.gambar[t])return!1;let a=ce(e,"gambar","img");return a.alt="",a.draggable=!1,a.src=this.aset.url(t),n&&wn(a,n),!0}tombol(e,t,n,a,s){let r=ce(e,`papan ${n}`,"button");r.type="button",r.tabIndex=-1,r.dataset.aksi=t,a&&wn(r,a);let o=ce(r,"isi-papan");return a&&(o.style.inset=`${a.sela}px 0`),this.gambar(o,`lain.tombol-${n}`)||r.classList.add("polos"),ce(o,"label").textContent=s,r}susunPapan(e,t){let n=t?[e.x,e.y,e.skala,t.w,t.h].join():"";if(n===this.tandaSisi||(this.tandaSisi=n,this.sisi.replaceChildren(),!t))return;let a=this.aset.tataLetak.tempur,s=(l,c,u,h)=>{let d=l==="papan-atas"?a.papan_atas:a.papan_bawah,f=ce(this.sisi,l==="papan-atas"?"di-atas":"di-bawah"),p=this.aset.gambar[`tempur.${l}`]?`url("${this.aset.url(`tempur.${l}`)}")`:"none";Object.assign(f.style,{top:`${c}px`,height:`${u}px`,backgroundImage:p,backgroundSize:`${d.w*e.skala}px ${d.h*e.skala}px`,backgroundPosition:`${e.x+d.x*e.skala}px ${-h*e.skala}px`})},r=a.papan_atas,o=a.papan_bawah;s("papan-atas",e.y+r.y*e.skala,r.h*e.skala,0),s("papan-bawah",e.y+o.y*e.skala,o.h*e.skala,0);for(let l=e.y+r.y*e.skala;l>.5;){let c=Math.min(l,Kc.atas*e.skala);l-=c,s("papan-atas",l,c+.5,Kc.atas-c/e.skala)}for(let l=e.y+(o.y+o.h)*e.skala;l<t.h-.01;){let c=Math.min(t.h-l,(o.h-Kc.bawah)*e.skala);s("papan-bawah",l-.5,c+.5,Kc.bawah),l+=c}}atur(e,t){this.susunPapan(e,t),An(this.putar,e.tegak),An(this.panggung,!e.tegak),this.panggung.style.transform=`translate(${e.x}px, ${e.y}px) scale(${e.skala})`}isi(e){let t=e.sim,n=e.layar==="main"||e.layar==="selesai"&&e.tahanHasil,a=t.hasil==="menang";An(this.sisi,n||e.layar==="toko"||e.layar==="siap"),An(this.siap,e.layar==="siap"),this.sisi.classList.toggle("bawah",n),An(this.tempur.e,n),n&&this.tempur.isi(t,e.masukan,e.tombol,e.barang,e.spanduk),An(this.jendela,e.jendela!==null),this.jendela.parentElement.classList.toggle("berjendela",e.jendela!==null),e.jendela&&this.isiJendela(e.jendela);let s=n?"":e.layar==="selesai"?a?"menang":"kalah":e.layar;this.gelap.className!==s&&(this.gelap.className=s),An(this.genting,n&&t.hero.genting!==0),An(this.tentang,e.layar==="tentang"),An(this.toko,e.layar==="toko"),An(this.tamat,e.layar==="tamat");let r=e.layar==="tamat"&&e.tamatLengkap;"lengkap"in this.tamat.dataset!==r&&(r?this.tamat.dataset.lengkap="ya":delete this.tamat.dataset.lengkap),An(this.tirai,e.layar==="mulai"||e.layar==="selesai"&&!n),An(this.mulai,e.layar==="mulai"),An(this.akhir,e.layar==="selesai"),e.layar==="mulai"&&(bo(this.tombolMain.querySelector(".label"),e.memuat===null?"Play":`Loading ${e.memuat}%`),this.tombolMain.classList.toggle("memuat",e.memuat!==null),bo(this.offline,e.memuat===null?pA[e.offline]:""),this.offline.classList.toggle("siap",e.offline==="siap")),e.layar==="tentang"&&bo(this.catatan,e.catatan),e.layar==="selesai"&&!n&&this.isiAkhir(t,a),e.layar==="toko"&&e.toko&&this.isiToko(e.toko,e.kampanye),e.layar==="siap"&&e.siap&&this.isiSiap(e.siap)}isiJendela(e){let t=JSON.stringify(e);if(t===this.tandaJendela)return;this.tandaJendela=t;let n=this.jendela;n.replaceChildren(),n.dataset.jenis=e.jenis,n.dataset.benda=e.benda;let a=wn(ce(n,"kertas-jendela"),e.kotak);a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.judul),ce(a,"teks jendela-judul").textContent=e.judul,this.gambar(a,e.gambar??_n(e.benda),{x:e.kotak.w/2-76,y:112,w:120,h:120});let s=ce(a,"jendela-isi");for(let l of e.isi)ce(s,"teks").textContent=l;e.tidak!==null&&this.tombol(n,"tidak","pendek",e.tombolTidak,e.tidak);let r=this.tombol(n,"ya","pendek",e.tombolYa,e.ya);if(r.classList.toggle("mati",!e.bisa),e.harga===null)return;r.setAttribute("aria-label",`${e.ya}, ${e.harga} gold`);let o=ce(r.querySelector(".isi-papan"),"jendela-harga");this.gambar(o,_n("emas")),ce(o,"teks").textContent=String(e.harga),r.classList.add("berharga")}isiAkhir(e,t){let n=fo(e),a=Gd(e),s=JSON.stringify([e.nomor,e.hasil,e.koin,n,a,e.bonus?.nomor]);if(s===this.tandaAkhir)return;this.tandaAkhir=s,this.akhir.classList.toggle("kalah",!t),this.judul.replaceChildren();for(let o of e.bonus?["Bonus Wave",e.bonus.gerbangHabis?"Is Over":"Cleared"]:t?[`Wave ${e.nomor}`,"Cleared"]:e.hasil==="kalah_hero"?["You Have","Fallen"]:["The Gate","Has Fallen"])ce(this.judul,"teks").textContent=o;bo(this.koin.querySelector(".teks"),`+${e.koin+n} coins`),bo(this.rincian,`Reward ${e.koin}   Collected ${n}`),this.jarahan.replaceChildren(),this.baru.replaceChildren();let r=e.data.unit.barang.filter(o=>a[o]);this.jarahan.classList.toggle("padat",r.length>8);for(let o of r)this.benda(this.jarahan,o,a[o]);for(let o of t&&!e.bonus?I0(e.data.unit,e.nomor+1):[]){let l=ce(this.baru,"baru-satu"),c=ce(l,"baru-kartu");this.gambar(c,"tempur.kartu");let u=ce(c,"baru-gambar");this.gambar(u,qd[o.kunci]);let h=ce(l,"baru-teks");ce(h,"teks kecil").textContent="Unlocked",ce(h,"teks besar").textContent=o.nama}}benda(e,t,n){let a=ce(e,"benda");return a.dataset.benda=t,a.setAttribute("role","img"),a.setAttribute("aria-label",`${_i(t)}, ${n}`),this.gambar(a,_n(t)),ce(a,"teks jumlah").textContent=`\xD7${n}`,a}isiToko(e,t){let n=t.barang.emas??0,a=JSON.stringify([e,t.koin,n,t.gelombang]);if(a===this.tandaToko)return;this.tandaToko=a;let s=this.toko;s.replaceChildren();let r=ce(s,"atas");this.gambar(r,"tempur.papan-atas"),ce(r,"teks nama-toko").textContent=e.tamat?"All Waves Cleared":"Shop",this.gambar(r,"tempur.koin",{x:1376,y:6,w:72,h:72}),ce(r,"teks uang").textContent=String(t.koin),this.gambar(r,_n("emas"),{x:1140,y:9,w:68,h:68}),ce(r,"teks uang emas").textContent=String(n);for(let o of e.tabs){let l=wn(ce(s,`tab${o.jenis===e.tab?" aktif":""}`,"button"),o.kotak);l.type="button",l.tabIndex=-1,l.dataset.tab=o.jenis,l.setAttribute("aria-pressed",String(o.jenis===e.tab)),l.setAttribute("aria-label",o.isi?`${o.nama}, ${o.isi}`:o.nama),ce(l,"tab-nama").textContent=o.nama,ce(l,"tab-isi").textContent=o.isi}for(let o of e.kartu)this.kartu(s,o);if(!e.tamat){let o=wn(ce(s,"teks berikut"),this.aset.tataLetak.toko.berikut);o.textContent=`Wave ${t.gelombang} is coming`}this.tombol(s,"lanjut","pendek",e.lanjut,e.tamat?"Play Again":"Next").classList.toggle("kecil",e.tamat)}isiKartu(e,t){let n=t==="tebasan_angin"||t==="panggil_petir";!n&&!this.gambar(e,"tempur.kartu")&&e.classList.add("polos");let a=ce(e,n?"muka jurus":"muka");this.gambar(a,qd[t]??_n(t)),n&&this.gambar(a,"tempur.cincin-jurus")}isiSiap(e){let t=JSON.stringify(e);if(t===this.tandaSiap)return;this.tandaSiap=t;let n=this.siap;n.replaceChildren();let a=ce(n,"atas");this.gambar(a,"tempur.papan-atas"),ce(a,"teks nama-toko").textContent=`Prepare for Wave ${e.nomor}`;let s=(o,l,c)=>{let u=wn(ce(n,o,"button"),l);return u.type="button",u.tabIndex=-1,u.setAttribute("aria-label",c),u};for(let o of e.tabs){let l=s(`tab${o.jenis===e.tab?" aktif":""}`,o.kotak,`${o.nama}, ${o.isi}`);l.dataset.tab=o.jenis,l.setAttribute("aria-pressed",String(o.jenis===e.tab)),ce(l,"tab-nama").textContent=o.nama,ce(l,"tab-isi").textContent=o.isi}ce(n,"teks petunjuk").textContent=e.petunjuk;for(let o of e.slot){let l=s(`slot${o.terkunci?" terkunci":o.kunci?"":" kosong"}`,o.kotak,o.kunci?`Remove ${o.nama}`:`${o.nama} slot`);l.dataset.slot=o.kunci??"",o.kunci&&this.isiKartu(l,o.kunci),o.terkunci&&this.gambar(l,"tempur.tutup",{x:5,y:8,w:o.kotak.w-10,h:o.kotak.h-16}),ce(l,"slot-nama").textContent=o.nama}e.penjelasan&&(ce(n,"teks penjelasan").textContent=e.penjelasan);for(let o of e.daftar){let l=s(`pilih${o.dipilih?" dipilih":""}${o.bisa?"":" habis"}`,o.kotak,`${o.nama}, ${o.rincian}, ${o.dipilih?"chosen":o.bisa?"not chosen":"none left"}`);l.dataset.kunci=o.kunci,l.setAttribute("aria-pressed",String(o.dipilih)),this.isiKartu(l,o.kunci),ce(l,"slot-nama").textContent=o.nama,ce(l,"pilih-rincian").textContent=o.rincian}let r=ce(n,`musuh${e.musuh.length>4?" banyak":""}`);ce(r,"teks musuh-judul").textContent="Enemies";for(let o of e.musuh){let l=ce(r,"teks musuh-satu");l.dataset.musuh=o.jenis,l.textContent=`${o.nama} \xD7${o.jumlah}`}this.tombol(n,"kembali","pendek",e.kembali,"Back"),this.tombol(n,"lanjut","pendek",e.lanjut,"Fight")}kartu(e,t){let n=t.keadaan==="terkunci"?t.tertutup?"kunci":"nanti":t.keadaan,a=wn(ce(e,`kartu ${n}`,"button"),t.kotak);a.type="button",a.tabIndex=-1,a.dataset.kunci=t.kunci,this.gambar(a,"lain.kartu-toko")||a.classList.add("polos");let s=ce(a,"barang");if(this.gambar(s,qd[t.kunci]??_n(t.kunci)),ce(a,"nama").textContent=t.nama,n==="kunci")this.gambar(a,"tempur.tutup",{x:52,y:14,w:186,h:140});else{if(t.keterangan.length){let c=ce(a,"angka keterangan");for(let u of t.keterangan)ce(c,"angka-baris").textContent=u}let o=ce(a,"level");for(let c=1;c<=t.maks;c++)ce(o,c<=t.level?"isi":"kosong","i");let l=ce(a,"angka");for(let[c,u,h]of t.angka){let d=ce(l,"angka-baris");d.append(`${c} ${u}`),h&&(ce(d,"","em").textContent=` \u2192 ${h}`)}}let r=ce(a,"harga");t.keadaan==="bisa"||t.keadaan==="kurang"?(this.gambar(r,_n(t.mata)),ce(r,"angka-harga","span").textContent=String(t.harga)):r.textContent=t.status,t.maks?a.setAttribute("aria-label",`${t.nama}, level ${t.level}, ${t.keadaan==="bisa"?`upgrade for ${t.status}`:t.keadaan==="kurang"?`needs ${t.status}`:t.status.toLowerCase()}`):a.setAttribute("aria-label",[t.nama,...t.keterangan,t.keadaan==="bisa"?`buy for ${t.status}`:t.keadaan==="kurang"?`needs ${t.status}`:t.status.toLowerCase()].join(", "))}};var gA=[3,2.5,2],P0=[2,1.5,1.25,1],L0=3,D0=2.5,Yd=2,_A=2e3,xA=3,bA=500,vA=.4,N0=3e3,yA=16.7+1.5,Yc=[28,39],MA=500,U0=2,$c=class{constructor(e){this.rasio=1;this.penuh=1;this.efek=0;this.keadaan="biasa";this.tingkat=[1];this.awal=1;this.semula=1;this.efekSemula=0;this.jarak=[];this.lama=0;this.lewati=0;this.tenang=0;this.berat=0;this.dinilai=!1;this.kuatTerus=!0;this.penuhBerat=!1;this.dibatasi=!1;this.pasang(e)}pasang(e){let t=Math.min(L0,e),n=t>P0[0]?gA:P0;this.penuh=t,this.tingkat=[t,...n.filter(a=>a<t-.01)],this.rasio=this.awal=this.semula=t>D0?D0:t,this.efek=0,this.keadaan="biasa",this.penuhBerat=this.dibatasi=!1,this.bersih()}layar(e){Math.min(L0,e)!==this.penuh&&this.pasang(e)}bersih(){this.jarak.length=0,this.lama=0,this.berat=0}ganti(e,t){return this.bersih(),this.keadaan=t,e===this.rasio?!1:(this.rasio=e,this.lewati=U0,!0)}diBawah(){return this.tingkat.find(e=>e<this.rasio-.01)}diAtas(e){return[...this.tingkat].reverse().find(t=>t>this.rasio+.01&&t<e+.01)}pulih(e){return this.efek=this.efekSemula,this.ganti(this.semula,e)}berhenti(){return this.keadaan==="coba"?this.pulih("biasa"):(this.bersih(),!1)}tunda(){return this.tenang=N0,this.berhenti()}catat(e){if(this.keadaan==="terkunci")return!1;if(e>MA)return this.bersih(),!1;if(this.tenang>0)return this.tenang-=e,!1;if(this.lewati>0)return this.lewati--,!1;if(this.jarak.push(e),this.lama+=e,this.lama<(this.keadaan==="biasa"?_A:bA))return!1;this.keadaan==="coba"&&this.jarak.splice(0,Math.floor(this.jarak.length*vA));let t=this.jarak.sort((o,l)=>o-l),n=t[Math.min(t.length-1,Math.floor(t.length*.95))],a=t[Math.floor(t.length/2)];this.jarak=[],this.lama=0;let s=n<=yA,r=this.tingkat[this.tingkat.length-1];if(this.keadaan==="coba"){if(a>=Yc[0])return this.dibatasi=!0,this.pulih("terkunci");let o=s?this.diAtas(this.semula):void 0;return o===void 0?this.ganti(this.rasio,"biasa"):this.ganti(o,"naik")}if(this.keadaan==="naik"){if(!s)return this.ganti(this.diBawah()??this.rasio,"biasa");let o=this.diAtas(this.semula);return o===void 0?this.ganti(this.rasio,"biasa"):this.ganti(o,"naik")}if(a<Yc[0]&&(this.dibatasi=!1),this.dinilai=!0,s)return this.berat=0,!1;if(this.kuatTerus=!1,++this.berat<xA)return!1;if(this.rasio>this.awal+.01&&(this.penuhBerat=!0),a>=Yc[0]&&a<=Yc[1]){if(this.dibatasi)return this.ganti(this.rasio,"terkunci");if(this.efek<Yd||this.rasio>r+.01)return this.semula=this.rasio,this.efekSemula=this.efek,this.efek=Yd,this.ganti(r,"coba")}return this.efek<Yd?(this.efek++,this.bersih(),!1):this.ganti(this.diBawah()??this.rasio,"biasa")}gelombangBaru(){this.keadaan==="coba"&&this.pulih("biasa");let e=this.diAtas(this.awal);e!==void 0?this.rasio=e:this.efek>0?this.efek--:this.dinilai&&this.kuatTerus&&!this.penuhBerat&&(this.rasio=this.diAtas(this.penuh)??this.rasio),this.dinilai=!1,this.kuatTerus=!0,this.keadaan="biasa",this.lewati=U0,this.tenang=N0,this.bersih()}};var O0=.1,SA=.05,F0=.6,Jd=.6,Zd=.4,TA=.35,AA=14,wA=2,EA=3,$d=.3,kA=.15,B0=.8,RA=.4,Jc=class{constructor(){this.klip="diam";this.t=0;this.lalu=null;this.campur=1;this.lama=O0}ganti(e,t,n=!1){(e!==this.klip||n)&&((!n||!this.lalu||this.campur>=.5)&&(this.lalu={klip:this.klip,t:this.t}),this.campur=0,this.lama=n?SA:O0),this.klip=e,this.t=t}maju(e){this.campur=Math.min(1,this.campur+e/this.lama),this.campur===1&&(this.lalu=null)}},Qd=i=>i*(Math.PI/2-TA),G0=Math.sin(Qd(1)),z0=["serang1","serang2","serang3"],Zc=class{constructor(){this.aktor=new Map;this.model={};this.giliran=0;this.xHero=0;this.paksa=null;this.tanpaPotong=!1;this.catatan=null}pasang(e,t){this.model[e]=t}punya(e){return this.model[e]!==void 0}mulai(e){this.aktor.clear(),this.giliran=0,this.xHero=e.hero.x,this.punya("hero")&&this.ambil("hero","hero",0,e.hero.x,1)}ambil(e,t,n,a,s){let r=this.aktor.get(e);return r||(r={jenis:t,id:n,x:a,hadap:s,sudut:Qd(s),atas:new Jc,bawah:new Jc,serangan:null,reaksi:-1,sejakReaksi:F0,mati:-1,hilang:0,gerak:"",fase:n*.37,beku:0,sisa:0,keadaan:"",pukulan:0,naik:0},this.aktor.set(e,r)),r}klipSerang(e){return e.jenis!=="hero"?e.pukulan%2&&this.model[e.jenis].klip.serang2?"serang2":"serang":z0[this.paksa??this.giliran%z0.length]}tick(e){let t=e.data.unit.tick_per_detik,n=1/t,a=new Set,s=new Set,r=new Set,o=!1,l=!1,c=!1;for(let h of e.kejadian)h.j==="kena"?a.add(h.id):h.j==="hero_kena"?o=!0:h.j==="tebas"?l=!0:h.j==="panah_lepas"?c=!0:h.j==="sekutu_kena"?s.add(h.id):h.j==="sekutu_serang"?r.add(h.id):(h.j==="tempa"||h.j==="pulih")&&r.add(h.oleh);let u=new Set;if(this.punya("hero")){let h=e.hero,d=e.data.unit.hero;u.add("hero");let f=this.ambil("hero","hero",0,h.x,h.hadap),p=Math.abs(h.x-this.xHero)*t,x=null;h.keadaan==="serang"?x=h.sisa:h.tarik>0?x=h.tarik:h.jedaSerang>0&&e.musuh.some(m=>ot(m)&&Math.abs(m.x-h.x)<=d.jangkauan)&&(x=h.jedaSerang+Math.round(d.ancang*t));let g=p<1e-6?null:Math.sign(h.x-this.xHero)!==h.hadap?"mundur":"lari";this.terapkan(f,{x:h.x,hadap:h.hadap,beku:h.beku,mati:h.keadaan==="mati",menuju:x,mengenai:l||c,klip:c||h.tarik>0?"panah":void 0,gerak:g,laju:p,reaksi:o?"penuh":null},n),this.xHero=h.x}for(let h of e.musuh){if(!this.punya(h.jenis))continue;let d=`musuh${h.id}`;u.add(d);let f=this.ambil(d,h.jenis,h.id,h.x,-1),p=f.keadaan==="serang"&&h.keadaan==="serang"&&f.sisa===1&&h.sisa===h.selang,x=h.keadaan==="terpental"&&a.has(h.id),g=h.keadaan==="jalan"&&h.x!==f.x?h.kecepatan:0;this.terapkan(f,{x:h.x,hadap:-1,beku:h.beku,mati:h.keadaan==="mati",menuju:h.keadaan==="serang"?h.sisa:null,mengenai:p,klip:h.gerakan?e.data.unit.musuh[h.jenis].gerakan[h.gerakan].klip:void 0,gerak:g?"jalan":null,laju:g,reaksi:x?"penuh":a.has(h.id)?"ringan":null},n),f.sisa=h.sisa,f.keadaan=h.keadaan,ot(h)&&this.lewati(e,f,n)}for(let h of e.sekutu){if(!this.punya(h.jenis))continue;let d=`sekutu${h.id}`;u.add(d);let f=this.ambil(d,h.jenis,h.id,h.x,1);f.jenis=h.jenis;let p=h.keadaan==="jalan"?Uc(e,h.jenis):0;this.terapkan(f,{x:h.x,hadap:1,beku:h.beku,mati:h.keadaan==="mati",menuju:h.keadaan==="serang"?h.sisa:null,mengenai:r.has(h.id),gerak:p?"jalan":null,laju:p,reaksi:s.has(h.id)?"ringan":null},n)}for(let h of e.penjaga){if(!this.punya("pemanah"))break;let d=`penjaga${h.id}`;u.add(d),this.terapkan(this.ambil(d,"pemanah",h.id,h.x,1),{x:h.x,hadap:1,beku:0,mati:!1,menuju:h.sisa>0?h.sisa:null,mengenai:e.kejadian.some(f=>f.j==="penjaga_lepas"&&f.id===h.id),gerak:null,laju:0,reaksi:null},n)}for(let[h,d]of this.aktor)u.has(h)||this.jasad(h,d,n)}lewati(e,t,n){let a=this.model[t.jenis].melayang;if(!a)return;let s=a[t.serangan?1:0],r=0;for(let o of e.sekutu){let l=Math.abs(o.x-t.x),c=this.model[o.jenis]?.puncak;if(!ot(o)||c===void 0||l>=$d)continue;let u=Math.min(1,($d-l)/($d-kA));r=Math.max(r,(c-s)*u*u*(3-2*u))}t.naik+=Math.max(-B0*n,Math.min(B0*n,r-t.naik))}sela(e){for(let[t,n]of this.aktor){if(n.mati>=0){t==="hero"?this.majuMati(n,e):this.jasad(t,n,e);continue}this.terapkan(n,{x:n.x,hadap:n.hadap,beku:0,mati:!1,menuju:null,mengenai:!1,gerak:null,laju:0,reaksi:null},e)}}majuMati(e,t){let n=this.model[e.jenis].klip.mati;e.mati=Math.min(n.detik,e.mati+t),e.naik=Math.max(0,e.naik-RA*t);for(let a of[e.atas,e.bawah])a.ganti("mati",e.mati),a.maju(t)}jasad(e,t,n){if(t.mati<0){this.aktor.delete(e);return}let a=t.mati>=this.model[t.jenis].klip.mati.detik;this.majuMati(t,n),a&&(t.hilang+=n/(Jd+Zd))>=1&&this.aktor.delete(e)}terapkan(e,t,n){let a=this.model[e.jenis],s=a.klip;e.x=t.x,e.hadap=t.hadap;let r=Qd(t.hadap)-e.sudut;if(e.sudut+=Math.sign(r)*Math.min(Math.abs(r),AA*n),t.mati){e.mati<0&&(e.mati=0,e.serangan=null),this.majuMati(e,n);return}e.mati>=0&&(e.mati=-1,e.hilang=0);let o=e.beku>0;if(e.beku=t.beku,o&&!t.mengenai&&!t.reaksi)return;e.sejakReaksi+=n;let l=A=>s[A].kena*s[A].detik,c=e.serangan,u=t.menuju!==null&&t.menuju*n<=l(t.klip??this.klipSerang(e))+1e-9,h=e.jenis==="hero"&&!!c&&!c.sudahKena&&c.klip!=="panah"&&!t.mengenai,d=h&&t.klip==="panah"&&c.t<l(c.klip),f=h&&!!c.batal&&u&&!d&&c.t>=l(c.klip);f&&(c=e.serangan=null),c&&!d&&!c.sudahKena&&(t.mengenai||t.menuju!==null)&&c.klip==="panah"!=(t.klip==="panah")&&(c=e.serangan=null);let p=f||!this.tanpaPotong&&!t.mengenai&&!!c?.sudahKena&&u;if(p&&(c=e.serangan=null),t.mengenai?((!c||c.sudahKena)&&(c=e.serangan={klip:t.klip??this.klipSerang(e),t:0,sudahKena:!1,maju:0,tampil:0}),this.catatan?.push({jenis:e.jenis,klip:c.klip,loncat:l(c.klip)-c.t,maju:c.maju,tampil:c.tampil,susulan:!!c.susulan}),c.t=l(c.klip),c.sudahKena=!0,e.pukulan++,e.jenis==="hero"&&!t.klip&&this.giliran++):c?.sudahKena&&(c.t+=n,c.t>=s[c.klip].detik&&(c=e.serangan=null)),c&&h&&(d||!u))c.batal=!0,c.t+=d?n*wA:n,c.t>=s[c.klip].detik&&(c=e.serangan=null);else if(!t.mengenai&&!c?.sudahKena){let A=c?.klip??t.klip??this.klipSerang(e);(e.jenis!=="hero"||t.menuju!==null)&&t.menuju!==null&&t.menuju*n<=l(A)+1e-9?(c=e.serangan??(e.serangan={klip:A,t:0,sudahKena:!1,maju:0,tampil:0,susulan:f}),c.batal=!1,c.maju=(l(c.klip)-c.t)/(t.menuju+1),c.t+=c.maju,c.tampil++):c=e.serangan=null}c?e.reaksi=-1:t.reaksi&&s.kena&&e.sejakReaksi>=F0?(e.reaksi=0,e.sejakReaksi=0):e.reaksi>=0&&(e.reaksi+=n)>=s.kena.detik&&(e.reaksi=-1);let x=t.gerak&&s[t.gerak]?t.gerak:null,g=x??"diam";e.gerak!==g&&(e.gerak=g,x&&(e.fase=0)),e.fase=(e.fase+n*(x?Math.min(EA,t.laju/(a.langkah[x]||t.laju)):1))%s[g].detik;let m=c?{klip:c.klip,t:c.t}:e.reaksi>=0?{klip:"kena",t:e.reaksi}:null,T=m??{klip:g,t:e.fase},E=m&&!x?m:{klip:g,t:e.fase};e.atas.ganti(T.klip,T.t,p),e.bawah.ganti(E.klip,E.t,p&&!x),e.atas.maju(n),e.bawah.maju(n)}},H0=i=>Math.max(0,(i.hilang*(Jd+Zd)-Jd)/Zd);var V0={ArrowLeft:"kiri",KeyA:"kiri",ArrowRight:"kanan",KeyD:"kanan",KeyQ:"tebasan_angin",KeyK:"tebasan_angin",KeyE:"panggil_petir",KeyL:"panggil_petir",Digit1:"murid",Digit2:"pesumo",Digit3:"biksu",Digit4:"pemanah",Digit5:"naik_poin",KeyF:"naik_poin"},CA=i=>({ArrowLeft:"kiri",KeyA:"kiri",ArrowRight:"kanan",KeyD:"kanan",KeyQ:"panggilan_suci",KeyK:"panggilan_suci",KeyE:"pusaran_angin",KeyL:"pusaran_angin",...Object.fromEntries(i.map((e,t)=>[`Digit${t+1}`,e])),[`Digit${i.length+1}`]:"naik_poin",KeyF:"naik_poin"}),IA={tebasan_angin:{j:"kemampuan",nama:"tebasan_angin"},panggil_petir:{j:"kemampuan",nama:"panggil_petir"},murid:{j:"panggil",nama:"murid"},pemanah:{j:"panggil",nama:"pemanah"},pesumo:{j:"panggil",nama:"pesumo"},biksu:{j:"panggil",nama:"biksu"},naik_poin:{j:"naik_poin"},panggilan_suci:{j:"kemampuan",nama:"panggilan_suci"},pusaran_angin:{j:"kemampuan",nama:"pusaran_angin"},pandai_besi:{j:"panggil",nama:"pandai_besi"},zirah_berat:{j:"panggil",nama:"zirah_berat"},penyembuh:{j:"panggil",nama:"penyembuh"},penunggang:{j:"panggil",nama:"penunggang"},panglima:{j:"panggil",nama:"panglima"}},Qc=class{constructor(){this.penekan=new Map;this.sekali=[];this.arahLalu=0;this.peta=V0}tekan(e,t){if(this.penekan.get(e)===t)return;this.penekan.set(e,t);let n=IA[t];n&&this.sekali.push(n)}kirim(e){this.sekali.push(e)}lepas(e){this.penekan.delete(e)}lepasSemua(){this.penekan.clear(),this.sekali=[]}ditekan(e){return[...this.penekan.values()].includes(e)}ambil(){let e=[],t=(this.ditekan("kanan")?1:0)-(this.ditekan("kiri")?1:0);return t!==this.arahLalu&&e.push({j:"gerak",arah:t}),e.push(...this.sekali),this.arahLalu=t,this.sekali=[],e}mulaiUlang(){this.arahLalu=0,this.sekali=[]}aturTuts(e){this.peta=e?CA(e):V0}tuts(e,t){let n=this.peta[e];return n?(t?this.tekan(`tuts:${e}`,n):this.lepas(`tuts:${e}`),!0):!1}jari(e,t,n,a){let s=a.find(r=>zt(r,t,n));s?this.tekan(`jari:${e}`,s.aksi):this.lepas(`jari:${e}`)}};function W0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},r={},o=i[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p]),f++}if(f!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=j0(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in r){let h=r[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<r[u].length;++x)f.push(r[u][x][d]);let p=j0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function j0(i){let e,t,n,a=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?en:u.gpuType;if(a===-1&&(a=h),a!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let r=new e(s),o=new vt(r,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else r.set(u.array,l);l+=u.count*t}return a!==void 0&&(o.gpuType=a),o}var PA=new Float64Array(1),YR=new Int32Array(PA.buffer);function ef(i,e){if(e===qh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ds||e===Zr){let t=i.getIndex();if(t===null){let s=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,a=[];if(e===Ds)for(let s=1;s<=n;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(a),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gs(i){let e=new Map,t=new Map,n=i.clone();return X0(i,n,function(a,s){e.set(s,a),t.set(a,s)}),n.traverse(function(a){if(!a.isSkinnedMesh)return;let s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function X0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)X0(i.children[n],e.children[n],t)}var eu=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new tu(t,Xe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new tu(t,Xe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mf(t)})}load(e,t,n,a){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=Ui.extractUrlBase(e);r=Ui.resolveURL(c,this.path)}else r=Ui.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){a?a(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Es(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,a){let s,r={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===J0){try{r[Xe.KHR_BINARY_GLTF]=new Sf(e)}catch(h){a&&a(h);return}s=JSON.parse(r[Xe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Cf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case Xe.KHR_MATERIALS_UNLIT:r[h]=new rf;break;case Xe.KHR_DRACO_MESH_COMPRESSION:r[h]=new Tf(s,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:r[h]=new Af;break;case Xe.KHR_MESH_QUANTIZATION:r[h]=new wf;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,a)}parseAsync(e,t){let n=this;return new Promise(function(a,s){n.parse(e,t,a,s)})}};function LA(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function yt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sf=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,a=t.length;n<a;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,a=t.cache.get(n);if(a)return a;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],rn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ca(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zr(u),c.distance=h;break;case"spot":c=new Br(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),a=Promise.resolve(c),t.cache.add(n,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},rf=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let a=[];e.color=new Ee(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],rn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(n.assignTexture(e,"map",s.baseColorTexture,gt))}return Promise.all(a)}},of=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(s,s)}return Promise.all(a)}},cf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(a)}},uf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},hf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},df=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},ff=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},pf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],rn),Promise.all(a)}},mf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],rn),n.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(a)}},_f=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(a)}},xf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return yt(this.parser,e,this.name)!==null?cn:null}extendMaterialParams(e,t){let n=yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},bf=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,a=n.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},vf=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}},yf=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}},tu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let a=n.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=a.byteOffset||0,c=a.byteLength||0,u=a.count,h=a.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,h,d,a.mode,a.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(u*h);return r.decodeGltfBuffer(new Uint8Array(f),u,h,d,a.mode,a.filter),f})})}else return null}},Mf=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let a=t.meshes[n.mesh];for(let c of a.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],l={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new ke,g=new N,m=new _t,T=new N(1,1,1),E=new Xt(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&T.fromBufferAttribute(l.SCALE,v),E.setMatrixAt(v,x.compose(g,m,T));let A=null;for(let v in l)if(v==="_COLOR_0"){let S=l[v];E.instanceColor=new ln(S.array,S.itemSize,S.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(A===null){let _=E.geometry;A=new Lt,A.name=_.name;for(let b in _.attributes)A.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)A.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&A.setIndex(_.index),A.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)A.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(A.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(A.boundingSphere=_.boundingSphere.clone()),A.drawRange.start=_.drawRange.start,A.drawRange.count=_.drawRange.count,A.userData=Object.assign({},_.userData),E.geometry=A}let S=l[v];A.setAttribute(v,new ln(S.array,S.itemSize,S.normalized))}At.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},J0="glTF",vo=12,K0={JSON:1313821514,BIN:5130562},Sf=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==J0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-vo,s=new DataView(e,vo),r=0;for(;r<a;){let o=s.getUint32(r,!0);r+=4;let l=s.getUint32(r,!0);if(r+=4,l===K0.JSON){let c=new Uint8Array(e,vo+r,o);this.content=n.decode(c)}else if(l===K0.BIN){let c=vo+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(let u in r){let h=kf[u]||u.toLowerCase();o[h]=r[u]}for(let u in e.attributes){let h=kf[u]||u.toLowerCase();if(r[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Hs[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){a.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}h(f)},o,c,rn,d)})})}},Af=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wf=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},nu=class extends li{constructor(e,t,n,a){super(e,t,n,a)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=a-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,T=1-g,E=m-d+h;for(let A=0;A!==o;A++){let v=r[x+A+o],S=r[x+A+l]*u,_=r[p+A+o],b=r[p+A]*u;s[A]=T*v+E*S+g*_+m*b}return s}},DA=new _t,Ef=class extends nu{interpolate_(e,t,n,a){let s=super.interpolate_(e,t,n,a);return DA.fromArray(s).normalize().toArray(s),s}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},q0={9728:ut,9729:Et,9984:Ps,9985:zl,9986:Wr,9987:di},Y0={33071:Un,33648:fs,10497:dn},tf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ia={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NA={CUBICSPLINE:void 0,LINEAR:Sa,STEP:Ma},nf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function UA(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ea({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),i.DefaultMaterial}function Va(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function OA(i,e,t){let n=!1,a=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(a=!0),h.COLOR_0!==void 0&&(s=!0),n&&a&&s)break}if(!n&&!a&&!s)return Promise.resolve(i);let r=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(d)}if(a){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),a&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function FA(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,a=t.length;n<a;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function BA(i){let e,t=i.extensions&&i.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+af(t.attributes):e=i.indices+":"+af(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,a=i.targets.length;n<a;n++)e+=":"+af(i.targets[n]);return e}function af(i){let e="",t=Object.keys(i).sort();for(let n=0,a=t.length;n<a;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Rf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zA(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var GA=new ke,Cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new LA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);a=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||s&&r<98?(this.textureLoader=new Ur(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Gr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Es(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:n,userData:{}};return Va(s,o,a),xi(o,a),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){let r=t[a].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){let r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let a=n.clone(),s=(r,o)=>{let l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(let[c,u]of r.children.entries())s(u,o.children[c])};return s(n,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let a=e(t[n]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let a=0;a<t.length;a++){let s=e(t[a]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,a=this.cache.get(n);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(n,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(s,r){n.load(Ui.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let a=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+a)})}loadAccessor(e){let t=this,n=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let r=tf[a.type],o=Hs[a.componentType],l=a.normalized===!0,c=new o(a.count*r);return Promise.resolve(new vt(c,r,l))}let s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],l=tf[a.type],c=Hs[a.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=a.byteOffset||0,f=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,p=a.normalized===!0,x,g;if(f&&f!==h){let m=Math.floor(d/f),T="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count,E=t.cache.get(T);E||(x=new c(o,m*f,a.count*f/u),E=new ys(x,f/u),t.cache.add(T,E)),g=new Ms(E,l,d%f/u,p)}else o===null?x=new c(a.count*l):x=new c(o,d,a.count*l),g=new vt(x,l,p);if(a.sparse!==void 0){let m=tf.SCALAR,T=Hs[a.sparse.indices.componentType],E=a.sparse.indices.byteOffset||0,A=a.sparse.values.byteOffset||0,v=new T(r[1],E,a.sparse.count*m),S=new c(r[2],A,a.sparse.count*l);o!==null&&(g=new vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=v.length;_<b;_++){let R=v[_];if(g.setX(R,S[_*l]),l>=2&&g.setY(R,S[_*l+1]),l>=3&&g.setZ(R,S[_*l+2]),l>=4&&g.setW(R,S[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let a=this,s=this.json,r=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=r.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[r.sampler]||{};return u.magFilter=q0[d.magFilter]||Et,u.minFilter=q0[d.minFilter]||di,u.wrapS=Y0[d.wrapS]||dn,u.wrapT=Y0[d.wrapT]||dn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ut&&u.minFilter!==Et,a.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let r=a.images[e],o=self.URL||self.webkitURL,l=r.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)u=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new bt(g);m.needsUpdate=!0,f(m)}),t.load(Ui.resolveURL(d,s.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),xi(d,r),d.userData.mimeType=r.mimeType||zA(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,a){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(r);r=s.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,l)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ws,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new As,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(a||s||r){let o="ClonedMaterial:"+n.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ea}loadMaterial(e){let t=this,n=this.json,a=this.extensions,s=n.materials[e],r,o={},l=s.extensions||{},c=[];if(l[Xe.KHR_MATERIALS_UNLIT]){let h=a[Xe.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],rn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,gt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Bn);let u=s.alphaMode||nf.OPAQUE;if(u===nf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===nf.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Ot&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Fe(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==Ot&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Ot){let h=s.emissiveFactor;o.emissive=new Ee().setRGB(h[0],h[1],h[2],rn)}return s.emissiveTexture!==void 0&&r!==Ot&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,gt)),Promise.all(c).then(function(){let h=new r(o);return s.name&&(h.name=s.name),xi(h,s),t.associations.set(h,{materials:e}),s.extensions&&Va(a,h,s),h})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,a=this.primitiveCache;function s(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $0(l,o,t)})}let r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=BA(c),h=a[u];if(h)r.push(h.promise);else{let d;c.extensions&&c.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=$0(new Lt,c,t),c.mode===Hn.TRIANGLE_STRIP?d=d.then(f=>ef(f,Zr)):c.mode===Hn.TRIANGLE_FAN&&(d=d.then(f=>ef(f,Ds))),a[u]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,a=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let l=0,c=r.length;l<c;l++){let u=r[l].material===void 0?UA(this.cache):this.getDependency("material",r[l].material);o.push(u)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],g=r[f],m,T=c[f];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0){let E=s.isSkinnedMesh===!0,A=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&A===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&A?new yr(x,T):new rt(x,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Hn.LINES)m=new Sr(x,T);else if(g.mode===Hn.LINE_STRIP)m=new wa(x,T);else if(g.mode===Hn.LINE_LOOP)m=new Tr(x,T);else if(g.mode===Hn.POINTS)m=new Ar(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&FA(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),xi(m,s),g.extensions&&Va(a,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Va(a,h[0],s),h[0];let d=new yn;s.extensions&&Va(a,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(wc.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(t=new Ra(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let a=0,s=t.joints.length;a<s;a++)n.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){let s=a.pop(),r=a,o=[],l=[];for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h){o.push(h);let d=new ke;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mr(o,l)})}loadAnimation(e){let t=this.json,n=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],l=[],c=[],u=[];for(let h=0,d=a.channels.length;h<d;h++){let f=a.channels[h],p=a.samplers[f.sampler],x=f.target,g=x.node,m=a.parameters!==void 0?a.parameters[p.input]:p.input,T=a.parameters!==void 0?a.parameters[p.output]:p.output;x.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",T)),c.push(p),u.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let E=0,A=d.length;E<A;E++){let v=d[E],S=f[E],_=p[E],b=x[E],R=g[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let k=n._createAnimationTracks(v,S,_,b,R);if(k)for(let P=0;P<k.length;P++)m.push(k[P])}let T=new Ni(s,void 0,m);return xi(T,a),T})}createNodeMesh(e){let t=this.json,n=this,a=t.nodes[e];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=a.weights.length;l<c;l++)o.morphTargetInfluences[l]=a.weights[l]}),r})}loadNode(e){let t=this.json,n=this,a=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=a.children||[];for(let c=0,u=o.length;c<u;c++)r.push(n.getDependency("node",o[c]));let l=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,GA)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new N().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],l=a._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(c){return a._getNodeRef(a.cameraCache,s.camera,c)})),a._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Ss:c.length>1?u=new yn:c.length===1?u=c[0]:u=new At,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=r),xi(u,s),s.extensions&&Va(n,u,s),s.matrix!==void 0){let h=new ke;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!a.associations.has(u))a.associations.set(u,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){let h=a.associations.get(u);a.associations.set(u,{...h})}return a.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],a=this,s=new yn;n.name&&(s.name=a.createUniqueName(n.name)),xi(s,n),n.extensions&&Va(t,s,n);let r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(a.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(Gs(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of a.associations)(d instanceof on||d instanceof bt)&&h.set(d,f);return u.traverse(d=>{let f=a.associations.get(d);f!=null&&h.set(d,f)}),h};return a.associations=c(s),s})}_createAnimationTracks(e,t,n,a,s){let r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ia[s.path]===ia.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ia[s.path]){case ia.weights:u=Pi;break;case ia.rotation:u=Li;break;case ia.translation:case ia.scale:u=Qi;break;default:n.itemSize===1?u=Pi:u=Qi;break}let h=a.interpolation!==void 0?NA[a.interpolation]:Sa,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+ia[s.path],t.array,d,h);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Rf(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*n;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let a=this instanceof Li?Ef:nu;return new a(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HA(i,e,t){let n=e.attributes,a=new Sn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(a.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let u=Rf(Hs[o.componentType]);a.min.multiplyScalar(u),a.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new N,l=new N;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Rf(Hs[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}i.boundingBox=a;let r=new fn;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,i.boundingSphere=r}function $0(i,e,t){let n=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(l){i.setAttribute(o,l)})}for(let r in n){let o=kf[r]||r.toLowerCase();o in i.attributes||a.push(s(n[r],o))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});a.push(r)}return We.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),xi(i,e),HA(i,e,t),Promise.all(a).then(function(){return e.targets!==void 0?OA(i,e.targets,t):i})}var VA=/^(root|hips|thigh|shin|foot)/;function jA(i){let e=s=>{let r=i.clone();return r.name=`${i.name}@${s?"bawah":"atas"}`,r.tracks=r.tracks.filter(o=>VA.test(o.name)===s),r},t=s=>new Ni(`${s.name}@ulang`,s.duration,s.tracks),n=e(!1),a=e(!0);return{atas:n,bawah:a,ulang:{atas:t(n),bawah:t(a)}}}function WA(i,e){let t=Gs(i),n=new Cs(t),a=n.clipAction(e);a.play();let s=["footL","footR"].map(c=>t.getObjectByName(c));if(!s[0]||!s[1])return 0;let r=48,o=[[],[]],l=new N;for(let c=0;c<=r;c++)a.time=c/r*e.duration,n.update(0),t.updateMatrixWorld(!0),s.forEach((u,h)=>o[h].push(u.getWorldPosition(l).z));return n.stopAllAction(),o.reduce((c,u)=>c+Math.max(...u)-Math.min(...u),0)/e.duration}async function su(i,e){let t=await e.isi(i);if(!t)throw new Error(`${i} belum terunduh`);return new eu().parseAsync(await t.arrayBuffer(),"")}function Z0(i,e=!1){i.asal.traverse(t=>{if(!t.isMesh)return;e||t.geometry.dispose();let n=t.material,a=n.map;a&&!e&&(a.dispose(),a.image?.close?.()),n.dispose(),t.skeleton?.dispose()})}var iu=[.2126,.7152,.0722];function ru(i,[e,t],n,a){let s=Gs(i),r=new Ee(e),o=Math.max(.2,r.r*iu[0]+r.g*iu[1]+r.b*iu[2]),l=new N(r.r,r.g,r.b).divideScalar(o);return s.traverse(c=>{if(!c.isMesh)return;let u=c.material.clone();c.material=u,n&&u.emissive&&u.emissive.set(n),a&&(u.transparent=!0,u.opacity=a),u.onBeforeCompile=h=>{h.uniforms.warnaBaru={value:l},h.uniforms.kuatWarna={value:t},h.fragmentShader=`uniform vec3 warnaBaru; uniform float kuatWarna;
${h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, warnaBaru * dot(diffuseColor.rgb, vec3(${iu.join(", ")})), kuatWarna);`)}`},u.customProgramCacheKey=()=>"warnai"}),s}var XA=.012;function Q0(i,e,t){let n=e.skala??t/e.tinggi,a={},s={},r={};for(let h of i.animations)a[h.name]=jA(h),r[h.name]=h.duration;for(let h of Object.keys(e.klip))if(!a[h])throw new Error(`${e.berkas}: klip ${h} tidak ada`);for(let h of["jalan","mundur","lari"]){let d=i.animations.find(f=>f.name===h);d&&(s[h]=(e.klip[h]?.tempuh?e.klip[h].tempuh/d.duration:WA(i.scene,d))*n*G0)}let o=0,l=[];i.scene.traverse(h=>{if(h.isMesh){let d=h.geometry;o+=(d.index?d.index.count:d.attributes.position.count)/3,h.frustumCulled=!1}h.isBone&&l.push(h.name)});let c=e.melayang,u=(e.batang??e.tinggi)*n+XA;return{data:e,asal:i.scene,klip:a,skala:n,langkah:s,puncak:u,...c&&{melayang:[c[0]*n,c[1]*n]},segitiga:o,tulang:l,durasi:r}}var au=class{constructor(e){this.aktif=new Set;this.model=e,this.objek=Gs(e.asal),this.objek.scale.setScalar(e.skala),this.mixer=new Cs(this.objek)}buang(){this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.objek),this.objek.traverse(e=>e.skeleton?.dispose())}pasang(e,t){let n=this.objek;n.position.set(e.x,(e.naik??0)-H0(e)*this.model.skala*(this.model.data.tenggelam??.5),t),n.rotation.y=e.sudut;let a=new Set,s=(o,l,c,u,h=!1)=>{let d=this.model.klip[l],f=this.mixer.clipAction((h?d.ulang:d)[o]);f.isRunning()||f.reset().play(),f.time=Math.min(c,this.model.durasi[l]),f.setEffectiveWeight(u),a.add(f)},r=(o,l)=>{l.lalu&&s(o,l.lalu.klip,l.lalu.t,1-l.campur,l.lalu.klip===l.klip),s(o,l.klip,l.t,l.lalu?l.campur:1)};r("atas",e.atas),r("bawah",e.bawah);for(let o of this.aktif)a.has(o)||o.stop();this.aktif=a,this.mixer.update(0)}};var t_=(i,e)=>({...i,asal:ru(i.asal,e.warna,e.pendar,e.tembus)}),If=4,KA=1.05,qA=.32,e_=.35,ou=class{constructor(){this.kuat=new ln(new Float32Array(If),1).setUsage(gn);this.jam={value:0};this.m=new ke;let e=new Ir(1,1,1,28,10,!0).translate(0,.5,0),t=new Pr(.86,1,40).rotateX(-Math.PI/2).translate(0,.004,0),n=e.attributes.position;for(let r=0;r<n.count;r++){let o=.1+.52*n.getY(r)**1.7;n.setX(r,n.getX(r)*o),n.setZ(r,n.getZ(r)*o)}let a=t.attributes.uv;for(let r=0;r<a.count;r++)a.setXY(r,0,2);let s=W0([e,t]);e.dispose(),t.dispose(),s.setAttribute("kuat",this.kuat),this.mesh=new Xt(s,new Kt({uniforms:{jam:this.jam},transparent:!0,depthWrite:!1,side:2,vertexShader:"attribute float kuat; varying float vKuat; varying vec2 vUv; void main() { vKuat = kuat; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float jam; varying float vKuat; varying vec2 vUv;
void main() {
  if (vUv.y > 1.5) { gl_FragColor = vec4(0.6, 0.82, 1.0, 0.22 * vKuat); return; }
  // Garis angin melingkar yang naik; sisi belakangnya lebih redup.
  float garis = pow(0.5 + 0.5 * sin(6.2832 * (vUv.x * 2.0 + vUv.y * 5.0 - jam * 1.8)), 5.0); float halus = pow(0.5 + 0.5 * sin(6.2832 * (vUv.x * 3.0 + vUv.y * 9.0 - jam * 2.9)), 6.0);
  float tepi = smoothstep(0.0, 0.1, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y)) * (gl_FrontFacing ? 1.0 : 0.45);
  gl_FragColor = vec4(mix(vec3(0.5, 0.74, 1.0), vec3(0.93, 0.98, 1.0), garis), tepi * vKuat * min(0.75, 0.07 + 0.6 * garis + 0.25 * halus));
}`}),If),this.mesh.instanceMatrix.setUsage(gn),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.count=0,this.mesh.visible=!1}susun(e){let t=e.data.unit.tick_per_detik,n=Object.values(e.data.unit.kemampuan).find(s=>s.pusaran)?.pusaran,a=n?e.bonus?.pusaran.slice(0,If)??[]:[];this.mesh.count=a.length,this.mesh.visible=a.length>0,!(!n||!a.length)&&(this.jam.value=e.tick/t,a.forEach((s,r)=>{let o=s.sisa/t,l=Math.max(0,Math.min(1,o/e_,(n.lama-o)/e_));this.kuat.setX(r,l);let c=n.radius*(.75+.25*l);this.mesh.setMatrixAt(r,this.m.makeScale(c,n.radius*KA,c*qA).setPosition(s.x,.002,.05))}),this.kuat.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0)}};var wt=13.84,YA=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255],n_=[1,1,1],Vs=i=>YA(parseInt(i.slice(1),16)),r_=i=>({kabut:[Vs(i.kabut[0]),Vs(i.kabut[1])],abu:Vs(i.abu),bara:i.bara?Vs(i.bara):null,arwah:i.arwah?Vs(i.arwah):null,sarang:Vs(i.pendar_sarang)});function Ws(i,e,t){if(typeof document>"u")return null;let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d")),new Er(n)}var Lf=(i,e,t,n,a)=>{let s=i.createRadialGradient(e,t,0,e,t,n);for(let[r,o]of a)s.addColorStop(r,o);i.fillStyle=s,i.fillRect(e-n,t-n,2*n,2*n)},$A=()=>Ws(64,128,i=>{for(let[n,a,s,r,o,l]of[[255,90,20,.75,26,0],[255,160,40,.9,18,18],[255,236,170,.98,10,40]])for(let c=0;c<6;c++){let u=o+3-c,h=l-3+c;i.fillStyle=`rgba(${n},${a},${s},${1-(1-r)**(1/6)})`,i.beginPath(),i.moveTo(64/2,8+h),i.bezierCurveTo(64/2+u*.5,40+h,64/2+u,70+h*.4,64/2+u*.8,100),i.bezierCurveTo(64/2+u*.4,118,64/2-u*.4,118,64/2-u*.8,100),i.bezierCurveTo(64/2-u,70+h*.4,64/2-u*.4,50+h,64/2,8+h),i.fill()}}),JA=()=>Ws(128,128,i=>Lf(i,64,64,64,[[0,"rgba(255,170,80,0.9)"],[.35,"rgba(255,120,45,0.35)"],[1,"rgba(255,90,30,0)"]])),ZA=()=>Ws(128,128,i=>Lf(i,64,64,64,[[0,"rgba(255,255,255,0.9)"],[.35,"rgba(255,255,255,0.35)"],[1,"rgba(255,255,255,0)"]])),QA=()=>Ws(256,64,i=>{for(let e=0;e<26;e++)Lf(i,30+e*.618%1*196,34+e*5%7-3,16+e*7%9*2,[[0,"rgba(255,255,255,0.20)"],[1,"rgba(255,255,255,0)"]])}),bi=class bi{constructor(e,t,n,a){this.n=0;this.warna=new ln(new Float32Array(e*4),4).setUsage(gn);let s=new Qt(1,1);s.setAttribute("warna",this.warna),this.mesh=new Xt(s,new Kt({uniforms:{gambar:{value:t}},transparent:!0,depthWrite:!1,blending:n,side:2,defines:t?{BERGAMBAR:1}:{},vertexShader:"attribute vec4 warna; varying vec4 vWarna; varying vec2 vUv; void main() { vWarna = warna; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D gambar; varying vec4 vWarna; varying vec2 vUv; void main() { gl_FragColor = vWarna;
#ifdef BERGAMBAR
gl_FragColor *= texture2D(gambar, vUv);
#endif
}`}),e),this.mesh.instanceMatrix.setUsage(gn),this.mesh.frustumCulled=!1,this.mesh.renderOrder=a,this.mesh.count=0}kosongkan(){this.n=0}isi(e,t,n,a,s,[r,o,l],c,u=bi.diam){this.n>=this.mesh.instanceMatrix.count||(this.mesh.setMatrixAt(this.n,bi.m.compose(bi.p.set(e,t,n),u,bi.s.set(a,s,1))),this.warna.setXYZW(this.n++,r,o,l,c))}selesai(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.warna.needsUpdate=!0}buang(){let e=this.mesh.material;e.uniforms.gambar.value?.dispose(),e.dispose(),this.mesh.geometry.dispose(),this.mesh.dispose()}};bi.m=new ke,bi.p=new N,bi.s=new N,bi.diam=new _t;var ja=bi,lu=6,i_=11,a_=2.8,s_=64,cu=1.6,uu=4.6/wt,js=2,ew=1.2,tw=.08,Pf=(i,e,t)=>e+((i-e+t/2)%t+t)%t-t/2,hu=class{constructor(){this.jam=0;this.hemat=0;this.cepat=!1;this.kadar=0;this.kabut=new ja(i_*js,QA(),Oi,2);this.pendar=new ja(60*js,JA(),Pa,3);this.putih=new ja(lu*js+8,ZA(),Pa,3);this.api=new ja(48*js,$A(),Pa,4);this.abu=new ja(s_*js,null,Oi,5);this.q=new _t;this.e=new Wt}pasang(e){e.add(this.kabut.mesh,this.pendar.mesh,this.putih.mesh,this.api.mesh,this.abu.mesh)}buang(){for(let e of[this.kabut,this.pendar,this.putih,this.api,this.abu])e.buang()}maju(e,t=e){this.jam+=e;let n=t/(this.cepat?tw:ew);this.kadar+=Math.max(-n,Math.min(n,this.hemat-this.kadar))}sisa(e){return Math.max(0,Math.min(1,e-this.kadar))}susun(e,t,n,a,s,r=1){let o=Math.min(js,Math.ceil(r-.001)),{kabut:l,pendar:c,putih:u,api:h,abu:d,jam:f}=this;for(let m of[l,c,u,h,d])m.kosongkan();let p=m=>{let T=f*9+m;return Math.sin(T)*.5+Math.sin(T*1.73+1)*.3+Math.sin(T*2.9+2)*.2},x=(m,T)=>.88+.14*p((m*7+T)*wt),g=(m,T,E,A,v)=>c.isi(m,T,E,A,A,n_,v*x(m,E));for(let m=i_-1;m>=0;m--)for(let T=0;T<o;T++){let E=m<5,A=m<2?1:this.sisa(E?2:1);if(!A)continue;let v=Pf((m*3.52+(.1+.05*(m%3))*f)/wt+T*a_,e,a_*o);l.isi(v,(.42+m%3*.16)/wt,E?-.33:-(.62+.08*(m-5)),9/wt,1.9/wt,s.kabut[m%3?1:0],(E?.42:.62)*A)}for(let m of t)if(!(Math.abs(m.x-e)>.9*r)){for(let T=0;T<3;T++){let E=p(T*2.1+m.x*wt),A=1-T*.14;h.isi(m.x+(T-1)*.07/wt,m.y+(.36+.03*E)/wt,m.z+.03*T/wt,.42/wt*A*(1+.1*E),.8/wt*A*(1+.2*E),n_,.85)}g(m.x,m.y+.25/wt,m.z+.05/wt,2.6/wt,.6)}n&&g(n.x,n.y,n.z,2.2/wt,.6);for(let m of a)u.isi(m.x,m.y,m.z,m.w,m.t,s.sarang,m.kuat*x(m.x,m.z),m.putar);if(s.arwah)for(let m=0;m<lu;m++)for(let T=0;T<o;T++){let E=m*2.399+f*.9,A=(m/lu+f*(.035+.006*(m%3)))%1,v=.026+.006*(m%3),S=Pf((m/lu+T)*cu+.02*Math.sin(E),e,cu*o),_=Math.min(1,A/.15,(1-A)/.3);u.isi(S,.04+A*.22,-.06-.07*(m%4),v,v*1.35,s.arwah,_*(.85+.15*p(E)))}for(let m=0;m<s_;m++)for(let T=0;T<o;T++){let E=this.sisa(m%4<2?2:1);if(!E)continue;let A=m%2===0;if(A&&!s.bara)continue;let v=A?.3+m*7%5*.09:-(.22+m*7%5*.05),S=m*2.399+f*(A?3.2:1.4),_=((m*.377%1*4.6+v*f)/wt%uu+uu)%uu,b=(1.2-m*.271%1*6.5)/wt,R=Pf((m*.618%1+T)*cu+(A?.42:.26)*f/wt,e,cu*o)+Math.sin(S)*.16/wt,k=Math.min(1,_/.02,(uu-_)/.04)*E;if(A){let P=(.13+m*3%4*.035)/wt;c.isi(R,_,b,P,P,s.bara,k)}else{let P=(.045+m*5%4*.01)/wt;d.isi(R,_,b,P,P,s.abu,.75*k,this.q.setFromEuler(this.e.set(S*1.3,S*.7,S)))}}for(let m of[l,c,u,h,d])m.selesai()}};var pu="khusus",aa=1.745,nn=13.84,qt=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)},Bf=7,l_=(i,e)=>{let t=(Bf-1-e)*.02;return qt(i,1.27,1.33)*(1-qt(i,1.42-t,1.72-t))};function nw(i,e){return{debu:qt(i,.1,.2)*(1-qt(i,.24,.4)),gelap:.8*qt(i,.25,.65)*(1-qt(i,1.78,2.15)),kilat:e?0:qt(i,1.02,1.12)*(1-qt(i,1.16,1.28)),garis:l_(i,Bf-1),tebasan:qt(i,1.375,1.445)*(1-qt(i,1.79,2.03)),tebal:i<aa?1:1+2.45*(1-qt(i,1.79,2.03)),getar:e||i<aa?0:14*(1-qt(i,aa,2.03))}}var Of=-.12,du={dasar:-.0036,tinggi:1.3,lebar:4.4},iw={panjang:.33,y:.08,kanan:.036,z:.0686,miring:.055,tebal:.02},aw=.15,En={tinggi:.036,naik:.012,lama:.6,z:.05},Df=96,Xs={w:1024,h:256},fu=72,c_=104,Ff=148,mu=(i,e,t,n)=>[i/Xs.w,1-(e+n)/Xs.h,t/Xs.w,n/Xs.h],Nf=mu(0,0,512,32),o_=mu(0,36,108,108),sw=mu(112,36,108,108),rw=i=>mu(i*fu,Ff,fu,c_),u_=.46,ow=()=>Ws(Xs.w,Xs.h,i=>{let e=i.createImageData(512,32);for(let n=0;n<32;n++)for(let a=0;a<512;a++){let s=1-Math.abs(n/31*2-1),r=a/511,o=s**1.6*Math.sin(Math.PI*r**.7)**.6*qt(r,0,.14),l=s**3;e.data.set([150+105*l,90+165*l,255,255*o],(n*512+a)*4)}i.putImageData(e,0,0);let t=(n,a,s,r)=>{let o=i.createRadialGradient(n,a,0,n,a,s);for(let[l,c]of r)o.addColorStop(l,c);i.fillStyle=o,i.fillRect(n-s,a-s,2*s,2*s)};t(54,90,26,[[0,"rgba(255,255,255,1)"],[.35,"rgba(235,225,255,.55)"],[1,"rgba(190,160,255,0)"]]);for(let n=0;n<8;n++){let a=n%2?26:53;i.save(),i.translate(54,90),i.rotate(n*Math.PI/4);let s=i.createLinearGradient(0,0,a,0);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(1,"rgba(210,190,255,0)"),i.fillStyle=s,i.beginPath(),i.moveTo(0,-3.5),i.lineTo(a,0),i.lineTo(0,3.5),i.fill(),i.restore()}t(166,90,53,[[0,"rgba(255,255,255,.75)"],[.5,"rgba(255,255,255,.4)"],[1,"rgba(255,255,255,0)"]]),i.font='700 92px "Grenze Tempur", Georgia, serif',i.textAlign="center",i.textBaseline="alphabetic",i.lineJoin="round";for(let n=0;n<10;n++){let a=(n+.5)*fu;i.lineWidth=12,i.strokeStyle="#1a0e08",i.strokeText(String(n),a,Ff+80),i.fillStyle="#fff3c0",i.fillText(String(n),a,Ff+80)}});function lw(i,e,t=[]){let n=En.tinggi*.72,a=[...t],s=e-En.naik-n/2;return[...i].sort((r,o)=>r.x-o.x).map(r=>{let o=String(Math.round(r.damage)),l=o.length*En.tinggi*u_+.006,c=Math.min(s,r.y+n/2),u={x:r.x,y:c},h=1/0;for(let d=-24;d<=24;d++)for(let f=-6;f<=8;f++){let p=r.x+d*.01,x=c+f*n*.5,g=Math.hypot(p-r.x,x-c)+(f<0?.01:0);g>=h||x>s+1e-9||x<.05||a.every(m=>Math.abs(m.x-p)>=(m.w+l)/2||Math.abs(m.y-x)>=(m.h+n)/2)&&(u={x:p,y:x},h=g)}return a.push({...u,w:l,h:n}),{...u,teks:o}})}var Uf={t:null,gelap:0,kilat:0,garis:0,tebasan:0,tebasanKotak:null,zGelap:Of,angka:[]},Ks=class{constructor(){this.gelap=null;this.bidang=null;this.n=0;this.pekat={value:0};this.atas=0;this.pudar=0;this.angka=[];this.m=new ke;this.p=new N;this.q=new _t;this.e=new Wt;this.s=new N;this.kini=Uf}siapkan(e,t){if(this.bidang)return;let n=ow();n&&(n.generateMipmaps=!1,n.minFilter=Et,n.premultiplyAlpha=!0),this.gelap=new rt(new Qt(du.lebar,du.tinggi),new Kt({uniforms:{pekat:this.pekat},transparent:!0,depthWrite:!1,vertexShader:"varying float vY; void main() { vY = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float pekat; varying float vY; void main() { gl_FragColor = vec4(0.039, 0.008, 0.063, pekat * (vY < 0.16 ? vY / 0.16 * 0.9 : 0.9 + (vY - 0.16) / 8.4)); }"})),this.gelap.frustumCulled=!1,this.gelap.renderOrder=2.5;let a=new Qt(1,1),s=(r,o)=>{a.setAttribute(r,new ln(new Float32Array(Df*o),o).setUsage(gn))};s("warna",4),s("potong",4),s("sifat",2),this.bidang=new Xt(a,new Kt({uniforms:{gambar:{value:n}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,vertexShader:"attribute vec4 warna; attribute vec4 potong; attribute vec2 sifat; varying vec4 vWarna; varying vec2 vUv; varying float vTambah; void main() { vWarna = warna; vUv = potong.xy + uv * potong.zw; vTambah = sifat.x; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); if (sifat.y > 0.5) gl_Position.z = -0.99 * gl_Position.w; }",fragmentShader:"uniform sampler2D gambar; varying vec4 vWarna; varying vec2 vUv; varying float vTambah; void main() { vec4 g = texture2D(gambar, vUv) * vWarna.a; gl_FragColor = vec4(g.rgb * vWarna.rgb, g.a * (1.0 - vTambah)); }"}),Df),this.bidang.instanceMatrix.setUsage(gn),this.bidang.frustumCulled=!1,this.bidang.renderOrder=6,e.add(this.gelap,this.bidang),this.sembunyi(),t(this.gelap,null),t(this.bidang,n)}buang(){this.sembunyi(),this.bidang&&this.bidang.material.uniforms.gambar.value?.dispose();for(let e of[this.gelap,this.bidang])e&&(e.removeFromParent(),e.geometry.dispose(),e.material.dispose());this.bidang?.dispose(),this.gelap=this.bidang=null}pukulan(e,t,n){this.angka=lw(e,t,n),this.atas=t-En.tinggi/2}sembunyi(){this.pudar=0,this.angka=[],this.kini=Uf,this.pekat.value=0,this.gelap&&(this.gelap.visible=!1),this.bidang&&(this.bidang.visible=!1)}maju(e){this.pudar=Math.max(0,this.pudar-e/aw*.8)}get tampil(){return this.gelap?.visible===!0||this.bidang?.visible===!0}isi(e,t,n,a,s,r,[o,l,c],u,h,d=0,f=0){if(u<=.001||this.n>=Df)return;let p=this.bidang,x=p.geometry.attributes,g=this.n++;p.setMatrixAt(g,this.m.compose(this.p.set(e,t,n),this.q.setFromEuler(this.e.set(0,0,d)),this.s.set(a,s,1))),x.warna.setXYZW(g,o,l,c,u),x.potong.setXYZW(g,...r),x.sifat.setXY(g,h,f)}susun(e,t,n){if(!this.bidang||!this.gelap)return 0;let a=[...e.aktor.values()].find(f=>f.serangan?.klip===pu),s=a?.serangan.t??null;if(!a||s===null){let f=this.pudar;return f<=0?(this.tampil&&this.sembunyi(),0):(this.angka=[],this.kini={...Uf,gelap:f},this.bidang.visible=!1,this.pasangGelap(f,t),0)}let r=nw(s,n),o=a.x;this.pudar=r.gelap,this.pasangGelap(r.gelap,t),this.n=0;let l=[1,1,1];if(r.debu>0)for(let f=0;f<6;f++){let p=qt(s,.1,.4),x=(.6+.9*p+.12*(f%3))/nn;this.isi(o+((f-2.5)*(.16+.24*p)+.1)/nn,(.12+.16*p*(1+f%2))/nn,.05+.004*f,x,x*.72,sw,[.72,.6,.53],.5*r.debu,0)}if(r.garis>0)for(let f=0;f<Bf;f++)this.isi(o+(2.63-f%3*.3)/nn,(.35+f*.33)/nn,(.2+.12*(f%3))/nn,(3.6-f%3*.7)/nn,(.1+.05*(f%2))/nn,Nf,l,l_(s,f),1);let c=null;if(r.tebasan>0){let f=iw,p=qt(s,1.375,1.445),x=f.panjang*p,g=f.tebal*r.tebal,m=o+f.kanan-x/2,T=s>=aa;c={x:m-x/2,y:f.y-g/2,lebar:x,tinggi:g},this.isi(m,f.y,f.z,x*1.05,g,Nf,l,r.tebasan*(T?1.5:.55),1,f.miring),this.isi(m,f.y,f.z,x*1.05,g*.32,Nf,l,r.tebasan,0,f.miring)}if(r.kilat>0){let f=(.5+2.4*r.kilat)/nn;this.isi(o-.35/nn,1.62/nn,1/nn,f,f,o_,l,r.kilat,1,s*2)}if(!n&&s>=aa&&s<aa+.2){let f=(s-aa)/.2,p=(.6+2.4*f)/nn;this.isi(o-1.5/nn,1.15/nn,1.02/nn,p,p,o_,l,1-f,1)}let u=s-aa,h=u>=0&&u<En.lama?this.angka.map(f=>({...f,y:Math.max(f.y,Math.min(this.atas,f.y+En.naik*qt(u,0,En.lama)))})):[];for(let f of h)[...f.teks].forEach((p,x)=>this.isi(f.x+(x-(f.teks.length-1)/2)*En.tinggi*u_,f.y,En.z,En.tinggi*fu/c_,En.tinggi,rw(+p),l,1-qt(u,.3,En.lama),0,0,1));let d=this.bidang;d.count=this.n,d.visible=this.n>0,d.instanceMatrix.needsUpdate=!0;for(let f of["warna","potong","sifat"])d.geometry.attributes[f].needsUpdate=!0;return this.kini={t:s,gelap:r.gelap,kilat:r.kilat,garis:r.garis,tebasan:r.tebasan,tebasanKotak:c,zGelap:Of,angka:h},r.getar}pasangGelap(e,t){this.pekat.value=e,this.gelap.visible=e>.005,this.gelap.position.set(t,du.dasar+du.tinggi/2,Of)}lihat(){return this.kini}};Ks.Z_ANGKA=En.z;var Wa=(i,e)=>e in i.medan_gerhana.suasana?{isi:"medan:gerhana",data:i.medan_gerhana}:{isi:"medan",data:i.medan},vu=(i,e)=>e in i?i[e]:i[e%2?"ganjil":"genap"],cw=(i,e)=>i<=0?"gerbang-hancur":i/e>.6?"gerbang-utuh":"gerbang-rusak",kn={z:-3.05,tinggi:.98,dasar:-.025,lebar:4},sa={ulang:1.1,dalam:.55,z:-.01},gu={ulang:.23,jauh:-3},h_=2,d_=1.75,uw=2,zf=.6,hw=.65,dw=[-.35,-1],fw=[[1,0,0,0],[0,1,0,0],[0,0,1,0]],Gf="vec4 asal = vec4(gl_FragColor.rgb, 1.0); gl_FragColor.rgb = clamp(vec3(dot(ubahR, asal), dot(ubahG, asal), dot(ubahB, asal)), 0.0, 1.0);",Hf=()=>({ubahR:{value:new Ye},ubahG:{value:new Ye},ubahB:{value:new Ye}});function _u(i,e,t,n=!1){let a=new Ot({map:i,side:2,toneMapped:!1});return a.onBeforeCompile=s=>{Object.assign(s.uniforms,e);let r=Object.entries(e).map(([o,l])=>`uniform ${l.value instanceof Ye?"vec4":"vec3"} ${o};`).join(" ");s.fragmentShader=`${r}
${s.fragmentShader}`.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
${t}`),n&&(s.vertexShader=`attribute float kabut; varying float vKabut;
${s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vKabut = kabut;`)}`,s.fragmentShader=`varying float vKabut;
${s.fragmentShader}`)},a.customProgramCacheKey=()=>t,a}function Vf(i,e,t){let n=new Qt(i+2*e,t),a=n.attributes.uv;for(let s=0;s<a.count;s++)a.setX(s,(a.getX(s)*(i+2*e)-e)/i);return n}function Wf(i,e){let t=i.getObjectByName(e);if(!t?.isMesh)throw new Error(`Bagian medan ${e} tidak ada`);return t}var xu=(i,e)=>new ke().compose(new N(i.x,i.y??0,i.z),new _t().setFromEuler(new Wt(0,i.putar,0)),new N().setScalar(i.ukuran*e));function jf(i,e,t){let n=e.map(p=>({b:p,geo:Wf(i,p.bagian).geometry})),a=p=>n.reduce((x,g)=>x+p(g.geo),0),s=a(p=>p.attributes.position.count),r=new Float32Array(s*3),o=new Float32Array(s*2),l=new Float32Array(s),c=new Uint32Array(a(p=>p.index.count)),u=new N,h=0,d=0;for(let{b:p,geo:x}of n){let g=xu(p,t),m=x.attributes.position,T=x.attributes.uv,E=x.index;for(let A=0;A<E.count;A++)c[d++]=h+E.getX(A);for(let A=0;A<m.count;A++,h++)u.fromBufferAttribute(m,A).applyMatrix4(g).toArray(r,h*3),o[h*2]=T.getX(A),o[h*2+1]=T.getY(A),l[h]=p.kabut}let f=new Lt;return f.setAttribute("position",new vt(r,3)),f.setAttribute("uv",new vt(o,2)),f.setAttribute("kabut",new vt(l,1)),f.setIndex(new vt(c,1)),f.computeBoundingSphere(),f}var bu=class{constructor(e,t,n,a){this.objek=new yn;this.efek=new hu;this.suasana="";this.gerbang="gerbang-utuh";this.pintu={};this.lentera={};this.obor=[];this.seragam={benda:Hf(),gerbang:Hf(),sarang:Hf(),kabut:{value:new N},kali_tanah:{value:new N},kali_rumput:{value:new N}};this.tukar=null;this.oborAdegan=[];this.adegan=null;this.lenteraAdegan={x:0,y:0,z:0};this.data=e,this.susunan=t.susunan,this.awal=a;let s=t.susunan,r=n.gerbang-h_,o=n.panjang+2*h_,l=(b,R,k,P,U,L)=>{b&&(b.wrapS=b.wrapT=dn,b.repeat.set(o/P,(k-R)/U),b.anisotropy=4);let O=new rt(Vf(o,d_,k-R).rotateX(-Math.PI/2),_u(b??null,{kali:L},"gl_FragColor.rgb *= kali;"));return O.position.set(r+o/2,0,(R+k)/2),O},c=sa.z-sa.dalam/2;this.jalan=l(t.tanah,c,sa.z+sa.dalam/2,sa.ulang,sa.dalam,this.seragam.kali_tanah),this.objek.add(this.jalan,l(t.rumput,gu.jauh,c,gu.ulang,gu.ulang,this.seragam.kali_rumput));{let b=Vf(o,d_,zf).rotateX(-Math.PI/2),R=b.attributes.uv,k=zf/(c-gu.jauh);for(let P=0;P<R.count;P++)R.setY(P,R.getY(P)*k);this.depan=new rt(b,this.objek.children[1].material),this.depan.position.set(r+o/2,0,sa.z+sa.dalam/2+zf/2),this.depan.visible=!1,this.objek.add(this.depan)}this.texLatar={};for(let[b,R]of Object.entries(t.latar))this.pasangLatar(b,R);this.latar=new rt(Vf(kn.lebar,(uw-1)*kn.lebar/2,kn.tinggi),new Ot({map:Object.values(t.latar)[0]??null,toneMapped:!1})),this.latar.position.set(0,kn.dasar+kn.tinggi/2,kn.z),this.objek.add(this.latar);let u=new Map;for(let b of s.benda){let R=`${dw.filter(k=>b.z<k).length}:${Math.max(0,Math.floor(b.x/hw))}`;u.set(R,[...u.get(R)??[],b])}let h=b=>{let R=null;return b.traverse(k=>{R??(R=k.material?.map??null)}),R},d=_u(h(t.benda),{...this.seragam.benda,warnaKabut:this.seragam.kabut},`${Gf} gl_FragColor.rgb = mix(gl_FragColor.rgb, warnaKabut, vKabut);`,!0),f=[];for(let b=Math.floor(r/s.ulang);b*s.ulang<r+o;b++)f.push(n.gerbang+b*s.ulang);let p=e.letak_sarang,x=n.panjang+p.x,g=n.gerbang+Math.floor((x-n.gerbang)/s.ulang)*s.ulang,m=p.kosongkan,T=(b,R)=>R!==g||Math.abs(R+b.x-x)>=m.jarak||b.z<=m.z[0]||b.z>=m.z[1]||m.kecuali.some(k=>b.bagian.startsWith(k)),E=[];for(let b of u.values()){let R=jf(t.benda,b,s.skala_dasar);for(let k of f){let P=b.filter(L=>T(L,k));if(!P.length)continue;let U=new rt(P.length===b.length?R:jf(t.benda,P,s.skala_dasar),d);U.position.x=k,this.objek.add(U),E.push({mesh:U,benda:P})}}this.buatTukar=()=>E.flatMap(({mesh:b,benda:R})=>{let k=R.filter(U=>!jd(U.bagian,b.position.x+U.x,U.z));if(k.length===R.length)return[];let P=k.length?new rt(jf(t.benda,k,s.skala_dasar),d):null;return P&&(P.position.copy(b.position),P.updateMatrix(),P.matrixAutoUpdate=!1,this.objek.add(P)),[{asal:b,ganti:P}]});let A=new rt(Wf(t.sarang,"sarang").geometry,_u(h(t.sarang),this.seragam.sarang,Gf));A.name="sarang",A.applyMatrix4(xu({x,z:p.z,ukuran:p.ukuran,putar:p.putar},s.skala_dasar)),this.objek.add(A);let v=new _t().setFromEuler(new Wt(0,p.putar,0));this.pendar=p.pendar.map(([b,R,k,P,U,L])=>{let O=new N(b,R,k).applyQuaternion(v);return{x:x+O.x,y:O.y,z:p.z+O.z,w:P,t:U,kuat:L,putar:v}});for(let b of s.benda)if(b.bagian==="obor"){for(let R of f)if(T(b,R)){let k={x:R+b.x,y:b.y+e.api_y*b.ukuran*s.skala_dasar,z:b.z};this.obor.push(k),jd(b.bagian,k.x,b.z)||this.oborAdegan.push(k)}}let S=this.letakGerbang=xu({...s.gerbang,x:n.gerbang+s.gerbang.x},s.skala_dasar),_=_u(h(t.gerbang),this.seragam.gerbang,Gf);for(let b of["gerbang-utuh","gerbang-rusak","gerbang-hancur"]){let R=new rt(Wf(t.gerbang,b).geometry,_);R.applyMatrix4(S),R.visible=!1,this.pintu[b]=R,this.objek.add(R);let k=new N(...e.lentera[b]).applyMatrix4(S);this.lentera[b]={x:k.x,y:k.y,z:k.z+.02}}this.objek.children[1].renderOrder=1,this.latar.renderOrder=2,this.objek.traverse(b=>{b.updateMatrix(),b.matrixAutoUpdate=!1}),this.latar.matrixAutoUpdate=!0,this.efek.pasang(this.objek)}ganti(e){if(e===this.suasana)return;let t=this.data.suasana[e];this.suasana=e;let n=this.seragam;for(let a of["benda","gerbang","sarang"]){let s=t.ubah?.[a]??fw;n[a].ubahR.value.set(...s[0]),n[a].ubahG.value.set(...s[1]),n[a].ubahB.value.set(...s[2])}n.kabut.value.set(...t.kabut),n.kali_tanah.value.set(...t.kali_tanah),n.kali_rumput.value.set(...t.kali_rumput),this.warna=r_(t.efek),this.latar.material.color.setRGB(...t.kali_latar??[1,1,1]),this.texLatar[e]&&(this.latar.material.map=this.texLatar[e])}pasangLatar(e,t){let n=t.image;t.wrapS=dn,t.repeat.x=kn.lebar*n.height/(kn.tinggi*n.width),this.texLatar[e]=t,this.latar&&(e===this.suasana||!this.latar.material.map)&&(this.latar.material.map=t,this.latar.material.needsUpdate=!0)}lepasLatar(e){let t=this.texLatar[e];t&&(f_(t),delete this.texLatar[e],this.latar.material.map===t&&(this.latar.material.map=null,this.suasana=""))}punyaLatar(e){return e in this.texLatar}buang(){this.objek.removeFromParent();let e=new Set(Object.values(this.texLatar));this.efek.buang(),this.objek.traverse(t=>{if(!t.isMesh)return;let n=t;n.geometry.dispose(),n instanceof Xt&&n.dispose();let a=n.material;a.map&&!e.has(a.map)&&f_(a.map),a.dispose()})}aturAdegan(e){if(e===this.adegan)return;this.adegan=e,e&&(this.tukar??(this.tukar=this.buatTukar()));for(let{asal:a,ganti:s}of this.tukar??[])a.visible=!e,s&&(s.visible=!!e);this.depan.visible=!!e,this.objek.getObjectByName("sarang").visible=!e;let t=e?xu({x:e.gerbang.x,z:e.gerbang.z,putar:e.gerbang.putar,ukuran:this.susunan.gerbang.ukuran},this.susunan.skala_dasar):this.letakGerbang;for(let a of Object.values(this.pintu))a.matrix.copy(t),a.matrixWorldNeedsUpdate=!0;if(e){let a=new N(...this.data.lentera[e.gerbang.keadaan]).applyMatrix4(t);this.lenteraAdegan={x:a.x,y:a.y,z:a.z+.02}}let n=e?go.ukuran:1;this.latar.scale.set(n,n,1),this.latar.position.set(e?go.x:0,e?go.dasar+kn.tinggi*n/2:kn.dasar+kn.tinggi/2,kn.z)}hangatkan(e){this.tukar??(this.tukar=this.buatTukar());let t=this.objek.children.map(n=>[n,n.visible,n.frustumCulled]);for(let[n]of t)n.visible=!0,n.frustumCulled=!1;e();for(let[n,a,s]of t)n.visible=a,n.frustumCulled=s}bukaPintu(e){this.gerbang=e;for(let[t,n]of Object.entries(this.pintu))n.visible=t===e}susunAdegan(e){this.aturAdegan(e),this.bukaPintu(e.gerbang.keadaan);let t=this.texLatar[this.suasana];t&&(t.offset.x=go.geser),this.efek.susun(e.kamera[0],this.oborAdegan,this.lenteraAdegan,[],this.warna)}susun(e,t,n,a=1){this.aturAdegan(null),this.bukaPintu(cw(t,n)),this.latar.position.x=e+.5;let s=this.data.suasana[this.suasana],r=this.texLatar[this.suasana];r&&(r.offset.x=s.latar_tengah+((e-this.awal)*s.latar_geser/kn.lebar-.5)*r.repeat.x),this.efek.susun(e+.5,this.obor,this.lentera[this.gerbang],this.pendar,this.warna,a)}};function f_(i){i.dispose();let e=i.image;e?.close?e.close():e&&(e.src="")}async function Xf(i,e){let t=await e.isi(i);if(!t)throw new Error(`${i} belum terunduh`);let n=new Image,a=URL.createObjectURL(t);n.src=a,n.dataset.berkas=i;try{await n.decode()}finally{URL.revokeObjectURL(a)}let s=new bt(n);return s.wrapS=s.wrapT=dn,s.colorSpace=gt,s.needsUpdate=!0,s}var p_=Xf;async function m_(i,e){let t=async c=>(await su(c,e)).scene,[n,a,s,r,o,l]=await Promise.all([t(i.gerbang),t(i.benda),t(i.sarang),e.json(i.susunan),Xf(i.tanah,e),Xf(i.rumput,e)]);return{gerbang:n,benda:a,sarang:s,susunan:r,tanah:o,rumput:l,latar:{}}}var g_=14,qs=1.1,mw=140,Ae=i=>i/1600,Yf={hero:[84,200,"#2f4a80"],warga:[84,200,"#6d9a5b"],prajurit:[84,215,"#4f6f8f"],merangkak:[150,80,"#a08a3c"],jenderal:[130,290,"#7a3040"],prajurit_pedang:[84,215,"#4f6f8f"],warga_tombak:[84,200,"#6d9a5b"],jenderal_pedang:[130,290,"#7a3040"],jenderal_tombak:[130,290,"#7a3040"],warga_pemanah:[84,200,"#6d9a5b"],lentera:[130,315,"#c8743a"],ronin:[130,324,"#3a2f4a"],murid:[64,160,"#5f8fd0"],biksu:[70,214,"#b98a4a"],pemanah:[70,200,"#3f9a9a"],pesumo:[140,230,"#d08a5f"],raksasa:[210,345,"#d08a5f"],pandai_besi:[66,166,"#7a5a48"],murid_tempa:[68,170,"#d08a3f"],penyembuh:[70,214,"#6fae8a"],penunggang:[80,248,"#a8483c"],zirah_berat:[146,248,"#8f9aa8"],panglima:[170,296,"#c8a04a"],ronin_kecil:[100,251,"#4a3f6a"]},Ys="arwah",$f=[84,200,"#777777"],ra={w:Ae(90),t:Ae(12)},Mu=i=>Ae((Yf[i]??$f)[1]),Su=i=>Mu(i==="merangkak"?"warga":i),yu=(i,e)=>e?.data.batang?e.data.batang*e.skala:Mu(i)+Ae(16);function gw(i,e,t,n,a){let s=t.data.panah,r=i.musuh.find(d=>d.id===e.sasaran)?.x??e.x,o=n.get(e);if(!o){let d=(e.oleh==="penjaga"?i.penjaga:i.sekutu).find(f=>f.id===e.id)?.x??e.x;o={tengah:e.x,ujung:Math.max(e.x,Math.min(r,d+s.depan*t.skala))},n.set(e,o)}let l=r>o.tengah?Math.max(0,Math.min(1,(e.x-o.tengah)/(r-o.tengah))):1,c=Math.max(r,o.ujung)-o.ujung,u=s.tinggi*t.skala,h=(a??u)-u;return{x:o.ujung+c*l,y:u+h*l,panjang:s.panjang*t.skala,miring:h?Math.atan2(h,c):0}}function _w(i,e,t){let n=t.get(i)??i.x;return t.has(i)||t.set(i,n),i.x-e*Math.max(0,1-(n-i.x)/xw)}var xw=.1,Kf=Ae(83);function bw(i,e,t,n){let a=i.musuh.find(l=>l.id===e.sasaran)?.x,s=t.get(e);if(s||(s={tengah:e.x,ujung:e.x},t.set(e,s)),n===void 0||a===void 0||a===s.tengah)return{y:Kf,miring:0};let r=n-Kf,o=a-s.tengah;return{y:Kf+r*Math.max(0,Math.min(1,(e.x-s.tengah)/o)),miring:Math.atan(r/o)}}var Jf=-.2,vw=.2;function yw(i){let{panjang:e,hero_maks:t}=i.data.unit.jalur,n=i.hero.x-.5,a=e+vw-1,s=t-.5-a;if(s<=0)return Math.max(Jf,n);let r=Math.max(0,i.hero.x-(t-2*s));return Math.max(Jf,Math.min(a,n-r*r/(4*s)))}var Mw=-.15,Sw=.06,Tw=(i,e)=>{let t=Math.max(0,Math.min(1,(e-i)/Sw));return Mw*(1-t*t*(3-2*t))},Gi=i=>i*7%5*.008,Aw=.01;function ww(i){let e=new Map,t=new Set;for(let[n,a]of i){if(!n.startsWith("sekutu")||a.hilang!==0)continue;let s=`${a.jenis}${Gi(a.id)}`,r=e.get(s)??[];r.some(o=>Math.abs(o-a.x)<Aw)?t.add(n):e.set(s,[...r,a.x])}return t}var Tu=class{constructor(e,t){this.n=0;this.m=new ke;this.putar=new ke;this.c=new Ee;this.maks=e,this.mesh=new Xt(new Zi(1,1,1),t,e),this.mesh.instanceMatrix.setUsage(gn),this.mesh.frustumCulled=!1}kosongkan(){this.n=0}isi(e,t,n,a,s,r,o,l=0){this.n>=this.maks||a<=0||s<=0||(this.m.makeScale(a,s,r),l&&this.m.premultiply(this.putar.makeRotationZ(l)),this.m.setPosition(e,t+s/2,n),this.mesh.setMatrixAt(this.n,this.m),this.mesh.setColorAt(this.n,this.c.set(o)),this.n++)}selesai(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},qf=Ae(62),Ew=1.5,Zf=class{constructor(e,t){this.mesh=new Map;this.m=new ke;let n=new Qt(qf,qf);for(let a of c0){let s=e.gambar[_n(a)];if(!s)continue;let r=new bt(s);r.colorSpace=gt,r.needsUpdate=!0;let o=new Xt(n,new Ot({map:r,transparent:!0,alphaTest:.05,depthWrite:!1}),60);o.instanceMatrix.setUsage(gn),o.frustumCulled=!1,o.renderOrder=2,o.count=0,o.visible=!1,this.mesh.set(a,o),t.add(o)}}kosongkan(){for(let e of this.mesh.values())e.count=0,e.visible=!1}hangatkan(e){for(let t of this.mesh.values())t.setMatrixAt(0,this.m.makeTranslation(0,0,0)),t.instanceMatrix.needsUpdate=!0,t.count=1,t.visible=!0;e(),this.kosongkan()}diDepanGelap(e){for(let t of this.mesh.values())t.renderOrder=e?2.6:2}isi(e,t){this.kosongkan();let n=e.data.unit.tick_per_detik;return e.jarahan.filter(a=>{if(!t(a.x)||a.sisa<Ew*n&&!a.tertarik&&Math.floor(a.sisa/6)%2)return!1;let s=this.mesh.get(a.jenis);return s?(s.count>=60||(s.setMatrixAt(s.count++,this.m.makeTranslation(a.x,qf*.55+Math.abs(Math.sin((e.tick+a.id*17)/14))*Ae(10),.06+Gi(a.id))),s.visible=!0,s.instanceMatrix.needsUpdate=!0),!1):!0})}},Au=class{constructor(e,t){this.scene=new br;this.kamera=new Pt(20,2,.05,10);this.kameraAdegan=new Pt(r0,16/9,.02,10);this.adegan=null;this.jamTokoh=0;this.jamKamera=0;this.balok=new Tu(400,new Lr);this.polos=new Tu(600,new Ot);this.langit=new Or("#ffffff","#8a93a5",1.9);this.matahari=new Ca("#ffffff",2.2);this.tema=null;this.latarSiap=new Map;this.latar={};this.peraga=new Map;this.kolam=new Map;this.model={};this.awalMusuh=new WeakMap;this.awalPanah=new WeakMap;this.sisi=[0,0];this.heroArwah=null;this.pusaran=null;this.efekSenyap=new Ks;this.tenang=!1;this.perender=e,this.aset=t;let n=t.tataLetak.arena,a=n.h/n.w,s=(n.y+n.h-t.tataLetak.tanah_y)/n.w;if(this.kamera.aspect=n.w/n.h,this.kamera.fov=2*Math.atan(a/2/qs)*180/Math.PI,this.kamera.updateProjectionMatrix(),this.tengahY=a/2-s,this.scene.background=new Ee("#dfe5ee"),this.matahari.position.set(-.6,1.4,1.6),this.scene.add(this.langit,this.matahari,this.matahari.target),this.tanah=new rt(new Qt(9,4),new Ot({color:"#aeb9c9"})),this.tanah.rotation.x=-Math.PI/2,this.tanah.position.set(2,-.001,-1.4),this.bayang=new Xt(new Cr(.5,20).rotateX(-Math.PI/2),new Ot({color:"#10141d",transparent:!0,opacity:.28,depthWrite:!1}),200),this.bayang.frustumCulled=!1,this.bayang.instanceMatrix.setUsage(gn),this.scene.add(this.tanah,this.balok.mesh,this.polos.mesh,this.bayang),this.jarahan=new Zf(t,this.scene),e)for(let r of this.jarahan.mesh.values())e.initTexture(r.material.map);for(let r of["latar.siang","latar.malam"]){let o=t.gambar[r];if(!o)continue;let l=new bt(o);l.colorSpace=gt,l.wrapS=dn,l.needsUpdate=!0;let c=1.6,u=(qs+c)/qs,h=new rt(new Qt(u,u*a),new Ot({map:l,depthWrite:!1}));h.position.set(0,this.tengahY,-c),h.renderOrder=-1;let d=n.w/(o.width*n.h/o.height);l.repeat.x=d,this.latar[r]={mesh:h,tex:l,ulang:d},this.scene.add(h)}}pasangModel(e,t){this.model[e]=t,this.kirimTekstur(t.asal),t.data.warna&&this.hangatkan(t.asal),t.data.klip[pu]&&this.efekSenyap.siapkan(this.scene,(n,a)=>{a&&this.perender?.initTexture(a),this.hangatkan(n)})}hangatkan(e){this.perender?.compile(e,this.kamera,this.scene)}lepasModel(e,t=!1){let n=this.model[e];n&&(delete this.model[e],e==="hero"&&this.lepasArwah(),n.data.klip[pu]&&this.efekSenyap.buang(),this.buangSemua(n,t))}buangSemua(e,t){for(let[n,a]of this.peraga)a.model===e&&this.lepasPeraga(n,a);for(let n of this.kolam.get(e)??[])n.buang();this.kolam.delete(e),Z0(e,t)}lepasArwah(){this.heroArwah&&this.buangSemua(this.heroArwah,!0),this.heroArwah=null}modelTokoh(e,t,n){let a=this.model[t],s=Wa(this.aset.daftar,Ys).data.suasana[Ys]?.hero;return!a||!s||!n||e!=="hero"?a:(this.heroArwah||(this.heroArwah=t_(a,s),this.hangatkan(this.heroArwah.asal)),this.heroArwah)}susunPusaran(e){if(!e.bonus){this.pusaran&&(this.pusaran.mesh.visible=!1);return}this.pusaran||(this.pusaran=new ou,this.scene.add(this.pusaran.mesh),this.hangatkan(this.pusaran.mesh)),this.pusaran.susun(e)}kosongkanKolam(){for(let e of this.kolam.values())for(let t of e)t.buang();this.kolam.clear()}pasangLatar(e,t){this.latarSiap.set(e,t),this.tema&&e in this.tema.data.suasana&&this.tema.pasangLatar(e,t),this.perender?.initTexture(t)}lepasLatar(e){this.latarSiap.get(e)?.dispose(),this.latarSiap.delete(e),this.tema?.lepasLatar(e)}kirimTekstur(e){this.perender&&e.traverse(t=>{let n=t.material?.map;n&&this.perender.initTexture(n)})}pasangTema(e,t,n){this.lepasTema();let a=new bu(e,t,n,Jf);a.objek.visible=!1,this.tema=a,this.scene.add(a.objek);for(let[s,r]of this.latarSiap)s in e.suasana&&a.pasangLatar(s,r);this.kirimTekstur(a.objek)}lepasTema(){this.tema?.buang(),this.tema=null}terangJalan(){let e=this.perender,t=this.tema,n=[...this.scene.children,...t.objek.children].filter(c=>c!==t.objek&&c!==t.jalan&&c.visible);for(let c of n)c.visible=!1;this.gambar();for(let c of n)c.visible=!0;let a=e.getContext(),s=a.drawingBufferWidth,r=a.drawingBufferHeight,o=new Uint8Array(s*4),l=255;for(let c of[-.22,-.1,.05]){let u=(new N(this.kamera.position.x,0,c).project(this.kamera).y+1)/2;if(u<=0||u>=1)continue;a.readPixels(0,Math.floor(u*r),s,1,a.RGBA,a.UNSIGNED_BYTE,o);let h=[];for(let d=0;d<s;d++)h.push(Math.max(o[d*4],o[d*4+1],o[d*4+2]));l=Math.min(l,h.sort((d,f)=>d-f)[s>>1])}return l}periksaJalan(e,t,n){let a=this.tema?.jalan.material?.map;if(!this.perender||!this.tema||!a)return null;if(this.susun(e,t,n),!this.tema.suasana){let l=[...this.latarSiap.keys()].find(c=>this.tema.punyaLatar(c));l&&this.tema.ganti(l)}this.tema.objek.visible=!0,this.tanah.visible=!1;for(let l of Object.values(this.latar))l.mesh.visible=!1;this.tema.hangatkan(()=>this.jarahan.hangatkan(()=>this.gambar()));let s=this.terangJalan(),r=s,o=s<g_;return o&&(a.dispose(),this.perender.initTexture(a),r=this.terangJalan(),console.warn(`Tekstur jalan hitam (terang ${s}), dikirim ulang satu kali: ${r<g_?"masih hitam":"sudah benar"} (terang ${r})`)),this.gambar(),{awal:s,akhir:r,dikirimUlang:o}}temaGelombang(e,t=!1){let n=t?Ys:vu(this.aset.daftar.medan_gelombang,e);return!n||!this.tema||!(n in this.tema.data.suasana)||this.perender&&!this.tema.punyaLatar(n)?null:(this.tema.ganti(n),this.tema)}maju(e,t=e){this.tema?.efek.maju(e,t),this.efekSenyap.maju(t),this.jamKamera+=e,this.jamTokoh+=t}ukur(e,t,n){this.perender?.setPixelRatio(n),this.perender?.setSize(e,t,!1)}hemat(e,t){this.tema&&Object.assign(this.tema.efek,{hemat:e,cepat:t})}ukurTempur(e,t){let n=this.kamera,a=this.aset.tataLetak.arena;e&&t?(this.sisi=[(e.x-t.x)/e.w,(t.x+t.w-e.x-e.w)/e.w],n.setViewOffset(e.w,e.h,t.x-e.x,t.y-e.y,t.w,t.h)):n.view?.enabled&&(this.sisi=[0,0],n.aspect=a.w/a.h,n.clearViewOffset())}ukurAdegan(e,t,n,a){this.kameraAdegan.setViewOffset(e.w,e.h,-e.x,t-e.y,n,a)}sinari(e,t=1,n=1){let a=e.data.suasana[e.suasana].cahaya;this.langit.color.set(a.langit),this.langit.groundColor.set(a.tanah),this.langit.intensity=a.kuat_langit*t,this.matahari.color.set(a.matahari),this.matahari.intensity=a.kuat_matahari*n,this.matahari.position.set(...a.arah)}ambilPeraga(e,t){let n=this.peraga.get(e);return n&&n.model!==t&&(this.lepasPeraga(e,n),n=void 0),n||(n=this.kolam.get(t)?.pop()??new au(t),this.peraga.set(e,n),this.scene.add(n.objek)),n}lepasPeraga(e,t){this.scene.remove(t.objek),this.peraga.delete(e),this.kolam.set(t.model,[...this.kolam.get(t.model)??[],t])}isiBayang(e){let t=new ke;this.bayang.count=Math.min(200,e.length),e.slice(0,200).forEach(([n,a,s],r)=>this.bayang.setMatrixAt(r,t.makeScale(s,1,s*.45).setPosition(n,.001+r*1e-6,a))),this.bayang.instanceMatrix.needsUpdate=!0}terima(e){let t=e.kejadian.findIndex(u=>u.j==="gerakan_musuh"),n=e.kejadian[t];if(n?.j!=="gerakan_musuh")return;let a=e.musuh.find(u=>u.id===n.id)?.jenis??"",s=e.data.unit.musuh[a]?.gerakan?.[n.nama]?.jangkauan??0,r=new Map,o=(u,h,d,f)=>{!r.has(u)&&h<=n.x&&n.x-h<=s&&r.set(u,{x:h,y:d+Ae(8),damage:f})};for(let u of e.kejadian.slice(t+1))if(u.j==="hero_kena")o("hero",u.x,Mu("hero")+Ae(16),u.damage);else if(u.j==="sekutu_kena"){let h=e.sekutu.find(d=>d.id===u.id)?.jenis??"";o(`sekutu${u.id}`,u.x,yu(h,this.model[h])+ra.t,u.damage)}else if(u.j==="gerbang_kena"){let h=this.tema?.susunan.gerbang;o("gerbang",e.data.unit.jalur.gerbang,h?h.batang_y+Ae(18):Ae(388),u.damage)}let l=this.aset.tataLetak,c=this.tengahY+((l.tanah_y-mw)/l.arena.w-this.tengahY)*(qs-Ks.Z_ANGKA)/qs;this.efekSenyap.pukulan([...r.values()],c,[{x:n.x,y:yu(a,this.model[a])+ra.t/2,w:ra.w,h:ra.t}])}susunAdegan(e,t,n=[],a=!1){this.efekSenyap.sembunyi();let s=Gc(e,n);this.adegan=e;let[r,o,l,c]=s.kamera,[u,h]=s0(this.jamKamera);this.kameraAdegan.position.set(r+u,o+h,l),this.kameraAdegan.lookAt(r,c,0);let d=this.temaGelombang(t,a);this.pusaran&&(this.pusaran.mesh.visible=!1),this.tema&&(this.tema.objek.visible=d!==null),d&&(this.sinari(d,...s.terang),d.susunAdegan(s));for(let x of Object.values(this.latar))x.mesh.visible=!1;this.tanah.visible=!d,this.balok.kosongkan(),this.polos.kosongkan(),this.jarahan.kosongkan();let f=[],p=new Set;s.pemeran.forEach((x,g)=>{let m=this.modelTokoh(x.jenis,x.jenis,a),T=`adegan${g}`;if(f.push([x.x,x.z,Su(x.jenis)*.6]),!m){let[v,S,_]=Yf[x.jenis]??$f;x.klip==="mati"?this.balok.isi(x.x,0,x.z,Ae(v*2),Ae(50),.04,_):this.balok.isi(x.x,0,x.z,Ae(v),Ae(S),.045,_);return}let E=m.durasi[x.klip],A={klip:x.klip,t:x.klip==="mati"?E:(this.jamTokoh+g*.37)%E,lalu:null,campur:1};p.add(T),this.ambilPeraga(T,m).pasang({x:x.x,sudut:x.putar,hilang:0,atas:A,bawah:A},x.z)});for(let[x,g]of this.peraga)p.has(x)||this.lepasPeraga(x,g);this.balok.selesai(),this.polos.selesai(),this.isiBayang(f)}susun(e,t,n){this.adegan=null;let a=yw(e),s=this.efekSenyap.susun(t,a+.5,this.tenang),r=this.tenang&&this.efekSenyap.tampil?0:Math.max(n.guncang,s);this.jarahan.diDepanGelap(this.efekSenyap.tampil),this.kamera.position.set(a+.5+Ae((Math.random()-.5)*r),this.tengahY+Ae((Math.random()-.5)*r),qs);let o=this.temaGelombang(e.nomor,!!e.bonus);this.susunPusaran(e),this.tema&&(this.tema.objek.visible=o!==null),o&&(this.sinari(o),o.susun(a,e.gerbangHp,e.gerbangHpMaks,1+2*Math.max(...this.sisi)));let l=e.nomor%2?"latar.siang":"latar.malam";for(let[v,S]of Object.entries(this.latar))S.mesh.visible=!o&&v===l,S.mesh.position.x=a+.5,S.tex.offset.x=a*this.aset.tataLetak.latar.geser*S.ulang%1;this.tanah.visible=!o&&!this.latar[l];let c=this.balok,u=this.polos,h=e.data.unit;c.kosongkan(),u.kosongkan();let d=[],f=Ae(o?.data.suasana[o.suasana].tepi_batang??0),p=(v,S,_,b,R,k,P,U=0)=>{u.isi(v,S-U,_,b+2*U,R+2*U,.001,"#10141d");let L=b*Math.max(0,Math.min(1,k));u.isi(v-(b-L)/2,S+R*.15,_+.002,L,R*.7,.001,P)};if(this.tanah.visible)for(let v=0;v<=8;v++)u.isi(v*.5,0,-.06,Ae(6),5e-4,.2,"#c3ccd9");if(o){let v=o.susunan.gerbang;p(h.jalur.gerbang+v.x,v.batang_y,v.z,Ae(140),Ae(18),e.gerbangHp/e.gerbangHpMaks,"#e0a63a")}else c.isi(h.jalur.gerbang-Ae(40),0,-.05,Ae(60),Ae(330),.12,"#7b5a36"),p(h.jalur.gerbang-Ae(40),Ae(370),.03,Ae(140),Ae(18),e.gerbangHp/e.gerbangHpMaks,"#e0a63a");o||c.isi(h.jalur.panjang+Ae(25),0,-.08,Ae(50),Ae(300),.16,"#5b4a8a");let x=(v,S)=>Gi(v)+(o?Tw(S,h.jalur.panjang):0),g=v=>t.aktor.get(`musuh${v}`)?.naik??0,m=v=>v>a-.15-this.sisi[0]&&v<a+1.15+this.sisi[1],T=(v,S,_,b,R,k,P,U)=>{if(!m(b))return;let L=v==="hero"?.045:v.startsWith("musuh")?x(_,b):Gi(_),[O,V,q]=Yf[S]??$f;if(!this.model[S]||!t.aktor.has(v)){let G=k?Math.min(1,P/20):1;k?c.isi(b,0,L,Ae(O*2)*G,Ae(50)*G,.04*G,U??q):c.isi(b,0,L,Ae(O),Ae(V),.045,U??q),!k&&v==="hero"&&c.isi(b+R*Ae(150)/2,Ae(120),L+.03,Ae(150),Ae(14),.01,"#10141d"),k||d.push([b,L,Ae(O)*1.4])}};for(let v of this.jarahan.isi(e,m))c.isi(v.x,0,.06,Ae(34),Ae(34),.02,"#ffd24a");for(let v of e.musuh)T(`musuh${v.id}`,v.jenis,v.id,v.x,-1,!ot(v),v.sisa,v.keadaan==="terpental"?"#ffffff":v.keadaan==="serang"?"#c2543d":void 0),ot(v)&&v.hp<v.hpMaks&&m(v.x)&&p(v.x,yu(v.jenis,this.model[v.jenis])+g(v.id),x(v.id,v.x)+.05,ra.w,ra.t,v.hp/v.hpMaks,"#d64545",f);for(let v of e.sekutu)T(`sekutu${v.id}`,v.jenis,v.id,v.x,1,!ot(v),v.sisa),ot(v)&&v.keadaan==="serang"&&!this.model[v.jenis]&&m(v.x)&&c.isi(v.x+Ae(40),Mu(v.jenis)*.6,Gi(v.id)+.03,Ae(80),Ae(12),.01,"#10141d"),ot(v)&&v.hp<v.hpMaks&&m(v.x)&&p(v.x,yu(v.jenis,this.model[v.jenis]),Gi(v.id)+.05,ra.w,ra.t,v.hp/v.hpMaks,"#3f9d5a");for(let v of e.panah){let S=v.oleh!=="hero"?this.model.pemanah:void 0,_=this.model[e.musuh.find(R=>R.id===v.sasaran)?.jenis??""],b=_?.data.tengah&&_.data.tengah*_.skala+g(v.sasaran);if(S?.data.panah){let R=gw(e,v,S,this.awalPanah,b);u.isi(R.x-R.panjang/2*Math.cos(R.miring),R.y-R.panjang/2*Math.sin(R.miring)-Ae(3),Gi(v.id)+.03,R.panjang,Ae(6),.004,"#10141d",R.miring);continue}if(v.oleh==="hero"){let R=bw(e,v,this.awalPanah,b);u.isi(v.x,R.y-Ae(3),.03,Ae(50),Ae(6),.004,"#10141d",R.miring);continue}u.isi(v.x,Ae(122),.03,Ae(50),Ae(6),.004,"#10141d")}for(let v of e.panahMusuh){let S=this.model.warga_pemanah,_=S?.data.panah,b=_w(v,_?_.depan*S.skala:0,this.awalMusuh);if(!m(b))continue;let R=_?_.panjang*S.skala:Ae(50);u.isi(b+R/2,(_?_.tinggi*S.skala:Ae(122))-Ae(3),Gi(v.id)+.03,R,Ae(6),.004,"#10141d")}if(!this.model.pemanah)for(let v of e.penjaga)T(`penjaga${v.id}`,"pemanah",v.id,v.x,1,!1,0);T("hero","hero",0,e.hero.x,e.hero.hadap,e.hero.keadaan==="mati",45);let E=new Set,A=ww(t.aktor);for(let[v,S]of t.aktor){let _=this.modelTokoh(v,S.jenis,!!e.bonus);if(!_||!m(S.x)||A.has(v))continue;E.add(v);let b=this.ambilPeraga(v,_),R=v==="hero"?.045:v.startsWith("musuh")?x(S.id,S.x):Gi(S.id);b.pasang(S,R),S.hilang===0&&d.push([S.x,R,Su(S.jenis)*.6])}for(let[v,S]of this.peraga)E.has(v)||this.lepasPeraga(v,S);for(let v of n.partikel){let S=Ae(v.ukuran)*(v.sisa/v.umur);u.isi(v.x,Ae(v.y),.07,S,S,S,v.warna)}c.selesai(),u.selesai(),this.isiBayang(d)}gambar(){this.perender?.render(this.scene,this.adegan?this.kameraAdegan:this.kamera)}beban(){let e=this.perender?.info.render;return{segitiga:e?.triangles??0,panggilan:e?.calls??0,tokoh:this.peraga.size}}objekTokoh(e){return this.peraga.get(e)}};var __=()=>"serviceWorker"in navigator,kw=5e3,Rw=250,Cw=3e3,Qf=i=>new Promise(e=>{let t=new MessageChannel,n=setTimeout(()=>e({versi:"",lengkap:!1}),kw);t.port1.onmessage=a=>{clearTimeout(n),e(a.data)},i.postMessage({j:"periksa"},[t.port2])});async function x_(){if(!__()||!navigator.serviceWorker.controller)return!1;let i=(await navigator.serviceWorker.getRegistration())?.waiting;if(!i||!(await Qf(i)).lengkap)return!1;let e=new Promise(t=>{navigator.serviceWorker.addEventListener("controllerchange",()=>t(!0),{once:!0})});return i.postMessage({j:"ganti"}),Promise.race([e,Ga(Cw).then(()=>!1)])}async function b_(i){if(!__())return null;let e=await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"});for(;;){if(e.active&&(await Qf(e.active)).lengkap)return navigator.onLine&&e.update().catch(()=>{}),!0;if(e.waiting){if((await Qf(e.waiting)).versi!==i)return!1;e.waiting.postMessage({j:"ganti"})}else if(!e.installing)return!1;await Ga(Rw)}}var v_=i=>Promise.race([Ga(i),new Promise(e=>{addEventListener("online",()=>e(),{once:!0})})]),y_=()=>{try{navigator.storage?.persist?.().catch(()=>{})}catch{}};var Hi="latar:",Vn=i=>i==="medan"||i==="medan:gerhana",wu=i=>Vn(i)||i.startsWith(Hi),Eu=class{constructor(e,t,n,a,s){this.model={};this.galatModel=[];this.galatMedan=[];this.jadi=new Set;this.gagal=new Set;this.jalan=new Map;this.pakai=new Set;this.glb=new Map;this.daftar=e,this.gudang=t,this.medan=n,this.lakon=a,this.jalur=s}berkas(e){if(Vn(e)){let t=this.dataMedan(e);return[t.gerbang,t.benda,t.sarang,t.susunan,t.tanah,t.rumput]}return[e.startsWith(Hi)?this.berkasLatar(e):this.daftar.model[e].berkas]}dataMedan(e){return e==="medan"?this.daftar.medan:this.daftar.medan_gerhana}berkasLatar(e){let t=e.slice(Hi.length);return Wa(this.daftar,t).data.suasana[t].latar}selesai(e){return this.jadi.has(e)||this.gagal.has(e)&&!this.berkas(e).every(t=>this.gudang.punya(t))}saring(e){return[...new Set(e)].filter(t=>wu(t)||this.daftar.model[t]&&this.daftar.model[t].diunduh!==!1)}siap(e){return this.saring(e).every(t=>this.selesai(t))}get sibuk(){return this.jalan.size>0}async muat(e){let t=this.saring(e),n=t.find(Vn);n&&this.lepasMedanLain(n);for(let a of t)this.pakai.add(a);await Promise.all(t.filter(a=>!this.selesai(a)).map(a=>{let s=this.jalan.get(a);return s||(s=this.satu(a).finally(()=>this.jalan.delete(a)),this.jalan.set(a,s)),s}))}lepasMedanLain(e){let t=n=>Vn(n)?n!==e:n.startsWith(Hi)&&Wa(this.daftar,n.slice(Hi.length)).isi!==e;for(let n of[...this.pakai])t(n)&&this.pakai.delete(n);for(let n of[...this.jadi])t(n)&&this.lepas(n)}async satu(e){this.gagal.delete(e);try{if(Vn(e)){let t=this.dataMedan(e),n=await m_(t,this.gudang);if(!this.pakai.has(e))return;this.medan.pasangTema(t,n,this.jalur)}else if(e.startsWith(Hi))this.medan.pasangLatar(e.slice(Hi.length),await p_(this.berkasLatar(e),this.gudang));else{let t=this.daftar.model[e],n=await this.bacaModel(e);this.model[e]=n,this.medan.pasangModel(e,n),this.lakon.pasang(e,{klip:t.klip,langkah:n.langkah,puncak:n.puncak,melayang:n.melayang})}this.jadi.add(e),this.pakai.has(e)||this.lepas(e)}catch(t){this.gagal.add(e),(wu(e)?this.galatMedan:this.galatModel).push(String(t)),console.warn(`${e} tidak bisa dimuat`,t)}}async bacaModel(e){let t=this.daftar.model[e],n=this.glb.get(t.berkas);n||this.glb.set(t.berkas,n={isi:su(t.berkas,this.gudang),pemakai:new Set}),n.pemakai.add(e);try{let a=await n.isi;return Q0(t.warna?{scene:ru(a.scene,t.warna),animations:a.animations}:a,t,Su(e))}catch(a){throw this.lepasGlb(e),a}}lepasGlb(e){let t=this.daftar.model[e].berkas,n=this.glb.get(t);return n?.pemakai.delete(e),n?.pemakai.size?!0:(this.glb.delete(t),!1)}buang(e){let t=this.saring(e);this.pakai=new Set(t.some(Vn)?t:[...t,...[...this.pakai].filter(Vn)]);for(let n of[...this.jadi])this.pakai.has(n)||this.lepas(n);this.medan.kosongkanKolam()}lepas(e){if(this.jadi.delete(e),Vn(e)){this.medan.lepasTema();return}if(e.startsWith(Hi)){this.medan.lepasLatar(e.slice(Hi.length));return}this.medan.lepasModel(e,this.lepasGlb(e)),delete this.model[e]}};var M_="game-samurai.kemajuan.v1",Iw=2,ep={murid:2,pemanah:4,pesumo:6},ku=(i,e,t)=>Number.isInteger(i)&&i>=e&&i<=t;function Pw(i,e,t){let n=i.unit,a={};if(!e.barang||typeof e.barang!="object"){Ba(a,n.barang_awal);for(let s=1;s<t;s++)Ba(a,zd(n,s));return a}for(let s of n.barang)ku(e.barang[s],1,1e9)&&(a[s]=e.barang[s]);return a}function Lw(i,e,t){let n=i.unit.sekutu,a=(e.versi??1)<2?Object.keys(ep).filter(s=>ep[s]<=t):Array.isArray(e.warisan)?e.warisan:[];return Object.keys(n).filter(s=>n[s].buka>t&&a.includes(s))}function Dw(i,e,t,n,a){let s=i.unit,r=Bs(s,t,a),o={...Fd(s,t),sekutu:r.slice(0,s.slot.sekutu)},l=e.pilihan;if(!l||typeof l!="object")return o;let c=u=>(e.versi??1)<2&&!(ep[u]<=t);return Array.isArray(l.sekutu)&&(o.sekutu=r.filter(u=>l.sekutu.includes(u)||c(u)).slice(0,s.slot.sekutu)),Array.isArray(l.kemampuan)&&(o.kemampuan=zs(s,t).filter(u=>l.kemampuan.includes(u)).slice(0,s.slot.kemampuan)),typeof l.jimat=="string"&&Object.keys(s.jimat).includes(l.jimat)&&n[l.jimat]>0&&(o.jimat=l.jimat),o}function S_(i){let e=ho(i.unit);try{let t=JSON.parse(localStorage.getItem(M_)??"null");if(!t||!ku(t.gelombang,1,i.gelombang.gelombang.length+1)||!ku(t.koin,0,1e9))return e;let n={};for(let l of i.unit.upgrade){let c=t.level?.[l.kunci];if(c!==void 0){if(!ku(c,0,99))return e;c>=l.level&&(n[l.kunci]=Math.max(n[l.kunci]??1,l.level))}}let a=Pw(i,t,t.gelombang),s=Lw(i,t,t.gelombang),r=t.bonus&&t.bonus===zc(i.unit,t.gelombang-1)?{bonus:t.bonus}:{},o=t.tamat===!0&&!t.bonus&&t.gelombang>i.gelombang.gelombang.length?{tamat:!0}:{};return{gelombang:t.gelombang,koin:t.koin,level:n,barang:a,pilihan:Dw(i,t,t.gelombang,a,s),warisan:s,...r,...o}}catch{return e}}function T_(i){try{return localStorage.setItem(M_,JSON.stringify({...i,versi:Iw})),!0}catch{return!1}}var Nw={kena:[220,110,.06,.12],tempa:[1400,700,.08,.08],pulih:[587,1175,.25,.07],mati:[160,50,.16,.14],hero_kena:[120,70,.1,.16],gerbang_kena:[90,60,.12,.16],ambil:[880,1320,.09,.08],pakai:[523,1046,.18,.1],beli:[990,1480,.1,.08],genting:[80,40,.5,.2],spanduk:[110,220,.6,.16],tawaran:[200,90,.5,.16],revive:[262,1046,.5,.14],panggil:[440,660,.12,.1],naik_poin:[520,780,.15,.1],kemampuan:[700,200,.2,.12],selesai:[330,495,.4,.14]},A_={panggilan_suci:[392,1175,.6,.12],pusaran_angin:[140,520,.7,.12]},Ru=class{constructor(){this.ctx=null}buka(){try{this.ctx??(this.ctx=new AudioContext),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch{this.ctx=null}}terima(e){let t=this.ctx;if(!(!t||t.state!=="running"))for(let n of new Set(e.map(a=>a.j))){let a=n==="kemampuan"&&e.find(l=>l.j==="kemampuan"&&l.nama in A_),s=a&&a.j==="kemampuan"?A_[a.nama]:Nw[n];if(!s)continue;let r=t.createOscillator(),o=t.createGain();r.frequency.setValueAtTime(s[0],t.currentTime),r.frequency.exponentialRampToValueAtTime(s[1],t.currentTime+s[2]),o.gain.setValueAtTime(s[3],t.currentTime),o.gain.exponentialRampToValueAtTime(.001,t.currentTime+s[2]),r.connect(o).connect(t.destination),r.start(),r.stop(t.currentTime+s[2])}}};var yo=["sekutu","kemampuan","jimat"],Uw={sekutu:"Allies",kemampuan:"Skills",jimat:"Charm"},Ow={sekutu:"Tap an ally to add or remove it",kemampuan:"Tap a skill to add or remove it",jimat:"A charm lasts one wave and is then used up"},Fw={warga:"Rotten Villager",prajurit:"Undead Soldier",merangkak:"Crawler",ronin:"The First Ronin",ronin_kecil:"Lesser Ronin",jenderal:"Undead General",prajurit_pedang:"Undead Swordsman",warga_tombak:"Rotten Spearman",warga_pemanah:"Rotten Archer",lentera:"Hollow Lantern",jenderal_pedang:"General of Blades",jenderal_tombak:"General of Spears"},Bw=i=>Fw[i]??i;function zw(i,e){let t=i.jimat[e];return t?t.peluang_kritis?`${Math.round(t.peluang_kritis*100)}% chance to deal ${i.kritis.kali}x damage`:t.kali_jarahan?`Enemies drop ${t.kali_jarahan}x more loot`:t.jangkauan_tarik?"Nearby loot flies to you":t.kali_laju_sekutu?`Allies move ${t.kali_laju_sekutu}x faster`:t.raksasa?"A giant fights at your side":`Enemies deal ${Math.round((t.kali_serangan_musuh??1)*100)}% damage`:"No charm chosen"}var tp=(i,e)=>({x:i.x+e*(i.w+i.jarak),y:i.y,w:i.w,h:i.h});function w_(i,e,t,n){let a=i.unit,s=t.siap,r=e.pilihan,o=Object.keys(a.jimat),l=d=>d in a.jimat?_i(d):t.tombol.find(f=>f.aksi===d)?.label??d,c={sekutu:Bs(a,e.gelombang,e.warisan),kemampuan:zs(a,e.gelombang),jimat:o.filter(d=>(e.barang[d]??0)>0)},u={sekutu:r.sekutu,kemampuan:r.kemampuan,jimat:r.jimat?[r.jimat]:[]},h={...a.slot,jimat:1};return{nomor:e.gelombang,tab:n,petunjuk:Ow[n],penjelasan:n==="jimat"?zw(a,r.jimat):"",tabs:yo.map((d,f)=>({jenis:d,nama:Uw[d],isi:`${u[d].length}/${h[d]}`,kotak:tp(s.tab,f)})),slot:Array.from({length:h[n]},(d,f)=>{let p=u[n][f]??null,x=p===null&&f>=c[n].length;return{kotak:tp(s.slot,f),kunci:p,terkunci:x,nama:p?l(p):x?"Locked":"Empty"}}),daftar:(n==="jimat"?o:c[n]).map((d,f)=>({kotak:tp(s.daftar,f),kunci:d,nama:l(d),dipilih:u[n].includes(d),bisa:c[n].includes(d),rincian:n==="sekutu"?`${a.sekutu[d].biaya} honor`:n==="kemampuan"?`${Math.round(a.kemampuan[d].cooldown)}s wait`:`\xD7${e.barang[d]??0}`})),musuh:uo(i,e.gelombang).map(d=>({...d,nama:Bw(d.jenis)})),kembali:s.kembali,lanjut:s.lanjut}}function E_(i,e,t){if(zt(i.lanjut,e,t))return{j:"lanjut"};if(zt(i.kembali,e,t))return{j:"kembali"};let n=i.tabs.find(s=>zt(s.kotak,e,t));if(n)return{j:"tab",tab:n.jenis};let a=[...i.slot,...i.daftar].find(s=>zt(s.kotak,e,t));return a?.kunci?{j:"pilih",kunci:a.kunci}:null}var Cu=class{constructor(e){this.sejak=performance.now();this.byte={};this.sudah=new Map;this.batas=e}rencana(e){this.byte=e,this.kerja()}catat(e,t){t<=(this.sudah.get(e)??0)||(this.sudah.set(e,t),this.kerja())}usai(e){this.sudah.set(e,1/0),this.kerja()}kerja(){this.sejak=performance.now()}persen(){let e=0,t=0;for(let[n,a]of Object.entries(this.byte))t+=a,e+=Math.min(a,this.sudah.get(n)??0);return t?Math.min(99,Math.floor(100*e/t)):0}async macet(){for(;;){let e=this.batas-(performance.now()-this.sejak);if(e<=0)return;await new Promise(t=>{setTimeout(t,e)})}}};var Iu=class{constructor(){this.nyala=!0;this.partikel=[];this.guncang=0;this.total=0;this.batas=200;this.hemat=0}terima(e){if(!this.nyala)return;let t=e.some(n=>n.j==="kemampuan"&&n.nama==="panggilan_suci");for(let n of e)n.j==="kena"?(this.sebar(n.x,n.kritis?14:6,n.kritis?"#ffc23d":"#ffffff"),this.guncang=Math.max(this.guncang,4)):n.j==="mati"?(this.sebar(n.x,14,"#8a94a6"),this.guncang=Math.max(this.guncang,7)):n.j==="ambil"?this.sebar(n.x,5,"#ffe08a"):n.j==="revive"?(this.sebar(n.x,40,"#8fd8ff"),this.guncang=Math.max(this.guncang,10)):n.j==="tempa"?this.sebar(n.x,12,"#ffb04a"):n.j==="pulih"?this.sebar(n.x,10,"#8ff0a8"):n.j==="panggil"&&t?this.sebar(n.x,12,"#cfeaff"):n.j==="kemampuan"&&n.nama==="pusaran_angin"?this.sebar(n.x+n.hadap*.1,16,"#9fd8ff"):n.j==="genting"?this.guncang=Math.max(this.guncang,12):n.j==="hero_kena"&&(this.guncang=Math.max(this.guncang,6))}sebar(e,t,n){let a=2**-this.hemat,s=Math.ceil(t*a),r=this.batas*a;for(let o=0;o<s&&this.partikel.length<r;o++){let l=.25+Math.random()*.25;this.partikel.push({x:e,y:90+Math.random()*60,vx:(Math.random()-.5)*.5,vy:80+Math.random()*160,sisa:l,umur:l,ukuran:8+Math.random()*8,warna:n}),this.total++}}maju(e){this.guncang=Math.max(0,this.guncang-e*40);for(let t of this.partikel)t.x+=t.vx*e,t.y+=t.vy*e,t.vy-=600*e,t.sisa-=e;this.partikel=this.partikel.filter(t=>t.sisa>0)}};var yi=new URLSearchParams(location.search),Fu=yi.has("uji"),ca=Fu&&yi.get("uji")!=="jalan",$a=yi.has("gelombang")||yi.has("bonus"),oa=800,Bu=1250,Gw=5600,Hw=250,Vw=50,jw=["KeyR","KeyT"],Ww=["KeyC","KeyV"],Xw=2e4,Co=new Cu(Xw),k_=Co.macet(),jn=new jc(Co,!ca),Kw=15e3,$s="periksa",Zs=new Hc,Vi=null,B_=null,z_=0,G_=matchMedia("(prefers-reduced-motion: reduce)"),Mo=document.getElementById("layar"),H_=document.getElementById("tepi"),Lu=document.getElementById("medan"),V_=new Vc(document.getElementById("datar"),jn),Mi=new Zc,Ht=new Qc,Ka=new Iu,j_=new Ru,Rn=new $c(window.devicePixelRatio||1),$e,Mt,op,Dt,kt,Ue,Je,Ce="mulai",la=-1/0,Io="sekutu",zu="hero",wo=[0,0],vi=new Map,qa="",ji=0,Eo=-1/0,ko=-1/0,hn="mulai",qw=260,To=!1,ua=!1,Pu=!1,Ro=!1,ap=0,Cn,Js=0,So=0;function Yw(){let i=getComputedStyle(document.getElementById("aman"));return{atas:parseFloat(i.paddingTop),kanan:parseFloat(i.paddingRight),bawah:parseFloat(i.paddingBottom),kiri:parseFloat(i.paddingLeft)}}var $w=.5;function Qs(){$e=m0(innerWidth,innerHeight,Yw());let i=kt.tataLetak.arena,e=Math.ceil($e.x+i.x*$e.skala),t=Math.ceil($e.y+i.y*$e.skala),n=Math.floor($e.x+(i.x+i.w)*$e.skala)-e,a=Math.floor($e.y+(i.y+i.h)*$e.skala)-t,s=g0($e,innerWidth,innerHeight);if(hn||Mt.ukurTempur(),hn){let r=$e.y<1||s;e=0,n=innerWidth,t=Math.floor($e.y),a=(r?innerHeight:Math.ceil($e.y+$e.h))-t,Mt.ukurAdegan($e,t,n,a)}else if(s){let r={x:$e.x+i.x*$e.skala,y:$e.y+i.y*$e.skala,w:i.w*$e.skala,h:i.h*$e.skala},o=r.w*$w;e=Math.max(0,Math.ceil(r.x-o)),n=Math.min(innerWidth,Math.floor(r.x+r.w+o))-e,Mt.ukurTempur(r,{x:e,y:t,w:n,h:a})}for(let r of[Lu,H_])Object.assign(r.style,{left:`${e}px`,top:`${t}px`,width:`${n}px`,height:`${a}px`});Rn.layar(window.devicePixelRatio||1),Mt.ukur(Math.max(1,n),Math.max(1,a),hn?Rn.penuh:Rn.rasio),op.atur($e,s?{w:innerWidth,h:innerHeight}:null),$e.tegak&&Ht.lepasSemua(),lp()}function lp(){document.documentElement.dataset.layar=$e.tegak?"putar":Ce,document.documentElement.dataset.siap=Vi===null?"belum":"ya"}function Wn(i){Ce=i,la=performance.now(),i==="tamat"&&(Ro=G_.matches,ap=la+oa),W_(),hp(),i!=="tentang"&&Gu(),ha(),lp()}function ha(){op.isi({sim:Ue,masukan:Ht,tombol:ju(),layar:Ce,memuat:Vi===null?Co.persen():null,tahanHasil:tx(),tamatLengkap:Ro,kampanye:Je,toko:Ce==="toko"?Nu():void 0,siap:Ce==="siap"?Uu():void 0,barang:{urut:wo,ditekan:wo.map((i,e)=>[...vi.values()].some(t=>t.tombol===e&&!t.geser))},jendela:Po(),spanduk:s1(),offline:$s,catatan:Zs.teks})}var sp=document.getElementById("pindah");function Gu(){sp.animate([{opacity:1},{opacity:0}],{duration:qw,easing:"ease-out"})}function Jw(){return Ce==="main"||tx()?null:Ce==="siap"?"siap":Ce==="tamat"?"menang":Ce!=="selesai"?"mulai":Ue.hasil==="menang"?"menang":Ue.hasil==="kalah_hero"?"kalah_hero":"kalah_gerbang"}function W_(){let i=Jw();return i===hn?!1:(hn=i,Qs(),!0)}var cp=i=>[Wa(kt.daftar,i).isi,`latar:${i}`],X_=i=>{let e=vu(kt.daftar.medan_gelombang,i);return e?cp(e):[]},K_=Fu||$a?yi.get("jimat")??"":"",Zw=()=>{let i=Dt.unit.jimat[Ce==="main"?Ue.jimat:K_||Je.pilihan.jimat]?.raksasa;return i?[i]:[]};function Hu(i){let e=Object.entries(Dt.unit.sekutu).filter(([,n])=>n.buka<=i).map(([n])=>n),t=(Je.level.pemanah_gerbang??0)>0?["pemanah"]:[];return[...X_(i),"hero",...up(i),...e,...Je.warisan??[],...t,...Zw()]}function Vu(i){let e=Ud(Dt,i),t=Dt.unit.bonus,{jimat:n,sesudah:a}=t.daftar.find(r=>r.nomor===i),s=Dt.unit.jimat[n]?.raksasa;return[...cp(Ys),"hero",...uo(e,a).map(r=>r.jenis),...Object.keys(e.unit.sekutu),...Object.keys(e.unit.tempaan??{}),...(t.level.pemanah_gerbang??0)>0?["pemanah"]:[],...s?[s]:[]]}var q_=i=>i.bonus?Vu(i.bonus.nomor):Hu(i.nomor),up=i=>uo(Dt,i).map(e=>e.jenis),Y_=(i,e)=>[...Z_()?cp(Ys):X_(e),...Gc(i,up(e)).pemeran.map(t=>t.jenis)],Qw=()=>Je.bonus&&Ce!=="main"?Vu(Je.bonus):Ce==="mulai"||Ce==="tentang"||Ce==="toko"||Ce==="siap"?Hu(Du()):[];function hp(){let i=hn?Y_(hn,Du()):q_(Ue),e=hn,t=Ce,n=i.find(Vn),a=Qw(),s=n&&a.some(r=>Vn(r)&&r!==n)?a.filter(r=>!wu(r)):a;V_.atur(Je.tamat&&Ce!=="main"?kt.daftar.tamat.latar:null),Cn.buang([...i,...s]),To=!Cn.siap(i),J_(i).then(()=>{e===hn&&t===Ce&&To&&(To=!1,Gu())}).then(()=>Cn.muat(e===hn&&t===Ce?s:[]))}var R_=null;function $_(){if(!(!Mt.tema||Mt.tema===R_)){R_=Mt.tema;try{rx=Mt.periksaJalan(Ue,Mi,Ka)}catch(i){console.warn("Medan tidak bisa diperiksa",i)}}}var J_=i=>Cn.muat(i).then($_),Du=()=>Ce==="toko"||Ce==="siap"?Math.min(Je.gelombang,er()):Ue.nomor,Z_=()=>Ce!=="toko"&&Ce!=="siap"&&!!Ue.bonus,Q_=()=>Fu?Number(yi.get("seed")??1):Math.random()*4294967295>>>0,er=()=>Dt.gelombang.gelombang.length,ex=()=>Je.gelombang>er(),Nu=(i=zu)=>R0(Dt.unit,Je,kt.tataLetak,er(),i),Uu=()=>w_(Dt,Je,kt.tataLetak,Io),ju=()=>_0(kt.tataLetak,Ue),tx=()=>Ce==="selesai"&&Ue.hasil==="kalah_hero"&&Mi.punya("hero")&&performance.now()-ko<Bu;function Po(){return Ce!=="main"?null:ji?T0(ji,kt.tataLetak):Ue.tawaran?Ue.tawaran==="kalah_hero"&&performance.now()-ko<Bu?null:y0(Ue,kt.tataLetak):qa?v0(Ue,qa,kt.tataLetak):null}var np=Math.max(0,Math.min(99,Math.trunc(Number(yi.get("bekal")))||0)),rp=()=>Ue.tawaran!==""||qa!==""||ji>0,Ya=()=>{$a||T_(Je)};function nx(i){ix(Jg(Dt,i,{seed:Q_(),barang:{...Je.barang}}))}function dp(i=""){ix(Oc(Dt,{seed:Q_(),nomor:Math.min(Je.gelombang,er()),level:{...Je.level},jimat:K_||i,barang:{...Je.barang},...$a?{}:{sekutu:Je.pilihan.sekutu,kemampuan:Je.pilihan.kemampuan}}))}function ix(i){Ue=i,Ht.aturTuts(i.bonus?ju().map(e=>e.aksi).filter(e=>e in i.jedaPanggil):null),ji=0,Mi.mulai(Ue),Ao={nama:"",tick:0},Ht.mulaiUlang(),qa="",vi.clear(),Js=0}function ax(i,e){if(Cn.siap(i)){e();return}ua=!0,Pu=!Cn.siap(i.filter(Vn)),Pu&&(sp.style.opacity="1"),J_(i).then(()=>{ua=Pu=!1,sp.style.opacity="",e()})}function Ou(){ua||ax(Hu(Math.min(Je.gelombang,er())),()=>{let i=$a?"":Qg(Je);i&&Ya(),dp(i),Rn.gelombangBaru(),Zs.mulai(),Wn("main"),Qs()})}function e1(i){ua||ax(Vu(i),()=>{nx(i),i===1&&(ji=1,Eo=performance.now()),Rn.gelombangBaru(),Zs.mulai(),Wn("main"),Qs()})}function t1(){Je.bonus?e1(Je.bonus):Je.tamat?Wn("tamat"):!$a&&(ex()||Dt.unit.upgrade.some(i=>i.buka<=Je.gelombang))?Wn("toko"):Ou()}function C_(){ex()?(Je=ho(Dt.unit),Ya(),Ou()):(Io="sekutu",Wn("siap"))}function n1(i){let e=performance.now();e<ap||(Ro?i&&i1():(Ro=!0,ap=e+oa,ha()))}function i1(){delete Je.tamat,Ya(),dp(),Wn("mulai")}function I_(i){zu=i,ha()}function P_(i){Io=i,ha()}function L_(i){Bd(Dt.unit,Je,Io,i)&&(Ya(),hp(),ha())}function D_(i){(zu==="barang"?t0(Dt.unit,Je,i):e0(Dt.unit,Je,i))&&Ya()}var Wu=i=>Kd(Ue,kt.tataLetak.tempur.barang[i].isi,wo[i]);function N_(i,e){Wu(i)&&(wo[i]+=e)}function U_(i){let e=Wu(i);if(!(!e||Po())){if(e.jumlah>0){Ht.kirim({j:"barang",nama:e.kunci});return}qa=e.kunci,Eo=performance.now(),Ht.lepasSemua(),ha()}}function ip(i){let e=Po(),t=e?.jenis==="beli"||e?.jenis==="jelas"?Hw:oa+(Ue.tawaran==="kalah_hero"?Bu:0);if(!(!e||performance.now()-Eo<t||i&&!e.bisa)){if(e.jenis==="jelas"){if(!i)return;ji=ji<S0?ji+1:0,Eo=performance.now(),Ht.lepasSemua(),Js=0}else e.jenis==="beli"?(qa="",i&&Ht.kirim({j:"beli",nama:e.benda})):(Ht.kirim({j:i?"revive":"menyerah"}),fp());ha()}}var a1=2.5,Ao={nama:"",tick:0},s1=()=>Ce==="main"&&Ao.nama&&Ue.tick-Ao.tick<a1*Dt.unit.tick_per_detik?Ao.nama:"";function fp(){let i=Ue.tawaran!=="";Gg(Ue,Ht.ambil());for(let e of Ue.kejadian)e.j==="spanduk"&&(Ao={nama:e.nama,tick:Ue.tick});n0(Je,Ue)&&!Ue.bonus&&Ya(),Mi.tick(Ue),Mt.terima(Ue),Ka.terima(Ue.kejadian),j_.terima(Ue.kejadian),(Ue.tawaran||Ue.hasil!=="main"&&!i)&&(ko=performance.now()),Ue.tawaran&&(Eo=ko,qa="",vi.clear(),Ht.lepasSemua()),Ue.hasil!=="main"&&($a||(i0(Je,Ue),Ya()),ca||Zs.selesai(Ue.nomor,Rn.rasio,Ue.bonus?.nomor),Wn("selesai"))}var Xa=()=>Ce==="main"&&!rp()&&!$e.tegak&&!document.hidden;function sx(i){let e=Math.min(.1,(i-So)/1e3);if((!Xa()||ca?Rn.berhenti():Cn.sibuk?Rn.tunda():Rn.catat(i-So))&&Qs(),Ka.hemat=Rn.efek,Mt.hemat(hn?0:Rn.efek,Rn.keadaan==="coba"),Xa()&&!ca&&Zs.catat(i-So),So=i,Xa()&&!ca){Js+=e;let t=1/Dt.unit.tick_per_detik;for(;Js>=t&&Xa();)fp(),Js-=t}Mt.tenang=G_.matches,Ka.maju(e),Mt.maju(Mt.tenang?0:e,e),$e.tegak||((Ce!=="main"||Ue.tawaran||ji)&&Mi.sela(e),W_()&&(hp(),Ce==="selesai"&&Gu()),Ce==="tamat"&&(Mt.tenang||performance.now()-la>=Gw)&&(Ro=!0),ha(),Lu.hidden=V_.tampil(Ce==="tamat")||Vi===null||To||Pu,Lu.hidden||(hn?Mt.susunAdegan(hn,Du(),hn==="siap"?up(Du()):void 0,Z_()):Mt.susun(Ue,Mi,Ka),Mt.gambar()),H_.hidden=hn!==null||!Mt.temaGelombang(Ue.nomor,!!Ue.bonus)),requestAnimationFrame(sx)}function O_(i=!0){return $e.tegak||Ce==="main"?$e.tegak:Ce==="tentang"?(Wn("mulai"),!0):Vi===null||ua?!0:Ce==="tamat"?(n1(i),!0):(performance.now()<Math.max(la,Ue.hasil==="kalah_hero"?ko+Bu:-1/0)+oa||(Ce==="mulai"||Ce==="selesai")&&t1(),!0)}function r1(){let i=c=>[(c.clientX-$e.x)/$e.skala,(c.clientY-$e.y)/$e.skala],e=c=>{let u=kt.tataLetak.tempur.barang.findIndex(h=>zt(h,...i(c)));return u<0||!Wu(u)||[...vi.values()].some(h=>h.tombol===u)?!1:(vi.set(c.pointerId,{tombol:u,x:i(c)[0],geser:!1}),!0)},t=c=>{let u=vi.get(c.pointerId);if(!u)return!1;let h=i(c)[0],d=h-u.x;return Math.abs(d)>=Vw&&(N_(u.tombol,d<0?1:-1),u.x=h,u.geser=!0),!0},n=c=>{let u=vi.get(c.pointerId);u&&(vi.delete(c.pointerId),c.type==="pointerup"&&!u.geser&&zt(kt.tataLetak.tempur.barang[u.tombol],...i(c))&&Xa()&&U_(u.tombol))},a=c=>Ht.jari(c.pointerId,...i(c),ju()),s=new Map,r=c=>{for(let[u,h]of s)(u===c.pointerId||c.isPrimary&&h===c.pointerType)&&(s.delete(u),Ht.lepas(`jari:${u}`),vi.delete(u));s.set(c.pointerId,c.pointerType)},o=()=>{!$e.tegak&&Vi!==null&&j_.buka()};Mo.addEventListener("touchstart",c=>c.preventDefault(),{passive:!1}),Mo.addEventListener("pointerdown",c=>{if(c.preventDefault(),r(c),!$e.tegak){if(Ce==="mulai"&&zt(kt.tataLetak.mulai.tentang,...i(c))){Wn("tentang");return}if(Ce!=="tentang"&&o(),!ua)if(Ce==="toko"&&!$e.tegak&&performance.now()-la>=oa){let u=C0(Nu(),...i(c));u?.j==="beli"?D_(u.kunci):u?.j==="tab"?I_(u.tab):u&&C_()}else if(Ce==="siap"&&performance.now()-la>=oa){let u=E_(Uu(),...i(c));u?.j==="tab"?P_(u.tab):u?.j==="pilih"?L_(u.kunci):u?.j==="kembali"?Wn("toko"):u&&Ou()}else if(Ce==="main"&&rp()){let u=Po(),h=u&&A0(u,...i(c));h&&ip(h==="ya")}else!O_(zt(kt.tataLetak.tamat.tutup,...i(c)))&&!e(c)&&a(c)}}),Mo.addEventListener("pointermove",c=>{Ce==="main"&&!$e.tegak&&(c.buttons||c.pointerType==="touch")&&!t(c)&&Xa()&&a(c)});for(let c of["pointerup","pointercancel","pointerleave"])Mo.addEventListener(c,u=>{c==="pointerup"&&Ce!=="mulai"&&Ce!=="tentang"&&o(),s.delete(u.pointerId),Ht.lepas(`jari:${u.pointerId}`),n(u)});addEventListener("keydown",c=>{if(c.repeat){c.code==="Space"&&c.preventDefault();return}if(!($e.tegak||ua)){if(Ce==="main"&&rp()){c.code==="Enter"?ip(!0):c.code==="Escape"&&ip(!1);return}if(Ce==="main"){let u=jw.indexOf(c.code),h=Ww.indexOf(c.code);if(u>=0){U_(u);return}if(h>=0){N_(h,1);return}}if(Ce==="main"){Ht.tuts(c.code,!0)&&c.preventDefault();return}if(Ce==="toko"){let u=/^Digit([1-9])$/.exec(c.code);if(u){let d=Nu().kartu[Number(u[1])-1];d&&D_(d.kunci)}let h=/^Arrow(Right|Down)$/.test(c.code)?1:/^Arrow(Left|Up)$/.test(c.code)?-1:0;h&&I_(xo[Math.max(0,Math.min(xo.length-1,xo.indexOf(zu)+h))]),c.code==="Enter"&&performance.now()-la>=oa&&C_();return}if(Ce==="siap"){if(performance.now()-la<oa)return;let u=/^Digit([1-9])$/.exec(c.code),h=c.code==="ArrowRight"?1:c.code==="ArrowLeft"?-1:0;if(u){let d=Uu().daftar[Number(u[1])-1];d&&L_(d.kunci)}else h?P_(yo[Math.max(0,Math.min(yo.length-1,yo.indexOf(Io)+h))]):c.code==="Escape"?Wn("toko"):c.code==="Enter"&&Ou();return}c.code==="Space"||c.code==="Enter"?(c.preventDefault(),Ce!=="tentang"&&o(),O_()):c.code==="KeyT"&&Ce==="mulai"&&Wn("tentang")}}),addEventListener("keyup",c=>Ht.tuts(c.code,!1));let l=()=>{Ht.lepasSemua(),vi.clear()};addEventListener("blur",l),document.addEventListener("visibilitychange",()=>{l(),Js=0}),Mo.addEventListener("contextmenu",c=>c.preventDefault()),addEventListener("resize",Qs)}var rx=null;async function o1(){await Promise.all([Cn.muat([...Y_("mulai",Ue.nomor),...q_(Ue)]),ca?null:jn.lengkapi()]),Ue.tick===0&&Mi.mulai(Ue),$_();try{Mt.susun(Ue,Mi,Ka),Mt.gambar()}catch(i){console.warn("Gambar pertama gagal",i)}await new Promise(i=>{requestAnimationFrame(()=>requestAnimationFrame(i))})}async function l1(){for(y_();;){try{if(await jn.lengkapi()){let i=await b_(jn.versi);if(i!==!1){$s=i?"siap":"tanpa";return}}}catch(i){console.warn("Mode offline belum aktif",i)}if($s=jn.bisaMenyimpan?"belum":"tanpa",$s==="tanpa")return;if(await v_(Kw),Ce==="mulai"&&await jn.kedaluwarsa()){location.reload();return}}}var F_=i=>()=>{Vi===null&&(Gu(),Vi=performance.now(),B_=i,z_=Vi-Co.sejak,lp())};function c1(){try{return new Pc({canvas:Lu,antialias:!0,powerPreference:"high-performance"})}catch{return null}}async function u1(){let i=c1();if(!i){let l=document.getElementById("galat");l.textContent="This browser does not support 3D graphics (WebGL 2). Try updating it or use another device.",l.hidden=!1,document.documentElement.dataset.layar="tanpa-3d";return}if(!ca&&await x_().catch(()=>!1)){location.reload();return}let e=document.getElementById("galat"),t=l=>{e.textContent=l?"Waiting for the internet to download the game.":"",e.hidden=!l};await jn.buka(t);let[n,a,s]=await Promise.all([jn.wajib("units.json",t),jn.wajib("waves.json",t),u0(jn,k_,t)]);if(Dt={unit:n,gelombang:a},kt=s,Mt=new Au(i,kt),op=new qc(document.getElementById("gelap"),document.getElementById("panggung"),document.getElementById("putar"),kt),Je=S_(Dt),$a&&(Je={...ho(n),...np?{barang:{...Object.fromEntries([...Object.keys(n.barang_tempur.efek),"revive"].map(l=>[l,np])),emas:np*10}}:{},gelombang:Math.min(er(),Math.max(1,Math.trunc(Number(yi.get("gelombang")))||1))}),yi.has("bonus")){let l=Math.min(Yg(n),Math.max(1,Math.trunc(Number(yi.get("bonus")))||1));Je.bonus=l,Je.gelombang=n.bonus.daftar.find(c=>c.nomor===l).sesudah}Cn=new Eu(kt.daftar,jn,Mt,Mi,n.jalur),Je.bonus?nx(Je.bonus):dp(),Qs(),r1();let r=o1().then(F_("selesai")),o=Promise.race([r,k_.then(F_("macet"))]);Fu&&Object.assign(window,{uji:{maju:l=>{for(let c=0;c<l&&Xa();c++)fp()},hash:()=>Zg(Ue),sim:()=>Ue,layar:()=>Ce,vfx:Ka,masukan:Ht,ketajaman:Rn,lakon:Mi,medan:Mt,model:Cn.model,galatModel:Cn.galatModel,galatMedan:Cn.galatMedan,pasokan:Cn,gudang:jn,isiGelombang:Hu,isiBonus:Vu,menunggu:()=>To||ua,offline:l=>$s=l??$s,catatan:Zs,jalan:()=>rx,modelSiap:r,siapSejak:()=>Vi,siapKarena:()=>B_,siapDiam:()=>z_,unduhan:Co,tata:()=>$e,tataLetak:kt.tataLetak,aset:kt,tombol:ju,toko:Nu,siap:Uu,jendela:Po,barang:()=>wo.map((l,c)=>Wu(c)),kampanye:()=>Je}}),So=performance.now(),requestAnimationFrame(sx),ca||o.then(l1)}u1();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
